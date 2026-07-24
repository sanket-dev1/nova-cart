import * as SiIcons from 'react-icons/si'
import { motion } from 'framer-motion'
import { brands } from '../data/products'

export default function BrandStrip() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
      {brands.map((b, i) => {
        const Icon = SiIcons[b.icon]
        return (
          <motion.div
            key={b.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.05 }}
            whileHover={{ scale: 1.1, y: -4 }}
            className="flex items-center gap-2 text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors cursor-default"
          >
            {Icon && <Icon size={26} />}
            <span className="font-display font-semibold text-lg">{b.name}</span>
          </motion.div>
        )
      })}
    </div>
  )
}
