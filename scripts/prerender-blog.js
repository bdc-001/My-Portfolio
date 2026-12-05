import fs from "node:fs";
import path from "node:path";
import { parsePost } from "./vite-plugin-blog.js";
import { parseBlocks } from "../src/lib/markdown.js";

const ROOT = process.cwd();
const DIST = path.join(ROOT, "dist");
const CONTENT = path.join(ROOT, "src/content/blog");
const SITE = "https://keephustling.in";
const SITE_NAME = "Keep Hustling";
const PERSON = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: "Arsalaan Mohammed",
  url: `${SITE}/`,
};
const SERIES_TITLES = {
  "end-of-ai": "The end of AI",
};

const INLINE = /(\*\*[^*]+\*\*|\*[^*\s][^*]*\*|\[[^\]]+\]\([^)\s]+\))/g;

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const inline = (text) =>
  String(text)
    .split(INLINE)
    .map((part) => {
      if (part.startsWith("**") && part.endsWith("**")) return `<strong>${escapeHtml(part.slice(2, -2))}</strong>`;
      const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
      if (link) {
        const label = escapeHtml(link[1]);
        const href = escapeHtml(link[2]);
        return link[2].startsWith("/")
          ? `<a href="${href}">${label}</a>`
          : `<a href="${href}" target="_blank" rel="noopener noreferrer">${label}</a>`;
      }
      if (part.length > 2 && part.startsWith("*") && part.endsWith("*")) return `<em>${escapeHtml(part.slice(1, -1))}</em>`;
      return escapeHtml(part);
    })
    .join("");

const lines = (items) => items.map((line, index) => `${index ? "<br />" : ""}${inline(line)}`).join("");

const renderBlocks = (blocks) =>
  blocks
    .map((block) => {
      if (block.type === "figure") {
        if (!block.src) return "";
        const caption = [block.caption, block.credit].filter(Boolean).map((part) => `<span>${escapeHtml(part)}</span>`).join(" ");
        return `<figure><img src="${escapeHtml(block.src)}" alt="${escapeHtml(block.alt)}" />${caption ? `<figcaption>${caption}</figcaption>` : ""}</figure>`;
      }
      if (block.type === "h2") return `<h2 id="${escapeHtml(block.id)}">${escapeHtml(block.text)}</h2>`;
      if (block.type === "h3") return `<h3 id="${escapeHtml(block.id)}">${escapeHtml(block.text)}</h3>`;
      if (block.type === "ul") return `<ul>${block.items.map((item) => `<li>${inline(item)}</li>`).join("")}</ul>`;
      if (block.type === "ol") return `<ol>${block.items.map((item) => `<li>${inline(item)}</li>`).join("")}</ol>`;
      if (block.type === "quote") return `<blockquote><p>“${inline(block.text)}”</p></blockquote>`;
      if (block.type === "verse") return `<blockquote><p>${lines(block.lines)}</p></blockquote>`;
      if (block.type === "dialogue") {
        return `<div>${block.lines.map((line) => `<p><strong>${escapeHtml(line.speaker)}</strong> ${inline(line.text)}</p>`).join("")}</div>`;
      }
      return `<p>${lines(block.lines)}</p>`;
    })
    .join("\n");

const loadManifest = () => {
  for (const file of [path.join(DIST, ".vite/manifest.json"), path.join(DIST, "manifest.json")]) {
    if (fs.existsSync(file)) return JSON.parse(fs.readFileSync(file, "utf8"));
  }
  throw new Error("Vite manifest not found. Expected dist/.vite/manifest.json.");
};

const findAsset = (manifest, slug, filename) => {
  const suffix = `content/blog/${slug}/${filename}`;
  for (const [key, entry] of Object.entries(manifest)) {
    const src = String(entry?.src || key).split("?")[0].replace(/\\/g, "/");
    if (src.endsWith(suffix) && entry?.file) return `/${entry.file}`;
  }
  return null;
};

const resolveSrc = (manifest, slug, src) => {
  if (!src) return null;
  if (/^(https?:)?\/\//.test(src) || src.startsWith("/")) return src;
  const filename = src.replace(/^\.\//, "");
  const found = findAsset(manifest, slug, filename);
  if (found) return found;
  const from = path.join(CONTENT, slug, filename);
  if (!fs.existsSync(from)) return null;
  const destDir = path.join(DIST, "blog", slug);
  fs.mkdirSync(destDir, { recursive: true });
  fs.copyFileSync(from, path.join(destDir, filename));
  return `/blog/${slug}/${filename}`;
};

const listPosts = () =>
  fs
    .readdirSync(CONTENT, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && fs.existsSync(path.join(CONTENT, entry.name, "index.md")))
    .map((entry) => {
      const source = fs.readFileSync(path.join(CONTENT, entry.name, "index.md"), "utf8");
      const { meta, body } = parsePost(source);
      return { slug: entry.name, meta, body, date: String(meta.date ?? "") };
    })
    .filter((post) => post.meta.draft !== true)
    .sort((a, b) => b.date.localeCompare(a.date));

const wordCount = (body) => body.replace(/!\[[^\]]*\]\([^)]*\)/g, "").split(/\s+/).filter(Boolean).length;

const formatDate = (iso) => {
  const [year, month, day] = String(iso).split("-").map(Number);
  if (!year || !month || !day) return String(iso ?? "");
  return new Date(year, month - 1, day).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
};

const replaceMeta = (html, attr, key, content) => {
  const re = new RegExp(`<meta ${attr}="${key}" content="[^"]*"\\s*/?>`);
  const tag = `<meta ${attr}="${key}" content="${escapeHtml(content)}" />`;
  return re.test(html) ? html.replace(re, tag) : html.replace("</head>", `    ${tag}\n  </head>`);
};

const jsonScript = (data) => `<script type="application/ld+json">${JSON.stringify(data).replace(/</g, "\\u003c")}</script>`;

const applyHead = (shell, { title, description, url, image, type, extra = "" }) => {
  let html = shell;
  html = html.replace(/<title>[^<]*<\/title>/, `<title>${escapeHtml(title)}</title>`);
  html = replaceMeta(html, "name", "title", title);
  html = replaceMeta(html, "name", "description", description);
  html = replaceMeta(html, "property", "og:type", type);
  html = replaceMeta(html, "property", "og:url", url);
  html = replaceMeta(html, "property", "og:title", title);
  html = replaceMeta(html, "property", "og:description", description);
  html = replaceMeta(html, "property", "og:image", image);
  html = replaceMeta(html, "name", "twitter:url", url);
  html = replaceMeta(html, "name", "twitter:title", title);
  html = replaceMeta(html, "name", "twitter:description", description);
  html = replaceMeta(html, "name", "twitter:image", image);
  html = html.replace(/<link rel="canonical" href="[^"]*"\s*\/?>/, `<link rel="canonical" href="${escapeHtml(url)}" />`);
  const style = `<style>
    #readable { box-sizing: border-box; max-width: 42rem; margin: 5rem auto 4rem; padding: 0 1.25rem; color: #d4d4d4; font-family: Figtree, sans-serif; font-size: 1.125rem; line-height: 1.75; }
    #readable h1, #readable h2, #readable h3 { color: #f5f5f4; line-height: 1.15; }
    #readable h1 { font-size: 2.4rem; }
    #readable h2 { margin-top: 2.4rem; font-size: 1.7rem; }
    #readable a { color: #f5f5f4; }
    #readable img { display: block; width: 100%; height: auto; }
    #readable figure { margin: 2rem 0; }
    #readable li { margin: 0.4rem 0; }
  </style>`;
  return html.replace("</head>", `    ${style}\n    ${extra}\n  </head>`);
};

const writePage = (file, html) => {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
};

const renderPost = (shell, manifest, post) => {
  const { slug, meta, body } = post;
  const url = `${SITE}/blog/${slug}`;
  const blocks = parseBlocks(body, (src) => resolveSrc(manifest, slug, src)).filter((block) => block.type !== "figure" || block.src);
  const cover = meta.cover ? resolveSrc(manifest, slug, meta.cover) : null;
  const image = cover ? `${SITE}${cover}` : `${SITE}/og-image.jpg`;
  const title = `${meta.title} | ${SITE_NAME}`;
  const description = String(meta.excerpt || meta.title);
  const published = String(meta.date || "");
  const modified = String(meta.updated || meta.date || "");
  const words = wordCount(body);
  const summary = Array.isArray(meta.summary) ? meta.summary : [];
  const article = `<article id="readable">
    <header>
      <p><a href="/blog">Blog</a></p>
      <h1>${escapeHtml(meta.title)}</h1>
      <p>By <a href="/">Arsalaan Mohammed</a></p>
      <p><time datetime="${escapeHtml(published)}">${escapeHtml(formatDate(published))}</time> · ${Math.max(1, Math.round(words / 230))} min read</p>
      <p>${escapeHtml(description)}</p>
    </header>
    ${cover ? `<figure><img src="${escapeHtml(cover)}" alt="${escapeHtml(meta.coverAlt || meta.title)}" /></figure>` : ""}
    ${summary.length ? `<section><h2>In short</h2><ul>${summary.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul></section>` : ""}
    ${renderBlocks(blocks)}
    <p><a href="/blog">All stories</a></p>
  </article>
  <script type="application/json" id="kh-post">${JSON.stringify({ slug, blocks }).replace(/</g, "\\u003c")}</script>`;

  const schema = jsonScript({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: meta.title,
    description,
    image,
    datePublished: published,
    dateModified: modified,
    wordCount: words,
    keywords: (meta.tags || []).join(", "),
    inLanguage: "en-IN",
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: PERSON,
    publisher: PERSON,
    isPartOf: { "@id": `${SITE}/#website` },
  });
  const extra = [
    `<meta property="article:published_time" content="${escapeHtml(published)}" />`,
    `<meta property="article:modified_time" content="${escapeHtml(modified)}" />`,
    `<meta property="article:author" content="Arsalaan Mohammed" />`,
    schema,
  ].join("\n    ");

  const html = applyHead(shell, { title, description, url, image, type: "article", extra }).replace(
    '<div id="root"></div>',
    `<div id="root"></div>\n    ${article}`
  );
  const plain = article.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ");
  if (!plain.includes(String(meta.title)) || plain.split(/\s+/).filter(Boolean).length < 40) {
    throw new Error(`Prerender for ${slug} did not include the article text.`);
  }
  return html;
};

const renderIndex = (shell, posts) => {
  const url = `${SITE}/blog`;
  const title = `Blog by Arsalaan Mohammed: AI, Product and Careers | ${SITE_NAME}`;
  const description =
    "Honest essays on AI, product and careers by Arsalaan Mohammed. The lead story is who reaches Mars first. Under it, the series on what the end of AI looks like for every income group.";
  const list = posts
    .map(
      (post) =>
        `<li><article><h2><a href="/blog/${post.slug}">${escapeHtml(post.meta.title)}</a></h2><p><time datetime="${escapeHtml(post.date)}">${escapeHtml(formatDate(post.date))}</time></p><p>${escapeHtml(post.meta.excerpt || "")}</p></article></li>`
    )
    .join("\n");
  const main = `<main id="readable"><h1>Stories and shared lessons</h1><p>${escapeHtml(description)}</p><ul>${list}</ul></main>`;
  const schema = jsonScript({
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": url,
    name: "Keep Hustling",
    description,
    url,
    inLanguage: "en-IN",
    author: PERSON,
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      headline: post.meta.title,
      datePublished: post.date,
      dateModified: String(post.meta.updated || post.date || ""),
      url: `${SITE}/blog/${post.slug}`,
    })),
  });
  return applyHead(shell, { title, description, url, image: `${SITE}/og-image.jpg`, type: "website", extra: schema }).replace(
    '<div id="root"></div>',
    `<div id="root"></div>\n    ${main}`
  );
};

const llmsItem = (post) =>
  `- [${String(post.meta.title).replace(/\]/g, "")}](${SITE}/blog/${post.slug}): ${String(post.meta.excerpt || "").replace(/\s+/g, " ")}`;

const renderLlms = (posts) => {
  const lead = posts.find((post) => post.meta.featured) || posts[0];
  const seriesIds = [...new Set(posts.map((post) => post.meta.series).filter(Boolean))];
  const series = seriesIds
    .map((id) => {
      const members = posts
        .filter((post) => post.meta.series === id)
        .sort((a, b) => Number(a.meta.part) - Number(b.meta.part));
      if (!members.length) return "";
      return `### Series: ${SERIES_TITLES[id] || id}\n\n${members.map(llmsItem).join("\n")}`;
    })
    .filter(Boolean);
  const others = posts.filter((post) => post.slug !== lead?.slug && !post.meta.series);
  return `## Blog

- [All posts](${SITE}/blog): Essays on AI, product and careers.
- [Write for Keep Hustling](${SITE}/contribute): How to pitch a guest essay by email.

### Lead story

${lead ? llmsItem(lead) : ""}

${series.join("\n\n")}

### Other posts

${others.map(llmsItem).join("\n")}
`;
};

const writeLlms = (posts) => {
  const file = path.join(ROOT, "public/llms.txt");
  const current = fs.readFileSync(file, "utf8");
  const start = current.indexOf("## Blog");
  const end = current.indexOf("## Case studies");
  if (start < 0 || end < 0 || end < start) throw new Error("public/llms.txt is missing the Blog or Case studies heading.");
  const next = `${current.slice(0, start)}${renderLlms(posts).trim()}\n\n${current.slice(end)}`;
  if (next !== current) fs.writeFileSync(file, next);
  fs.copyFileSync(file, path.join(DIST, "llms.txt"));
};

const shell = fs.readFileSync(path.join(DIST, "index.html"), "utf8");
const manifest = loadManifest();
const posts = listPosts();

for (const post of posts) {
  const html = renderPost(shell, manifest, post);
  writePage(path.join(DIST, "blog", post.slug, "index.html"), html);
  writePage(path.join(DIST, "blog", `${post.slug}.html`), html);
}
const indexHtml = renderIndex(shell, posts);
writePage(path.join(DIST, "blog", "index.html"), indexHtml);
writePage(path.join(DIST, "blog.html"), indexHtml);
writeLlms(posts);

const sample = fs.readFileSync(path.join(DIST, "blog/who-will-reach-mars-first/index.html"), "utf8");
for (const phrase of ["Imagine a robot stepping onto Mars", "America plants the flag", "BlogPosting", 'rel="canonical" href="https://keephustling.in/blog/who-will-reach-mars-first"']) {
  if (!sample.includes(phrase)) throw new Error(`Mars prerender is missing: ${phrase}`);
}

console.log(`Prerendered ${posts.length} blog posts and the blog index.`);
