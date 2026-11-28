import Link from "next/link";
import { getArticles } from "@/lib/content";

export const metadata = { title: "Insights" };

export default function Insights() {
  const articles = getArticles();
  return (
    <>
      <h1>Insights</h1>
      <ul className="list">
        {articles.map(({ data }) => (
          <li key={data.slug}>
            <h3><Link href={`/insights/${data.slug}`}>{data.title}</Link></h3>
            <p>{data.description}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
