import Link from "next/link";
import { visaGuides } from "@/data/visaGuides";

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
          Visa guides
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          Client-friendly visa preparation guides
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Browse starter guides for common visitor visa categories. Use these pages
          as preparation aids and confirm current official requirements before
          submitting an application.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visaGuides.map((guide) => (
          <article
            key={guide.slug}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <p className="text-sm font-semibold text-slate-500">{guide.country}</p>
            <h2 className="mt-2 text-xl font-semibold text-slate-950">
              {guide.title}
            </h2>
            <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">
              {guide.summary}
            </p>
            <div className="mt-5 flex items-center justify-between gap-3">
              <span className="text-xs font-medium text-slate-500">
                Updated {guide.lastUpdated}
              </span>
              <Link
                href={`/guides/${guide.slug}`}
                className="text-sm font-semibold text-slate-900 hover:text-slate-600"
              >
                Read guide
              </Link>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
