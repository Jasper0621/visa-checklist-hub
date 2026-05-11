const faqs = [
  {
    question: "Does this website replace official visa instructions?",
    answer:
      "No. This website is a preparation aid. Applicants and service teams should check official consulate, embassy, government, or visa application center requirements before submission.",
  },
  {
    question: "Does this website collect client documents?",
    answer:
      "No. The current version does not collect, upload, store, or process client documents. It is designed for public information and checklist preparation only.",
  },
  {
    question: "Can a completed checklist guarantee visa approval?",
    answer:
      "No. A checklist can help organize a file, but visa approval is never guaranteed. Final decisions are made by the relevant government authority.",
  },
  {
    question: "Can I add more countries or visa types?",
    answer:
      "Yes. This is an open source project. Add new checklist templates in data/checklists.ts and new guide content in data/visaGuides.ts.",
  },
];

export default function FaqPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
        FAQ
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
        Frequently asked questions
      </h1>
      <div className="mt-10 space-y-4">
        {faqs.map((faq) => (
          <section
            key={faq.question}
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
          >
            <h2 className="text-lg font-semibold text-slate-950">{faq.question}</h2>
            <p className="mt-3 leading-7 text-slate-600">{faq.answer}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
