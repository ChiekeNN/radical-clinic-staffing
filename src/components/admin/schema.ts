export type Row = Record<string, string | number | boolean | null>;

export type FieldSpec = {
  key: string;
  label: string;
  type: "text" | "textarea" | "number" | "boolean" | "select";
  options?: string[];
  full?: boolean;
};

export const editableFields: Record<string, FieldSpec[]> = {
  "case-studies": [
    { key: "title", label: "Title", type: "text", full: true },
    { key: "slug", label: "Slug", type: "text" },
    { key: "tag", label: "Tag", type: "text" },
    { key: "problem", label: "Problem", type: "textarea", full: true },
    { key: "solution", label: "Solution", type: "textarea", full: true },
    { key: "impact", label: "Impact", type: "textarea", full: true },
    { key: "metric", label: "Metric", type: "text" },
    { key: "metricLabel", label: "Metric label", type: "text" },
    { key: "published", label: "Published", type: "boolean" },
  ],
  stats: [
    { key: "key", label: "Key", type: "text" },
    { key: "value", label: "Value", type: "number" },
    { key: "prefix", label: "Prefix", type: "text" },
    { key: "suffix", label: "Suffix", type: "text" },
    { key: "label", label: "Label", type: "text", full: true },
    { key: "detail", label: "Detail", type: "textarea", full: true },
    {
      key: "accent",
      label: "Accent",
      type: "select",
      options: ["lime", "magenta", "cyan", "amber"],
    },
  ],
  testimonials: [
    { key: "quote", label: "Quote", type: "textarea", full: true },
    { key: "name", label: "Name", type: "text" },
    { key: "role", label: "Role", type: "text" },
    { key: "company", label: "Company", type: "text" },
    { key: "published", label: "Published", type: "boolean" },
  ],
};

export const defaults: Record<string, Row> = {
  "case-studies": {
    title: "",
    slug: "",
    tag: "Sourcing",
    problem: "",
    solution: "",
    impact: "",
    metric: "",
    metricLabel: "",
    published: true,
  },
  stats: {
    key: "",
    value: 0,
    prefix: "",
    suffix: "",
    label: "",
    detail: "",
    accent: "lime",
  },
  testimonials: {
    quote: "",
    name: "",
    role: "",
    company: "",
    published: true,
  },
};