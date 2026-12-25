import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="relative flex min-h-[100svh] items-center overflow-hidden pt-[76px]">
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_80%_at_50%_0%,rgba(201,255,61,0.12),transparent_60%)]"
        aria-hidden="true"
      />
      <div className="shell relative py-20">
        <p className="eyebrow text-lime">Error 404</p>
        <h1 className="display-xl mt-6 uppercase text-white">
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
            className="group inline-flex items-center gap-2.5 rounded-full bg-lime px-6 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.02em] text-ink transition-colors hover:bg-lime-soft"
          >
            <ArrowLeft className="size-4 transition-transform duration-300 group-hover:-translate-x-1" aria-hidden="true" />
            Back home
          </Link>
          <Link
            href="/work"
            className="group inline-flex items-center gap-2.5 rounded-full border border-white/18 px-6 py-3.5 text-[0.75rem] font-semibold uppercase tracking-[0.02em] text-white transition-colors hover:border-lime/60 hover:text-lime"
          >
            See the work
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
