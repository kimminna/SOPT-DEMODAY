// @ts-check
// figma.tokens.json(SSOT) → src/tokens/*.ts, src/styles/tokens.css 생성.
// Figma 동기화는 sync-figma-tokens.mjs 가 담당한다.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");

const HEADER = `/**
 * 자동 생성 파일. 직접 수정 금지.
 * 원본: packages/sds/tokens/figma.tokens.json
 * 재생성: pnpm --filter @repo/sds generate
 */`;

const camel = (s) => s.replace(/_([a-z0-9])/g, (_, c) => c.toUpperCase());
const stack = (arr) => arr.map((f) => (/\s/.test(f) ? `'${f}'` : f)).join(", ");

async function main() {
  const tokens = JSON.parse(await readFile(resolve(root, "tokens/figma.tokens.json"), "utf8"));
  const colors = tokens.color ?? {};
  const typography = tokens.typography ?? {};
  const families = tokens.font?.family ?? {};
  const weights = tokens.font?.weight ?? {};

  const colorsTs = `${HEADER}

export const colors = {
${Object.entries(colors).map(([n, t]) => `  ${camel(n)}: "${t.$value}",`).join("\n")}
} as const;

export type ColorToken = keyof typeof colors;

export const colorsByFigmaName: Record<string, string> = {
${Object.entries(colors).map(([n, t]) => `  "${n}": "${t.$value}",`).join("\n")}
};
`;

  const typeEntries = Object.entries(typography).map(([n, t]) => {
    const v = t.$value;
    return `  ${n}: {
    fontFamily: fontFamily.${camel(v.fontFamily)},
    fontWeight: ${v.fontWeight},
    fontSize: "${v.fontSize}px",
    lineHeight: ${v.lineHeight},
    letterSpacing: "${v.letterSpacing}",
  },`;
  });

  const typographyTs = `${HEADER}

import type { CSSProperties } from "react";

export const fontFamily = {
${Object.entries(families).map(([n, t]) => `  ${camel(n)}: "${stack(t.$value).replace(/"/g, '\\"')}",`).join("\n")}
} as const;

export const fontWeight = {
${Object.entries(weights).map(([n, t]) => `  ${camel(n)}: ${t.$value},`).join("\n")}
} as const;

export const typography = {
${typeEntries.join("\n")}
} as const satisfies Record<string, CSSProperties>;

export type TypographyToken = keyof typeof typography;
`;

  const cssVars = [
    ...Object.entries(colors).map(([n, t]) => `  --sds-color-${n.replace(/_/g, "-")}: ${t.$value};`),
    "",
    ...Object.entries(families).map(([n, t]) => `  --sds-font-${n}: ${stack(t.$value)};`),
    "",
    ...Object.entries(weights).map(([n, t]) => `  --sds-weight-${n}: ${t.$value};`),
  ].join("\n");

  const cssClasses = Object.entries(typography)
    .map(([n, t]) => {
      const v = t.$value;
      return `.sds-type-${n.replace(/_/g, "-")} {
  font-family: var(--sds-font-${v.fontFamily});
  font-weight: ${v.fontWeight};
  font-size: ${v.fontSize}px;
  line-height: ${v.lineHeight};
  letter-spacing: ${v.letterSpacing};
}`;
    })
    .join("\n\n");

  const tokensCss = `/* 자동 생성 파일. 직접 수정 금지. 재생성: pnpm --filter @repo/sds generate */
:root {
${cssVars}
}

${cssClasses}
`;

  await mkdir(resolve(root, "src/tokens"), { recursive: true });
  await mkdir(resolve(root, "src/styles"), { recursive: true });
  await writeFile(resolve(root, "src/tokens/colors.ts"), colorsTs);
  await writeFile(resolve(root, "src/tokens/typography.ts"), typographyTs);
  await writeFile(resolve(root, "src/styles/tokens.css"), tokensCss);

  console.log(`✓ 색상 ${Object.keys(colors).length} · 타이포 ${Object.keys(typography).length} 생성`);
}

main().catch((err) => {
  console.error("토큰 생성 실패:", err);
  process.exit(1);
});
