---
name: Example patch cords
slug: example-patch-cords
line: fiber-cabling
kind: family
status: example
summary: PLACEHOLDER DATA. Replace with a real family using the radiocomm-catalog-import skill.
personas: [network-engineer]
applications: [data-center]
specs:
  fiber_types: [OS2, OM4]
part_number_pattern: "EX-PC-{fiber}-{ends}-{length}"
options:
  - key: fiber
    label: Fiber type
    values:
      - { code: "S2", label: "Singlemode OS2" }
      - { code: "M4", label: "Multimode OM4" }
  - key: ends
    label: Connectors
    values:
      - { code: "LCLC", label: "LC to LC duplex" }
      - { code: "LCSC", label: "LC to SC duplex" }
  - key: length
    label: Length
    values:
      - { code: "01", label: "1 m" }
      - { code: "03", label: "3 m" }
      - { code: "05", label: "5 m" }
---

# Example patch cords

**This is example data.** Replace it with real families. Illustrative values only.
