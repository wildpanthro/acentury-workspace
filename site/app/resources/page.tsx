import Link from "next/link";
import { getResources } from "@/lib/content";

export const metadata = { title: "Resources" };

const TYPE_LABELS = { "app-note": "App note", "use-case": "Use case", "case-study": "Case study", video: "Video", datasheet: "Datasheet" };

export default function Resources() {
  return (
    <>
      <h1>Resources</h1>
      <p className="lede">App notes, use cases, case studies and videos.</p>
      <ul className="list">
        {getResources().map(({ data }) => (
          <li key={data.slug}>
            <p className="muted">{TYPE_LABELS[data.type]}</p>
            <h3><Link href={`/resources/${data.slug}`}>{data.title}</Link></h3>
          </li>
        ))}
      </ul>
    </>
  );
}
