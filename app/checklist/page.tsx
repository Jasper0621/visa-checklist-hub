import ChecklistBuilder from "@/components/ChecklistBuilder";

export default function ChecklistPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-10 max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
          Checklist builder
        </p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
          Prepare a client document checklist
        </h1>
        <p className="mt-4 text-lg leading-8 text-slate-600">
          Select a visa type, review grouped document sections, mark completed
          items, and print a working checklist. Progress stays in this browser
          session only and no documents are uploaded.
        </p>
      </div>
      <ChecklistBuilder />
    </div>
  );
}
