import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiUser, FiMail, FiLock, FiArrowRight, FiCheck, FiX } from 'react-icons/fi'
import Button from '../components/Button'
import { useToast } from '../context/ToastContext'

function Rule({ ok, label }) {
  return (
    <span className={`flex items-center gap-1 text-xs ${ok ? 'text-emerald-400' : 'text-slate-500'}`}>
      {ok ? <FiCheck /> : <FiX />} {label}
    </span>
  )
}

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [errors, setErrors] = useState({})
  const { showToast } = useToast()
  const navigate = useNavigate()

  const rules = {
    length: form.password.length >= 8,
    upper: /[A-Z]/.test(form.password),
    number: /\d/.test(form.password),
  }

  const update = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    const newErrors = {}
    if (form.name.trim().length < 2) newErrors.name = 'Name is required'
    if (!/\S+@\S+\.\S+/.test(form.email)) newErrors.email = 'Enter a valid email'
    if (!(rules.length && rules.upper && rules.number)) newErrors.password = 'Password does not meet requirements'
    setErrors(newErrors)
    if (Object.keys(newErrors).length === 0) {
      showToast('Account created — welcome to NovaCart!', 'success')
      navigate('/profile')
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-6 py-16 relative overflow-hidden">
      <div className="absolute -top-20 -right-20 w-96 h-96 bg-neon-blue/20 blur-[100px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-neon-purple/15 blur-[100px] rounded-full -z-10" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-md gradient-border glass-strong rounded-3xl p-8"
      >
        <h1 className="font-display text-2xl font-bold mb-1">Create your account</h1>
        <p className="text-slate-600 dark:text-slate-400 text-sm mb-8">Join millions shopping the future</p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input value={form.name} onChange={update('name')} placeholder="Full name" className={`input-futuristic pl-11 ${errors.name ? 'ring-2 ring-rose-500/60' : ''}`} />
            </div>
            {errors.name && <p className="text-xs text-rose-400 mt-1.5">{errors.name}</p>}
          </div>

          <div>
            <div className="relative">
              <FiMail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="email" value={form.email} onChange={update('email')} placeholder="Email address" className={`input-futuristic pl-11 ${errors.email ? 'ring-2 ring-rose-500/60' : ''}`} />
            </div>
            {errors.email && <p className="text-xs text-rose-400 mt-1.5">{errors.email}</p>}
          </div>

          <div>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" />
              <input type="password" value={form.password} onChange={update('password')} placeholder="Password" className="input-futuristic pl-11" />
            </div>
            <div className="flex gap-3 mt-2 flex-wrap">
              <Rule ok={rules.length} label="8+ characters" />
              <Rule ok={rules.upper} label="Uppercase letter" />
              <Rule ok={rules.number} label="A number" />
            </div>
            {errors.password && <p className="text-xs text-rose-400 mt-1.5">{errors.password}</p>}
          </div>

          <Button type="submit" className="w-full">Create Account <FiArrowRight /></Button>
        </form>

        <p className="text-center text-sm text-slate-600 dark:text-slate-400 mt-8">
          Already have an account? <Link to="/login" className="text-neon-cyan hover:underline">Sign in</Link>
        </p>
      </motion.div>
    </div>
  )
}
