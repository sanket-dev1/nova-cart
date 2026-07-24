import { Link } from 'react-router-dom'
import {
  FiInstagram, FiTwitter, FiYoutube, FiGithub, FiArrowUp,
  FiCreditCard, FiShield, FiTruck,
} from 'react-icons/fi'

const COLUMNS = [
  {
    title: 'Get to Know Us',
    links: ['About NovaCart', 'Careers', 'Press Releases', 'NovaCart Science', 'Sustainability'],
  },
  {
    title: 'Connect with Us',
    links: ['Facebook', 'Twitter / X', 'Instagram', 'Discord Community'],
  },
  {
    title: 'Make Money with Us',
    links: ['Sell on NovaCart', 'Become an Affiliate', 'Advertise Your Products', 'Self-Publish'],
  },
  {
    title: 'Let Us Help You',
    links: ['Your Account', 'Returns Centre', 'Shipping Rates & Policies', 'Help & Support', 'Track Orders'],
  },
]

export default function Footer() {
  return (
    <footer className="relative mt-24 border-t border-slate-900/10 dark:border-white/5">
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="absolute -top-5 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-gradient-to-r from-neon-purple to-neon-blue flex items-center justify-center shadow-neon-purple hover:-translate-y-1 transition-transform"
      >
        <FiArrowUp className="text-white" />
      </button>

      <div className="bg-slate-50/60 dark:bg-base-900/60">
        <div className="max-w-7xl mx-auto px-6 py-14 grid grid-cols-2 md:grid-cols-4 gap-8">
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="font-display font-semibold text-sm mb-4 text-slate-800 dark:text-slate-200">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l}>
                    <a href="#" className="text-sm text-slate-500 hover:text-neon-cyan transition-colors">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 py-6 border-y border-slate-900/10 dark:border-white/5 flex flex-wrap items-center justify-center gap-8">
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400"><FiTruck className="text-neon-cyan" /> Free & Fast Delivery</div>
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400"><FiShield className="text-neon-purple" /> Secure Payments</div>
          <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-400"><FiCreditCard className="text-neon-blue" /> Flexible Financing</div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple via-neon-blue to-neon-cyan flex items-center justify-center">
              <span className="font-display font-bold text-white text-sm">N</span>
            </div>
            <span className="font-display font-bold gradient-text">NovaCart</span>
          </Link>

          <div className="flex items-center gap-4 text-slate-600 dark:text-slate-400">
            <a href="#" className="hover:text-neon-cyan transition-colors"><FiInstagram /></a>
            <a href="#" className="hover:text-neon-cyan transition-colors"><FiTwitter /></a>
            <a href="#" className="hover:text-neon-cyan transition-colors"><FiYoutube /></a>
            <a href="#" className="hover:text-neon-cyan transition-colors"><FiGithub /></a>
          </div>

          <p className="text-xs text-slate-600">© 2026 NovaCart Inc. Built for the future.</p>
        </div>
      </div>
    </footer>
  )
}
