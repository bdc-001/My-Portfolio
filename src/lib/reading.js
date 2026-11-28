import { useEffect, useState } from "react";

/** Per-post reading progress, kept only in this browser. */
const KEY = "kh:reading:v1";
const MAX_AGE = 1000 * 60 * 60 * 24 * 45;
export const WORDS_PER_MINUTE = 230;

const readAll = () => {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? {};
  } catch {
    return {};
  }
};

export const loadReading = (slug) => {
  const entry = readAll()[slug];
  if (!entry || Date.now() - entry.t > MAX_AGE) return null;
  return entry;
};

export const saveReading = (slug, entry) => {
  try {
    const all = readAll();
    all[slug] = { ...all[slug], ...entry, t: Date.now() };
    localStorage.setItem(KEY, JSON.stringify(all));
  } catch {
    /* storage full or blocked */
  }
};

export const useReading = (slug) => {
  const [entry, setEntry] = useState(null);
  useEffect(() => setEntry(loadReading(slug)), [slug]);
  return entry;
};

export const countWords = (block) => {
  const lines = (block.lines ?? []).map((line) => (typeof line === "string" ? line : line?.text));
  const text = [block.text, ...(block.items ?? []), ...lines].filter((part) => typeof part === "string").join(" ");
  return text.split(/\s+/).filter(Boolean).length;
};

export const minutes = (words) => Math.max(1, Math.round(words / WORDS_PER_MINUTE));
