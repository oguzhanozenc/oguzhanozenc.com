import type { Metadata } from "next";
import Image from "next/image";
import { Body } from "@/components/Body";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteNav } from "@/components/SiteNav";
import { container, label, section } from "@/components/ui";
import { sanityFetch } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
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

  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <main className={container}>
        <article className={section}>
          {about?.portrait?.asset ? (
            <Image
              src={urlFor(about.portrait).width(240).height(240).url()}
              alt="Oğuzhan Özenç"
              width={240}
              height={240}
              priority
              className="mb-6 size-[120px] rounded-[6px] object-cover"
            />
          ) : null}
          <h1 className="sr-only">{about?.title ?? "About"}</h1>
          <Body value={about?.body} />
        </article>
        {about?.journey?.length ? (
          <section className={section}>
            <h2 className={label}>Journey</h2>
            <ol className="flex flex-col gap-2">
              {about.journey.map((j) => (
                <li key={j._key} className="grid grid-cols-[4.5rem_1fr] gap-4">
                  <span className="text-muted">{j.year}</span>
                  <span>{j.text}</span>
                </li>
              ))}
            </ol>
          </section>
        ) : null}
      </main>
      <SiteFooter settings={settings} />
    </div>
  );
}
