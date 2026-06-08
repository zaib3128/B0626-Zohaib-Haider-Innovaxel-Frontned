import { useState, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { CATEGORIES } from '../constants'

// ── Their exact initial state ─────────────────────────────────
const INITIAL_STATE = { title: '', amount: '', category: '', date: '', notes: '' }

export default function ExpenseForm({ onAdd, onEdit, expenseToEdit, clearEdit }) {

  const [formData, setFormData] = useState(INITIAL_STATE)

  // ── Their exact useEffect: fill form when editing ─────────────
  useEffect(() => {
    if (expenseToEdit) {
      setFormData(expenseToEdit)
    } else {
      setFormData(INITIAL_STATE)
    }
  }, [expenseToEdit])

  // ── Their exact handleChange ──────────────────────────────────
  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  // ── Their exact handleSubmit ──────────────────────────────────
  const handleSubmit = (e) => {
    e.preventDefault()
    if (expenseToEdit) {
      onEdit({ ...formData, amount: parseFloat(formData.amount) })
    } else {
      onAdd({ ...formData, id: uuidv4(), amount: parseFloat(formData.amount) })
    }
    setFormData(INITIAL_STATE)
  }

  const isEditing = Boolean(expenseToEdit)

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-5">

      {/* Panel title */}
      <div className="flex items-center gap-2 mb-5">
        <div className="w-7 h-7 bg-blue-50 rounded-lg flex items-center justify-center">
          <i className={`ti ${isEditing ? 'ti-edit' : 'ti-plus'} text-blue-500 text-sm`} />
        </div>
        <h2 className="text-base font-semibold text-gray-900">
          {isEditing ? 'Edit Expense' : 'Add New Expense'}
        </h2>
      </div>

      {/* Their exact form — only the classes changed */}
      <form onSubmit={handleSubmit} className="space-y-4">

        {/* Title */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5">
            Title
          </label>
          <input
            required
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g. Dinner with friends"
          />
        </div>

        {/* Amount + Date side by side */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              Amount (PKR)
            </label>
            <input
              required
              type="number"
              min="0"
              step="0.01"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              placeholder="2200"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-1.5">
              Date
            </label>
            <input
              required
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
            />
          </div>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5">
            Category
          </label>
          <select
            required
            name="category"
            value={formData.category}
            onChange={handleChange}
          >
            <option value="" disabled>Select a category</option>
            {CATEGORIES.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>

        {/* Notes */}
        <div>
          <label className="block text-xs font-medium text-gray-500 mb-1.5">
            Notes <span className="font-normal text-gray-400">(optional)</span>
          </label>
          <textarea
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            rows="2"
            placeholder="Any extra details…"
            className="resize-none"
          />
        </div>

        {/* Buttons */}
        <div className="flex gap-2 pt-1">
          <button
            type="submit"
            className="flex-1 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-medium rounded-lg transition-colors"
          >
            {isEditing ? 'Update Expense' : 'Add Expense'}
          </button>

          {/* Cancel button only shown in edit mode — their exact logic */}
          {isEditing && (
            <button
              type="button"
              onClick={clearEdit}
              className="flex-1 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 text-sm font-medium rounded-lg transition-colors"
            >
              Cancel
            </button>
          )}
        </div>

      </form>
    </div>
  )
}
