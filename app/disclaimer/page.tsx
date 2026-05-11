export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
        Disclaimer
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
        Disclaimer
      </h1>
      <div className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 leading-7 text-slate-600 shadow-sm sm:p-8">
        <p>
          Visa Checklist Hub provides general visa preparation information and
          sample checklists. It is not legal advice, immigration advice, or a
          substitute for official government instructions.
        </p>
        <p>
          Visa approval is not guaranteed. A complete checklist does not guarantee
          that a visa will be issued. Final decisions are made by the relevant
          embassy, consulate, visa office, border authority, or government agency.
        </p>
        <p>
          Requirements can change without notice and may vary by nationality,
          residence location, applicant circumstances, appointment center, and case
          details. Always check current official requirements before submission.
        </p>
      </div>
    </div>
  );
}
