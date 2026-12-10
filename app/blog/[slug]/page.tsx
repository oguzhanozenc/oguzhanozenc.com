import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Body } from "@/components/Body";
import { SiteNav, label } from "@/components/SiteNav";
import { KIND_LABEL, formatDate, isKind } from "@/components/kinds";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import { ENTRY_QUERY, ENTRY_SLUGS_QUERY, type Entry } from "@/sanity/lib/queries";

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
  const entry = await sanityFetch<Entry | null>(ENTRY_QUERY, { slug }, null);
  if (!entry) notFound();

  const { subject } = entry;

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col gap-14 px-5 py-5 sm:px-10 sm:py-8">
      <SiteNav />

      <article className="flex flex-col gap-10">
        <header className="flex flex-col gap-4">
          <span className={label}>
            {isKind(entry.kind) ? (
              <>
                <Link href={`/blog?kind=${entry.kind}`} className="hover:text-ink">
                  {KIND_LABEL[entry.kind]}
                </Link>{" "}
                ·{" "}
              </>
            ) : null}
            <time dateTime={entry.publishedAt}>{formatDate(entry.publishedAt)}</time>
          </span>
          <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1] tracking-[-0.03em]">{entry.title}</h1>
        </header>

        {isKind(entry.kind) && subject?.title ? (
          <aside className="flex items-start gap-5 border-y border-ink/15 py-5">
            {subject.cover?.asset ? (
              <Image
                src={urlFor(subject.cover).width(240).url()}
                alt=""
                width={240}
                height={360}
                className="h-auto w-20 shrink-0"
              />
            ) : null}
            <div className="flex flex-col gap-1">
              <span className="font-medium">{subject.title}</span>
              {subject.creator || subject.year ? (
                <span className="text-muted">{[subject.creator, subject.year].filter(Boolean).join(", ")}</span>
              ) : null}
              {subject.link ? (
                <a
                  href={subject.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`${label} mt-1 hover:text-ink`}
                >
                  Link ↗
                </a>
              ) : null}
            </div>
          </aside>
        ) : null}

        <Body value={entry.body} />
      </article>
    </main>
  );
}
