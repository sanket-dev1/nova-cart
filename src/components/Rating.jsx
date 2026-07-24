import { FiStar } from 'react-icons/fi'

export default function Rating({ value = 0, count, size = 'text-sm' }) {
  const stars = [0, 1, 2, 3, 4]
  return (
    <div className={`flex items-center gap-1 ${size}`}>
      <div className="flex text-amber-400">
        {stars.map((i) => (
          <FiStar
            key={i}
            className={i < Math.round(value) ? 'fill-amber-400' : 'fill-transparent text-slate-600'}
          />
        ))}
      </div>
      <span className="text-slate-600 dark:text-slate-400 text-xs">{value.toFixed ? value.toFixed(1) : value}</span>
      {count !== undefined && <span className="text-slate-500 text-xs">({count.toLocaleString()})</span>}
    </div>
  )
}
