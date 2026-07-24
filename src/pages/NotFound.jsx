import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Button from '../components/Button'

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-6">
      <motion.h1
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 2.5, repeat: Infinity }}
        className="font-display text-8xl font-bold gradient-text mb-4"
      >
        404
      </motion.h1>
      <p className="text-slate-600 dark:text-slate-400 mb-8">This page drifted outside our known universe.</p>
      <Link to="/"><Button>Back to Home</Button></Link>
    </div>
  )
}
