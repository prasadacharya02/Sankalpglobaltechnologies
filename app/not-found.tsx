import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100svh] items-center overflow-hidden pt-[var(--header-height)]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_0%,rgba(226,205,171,0.12),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="frame" aria-hidden="true" />
      <div className="shell relative py-20">
        <p className="meta text-bone/75">Error 404</p>
        <h1 className="display-xl mt-6 uppercase text-bone">
          This page took
          <br />
          a wrong <span className="accent-serif text-lime">turn.</span>
        </h1>
        <p className="mt-6 max-w-md text-sm leading-relaxed text-fog">
          The page you are looking for has moved, been renamed, or never existed. The good work is
          still where you left it.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 rounded-full bg-bone px-6 py-3.5 text-[0.62rem] font-medium uppercase tracking-[0.17em] text-ink transition-colors hover:bg-lime-soft"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2.5 rounded-full border border-bone/25 px-6 py-3.5 text-[0.62rem] font-medium uppercase tracking-[0.17em] text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink"
          >
            See the work
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
