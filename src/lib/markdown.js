export const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/\*\*/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

const DIALOGUE_LINE = /^[A-Z][A-Za-z ]{1,24}:\s/;
const IMAGE = /^!\[([^\]]*)\]\(\s*(\S+?)(?:\s+"([^"]*)")?\s*\)$/;

/**
 * Parses the lightweight markdown used in posts into typed blocks.
 * `resolveSrc` turns `./photo.webp` into a URL the page can load.
 */
export function parseBlocks(content, resolveSrc = (src) => src) {
  const blocks = [];
  const chunks = content
    .split(/\n\s*\n/)
    .map((chunk) => chunk.trim())
    .filter(Boolean);

  for (const chunk of chunks) {
    const lines = chunk.split("\n").map((line) => line.trim());
    const image = lines.length === 1 && chunk.match(IMAGE);

    if (image) {
      const [caption, credit] = (image[3] ?? "").split("|").map((part) => part.trim());
      blocks.push({ type: "figure", alt: image[1], src: resolveSrc(image[2]), caption, credit });
    } else if (chunk.startsWith("### ")) {
      const text = chunk.slice(4).trim();
      blocks.push({ type: "h3", text, id: slugify(text) });
    } else if (chunk.startsWith("## ")) {
      const text = chunk.slice(3).trim();
      blocks.push({ type: "h2", text, id: slugify(text) });
    } else if (lines.every((line) => line.startsWith(">"))) {
      blocks.push({ type: "verse", lines: lines.map((line) => line.replace(/^>\s?/, "")) });
    } else if (lines.every((line) => line.startsWith("- "))) {
      blocks.push({ type: "ul", items: lines.map((line) => line.slice(2)) });
    } else if (/^\d+\.\s/.test(chunk)) {
      const item = chunk.replace(/^\d+\.\s/, "");
      const previous = blocks[blocks.length - 1];
      if (previous?.type === "ol") previous.items.push(item);
      else blocks.push({ type: "ol", items: [item] });
    } else if (lines.length > 1 && lines.every((line) => DIALOGUE_LINE.test(line))) {
      blocks.push({
        type: "dialogue",
        lines: lines.map((line) => {
          const [speaker, ...rest] = line.split(":");
          return { speaker: speaker.trim(), text: rest.join(":").trim() };
        }),
      });
    } else if (/^".+"$/.test(chunk) && lines.length === 1 && chunk.length < 160) {
      blocks.push({ type: "quote", text: chunk.slice(1, -1) });
    } else {
      blocks.push({ type: "p", lines });
    }
  }

  return blocks;
}
