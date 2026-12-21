import type { Skill } from "@/lib/skills.mjs";

export type CatalogSkill = Pick<Skill,
  "slug" | "name" | "description" | "intro" | "category" | "version" | "status" |
  "tags" | "accent" | "icon" | "releaseDate" | "downloadUrl"
>;

export function toCatalogSkill({
  slug, name, description, intro, category, version, status, tags, accent, icon,
  releaseDate, downloadUrl,
}: CatalogSkill): CatalogSkill {
  return { slug, name, description, intro, category, version, status, tags, accent, icon, releaseDate, downloadUrl };
}

export function matchingSkills(
  skills: CatalogSkill[], query: string, category = "", order = "name",
): CatalogSkill[] {
  const terms = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  return skills.filter((skill) => {
    if (category && skill.category !== category) return false;
    const searchable = [
      skill.name, skill.slug, skill.category, skill.intro, skill.description, ...skill.tags,
    ].join(" ").toLowerCase();
    return terms.every((term) => searchable.includes(term));
  }).sort((a, b) => {
    if (order === "release") {
      const dateDifference = (b.releaseDate ?? "").localeCompare(a.releaseDate ?? "");
      if (dateDifference) return dateDifference;
    }
    return a.name.localeCompare(b.name);
  });
}
