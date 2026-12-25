/**
 * 자동 생성 파일. 직접 수정 금지.
 * 원본: packages/sds/tokens/figma.tokens.json
 * 재생성: pnpm --filter @repo/sds generate
 */

import type { CSSProperties } from "react";

export const fontFamily = {
  pretendard: "Pretendard, 'Pretendard Variable', -apple-system, BlinkMacSystemFont, system-ui, Roboto, 'Helvetica Neue', 'Segoe UI', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif",
  gilroy: "Gilroy, Pretendard, -apple-system, BlinkMacSystemFont, system-ui, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif",
} as const;

export const fontWeight = {
  light: 300,
  regular: 400,
  medium: 500,
  semibold: 600,
  extrabold: 800,
} as const;

export const typography = {
  head_sb_28: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 600,
    fontSize: "28px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  head_sb_22: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 600,
    fontSize: "22px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  title_sb_18: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 600,
    fontSize: "18px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  title_sb_16: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 600,
    fontSize: "16px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  title_m_16: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 500,
    fontSize: "16px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  body_r_16: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 400,
    fontSize: "16px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  body_m_14: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 500,
    fontSize: "14px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  body_r_14: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 400,
    fontSize: "14px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  caption_r_12: {
    fontFamily: fontFamily.pretendard,
    fontWeight: 400,
    fontSize: "12px",
    lineHeight: 1.5,
    letterSpacing: "-0.02em",
  },
  display_eb_30_en: {
    fontFamily: fontFamily.gilroy,
    fontWeight: 800,
    fontSize: "30px",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
  display_eb_28_en: {
    fontFamily: fontFamily.gilroy,
    fontWeight: 800,
    fontSize: "28px",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
  display_eb_24_en: {
    fontFamily: fontFamily.gilroy,
    fontWeight: 800,
    fontSize: "24px",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
  display_eb_22_en: {
    fontFamily: fontFamily.gilroy,
    fontWeight: 800,
    fontSize: "22px",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
  title_eb_18_en: {
    fontFamily: fontFamily.gilroy,
    fontWeight: 800,
    fontSize: "18px",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
  title_eb_16_en: {
    fontFamily: fontFamily.gilroy,
    fontWeight: 800,
    fontSize: "16px",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
  body_l_14_en: {
    fontFamily: fontFamily.gilroy,
    fontWeight: 300,
    fontSize: "14px",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
  caption_l_12_en: {
    fontFamily: fontFamily.gilroy,
    fontWeight: 300,
    fontSize: "12px",
    lineHeight: 1.5,
    letterSpacing: "0em",
  },
} as const satisfies Record<string, CSSProperties>;

export type TypographyToken = keyof typeof typography;
