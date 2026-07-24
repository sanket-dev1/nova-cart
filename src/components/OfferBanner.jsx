import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { FiZap } from 'react-icons/fi'

function getTimeLeft(target) {
  const diff = Math.max(0, target - Date.now())
  return {
    h: Math.floor(diff / 3600000),
    m: Math.floor((diff % 3600000) / 60000),
    s: Math.floor((diff % 60000) / 1000),
  }
}

function TimeUnit({ label, value }) {
  return (
    <div className="flex flex-col items-center glass-strong rounded-xl px-3 py-2 min-w-[56px]">
      <span className="font-display font-bold text-lg tabular-nums">{String(value).padStart(2, '0')}</span>
      <span className="text-[10px] uppercase tracking-wider text-slate-600 dark:text-slate-400">{label}</span>
    </div>
  )
}

export default function OfferBanner() {
  const [target] = useState(() => Date.now() + 1000 * 60 * 60 * 7 + 1000 * 60 * 24)
  const [time, setTime] = useState(getTimeLeft(target))

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft(target)), 1000)
    return () => clearInterval(id)
  }, [target])

  return (
    <div className="relative overflow-hidden rounded-3xl gradient-border glass-strong p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6">
      <div className="absolute -top-10 -right-10 w-56 h-56 bg-neon-purple/20 blur-[80px] rounded-full" />
      <div className="relative flex items-center gap-4">
        <motion.div
          animate={{ rotate: [0, 15, -15, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 to-rose-500 flex items-center justify-center text-2xl text-white shadow-neon-purple"
        >
          <FiZap />
        </motion.div>
        <div>
          <p className="chip inline-block mb-1 bg-rose-500/20 text-rose-300">Limited-Time Offer</p>
          <h3 className="font-display text-xl sm:text-2xl font-bold">Today's Deals — Up to 40% Off</h3>
        </div>
      </div>

      <div className="relative flex items-center gap-3">
        <TimeUnit label="Hrs" value={time.h} />
        <span className="font-bold text-slate-500">:</span>
        <TimeUnit label="Min" value={time.m} />
        <span className="font-bold text-slate-500">:</span>
        <TimeUnit label="Sec" value={time.s} />
      </div>
    </div>
  )
}
