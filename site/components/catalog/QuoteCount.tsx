"use client";
import { useEffect, useState } from "react";
import { onQuoteChange, readQuote } from "@/lib/quote-list";

export function QuoteCount() {
  const [count, setCount] = useState(0);
  useEffect(() => {
    const update = () => setCount(readQuote().length);
    update();
    return onQuoteChange(update);
  }, []);
  return count ? <span>({count})</span> : null;
}
