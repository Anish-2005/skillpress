"use client";

import { ArrowUpRight, Search, X } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState, type KeyboardEvent } from "react";
import { matchingSkills, type CatalogSkill } from "./catalog-data";
import { comparePublications, publicationNumber } from "@/lib/publications";
import "./catalog.css";

export function SiteSearch({ skills }: { skills: CatalogSkill[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const restoreFocus = useRef<HTMLElement | null>(null);
  const input = useRef<HTMLInputElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(false);
  const needle = query.trim().toLowerCase();
  const results = open ? matchingSkills(skills, query).sort(
    (a, b) => Number(b.slug.startsWith(needle)) - Number(a.slug.startsWith(needle)),
  ) : [];
  const visible = results.slice(0, 7);
  const issues = open
    ? new Map([...skills].sort(comparePublications).map((skill, index) => [skill.slug, publicationNumber(skill.slug, index + 1)]))
    : null;

  const openSearch = useCallback(() => {
    if (dialog.current?.open) {
      input.current?.focus();
      return;
    }
    const focused = document.activeElement;
    restoreFocus.current = focused instanceof HTMLElement && focused !== document.body ? focused : trigger.current;
    setOpen(true);
  }, []);

  useEffect(() => {
    if (!open || !dialog.current || dialog.current.open) return;
    dialog.current.showModal();
    input.current?.focus();
  }, [open]);

  useEffect(() => {
    function searchShortcut(event: globalThis.KeyboardEvent) {
      if (event.key.toLowerCase() !== "k" || (!event.metaKey && !event.ctrlKey) || event.altKey) return;
      event.preventDefault();
      openSearch();
    }
    window.addEventListener("keydown", searchShortcut);
    return () => window.removeEventListener("keydown", searchShortcut);
  }, [openSearch]);

  function moveFocus(event: KeyboardEvent<HTMLDialogElement>) {
    const links = Array.from(list.current?.querySelectorAll("a") ?? []);
    if (event.key === "Enter" && event.target === input.current && links.length) {
      event.preventDefault();
      links[0].click();
    }
    if (event.key !== "ArrowDown" && event.key !== "ArrowUp") return;
    const index = links.findIndex((link) => link === event.target);
    if (index === -1 && event.target !== input.current) return;
    event.preventDefault();
    if (event.key === "ArrowDown") (links[index + 1] ?? input.current)?.focus();
    else (index === -1 ? links.at(-1) : links[index - 1] ?? input.current)?.focus();
  }

  function closeSearch() {
    dialog.current?.close();
  }

  return (
    <>
      <button ref={trigger} type="button" className="site-search-trigger" onClick={openSearch} aria-keyshortcuts="Control+K Meta+K">
        <Search size={17} aria-hidden="true" /><span>Search</span>
      </button>
      {open && <dialog
        ref={dialog}
        aria-label="Search the collection"
        className="site-search-dialog"
        onKeyDown={moveFocus}
        onClick={(event) => { if (event.target === event.currentTarget) closeSearch(); }}
        onClose={() => {
          setOpen(false);
          setQuery("");
          restoreFocus.current?.focus();
        }}
      >
        <div className="site-search-panel">
          <div className="site-search-field">
            <Search size={20} aria-hidden="true" />
            <input ref={input} type="search" aria-label="Search skills" value={query} placeholder="Search skills…" onChange={(event) => setQuery(event.target.value)} />
            <button type="button" className="site-search-close" aria-label="Close search" onClick={closeSearch}><X size={18} aria-hidden="true" /></button>
          </div>
          <p className="catalog-visually-hidden" role="status">{results.length} {results.length === 1 ? "match" : "matches"}</p>
          {visible.length ? (
            <ul ref={list} className="site-search-results">
              {visible.map((skill) => (
                <li key={skill.slug}>
                  <Link href={`/skills/${skill.slug}`} prefetch={false} onClick={closeSearch}>
                    <span className="site-search-result-issue" aria-hidden="true">{String(issues?.get(skill.slug)).padStart(2, "0")}</span>
                    <span><strong>{skill.name}</strong><small>{skill.category}</small></span>
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          ) : <p className="site-search-empty">No matching skills. Try a different term.</p>}
          <Link className="site-search-all" href={query ? `/skills?q=${encodeURIComponent(query)}` : "/skills"} onClick={closeSearch}>
            Browse {query ? "matching skills" : "the collection"} <ArrowUpRight size={15} aria-hidden="true" />
          </Link>
        </div>
      </dialog>}
    </>
  );
}
