import Link from "next/link";
import { notFound } from "next/navigation";
import { getItems, getLine, getLines } from "@/lib/catalog";
import { RadiocommLockup } from "@/components/layout/RadiocommLockup";

export const dynamicParams = false;

export function generateStaticParams() {
  return getLines().map((l) => ({ line: l.data.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ line: string }> }) {
  const { line } = await params;
  return { title: `${getLine(line)?.data.name ?? "Products"} | Radiocomm by Acentury` };
}

export default async function LinePage({ params }: { params: Promise<{ line: string }> }) {
  const { line } = await params;
  const l = getLine(line);
  if (!l) notFound();
  const items = getItems(line);
  const noun = l.data.browse === "solutions" ? "solutions" : "product families";

  return (
    <>
      <RadiocommLockup />
      <h1>{l.data.name}</h1>
      <p className="lede">{l.data.summary}</p>
      <h2>Browse {noun}</h2>
      {items.length ? (
        <ul className="list">
          {items.map(({ data }) => (
            <li key={data.slug}>
              <h3><Link href={`/radiocomm/${line}/${data.slug}`}>{data.name}</Link></h3>
              <p>{data.summary}</p>
            </li>
          ))}
        </ul>
      ) : (
        <p>No {noun} published yet.</p>
      )}
    </>
  );
}
