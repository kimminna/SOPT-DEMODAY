// @ts-check
// Tokens Studio export(tokens/tokens-studio.json) → tokens/figma.tokens.json(SSOT).
// color/typography 만 갱신하고 font·$figma·$description 은 보존한다.
// 값이 바뀐 경우에만 파일을 쓴다(= CI에서 변경 없으면 PR 없음).
import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const INPUT = resolve(root, "tokens/tokens-studio.json");
const SSOT = resolve(root, "tokens/figma.tokens.json");

const WEIGHT = {
  thin: 100, extralight: 200, light: 300, regular: 400, normal: 400,
  medium: 500, semibold: 600, bold: 700, extrabold: 800, black: 900,
};

const leafName = (path) => path[path.length - 1];
const num = (v) => (typeof v === "number" ? v : parseFloat(String(v)));

function toWeight(v) {
  if (typeof v === "number") return v;
  const key = String(v).replace(/\s+/g, "").toLowerCase();
  return WEIGHT[key] ?? num(v);
}

function toLineHeight(v) {
  const s = String(v).trim();
  if (s.endsWith("%")) return +(parseFloat(s) / 100).toFixed(3);
  return +num(s).toFixed(3);
}

function toLetterSpacing(v, fontSize) {
  const s = String(v).trim();
  if (s === "0" || s === "0%" || s === "0em" || s === "0px") return "0em";
  if (s.endsWith("em")) return s;
  if (s.endsWith("%")) {
    const em = +(parseFloat(s) / 100).toFixed(4);
    return em === 0 ? "0em" : `${em}em`;
  }
  if (s.endsWith("px")) {
    const em = +(parseFloat(s) / fontSize).toFixed(4);
    return em === 0 ? "0em" : `${em}em`;
  }
  return `${num(s)}em`;
}

const famKey = (f) => (/gilroy/i.test(String(f)) ? "gilroy" : "pretendard");

// Tokens Studio 트리를 재귀 순회하며 {type,value} 리프를 수집한다.
function collect(node, path, out) {
  if (!node || typeof node !== "object") return;
  const type = node.type ?? node.$type;
  const value = node.value ?? node.$value;
  if (type && value !== undefined) {
    out.push({ name: leafName(path), type: String(type), value });
    return;
  }
  for (const [k, child] of Object.entries(node)) {
    if (k.startsWith("$")) continue;
    collect(child, [...path, k], out);
  }
}

async function main() {
  let raw;
  try {
    raw = JSON.parse(await readFile(INPUT, "utf8"));
  } catch {
    console.error(`입력 파일을 읽지 못했습니다: ${INPUT}\nTokens Studio export를 이 경로에 커밋하세요.`);
    process.exit(1);
  }

  const leaves = [];
  collect(raw, [], leaves);

  const color = {};
  const typography = {};
  for (const { name, type, value } of leaves) {
    if (type === "color") {
      if (typeof value === "string" && value.startsWith("#")) {
        color[name] = { $type: "color", $value: value.toUpperCase() };
      }
    } else if (type === "typography" && value && typeof value === "object") {
      const fontSize = num(value.fontSize);
      typography[name] = {
        $type: "typography",
        $value: {
          fontFamily: famKey(value.fontFamily),
          fontWeight: toWeight(value.fontWeight),
          fontSize,
          lineHeight: toLineHeight(value.lineHeight ?? 1.5),
          letterSpacing: toLetterSpacing(value.letterSpacing ?? "0", fontSize),
        },
      };
    }
  }

  if (!Object.keys(color).length && !Object.keys(typography).length) {
    console.error("color/typography 토큰을 찾지 못했습니다. Tokens Studio 포맷을 확인하세요.");
    process.exit(1);
  }

  const ssot = JSON.parse(await readFile(SSOT, "utf8"));
  if (Object.keys(color).length) ssot.color = color;
  if (Object.keys(typography).length) ssot.typography = typography;

  const next = JSON.stringify(ssot, null, 2) + "\n";
  const prev = await readFile(SSOT, "utf8");
  if (next === prev) {
    console.log("변경 없음");
    return;
  }
  await writeFile(SSOT, next);
  console.log(`✓ import: 색상 ${Object.keys(color).length} · 타이포 ${Object.keys(typography).length}`);
}

main().catch((err) => {
  console.error("import 실패:", err.message);
  process.exit(1);
});
