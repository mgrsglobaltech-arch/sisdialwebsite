import { ImageResponse } from "next/og";

export const alt = "Sisdial: your ad, on the move. LED hologram vehicle and 3D hologram backpack advertising in Andhra Pradesh & Telangana.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, color: "#fff",
        background: "radial-gradient(120% 90% at 50% 0%, #1A2230 0%, #0E1218 55%, #0A0C0F 85%)", fontFamily: "serif" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="64" height="72" viewBox="0 0 100 112"><path d="M20 4 H90 L8 86 V16 Q8 4 20 4 Z" fill="#99C353" /><path d="M92 6 V78 Q92 90 80 90 H72 L54 110 L60 90 H10 Z" fill="#7A7A7A" /></svg>
          <div style={{ display: "flex", fontSize: 44, fontWeight: 700, letterSpacing: 1 }}><span style={{ color: "#99C353" }}>SIS</span><span style={{ color: "#B5B5B5" }}>DIAL</span></div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 104, lineHeight: 1, fontWeight: 700, display: "flex", gap: 24 }}><span>Your ad,</span><span style={{ color: "#99C353", fontStyle: "italic" }}>on the move.</span></div>
          <div style={{ fontSize: 34, color: "#C9CCD1", marginTop: 28, fontFamily: "sans-serif" }}>LED hologram vehicles & 3D hologram backpacks · Andhra Pradesh & Telangana</div>
        </div>
        <div style={{ display: "flex", gap: 16, fontFamily: "sans-serif", fontSize: 28 }}>
          <span style={{ background: "#99C353", color: "#14161A", padding: "10px 22px", borderRadius: 999, fontWeight: 700 }}>From ₹1,000 per vehicle per day</span>
          <span style={{ border: "2px solid rgba(255,255,255,.3)", padding: "8px 22px", borderRadius: 999 }}>Daily GPS video proof</span>
        </div>
      </div>
    ),
    size,
  );
}
