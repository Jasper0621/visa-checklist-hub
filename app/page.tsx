import Link from "next/link";
import { checklistTemplates } from "@/data/checklists";
import { visaGuides } from "@/data/visaGuides";

const stats = [
  { label: "Starter checklists", value: checklistTemplates.length },
  { label: "Visa guides", value: visaGuides.length },
  { label: "Private document storage", value: "0" },
];

export default function Home() {
  return (
    <div>
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8 lg:py-20">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
              Open source visa preparation
            </p>
            <h1 className="mt-4 max-w-3xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Visa information and client checklist preparation in one clean workspace.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
              Visa Checklist Hub helps visa service teams and applicants organize
              common document requirements, prepare printable checklists, and review
              professional guide pages before submission.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/checklist"
                className="rounded-xl bg-slate-900 px-5 py-3 text-center text-sm font-semibold text-white transition hover:bg-slate-700"
              >
                Build a checklist
              </Link>
              <Link
                href="/guides"
                className="rounded-xl border border-slate-300 px-5 py-3 text-center text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
              >
                Browse visa guides
              </Link>
            </div>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-6">
            <h2 className="text-lg font-semibold text-slate-950">Current scope</h2>
            <div className="mt-5 grid gap-3">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-xl border border-slate-200 bg-white p-4"
                >
                  <p className="text-2xl font-semibold text-slate-950">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-600">{stat.label}</p>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-6 text-slate-600">
              This first version does not collect documents, account credentials,
              passport numbers, ID numbers, phone numbers, bank statements, UID, or
              private client case information.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Professional guide pages",
              body: "Publish structured visa guidance with client-friendly summaries and official-requirement reminders.",
            },
            {
              title: "Printable checklists",
              body: "Select a template, tick completed documents, review progress, and print a clean preparation list.",
            },
            {
              title: "Privacy-first workflow",
              body: "Keep this site focused on planning. Do not upload or store sensitive client documents or identifiers.",
            },
          ].map((feature) => (
            <article
              key={feature.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <h2 className="text-lg font-semibold text-slate-950">{feature.title}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-600">{feature.body}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
