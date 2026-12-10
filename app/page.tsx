import Link from "next/link";
import { EntryList } from "@/components/EntryList";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { container, label, prose, quiet, section } from "@/components/ui";
import { sanityFetch } from "@/sanity/lib/client";
import { LATEST_ENTRIES_QUERY, SETTINGS_QUERY, type EntryListItem, type Settings } from "@/sanity/lib/queries";

export const revalidate = 60;

const FALLBACK_INTRO =
  "Designer and developer in Istanbul, building brand-led websites from the first sketch to production code. This is where I keep notes on what I'm reading, listening to and watching, and whatever has been inspiring me lately.";

export default async function HomePage() {
  const [entries, settings] = await Promise.all([
    sanityFetch<EntryListItem[]>(LATEST_ENTRIES_QUERY, {}, []),
    sanityFetch<Settings | null>(SETTINGS_QUERY, {}, null),
  ]);

  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <main className={container}>
        <h1 className="sr-only">Oğuzhan Özenç</h1>
        <p className={`${prose} mt-6 text-muted`}>{settings?.intro ?? FALLBACK_INTRO}</p>
        <section className={section}>
          <div className="flex items-baseline justify-between">
            <h2 className={label}>Latest</h2>
            <Link href="/blog" className={quiet}>
              All posts
            </Link>
          </div>
          {entries.length > 0 ? <EntryList entries={entries} /> : <p className="text-muted">Nothing here yet.</p>}
        </section>
      </main>
      <SiteFooter settings={settings} />
    </div>
  );
}
