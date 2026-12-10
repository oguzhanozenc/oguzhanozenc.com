import Link from "next/link";
import { formatDate } from "./kinds";
import { row } from "./ui";
import type { EntryListItem } from "@/sanity/lib/queries";

function secondLine(entry: EntryListItem) {
  const s = entry.subject;
  if (s?.title) return s.creator ? `${s.title}, ${s.creator}` : s.title;
  return entry.excerpt ?? null;
}

export function EntryList({ entries }: { entries: EntryListItem[] }) {
  return (
    <ul className="flex flex-col gap-1">
      {entries.map((entry) => {
        const sub = secondLine(entry);
        return (
          <li key={entry._id}>
            <Link href={`/blog/${entry.slug}`} className={row}>
              <span className="flex items-baseline justify-between gap-6">
                <span className="min-w-0 truncate">{entry.title}</span>
                <time dateTime={entry.publishedAt} className="shrink-0 text-muted">
                  {formatDate(entry.publishedAt)}
                </time>
              </span>
              {sub ? <span className="block truncate text-muted">{sub}</span> : null}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
