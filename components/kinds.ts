import type { EntryKind } from "@/sanity/lib/queries";

export const KIND_LABEL: Record<EntryKind, string> = {
  reading: "Reading",
  listening: "Listening",
  watching: "Watching",
};

export const KINDS = Object.keys(KIND_LABEL) as EntryKind[];

export const isKind = (value: unknown): value is EntryKind => KINDS.includes(value as EntryKind);

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
