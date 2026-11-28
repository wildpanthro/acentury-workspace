# sources/

Raw input, **as text only**. Originals (recordings, PDFs, images) stay in cloud storage.

- `interviews/`: transcripts. Name files `YYYY-MM-role-line.md` (e.g., `2026-11-rf-design-engineer.md`).
- `catalog-exports/`: CSV exports of the product catalog for the `radiocomm-catalog-import` skill.
- `notes/`: call notes, meeting notes, competitor observations.

Start each file with:

```
---
date: 2026-11-27
type: interview          # interview | call | export | note | document
line: rf-components
original: https://link-to-original-in-cloud-storage
permission_to_name: false
---
```

Remove customer names and identifying details unless `permission_to_name: true`.
