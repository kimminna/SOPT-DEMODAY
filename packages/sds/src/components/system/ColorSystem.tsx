import type { CSSProperties } from "react";
import { colorsByFigmaName, typography } from "../../tokens";

// Figma demoday — Color System (node 6334-44)
type Swatch = { name: string; border?: boolean };

const SCALE_SINGLES: Swatch[] = [
  { name: "web_white", border: true },
  { name: "web_black" },
  { name: "web_pureblack" },
];

const GRAY_SCALE: Swatch[] = [
  "web_gray50",
  "web_gray100",
  "web_gray200",
  "web_gray300",
  "web_gray400",
  "web_gray500",
  "web_gray600",
  "web_gray700",
  "web_gray800",
  "web_gray900",
].map((name) => ({ name }));

const BRAND: Swatch[] = [{ name: "web_mint" }];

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

function ColorSwatch({ name, border }: Swatch) {
  const value = colorsByFigmaName[name] ?? "#000000";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 12, width: 135 }}>
      <div
        style={{
          width: 135,
          height: 120,
          borderRadius: 10,
          backgroundColor: value,
          border: border ? `1px solid ${colorsByFigmaName.web_gray200}` : undefined,
          boxSizing: "border-box",
        }}
      />
      <div style={{ display: "flex", flexDirection: "column" }}>
        <span style={{ ...typography.title_sb_16, color: colorsByFigmaName.web_black }}>
          {name}
        </span>
        <span style={{ ...typography.body_r_14, color: colorsByFigmaName.web_gray400 }}>
          {value.toUpperCase()}
        </span>
      </div>
    </div>
  );
}

function Section({
  label,
  swatches,
  maxWidth,
}: {
  label: string;
  swatches: Swatch[];
  maxWidth?: number;
}) {
  return (
    <div style={{ display: "flex", gap: 44, alignItems: "flex-start", flexWrap: "wrap" }}>
      <div style={{ width: 220, flexShrink: 0 }}>
        <span style={sectionPill}>{label}</span>
      </div>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "32px 20px",
          maxWidth,
          flex: 1,
        }}
      >
        {swatches.map((s) => (
          <ColorSwatch key={s.name} {...s} />
        ))}
      </div>
    </div>
  );
}

export function ColorSystem() {
  return (
    <div style={card}>
      <div style={{ marginBottom: 86 }}>
        <span style={titlePill}>COLOR SYSTEM</span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 44 }}>
        <div style={{ display: "flex", gap: 44, alignItems: "flex-start", flexWrap: "wrap" }}>
          <div style={{ width: 220, flexShrink: 0 }}>
            <span style={sectionPill}>GRAY SCALE</span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 32, flex: 1 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 20 }}>
              {SCALE_SINGLES.map((s) => (
                <ColorSwatch key={s.name} {...s} />
              ))}
            </div>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "32px 20px", maxWidth: 775 }}>
              {GRAY_SCALE.map((s) => (
                <ColorSwatch key={s.name} {...s} />
              ))}
            </div>
          </div>
        </div>

        <Section label="BRAND COLOR" swatches={BRAND} />
      </div>
    </div>
  );
}

export default ColorSystem;
