import type { MetadataRoute } from "next";
import { getSkills } from "@/lib/skills.mjs";
import { siteUrl } from "@/lib/site";
import { skillTopicPath, skillTopics } from "@/lib/skill-topics";
import { guides } from "./docs/content";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/skills", "/about", "/changelog", "/docs",
    ...guides.map(({ slug }) => `/docs/${slug}`),
    ...getSkills().map(({ slug }) => `/skills/${slug}`),
    ...skillTopics.map(({ slug }) => skillTopicPath(slug)),
  ];
  return paths.map((path) => ({ url: siteUrl(path) }));
}
