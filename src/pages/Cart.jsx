import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiMinus, FiPlus, FiTrash2, FiTag, FiShoppingBag, FiArrowRight } from 'react-icons/fi'
import Button from '../components/Button'
import Breadcrumb from '../components/Breadcrumb'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

const COUPONS = { NOVA10: 0.1, FUTURE20: 0.2 }

export default function Cart() {
  const { items, subtotal, discount, tax, delivery, total, coupon, updateQty, removeFromCart, applyCoupon } = useCart()
  const [code, setCode] = useState('')
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleApply = () => {
    const percent = COUPONS[code.toUpperCase()]
    if (percent) {
      applyCoupon({ code: code.toUpperCase(), percent })
      showToast(`Coupon ${code.toUpperCase()} applied!`, 'success')
    } else {
      showToast('Invalid coupon code', 'warning')
    }
  }

  if (items.length === 0) {
    return (
      <div className="max-w-3xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-32 h-32 mx-auto mb-6 rounded-full glass flex items-center justify-center relative"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          >
            <FiShoppingBag size={48} className="text-neon-purple" />
          </motion.div>
        </motion.div>
        <h2 className="font-display text-2xl font-bold mb-2">Your cart is floating in empty space</h2>
        <p className="text-slate-600 dark:text-slate-400 mb-8">Add some futuristic products to bring it back to life.</p>
        <Link to="/search"><Button className="mx-auto">Start Shopping <FiArrowRight /></Button></Link>
      </div>
    )
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: 'Cart' }]} />
      <h1 className="font-display text-2xl font-bold mb-8">Shopping Cart ({items.length})</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          <AnimatePresence>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 40, height: 0, marginBottom: 0 }}
                className="glass rounded-2xl p-4 flex flex-col sm:flex-row gap-4 items-center"
              >
                <img src={item.image} alt={item.name} className="w-24 h-24 rounded-xl object-cover shrink-0" />
                <div className="flex-1 min-w-0 text-center sm:text-left">
                  <Link to={`/product/${item.id}`} className="font-medium hover:text-neon-cyan transition-colors line-clamp-1">{item.name}</Link>
                  <p className="text-xs text-slate-500 capitalize mt-1">{item.category}</p>
                  <p className="font-display font-bold gradient-text mt-1">${item.price}</p>
                </div>
                <div className="flex items-center glass rounded-xl overflow-hidden">
                  <button onClick={() => updateQty(item.id, item.qty - 1)} className="p-2.5 hover:bg-slate-900/[0.06] dark:hover:bg-white/10"><FiMinus /></button>
                  <span className="w-10 text-center font-semibold text-sm">{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)} className="p-2.5 hover:bg-slate-900/[0.06] dark:hover:bg-white/10"><FiPlus /></button>
                </div>
                <p className="font-semibold w-20 text-center">${(item.price * item.qty).toFixed(2)}</p>
                <button
                  onClick={() => {
                    removeFromCart(item.id)
                    showToast('Item removed', 'info')
                  }}
                  className="p-2.5 rounded-xl hover:bg-rose-500/10 text-slate-500 hover:text-rose-400 transition-colors"
                >
                  <FiTrash2 />
                </button>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="glass-strong rounded-3xl p-6 h-fit sticky top-24">
          <h3 className="font-display font-bold text-lg mb-5">Order Summary</h3>

          <div className="flex gap-2 mb-5">
            <div className="relative flex-1">
              <FiTag className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="Coupon code (try NOVA10)"
                className="input-futuristic pl-9 text-xs"
              />
            </div>
            <Button onClick={handleApply} variant="outline" className="text-xs px-4">Apply</Button>
          </div>

          <div className="space-y-3 text-sm mb-5">
            <div className="flex justify-between text-slate-600 dark:text-slate-400"><span>Subtotal</span><span className="text-slate-800 dark:text-slate-200">${subtotal.toFixed(2)}</span></div>
            {coupon && (
              <div className="flex justify-between text-emerald-400"><span>Discount ({coupon.code})</span><span>-${discount.toFixed(2)}</span></div>
            )}
            <div className="flex justify-between text-slate-600 dark:text-slate-400"><span>Estimated Tax</span><span className="text-slate-800 dark:text-slate-200">${tax.toFixed(2)}</span></div>
            <div className="flex justify-between text-slate-600 dark:text-slate-400">
              <span>Delivery</span>
              <span className="text-slate-800 dark:text-slate-200">{delivery === 0 ? 'Free' : `$${delivery.toFixed(2)}`}</span>
            </div>
          </div>

          <div className="flex justify-between items-baseline border-t border-slate-900/10 dark:border-white/10 pt-4 mb-6">
            <span className="font-semibold">Total</span>
            <span className="font-display font-bold text-2xl gradient-text">${total.toFixed(2)}</span>
          </div>

          <Button onClick={() => navigate('/checkout')} className="w-full">Proceed to Checkout <FiArrowRight /></Button>
        </div>
      </div>
    </div>
  )
}
