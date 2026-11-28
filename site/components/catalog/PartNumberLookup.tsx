"use client";
import { useState } from "react";
import type { Option } from "@/lib/schema";
import { decodePartNumber } from "@/lib/part-numbers";

export type LookupFamily = { name: string; url: string; pattern: string; options: Option[]; variants: string[] };

// Finds the family a part number belongs to and links to it with the options pre-selected.
export function PartNumberLookup({ families }: { families: LookupFamily[] }) {
  const [query, setQuery] = useState("");
  const [result, setResult] = useState<{ name: string; href: string } | null | "none">(null);

  function lookup(e: React.FormEvent) {
    e.preventDefault();
    const q = query.trim().toUpperCase();
    for (const f of families) {
      const exact = f.variants.find((v) => v.toUpperCase() === q);
      const codes = decodePartNumber(f.pattern, f.options, exact ?? q);
      if (codes) {
        setResult({ name: f.name, href: `${f.url}?${new URLSearchParams(codes)}` });
        return;
      }
    }
    setResult("none");
  }

  return (
    <form onSubmit={lookup} className="panel" role="search">
      <div className="field">
        <label htmlFor="pn">Know your part number?</label>
        <input id="pn" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="e.g. EX-ATT-MF-06" />
      </div>
      <button type="submit" disabled={!query.trim()}>Find part</button>
      {result && result !== "none" && (
        <p>Found in <a href={result.href}>{result.name}</a>.</p>
      )}
      {result === "none" && (
        <p>
          We couldn&rsquo;t match that part number in the online catalog. It may still be available:{" "}
          <a href={`/quote?part=${encodeURIComponent(query.trim())}`}>request a quote for it</a>.
        </p>
      )}
    </form>
  );
}
