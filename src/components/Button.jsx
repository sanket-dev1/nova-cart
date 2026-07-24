import { motion } from 'framer-motion'

export default function Button({
  children,
  variant = 'primary',
  className = '',
  icon: Icon,
  ...props
}) {
  const base = 'relative inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-semibold text-sm overflow-hidden transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed'
  const variants = {
    primary: 'text-white bg-gradient-to-r from-neon-purple via-violet-600 to-neon-blue shadow-neon-purple hover:shadow-neon-blue',
    ghost: 'glass text-slate-900 dark:text-slate-100 hover:bg-slate-900/[0.06] dark:hover:bg-white/10',
    outline: 'border border-slate-900/10 dark:border-white/15 text-slate-800 dark:text-slate-200 hover:border-neon-cyan hover:text-neon-cyan',
    danger: 'bg-gradient-to-r from-rose-600 to-pink-600 text-white shadow-[0_0_20px_rgba(244,63,94,0.4)]',
    cyan: 'text-base-950 font-bold bg-gradient-to-r from-cyan-400 to-blue-500 shadow-neon-cyan',
  }

  return (
    <motion.button
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.96 }}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    >
      {Icon && <Icon className="text-base" />}
      {children}
    </motion.button>
  )
}
