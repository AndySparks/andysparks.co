import { Container } from "@/components/Container";
import "../../styles/design-system.css";

const COLORS = {
  Ink: [
    { name: "Heading", hex: "#30391c", light: true },
    { name: "Action", hex: "#35411f", light: true },
    { name: "Secondary", hex: "#626051", light: true },
    { name: "Positive", hex: "#386149", light: true },
    { name: "Soft", hex: "#d3d5bc", light: false },
  ],
  Accents: [
    { name: "Brass", hex: "#998044", light: false },
    { name: "Accent", hex: "#55642e", light: true },
    { name: "Highlight", hex: "#cab27c", light: false },
    { name: "Tint", hex: "#edeedb", light: false },
    { name: "Error", hex: "#a42b18", light: true },
  ],
  Foundations: [
    { name: "Paper", hex: "#faf8ef", light: false },
    { name: "Wash", hex: "#f1eedf", light: false },
    { name: "Hairline", hex: "#b7b29a", light: false },
    { name: "Text", hex: "#27291f", light: true },
    { name: "Night", hex: "#1b1e11", light: true },
    { name: "Slate", hex: "#47616a", light: true },
    { name: "Mist", hex: "#bac9cd", light: false },
  ],
};

const SPACING = [
  { name: "--space-xs", value: "8px" },
  { name: "--space-sm", value: "16px" },
  { name: "--space-md", value: "32px" },
  { name: "--space-lg", value: "48px" },
  { name: "--space-xl", value: "64px" },
  { name: "--space-2xl", value: "96px" },
  { name: "--space-3xl", value: "128px" },
];

export const metadata = { robots: { index: false, follow: false } };

export default function DesignSystem() {
  return (
    <Container>
      <div style={{ paddingTop: "var(--space-xl)" }}>
        <h1>Design System</h1>
        <p
          style={{
            fontStyle: "italic",
            color: "var(--color-secondary)",
            marginBottom: "var(--space-xl)",
          }}
        >
          Living reference for andysparks.co. Serious aims, playful methods.
        </p>

        {/* Colors */}
        <div className="ds-section">
          <div className="ds-section-title">Colors</div>
          {Object.entries(COLORS).map(([group, swatches]) => (
            <div key={group}>
              <h3
                style={{
                  fontSize: "var(--type-sm)",
                  color: "var(--color-ink-light)",
                  marginBottom: "var(--space-xs)",
                }}
              >
                {group}
              </h3>
              <div className="ds-swatch-grid">
                {swatches.map((swatch) => (
                  <div
                    key={swatch.name}
                    className="ds-swatch"
                    style={{
                      background: swatch.hex,
                      color: swatch.light ? "#faf8ef" : "#2a2520",
                      borderColor: swatch.light ? "transparent" : undefined,
                    }}
                  >
                    <span className="ds-swatch-name">{swatch.name}</span>
                    <span className="ds-swatch-hex">{swatch.hex}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Typography */}
        <div className="ds-section">
          <div className="ds-section-title">Typography</div>

          <div className="ds-type-sample">
            <div className="ds-type-label">
              Display / 48–76px / Inter 500
            </div>
            <div
              style={{
                fontSize: "var(--type-display)",
                fontWeight: 500,
                lineHeight: "var(--leading-tight)",
                color: "var(--color-heading)",
              }}
            >
              Serious aims, playful methods.
            </div>
          </div>

          <div className="ds-type-sample">
            <div className="ds-type-label">H1 / 40–60px / Inter 500</div>
            <h1>Why Co-Founders Struggle</h1>
          </div>

          <div className="ds-type-sample">
            <div className="ds-type-label">H2 / 28–34px / Inter 500</div>
            <h2>The Bear Market for Progress</h2>
          </div>

          <div className="ds-type-sample">
            <div className="ds-type-label">H3 / 25px / Inter 500</div>
            <h3>Curiosity as a Civic Virtue</h3>
          </div>

          <div className="ds-type-sample">
            <div className="ds-type-label">
              Subtitle / 22px / Inter 300 Italic
            </div>
            <p
              style={{
                fontSize: "var(--type-subtitle)",
                fontWeight: 300,
                fontStyle: "italic",
                lineHeight: "var(--leading-snug)",
                color: "var(--color-secondary)",
              }}
            >
              A philosophy of human flourishing.
            </p>
          </div>

          <div className="ds-type-sample">
            <div className="ds-type-label">
              Body / 17–19px / Inter 400 / 1.7 line-height
            </div>
            <p>
              The best partnerships are built on{" "}
              <a href="#">mutual trust</a>, but trust is not a permanent state.
              It erodes slowly, then all at once. The question is whether you
              notice before the fracture, or after. Every generation faces two
              challenges: to create <em>real progress</em> that broadly improves
              the human condition, and to convince people we can continue to do
              so.
            </p>
          </div>

          <div className="ds-type-sample">
            <div className="ds-type-label">
              Meta / 13px / Inter 400
            </div>
            <p
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: "var(--type-xs)",
                color: "var(--color-ink-light)",
              }}
            >
              March 28, 2026 &middot; 12 min read
            </p>
          </div>
        </div>

        {/* Spacing */}
        <div className="ds-section">
          <div className="ds-section-title">Spacing (base 8)</div>
          {SPACING.map((space) => (
            <div key={space.name} className="ds-spacing-row">
              <div
                className="ds-spacing-bar"
                style={{ width: space.value }}
              />
              <span className="ds-spacing-label">
                {space.name} ({space.value})
              </span>
            </div>
          ))}
        </div>

        {/* Layout */}
        <div className="ds-section">
          <div className="ds-section-title">Layout</div>
          <div style={{ marginBottom: "var(--space-sm)" }}>
            <div className="ds-type-label">Content width: 640px</div>
            <div
              style={{
                width: "var(--width-content)",
                maxWidth: "100%",
                height: 24,
                background: "var(--color-action)",
                opacity: 0.2,
                borderRadius: 2,
              }}
            />
          </div>
          <div>
            <div className="ds-type-label">Wide width: 940px</div>
            <div
              style={{
                width: "var(--width-wide)",
                maxWidth: "100%",
                height: 24,
                background: "var(--color-accent)",
                opacity: 0.2,
                borderRadius: 2,
              }}
            />
          </div>
        </div>
      </div>
    </Container>
  );
}
