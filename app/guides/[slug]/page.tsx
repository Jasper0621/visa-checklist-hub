import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { visaGuides } from "@/data/visaGuides";

type GuidePageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return visaGuides.map((guide) => ({ slug: guide.slug }));
}

export async function generateMetadata({
  params,
}: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = visaGuides.find((item) => item.slug === slug);

  if (!guide) {
    return {
      title: "Guide not found | Visa Checklist Hub",
    };
  }

  return {
    title: `${guide.title} | Visa Checklist Hub`,
    description: guide.summary,
  };
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = visaGuides.find((item) => item.slug === slug);

  if (!guide) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/guides"
        className="text-sm font-semibold text-slate-600 hover:text-slate-950"
      >
        Back to guides
      </Link>

      <header className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
          {guide.country}
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          {guide.title}
        </h1>
        <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-600">
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium">
            {guide.visaType}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 font-medium">
            Updated {guide.lastUpdated}
          </span>
        </div>
        <p className="mt-6 text-lg leading-8 text-slate-600">{guide.summary}</p>
      </header>

      <div className="mt-6 space-y-5">
        {guide.sections.map((section) => (
          <section
            key={section.title}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
              {section.title}
            </h2>
            <div className="mt-4 space-y-4">
              {section.body.map((paragraph) => (
                <p key={paragraph} className="leading-7 text-slate-600">
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </article>
  );
}
