import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiMenu, FiX, FiHeart, FiShoppingCart, FiUser, FiMapPin,
  FiChevronDown, FiGlobe, FiSun, FiMoon, FiPackage, FiGrid,
} from 'react-icons/fi'
import SearchBar from './SearchBar'
import { categories } from '../data/products'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useScrollPosition } from '../hooks/useScrollPosition'
import { useDarkMode } from '../hooks/useDarkMode'

const LANGUAGES = ['EN', 'ES', 'FR', 'DE', 'JA']

export default function Navbar() {
  const scrolled = useScrollPosition(30)
  const [dark, setDark] = useDarkMode()
  const { count } = useCart()
  const { items: wishItems } = useWishlist()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const [lang, setLang] = useState('EN')

  return (
    <header className="sticky top-0 z-50">
      {/* Top strip */}
      <div className="hidden md:block bg-white/80 dark:bg-base-950/80 backdrop-blur-md border-b border-slate-900/10 dark:border-white/5 text-xs text-slate-600 dark:text-slate-400">
        <div className="max-w-7xl mx-auto px-6 py-1.5 flex items-center justify-between">
          <span className="flex items-center gap-1.5">
            <FiMapPin className="text-neon-cyan" /> Deliver to Pune, IN
          </span>
          <span className="gradient-text font-semibold">Free shipping on orders over $75</span>
        </div>
      </div>

      <motion.div
        animate={{ paddingTop: scrolled ? 8 : 16, paddingBottom: scrolled ? 8 : 16 }}
        transition={{ duration: 0.25 }}
        className="glass-strong border-b border-slate-900/10 dark:border-white/5"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-4">
          {/* Mobile hamburger */}
          <button className="lg:hidden p-2 rounded-lg hover:bg-slate-900/[0.06] dark:hover:bg-white/10" onClick={() => setMobileOpen(true)}>
            <FiMenu size={22} />
          </button>

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 shrink-0 group">
            <motion.div
              whileHover={{ rotate: 8, scale: 1.05 }}
              className="w-9 h-9 rounded-xl bg-gradient-to-br from-neon-purple via-neon-blue to-neon-cyan flex items-center justify-center shadow-neon-purple"
            >
              <span className="font-display font-bold text-white text-lg">N</span>
            </motion.div>
            <span className="font-display font-bold text-lg hidden sm:block gradient-text">NovaCart</span>
          </Link>

          {/* Category dropdown - desktop */}
          <div className="hidden lg:block relative">
            <button
              onClick={() => setCatOpen((v) => !v)}
              onBlur={() => setTimeout(() => setCatOpen(false), 150)}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10 transition-colors"
            >
              <FiGrid /> Categories <FiChevronDown className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
              {catOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="absolute top-full mt-2 w-56 glass-strong rounded-2xl p-2 z-50"
                >
                  {categories.map((c) => (
                    <Link
                      key={c.id}
                      to={`/search?category=${c.id}`}
                      className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10 transition-colors"
                    >
                      {c.name}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search */}
          <div className="flex-1 flex justify-center">
            <SearchBar compact={scrolled} />
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            {/* Language selector */}
            <div className="hidden md:block relative">
              <button
                onClick={() => setLangOpen((v) => !v)}
                onBlur={() => setTimeout(() => setLangOpen(false), 150)}
                className="flex items-center gap-1 px-2.5 py-2 rounded-xl hover:bg-slate-900/[0.06] dark:hover:bg-white/10 text-sm"
              >
                <FiGlobe /> {lang}
              </button>
              <AnimatePresence>
                {langOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 top-full mt-2 w-24 glass-strong rounded-xl p-1 z-50"
                  >
                    {LANGUAGES.map((l) => (
                      <button
                        key={l}
                        onClick={() => setLang(l)}
                        className="block w-full text-left px-3 py-1.5 rounded-lg text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10"
                      >
                        {l}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Dark mode toggle */}
            <button
              onClick={() => setDark((v) => !v)}
              className="p-2 rounded-xl hover:bg-slate-900/[0.06] dark:hover:bg-white/10 transition-colors"
              title="Toggle theme"
            >
              {dark ? <FiSun className="text-amber-300" /> : <FiMoon />}
            </button>

            {/* Account dropdown */}
            <div className="hidden sm:block relative">
              <button
                onClick={() => setAccountOpen((v) => !v)}
                onBlur={() => setTimeout(() => setAccountOpen(false), 150)}
                className="flex items-center gap-1 p-2 rounded-xl hover:bg-slate-900/[0.06] dark:hover:bg-white/10"
              >
                <FiUser />
              </button>
              <AnimatePresence>
                {accountOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="absolute right-0 top-full mt-2 w-48 glass-strong rounded-2xl p-2 z-50"
                  >
                    <Link to="/login" className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10">Sign In</Link>
                    <Link to="/register" className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10">Create Account</Link>
                    <Link to="/profile" className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10">Profile</Link>
                    <Link to="/orders" className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10">
                      <FiPackage /> Orders
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Wishlist */}
            <Link to="/wishlist" className="relative p-2 rounded-xl hover:bg-slate-900/[0.06] dark:hover:bg-white/10">
              <FiHeart />
              {wishItems.length > 0 && (
                <span className="absolute -top-1 -right-1 w-[18px] h-[18px] text-[10px] flex items-center justify-center rounded-full bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold px-1">
                  {wishItems.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative p-2 rounded-xl hover:bg-slate-900/[0.06] dark:hover:bg-white/10">
              <FiShoppingCart />
              {count > 0 && (
                <motion.span
                  key={count}
                  initial={{ scale: 1.4 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-[18px] h-[18px] text-[10px] flex items-center justify-center rounded-full bg-gradient-to-r from-neon-purple to-neon-cyan text-white font-bold px-1"
                >
                  {count}
                </motion.span>
              )}
            </Link>
          </div>
        </div>
      </motion.div>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[95]"
              onClick={() => setMobileOpen(false)}
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 26, stiffness: 260 }}
              className="fixed top-0 left-0 h-full w-72 glass-strong z-[96] p-5 overflow-y-auto"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="font-display font-bold text-lg gradient-text">NovaCart</span>
                <button onClick={() => setMobileOpen(false)} className="p-2 rounded-lg hover:bg-slate-900/[0.06] dark:hover:bg-white/10">
                  <FiX />
                </button>
              </div>
              <p className="text-xs uppercase tracking-wider text-slate-500 mb-2">Categories</p>
              <div className="space-y-1 mb-6">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    to={`/search?category=${c.id}`}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
              <div className="space-y-1 border-t border-slate-900/10 dark:border-white/10 pt-4">
                <Link to="/login" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10">Sign In</Link>
                <Link to="/profile" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10">Profile</Link>
                <Link to="/orders" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10">Orders</Link>
                <Link to="/wishlist" onClick={() => setMobileOpen(false)} className="block px-3 py-2 rounded-xl text-sm hover:bg-slate-900/[0.06] dark:hover:bg-white/10">Wishlist</Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
