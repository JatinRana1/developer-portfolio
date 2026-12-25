import { z } from "zod";

const text = z.string().trim().min(1);
const id = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const link = z.url({ protocol: /^https$/ }).refine((value) => {
  if (!URL.canParse(value)) return false;
  const url = new URL(value);
  return !url.username && !url.password;
}, "Use a public HTTPS URL without credentials");

export const figure = z.strictObject({
  src: text.regex(/^\/projects\/[a-z0-9-]+\/[\w/-]+\.(png|jpe?g|webp|avif|svg)$/),
  width: z.int().positive(),
  height: z.int().positive(),
  alt: text,
  caption: text.optional(),
});

export const section = z.strictObject({ id, label: text });

const fields = z.strictObject({
  title: text,
  slug: id,
  summary: text,
  description: text,
  category: text,
  stack: z.array(text).min(1).refine((items) => new Set(items).size === items.length, "Duplicate technology"),
  projectStatus: text.optional(),
  featured: z.boolean(),
  order: z.int().positive(),
  cover: figure.optional(),
  githubUrl: link.optional(),
  liveDemoUrl: link.optional(),
  demoUrl: link.optional(),
  startDate: z.iso.date().optional(),
  endDate: z.iso.date().optional(),
  sections: z.array(section).optional(),
  preview: z.boolean().default(false),
});

export const published = fields.extend({ status: z.literal("published") }).refine(
  ({ startDate, endDate }) => !startDate || !endDate || startDate <= endDate,
  "endDate must not precede startDate",
);

export const metadata = z.discriminatedUnion("status", [
  published,
  fields.partial().extend({ slug: id, status: z.literal("draft") }),
]);
