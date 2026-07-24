import { motion } from 'framer-motion'
import ProductCard from './ProductCard'

export default function ProductGrid({ products, columns = 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4' }) {
  return (
    <div className={`grid ${columns} gap-4 sm:gap-5`}>
      {products.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.4, delay: (i % 8) * 0.05 }}
        >
          <ProductCard product={p} />
        </motion.div>
      ))}
    </div>
  )
}
