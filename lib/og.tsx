import { ImageResponse } from "next/og";

/** Square share image: WhatsApp and most apps show a square crop, so the logo sits dead centre. */
export const ogSize = { width: 1200, height: 1200 };

export function ogCard({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#FFFFFF", color: "#0F1B2D", fontFamily: "sans-serif", position: "relative" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 14, background: "linear-gradient(90deg,#F5A524,rgba(245,165,36,0.2))", display: "flex" }} />
        <svg width="620" height="364" viewBox="0 0 150 88">
          <path d="M48 14H98V64H77.5A13 13 0 0 0 54.5 64H40V22Z" fill="#F5A524" />
          <path d="M102 26H120L134 44V64H129.5A13 13 0 0 0 106.5 64H102Z" fill="#F5A524" />
          <circle cx="66" cy="70" r="10" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="4" />
          <circle cx="118" cy="70" r="10" fill="#FFFFFF" stroke="#0F1B2D" strokeWidth="4" />
          <rect x="8" y="37.5" width="24" height="5" fill="#1B3558" />
          <rect x="18" y="23.5" width="14" height="5" fill="#1B3558" />
          <rect x="22" y="51.5" width="10" height="5" fill="#1B3558" />
        </svg>
        <span style={{ marginTop: 10, fontSize: 112, fontWeight: 800, letterSpacing: 6 }}>TECHSTERSOL</span>
        <span style={{ fontSize: 44, letterSpacing: 22, color: "#1B3558" }}>LOGISTICS</span>
        <span style={{ marginTop: 46, fontSize: 36, letterSpacing: 6, color: "#8A5200", textTransform: "uppercase" }}>{kicker}</span>
        <span style={{ marginTop: 12, fontSize: 56, fontWeight: 800, textTransform: "uppercase", textAlign: "center", padding: "0 70px" }}>{title}</span>
        <span style={{ marginTop: 14, fontSize: 30, color: "#5B6573", textAlign: "center", padding: "0 80px" }}>{sub}</span>
      </div>
    ),
    ogSize,
  );
}
