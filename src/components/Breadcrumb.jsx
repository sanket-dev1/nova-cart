import { Link } from 'react-router-dom'
import { FiChevronRight } from 'react-icons/fi'

export default function Breadcrumb({ items = [] }) {
  return (
    <nav className="flex items-center flex-wrap gap-1.5 text-xs text-slate-600 dark:text-slate-400 mb-6">
      <Link to="/" className="hover:text-neon-cyan transition-colors">Home</Link>
      {items.map((item, idx) => (
        <span key={idx} className="flex items-center gap-1.5">
          <FiChevronRight className="opacity-50" />
          {item.to ? (
            <Link to={item.to} className="hover:text-neon-cyan transition-colors">{item.label}</Link>
          ) : (
            <span className="text-slate-800 dark:text-slate-200">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  )
}
