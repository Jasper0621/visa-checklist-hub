export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
        Privacy
      </p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight text-slate-950">
        Privacy policy
      </h1>
      <div className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 leading-7 text-slate-600 shadow-sm sm:p-8">
        <p>
          Visa Checklist Hub is currently an informational website for visa guide
          sharing and checklist preparation. The current version does not collect
          client documents, passport numbers, ID numbers, bank statements, phone
          numbers, UID, visa appointment account details, or private client case
          information.
        </p>
        <p>
          The checklist builder runs in the browser and is intended only to help
          users track preparation progress while viewing the page. Do not enter
          sensitive personal information into this website.
        </p>
        <p>
          If this project later adds forms, analytics, hosting integrations, or
          storage, the privacy policy should be reviewed before release. New
          features must continue to avoid collecting unnecessary client data.
        </p>
      </div>
    </div>
  );
}
