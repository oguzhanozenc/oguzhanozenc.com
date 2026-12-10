import { Fragment } from "react";
import Image from "next/image";

const label = "font-mono text-[11px] uppercase leading-[1.35] tracking-[0.08em] text-muted";

const step = (i: number) => ({ "--i": i }) as React.CSSProperties;

/* Splits text into units that rise into place one after another. */
function Stagger({
  text,
  by,
  start,
  gap,
  pixel = false,
  spark = false,
}: {
  text: string;
  by: "char" | "word";
  start: number;
  gap: number;
  pixel?: boolean;
  spark?: boolean;
}) {
  const parts = by === "char" ? Array.from(text) : text.split(" ");
  if (pixel || spark) {
    return (
      <>
        {parts.map((part, i) => (
          <span
            key={i}
            className={`${spark ? "spark-in" : "pixel-in"} inline-block`}
            style={{ animationDelay: `${start + i * gap}ms` }}
          >
            {part}
          </span>
        ))}
      </>
    );
  }
  return (
    <>
      {parts.map((part, i) => (
        <Fragment key={i}>
          <span className="mask">
            <span className="focus-in inline-block" style={{ animationDelay: `${start + i * gap}ms` } as React.CSSProperties}>
              {part === " " ? "\u00a0" : part}
            </span>
          </span>
          {by === "word" && i < parts.length - 1 ? " " : null}
        </Fragment>
      ))}
    </>
  );
}

export default function HomePage() {
  return (
    <main className="relative flex min-h-svh flex-col px-5 py-5 sm:px-10 sm:py-8">
      <header className="intro-late flex items-center justify-between" style={step(0)}>
        <Image src="/branding/logo.png" alt="" width={571} height={659} priority className="h-6 w-auto" />
        <nav className={`flex gap-6 ${label}`}>
          <a
            href="https://www.upwork.com/freelancers/~012774b90a6c2bfb8f"
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink hover:text-muted"
          >
            Upwork
          </a>
          <a href="mailto:hello@oguzhanozenc.com" className="text-ink hover:text-muted">
            Contact
          </a>
        </nav>
      </header>

      <section className="relative flex flex-1 items-center justify-center py-16">
        <span className={`intro-late absolute left-0 top-1/2 hidden -translate-y-1/2 sm:block ${label}`} style={step(1)}>
          Edition
          <br />
          026
        </span>

        <h1 className="char text-center text-[clamp(1.6rem,3.6vw,3.6rem)] font-normal uppercase leading-[1.12] tracking-[-0.01em]">
          <span className="intro-name block" aria-label="Oğuzhan Özenç">
            <span aria-hidden>
              <Stagger text="Oğuzhan Özenç" by="char" start={100} gap={45} />
            </span>
          </span>
          <span className="sr-only">, </span>
          <span className="block">
            <Stagger text="Creative" by="word" start={1350} gap={0} />{" "}
            <span className="bit">
              <Stagger text="Developer" by="char" start={1450} gap={70} pixel />
            </span>
          </span>
          <span className="block">
            <span className="italic">
              <Stagger text="&" by="word" start={1560} gap={0} />
            </span>{" "}
            <span className="relative inline-block">
              <Stagger text="Designer" by="char" start={2150} gap={70} spark />
              <span aria-hidden className="bit wand" style={{ "--d": "2150ms" } as React.CSSProperties}>
                ✨
              </span>
            </span>
          </span>
          <span className="block">
            <Stagger text="Folio ©2026" by="word" start={1760} gap={80} />{" "}
            <span className="mask">
              <span className="focus-in inline-block" style={{ animationDelay: "1950ms" }}>
                <span className="accent spin inline-block">✳</span>
              </span>
            </span>
          </span>
        </h1>

        <span
          className={`intro-late absolute right-0 top-1/2 hidden -translate-y-1/2 text-right sm:block ${label}`}
          style={step(2)}
        >
          Selected work
          <br />
          Coming soon
        </span>
      </section>

      <footer className="intro-late grid gap-6 sm:grid-cols-12 sm:items-end" style={step(3)}>
        <p className="max-w-[42ch] text-[15px] leading-[1.45] tracking-[-0.005em] sm:col-span-6">
          Most websites explain a business. The good ones make you feel something about it first. I build the
          second kind, with identity, story and motion coming from one person.
        </p>
        <div className={`flex justify-between sm:col-span-6 sm:justify-end sm:gap-10 ${label}`}>
          <span className="sm:hidden">Edition 026</span>
          <span>
            <span className="mr-2 inline-block size-[7px] translate-y-[-1px] rounded-full bg-ink align-middle" />
            New site in progress
          </span>
        </div>
      </footer>
    </main>
  );
}
