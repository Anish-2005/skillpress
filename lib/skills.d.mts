export type SkillStatus = 'candidate' | 'verified' | 'draft' | 'retired';

export interface SkillFile {
  path: string;
  content: string | null;
  bytes: number;
}

export interface Skill {
  slug: string;
  name: string;
  description: string;
  intro: string | null;
  category: string;
  version: string;
  status: SkillStatus;
  tags: string[];
  accent: string;
  icon: string;
  featured: boolean;
  starterPrompt: string;
  files: SkillFile[];
  markdown: string;
  instructions: string;
  downloadUrl: string | null;
  sourceUrl: string;
  releaseDate: string | null;
  requirements: string[];
  inputs: string[];
  outputs: string[];
  limitations: string[];
  related: string[];
  preview: { path: string; label: string } | null;
  examples: (SkillFile & { content: string })[];
}

export function isPublicPath(path: unknown): boolean;
export function readResource(folder: string, path: string): Buffer;
export function discoverSkills(root: string): Skill[];
export function getSkills(): Skill[];
export function getSkill(slug: string): Skill | undefined;
