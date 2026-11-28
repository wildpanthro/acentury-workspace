import { z } from "zod";

// The safety net: every product and content file must match these shapes.
// If a file is missing a field or has a typo, the build fails with the file name and the problem,
// and the previous version of the site stays live.

const slug = z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, "use lowercase letters, numbers and hyphens");
const status = z.enum(["example", "draft", "published"]);
const specValue = z.union([z.string(), z.number(), z.boolean(), z.array(z.union([z.string(), z.number()]))]);

export const lineSchema = z.object({
  name: z.string(),
  slug,
  order: z.number(),
  browse: z.enum(["families", "solutions"]),
  summary: z.string(),
});

export const optionSchema = z.object({
  key: z.string(),
  label: z.string(),
  values: z.array(z.object({ code: z.string(), label: z.string() })).min(1),
});

export const itemSchema = z
  .object({
    name: z.string(),
    slug,
    line: z.enum(["rf-components", "fiber-cabling", "cryogenic-cabling"]),
    kind: z.enum(["family", "solution"]),
    status,
    summary: z.string(),
    personas: z.array(z.string()).default([]),
    applications: z.array(z.string()).default([]),
    specs: z.record(specValue).default({}),
    part_number_pattern: z.string().optional(),
    options: z.array(optionSchema).default([]),
  })
  .superRefine((item, ctx) => {
    if (item.kind === "family") {
      if (!item.part_number_pattern) {
        ctx.addIssue({ code: "custom", message: "families need a part_number_pattern" });
        return;
      }
      for (const opt of item.options) {
        if (!item.part_number_pattern.includes(`{${opt.key}}`)) {
          ctx.addIssue({ code: "custom", message: `option "${opt.key}" is not used in part_number_pattern` });
        }
      }
    }
  });

export const articleSchema = z.object({
  title: z.string(),
  slug,
  description: z.string(),
  date: z.coerce.date(),
  status: z.enum(["draft", "published"]),
  division: z.enum(["lamta", "radiocomm", "company"]),
  line: z.string().optional(),
  personas: z.array(z.string()).default([]),
});

export const resourceSchema = z.object({
  title: z.string(),
  slug,
  type: z.enum(["app-note", "use-case", "case-study", "video", "datasheet"]),
  status: z.enum(["draft", "published"]),
  access: z.enum(["public", "gated"]),
  division: z.enum(["lamta", "radiocomm", "company"]),
  line: z.string().optional(),
  personas: z.array(z.string()).default([]),
  summary: z.string(),
  takeaways: z.array(z.string()).default([]),
  asset_url: z.string().default(""),
  video_url: z.string().default(""),
});

export type Line = z.infer<typeof lineSchema>;
export type Item = z.infer<typeof itemSchema>;
export type Option = z.infer<typeof optionSchema>;
export type Article = z.infer<typeof articleSchema>;
export type Resource = z.infer<typeof resourceSchema>;
