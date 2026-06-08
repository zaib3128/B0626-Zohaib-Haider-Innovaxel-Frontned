import { useState, useEffect, useMemo } from 'react'
import ExpenseForm    from './components/ExpenseForm'
import ExpenseList    from './components/ExpenseList'
import ExpenseSummary from './components/ExpenseSummary'
import Header         from './components/Header'
import StatCard       from './components/StatCard'

function App() {

  // ── Their exact code: load from localStorage on first render ──
  const [expenses, setExpenses] = useState(() => {
    const saved = localStorage.getItem('expenses')
    return saved ? JSON.parse(saved) : []
  })

  const [expenseToEdit, setExpenseToEdit] = useState(null)

  // ── Their exact code: save to localStorage whenever expenses change ──
  useEffect(() => {
    localStorage.setItem('expenses', JSON.stringify(expenses))
  }, [expenses])

  // ── Their exact handlers ──────────────────────────────────────
  const handleAddExpense = (expense) => {
    // Prepend so the newest expense appears at the top of the list
    setExpenses([expense, ...expenses])
  }

  const handleEditExpense = (updatedExpense) => {
    setExpenses(expenses.map(exp =>
      exp.id === updatedExpense.id ? updatedExpense : exp
    ))
    setExpenseToEdit(null) // exit edit mode
  }

  const handleDeleteExpense = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id))
  }

  // ── Calculations for the stat cards at the top ────────────────
  // Total of every expense
  const totalSpent = useMemo(
    () => expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  )

  // Total of only this month's expenses
  const monthlySpent = useMemo(() => {
    const thisMonth = new Date().toISOString().slice(0, 7) // "YYYY-MM"
    return expenses
      .filter(e => e.date.startsWith(thisMonth))
      .reduce((sum, e) => sum + e.amount, 0)
  }, [expenses])

  // The category with the highest total
  const topCategory = useMemo(() => {
    const map = {}
    expenses.forEach(e => {
      map[e.category] = (map[e.category] || 0) + e.amount
    })
    const sorted = Object.entries(map).sort((a, b) => b[1] - a[1])
    return sorted[0] || null // [categoryName, total] or null
  }, [expenses])

  // ── Layout ────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-gray-50">

      {/* Top bar with logo */}
      <Header />

      <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">

        {/* ── Three summary stat cards ───────────────────────── */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <StatCard
            label="Total Spent"
            value={`Rs ${Math.round(totalSpent).toLocaleString()}`}
            sub={`${expenses.length} expense${expenses.length !== 1 ? 's' : ''}`}
            icon="ti-trending-up"
            theme="blue"
          />
          <StatCard
            label="This Month"
            value={`Rs ${Math.round(monthlySpent).toLocaleString()}`}
            sub={new Date().toLocaleString('en', { month: 'long', year: 'numeric' })}
            icon="ti-calendar"
            theme="green"
          />
          <StatCard
            label="Top Category"
            value={topCategory ? topCategory[0] : '—'}
            sub={topCategory ? `Rs ${Math.round(topCategory[1]).toLocaleString()}` : 'No data yet'}
            icon="ti-tag"
            theme="amber"
          />
        </div>

        {/* ── Main grid: form+summary on left, list on right ─── */}
        {/* This is the same grid layout they originally had      */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Left column — form and summary chart */}
          <div className="lg:col-span-1 space-y-6">
            <ExpenseForm
              onAdd={handleAddExpense}
              onEdit={handleEditExpense}
              expenseToEdit={expenseToEdit}
              clearEdit={() => setExpenseToEdit(null)}
            />
            <ExpenseSummary expenses={expenses} />
          </div>

          {/* Right column — full expense list */}
          <div className="lg:col-span-2">
            <ExpenseList
              expenses={expenses}
              onDelete={handleDeleteExpense}
              onSetEdit={setExpenseToEdit}
            />
          </div>

        </div>
      </div>
    </div>
  )
}

export default App
