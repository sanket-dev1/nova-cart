import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import {
  FiUser, FiPackage, FiHeart, FiMapPin, FiSettings, FiEdit2, FiPlus,
} from 'react-icons/fi'
import Button from '../components/Button'
import { useWishlist } from '../context/WishlistContext'

const TABS = [
  { id: 'orders', label: 'Recent Orders', icon: FiPackage },
  { id: 'wishlist', label: 'Wishlist', icon: FiHeart },
  { id: 'addresses', label: 'Saved Addresses', icon: FiMapPin },
  { id: 'settings', label: 'Settings', icon: FiSettings },
]

const ORDERS = [
  { id: 'NC-88213', date: 'Jul 12, 2026', total: 219.98, status: 'Delivered' },
  { id: 'NC-88109', date: 'Jul 2, 2026', total: 89.0, status: 'In Transit' },
  { id: 'NC-87990', date: 'Jun 20, 2026', total: 149.99, status: 'Delivered' },
]

const ADDRESSES = [
  { label: 'Home', line: '221B Baner Road, Pune, MH 411045, India' },
  { label: 'Work', line: 'Cyber Tower, Hinjawadi, Pune, MH 411057, India' },
]

export default function Profile() {
  const [tab, setTab] = useState('orders')
  const { items: wishItems } = useWishlist()

  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <div className="glass-strong rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row items-center gap-6 mb-10">
        <div className="relative">
          <img
            src="https://i.pravatar.cc/150?img=68"
            alt="avatar"
            className="w-24 h-24 rounded-full object-cover ring-4 ring-neon-purple/50"
          />
          <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue flex items-center justify-center">
            <FiEdit2 size={13} className="text-white" />
          </button>
        </div>
        <div className="text-center sm:text-left">
          <h1 className="font-display text-2xl font-bold">Arjun Mehta</h1>
          <p className="text-slate-600 dark:text-slate-400 text-sm">arjun.mehta@novacart.io · Member since 2024</p>
        </div>
        <div className="sm:ml-auto flex gap-8">
          <div className="text-center"><p className="font-display font-bold text-xl gradient-text">18</p><p className="text-xs text-slate-500">Orders</p></div>
          <div className="text-center"><p className="font-display font-bold text-xl gradient-text">{wishItems.length}</p><p className="text-xs text-slate-500">Wishlist</p></div>
          <div className="text-center"><p className="font-display font-bold text-xl gradient-text">Gold</p><p className="text-xs text-slate-500">Tier</p></div>
        </div>
      </div>

      <div className="grid lg:grid-cols-[220px_1fr] gap-8">
        <div className="flex lg:flex-col gap-2 overflow-x-auto">
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex items-center gap-2.5 px-4 py-3 rounded-xl text-sm font-medium whitespace-nowrap transition-colors ${
                tab === t.id ? 'bg-gradient-to-r from-neon-purple/20 to-neon-blue/20 text-slate-900 dark:text-white border border-neon-purple/30' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-900/[0.04] dark:hover:bg-white/5'
              }`}
            >
              <t.icon /> {t.label}
            </button>
          ))}
        </div>

        <motion.div key={tab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
          {tab === 'orders' && (
            <div className="space-y-3">
              {ORDERS.map((o) => (
                <div key={o.id} className="glass rounded-2xl p-4 flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="font-semibold text-sm">{o.id}</p>
                    <p className="text-xs text-slate-500">{o.date}</p>
                  </div>
                  <span className={`chip ${o.status === 'Delivered' ? 'text-emerald-300' : 'text-amber-300'}`}>{o.status}</span>
                  <p className="font-display font-bold">${o.total.toFixed(2)}</p>
                  <Link to="/orders"><Button variant="outline" className="!text-xs !py-2">Track / View</Button></Link>
                </div>
              ))}
            </div>
          )}

          {tab === 'wishlist' && (
            wishItems.length === 0 ? (
              <p className="text-slate-600 dark:text-slate-400 text-sm">No items saved yet. <Link to="/wishlist" className="text-neon-cyan">Go to wishlist</Link></p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-4">
                {wishItems.map((w) => (
                  <div key={w.id} className="glass rounded-2xl p-3 flex items-center gap-3">
                    <img src={w.image} className="w-14 h-14 rounded-lg object-cover" alt={w.name} />
                    <div className="min-w-0">
                      <p className="text-sm truncate">{w.name}</p>
                      <p className="text-xs text-cyan-400">${w.price}</p>
                    </div>
                  </div>
                ))}
              </div>
            )
          )}

          {tab === 'addresses' && (
            <div className="space-y-3">
              {ADDRESSES.map((a) => (
                <div key={a.label} className="glass rounded-2xl p-4 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-sm mb-1">{a.label}</p>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{a.line}</p>
                  </div>
                  <button className="p-2 rounded-lg hover:bg-slate-900/[0.06] dark:hover:bg-white/10 text-slate-600 dark:text-slate-400"><FiEdit2 /></button>
                </div>
              ))}
              <button className="glass rounded-2xl p-4 w-full flex items-center justify-center gap-2 text-sm text-neon-cyan hover:bg-slate-900/[0.04] dark:hover:bg-white/5">
                <FiPlus /> Add New Address
              </button>
            </div>
          )}

          {tab === 'settings' && (
            <div className="glass rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between">
                <div><p className="font-medium text-sm">Email Notifications</p><p className="text-xs text-slate-500">Deals, order updates, and news</p></div>
                <input type="checkbox" defaultChecked className="accent-neon-purple w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="font-medium text-sm">Two-Factor Authentication</p><p className="text-xs text-slate-500">Extra layer of account security</p></div>
                <input type="checkbox" className="accent-neon-purple w-5 h-5" />
              </div>
              <div className="flex items-center justify-between">
                <div><p className="font-medium text-sm">Personalized AI Recommendations</p><p className="text-xs text-slate-500">Let NovaCart AI curate products for you</p></div>
                <input type="checkbox" defaultChecked className="accent-neon-purple w-5 h-5" />
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
