"use client";

import { ArrowDownToLine, ArrowUpRight, Grid2X2, List, Search, X } from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useId, useSyncExternalStore } from "react";
import { matchingSkills, type CatalogSkill } from "./catalog-data";
import { PublicationCover } from "./publication-cover";
import { comparePublications, publicationNumber } from "@/lib/publications";
import "./catalog.css";

const catalogChange = "skillpress:catalog";
const viewPreference = "skillpress.collectionView";
type View = "gallery" | "index";

function trackUrl(listener: () => void) {
  window.addEventListener("popstate", listener);
  window.addEventListener(catalogChange, listener);
  window.addEventListener("storage", listener);
  return () => {
    window.removeEventListener("popstate", listener);
    window.removeEventListener(catalogChange, listener);
    window.removeEventListener("storage", listener);
  };
}

function getView(): View {
  try {
    return window.localStorage.getItem(viewPreference) === "index" ? "index" : "gallery";
  } catch {
    return "gallery";
  }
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

const formatIssue = (issue: number) => String(issue).padStart(2, "0");

function DownloadLink({ skill }: { skill: CatalogSkill }) {
  if (!skill.downloadUrl) return null;
  return (
    <a href={skill.downloadUrl} download className="catalog-download" aria-label={`Download ${skill.name} ZIP`}>
      <span>ZIP</span><ArrowDownToLine aria-hidden="true" size={14} />
    </a>
  );
}

function GalleryItem({ skill, heading: Heading, issue }: { skill: CatalogSkill; heading: "h2" | "h3"; issue: number }) {
  return (
    <article className="gallery-item">
      <Link href={`/skills/${skill.slug}`} className="gallery-link" prefetch={false}>
        <div className="gallery-art" aria-hidden="true"><PublicationCover {...skill} index={issue} /></div>
        <Heading className="gallery-name">{skill.name}<ArrowUpRight aria-hidden="true" size={19} /></Heading>
      </Link>
      <p className="gallery-description">{skill.intro ?? skill.description}</p>
      <div className="gallery-caption">
        <div>
          <span>{formatIssue(issue)} / {skill.category}</span>
          <span className="catalog-status">v{skill.version} · {skill.status}</span>
        </div>
        <DownloadLink skill={skill} />
      </div>
    </article>
  );
}

function IndexItem({ skill, heading: Heading, issue }: { skill: CatalogSkill; heading: "h2" | "h3"; issue: number }) {
  return (
    <article className="index-item">
      <span className="index-number">{formatIssue(issue)}</span>
      <Heading className="index-name"><Link href={`/skills/${skill.slug}`} prefetch={false}>{skill.name}<ArrowUpRight aria-hidden="true" size={17} /></Link></Heading>
      <span className="index-category">{skill.category}</span>
      <p className="index-description">{skill.intro ?? skill.description}</p>
      <span className="index-version">v{skill.version} <small>{skill.status}</small></span>
      <DownloadLink skill={skill} />
    </article>
  );
}

export function Catalog({ skills, heading: Heading = "h3" }: { skills: CatalogSkill[]; heading?: "h2" | "h3" }) {
  const queryId = useId();
  const orderId = useId();
  const search = useSyncExternalStore(trackUrl, getUrlQuery, () => "");
  const preferredView = useSyncExternalStore(trackUrl, getView, () => "gallery");
  const params = new URLSearchParams(search);
  const view = params.get("view") === "index" || params.get("view") === "gallery" ? params.get("view") : preferredView;
  const query = params.get("q") ?? "";
  const categories = Array.from(new Set(skills.map((skill) => skill.category))).sort();
  const requestedCategory = params.get("category") ?? "";
  const category = categories.includes(requestedCategory) ? requestedCategory : "";
  const sort = params.get("sort");
  const order = sort === "release" || sort === "name" ? sort : "edition";
  const entries = matchingSkills(skills, query, category, order);
  const issues = new Map([...skills].sort(comparePublications).map((skill, index) => [skill.slug, publicationNumber(skill.slug, index + 1)]));
  if (order === "edition") entries.sort(comparePublications);
  const hasFilters = query !== "" || category !== "" || order !== "edition";
  const canSortByDate = skills.some((skill) => skill.releaseDate);
  const Item = view === "index" ? IndexItem : GalleryItem;

  function chooseView(next: View) {
    try {
      window.localStorage.setItem(viewPreference, next);
    } catch {
      // The URL still tracks the view when local storage is unavailable.
    }
    updateFilters({ view: next }, true);
  }

  function clearFilters() {
    updateFilters({ q: "", category: "", sort: "" });
    document.getElementById(queryId)?.focus({ preventScroll: true });
  }

  return (
    <div className="catalog">
      <Suspense fallback={null}><SyncCatalogNavigation /></Suspense>
      <div className="catalog-toolbar">
        <p className="catalog-count" role="status">{String(entries.length).padStart(2, "0")} / {String(skills.length).padStart(2, "0")} skills</p>
        <div className="catalog-controls">
          <label className="catalog-input" htmlFor={queryId}>
            <Search size={16} aria-hidden="true" />
            <span className="catalog-visually-hidden">Find a skill</span>
            <input id={queryId} type="search" value={query} placeholder="Search…" onChange={(event) => updateFilters({ q: event.target.value }, true)} />
          </label>
          <div className="catalog-select">
            <label className="catalog-visually-hidden" htmlFor={orderId}>Sort by</label>
            <select id={orderId} value={order} onChange={(event) => updateFilters({ sort: event.target.value === "edition" ? "" : event.target.value })}>
              <option value="edition">Edition</option>
              <option value="name">Name</option>
              {canSortByDate && <option value="release">Release date</option>}
            </select>
          </div>
          <div className="catalog-view" role="group" aria-label="Collection view">
            <button type="button" aria-pressed={view === "gallery"} onClick={() => chooseView("gallery")}><Grid2X2 size={14} aria-hidden="true" /><span>Gallery</span></button>
            <button type="button" aria-pressed={view === "index"} onClick={() => chooseView("index")}><List size={15} aria-hidden="true" /><span>Index</span></button>
          </div>
        </div>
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
      {entries.length ? (
        <div key={view} className={view === "index" ? "catalog-index" : "catalog-gallery"} data-view={view}>
          {entries.map((skill) => <Item key={skill.slug} skill={skill} heading={Heading} issue={issues.get(skill.slug) ?? 1} />)}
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
