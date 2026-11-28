# Acentury workspace

Marketing workspace and website for Acentury, including the LAMTA and Radiocomm divisions.

## Folders

| Folder | What goes in it |
|---|---|
| `context/` | Source of truth: company, voice, naming, divisions, personas, product families. Changes need core-team approval. |
| `content/` | Approved, publishable content. The website renders this. |
| `campaigns/` | Work in progress, one folder per initiative. |
| `sources/` | Raw input as text: transcripts, converted PDFs, notes. Originals stay in cloud storage. |
| `site/` | The website code (Next.js on Vercel). Contains no content. |
| `.claude/skills/` | Acentury-only skills, such as the brand check. Shared channel skills come from the `marketing-skills` plugin. |

## Getting started

1. Push this folder to your GitHub repo.
2. Push `marketing-skills` to its own repo, then update the GitHub address in `.claude/settings.json`.
3. Open this folder in Claude Code and run `/plugin` to confirm `marketing-skills` is enabled.
4. Fill in the files marked `TODO` in `context/`, starting with `company.md`, `voice.md`, `naming.md` and `DESIGN.md`.
5. Replace the example product family files (marked `status: example`) with real ones. The
   `radiocomm-catalog-import` skill helps turn a catalog export into families.
6. Run the site locally: `cd site && npm install && npm run dev`.
7. Connect the repo to Vercel with **Root Directory** set to `site`. Make sure the project setting
   that includes files outside the root directory in the build is turned on, because the site reads `../context` and `../content`.

## Working rules

- Work on a branch and open a pull request. CODEOWNERS decides who must approve.
- Never commit recordings, video or large binaries. `.gitignore` blocks the common types.
- Only marketing-cleared, publishable information goes in `context/`. Export-controlled
  technical data never goes in this repo.
