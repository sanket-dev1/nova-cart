import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import Hero from '../components/Hero'
import CategoryCard from '../components/CategoryCard'
import ProductGrid from '../components/ProductGrid'
import ProductSlider from '../components/ProductSlider'
import OfferBanner from '../components/OfferBanner'
import ReviewCard from '../components/ReviewCard'
import Newsletter from '../components/Newsletter'
import BrandStrip from '../components/BrandStrip'
import { GridSkeleton } from '../components/Skeleton'
import { categories, products, reviews } from '../data/products'
import { FiArrowRight, FiCpu } from 'react-icons/fi'

function SectionHeader({ eyebrow, title, action }) {
  return (
    <div className="flex items-end justify-between mb-6">
      <div>
        {eyebrow && <p className="text-xs uppercase tracking-wider text-neon-cyan mb-1">{eyebrow}</p>}
        <h2 className="font-display text-2xl sm:text-3xl font-bold">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export default function Home() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const id = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(id)
  }, [])

  const trending = products.slice(0, 8)
  const featured = products.slice(4, 12)
  const deals = products.filter((p) => p.discount >= 27).slice(0, 8)
  const recommended = [...products].sort(() => 0.5 - Math.random()).slice(0, 10)

  return (
    <div className="pb-10">
      <Hero />

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <SectionHeader eyebrow="Browse" title="Shop by Category" />
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {categories.map((c) => (
            <CategoryCard key={c.id} category={c} />
          ))}
        </div>
      </section>

      {/* Trending */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <SectionHeader eyebrow="Hot Right Now" title="Trending Products" />
        {loading ? <GridSkeleton /> : <ProductGrid products={trending} />}
      </section>

      {/* Today's Deals */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <div className="mb-8">
          <OfferBanner />
        </div>
        {loading ? <GridSkeleton /> : <ProductGrid products={deals} />}
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <SectionHeader eyebrow="Curated" title="Featured Products" />
        {loading ? <GridSkeleton /> : <ProductGrid products={featured} />}
      </section>

      {/* AI Recommended */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <SectionHeader
          eyebrow="For You"
          title={
            <span className="flex items-center gap-2">
              <FiCpu className="text-neon-purple" /> AI Recommended
            </span>
          }
        />
        <ProductSlider products={recommended} />
      </section>

      {/* Brand Partners */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <SectionHeader eyebrow="Trusted By" title="Our Brand Partners" />
        <div className="glass rounded-3xl py-10 px-6">
          <BrandStrip />
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="max-w-7xl mx-auto px-6 mb-20">
        <SectionHeader eyebrow="Voices" title="What Customers Say" />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((r, i) => (
            <ReviewCard key={r.id} review={r} index={i} />
          ))}
          <motion.a
            href="#"
            whileHover={{ y: -6 }}
            className="glass rounded-2xl p-5 flex flex-col items-center justify-center gap-3 text-center hover:bg-slate-900/[0.04] dark:hover:bg-white/5"
          >
            <span className="text-sm font-medium">See all 12,400+ reviews</span>
            <span className="w-10 h-10 rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan flex items-center justify-center text-white">
              <FiArrowRight />
            </span>
          </motion.a>
        </div>
      </section>

      <Newsletter />
    </div>
  )
}
