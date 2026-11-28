---
# One file per product FAMILY, not per part number. Every valid variant goes in <slug>.csv.
name: TODO family name
slug: todo-family                 # must match the file name, lowercase with hyphens
line: rf-components               # rf-components | fiber-cabling
kind: family
status: draft                     # example | draft | published (draft is hidden on the site)
summary: TODO one sentence a customer would understand.
personas: []                      # persona slugs from personas/ and shared-personas/
applications: []                  # e.g., test-and-measurement, telecom, defense
specs:                            # shared by ALL variants; powers filters. Include units in the key.
  frequency_max_ghz: 0
part_number_pattern: "TODO-{option_key}"   # how options combine into a part number
options:
  - key: option_key
    label: TODO label shown to customers
    values:
      - { code: "A", label: "TODO" }
---

# TODO family name

TODO: description in customer language. What it is, where it's used, why choose it.
Specs live in the frontmatter above, not here.
