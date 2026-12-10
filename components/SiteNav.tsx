import Image from "next/image";
import Link from "next/link";

export const label = "font-mono text-[11px] uppercase leading-[1.35] tracking-[0.08em] text-muted";

export function SiteNav() {
  return (
    <header className="flex items-center justify-between">
      <Link href="/" aria-label="Home">
        <Image src="/branding/logo.png" alt="" width={571} height={659} className="h-6 w-auto" />
      </Link>
      <nav className={`flex gap-6 ${label}`}>
        <Link href="/blog" className="text-ink hover:text-muted">
          Blog
        </Link>
        <Link href="/about" className="text-ink hover:text-muted">
          About
        </Link>
      </nav>
    </header>
  );
}
