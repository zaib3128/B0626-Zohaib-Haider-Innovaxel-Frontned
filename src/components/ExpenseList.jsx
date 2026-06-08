import { CAT_COLORS } from '../constants'

// Format a date string nicely  →  "04 Jun 2025"
const fmtDate = (str) =>
  new Date(str + 'T00:00:00').toLocaleDateString('en-GB', {
    day: '2-digit', month: 'short', year: 'numeric',
  })

// Format a number as rupees  →  "Rs 3,500"
const fmtAmt = (n) => `Rs ${Number(n).toLocaleString()}`

export default function ExpenseList({ expenses, onDelete, onSetEdit }) {

  // ── Their exact sorting: most recent first ────────────────────
  const sortedExpenses = [...expenses].sort(
    (a, b) => new Date(b.date) - new Date(a.date)
  )

  // Empty state
  if (expenses.length === 0) {
    return (
      <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
        <i className="ti ti-receipt-off text-4xl text-gray-300 block mb-3" />
        <p className="text-sm font-medium text-gray-500">No expenses yet</p>
        <p className="text-xs text-gray-400 mt-1">Add your first expense using the form</p>
      </div>
    )
  }

  return (
    <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">

      {/* Card header */}
      <div className="px-5 py-4 border-b border-gray-100 flex items-center gap-2">
        <i className="ti ti-list text-gray-400 text-base" />
        <h2 className="text-base font-semibold text-gray-900">Expense History</h2>
        <span className="ml-auto text-xs font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
          {expenses.length}
        </span>
      </div>

      {/* ── Desktop table (hidden on small screens) ──────────── */}
      {/* Their exact structure — only the classes changed        */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 border-b border-gray-100">
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Date</th>
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Title</th>
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Category</th>
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide">Amount</th>
              <th className="px-5 py-3 text-xs font-semibold text-gray-400 uppercase tracking-wide text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {sortedExpenses.map((exp) => {
              const color = CAT_COLORS[exp.category] || '#94a3b8'
              return (
                <tr key={exp.id} className="border-b border-gray-50 hover:bg-gray-50 transition-colors">

                  {/* Date */}
                  <td className="px-5 py-3 text-xs text-gray-500 whitespace-nowrap">
                    {fmtDate(exp.date)}
                  </td>

                  {/* Title + notes */}
                  <td className="px-5 py-3">
                    <div className="font-medium text-sm text-gray-900">{exp.title}</div>
                    {exp.notes && (
                      <div className="text-xs text-gray-400 mt-0.5">{exp.notes}</div>
                    )}
                  </td>

                  {/* Category pill — coloured based on category */}
                  <td className="px-5 py-3">
                    <span
                      className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium"
                      style={{ background: color + '1A', color }}
                    >
                      {exp.category}
                    </span>
                  </td>

                  {/* Amount */}
                  <td className="px-5 py-3 text-sm font-semibold text-amber-500 whitespace-nowrap">
                    {fmtAmt(exp.amount)}
                  </td>

                  {/* Edit / Delete — their exact onClick handlers */}
                  <td className="px-5 py-3 text-right">
                    <button
                      onClick={() => onSetEdit(exp)}
                      className="w-7 h-7 rounded-md inline-flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-500 transition-colors"
                      title="Edit"
                    >
                      <i className="ti ti-edit text-sm" />
                    </button>
                    <button
                      onClick={() => onDelete(exp.id)}
                      className="w-7 h-7 rounded-md inline-flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors ml-1"
                      title="Delete"
                    >
                      <i className="ti ti-trash text-sm" />
                    </button>
                  </td>

                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* ── Mobile cards (shown only on small screens) ──────── */}
      {/* Their exact structure — only the classes changed       */}
      <div className="md:hidden divide-y divide-gray-100">
        {sortedExpenses.map((exp) => {
          const color = CAT_COLORS[exp.category] || '#94a3b8'
          return (
            <div key={exp.id} className="px-4 py-3 flex items-start justify-between gap-3">

              {/* Left: info */}
              <div className="min-w-0 flex-1">
                <div className="font-medium text-sm text-gray-900 truncate">{exp.title}</div>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{ background: color + '1A', color }}
                  >
                    {exp.category}
                  </span>
                  <span className="text-xs text-gray-400">{fmtDate(exp.date)}</span>
                </div>
                <div className="text-sm font-semibold text-amber-500 mt-1">
                  {fmtAmt(exp.amount)}
                </div>
              </div>

              {/* Right: action buttons */}
              <div className="flex gap-1 shrink-0 mt-0.5">
                <button
                  onClick={() => onSetEdit(exp)}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-gray-400 hover:bg-blue-50 hover:text-blue-500 transition-colors"
                >
                  <i className="ti ti-edit text-sm" />
                </button>
                <button
                  onClick={() => onDelete(exp.id)}
                  className="w-7 h-7 rounded-md flex items-center justify-center text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <i className="ti ti-trash text-sm" />
                </button>
              </div>

            </div>
          )
        })}
      </div>

    </div>
  )
}
