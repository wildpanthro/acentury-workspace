import path from "node:path";

// The site lives in site/; content and product data live one level up.
export const REPO_ROOT = path.resolve(process.cwd(), "..");
export const CONTEXT_DIR = path.join(REPO_ROOT, "context");
export const CONTENT_DIR = path.join(REPO_ROOT, "content");
