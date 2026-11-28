import Link from "next/link";

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p>This page doesn&rsquo;t exist or has moved. Try the <Link href="/radiocomm/catalog">catalog</Link> or the <Link href="/">home page</Link>.</p>
    </>
  );
}
