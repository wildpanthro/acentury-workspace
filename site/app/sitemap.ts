import type { MetadataRoute } from "next";
import { getItems, getLines } from "@/lib/catalog";
import { getArticles, getResources } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/", "/lamta", "/radiocomm", "/radiocomm/catalog", "/insights", "/resources",
    ...getLines().map((l) => `/radiocomm/${l.data.slug}`),
    ...getItems().filter((i) => i.data.status === "published").map((i) => `/radiocomm/${i.data.line}/${i.data.slug}`),
    ...getArticles().map((a) => `/insights/${a.data.slug}`),
    ...getResources().map((r) => `/resources/${r.data.slug}`),
  ];
  return paths.map((p) => ({ url: `${SITE_URL}${p}` }));
}
