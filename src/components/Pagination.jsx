export default function Pagination({ page, totalPages, onChange }) {
  if (totalPages <= 1) return null
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      {pages.map((p) => (
        <button
          key={p}
          onClick={() => onChange(p)}
          className={`w-10 h-10 rounded-xl text-sm font-semibold transition-all duration-200 ${
            p === page
              ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white shadow-neon-purple'
              : 'glass text-slate-700 dark:text-slate-300 hover:bg-slate-900/[0.06] dark:hover:bg-white/10'
          }`}
        >
          {p}
        </button>
      ))}
    </div>
  )
}
