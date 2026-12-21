import { makeSocialImage } from "./social-image";

export const alt = "Skillpress by Anish Seth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return makeSocialImage({
    label: "By Anish Seth",
    title: "Skills built through practice.",
    summary: "Crafted workflows. Exceptional outputs.",
  });
}
