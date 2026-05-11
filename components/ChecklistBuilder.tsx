"use client";

import { useMemo, useState } from "react";
import type { ChecklistTemplate } from "@/data/checklists";
import { checklistTemplates } from "@/data/checklists";

function getItemCount(template: ChecklistTemplate) {
  return template.sections.reduce(
    (count, section) => count + section.items.length,
    0,
  );
}

export default function ChecklistBuilder() {
  const [selectedId, setSelectedId] = useState(checklistTemplates[0]?.id ?? "");
  const [completedItems, setCompletedItems] = useState<Set<string>>(new Set());

  const selectedChecklist = useMemo(
    () =>
      checklistTemplates.find((template) => template.id === selectedId) ??
      checklistTemplates[0],
    [selectedId],
  );

  if (!selectedChecklist) {
    return null;
  }

  const totalItems = getItemCount(selectedChecklist);
  const completedCount = completedItems.size;
  const progress = totalItems === 0 ? 0 : Math.round((completedCount / totalItems) * 100);

  function handleChecklistChange(nextId: string) {
    setSelectedId(nextId);
    setCompletedItems(new Set());
  }

  function toggleItem(itemId: string) {
    setCompletedItems((current) => {
      const next = new Set(current);

      if (next.has(itemId)) {
        next.delete(itemId);
      } else {
        next.add(itemId);
      }

      return next;
    });
  }

  function resetProgress() {
    setCompletedItems(new Set());
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[360px_1fr]">
      <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm print:hidden">
        <label
          className="text-sm font-semibold text-slate-900"
          htmlFor="checklist-template"
        >
          Visa checklist
        </label>
        <select
          id="checklist-template"
          value={selectedId}
          onChange={(event) => handleChecklistChange(event.target.value)}
          className="mt-3 w-full rounded-xl border border-slate-300 bg-white px-3 py-3 text-sm text-slate-900 outline-none ring-slate-900/10 transition focus:border-slate-500 focus:ring-4"
        >
          {checklistTemplates.map((template) => (
            <option key={template.id} value={template.id}>
              {template.country} - {template.visaType}
            </option>
          ))}
        </select>

        <div className="mt-6 rounded-xl bg-slate-50 p-4">
          <p className="text-sm font-medium text-slate-700">Completion progress</p>
          <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-slate-900"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="mt-3 text-sm text-slate-600">
            {completedCount} of {totalItems} items completed ({progress}%)
          </p>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-700"
          >
            Print checklist
          </button>
          <button
            type="button"
            onClick={resetProgress}
            className="rounded-xl border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
          >
            Reset progress
          </button>
        </div>
      </aside>

      <section className="space-y-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.16em] text-slate-500">
                {selectedChecklist.country}
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight text-slate-950">
                {selectedChecklist.visaType}
              </h2>
            </div>
            <span className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600">
              Updated {selectedChecklist.lastUpdated}
            </span>
          </div>
          <p className="mt-4 text-sm leading-6 text-slate-600">
            {selectedChecklist.summary}
          </p>
          <p className="mt-3 text-sm leading-6 text-slate-500">
            Applicant type: {selectedChecklist.applicantType}. Check official
            requirements before submission.
          </p>
        </div>

        {selectedChecklist.sections.map((section) => (
          <div
            key={section.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
          >
            <h3 className="text-lg font-semibold text-slate-950">{section.title}</h3>
            <div className="mt-4 divide-y divide-slate-100">
              {section.items.map((item) => {
                const inputId = `${selectedChecklist.id}-${item.id}`;

                return (
                  <label
                    key={item.id}
                    htmlFor={inputId}
                    className="flex cursor-pointer gap-4 py-4"
                  >
                    <input
                      id={inputId}
                      type="checkbox"
                      checked={completedItems.has(item.id)}
                      onChange={() => toggleItem(item.id)}
                      className="mt-1 h-5 w-5 shrink-0 rounded border-slate-300 accent-slate-900"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                        <span className="font-medium text-slate-900">{item.name}</span>
                        <span
                          className={
                            item.required
                              ? "w-fit rounded-full bg-slate-900 px-2.5 py-1 text-xs font-semibold text-white"
                              : "w-fit rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600"
                          }
                        >
                          {item.required ? "Required" : "Optional"}
                        </span>
                      </span>
                      <span className="mt-2 block text-sm leading-6 text-slate-600">
                        {item.note}
                      </span>
                      {item.warning ? (
                        <span className="mt-2 block rounded-xl border border-amber-200 bg-amber-50 px-3 py-2 text-sm leading-6 text-amber-900">
                          {item.warning}
                        </span>
                      ) : null}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
