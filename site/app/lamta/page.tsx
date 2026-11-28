import path from "node:path";
import { CONTEXT_DIR } from "@/lib/paths";
import { loadFile } from "@/lib/load";
import { renderMarkdown, stripTitle } from "@/lib/markdown";
import { z } from "zod";

export const metadata = { title: "LAMTA" };

export default function Lamta() {
  const { data, body } = loadFile(
    path.join(CONTEXT_DIR, "lamta", "division.md"),
    z.object({ name: z.string(), summary: z.string() }).passthrough(),
  );
  return (
    <>
      <h1>{data.name}</h1>
      <p className="lede">{data.summary}</p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(stripTitle(body)) }} />
    </>
  );
}
