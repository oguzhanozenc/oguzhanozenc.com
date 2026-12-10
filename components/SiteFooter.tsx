import type { Settings } from "@/sanity/lib/queries";
import { CopyEmail } from "./CopyEmail";
import { container, label, link, section } from "./ui";

export function SiteFooter({ settings }: { settings: Settings | null }) {
  const email = settings?.email ?? "hello@oguzhanozenc.com";
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  return (
    <footer className={`${container} ${section} pb-16`}>
      <h2 className={label}>Elsewhere</h2>
      <nav className="flex flex-wrap gap-x-6 gap-y-2 text-muted">
        <CopyEmail email={email} />
        {settings?.links?.map((l) => (
          <a key={l._key} href={l.url} {...external} className={link}>
            {l.label}
          </a>
        ))}
        {settings?.studioUrl ? (
          <a href={settings.studioUrl} {...external} className={link}>
            Özen
          </a>
        ) : null}
      </nav>
    </footer>
  );
}
