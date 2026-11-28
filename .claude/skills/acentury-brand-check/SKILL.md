---
name: acentury-brand-check
description: Review any Acentury, LAMTA or Radiocomm draft for brand naming, voice, unverified specs and claims before it's presented as final. Use after every draft produced in this workspace, and whenever someone asks to review, check, proof or approve copy, even if they don't say "brand check".
---

# Acentury brand check

Run this on any draft before it's presented as final. Report problems; don't silently rewrite.

## Load the rules

Read `context/naming.md`, `context/voice.md` and `DESIGN.md`. They override anything below if
they conflict.

## Checks

1. **Radiocomm naming**
   - Any Radiocomm content follows the "Radiocomm by Acentury" convention exactly as defined in
     `context/naming.md` (first mention, headlines, logo references).
   - Spelling is always "Radiocomm" (double m, capital R only).
   - LAMTA content does not use the Radiocomm lockup, and vice versa.
2. **Facts and specs**
   - Every number, spec, certification and standard in the draft matches a file in `context/`
     (family frontmatter, variant CSVs, `company.md`). List each one with its source file.
   - Flag anything without a source as **UNVERIFIED**.
   - Flag any `[NEEDS ...]` placeholders still present.
3. **Claims**: superlatives ("best", "only", "leading", "first") need a source. Flag them.
4. **Voice**: compare against `context/voice.md`: tone, banned words, preferred terms.
5. **Persona fit**: does the language match the target persona's vocabulary and concerns?
6. **Export control and privacy**: flag anything that looks like controlled technical detail,
   or customer names and details without recorded permission.
7. **Calls to action**: each says exactly what happens and links to a real site path.

## Output

A short report with three sections: **Must fix**, **Should fix**, **Verified facts**
(fact → source file). End with a one-line verdict: ready, or not ready.
