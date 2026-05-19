import { type ReactNode } from 'react'
import { TrendingUp, TrendingDown } from 'lucide-react'

interface StatCardProps {
  id: string
  title: string
  value: string
  change?: number
  icon: ReactNode
  gradient: string
  glowClass?: string
  delay?: number
}

export default function StatCard({ id, title, value, change, icon, gradient, glowClass = '', delay = 0 }: StatCardProps) {
  const isPositive = change && change > 0
  const staggerClass = delay > 0 ? `stagger-${Math.min(delay, 6)}` : ''

  return (
    <div
      id={id}
      className={`glass-card-hover relative overflow-hidden p-6 opacity-0 animate-fade-in-up ${staggerClass} ${glowClass}`}
    >
      {/* Background gradient orb */}
      <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full opacity-10 blur-2xl ${gradient}`} />

      <div className="relative">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <div className={`flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${gradient} shadow-lg`}>
            {icon}
          </div>
        </div>

        <p className="mt-3 text-3xl font-bold tracking-tight text-white">{value}</p>

        {change !== undefined && (
          <div className="mt-3 flex items-center gap-1.5">
            {isPositive ? (
              <TrendingUp className="h-4 w-4 text-emerald-400" />
            ) : (
              <TrendingDown className="h-4 w-4 text-rose-400" />
            )}
            <span className={`text-sm font-semibold ${isPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
              {isPositive ? '+' : ''}{change}%
            </span>
            <span className="text-xs text-slate-500">vs last month</span>
          </div>
        )}
      </div>
    </div>
  )
}
