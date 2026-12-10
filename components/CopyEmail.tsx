"use client";

import { useEffect, useState } from "react";
import { link } from "./ui";

export function CopyEmail({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = setTimeout(() => setCopied(false), 1600);
    return () => clearTimeout(t);
  }, [copied]);

  return (
    <a
      href={`mailto:${email}`}
      className={link}
      onClick={async (e) => {
        e.preventDefault();
        try {
          await navigator.clipboard.writeText(email);
          setCopied(true);
        } catch {
          window.location.href = `mailto:${email}`;
        }
      }}
      aria-live="polite"
    >
      {copied ? "Copied" : "Email"}
    </a>
  );
}
