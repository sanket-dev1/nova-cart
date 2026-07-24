import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiShoppingCart, FiEye } from 'react-icons/fi'
import Rating from './Rating'
import Modal from './Modal'
import Button from './Button'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useToast } from '../context/ToastContext'

export default function ProductCard({ product }) {
  const [quickView, setQuickView] = useState(false)
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const { showToast } = useToast()
  const wishlisted = isWishlisted(product.id)

  const handleAdd = (e) => {
    e.preventDefault()
    addToCart(product)
    showToast(`${product.name} added to cart`, 'success')
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    toggleWishlist(product)
    showToast(wishlisted ? 'Removed from wishlist' : 'Added to wishlist', wishlisted ? 'info' : 'success')
  }

  return (
    <>
      <motion.div
        whileHover={{ y: -8 }}
        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        className="group relative glass rounded-2xl overflow-hidden flex flex-col hover:shadow-glow-lift transition-shadow duration-300"
      >
        <Link to={`/product/${product.id}`} className="relative block aspect-square overflow-hidden bg-slate-200 dark:bg-base-800">
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.4 }}
          />
          {product.badge && (
            <span className="absolute top-3 left-3 chip bg-gradient-to-r from-neon-purple/80 to-neon-blue/80 text-white border-none">
              {product.badge}
            </span>
          )}
          {product.discount && (
            <span className="absolute top-3 right-3 px-2 py-1 rounded-lg text-xs font-bold bg-rose-500/90 text-white">
              -{product.discount}%
            </span>
          )}

          <div className="absolute inset-x-0 bottom-0 p-3 flex justify-center gap-2 translate-y-14 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
            <button
              onClick={(e) => {
                e.preventDefault()
                setQuickView(true)
              }}
              className="glass-strong px-3 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 hover:bg-slate-900/10 dark:hover:bg-white/20"
            >
              <FiEye /> Quick View
            </button>
          </div>
        </Link>

        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 w-8 h-8 rounded-full glass-strong flex items-center justify-center transition-colors z-10 ${
            product.discount ? 'top-12' : ''
          } ${wishlisted ? 'text-rose-400' : 'text-slate-700 dark:text-slate-300 hover:text-rose-400'}`}
        >
          <FiHeart className={wishlisted ? 'fill-rose-400' : ''} />
        </button>

        <div className="p-4 flex flex-col gap-2 flex-1">
          <Link to={`/product/${product.id}`}>
            <h3 className="text-sm font-medium line-clamp-2 hover:text-neon-cyan transition-colors min-h-[2.5rem]">
              {product.name}
            </h3>
          </Link>
          <Rating value={product.rating} count={product.reviews} />
          <div className="flex items-baseline gap-2 mt-1">
            <span className="font-display font-bold text-lg">${product.price}</span>
            {product.oldPrice && (
              <span className="text-xs text-slate-500 line-through">${product.oldPrice}</span>
            )}
          </div>
          <Button onClick={handleAdd} icon={FiShoppingCart} className="mt-auto w-full !py-2 text-xs">
            Add to Cart
          </Button>
        </div>
      </motion.div>

      <Modal open={quickView} onClose={() => setQuickView(false)}>
        <div className="grid md:grid-cols-2 gap-6">
          <img src={product.image} alt={product.name} className="rounded-2xl w-full aspect-square object-cover" />
          <div>
            {product.badge && <span className="chip mb-3 inline-block">{product.badge}</span>}
            <h2 className="font-display text-xl font-bold mb-2">{product.name}</h2>
            <Rating value={product.rating} count={product.reviews} />
            <div className="flex items-baseline gap-2 my-3">
              <span className="font-display font-bold text-2xl gradient-text">${product.price}</span>
              {product.oldPrice && <span className="text-sm text-slate-500 line-through">${product.oldPrice}</span>}
              {product.discount && <span className="text-xs font-bold text-rose-400">-{product.discount}%</span>}
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 mb-6">{product.description}</p>
            <div className="flex gap-3">
              <Button onClick={handleAdd} icon={FiShoppingCart} className="flex-1">Add to Cart</Button>
              <Link to={`/product/${product.id}`} className="flex-1">
                <Button variant="outline" className="w-full">View Full Details</Button>
              </Link>
            </div>
          </div>
        </div>
      </Modal>
    </>
  )
}
