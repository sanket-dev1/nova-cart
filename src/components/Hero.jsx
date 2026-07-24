import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight, FiPlay } from 'react-icons/fi'

export default function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 sm:pt-24 sm:pb-32">
      {/* Animated background shapes */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <motion.div
          animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -left-32 w-[28rem] h-[28rem] rounded-full bg-neon-purple/25 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, -50, 0], y: [0, 40, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 right-0 w-[26rem] h-[26rem] rounded-full bg-neon-cyan/20 blur-[100px]"
        />
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, 20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/3 w-[24rem] h-[24rem] rounded-full bg-neon-blue/20 blur-[100px]"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(15,23,42,0.08)_1px,transparent_1px)] dark:bg-[radial-gradient(circle,rgba(255,255,255,0.05)_1px,transparent_1px)] [background-size:32px_32px] opacity-30" />
      </div>

      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <span className="chip mb-6 inline-flex items-center gap-1.5">
            ✨ The 2026 Shopping Experience
          </span>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.05] mb-6">
            Shop the <span className="gradient-text">Future</span>,<br /> Delivered Today.
          </h1>
          <p className="text-slate-600 dark:text-slate-400 text-lg max-w-lg mb-8">
            Discover next-gen electronics, fashion, and lifestyle products curated by AI —
            wrapped in an interface that feels like it's from tomorrow.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link to="/search">
              <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} className="btn-primary">
                Explore Products <FiArrowRight />
              </motion.button>
            </Link>
            <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.96 }} className="btn-ghost">
              <FiPlay /> Watch Story
            </motion.button>
          </div>

          <div className="flex gap-8 mt-12">
            {[['2M+', 'Happy Customers'], ['15K+', 'Products'], ['4.9', 'Avg Rating']].map(([n, l]) => (
              <div key={l}>
                <p className="font-display text-2xl font-bold gradient-text">{n}</p>
                <p className="text-xs text-slate-500">{l}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative"
        >
          <div className="relative gradient-border glass-strong rounded-4xl p-8 animate-float">
            <img
              src="https://picsum.photos/seed/heroproduct/700/700"
              alt="Featured product"
              className="rounded-3xl w-full object-cover shadow-neon-purple"
            />
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-6 -left-6 glass-strong rounded-2xl px-4 py-3 shadow-neon-cyan"
            >
              <p className="text-xs text-slate-600 dark:text-slate-400">Live Deal</p>
              <p className="font-bold text-neon-cyan">-30% OFF</p>
            </motion.div>
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute -bottom-6 -right-4 glass-strong rounded-2xl px-4 py-3 shadow-neon-purple"
            >
              <p className="text-xs text-slate-600 dark:text-slate-400">Rating</p>
              <p className="font-bold text-amber-400">★ 4.9/5</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
