import { useState } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  FiHeart, FiShoppingCart, FiTruck, FiShield, FiRefreshCw,
  FiMinus, FiPlus, FiCheck, FiTag,
} from 'react-icons/fi'
import Breadcrumb from '../components/Breadcrumb'
import Rating from '../components/Rating'
import Button from '../components/Button'
import ProductGrid from '../components/ProductGrid'
import ReviewCard from '../components/ReviewCard'
import { products, reviews } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'

const TABS = ['Description', 'Specifications', 'Reviews']

export default function ProductDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const product = products.find((p) => p.id === Number(id)) || products[0]
  const [qty, setQty] = useState(1)
  const [activeImg, setActiveImg] = useState(0)
  const [tab, setTab] = useState('Description')
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { showToast } = useToast()
  const wishlisted = isWishlisted(product.id)

  const gallery = [product.image, `${product.image}&a`, `${product.image}&b`, `${product.image}&c`]
  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4)
  const bundle = products.filter((p) => p.id !== product.id).slice(0, 2)

  const specs = [
    ['Category', product.category],
    ['Stock', `${product.stock} units available`],
    ['Warranty', '2-Year NovaCart Protection'],
    ['Rating', `${product.rating} / 5 (${product.reviews} reviews)`],
    ['SKU', `NC-${1000 + product.id}`],
  ]

  const handleAdd = () => {
    addToCart(product, qty)
    showToast(`${qty} × ${product.name} added to cart`, 'success')
  }

  const handleBuyNow = () => {
    addToCart(product, qty)
    navigate('/cart')
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: product.category, to: `/search?category=${product.category}` }, { label: product.name }]} />

      <div className="grid lg:grid-cols-2 gap-10 mb-16">
        {/* Gallery */}
        <div>
          <motion.div
            key={activeImg}
            initial={{ opacity: 0.4 }}
            animate={{ opacity: 1 }}
            className="glass rounded-3xl overflow-hidden mb-4 aspect-square"
          >
            <img src={gallery[activeImg]} alt={product.name} className="w-full h-full object-cover" />
          </motion.div>
          <div className="grid grid-cols-4 gap-3">
            {gallery.map((g, i) => (
              <button
                key={i}
                onClick={() => setActiveImg(i)}
                className={`rounded-xl overflow-hidden aspect-square border-2 transition-colors ${
                  activeImg === i ? 'border-neon-purple' : 'border-transparent opacity-60 hover:opacity-100'
                }`}
              >
                <img src={g} alt="" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          {product.badge && <span className="chip mb-3 inline-block">{product.badge}</span>}
          <h1 className="font-display text-2xl sm:text-3xl font-bold mb-3">{product.name}</h1>
          <Rating value={product.rating} count={product.reviews} size="text-base" />

          <div className="flex items-baseline gap-3 my-5">
            <span className="font-display font-bold text-3xl gradient-text">${product.price}</span>
            {product.oldPrice && <span className="text-slate-500 line-through">${product.oldPrice}</span>}
            {product.discount && (
              <span className="chip bg-rose-500/20 text-rose-300">Save {product.discount}%</span>
            )}
          </div>

          <p className="text-slate-600 dark:text-slate-400 text-sm mb-6">{product.description}</p>

          <div className="glass rounded-2xl p-4 mb-6 space-y-2.5">
            <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><FiTag className="text-neon-cyan" /> Coupon: Save extra 10% with code <span className="text-neon-cyan font-semibold">NOVA10</span></p>
            <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><FiTruck className="text-neon-purple" /> Free delivery by {new Date(Date.now() + 3 * 86400000).toDateString()}</p>
            <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><FiShield className="text-neon-blue" /> 2-year NovaCart Protection included</p>
            <p className="flex items-center gap-2 text-sm text-slate-700 dark:text-slate-300"><FiRefreshCw className="text-emerald-400" /> 30-day free returns</p>
          </div>

          {/* Quantity + actions */}
          <div className="flex items-center gap-4 mb-5">
            <div className="flex items-center glass rounded-xl overflow-hidden">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-3 hover:bg-slate-900/[0.06] dark:hover:bg-white/10"><FiMinus /></button>
              <span className="w-10 text-center font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="p-3 hover:bg-slate-900/[0.06] dark:hover:bg-white/10"><FiPlus /></button>
            </div>
            <span className="text-xs text-emerald-400 flex items-center gap-1"><FiCheck /> In Stock ({product.stock} left)</span>
          </div>

          <div className="flex flex-wrap gap-3">
            <Button onClick={handleAdd} icon={FiShoppingCart} variant="outline" className="flex-1">Add to Cart</Button>
            <Button onClick={handleBuyNow} className="flex-1">Buy Now</Button>
            <button
              onClick={() => {
                toggleWishlist(product)
                showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', wishlisted ? 'info' : 'success')
              }}
              className={`w-12 h-12 rounded-xl glass flex items-center justify-center ${wishlisted ? 'text-rose-400' : 'hover:text-rose-400'}`}
            >
              <FiHeart className={wishlisted ? 'fill-rose-400' : ''} />
            </button>
          </div>
        </div>
      </div>

      {/* Frequently bought together */}
      <section className="mb-16">
        <h2 className="font-display text-xl font-bold mb-5">Frequently Bought Together</h2>
        <div className="glass rounded-3xl p-6 flex flex-col md:flex-row items-center gap-6">
          {[product, ...bundle].map((p, i) => (
            <div key={p.id} className="flex items-center gap-3">
              <img src={p.image} className="w-20 h-20 rounded-xl object-cover" alt={p.name} />
              {i < bundle.length && <span className="text-2xl text-slate-600 hidden md:block">+</span>}
            </div>
          ))}
          <div className="md:ml-auto text-center md:text-right">
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-1">Total price</p>
            <p className="font-display font-bold text-2xl gradient-text mb-3">
              ${(product.price + bundle.reduce((s, p) => s + p.price, 0)).toFixed(2)}
            </p>
            <Button
              onClick={() => {
                addToCart(product, 1)
                bundle.forEach((p) => addToCart(p, 1))
                showToast('Bundle added to cart', 'success')
              }}
            >
              Add All to Cart
            </Button>
          </div>
        </div>
      </section>

      {/* Tabs */}
      <section className="mb-16">
        <div className="flex gap-2 mb-6 border-b border-slate-900/10 dark:border-white/10">
          {TABS.map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-3 text-sm font-medium relative ${tab === t ? 'text-slate-900 dark:text-white' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300'}`}
            >
              {t}
              {tab === t && (
                <motion.div layoutId="tabIndicator" className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-neon-purple to-neon-cyan" />
              )}
            </button>
          ))}
        </div>

        {tab === 'Description' && <p className="text-slate-600 dark:text-slate-400 leading-relaxed max-w-3xl">{product.description} Designed with sustainably sourced materials and engineered for durability, this product embodies NovaCart's commitment to premium future-forward experiences.</p>}

        {tab === 'Specifications' && (
          <div className="glass rounded-2xl divide-y divide-slate-900/10 dark:divide-white/5 max-w-2xl">
            {specs.map(([k, v]) => (
              <div key={k} className="flex justify-between px-5 py-3 text-sm">
                <span className="text-slate-500">{k}</span>
                <span className="font-medium capitalize">{v}</span>
              </div>
            ))}
          </div>
        )}

        {tab === 'Reviews' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {reviews.slice(0, 3).map((r, i) => <ReviewCard key={r.id} review={r} index={i} />)}
          </div>
        )}
      </section>

      {/* Related products */}
      {related.length > 0 && (
        <section>
          <h2 className="font-display text-xl font-bold mb-5">Related Products</h2>
          <ProductGrid products={related} columns="grid-cols-2 sm:grid-cols-3 lg:grid-cols-4" />
        </section>
      )}
    </div>
  )
}
