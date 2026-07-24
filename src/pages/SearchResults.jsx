import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import Breadcrumb from '../components/Breadcrumb'
import ProductGrid from '../components/ProductGrid'
import Pagination from '../components/Pagination'
import { categories, products } from '../data/products'

const PAGE_SIZE = 8
const SORTS = ['Relevance', 'Price: Low to High', 'Price: High to Low', 'Top Rated']

export default function SearchResults() {
  const [params] = useSearchParams()
  const q = params.get('q') || ''
  const cat = params.get('category') || ''
  const [sort, setSort] = useState('Relevance')
  const [page, setPage] = useState(1)
  const [activeCat, setActiveCat] = useState(cat)

  const filtered = useMemo(() => {
    let list = products
    if (activeCat) list = list.filter((p) => p.category === activeCat)
    if (q) list = list.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()))

    const sorted = [...list]
    if (sort === 'Price: Low to High') sorted.sort((a, b) => a.price - b.price)
    if (sort === 'Price: High to Low') sorted.sort((a, b) => b.price - a.price)
    if (sort === 'Top Rated') sorted.sort((a, b) => b.rating - a.rating)
    return sorted
  }, [activeCat, q, sort])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const paged = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE)

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: q ? `Search: "${q}"` : activeCat || 'All Products' }]} />

      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h1 className="font-display text-2xl font-bold">
          {q ? `Results for "${q}"` : activeCat ? categories.find((c) => c.id === activeCat)?.name : 'All Products'}
          <span className="text-slate-500 text-base font-normal ml-2">({filtered.length})</span>
        </h1>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value)}
          className="input-futuristic w-auto text-sm py-2"
        >
          {SORTS.map((s) => <option key={s} value={s} className="bg-white dark:bg-base-900 text-slate-900 dark:text-slate-100">{s}</option>)}
        </select>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => { setActiveCat(''); setPage(1) }}
          className={`chip ${!activeCat ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white border-none' : ''}`}
        >
          All
        </button>
        {categories.map((c) => (
          <button
            key={c.id}
            onClick={() => { setActiveCat(c.id); setPage(1) }}
            className={`chip ${activeCat === c.id ? 'bg-gradient-to-r from-neon-purple to-neon-blue text-white border-none' : ''}`}
          >
            {c.name}
          </button>
        ))}
      </div>

      {paged.length > 0 ? (
        <>
          <ProductGrid products={paged} />
          <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </>
      ) : (
        <p className="text-slate-600 dark:text-slate-400 text-center py-20">No products match your search. Try a different term or category.</p>
      )}
    </div>
  )
}
