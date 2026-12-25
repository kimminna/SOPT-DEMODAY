// @ts-check
// Figma 'demoday' 라이브러리 → tokens/figma.tokens.json 동기화.
//   colors     : Variables REST API (/variables/local)
//   typography : 로컬 텍스트 스타일(파일 트리 순회)
// 값이 바뀐 경우에만 파일을 갱신하고 exit 0, 변경 없으면 아무것도 쓰지 않는다.
// 필요한 환경변수: FIGMA_TOKEN(file_variables:read 스코프)
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const TOKENS_PATH = resolve(root, "tokens/figma.tokens.json");

const FIGMA_TOKEN = process.env.FIGMA_TOKEN;
if (!FIGMA_TOKEN) {
  console.error("FIGMA_TOKEN 환경변수가 필요합니다.");
  process.exit(1);
}

const api = async (path) => {
  const res = await fetch(`https://api.figma.com/v1${path}`, {
    headers: { "X-Figma-Token": FIGMA_TOKEN },
  });
  if (!res.ok) throw new Error(`Figma API ${path} → ${res.status} ${await res.text()}`);
  return res.json();
};

const stripPrefix = (name) => name.replace(/^.*\//, "");
const toHex = (c) => {
  const h = (n) => Math.round(n * 255).toString(16).padStart(2, "0");
  const hex = `#${h(c.r)}${h(c.g)}${h(c.b)}`.toUpperCase();
  return c.a !== undefined && c.a < 1 ? `${hex}${h(c.a).toUpperCase()}` : hex;
};

async function fetchColors(fileKey, collectionName) {
  const { meta } = await api(`/files/${fileKey}/variables/local`);
  const collection = Object.values(meta.variableCollections).find(
    (c) => c.name.toLowerCase() === collectionName.toLowerCase()
  );
  if (!collection) throw new Error(`'${collectionName}' 변수 컬렉션을 찾지 못했습니다.`);
  const modeId = collection.defaultModeId;

  const out = {};
  for (const v of Object.values(meta.variables)) {
    if (v.variableCollectionId !== collection.id || v.resolvedType !== "COLOR") continue;
    const value = v.valuesByMode[modeId];
    if (!value || typeof value !== "object" || "type" in value) continue; // alias 제외
    out[stripPrefix(v.name)] = { $type: "color", $value: toHex(value) };
  }
  return out;
}

async function fetchTypography(fileKey) {
  const file = await api(`/files/${fileKey}`);
  const textStyleIds = new Set(
    Object.entries(file.styles ?? {})
      .filter(([, s]) => s.styleType === "TEXT")
      .map(([id]) => id)
  );
  if (textStyleIds.size === 0) return {};

  const byStyleId = {};
  const walk = (node) => {
    const styleId = node.styles?.text;
    if (styleId && textStyleIds.has(styleId) && node.style && !byStyleId[styleId]) {
      byStyleId[styleId] = node.style;
    }
    node.children?.forEach(walk);
  };
  walk(file.document);

  const out = {};
  for (const [id, meta] of Object.entries(file.styles ?? {})) {
    if (meta.styleType !== "TEXT") continue;
    const s = byStyleId[id];
    if (!s) continue;
    const fontSize = s.fontSize;
    const family = /gilroy/i.test(s.fontFamily) ? "gilroy" : "pretendard";
    const lineHeight =
      s.lineHeightPercentFontSize != null
        ? +(s.lineHeightPercentFontSize / 100).toFixed(3)
        : s.lineHeightPx != null
          ? +(s.lineHeightPx / fontSize).toFixed(3)
          : 1.5;
    const em = s.letterSpacing ? +(s.letterSpacing / fontSize).toFixed(4) : 0;
    out[stripPrefix(meta.name)] = {
      $type: "typography",
      $value: {
        fontFamily: family,
        fontWeight: s.fontWeight,
        fontSize,
        lineHeight,
        letterSpacing: em === 0 ? "0em" : `${em}em`,
      },
    };
  }
  return out;
}

async function main() {
  const tokens = JSON.parse(await readFile(TOKENS_PATH, "utf8"));
  const { fileKey, collection } = tokens.$figma;

  const colors = await fetchColors(fileKey, collection);
  const typography = await fetchTypography(fileKey);

  if (Object.keys(colors).length) tokens.color = colors;
  if (Object.keys(typography).length) tokens.typography = typography;

  const next = JSON.stringify(tokens, null, 2) + "\n";
  const prev = await readFile(TOKENS_PATH, "utf8");
  if (next === prev) {
    console.log("변경 없음");
    return;
  }
  await writeFile(TOKENS_PATH, next);
  console.log(`✓ 동기화: 색상 ${Object.keys(colors).length} · 타이포 ${Object.keys(typography).length}`);
}

main().catch((err) => {
  console.error("동기화 실패:", err.message);
  process.exit(1);
});
