---
name: radiocomm-catalog-import
description: Turn a Radiocomm catalog export (spreadsheet or CSV of part numbers) into product family files with option lists, part-number patterns and variant CSVs. Use whenever someone shares a catalog export, asks to simplify the catalog, group part numbers into families, or add products to the site.
---

# Radiocomm catalog import

Goal: replace long part-number lists with **families**. A visitor picks a family, then
options, and the site builds the part number.

## Steps

1. **Read the export** from `sources/catalog-exports/`. Report row count, columns, and data
   quality issues (blank specs, inconsistent units, duplicate part numbers).
2. **Decode the part numbers.** Find the pattern: which character positions or segments map to
   which attributes (series, connector, gender, length, value, fiber type). Show the decoding
   rules you found, with examples and any part numbers that don't fit.
3. **Propose families.** Group parts that share a series and differ only by options. For each
   proposed family: name, part count, options and their values, specs shared by all variants.
   Present this as a table and **stop for review**. Product managers decide the groupings and
   which parts to leave out of the public catalog.
4. **After approval, write files** for each family in `context/radiocomm/<line>/families/`:
   - `<slug>.md` following `_template.md`, with `status: draft`
   - `<slug>.csv` listing every valid variant: `part_number` plus one column per option code
5. **Normalize values** to the vocabulary in `context/radiocomm/search-synonyms.md` (for example,
   one spelling per connector type). Add new synonyms you discover there.
6. **Validate.** Run `cd site && npm run check` to confirm every new file passes the schema.
7. Summarize: families created, parts covered, parts excluded and why, open questions.

Never invent specs to fill gaps. Leave the field out and list it.
Cryogenic cabling is sold as engineered solutions: use `cryogenic-cabling/solutions/` and the
solution template instead of families, unless told otherwise.
