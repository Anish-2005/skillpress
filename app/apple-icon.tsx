import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", background: "#111113" }}>
      <svg width="132" height="132" viewBox="0 0 36 36" fill="none">
        <path d="M6 10 18 4l12 6-12 6-12-6Z" fill="#ff6b35" />
        <path d="m6 16 12 6 12-6M6 22l12 6 12-6M11 28l7 4 7-4" stroke="#ff6b35" strokeWidth="2" strokeLinejoin="round" strokeLinecap="square" />
      </svg>
    </div>,
    size,
  );
}
