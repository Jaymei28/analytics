import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer
} from 'recharts'
import { DollarSign, TrendingUp, Package } from 'lucide-react'
import { stores, getTotalStoreUnits, getTotalStoreRevenue, getAvgConversionRate } from '../data/mockData'
import { formatCurrency, formatNumber, formatPercent, formatCompactCurrency } from '../utils/formatters'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import CustomTooltip from '../components/CustomTooltip'

export default function WebStorePage() {
  const [selectedStore, setSelectedStore] = useState<string>('all')

  const totalUnits = getTotalStoreUnits()
  const totalRevenue = getTotalStoreRevenue()
  const avgConversion = getAvgConversionRate()

  const activeStore = selectedStore === 'all' ? null : stores.find(s => s.id === selectedStore)
  const displayData = activeStore
    ? activeStore.monthlyData
    : stores[0].monthlyData.map((_, i) => ({
        date: stores[0].monthlyData[i].date,
        unitsSold: stores.reduce((sum, st) => sum + st.monthlyData[i].unitsSold, 0),
        revenue: Math.round(stores.reduce((sum, st) => sum + st.monthlyData[i].revenue, 0) * 100) / 100,
        conversionRate: Math.round(
          (stores.reduce((sum, st) => sum + st.monthlyData[i].conversionRate, 0) / stores.length) * 100
        ) / 100,
      }))

  const displayUnits = activeStore
    ? activeStore.monthlyData.reduce((s, m) => s + m.unitsSold, 0)
    : totalUnits
  const displayRevenue = activeStore
    ? activeStore.monthlyData.reduce((s, m) => s + m.revenue, 0)
    : totalRevenue
  const displayConversion = activeStore
    ? Math.round(
        (activeStore.monthlyData.reduce((s, m) => s + m.conversionRate, 0) /
          activeStore.monthlyData.length) *
          100
      ) / 100
    : avgConversion

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            <span className="gradient-text-emerald">Web Store</span> Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-500">Track sales, revenue, and conversion performance</p>
        </div>

        {/* Store Selector */}
        <select
          id="store-selector"
          value={selectedStore}
          onChange={(e) => setSelectedStore(e.target.value)}
          className="glass-card cursor-pointer rounded-xl border-white/[0.08] bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-300 outline-none transition-all focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/25"
        >
          <option value="all">All Stores</option>
          {stores.map((store) => (
            <option key={store.id} value={store.id}>
              {store.logo} {store.name}
            </option>
          ))}
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        <StatCard
          id="stat-store-units"
          title="Units Sold"
          value={formatNumber(displayUnits)}
          change={14.2}
          icon={<Package className="h-5 w-5 text-white" />}
          gradient="from-emerald-500 to-teal-600"
          glowClass="glow-emerald"
          delay={1}
        />
        <StatCard
          id="stat-store-revenue"
          title="Store Revenue"
          value={formatCompactCurrency(displayRevenue)}
          change={18.7}
          icon={<DollarSign className="h-5 w-5 text-white" />}
          gradient="from-indigo-500 to-purple-600"
          glowClass="glow-indigo"
          delay={2}
        />
        <StatCard
          id="stat-store-conversion"
          title="Avg. Conversion Rate"
          value={formatPercent(displayConversion)}
          change={2.1}
          icon={<TrendingUp className="h-5 w-5 text-white" />}
          gradient="from-cyan-500 to-blue-600"
          glowClass="glow-cyan"
          delay={3}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Revenue Chart */}
        <ChartCard
          id="chart-store-revenue"
          title="Revenue Over Time"
          subtitle="Monthly store revenue"
        >
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={displayData}>
              <defs>
                <linearGradient id="storeRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => formatCompactCurrency(v)} />
              <Tooltip
                content={<CustomTooltip formatter={(v, n) => n.includes('Revenue') ? formatCurrency(v) : v.toLocaleString()} />}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#34d399"
                strokeWidth={2.5}
                fill="url(#storeRevenueGrad)"
                dot={{ r: 3, fill: '#34d399', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#34d399', stroke: '#0a0f1a', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Units Sold Chart */}
        <ChartCard
          id="chart-store-units"
          title="Units Sold"
          subtitle="Monthly units sold"
        >
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={displayData}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
              <Tooltip
                content={<CustomTooltip />}
              />
              <Bar
                dataKey="unitsSold"
                name="Units"
                fill="#6366f1"
                radius={[6, 6, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Conversion Rate Chart */}
      <ChartCard
        id="chart-store-conversion"
        title="Conversion Rate Trend"
        subtitle="Monthly conversion rate (%)"
      >
        <ResponsiveContainer width="100%" height={280}>
          <AreaChart data={displayData}>
            <defs>
              <linearGradient id="convGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.25} />
                <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="date" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
            <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} domain={['auto', 'auto']} tickFormatter={(v) => v + '%'} />
            <Tooltip
              content={<CustomTooltip formatter={(v) => formatPercent(v)} />}
            />
            <Area
              type="monotone"
              dataKey="conversionRate"
              name="Conversion Rate"
              stroke="#22d3ee"
              strokeWidth={2.5}
              fill="url(#convGrad)"
              dot={{ r: 3, fill: '#22d3ee', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#22d3ee', stroke: '#0a0f1a', strokeWidth: 2 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Store Breakdown Table */}
      <ChartCard
        id="table-store-breakdown"
        title="Store Breakdown"
        subtitle="Performance by store"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="pb-3 text-left text-xs font-semibold tracking-wider text-slate-500 uppercase">Store</th>
                <th className="pb-3 text-left text-xs font-semibold tracking-wider text-slate-500 uppercase">Category</th>
                <th className="pb-3 text-right text-xs font-semibold tracking-wider text-slate-500 uppercase">Revenue</th>
                <th className="pb-3 text-right text-xs font-semibold tracking-wider text-slate-500 uppercase">Units</th>
                <th className="pb-3 text-right text-xs font-semibold tracking-wider text-slate-500 uppercase">Avg. Conv.</th>
              </tr>
            </thead>
            <tbody>
              {stores.map((store) => {
                const storeRevenue = store.monthlyData.reduce((s, m) => s + m.revenue, 0)
                const storeUnits = store.monthlyData.reduce((s, m) => s + m.unitsSold, 0)
                const storeConv = store.monthlyData.reduce((s, m) => s + m.conversionRate, 0) / store.monthlyData.length
                return (
                  <tr
                    key={store.id}
                    className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
                  >
                    <td className="py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{store.logo}</span>
                        <span className="text-sm font-medium text-slate-200">{store.name}</span>
                      </div>
                    </td>
                    <td className="py-4 text-sm text-slate-400">{store.category}</td>
                    <td className="py-4 text-right text-sm font-semibold text-emerald-400">{formatCurrency(storeRevenue)}</td>
                    <td className="py-4 text-right text-sm font-medium text-slate-300">{formatNumber(storeUnits)}</td>
                    <td className="py-4 text-right text-sm font-medium text-cyan-400">{formatPercent(storeConv)}</td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  )
}
