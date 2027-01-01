import type { CSSProperties } from "react";
import { colorsByFigmaName, typography, fontFamily } from "../../tokens";
import type { TypographyToken } from "../../tokens";

// Figma demoday — Typo System (node 6334-43). 행은 토큰 스타일로 렌더되고 메타데이터는 토큰 값에서 파생한다.
const KOREAN_ROWS: TypographyToken[] = [
  "head_sb_28",
  "head_sb_22",
  "title_sb_18",
  "title_sb_16",
  "title_m_16",
  "body_r_16",
  "body_m_14",
  "body_r_14",
  "caption_r_12",
];

const ENGLISH_ROWS: TypographyToken[] = [
  "display_eb_30_en",
  "display_eb_28_en",
  "display_eb_24_en",
  "display_eb_22_en",
  "title_eb_18_en",
  "title_eb_16_en",
  "body_l_14_en",
  "caption_l_12_en",
];

const WEIGHT_LABEL: Record<number, string> = {
  300: "Light",
  400: "Regular",
  500: "Medium",
  600: "SemiBold",
  800: "ExtraBold",
};

const COLUMNS = [
  { key: "name", label: "Name", width: 420 },
  { key: "weight", label: "Weight", width: 260 },
  { key: "size", label: "Size", width: 200 },
  { key: "letter", label: "Letter spacing", width: 220 },
  { key: "line", label: "Line height", width: 200 },
] as const;

function describe(token: TypographyToken) {
  const t = typography[token];
  return {
    name: token,
    weight: WEIGHT_LABEL[t.fontWeight as number] ?? String(t.fontWeight),
    size: String(parseInt(t.fontSize as string, 10)),
    letter: t.letterSpacing === "0em" ? "0%" : `${Math.round(parseFloat(t.letterSpacing as string) * 100)}%`,
    line: `${Math.round((t.lineHeight as number) * 100)}%`,
  };
}

const card: CSSProperties = {
  backgroundColor: colorsByFigmaName.web_white,
  borderRadius: 30,
  padding: 80,
  width: "100%",
  boxSizing: "border-box",
};

const titlePill: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "14px 28px",
  borderRadius: 100,
  backgroundColor: colorsByFigmaName.web_black,
  color: colorsByFigmaName.web_mint,
  ...typography.display_eb_30_en,
};

const sectionPill: CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  justifyContent: "center",
  padding: "8px 18px",
  borderRadius: 100,
  backgroundColor: colorsByFigmaName.web_gray100,
  color: colorsByFigmaName.web_gray700,
  ...typography.title_eb_18_en,
};

function TypoTable({
  label,
  familyName,
  familyStyle,
  headerStyle,
  rows,
}: {
  label: string;
  familyName: string;
  familyStyle: CSSProperties;
  headerStyle: CSSProperties;
  rows: TypographyToken[];
}) {
  return (
    <div style={{ display: "flex", gap: 67, alignItems: "flex-start", flexWrap: "wrap" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 14, width: 233, flexShrink: 0 }}>
        <span style={sectionPill}>{label}</span>
        <span style={familyStyle}>{familyName}</span>
      </div>

      <div style={{ flex: 1, minWidth: 0, overflowX: "auto" }}>
        <div style={{ minWidth: 1300 }}>
          <div style={{ display: "flex", height: 33, alignItems: "center" }}>
            {COLUMNS.map((c) => (
              <div key={c.key} style={{ width: c.width, flexShrink: 0 }}>
                <span style={{ ...headerStyle, color: colorsByFigmaName.web_gray400 }}>
                  {c.label}
                </span>
              </div>
            ))}
          </div>
          {rows.map((token) => {
            const d = describe(token);
            const rowStyle: CSSProperties = {
              ...typography[token],
              color: colorsByFigmaName.web_black,
            };
            return (
              <div
                key={token}
                style={{
                  display: "flex",
                  height: 72,
                  alignItems: "center",
                  borderTop: `1px solid ${colorsByFigmaName.web_gray300}`,
                }}
              >
                {COLUMNS.map((c) => (
                  <div key={c.key} style={{ width: c.width, flexShrink: 0 }}>
                    <span style={rowStyle}>{d[c.key]}</span>
                  </div>
                ))}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function TypoSystem() {
  const pretendardDisplay: CSSProperties = {
    fontFamily: fontFamily.pretendard,
    fontWeight: 800,
    fontSize: 46,
    lineHeight: 1.2,
    letterSpacing: "-0.02em",
    color: colorsByFigmaName.web_black,
    whiteSpace: "nowrap",
  };
  const gilroyDisplay: CSSProperties = {
    fontFamily: fontFamily.gilroy,
    fontWeight: 800,
    fontSize: 46,
    lineHeight: 1.2,
    letterSpacing: "0em",
    color: colorsByFigmaName.web_black,
    whiteSpace: "nowrap",
  };

  return (
    <div style={card}>
      <div style={{ marginBottom: 53 }}>
        <span style={titlePill}>TYPO SYSTEM</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 80 }}>
        <TypoTable
          label="KOREAN"
          familyName="Pretendard"
          familyStyle={pretendardDisplay}
          headerStyle={typography.body_m_14}
          rows={KOREAN_ROWS}
        />
        <TypoTable
          label="ENGLISH"
          familyName="Gilroy"
          familyStyle={gilroyDisplay}
          headerStyle={typography.body_l_14_en}
          rows={ENGLISH_ROWS}
        />
      </div>
    </div>
  );
}

export default TypoSystem;
