import { defineArrayMember, defineField, defineType } from "sanity";

export const about = defineType({
  name: "about",
  title: "About",
  type: "document",
  fields: [
    defineField({ name: "title", type: "string", initialValue: "About" }),
    defineField({
      name: "portrait",
      description: "Shown small and square above the title.",
      type: "image",
      options: { hotspot: true },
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
    defineField({
      name: "journey",
      description: "Short timeline under the body, newest last.",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "year", type: "string", validation: (rule) => rule.required() }),
            defineField({ name: "text", type: "string", validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: "text", subtitle: "year" } },
        }),
      ],
    }),
  ],
});
