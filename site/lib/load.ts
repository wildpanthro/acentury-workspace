import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { ZodTypeAny, z } from "zod";

export type Loaded<T> = { data: T; body: string; file: string };

// Reads every .md file in a folder (skipping _template.md and files starting with _ or .),
// validates frontmatter, and throws a readable error naming the file if anything is wrong.
export function loadFolder<S extends ZodTypeAny>(dir: string, schema: S): Loaded<z.infer<S>>[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_") && !f.startsWith("."))
    .map((f) => {
      const loaded = loadFile(path.join(dir, f), schema);
      const expectedSlug = f.replace(/\.md$/, "");
      if (loaded.data && typeof loaded.data === "object" && "slug" in loaded.data && loaded.data.slug !== expectedSlug) {
        throw new Error(`\n\nContent problem in ${f}:\n  - slug "${loaded.data.slug}" must match the file name "${expectedSlug}"\n`);
      }
      return loaded;
    });
}

export function loadFile<S extends ZodTypeAny>(file: string, schema: S): Loaded<z.infer<S>> {
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  const parsed = schema.safeParse(data);
  if (!parsed.success) {
    const problems = parsed.error.issues
      .map((i) => `  - ${i.path.join(".") || "(file)"}: ${i.message}`)
      .join("\n");
    throw new Error(`\n\nContent problem in ${path.relative(path.resolve(process.cwd(), ".."), file)}:\n${problems}\n`);
  }
  return { data: parsed.data, body: content, file };
}
