import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMail, FiLock, FiEye, FiEyeOff, FiArrowRight } from 'react-icons/fi'
import { FaGoogle, FaApple, FaFacebook } from 'react-icons/fa'
import Button from '../components/Button'
import { useToast } from '../context/ToastContext'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [remember, setRemember] = useState(true)
  const [errors, setErrors] = useState({})
  const { showToast } = useToast()
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Enter a valid email'
    if (password.length < 6) newErrors.password = 'Minimum 6 characters'
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      showToast('Welcome back to NovaCart!', 'success')
      navigate('/profile')
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16 relative overflow-hidden">
      <div className="absolute -top-20 -left-20 w-96 h-96 bg-neon-purple/20 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-cyan/15 blur-[100px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md gradient-border glass-strong rounded-3xl p-8"
      >
        <h1 className="font-display text-2xl font-bold mb-1">Welcome back</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-8">Sign in to continue to NovaCart</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email address"
                className={`input-futuristic pl-11 ${errors.email ? 'ring-2 ring-rose-500/60' : ''}`}
              />
            </div>
            {errors.email && <p className="text-xs text-rose-400 mt-1.5">{errors.email}</p>}
          </div>

          <div>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Password"
                className={`input-futuristic pl-11 pr-11 ${errors.password ? 'ring-2 ring-rose-500/60' : ''}`}
              />
              <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200">
                {showPassword ? <FiEyeOff /> : <FiEye />}
              </button>
            </div>
            {errors.password && <p className="text-xs text-rose-400 mt-1.5">{errors.password}</p>}
          </div>

          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center gap-2 text-slate-600 dark:text-slate-400 cursor-pointer">
              <input type="checkbox" checked={remember} onChange={(e) => setRemember(e.target.checked)} className="accent-neon-purple" />
              Remember me
            </label>
            <a href="#" className="text-neon-cyan hover:underline">Forgot password?</a>
          </div>

          <Button type="submit" className="w-full">Sign In <FiArrowRight /></Button>
        </form>

        <div className="flex items-center gap-3 my-6">
          <div className="h-px flex-1 bg-slate-900/[0.06] dark:bg-white/10" />
          <span className="text-xs text-slate-500">or continue with</span>
          <div className="h-px flex-1 bg-slate-900/[0.06] dark:bg-white/10" />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[FaGoogle, FaApple, FaFacebook].map((Icon, i) => (
            <motion.button
              key={i}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="glass rounded-xl py-3 flex items-center justify-center hover:bg-slate-900/[0.06] dark:hover:bg-white/10"
            >
              <Icon />
            </motion.button>
          ))}
        </div>

        <p className="text-center text-sm text-slate-600 dark:text-slate-400 mt-8">
          New to NovaCart? <Link to="/register" className="text-neon-cyan hover:underline">Create an account</Link>
        </p>
      </motion.div>
    </div>
  )
}
