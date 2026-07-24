import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FiSearch, FiTrendingUp, FiClock, FiX } from 'react-icons/fi'
import { products } from '../data/products'

const TRENDING = ['Wireless Earbuds', 'Gaming Chair', 'Smartwatch', '4K Monitor', 'Sneakers']

export default function SearchBar({ compact = false }) {
  const [query, setQuery] = useState('')
  const [focused, setFocused] = useState(false)
  const [recent, setRecent] = useState(['Mechanical Keyboard', 'Yoga Mat'])
  const ref = useRef(null)
  const navigate = useNavigate()

  useEffect(() => {
    function handleClick(e) {
      if (ref.current && !ref.current.contains(e.target)) setFocused(false)
    }
    document.addEventListener('mousedown', handleClick)
    return () => document.removeEventListener('mousedown', handleClick)
  }, [])

  const matches = query
    ? products.filter((p) => p.name.toLowerCase().includes(query.toLowerCase())).slice(0, 5)
    : []

  const runSearch = (term) => {
    if (!term) return
    setRecent((prev) => [term, ...prev.filter((r) => r !== term)].slice(0, 5))
    setQuery(term)
    setFocused(false)
    navigate(`/search?q=${encodeURIComponent(term)}`)
  }

  return (
    <div ref={ref} className={`relative w-full ${compact ? 'max-w-md' : 'max-w-2xl'}`}>
      <div className="flex items-center gap-2 glass rounded-2xl px-4 py-2.5 focus-within:ring-2 focus-within:ring-neon-purple/60 transition-all">
        <FiSearch className="text-slate-600 dark:text-slate-400 shrink-0" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setFocused(true)}
          onKeyDown={(e) => e.key === 'Enter' && runSearch(query)}
          placeholder="Search futuristic products, brands, categories…"
          className="bg-transparent outline-none text-sm w-full placeholder:text-slate-500"
        />
        {query && (
          <button onClick={() => setQuery('')} className="text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
            <FiX />
          </button>
        )}
        <button
          onClick={() => runSearch(query)}
          className="hidden sm:inline-flex px-3 py-1.5 rounded-lg text-xs font-semibold bg-gradient-to-r from-neon-purple to-neon-blue text-white"
        >
          Search
        </button>
      </div>

      <AnimatePresence>
        {focused && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="absolute top-full mt-2 w-full glass-strong rounded-2xl p-4 z-50 max-h-[70vh] overflow-y-auto"
          >
            {matches.length > 0 ? (
              <div className="space-y-1 mb-4">
                <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">Products</p>
                {matches.map((p) => (
                  <button
                    key={p.id}
                    onClick={() => {
                      setFocused(false)
                      navigate(`/product/${p.id}`)
                    }}
                    className="w-full flex items-center gap-3 p-2 rounded-xl hover:bg-slate-900/[0.04] dark:hover:bg-white/5 text-left"
                  >
                    <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover" />
                    <div className="min-w-0">
                      <p className="text-sm truncate">{p.name}</p>
                      <p className="text-xs text-cyan-400">${p.price}</p>
                    </div>
                  </button>
                ))}
              </div>
            ) : null}

            <div className="mb-4">
              <p className="text-xs uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <FiTrendingUp /> Trending searches
              </p>
              <div className="flex flex-wrap gap-2">
                {TRENDING.map((t) => (
                  <button key={t} onClick={() => runSearch(t)} className="chip hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.06] dark:hover:bg-white/10">
                    {t}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs uppercase tracking-wider text-slate-500 mb-2 flex items-center gap-1.5">
                <FiClock /> Recent searches
              </p>
              <div className="flex flex-wrap gap-2">
                {recent.map((t) => (
                  <button key={t} onClick={() => runSearch(t)} className="chip hover:text-slate-900 dark:hover:text-white hover:bg-slate-900/[0.06] dark:hover:bg-white/10">
                    {t}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
