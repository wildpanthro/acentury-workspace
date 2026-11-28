import Link from "next/link";
import { notFound } from "next/navigation";
import { getItem, getItems, getLine, getVariants } from "@/lib/catalog";
import { renderMarkdown, stripTitle } from "@/lib/markdown";
import { SpecTable } from "@/components/catalog/SpecTable";
import { Configurator } from "@/components/catalog/Configurator";
import { RadiocommLockup } from "@/components/layout/RadiocommLockup";

export const dynamicParams = false;

export function generateStaticParams() {
  return getItems().map((i) => ({ line: i.data.line, item: i.data.slug }));
}

type Params = { params: Promise<{ line: string; item: string }> };

export async function generateMetadata({ params }: Params) {
  const { line, item } = await params;
  const found = getItem(line, item);
  return {
    title: found ? `${found.data.name} | Radiocomm by Acentury` : "Product",
    description: found?.data.summary,
  };
}

export default async function ItemPage({ params }: Params) {
  const { line, item } = await params;
  const found = getItem(line, item);
  const l = getLine(line);
  if (!found || !l) notFound();
  const { data, body } = found;
  const url = `/radiocomm/${line}/${data.slug}`;

  return (
    <>
      {data.status === "example" && (
        <p className="banner">Example data. This page shows the layout and will be replaced with real product information.</p>
      )}
      <RadiocommLockup />
      <p><Link href={`/radiocomm/${line}`}>{l.data.name}</Link></p>
      <h1>{data.name}</h1>
      <p className="lede">{data.summary}</p>

      <div className="prose" dangerouslySetInnerHTML={{ __html: renderMarkdown(stripTitle(body)) }} />

      {Object.keys(data.specs).length > 0 && (
        <>
          <h2>Specifications</h2>
          <SpecTable specs={data.specs} />
        </>
      )}

      {data.kind === "family" && data.part_number_pattern && data.options.length > 0 ? (
        <>
          <h2>Configure and request a quote</h2>
          <Configurator
            familyName={data.name}
            url={url}
            pattern={data.part_number_pattern}
            options={data.options}
            variants={getVariants(data)}
          />
        </>
      ) : (
        <>
          <h2>Request a quote</h2>
          <p>Tell us about your setup and an engineer will follow up.</p>
          <p><Link href={`/quote?solution=${encodeURIComponent(data.name)}`}>Start a quote request</Link></p>
        </>
      )}
    </>
  );
}
