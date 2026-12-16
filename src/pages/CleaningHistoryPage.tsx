import { CalendarPlus, CheckCircle2, Trash2 } from 'lucide-react';
import React, { useState } from 'react';
import { computeDaysSinceDate } from '../calculations/cleaningAssessment';
import { CleaningEvent, CleaningMethod } from '../types/solar';

interface CleaningHistoryPageProps {
  history: CleaningEvent[];
  lastCleaningDate: string;
  onAddCleaningEvent: (event: Omit<CleaningEvent, 'id'>) => void;
  onDeleteCleaningEvent: (id: string) => void;
}

const CLEANING_METHODS: CleaningMethod[] = [
  'Manual Water Wash',
  'Soft Brush & Wiper',
  'Professional Service',
  'Rain-Assisted Rinse',
  'Other',
];

export function CleaningHistoryPage({
  history,
  lastCleaningDate,
  onAddCleaningEvent,
  onDeleteCleaningEvent,
}: CleaningHistoryPageProps) {
  const todayIso = new Date().toISOString().split('T')[0];
  const [date, setDate] = useState(todayIso);
  const [method, setMethod] = useState<CleaningMethod>('Manual Water Wash');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [addedNotice, setAddedNotice] = useState(false);

  const sortedHistory = [...history].sort((a, b) => b.date.localeCompare(a.date));
  const daysSinceLatest = computeDaysSinceDate(lastCleaningDate).days;

  let averageIntervalDays: number | null = null;
  if (sortedHistory.length >= 2) {
    let totalGap = 0;
    for (let i = 0; i < sortedHistory.length - 1; i++) {
      const newer = new Date(sortedHistory[i].date + 'T12:00:00');
      const older = new Date(sortedHistory[i + 1].date + 'T12:00:00');
      const diff = Math.round((newer.getTime() - older.getTime()) / (1000 * 60 * 60 * 24));
      totalGap += Math.max(diff, 0);
    }
    averageIntervalDays = Math.round(totalGap / (sortedHistory.length - 1));
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAddedNotice(false);

    if (!date || !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      setErrorMsg('Please select a valid cleaning date.');
      return;
    }

    if (date > todayIso) {
      setErrorMsg('Cleaning date cannot be in the future.');
      return;
    }

    setErrorMsg(null);
    onAddCleaningEvent({
      date,
      method,
      notes: notes.trim() || undefined,
    });
    setNotes('');
    setAddedNotice(true);
  };

  return (
    <div className="space-y-6">
      {/* Summary Row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="text-xs text-neutral-500">Most Recent Cleaning</div>
          <p className="mt-1.5 font-mono text-lg font-semibold text-neutral-900 tabular-nums">
            {lastCleaningDate || 'Not recorded'}
          </p>
          <p className="mt-1 text-xs text-neutral-600 tabular-nums">
            {daysSinceLatest !== null
              ? `${daysSinceLatest} ${daysSinceLatest === 1 ? 'day' : 'days'} ago`
              : 'Enter a date to calculate'}
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="text-xs text-neutral-500">Session Records</div>
          <p className="mt-1.5 font-mono text-lg font-semibold text-neutral-900 tabular-nums">
            {sortedHistory.length}
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            Stored for the current session only
          </p>
        </div>

        <div className="rounded-xl border border-neutral-200 bg-white p-5">
          <div className="text-xs text-neutral-500">Average Recorded Interval</div>
          <p className="mt-1.5 font-mono text-lg font-semibold text-neutral-900 tabular-nums">
            {averageIntervalDays !== null ? `${averageIntervalDays} days` : '—'}
          </p>
          <p className="mt-1 text-xs text-neutral-600">
            {averageIntervalDays !== null
              ? 'Based on session entries'
              : 'Add at least 2 entries to view'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Add Cleaning Event Form */}
        <section className="rounded-xl border border-neutral-200 bg-white p-6 lg:col-span-5">
          <div className="flex items-center gap-2 border-b border-neutral-100 pb-4">
            <CalendarPlus className="h-4 w-4 text-[#144332]" aria-hidden="true" />
            <div>
              <h2 className="text-base font-semibold text-neutral-900">
                Add Cleaning Event
              </h2>
              <p className="text-xs text-neutral-500">
                Logging a wash updates your assessment automatically
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4" noValidate>
            <div>
              <label
                htmlFor="history-date"
                className="block text-sm font-medium text-neutral-800"
              >
                Date of Cleaning
              </label>
              <input
                id="history-date"
                type="date"
                max={todayIso}
                value={date}
                onChange={(e) => {
                  setDate(e.target.value);
                  setAddedNotice(false);
                }}
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 font-mono text-sm text-neutral-900 tabular-nums focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
              />
            </div>

            <div>
              <label
                htmlFor="history-method"
                className="block text-sm font-medium text-neutral-800"
              >
                Cleaning Method
              </label>
              <select
                id="history-method"
                value={method}
                onChange={(e) => setMethod(e.target.value as CleaningMethod)}
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900 focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
              >
                {CLEANING_METHODS.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="history-notes"
                className="block text-sm font-medium text-neutral-800"
              >
                Notes <span className="font-normal text-neutral-500">(optional)</span>
              </label>
              <textarea
                id="history-notes"
                rows={3}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="e.g., Early morning water wash, cleared bird droppings near inverter string 2."
                className="mt-1.5 w-full rounded-lg border border-neutral-300 bg-white px-3.5 py-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-[#144332] focus:outline-none focus:ring-1 focus:ring-[#144332]"
              />
            </div>

            {errorMsg && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-xs font-medium text-red-800"
              >
                {errorMsg}
              </div>
            )}

            {addedNotice && (
              <div
                role="status"
                className="flex items-center gap-2 rounded-lg border border-[#c5e2d2] bg-[#f2f9f5] px-3.5 py-2 text-xs font-medium text-[#144332]"
              >
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Cleaning event added to session log.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full rounded-lg bg-[#144332] px-4 py-2.5 text-xs font-medium text-white hover:bg-[#1a563f] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#144332] transition-colors"
            >
              Record Cleaning Event
            </button>
          </form>
        </section>

        {/* Session Log Table */}
        <section className="rounded-xl border border-neutral-200 bg-white p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-100 pb-4">
            <div>
              <h2 className="text-base font-semibold text-neutral-900">
                Session Cleaning Log
              </h2>
              <p className="text-xs text-neutral-500">
                Entries are held in memory for this session (no permanent database yet)
              </p>
            </div>
          </div>

          {sortedHistory.length === 0 ? (
            <div className="py-12 text-center">
              <p className="text-sm font-medium text-neutral-800">
                No cleaning events recorded in this session
              </p>
              <p className="mt-1 text-xs text-neutral-500">
                Use the form on the left to add a cleaning date and update your assessment.
              </p>
            </div>
          ) : (
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-neutral-200 text-xs font-medium text-neutral-500">
                    <th className="py-2.5 pr-4">Date</th>
                    <th className="py-2.5 pr-4">Method</th>
                    <th className="py-2.5 pr-4">Notes</th>
                    <th className="py-2.5 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {sortedHistory.map((entry) => (
                    <tr key={entry.id} className="hover:bg-neutral-50/70">
                      <td className="py-3 pr-4 font-mono text-xs font-medium text-neutral-900 tabular-nums whitespace-nowrap">
                        {entry.date}
                      </td>
                      <td className="py-3 pr-4 text-xs font-medium text-neutral-800 whitespace-nowrap">
                        {entry.method}
                      </td>
                      <td className="py-3 pr-4 text-xs text-neutral-600 max-w-xs">
                        {entry.notes || <span className="text-neutral-400">No notes</span>}
                      </td>
                      <td className="py-3 text-right">
                        <button
                          type="button"
                          onClick={() => onDeleteCleaningEvent(entry.id)}
                          aria-label={`Remove cleaning event on ${entry.date}`}
                          className="inline-flex items-center justify-center rounded-md p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-red-700 focus-visible:outline-2 focus-visible:outline-[#144332] transition-colors"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
