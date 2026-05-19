import { type ReactNode } from 'react'

interface ChartCardProps {
  id: string
  title: string
  subtitle?: string
  children: ReactNode
  action?: ReactNode
  className?: string
}

export default function ChartCard({ id, title, subtitle, children, action, className = '' }: ChartCardProps) {
  return (
    <div
      id={id}
      className={`glass-card p-6 opacity-0 animate-fade-in-up stagger-3 ${className}`}
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-base font-semibold text-white">{title}</h3>
          {subtitle && <p className="mt-0.5 text-sm text-slate-500">{subtitle}</p>}
        </div>
        {action && <div>{action}</div>}
      </div>
      {children}
    </div>
  )
}
