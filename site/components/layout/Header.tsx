import Link from "next/link";
import { QuoteCount } from "@/components/catalog/QuoteCount";

export function Header() {
  return (
    <header className="site-header">
      <nav aria-label="Main">
        <Link href="/" className="home">Acentury</Link>
        <Link href="/lamta">LAMTA</Link>
        <Link href="/radiocomm">Radiocomm</Link>
        <Link href="/insights">Insights</Link>
        <Link href="/resources">Resources</Link>
        <Link href="/quote">Quote list <QuoteCount /></Link>
      </nav>
    </header>
  );
}
