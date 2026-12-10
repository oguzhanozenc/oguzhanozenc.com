import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Body } from "@/components/Body";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { KIND_LABEL, formatDate, isKind } from "@/components/kinds";
import { container, link, quiet, section } from "@/components/ui";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { ENTRY_QUERY, ENTRY_SLUGS_QUERY, SETTINGS_QUERY, type Entry, type Settings } from "@/sanity/lib/queries";

type Props = { params: Promise<{ slug: string }> };

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>(ENTRY_SLUGS_QUERY, {}, []);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const entry = await sanityFetch<Entry | null>(ENTRY_QUERY, { slug }, null);
  if (!entry) return {};
  return {
    title: entry.title,
    description: entry.excerpt,
    alternates: { canonical: `/blog/${entry.slug}` },
    openGraph: { type: "article", publishedTime: entry.publishedAt },
  };
}

export default async function EntryPage({ params }: Props) {
  const { slug } = await params;
  const [entry, settings] = await Promise.all([
    sanityFetch<Entry | null>(ENTRY_QUERY, { slug }, null),
    sanityFetch<Settings | null>(SETTINGS_QUERY, {}, null),
  ]);
  if (!entry) notFound();

  const { subject } = entry;
  const kind = isKind(entry.kind) ? entry.kind : null;

  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <main className={container}>
        <article className={section}>
          <header className="mb-8">
            <h1 className="text-ink text-balance">{entry.title}</h1>
            <p className="text-muted">
              <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
              {kind ? (
                <>
                  {" · "}
                  <Link href={`/blog?kind=${kind}`} className={quiet}>
                    {KIND_LABEL[kind]}
                  </Link>
                </>
              ) : null}
            </p>
          </header>

          {kind && subject?.title ? (
            <aside className="mb-8 flex items-center gap-4">
              {subject.cover?.asset ? (
                <Image
                  src={urlFor(subject.cover).width(160).height(160).url()}
                  alt=""
                  width={160}
                  height={160}
                  className="size-14 shrink-0 rounded-[4px] object-cover"
                />
              ) : null}
              <div className="flex min-w-0 flex-col">
                {subject.link ? (
                  <a href={subject.link} target="_blank" rel="noopener noreferrer" className={link}>
                    {subject.title}
                  </a>
                ) : (
                  <span>{subject.title}</span>
                )}
                {subject.creator || subject.year ? (
                  <span className="text-muted">{[subject.creator, subject.year].filter(Boolean).join(", ")}</span>
                ) : null}
              </div>
            </aside>
          ) : null}

          <Body value={entry.body} />
        </article>
      </main>
      <SiteFooter settings={settings} />
    </div>
  );
}
