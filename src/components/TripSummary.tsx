import type { Expense, Person } from '../lib/firestore'
import { buildTripReport, formatPaise, type TripReport } from '../lib/money'

/** The report refuses corrupt amounts; the summary then stays blank, not the page. */
function safeReport(expenses: Expense[], people: Person[]): TripReport | null {
  try {
    return buildTripReport(expenses, people)
  } catch {
    return null
  }
}

/** Headline figures for the trip, taken from the same calculation as the report. */
export default function TripSummary({
  expenses,
  people,
  loading,
}: {
  expenses: Expense[]
  people: Person[]
  loading: boolean
}) {
  const report = loading ? null : safeReport(expenses, people)
  const items = [
    { label: 'Total spent', value: report ? formatPaise(report.tripTotalPaise) : '—' },
    {
      label: 'Per person',
      value: report && report.headCount > 0 ? formatPaise(report.averagePerHeadPaise) : '—',
    },
    { label: 'Expenses', value: report ? String(report.liveExpenseCount) : '—' },
  ]

  return (
    <dl className="mt-3 grid grid-cols-[1.2fr_1.2fr_auto] gap-3 rounded-2xl border border-slate-200 bg-card px-4 py-3 shadow-sm sm:grid-cols-3 sm:px-5">
      {items.map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs text-slate-500">{label}</dt>
          <dd className="mt-0.5 text-sm font-semibold break-words text-slate-900 tabular-nums min-[380px]:text-base sm:text-xl">
            {value}
          </dd>
        </div>
      ))}
    </dl>
  )
}
