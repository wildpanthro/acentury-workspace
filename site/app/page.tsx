import path from "node:path";
import fs from "node:fs";
import matter from "gray-matter";
import Link from "next/link";
import { CONTENT_DIR } from "@/lib/paths";
import { renderMarkdown } from "@/lib/markdown";

export default function Home() {
  const { content } = matter(fs.readFileSync(path.join(CONTENT_DIR, "pages", "home.md"), "utf8"));
  return (
    <>
      <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(content) }} />
      <ul className="list">
        <li><h3><Link href="/lamta">LAMTA</Link></h3></li>
        <li><h3><Link href="/radiocomm">Radiocomm by Acentury</Link></h3><p>RF components, fiber cabling and cryogenic cabling systems.</p></li>
      </ul>
    </>
  );
}
