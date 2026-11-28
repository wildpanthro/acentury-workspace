// Validates every product and content file without building the whole site.
// Run: npm run check
import { getItems, getLines, getVariants } from "../lib/catalog";
import { getArticles, getResources } from "../lib/content";
import { buildPartNumber, decodePartNumber } from "../lib/part-numbers";

try {
  const lines = getLines();
  const items = getItems();
  let problems = 0;
  for (const { data } of items) {
    if (data.kind !== "family" || !data.part_number_pattern) continue;
    for (const pn of getVariants(data)) {
      if (!decodePartNumber(data.part_number_pattern, data.options, pn)) {
        console.warn(`  ! ${data.line}/${data.slug}: variant ${pn} doesn't match pattern ${data.part_number_pattern}`);
        problems++;
      }
    }
    // sanity check: the first option combination builds a full part number
    const first = Object.fromEntries(data.options.map((o) => [o.key, o.values[0].code]));
    if (buildPartNumber(data.part_number_pattern, first).includes("{")) problems++;
  }
  console.log(`Lines: ${lines.length}, visible families/solutions: ${items.length}, articles: ${getArticles().length}, resources: ${getResources().length}`);
  if (problems) {
    console.error(`${problems} problem(s) found.`);
    process.exit(1);
  }
  console.log("All content files are valid.");
} catch (e) {
  console.error((e as Error).message);
  process.exit(1);
}
