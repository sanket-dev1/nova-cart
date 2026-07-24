import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiCheck, FiCreditCard, FiMapPin } from 'react-icons/fi'
import Button from '../components/Button'
import Breadcrumb from '../components/Breadcrumb'
import { useCart } from '../context/CartContext'
import { useToast } from '../context/ToastContext'

export default function Checkout() {
  const { items, total, clearCart } = useCart()
  const [placed, setPlaced] = useState(false)
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handlePlaceOrder = (e) => {
    e.preventDefault()
    setPlaced(true)
    showToast('Order placed successfully!', 'success')
    clearCart()
  }

  if (items.length === 0 && !placed) {
    navigate('/cart')
    return null
  }

  if (placed) {
    return (
      <div className="max-w-2xl mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-neon-cyan"
        >
          <FiCheck size={40} className="text-white" />
        </motion.div>
        <h1 className="font-display text-3xl font-bold mb-3">Order Confirmed!</h1>
        <p className="text-slate-600 dark:text-slate-400 mb-8">Your futuristic products are being prepared for launch 🚀 Track progress anytime from your orders page.</p>
        <div className="flex gap-3 justify-center">
          <Button onClick={() => navigate('/orders')}>View Orders</Button>
          <Button variant="outline" onClick={() => navigate('/')}>Continue Shopping</Button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: 'Cart', to: '/cart' }, { label: 'Checkout' }]} />
      <h1 className="font-display text-2xl font-bold mb-8">Checkout</h1>

      <form onSubmit={handlePlaceOrder} className="grid md:grid-cols-2 gap-6">
        <div className="glass rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2 mb-2"><FiMapPin className="text-neon-cyan" /> Shipping Address</h3>
          <input required placeholder="Full Name" className="input-futuristic" />
          <input required placeholder="Address Line" className="input-futuristic" />
          <div className="grid grid-cols-2 gap-3">
            <input required placeholder="City" className="input-futuristic" />
            <input required placeholder="ZIP Code" className="input-futuristic" />
          </div>
        </div>

        <div className="glass rounded-2xl p-6 space-y-4">
          <h3 className="font-semibold flex items-center gap-2 mb-2"><FiCreditCard className="text-neon-purple" /> Payment Details</h3>
          <input required placeholder="Card Number" className="input-futuristic" />
          <div className="grid grid-cols-2 gap-3">
            <input required placeholder="MM/YY" className="input-futuristic" />
            <input required placeholder="CVC" className="input-futuristic" />
          </div>
          <div className="flex justify-between items-center pt-2 border-t border-slate-900/10 dark:border-white/10">
            <span className="text-slate-600 dark:text-slate-400 text-sm">Order Total</span>
            <span className="font-display font-bold text-xl gradient-text">${total.toFixed(2)}</span>
          </div>
          <Button type="submit" className="w-full">Place Order</Button>
        </div>
      </form>
    </div>
  )
}
