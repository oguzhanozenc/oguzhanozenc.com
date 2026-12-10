import type { Metadata } from "next";
import Link from "next/link";
import { EntryList } from "@/components/EntryList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { KINDS, KIND_LABEL, isKind } from "@/components/kinds";
import { container, label, section } from "@/components/ui";
import { sanityFetch } from "@/sanity/lib/client";
import {
  ENTRIES_QUERY,
  SETTINGS_QUERY,
  USED_KINDS_QUERY,
  type EntryListItem,
  type Settings,
} from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes, and what I'm reading, listening to and watching.",
  alternates: { canonical: "/blog" },
};

const filter = (active: boolean) =>
  `transition-colors duration-150 ${active ? "text-ink" : "text-muted hover:text-ink"}`;

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const { kind: raw } = await searchParams;
  const kind = isKind(raw) ? raw : "";
  const [entries, used, settings] = await Promise.all([
    sanityFetch<EntryListItem[]>(ENTRIES_QUERY, { kind }, []),
    sanityFetch<(string | null)[]>(USED_KINDS_QUERY, {}, []),
    sanityFetch<Settings | null>(SETTINGS_QUERY, {}, null),
  ]);
  const filters = KINDS.filter((k) => used.includes(k));

  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <main className={container}>
        <section className={section}>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6">
            <h1 className={label}>Blog</h1>
            {filters.length > 0 ? (
              <nav className="mb-3 flex gap-4" aria-label="Filter">
                <Link href="/blog" aria-current={kind === "" ? "page" : undefined} className={filter(kind === "")}>
                  All
                </Link>
                {filters.map((k) => (
                  <Link
                    key={k}
                    href={`/blog?kind=${k}`}
                    aria-current={kind === k ? "page" : undefined}
                    className={filter(kind === k)}
                  >
                    {KIND_LABEL[k]}
                  </Link>
                ))}
              </nav>
            ) : null}
          </div>
          {entries.length > 0 ? <EntryList entries={entries} /> : <p className="text-muted">Nothing here yet.</p>}
        </section>
      </main>
      <SiteFooter settings={settings} />
    </div>
  );
}
