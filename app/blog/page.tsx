import type { Metadata } from "next";
import Link from "next/link";
import { SiteNav, label } from "@/components/SiteNav";
import { KINDS, KIND_LABEL, formatDate, isKind } from "@/components/kinds";
import { sanityFetch } from "@/sanity/lib/client";
import { ENTRIES_QUERY, USED_KINDS_QUERY, type EntryListItem } from "@/sanity/lib/queries";

export const metadata: Metadata = {
  title: "Blog",
  description: "Notes, and what I'm reading, listening to and watching.",
  alternates: { canonical: "/blog" },
};

export default async function BlogPage({ searchParams }: { searchParams: Promise<{ kind?: string }> }) {
  const { kind: raw } = await searchParams;
  const kind = isKind(raw) ? raw : "";
  const [entries, used] = await Promise.all([
    sanityFetch<EntryListItem[]>(ENTRIES_QUERY, { kind }, []),
    sanityFetch<(string | null)[]>(USED_KINDS_QUERY, {}, []),
  ]);
  const filters = KINDS.filter((k) => used.includes(k));

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col gap-14 px-5 py-5 sm:px-10 sm:py-8">
      <SiteNav />

      <section className="flex flex-col gap-6">
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1] tracking-[-0.03em]">Blog</h1>
        {filters.length > 0 ? (
          <nav className={`flex flex-wrap gap-4 ${label}`} aria-label="Filter">
            <Link href="/blog" className={kind === "" ? "text-ink" : "hover:text-ink"}>
              All
            </Link>
            {filters.map((k) => (
              <Link key={k} href={`/blog?kind=${k}`} className={kind === k ? "text-ink" : "hover:text-ink"}>
                {KIND_LABEL[k]}
              </Link>
            ))}
          </nav>
        ) : null}
      </section>

      {entries.length === 0 ? (
        <p className="text-muted">Nothing here yet.</p>
      ) : (
        <ul className="flex flex-col">
          {entries.map((entry) => (
            <li key={entry._id} className="border-t border-ink/15 py-5">
              <Link href={`/blog/${entry.slug}`} className="group flex flex-col gap-1.5">
                <span className={label}>{formatDate(entry.publishedAt)}</span>
                <span className="text-[20px] font-medium leading-tight group-hover:text-muted">{entry.title}</span>
                {entry.subject?.title ? (
                  <span className="text-muted">
                    {entry.subject.title}
                    {entry.subject.creator ? `, ${entry.subject.creator}` : ""}
                  </span>
                ) : null}
                {entry.excerpt ? <span className="max-w-prose">{entry.excerpt}</span> : null}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
