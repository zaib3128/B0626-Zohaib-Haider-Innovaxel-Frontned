import { useMemo } from 'react'
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { CAT_COLORS } from '../constants'

// Custom tooltip that appears on chart hover
function ChartTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const { name, value } = payload[0].payload
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm px-3 py-2">
      <p className="text-xs font-medium text-gray-900">{name}</p>
      <p className="text-xs font-semibold" style={{ color: CAT_COLORS[name] || '#888' }}>
        Rs {value.toLocaleString()}
      </p>
    </div>
  )
}

export default function ExpenseSummary({ expenses }) {

  // ── Their exact total calculation ─────────────────────────────
  const total = expenses.reduce((sum, exp) => sum + exp.amount, 0)

  // ── Their exact categoryData useMemo ──────────────────────────
  const categoryData = useMemo(() => {
    const grouped = expenses.reduce((acc, exp) => {
      acc[exp.category] = (acc[exp.category] || 0) + exp.amount
      return acc
    }, {})
    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value) // biggest first
  }, [expenses])

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">

      {/* Section title */}
      <div className="flex items-center gap-2 mb-4">
        <div className="w-7 h-7 bg-amber-50 rounded-lg flex items-center justify-center">
          <i className="ti ti-chart-pie text-amber-500 text-sm" />
        </div>
        <h2 className="text-base font-semibold text-gray-900">Summary</h2>
      </div>

      {/* Total spent */}
      <div className="mb-5">
        <p className="text-xs font-medium text-gray-400 uppercase tracking-wider mb-1">
          Total Spent
        </p>
        <p className="text-3xl font-bold text-gray-900">
          Rs {Math.round(total).toLocaleString()}
        </p>
      </div>

      {/* ── Their exact chart — only tooltip and colours improved ─ */}
      {categoryData.length > 0 ? (
        <>
          {/* Legend */}
          <div className="flex flex-wrap gap-x-3 gap-y-1 mb-3">
            {categoryData.map(({ name, value }) => (
              <span key={name} className="flex items-center gap-1 text-xs text-gray-500">
                <span
                  className="w-2 h-2 rounded-sm shrink-0"
                  style={{ background: CAT_COLORS[name] || '#888' }}
                />
                {name} {Math.round(value / total * 100)}%
              </span>
            ))}
          </div>

          {/* Donut chart — their exact PieChart structure */}
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  innerRadius={55}
                  outerRadius={82}
                  paddingAngle={3}
                  dataKey="value"
                >
                  {categoryData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={CAT_COLORS[entry.name] || '#94a3b8'}
                      stroke="transparent"
                    />
                  ))}
                </Pie>
                <Tooltip content={ChartTooltip} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* ── Breakdown cards (new, but built on their categoryData) ── */}
          <div className="mt-4 space-y-2">
            {categoryData.map(({ name, value }) => {
              const pct = total > 0 ? (value / total) * 100 : 0
              const color = CAT_COLORS[name] || '#94a3b8'
              return (
                <div key={name} className="flex items-center gap-3">
                  {/* Dot */}
                  <span
                    className="w-2 h-2 rounded-full shrink-0"
                    style={{ background: color }}
                  />
                  {/* Category name */}
                  <span className="text-xs text-gray-600 w-24 truncate shrink-0">
                    {name}
                  </span>
                  {/* Progress bar */}
                  <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${pct}%`, background: color }}
                    />
                  </div>
                  {/* Amount */}
                  <span className="text-xs font-medium text-gray-700 w-20 text-right shrink-0">
                    Rs {Math.round(value).toLocaleString()}
                  </span>
                </div>
              )
            })}
          </div>
        </>
      ) : (
        <p className="text-sm text-gray-400 text-center py-8">
          Add expenses to see the chart
        </p>
      )}

    </div>
  )
}
