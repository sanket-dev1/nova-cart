export default function Loader({ label = 'Loading NovaCart…' }) {
  return (
    <div className="flex flex-col items-center justify-center py-24 gap-4">
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-slate-900/10 dark:border-white/10" />
        <div className="absolute inset-0 rounded-full border-4 border-t-neon-purple border-r-neon-blue border-b-neon-cyan border-l-transparent animate-spin" />
      </div>
      <p className="text-sm text-slate-600 dark:text-slate-400 animate-pulseGlow">{label}</p>
    </div>
  )
}
