/**
 * 자동 생성 파일. 직접 수정 금지.
 * 원본: packages/sds/tokens/figma.tokens.json
 * 재생성: pnpm --filter @repo/sds generate
 */

export const colors = {
  webWhite: "#FFFFFF",
  webBlack: "#1B1C26",
  webPureblack: "#000000",
  webGray50: "#F7F8FA",
  webGray100: "#EEF0F4",
  webGray200: "#E0E4EB",
  webGray300: "#CAD0DB",
  webGray400: "#8B94A6",
  webGray500: "#666E80",
  webGray600: "#444A59",
  webGray700: "#262936",
  webGray800: "#20232D",
  webGray900: "#101218",
  webMint: "#B3FFE8",
} as const;

export type ColorToken = keyof typeof colors;

export const colorsByFigmaName: Record<string, string> = {
  "web_white": "#FFFFFF",
  "web_black": "#1B1C26",
  "web_pureblack": "#000000",
  "web_gray50": "#F7F8FA",
  "web_gray100": "#EEF0F4",
  "web_gray200": "#E0E4EB",
  "web_gray300": "#CAD0DB",
  "web_gray400": "#8B94A6",
  "web_gray500": "#666E80",
  "web_gray600": "#444A59",
  "web_gray700": "#262936",
  "web_gray800": "#20232D",
  "web_gray900": "#101218",
  "web_mint": "#B3FFE8",
};
