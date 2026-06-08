// One summary card — used three times in App.jsx
// Props: label, value, sub (small text below), icon (tabler class), theme

const THEMES = {
  blue:  { bg: 'bg-blue-50',  text: 'text-blue-500'  },
  green: { bg: 'bg-green-50', text: 'text-green-500' },
  amber: { bg: 'bg-amber-50', text: 'text-amber-500' },
}

export default function StatCard({ label, value, sub, icon, theme }) {
  const t = THEMES[theme] || THEMES.blue

  return (
    <div className="bg-white border border-gray-200 rounded-xl p-4 flex justify-between items-start gap-2">

      {/* Text */}
      <div className="min-w-0 flex-1">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-1">
          {label}
        </p>
        <p className="text-xl font-semibold text-gray-900 truncate">
          {value}
        </p>
        <p className="text-xs text-gray-400 mt-0.5">
          {sub}
        </p>
      </div>

      {/* Icon badge */}
      <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 ${t.bg}`}>
        <i className={`ti ${icon} text-base ${t.text}`} />
      </div>

    </div>
  )
}
