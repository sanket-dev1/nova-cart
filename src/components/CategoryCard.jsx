import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import * as FiIcons from 'react-icons/fi'

export default function CategoryCard({ category }) {
  const Icon = FiIcons[category.icon] || FiIcons.FiGrid

  return (
    <Link to={`/search?category=${category.id}`}>
      <motion.div
        whileHover={{ y: -8, scale: 1.03 }}
        transition={{ type: 'spring', stiffness: 300, damping: 18 }}
        className="group relative glass rounded-2xl p-5 flex flex-col items-center gap-3 text-center overflow-hidden cursor-pointer"
      >
        <div className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-15 transition-opacity duration-300`} />
        <motion.div
          whileHover={{ rotate: [0, -10, 10, 0] }}
          transition={{ duration: 0.5 }}
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${category.gradient} flex items-center justify-center text-white text-2xl shadow-glow-lift group-hover:shadow-neon-purple transition-shadow duration-300`}
        >
          <Icon />
        </motion.div>
        <span className="text-sm font-medium relative">{category.name}</span>
      </motion.div>
    </Link>
  )
}
