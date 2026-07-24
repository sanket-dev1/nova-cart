import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiMail, FiCheck } from 'react-icons/fi'
import { useToast } from '../context/ToastContext'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const { showToast } = useToast()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!email) return
    setSubscribed(true)
    showToast('Subscribed! Welcome to the future 🚀', 'success')
  }

  return (
    <section className="max-w-5xl mx-auto px-6">
      <div className="relative gradient-border glass-strong rounded-4xl p-8 sm:p-12 text-center overflow-hidden">
        <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-72 h-72 bg-neon-purple/20 blur-[100px] rounded-full" />
        <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2 relative">
          Join the <span className="gradient-text">NovaCart</span> Signal
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-8 relative">Get early access to drops, AI-curated deals, and exclusive futuristic gear.</p>

        <form onSubmit={handleSubmit} className="relative flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <div className="relative flex-1">
            <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="input-futuristic pl-11"
            />
          </div>
          <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} type="submit" className="btn-primary shrink-0">
            {subscribed ? <><FiCheck /> Subscribed</> : 'Subscribe'}
          </motion.button>
        </form>
      </div>
    </section>
  )
}
