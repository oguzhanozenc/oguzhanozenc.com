import type { EntryKind } from "@/sanity/lib/queries";

export const KIND_LABEL: Record<EntryKind, string> = {
  reading: "Reading",
  listening: "Listening",
  watching: "Watching",
  inspiration: "Inspiration",
};

export const KINDS = Object.keys(KIND_LABEL) as EntryKind[];

export const isKind = (value: unknown): value is EntryKind => KINDS.includes(value as EntryKind);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });
