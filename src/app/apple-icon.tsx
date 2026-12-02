import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg, #9f1239 0%, #4c0519 100%)",
          borderRadius: 36,
          border: "4px solid #f59e0b",
          color: "#fffbeb",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 82,
            fontWeight: 700,
            lineHeight: 1,
            color: "#fbbf24",
          }}
        >
          S
        </div>
        <div
          style={{
            fontSize: 18,
            letterSpacing: 4,
            textTransform: "uppercase",
            color: "#fde68a",
            marginTop: 4,
          }}
        >
          Silai
        </div>
      </div>
    ),
    { ...size }
  );
}
