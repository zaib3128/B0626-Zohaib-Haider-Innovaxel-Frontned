// Simple sticky header with logo and app name
export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200 px-5 py-3 sticky top-0 z-10">
      <div className="max-w-6xl mx-auto flex items-center gap-2">

        {/* Icon */}
        <div className="w-8 h-8 bg-blue-50 rounded-lg flex items-center justify-center">
          <i className="ti ti-wallet text-blue-500 text-base" />
        </div>

        {/* Title */}
        <span className="font-semibold text-gray-900 text-base">
          Expense Tracker
        </span>

      </div>
    </header>
  )
}
