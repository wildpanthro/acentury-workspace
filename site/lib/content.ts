import path from "node:path";
import { CONTENT_DIR } from "./paths";
import { loadFolder } from "./load";
import { articleSchema, resourceSchema } from "./schema";

export function getArticles() {
  return loadFolder(path.join(CONTENT_DIR, "insights"), articleSchema)
    .filter((a) => a.data.status === "published")
    .sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export function getResources() {
  return loadFolder(path.join(CONTENT_DIR, "resources"), resourceSchema).filter(
    (r) => r.data.status === "published",
  );
}
