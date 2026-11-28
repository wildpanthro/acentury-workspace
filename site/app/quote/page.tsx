import { QuoteForm } from "./QuoteForm";

export const metadata = { title: "Quote list" };

export default function QuotePage() {
  return (
    <>
      <h1>Your quote list</h1>
      <p className="lede">Review your parts, add your details, and a Radiocomm by Acentury sales engineer will send a quote.</p>
      <QuoteForm />
    </>
  );
}
