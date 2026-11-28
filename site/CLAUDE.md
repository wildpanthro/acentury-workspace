# site/: rules for code work

Next.js (App Router) site deployed on Vercel. Every page is generated at build time from
`../context/` and `../content/`.

## Rules

- **No content in site/.** Copy, products and articles live in `../context/` and `../content/`.
  Templates read them. If you're about to hardcode copy, put it in a content file instead.
  (Placeholder TODO text in templates is the exception until it moves to content files.)
- **No server code.** No API routes, databases or server actions. Forms post to Salesforce
  Web-to-Lead or are embedded from the marketing automation tool.
- **Schema first.** New frontmatter fields go in `lib/schema.ts` first, then the templates in
  `../context/**/_template.md`. Run `npm run check` after any content change.
- **Design tokens only.** Colors, fonts and spacing come from `styles/tokens.css`, which mirrors
  `../DESIGN.md`. No hardcoded colors in components.
- **Radiocomm pages** always show `RadiocommLockup` and follow `../context/naming.md`.
- Before finishing, run `npm run check` and `npm run build`. Both must pass.

## Map

- `app/`: routes. `[line]` and `[item]` folders are templates for every product line and family.
- `components/`: `layout/`, `catalog/`, `content/`.
- `lib/schema.ts`: required fields for all content files.
- `lib/catalog.ts`, `lib/content.ts`: read files from the repo.
- `lib/part-numbers.ts`: build and decode part numbers from family patterns.
- `lib/quote-list.ts`: quote list kept in the visitor's browser.
- `lib/site.ts`: settings from environment variables.

## Environment variables (set in Vercel)

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | e.g. https://acentury.com |
| `NEXT_PUBLIC_SALESFORCE_ORG_ID` | Web-to-Lead org ID |
| `NEXT_PUBLIC_WEB_TO_LEAD_URL` | Optional: the action URL from your generated Web-to-Lead form |
| `NEXT_PUBLIC_GATED_FORM_URL` | Embedded form URL from the marketing automation tool |

## Next steps not built yet

- Site search with Pagefind, using `../context/radiocomm/search-synonyms.md`
- Spec filters on line pages
- LAMTA product pages
- Real logo files in `public/brand/`
