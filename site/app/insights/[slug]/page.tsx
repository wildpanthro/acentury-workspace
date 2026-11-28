import { notFound } from "next/navigation";
import { getArticles } from "@/lib/content";
import { renderMarkdown, stripTitle } from "@/lib/markdown";

export const dynamicParams = false;
export function generateStaticParams() {
  return getArticles().map((a) => ({ slug: a.data.slug }));
}

type Params = { params: Promise<{ slug: string }> };
const find = (slug: string) => getArticles().find((a) => a.data.slug === slug);

export async function generateMetadata({ params }: Params) {
  const a = find((await params).slug);
  return { title: a?.data.title, description: a?.data.description };
}

export default async function Article({ params }: Params) {
  const a = find((await params).slug);
  if (!a) notFound();
  return (
    <article>
      <h1>{a.data.title}</h1>
      <p className="muted">{a.data.date.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}</p>
      <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(stripTitle(a.body)) }} />
    </article>
  );
}
