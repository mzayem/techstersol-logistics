import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Shared 1200x630 share card: navy, amber truck mark, headline and a small kicker. */
export function ogCard({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0F1B2D", color: "#F4F2EE", padding: 72, fontFamily: "sans-serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="120" height="64" viewBox="0 0 150 80">
            <path d="M48 14H98V64H77.5A13 13 0 0 0 54.5 64H40V22Z" fill="#F5A524" />
            <path d="M102 26H120L134 44V64H129.5A13 13 0 0 0 106.5 64H102Z" fill="#F5A524" />
            <rect x="8" y="37.5" width="24" height="5" fill="#E8EAED" />
            <rect x="18" y="23.5" width="14" height="5" fill="#E8EAED" />
            <rect x="22" y="51.5" width="10" height="5" fill="#E8EAED" />
          </svg>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 40, fontWeight: 800, letterSpacing: 2 }}>TECHSTERSOL</span>
            <span style={{ fontSize: 20, letterSpacing: 10, color: "#E8EAED" }}>LOGISTICS</span>
          </div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <span style={{ fontSize: 26, letterSpacing: 6, color: "#F5A524", textTransform: "uppercase" }}>{kicker}</span>
          <span style={{ marginTop: 16, fontSize: 88, fontWeight: 800, lineHeight: 1.02, textTransform: "uppercase" }}>{title}</span>
          <span style={{ marginTop: 22, fontSize: 32, color: "#A9B2BE" }}>{sub}</span>
        </div>
        <div style={{ display: "flex", height: 8, width: "100%", background: "linear-gradient(90deg,#F5A524,rgba(245,165,36,0))" }} />
      </div>
    ),
    ogSize,
  );
}
