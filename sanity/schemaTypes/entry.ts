import { defineArrayMember, defineField, defineType } from "sanity";

export const ENTRY_KINDS = [
  { title: "Reading", value: "reading" },
  { title: "Listening", value: "listening" },
  { title: "Watching", value: "watching" },
  { title: "Inspiration", value: "inspiration" },
] as const;

export const entry = defineType({
  name: "entry",
  title: "Entry",
  type: "document",
  fields: [
    defineField({
      name: "kind",
      description: "Optional. Leave empty for a regular post.",
      type: "string",
      options: { list: [...ENTRY_KINDS], layout: "radio", direction: "horizontal" },
    }),
    defineField({ name: "title", type: "string", validation: (rule) => rule.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "subject",
      title: "What it's about",
      description: "The book, album or film.",
      type: "object",
      hidden: ({ document }) => !document?.kind || document.kind === "note",
      fields: [
        defineField({ name: "title", type: "string" }),
        defineField({ name: "creator", title: "Author / artist / maker", type: "string" }),
        defineField({ name: "year", type: "number" }),
        defineField({ name: "link", type: "url" }),
        defineField({ name: "cover", type: "image", options: { hotspot: true } }),
      ],
    }),
    defineField({
      name: "excerpt",
      type: "text",
      rows: 3,
      validation: (rule) => rule.max(280),
    }),
    defineField({
      name: "body",
      type: "array",
      of: [
        defineArrayMember({ type: "block" }),
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", type: "string" })],
        }),
      ],
    }),
  ],
  orderings: [{ title: "Newest", name: "newest", by: [{ field: "publishedAt", direction: "desc" }] }],
  preview: {
    select: { title: "title", kind: "kind", subject: "subject.title", media: "subject.cover" },
    prepare: ({ title, kind, subject, media }) => ({
      title,
      subtitle: [kind, subject].filter(Boolean).join(" · "),
      media,
    }),
  },
});
