import type { Metadata } from "next";
import { Body } from "@/components/Body";
import { SiteNav, label } from "@/components/SiteNav";
import { sanityFetch } from "@/sanity/lib/client";
import { ABOUT_QUERY, SETTINGS_QUERY, type About, type Settings } from "@/sanity/lib/queries";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "About",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [about, settings] = await Promise.all([
    sanityFetch<About | null>(ABOUT_QUERY, {}, null),
    sanityFetch<Settings | null>(SETTINGS_QUERY, {}, null),
  ]);

  const email = settings?.email ?? "hello@oguzhanozenc.com";

  return (
    <main className="mx-auto flex min-h-svh max-w-3xl flex-col gap-14 px-5 py-5 sm:px-10 sm:py-8">
      <SiteNav />

      <article className="flex flex-col gap-10">
        <h1 className="text-[clamp(2rem,5vw,3.5rem)] font-medium leading-[1] tracking-[-0.03em]">
          {about?.title ?? "About"}
        </h1>
        <Body value={about?.body} />
      </article>

      <footer className={`mt-auto flex flex-wrap gap-6 border-t border-ink/15 pt-5 ${label}`}>
        <a href={`mailto:${email}`} className="text-ink hover:text-muted">
          {email}
        </a>
        {settings?.links?.map((link) => (
          <a
            key={link._key}
            href={link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink hover:text-muted"
          >
            {link.label}
          </a>
        ))}
        {settings?.studioUrl ? (
          <a href={settings.studioUrl} target="_blank" rel="noopener noreferrer" className="text-ink hover:text-muted">
            Özen ↗
          </a>
        ) : null}
      </footer>
    </main>
  );
}
