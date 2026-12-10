import { defineArrayMember, defineField, defineType } from "sanity";

export const settings = defineType({
  name: "settings",
  title: "Settings",
  type: "document",
  fields: [
    defineField({
      name: "intro",
      description: "A sentence or two under your name on the home page.",
      type: "text",
      rows: 3,
    }),
    defineField({ name: "email", type: "string", initialValue: "hello@oguzhanozenc.com" }),
    defineField({
      name: "links",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "label", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "url", type: "url", validation: (rule) => rule.required() }),
          ],
        }),
      ],
    }),
    defineField({
      name: "studioUrl",
      title: "Özen link",
      description: "Shown on the site once filled in.",
      type: "url",
    }),
  ],
});
