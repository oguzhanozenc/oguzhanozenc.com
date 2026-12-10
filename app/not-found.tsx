import Link from "next/link";
import { SiteNav } from "@/components/SiteNav";
import { container, link, section } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col">
      <SiteNav />
      <main className={`${container} ${section}`}>
        <h1>Nothing here.</h1>
        <p className="text-muted">
          This page doesn&apos;t exist.{" "}
          <Link href="/" className={link}>
            Back to the start
          </Link>
        </p>
      </main>
    </div>
  );
}
