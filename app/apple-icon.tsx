import { ImageResponse } from "next/og";
import { ImageMonogram } from "./image-monogram";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: "100%", height: "100%", background: "#123c3c" }}>
      <ImageMonogram size={128} />
    </div>,
    size,
  );
}
