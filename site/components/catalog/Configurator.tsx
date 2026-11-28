"use client";
import { useEffect, useMemo, useState } from "react";
import type { Option } from "@/lib/schema";
import { buildPartNumber } from "@/lib/part-numbers";
import { addToQuote } from "@/lib/quote-list";

type Props = {
  familyName: string;
  url: string;
  pattern: string;
  options: Option[];
  variants: string[]; // valid part numbers; empty means every combination is valid
};

export function Configurator({ familyName, url, pattern, options, variants }: Props) {
  const [choices, setChoices] = useState<Record<string, string>>(() =>
    Object.fromEntries(options.map((o) => [o.key, o.values[0].code])),
  );
  const [added, setAdded] = useState(false);

  // Pre-select options passed in the URL, e.g. from the part-number lookup.
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = Object.fromEntries(
      options.flatMap((o) => {
        const v = params.get(o.key);
        return v && o.values.some((x) => x.code === v) ? [[o.key, v]] : [];
      }),
    );
    if (Object.keys(fromUrl).length) setChoices((c) => ({ ...c, ...fromUrl }));
  }, [options]);

  const partNumber = buildPartNumber(pattern, choices);
  const valid = useMemo(
    () => !variants.length || variants.some((v) => v.toUpperCase() === partNumber.toUpperCase()),
    [variants, partNumber],
  );

  return (
    <div className="panel">
      {options.map((o) => (
        <div className="field" key={o.key}>
          <label htmlFor={`opt-${o.key}`}>{o.label}</label>
          <select
            id={`opt-${o.key}`}
            value={choices[o.key]}
            onChange={(e) => {
              setAdded(false);
              setChoices({ ...choices, [o.key]: e.target.value });
            }}
          >
            {o.values.map((v) => (
              <option key={v.code} value={v.code}>{v.label}</option>
            ))}
          </select>
        </div>
      ))}
      <p className="muted">Part number</p>
      <p className="part-number" aria-live="polite">{partNumber}</p>
      {!valid && (
        <p>This combination isn&rsquo;t a standard part. Add it anyway and we&rsquo;ll confirm options in your quote.</p>
      )}
      <button
        type="button"
        onClick={() => {
          addToQuote({ partNumber, family: familyName, url });
          setAdded(true);
        }}
      >
        Add to quote list
      </button>
      {added && <p aria-live="polite">Added. <a href="/quote">Review your quote list</a></p>}
    </div>
  );
}
