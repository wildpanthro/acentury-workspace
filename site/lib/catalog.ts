import fs from "node:fs";
import path from "node:path";
import { CONTEXT_DIR } from "./paths";
import { loadFile, loadFolder } from "./load";
import { itemSchema, lineSchema, type Item, type Line } from "./schema";

const RADIOCOMM = path.join(CONTEXT_DIR, "radiocomm");
const LINE_SLUGS = ["rf-components", "fiber-cabling", "cryogenic-cabling"] as const;

// "draft" items never appear on the site. "example" items appear with a placeholder banner.
const visible = (i: { data: Item }) => i.data.status !== "draft";

export function getLines(): { data: Line; body: string }[] {
  return LINE_SLUGS.map((slug) => loadFile(path.join(RADIOCOMM, slug, "line.md"), lineSchema)).sort(
    (a, b) => a.data.order - b.data.order,
  );
}

export function getLine(slug: string) {
  return getLines().find((l) => l.data.slug === slug);
}

export function getItems(lineSlug?: string) {
  const lines = lineSlug ? [lineSlug] : [...LINE_SLUGS];
  return lines.flatMap((l) => {
    const items = [
      ...loadFolder(path.join(RADIOCOMM, l, "families"), itemSchema),
      ...loadFolder(path.join(RADIOCOMM, l, "solutions"), itemSchema),
    ];
    for (const i of items) {
      if (i.data.line !== l) {
        throw new Error(`\n\n${i.file}: "line: ${i.data.line}" doesn't match its folder "${l}"\n`);
      }
    }
    return items.filter(visible);
  });
}

export function getItem(lineSlug: string, slug: string) {
  return getItems(lineSlug).find((i) => i.data.slug === slug);
}

// Valid part numbers for a family, from the optional <slug>.csv next to it.
export function getVariants(item: Item): string[] {
  const folder = item.kind === "family" ? "families" : "solutions";
  const csv = path.join(RADIOCOMM, item.line, folder, `${item.slug}.csv`);
  if (!fs.existsSync(csv)) return [];
  const [header, ...rows] = fs.readFileSync(csv, "utf8").trim().split(/\r?\n/);
  const idx = header.split(",").indexOf("part_number");
  if (idx === -1) throw new Error(`${csv}: first row must include a part_number column`);
  return rows.map((r) => r.split(",")[idx].trim()).filter(Boolean);
}
