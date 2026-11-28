import { notFound } from "next/navigation";
import { getResources } from "@/lib/content";
import { renderMarkdown, stripTitle } from "@/lib/markdown";
import { GATED_FORM_URL } from "@/lib/site";

export const dynamicParams = false;
export function generateStaticParams() {
  return getResources().map((r) => ({ slug: r.data.slug }));
}

type Params = { params: Promise<{ slug: string }> };
const find = (slug: string) => getResources().find((r) => r.data.slug === slug);

export async function generateMetadata({ params }: Params) {
  const r = find((await params).slug);
  return { title: r?.data.title, description: r?.data.summary };
}

function youtubeId(url: string) {
  return /(?:v=|youtu\.be\/|embed\/)([\w-]{11})/.exec(url)?.[1];
}

export default async function Resource({ params }: Params) {
  const r = find((await params).slug);
  if (!r) notFound();
  const { data, body } = r;
  const vid = data.video_url ? youtubeId(data.video_url) : undefined;

  return (
    <article>
      <h1>{data.title}</h1>
      <p className="lede">{data.summary}</p>
      {data.takeaways.length > 0 && (
        <>
          <h2>Key takeaways</h2>
          <ul>{data.takeaways.map((t) => <li key={t}>{t}</li>)}</ul>
        </>
      )}
      {vid && (
        <div style={{ aspectRatio: "16 / 9", maxWidth: "48rem" }}>
          <iframe src={`https://www.youtube-nocookie.com/embed/${vid}`} title={data.title}
            style={{ width: "100%", height: "100%", border: 0 }} allowFullScreen loading="lazy" />
        </div>
      )}
      {data.access === "public" ? (
        <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(stripTitle(body)) }} />
      ) : (
        <>
          <h2>Get the full {data.type === "app-note" ? "app note" : "resource"}</h2>
          {GATED_FORM_URL ? (
            // Embedded form from the marketing automation tool. It emails the asset and creates the lead.
            <iframe src={`${GATED_FORM_URL}?asset=${encodeURIComponent(data.slug)}`} title="Request form"
              style={{ width: "100%", maxWidth: "40rem", minHeight: "28rem", border: 0 }} />
          ) : (
            <p className="panel">Setup needed: the request form appears here once the marketing automation tool is chosen (NEXT_PUBLIC_GATED_FORM_URL).</p>
          )}
        </>
      )}
    </article>
  );
}
