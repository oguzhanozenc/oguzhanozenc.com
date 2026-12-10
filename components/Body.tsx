import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/sanity/lib/image";
import type { Body as BodyValue } from "@/sanity/lib/queries";
import { link, prose } from "./ui";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => <p className="mb-5">{children}</p>,
    h2: ({ children }) => <h2 className="mt-10 mb-3 text-ink">{children}</h2>,
    h3: ({ children }) => <h3 className="mt-8 mb-2 text-ink">{children}</h3>,
    blockquote: ({ children }) => (
      <blockquote className="mb-5 border-l border-rule pl-4 text-muted">{children}</blockquote>
    ),
  },
  list: {
    bullet: ({ children }) => <ul className="mb-5 list-disc pl-6">{children}</ul>,
    number: ({ children }) => <ol className="mb-5 list-decimal pl-6">{children}</ol>,
  },
  types: {
    image: ({ value }) =>
      value?.asset ? (
        <figure className="my-8">
          <Image
            src={urlFor(value).width(1600).url()}
            alt={value.alt ?? ""}
            width={1600}
            height={1000}
            className="h-auto w-full rounded-[6px]"
          />
        </figure>
      ) : null,
  },
  marks: {
    link: ({ value, children }) => {
      const external = typeof value?.href === "string" && /^https?:/.test(value.href);
      return (
        <a href={value?.href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={link}>
          {children}
        </a>
      );
    },
  },
};

export function Body({ value }: { value?: BodyValue }) {
  if (!value) return null;
  return (
    <div className={`${prose} text-ink/85`}>
      <PortableText value={value} components={components} />
    </div>
  );
}
