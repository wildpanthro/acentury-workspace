# Acentury workspace: rules for Claude

This repo is Acentury's marketing workspace and website. Acentury has two divisions that share
one brand: **LAMTA** and **Radiocomm**. Radiocomm has three product lines: **RF components**,
**fiber cabling** and **cryogenic cabling systems**, each with its own personas.

## Where things are

- `context/`: source of truth. Read before writing anything. See the map below.
- `content/`: approved, publishable content rendered by the site.
- `campaigns/`: drafts, one folder per campaign, each with a `brief.md`.
- `sources/`: raw input as text (transcripts, notes, converted PDFs, catalog exports).
- `site/`: website code. It has its own `CLAUDE.md` for code work.
- Shared channel skills (email, SEO, social, datasheets, etc.) come from the `marketing-skills`
  plugin. Acentury-only skills live in `.claude/skills/`.

## Context map

```
context/company.md, voice.md, naming.md     ← always read
context/lamta/division.md                   ← for LAMTA work
context/radiocomm/division.md               ← for any Radiocomm work
context/radiocomm/shared-personas/          ← roles that span product lines
context/radiocomm/<line>/line.md            ← positioning for that product line
context/radiocomm/<line>/personas/          ← personas for that line
context/radiocomm/<line>/families/          ← RF and fiber product families (+ variant CSVs)
context/radiocomm/cryogenic-cabling/solutions/  ← cryo is sold as engineered solutions
context/radiocomm/search-synonyms.md        ← terms customers use interchangeably
```

## Non-negotiable rules

1. **Never invent facts.** Specs, figures, certifications, customer names and quotes come only
   from `context/` or `sources/`. If something's missing, write `[NEEDS ...]` and list it.
2. **Radiocomm naming.** Follow `context/naming.md` exactly. Radiocomm content uses the
   "Radiocomm by Acentury" convention.
3. **Export control.** Only marketing-cleared, publishable information belongs in this repo.
   If source material looks like controlled technical data (detailed designs, defense program
   specifics), stop and flag it instead of using it.
4. **Privacy.** Remove customer names and identifying details from transcripts before
   committing, unless `sources/` notes record permission.
5. **No binaries.** Never commit audio, video or large files. Originals stay in cloud storage;
   `sources/` holds text versions with a link back.
6. **Run the brand check** (`.claude/skills/acentury-brand-check`) on every draft before
   presenting it as final.
7. **Publishing** means moving approved files into `content/` (or `context/` for product data)
   through a pull request. Don't merge without the person's go-ahead.
