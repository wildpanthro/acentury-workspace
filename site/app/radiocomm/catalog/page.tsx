import Link from "next/link";
import { getItems, getLines, getVariants } from "@/lib/catalog";
import { PartNumberLookup, type LookupFamily } from "@/components/catalog/PartNumberLookup";
import { RadiocommLockup } from "@/components/layout/RadiocommLockup";

export const metadata = { title: "Catalog | Radiocomm by Acentury" };

export default function Catalog() {
  const families: LookupFamily[] = getItems()
    .filter((i) => i.data.kind === "family" && i.data.part_number_pattern)
    .map(({ data }) => ({
      name: data.name,
      url: `/radiocomm/${data.line}/${data.slug}`,
      pattern: data.part_number_pattern!,
      options: data.options,
      variants: getVariants(data),
    }));

  return (
    <>
      <RadiocommLockup />
      <h1>Catalog</h1>
      <p className="lede">Find a part by number, or browse by product line.</p>
      <PartNumberLookup families={families} />
      <h2>Browse by product line</h2>
      <ul className="list">
        {getLines().map(({ data }) => (
          <li key={data.slug}>
            <h3><Link href={`/radiocomm/${data.slug}`}>{data.name}</Link></h3>
            <p>{data.summary}</p>
          </li>
        ))}
      </ul>
      {/* TODO: full-text search (Pagefind) and spec filters go here. */}
    </>
  );
}
