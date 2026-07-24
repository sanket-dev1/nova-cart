import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'

export default function ReviewCard({ review, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      whileHover={{ y: -6 }}
      className="glass rounded-2xl p-5 flex flex-col gap-3 h-full"
    >
      <div className="flex items-center gap-3">
        <img src={review.avatar} alt={review.name} className="w-11 h-11 rounded-full object-cover ring-2 ring-neon-purple/40" />
        <div>
          <p className="font-medium text-sm">{review.name}</p>
          <div className="flex text-amber-400 text-xs">
            {Array.from({ length: 5 }).map((_, i) => (
              <FiStar key={i} className={i < review.rating ? 'fill-amber-400' : 'text-slate-600'} />
            ))}
          </div>
        </div>
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">"{review.text}"</p>
      <p className="text-xs text-neon-cyan mt-auto">on {review.product}</p>
    </motion.div>
  )
}
