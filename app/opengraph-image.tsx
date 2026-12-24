import { makeSocialImage } from "./social-image";

export const alt = "Skillpress by Anish Seth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return makeSocialImage({
    label: "Downloadable AI agent skills",
    title: "Skillpress",
    summary: "Reusable workflows for engineering, design, and creative production.",
  });
}
