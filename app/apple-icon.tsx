import { ImageResponse } from "next/og";
import { ImageMonogram } from "./image-monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", background: "#f6f5f0" }}>
      <ImageMonogram size={133} ink="#161613" accent="#b5331a" />
    </div>,
    size,
  );
}
