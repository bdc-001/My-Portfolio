import { parseBlocks, slugify } from "./markdown.js";

const metas = import.meta.glob("../content/blog/*/index.md", { query: "?meta", import: "default", eager: true });
const bodies = import.meta.glob("../content/blog/*/index.md", { query: "?body", import: "default" });
const assets = import.meta.glob("../content/blog/*/*.{webp,avif,jpg,jpeg,png,gif}", {
  query: "?url",
  import: "default",
  eager: true,
});

const folderOf = (file) => file.slice(0, file.lastIndexOf("/"));

/** Resolves `./photo.webp` against the post's folder; absolute and remote URLs pass through. */
const resolveAsset = (folder, src) => {
  if (!src) return null;
  if (/^(https?:)?\/\//.test(src) || src.startsWith("/")) return src;
  return assets[`${folder}/${src.replace(/^\.\//, "")}`] ?? null;
};

export const POSTS = Object.entries(metas)
  .filter(([, meta]) => import.meta.env.DEV || !meta.draft)
  .map(([file, meta]) => {
    const folder = folderOf(file);
    return {
      ...meta,
      tags: meta.tags ?? [],
      summary: meta.summary ?? [],
      coverImage: resolveAsset(folder, meta.cover),
      loadBody: () => bodies[file]().then((body) => parseContent(body, folder)),
    };
  })
  .sort((a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)) || Number(Boolean(a.listLast)) - Number(Boolean(b.listLast)) || b.date.localeCompare(a.date));

export const LATEST_SLUG = POSTS[0]?.slug;

/** The pinned lead story: the post marked `featured: true`, else the newest. */
export const FEATURED_POST = POSTS.find((post) => post.featured) ?? POSTS[0];

export const SERIES = {
  "end-of-ai": {
    title: "The end of AI",
    blurb: "What the end of AI actually looks like, for your paycheck, your industry and your classroom. The first essay is the income groups. The rest go deeper.",
  },
};

/** Posts in a series ordered by their `part`; part 1 is the hub essay. */
export const getSeries = (id) =>
  id && SERIES[id]
    ? { id, ...SERIES[id], posts: POSTS.filter((post) => post.series === id).sort((a, b) => Number(a.part) - Number(b.part)) }
    : null;

export const getPost = (slug) => POSTS.find((post) => post.slug === slug);

export const getAdjacentPosts = (slug) => {
  const index = POSTS.findIndex((post) => post.slug === slug);
  return {
    newer: index > 0 ? POSTS[index - 1] : null,
    older: index >= 0 && index < POSTS.length - 1 ? POSTS[index + 1] : null,
  };
};

/** Posts sharing the most tags with `post`, newest first, topped up with the latest posts. */
export const getRelatedPosts = (post, limit = 3) => {
  const others = POSTS.filter((candidate) => candidate.slug !== post.slug);
  const scored = others
    .map((candidate) => ({ candidate, score: candidate.tags.filter((tag) => post.tags.includes(tag)).length }))
    .sort((a, b) => b.score - a.score || b.candidate.date.localeCompare(a.candidate.date))
    .map(({ candidate }) => candidate);
  return scored.slice(0, limit);
};

export const ALL_TAGS = Array.from(new Set(POSTS.flatMap((post) => post.tags)));

export const searchPosts = (posts, query) => {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!terms.length) return posts;
  return posts.filter((post) => {
    const haystack = `${post.title} ${post.excerpt} ${post.tags.join(" ")}`.toLowerCase();
    return terms.every((term) => haystack.includes(term));
  });
};

export function formatDate(dateString, { month = "short" } = {}) {
  const [year, monthIndex, day] = dateString.split("-").map(Number);
  return new Date(year, monthIndex - 1, day).toLocaleDateString("en-GB", {
    day: "numeric",
    month,
    year: "numeric",
  });
}

export { slugify };

/** Parses a post body. Image paths resolve against the post folder's bundled assets. */
export function parseContent(content, folder = "") {
  return parseBlocks(content, (src) => resolveAsset(folder, src));
}
