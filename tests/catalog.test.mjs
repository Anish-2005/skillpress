import test from "node:test";
import assert from "node:assert/strict";
import { matchingSkills } from "../components/catalog-data.ts";

const skills = [
  { name: "Pulsecut", slug: "pulsecut", category: "creative", description: "Render a story reel", tags: ["audio"], releaseDate: null },
  { name: "Inkframe", slug: "inkframe", category: "creative", description: "Match a reference shot", tags: ["video"], releaseDate: "2026-01-02" },
  { name: "Writeguard", slug: "writeguard", category: "engineering", description: "Require approval", tags: ["audit"], releaseDate: "2026-02-15" },
];

const names = (results) => results.map(({ name }) => name);

test("search matches terms across names, tags, categories, and descriptions", () => {
  assert.deepEqual(names(matchingSkills(skills, "  AUDIO reel ")), ["Pulsecut"]);
  assert.deepEqual(names(matchingSkills(skills, "creative shot")), ["Inkframe"]);
  assert.deepEqual(matchingSkills(skills, "portfolio"), []);
});

test("category filtering combines with search", () => {
  assert.deepEqual(names(matchingSkills(skills, "", "creative")), ["Inkframe", "Pulsecut"]);
  assert.deepEqual(matchingSkills(skills, "video", "engineering"), []);
});

test("date order puts dated releases first and name order leaves the source intact", () => {
  assert.deepEqual(names(matchingSkills(skills, "", "", "release")), ["Writeguard", "Inkframe", "Pulsecut"]);
  assert.deepEqual(names(matchingSkills(skills, "")), ["Inkframe", "Pulsecut", "Writeguard"]);
  assert.deepEqual(names(skills), ["Pulsecut", "Inkframe", "Writeguard"]);
});
