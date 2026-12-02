import { ImageResponse } from "next/og";

export const alt =
  "Silai Studio by Uma Joshi – Indian Suits & Master Tailoring in Lajpat Nagar, Sahibabad, Ghaziabad";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 68px",
          background:
            "linear-gradient(135deg, #4c0519 0%, #881337 52%, #4c0519 100%)",
          color: "#fffbeb",
          fontFamily: "Georgia, serif",
          border: "10px solid #f59e0b",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              fontSize: 22,
              letterSpacing: 4,
              textTransform: "uppercase",
              color: "#fbbf24",
            }}
          >
            Handcrafted Boutique &amp; Master Tailoring
          </div>
          <div
            style={{
              fontSize: 20,
              color: "#fde68a",
              border: "2px solid #f59e0b",
              borderRadius: 999,
              padding: "8px 20px",
            }}
          >
            20+ Years Experience
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
          <div
            style={{
              fontSize: 82,
              fontWeight: 700,
              lineHeight: 1.05,
              color: "#fffbeb",
            }}
          >
            Silai Studio by Uma Joshi
          </div>
          <div
            style={{
              fontSize: 32,
              color: "#fde68a",
              lineHeight: 1.35,
            }}
          >
            Handpicked Anarkali, Patiala, Sharara &amp; Straight Suits · Custom
            Ladies&apos; Stitching &amp; Bridal Blouses
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "2px solid rgba(251, 191, 36, 0.35)",
            paddingTop: 24,
            fontSize: 24,
            color: "#fef3c7",
          }}
        >
          <div>Lajpat Nagar, Sahibabad, Ghaziabad, UP 201005</div>
          <div style={{ color: "#fbbf24", fontWeight: 700 }}>
            WhatsApp: +91 89201 27324
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
