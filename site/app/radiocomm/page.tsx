import Link from "next/link";
import { getLines } from "@/lib/catalog";
import { RadiocommLockup } from "@/components/layout/RadiocommLockup";

export const metadata = { title: "Radiocomm by Acentury" };

export default function Radiocomm() {
  const lines = getLines();
  return (
    <>
      <RadiocommLockup />
      <h1>TODO: Radiocomm headline</h1>
      <p className="lede">TODO: umbrella message from context/radiocomm/division.md.</p>
      <ul className="list">
        {lines.map(({ data }) => (
          <li key={data.slug}>
            <h3><Link href={`/radiocomm/${data.slug}`}>{data.name}</Link></h3>
            <p>{data.summary}</p>
          </li>
        ))}
      </ul>
      <p><Link href="/radiocomm/catalog">Search the catalog by part number</Link></p>
    </>
  );
}
