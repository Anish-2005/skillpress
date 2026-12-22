import { ImageResponse } from "next/og";
import { ImageMonogram } from "./image-monogram";

export const socialSize = { width: 1200, height: 630 };

const petrol = "#123c3c";
const citron = "#dff482";
const ice = "#f0f7ee";
const mint = "#bbd5c8";

export function makeSocialImage({ label, title, summary, accent = citron }: {
  label: string;
  title: string;
  summary: string;
  accent?: string;
}) {
  const titleSize = title.length > 19 ? 71 : title.length > 13 ? 88 : 113;
  return new ImageResponse(
    <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: 62, width: "100%", height: "100%", background: petrol, color: ice }}>
      <div style={{ position: "absolute", display: "flex", width: 526, height: 526, borderRadius: "50%", border: "1px solid #44716a", right: -48, top: 58 }} />
      <div style={{ position: "absolute", display: "flex", width: 398, height: 398, borderRadius: "50%", border: "1px solid #44716a", right: 16, top: 122 }} />
      <div style={{ position: "absolute", display: "flex", right: 67, top: 173 }}>
        <ImageMonogram size={296} />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 24, fontWeight: 700, letterSpacing: -.5 }}>
        <ImageMonogram size={37} />
        <span>Skillpress</span>
      </div>
      <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center", width: 700 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 11, fontSize: 24, color: citron }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: accent }} />
          {label}
        </div>
        <div style={{ display: "flex", marginTop: 8, fontSize: titleSize, fontWeight: 800, lineHeight: 1, letterSpacing: -5 }}>
          {title}
        </div>
        <div style={{ display: "flex", marginTop: 18, maxWidth: 660, fontSize: 25, lineHeight: 1.36, color: mint }}>{summary}</div>
      </div>
      <div style={{ display: "flex", gap: 16, alignItems: "center", fontSize: 19, color: mint }}>
        <span>Anish Seth</span>
        <div style={{ width: 3, height: 3, borderRadius: "50%", background: citron }} />
        <span>skills.anishseth.in</span>
      </div>
    </div>,
    socialSize,
  );
}
