import Image from "next/image";
import { PortableText, type PortableTextComponents } from "@portabletext/react";
import { urlFor } from "@/sanity/lib/image";
import type { Body as BodyValue } from "@/sanity/lib/queries";

const components: PortableTextComponents = {
  types: {
    image: ({ value }) =>
      value?.asset ? (
        <Image
          src={urlFor(value).width(1600).url()}
          alt={value.alt ?? ""}
          width={1600}
          height={1000}
          className="my-8 h-auto w-full"
        />
      ) : null,
  },
  marks: {
    link: ({ value, children }) => {
      const external = typeof value?.href === "string" && /^https?:/.test(value.href);
      return (
        <a
          href={value?.href}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
          className="underline decoration-1 underline-offset-[4px] hover:text-muted"
        >
          {children}
        </a>
      );
    },
  },
};

export function Body({ value }: { value?: BodyValue }) {
  if (!value) return null;
  return (
    <div className="flex flex-col gap-5 text-[17px] leading-[1.6] [&_h2]:mt-6 [&_h2]:text-[22px] [&_h2]:font-medium [&_h3]:mt-4 [&_h3]:font-medium [&_ol]:list-decimal [&_ol]:pl-5 [&_ul]:list-disc [&_ul]:pl-5 [&_blockquote]:border-l [&_blockquote]:pl-4 [&_blockquote]:text-muted">
      <PortableText value={value} components={components} />
    </div>
  );
}
