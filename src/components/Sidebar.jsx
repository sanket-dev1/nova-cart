import { AnimatePresence, motion } from 'framer-motion'
import { FiX } from 'react-icons/fi'

export default function Sidebar({ open, onClose, title, children, side = 'right' }) {
  const initialX = side === 'right' ? '100%' : '-100%'
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[95]"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: initialX }}
            animate={{ x: 0 }}
            exit={{ x: initialX }}
            transition={{ type: 'spring', damping: 26, stiffness: 260 }}
            className={`fixed top-0 ${side}-0 h-full w-full sm:w-[420px] glass-strong z-[96] flex flex-col`}
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-900/10 dark:border-white/10">
              <h3 className="font-display font-semibold text-lg">{title}</h3>
              <button onClick={onClose} className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-slate-900/[0.06] dark:hover:bg-white/10">
                <FiX />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-5">{children}</div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
