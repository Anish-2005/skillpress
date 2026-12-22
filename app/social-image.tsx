import { ImageResponse } from "next/og";
import { ImageMonogram } from "./image-monogram";

export const socialSize = { width: 1200, height: 630 };

const paper = "#f6f5f0";
const ink = "#161613";
const rule = "#c5c3ba";
const red = "#b5331a";

export function makeSocialImage({ label, title, summary, accent = red }: {
  label: string;
  title: string;
  summary: string;
  accent?: string;
}) {
  const titleSize = title.length > 19 ? 74 : title.length > 13 ? 86 : 107;
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", padding: 55, width: "100%", height: "100%", background: paper, color: ink }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", paddingBottom: 16, borderBottom: "1px solid " + rule }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 22, fontWeight: 700, letterSpacing: 2 }}>
          <ImageMonogram size={46} ink={ink} accent={red} />
          <span style={{ borderLeft: "1px solid " + rule, paddingLeft: 16 }}>SKILLPRESS</span>
        </div>
        <span style={{ fontSize: 20, color: "#565652" }}>ANISH SETH</span>
      </div>
      <div style={{ display: "flex", flex: 1, alignItems: "stretch", borderBottom: "1px solid " + rule }}>
        <div style={{ display: "flex", flex: 1, flexDirection: "column", justifyContent: "center", paddingRight: 40 }}>
          <div style={{ display: "flex", fontSize: 20, letterSpacing: 2, color: red, fontWeight: 700 }}>{label.toUpperCase()}</div>
          <div style={{ display: "flex", marginTop: 4, fontSize: titleSize, fontWeight: 800, lineHeight: .95, letterSpacing: -5 }}>
            {title.toUpperCase()}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 26, lineHeight: 1.32, color: "#51514d" }}>{summary}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 255, borderLeft: "1px solid " + rule }}>
          <ImageMonogram size={152} ink={ink} accent={red} />
        </div>
      </div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", paddingTop: 16, fontSize: 18, color: "#565652" }}>
        <span>skills.anishseth.in</span>
        <svg width="57" height="15" viewBox="0 0 57 15">
          <path d="M.5 0v15M7.5 5v10M14.5 5v10M21.5 5v10M28.5 0v15M35.5 5v10M42.5 5v10M49.5 5v10" stroke="#77776f" />
          <path d="M56.5 0v15" stroke={accent} strokeWidth="2" />
        </svg>
      </div>
    </div>,
    socialSize,
  );
}
