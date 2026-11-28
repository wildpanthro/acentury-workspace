---
name: Example fixed attenuators
slug: example-fixed-attenuators
line: rf-components
kind: family
status: example
summary: PLACEHOLDER DATA. Replace with a real family using the radiocomm-catalog-import skill.
personas: [rf-design-engineer]
applications: [test-and-measurement]
specs:
  frequency_max_ghz: 18
  impedance_ohms: 50
  connector_types: [SMA]
part_number_pattern: "EX-ATT-{connector}-{value}"
options:
  - key: connector
    label: Connector configuration
    values:
      - { code: "MF", label: "SMA male to SMA female" }
      - { code: "MM", label: "SMA male to SMA male" }
  - key: value
    label: Attenuation
    values:
      - { code: "03", label: "3 dB" }
      - { code: "06", label: "6 dB" }
      - { code: "10", label: "10 dB" }
---

# Example fixed attenuators

**This is example data so the site has something to render.** Replace it with real families.
The values here are illustrative only and do not describe a real Radiocomm product.

The page shows how a family works: one description, shared specs, and a configurator that
builds the part number from the options.
