import { defineQuery } from "next-sanity";
import type { PortableTextProps } from "@portabletext/react";
import type { SanityImageSource } from "@sanity/image-url";

export type Body = PortableTextProps["value"];

export type EntryKind = "reading" | "listening" | "watching" | "inspiration";

export type Subject = {
  title?: string;
  creator?: string;
  year?: number;
  link?: string;
  cover?: SanityImageSource & { asset?: { _ref: string } };
};

export type EntryListItem = {
  _id: string;
  kind?: string;
  title: string;
  slug: string;
  publishedAt: string;
  excerpt?: string;
  subject?: Subject;
};

export type Entry = EntryListItem & { body?: Body };

export type About = { title?: string; portrait?: SanityImageSource & { asset?: { _ref: string } }; body?: Body; journey?: { _key: string; year: string; text: string }[] };

export type Settings = {
  intro?: string;
  email?: string;
  links?: { _key: string; label: string; url: string }[];
  studioUrl?: string;
};

const entryFields = `_id, kind, title, "slug": slug.current, publishedAt, excerpt, subject`;

export const ENTRIES_QUERY = defineQuery(
  `*[_type == "entry" && defined(slug.current) && ($kind == "" || kind == $kind)] | order(publishedAt desc) { ${entryFields} }`,
);

export const USED_KINDS_QUERY = defineQuery(`array::unique(*[_type == "entry" && defined(slug.current)].kind)`);

export const LATEST_ENTRIES_QUERY = defineQuery(
  `*[_type == "entry" && defined(slug.current)] | order(publishedAt desc)[0...3] { ${entryFields} }`,
);

export const ENTRY_QUERY = defineQuery(
  `*[_type == "entry" && slug.current == $slug][0] { ${entryFields}, body }`,
);

export const ENTRY_SLUGS_QUERY = defineQuery(`*[_type == "entry" && defined(slug.current)].slug.current`);

export const ABOUT_QUERY = defineQuery(`*[_id == "about"][0] { title, portrait, body, journey }`);

export const SETTINGS_QUERY = defineQuery(`*[_id == "settings"][0] { intro, email, links, studioUrl }`);
