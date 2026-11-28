import { marked } from "marked";

// Content comes only from this repo's own reviewed files, so rendering it as HTML is safe.
export function renderMarkdown(md: string): string {
  return marked.parse(md, { async: false }) as string;
}

// Drops the first "# Heading" line so pages don't repeat the title they already show.
export function stripTitle(md: string): string {
  return md.replace(/^\s*#\s+.*\n/, "");
}
