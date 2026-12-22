import { ImageResponse } from "next/og";

export const alt =
  "Resume Builder — create a professional CV that stands out";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        alignItems: "center",
        background: "linear-gradient(135deg, #f9f6ff 0%, #e9ddff 100%)",
        color: "#17152b",
        display: "flex",
        height: "100%",
        justifyContent: "center",
        padding: "64px",
        position: "relative",
        width: "100%",
      }}
    >
      <div
        style={{
          background: "linear-gradient(135deg, #954cf2 0%, #5412c3 100%)",
          borderRadius: "999px",
          height: "420px",
          opacity: 0.18,
          position: "absolute",
          right: "-90px",
          top: "-100px",
          width: "420px",
        }}
      />
      <div
        style={{
          alignItems: "flex-start",
          background: "rgba(255,255,255,0.88)",
          border: "2px solid rgba(107,21,198,0.18)",
          borderRadius: "40px",
          boxShadow: "0 24px 80px rgba(84,18,195,0.16)",
          display: "flex",
          flexDirection: "column",
          padding: "58px 64px",
          width: "100%",
        }}
      >
        <div
          style={{
            alignItems: "center",
            color: "#6b15c6",
            display: "flex",
            fontSize: "26px",
            fontWeight: 700,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
          }}
        >
          Resume Builder
        </div>
        <div
          style={{
            display: "flex",
            fontSize: "68px",
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1.05,
            marginTop: "24px",
            maxWidth: "920px",
          }}
        >
          Create a CV That Stands Out
        </div>
        <div
          style={{
            color: "#494452",
            display: "flex",
            fontSize: "28px",
            lineHeight: 1.4,
            marginTop: "26px",
          }}
        >
          ATS-friendly templates. Guided steps. Easy PDF downloads.
        </div>
      </div>
    </div>,
    size,
  );
}
