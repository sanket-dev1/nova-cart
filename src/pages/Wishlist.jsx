import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHeart, FiShoppingCart, FiTrash2, FiArrowRight } from 'react-icons/fi'
import Button from '../components/Button'
import Breadcrumb from '../components/Breadcrumb'
import Rating from '../components/Rating'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function Wishlist() {
  const { items, removeFromWishlist } = useWishlist()
  const { addToCart } = useCart()
  const { showToast } = useToast()

  const moveToCart = (item) => {
    addToCart(item)
    removeFromWishlist(item.id)
    showToast(`${item.name} moved to cart`, 'success')
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <motion.div
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-28 h-28 mx-auto mb-6 rounded-full glass flex items-center justify-center"
        >
          <FiHeart size={40} className="text-rose-400" />
        </motion.div>
        <h2 className="font-display text-2xl font-bold mb-2">Your wishlist is empty</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">Save products you love and find them here later.</p>
        <Link to="/search"><Button className="mx-auto">Discover Products <FiArrowRight /></Button></Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: 'Wishlist' }]} />
      <h1 className="font-display text-2xl font-bold mb-8">My Wishlist ({items.length})</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
        <AnimatePresence>
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="glass rounded-2xl overflow-hidden flex flex-col"
            >
              <Link to={`/product/${item.id}`} className="aspect-video overflow-hidden">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
              </Link>
              <div className="p-4 flex flex-col gap-2 flex-1">
                <Link to={`/product/${item.id}`} className="font-medium text-sm line-clamp-1 hover:text-neon-cyan">{item.name}</Link>
                <Rating value={item.rating} count={item.reviews} />
                <p className="font-display font-bold gradient-text">${item.price}</p>
                <div className="flex gap-2 mt-auto pt-2">
                  <Button onClick={() => moveToCart(item)} icon={FiShoppingCart} className="flex-1 !text-xs !py-2">Move to Cart</Button>
                  <button
                    onClick={() => removeFromWishlist(item.id)}
                    className="w-9 h-9 rounded-xl glass flex items-center justify-center text-slate-600 dark:text-slate-400 hover:text-rose-400 hover:bg-rose-500/10"
                  >
                    <FiTrash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  )
}
