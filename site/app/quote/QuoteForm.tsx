"use client";
import { useEffect, useState } from "react";
import { onQuoteChange, readQuote, writeQuote, type QuoteLine } from "@/lib/quote-list";
import { SALESFORCE_ORG_ID, SITE_URL, WEB_TO_LEAD_URL } from "@/lib/site";

// Submits straight to Salesforce Web-to-Lead. No server code on this site.
// TODO: in Salesforce Setup, generate a Web-to-Lead form to confirm the field names and your
// org ID, and add spam protection (reCAPTCHA) there.
export function QuoteForm() {
  const [lines, setLines] = useState<QuoteLine[]>([]);
  const [extra, setExtra] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const update = () => setLines(readQuote());
    update();
    const params = new URLSearchParams(window.location.search);
    if (params.get("sent") === "1") {
      writeQuote([]);
      setSent(true);
    }
    const part = params.get("part");
    const solution = params.get("solution");
    if (part) setExtra(`Part number not found online: ${part}`);
    if (solution) setExtra(`Solution: ${solution}\nDescribe your setup: `);
    return onQuoteChange(update);
  }, []);

  function setQty(pn: string, q: number) {
    writeQuote(lines.map((l) => (l.partNumber === pn ? { ...l, quantity: Math.max(1, q) } : l)));
  }
  function remove(pn: string) {
    writeQuote(lines.filter((l) => l.partNumber !== pn));
  }

  const description = [
    ...lines.map((l) => `${l.quantity} x ${l.partNumber} (${l.family})`),
    extra && `\n${extra}`,
  ].filter(Boolean).join("\n");

  if (sent) {
    return <p className="panel">Thanks. Your quote request was sent, and a sales engineer will be in touch.</p>;
  }

  return (
    <>
      {lines.length ? (
        <div className="wrap">
          <table className="specs">
            <thead><tr><th>Part number</th><th>Quantity</th><th></th></tr></thead>
            <tbody>
              {lines.map((l) => (
                <tr key={l.partNumber}>
                  <td><a href={l.url}>{l.partNumber}</a><br /><span className="muted">{l.family}</span></td>
                  <td>
                    <input type="number" min={1} value={l.quantity} aria-label={`Quantity for ${l.partNumber}`}
                      onChange={(e) => setQty(l.partNumber, Number(e.target.value))} style={{ width: "6rem" }} />
                  </td>
                  <td><button type="button" onClick={() => remove(l.partNumber)}>Remove</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>Your quote list is empty. Add parts from any product family page, or describe what you need below.</p>
      )}

      <h2>Your details</h2>
      <form action={WEB_TO_LEAD_URL} method="POST" className="panel">
        <input type="hidden" name="oid" value={SALESFORCE_ORG_ID} />
        <input type="hidden" name="retURL" value={`${SITE_URL}/quote?sent=1`} />
        <input type="hidden" name="lead_source" value="Website quote request" />
        <input type="hidden" name="description" value={description} />
        <div className="field"><label htmlFor="first_name">First name</label><input id="first_name" name="first_name" required /></div>
        <div className="field"><label htmlFor="last_name">Last name</label><input id="last_name" name="last_name" required /></div>
        <div className="field"><label htmlFor="email">Work email</label><input id="email" name="email" type="email" required /></div>
        <div className="field"><label htmlFor="company">Company</label><input id="company" name="company" required /></div>
        <div className="field"><label htmlFor="phone">Phone (optional)</label><input id="phone" name="phone" type="tel" /></div>
        <div className="field">
          <label htmlFor="notes">Anything else we should know?</label>
          <textarea id="notes" rows={4} value={extra} onChange={(e) => setExtra(e.target.value)} />
        </div>
        <button type="submit" disabled={!SALESFORCE_ORG_ID}>Send quote request</button>
        {!SALESFORCE_ORG_ID && <p className="muted">Setup needed: add NEXT_PUBLIC_SALESFORCE_ORG_ID in Vercel.</p>}
      </form>
    </>
  );
}
