import { motion } from 'framer-motion'
import { FiCheck, FiPackage, FiTruck, FiHome, FiDownload } from 'react-icons/fi'
import Breadcrumb from '../components/Breadcrumb'
import Button from '../components/Button'
import { products } from '../data/products'

const STAGES = [
  { key: 'placed', label: 'Order Placed', icon: FiCheck },
  { key: 'packed', label: 'Packed', icon: FiPackage },
  { key: 'transit', label: 'In Transit', icon: FiTruck },
  { key: 'delivered', label: 'Delivered', icon: FiHome },
]

const ORDERS = [
  { id: 'NC-88213', date: 'Jul 12, 2026', total: 219.98, stage: 3, items: [products[0], products[1]] },
  { id: 'NC-88109', date: 'Jul 2, 2026', total: 89.0, stage: 2, items: [products[5]] },
  { id: 'NC-87990', date: 'Jun 20, 2026', total: 149.99, stage: 3, items: [products[9]] },
]

function Timeline({ stage }) {
  return (
    <div className="flex items-center justify-between relative mt-6 mb-2">
      <div className="absolute left-0 right-0 top-4 h-0.5 bg-slate-900/[0.06] dark:bg-white/10" />
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${(stage / (STAGES.length - 1)) * 100}%` }}
        transition={{ duration: 0.8 }}
        className="absolute left-0 top-4 h-0.5 bg-gradient-to-r from-neon-purple to-neon-cyan"
      />
      {STAGES.map((s, i) => (
        <div key={s.key} className="relative z-10 flex flex-col items-center gap-2 flex-1">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-xs border-2 ${
              i <= stage
                ? 'bg-gradient-to-br from-neon-purple to-neon-cyan border-transparent text-white'
                : 'bg-slate-100 dark:bg-base-900 border-slate-900/10 dark:border-white/15 text-slate-500'
            }`}
          >
            <s.icon size={13} />
          </div>
          <span className={`text-[11px] text-center ${i <= stage ? 'text-slate-800 dark:text-slate-200' : 'text-slate-500'}`}>{s.label}</span>
        </div>
      ))}
    </div>
  )
}

export default function Orders() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-8">
      <Breadcrumb items={[{ label: 'Orders' }]} />
      <h1 className="font-display text-2xl font-bold mb-8">My Orders</h1>

      <div className="space-y-6">
        {ORDERS.map((o) => (
          <div key={o.id} className="glass rounded-3xl p-6">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
              <div>
                <p className="font-semibold">{o.id}</p>
                <p className="text-xs text-slate-500">Placed on {o.date}</p>
              </div>
              <div className="flex items-center gap-3">
                <p className="font-display font-bold gradient-text">${o.total.toFixed(2)}</p>
                <Button variant="outline" icon={FiDownload} className="!text-xs !py-2">Invoice</Button>
              </div>
            </div>

            <div className="flex gap-3 my-4">
              {o.items.map((it) => (
                <img key={it.id} src={it.image} alt={it.name} className="w-14 h-14 rounded-xl object-cover" />
              ))}
            </div>

            <Timeline stage={o.stage} />
          </div>
        ))}
      </div>
    </div>
  )
}
