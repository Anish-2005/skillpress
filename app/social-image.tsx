import { ImageResponse } from "next/og";

export const socialSize = { width: 1200, height: 630 };

export function makeSocialImage({ label, title, summary, accent = "#ff6b35" }: {
  label: string;
  title: string;
  summary: string;
  accent?: string;
}) {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", padding: 62, background: "#0a0a0b", color: "#f5f5f3", borderTop: `8px solid ${accent}` }}>
      <div style={{ display: "flex", alignItems: "center", gap: 18, fontWeight: 700, fontSize: 28 }}>
        <svg width="38" height="38" viewBox="0 0 36 36" fill="none"><path d="M6 10 18 4l12 6-12 6-12-6Z" fill={accent}/><path d="m6 16 12 6 12-6M6 22l12 6 12-6M11 28l7 4 7-4" stroke={accent} strokeWidth="2" strokeLinejoin="round" strokeLinecap="square"/></svg>
        <span>Skillpress</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", flex: 1, justifyContent: "center" }}>
        <div style={{ display: "flex", color: accent, fontSize: 23, letterSpacing: 2 }}>{label.toUpperCase()}</div>
        <div style={{ display: "flex", marginTop: 8, fontWeight: 700, fontSize: 76, letterSpacing: -4 }}>{title}</div>
        <div style={{ display: "flex", marginTop: 15, maxWidth: 925, fontSize: 29, color: "#a1a1aa" }}>{summary}</div>
      </div>
      <div style={{ display: "flex", borderTop: "1px solid #27272a", paddingTop: 22, color: "#a1a1aa", fontSize: 20 }}>
        skills.anishseth.in
      </div>
    </div>,
    socialSize,
  );
}
