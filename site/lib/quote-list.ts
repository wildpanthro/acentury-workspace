"use client";

// The quote list lives in the visitor's browser. Nothing is stored on a server.
export type QuoteLine = { partNumber: string; family: string; url: string; quantity: number };

const KEY = "quote-list";
const EVENT = "quote-list-change";

export function readQuote(): QuoteLine[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]");
  } catch {
    return [];
  }
}

export function writeQuote(lines: QuoteLine[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(lines));
  } catch {
    /* storage unavailable; the list just won't persist */
  }
  window.dispatchEvent(new Event(EVENT));
}

export function addToQuote(line: Omit<QuoteLine, "quantity">) {
  const lines = readQuote();
  const existing = lines.find((l) => l.partNumber === line.partNumber);
  if (existing) existing.quantity += 1;
  else lines.push({ ...line, quantity: 1 });
  writeQuote(lines);
}

export function onQuoteChange(cb: () => void) {
  window.addEventListener(EVENT, cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener(EVENT, cb);
    window.removeEventListener("storage", cb);
  };
}
