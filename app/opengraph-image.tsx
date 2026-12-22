import { makeSocialImage } from "./social-image";

export const alt = "Skillpress by Anish Seth";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return makeSocialImage({
    label: "Independent digital press",
    title: "Skillpress",
    summary: "The things I taught my agents to do.",
  });
}
