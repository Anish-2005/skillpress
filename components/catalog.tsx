"use client";

import { ArrowDownToLine, ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useSyncExternalStore } from "react";
import { matchingSkills, type CatalogSkill } from "./catalog-data";
import { SkillArt } from "./skill-art";
import "./catalog.css";

const catalogChange = "skillpress:catalog";

function trackUrl(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(catalogChange, listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(catalogChange, listener);
  };
}

function getUrlQuery() {
  return window.location.search;
}

function SyncCatalogNavigation() {
  const params = useSearchParams();
  useEffect(() => {
    window.dispatchEvent(new Event(catalogChange));
  }, [params]);
  return null;
}

function updateFilters(values: Record<string, string>, replace = false) {
  const url = new URL(window.location.href);
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (replace) window.history.replaceState(null, "", url);
  else window.history.pushState(null, "", url);
  window.dispatchEvent(new Event(catalogChange));
}

function SkillCard({ skill, heading: Heading }: { skill: CatalogSkill; heading: "h2" | "h3" }) {
  return (
    <article className="catalog-card">
      <SkillArt slug={skill.slug} icon={skill.icon} accent={skill.accent} />
      <div className="catalog-card-content">
        <div className="catalog-card-meta">
          <span>{skill.category}</span><span>v{skill.version}</span>
        </div>
        <Heading className="catalog-card-heading"><Link href={`/skills/${skill.slug}`}>{skill.name}<ArrowUpRight aria-hidden="true" size={19} /></Link></Heading>
        <p>{skill.intro ?? skill.description}</p>
        <div className="catalog-card-footer">
          <span className={`catalog-status catalog-status-${skill.status}`}>{skill.status}</span>
          {skill.downloadUrl && (
            <a href={skill.downloadUrl} download className="catalog-download" aria-label={`Download ${skill.name} ZIP`}>
              <ArrowDownToLine aria-hidden="true" size={15} /> ZIP
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export function Catalog({ skills, heading: Heading = "h3" }: { skills: CatalogSkill[]; heading?: "h2" | "h3" }) {
  const queryId = useId();
  const orderId = useId();
  const search = useSyncExternalStore(trackUrl, getUrlQuery, () => "");
  const params = new URLSearchParams(search);
  const query = params.get("q") ?? "";
  const categories = Array.from(new Set(skills.map((skill) => skill.category))).sort();
  const requestedCategory = params.get("category") ?? "";
  const category = categories.includes(requestedCategory) ? requestedCategory : "";
  const order = params.get("sort") === "release" ? "release" : "name";
  const entries = matchingSkills(skills, query, category, order);
  const hasFilters = query !== "" || category !== "" || order !== "name";
  const canSortByDate = skills.some((skill) => skill.releaseDate);

  function clearFilters() {
    updateFilters({ q: "", category: "", sort: "" });
    document.getElementById(queryId)?.focus({ preventScroll: true });
  }

  return (
    <div className="catalog">
      <Suspense fallback={null}><SyncCatalogNavigation /></Suspense>
      <div className="catalog-toolbar">
        <label className="catalog-input" htmlFor={queryId}>
          <Search size={17} aria-hidden="true" />
          <span className="catalog-visually-hidden">Find a skill</span>
          <input id={queryId} type="search" value={query} placeholder="Find a skill…" onChange={(event) => updateFilters({ q: event.target.value }, true)} />
        </label>
        {canSortByDate && (
          <div className="catalog-select">
            <label htmlFor={orderId}>Sort by</label>
            <select id={orderId} value={order} onChange={(event) => updateFilters({ sort: event.target.value === "name" ? "" : event.target.value })}>
              <option value="name">Name</option>
              <option value="release">Release date</option>
            </select>
          </div>
        )}
      </div>
      <div className="catalog-filters">
        <div role="group" aria-label="Filter by category" className="catalog-categories">
          {["", ...categories].map((item) => (
            <button key={item} type="button" aria-pressed={category === item} onClick={() => updateFilters({ category: item })}>
              {item || "All skills"}
            </button>
          ))}
        </div>
        {hasFilters && <button className="catalog-clear" type="button" onClick={clearFilters}><X aria-hidden="true" size={14} /> Clear filters</button>}
      </div>
      <p className="catalog-count" role="status">{entries.length} {entries.length === 1 ? "skill" : "skills"}</p>
      {entries.length ? (
        <div className="catalog-grid">
          {entries.map((skill) => <SkillCard key={skill.slug} skill={skill} heading={Heading} />)}
        </div>
      ) : (
        <div className="catalog-empty">
          <Heading>{skills.length ? "No matching skills" : "No skills are available yet"}</Heading>
          {skills.length > 0 && <p>Try a different term or clear the current category.</p>}
        </div>
      )}
    </div>
  );
}
