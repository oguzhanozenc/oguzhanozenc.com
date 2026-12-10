import Link from "next/link";
import { container, quiet } from "./ui";

export function SiteNav() {
  return (
    <header className={`${container} flex items-start justify-between pt-12 md:pt-16`}>
      <Link href="/">Oğuzhan Özenç</Link>
      <nav className="flex gap-5">
        <Link href="/blog" className={quiet}>
          Blog
        </Link>
        <Link href="/about" className={quiet}>
          About
        </Link>
      </nav>
    </header>
  );
}
