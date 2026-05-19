import {
  AreaChart, Area, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend, PieChart, Pie, Cell,
  ComposedChart, Line
} from 'recharts'
import { Activity, DollarSign, Eye, ShoppingBag, TrendingUp } from 'lucide-react'
import {
  channels, stores,
  getTotalYouTubeViews, getTotalYouTubeRevenue,
  getTotalStoreUnits, getTotalStoreRevenue, getAvgConversionRate,
  getCombinedRevenueByMonth, getCombinedViewsAndUnits
} from '../data/mockData'
import { formatCurrency, formatNumber, formatPercent, formatCompactCurrency } from '../utils/formatters'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import CustomTooltip from '../components/CustomTooltip'

const COLORS = ['#6366f1', '#8b5cf6', '#22d3ee', '#34d399', '#fbbf24', '#fb7185']

export default function CombinedPage() {
  const ytViews = getTotalYouTubeViews()
  const ytRevenue = getTotalYouTubeRevenue()
  const storeUnits = getTotalStoreUnits()
  const storeRevenue = getTotalStoreRevenue()
  const avgConv = getAvgConversionRate()
  const totalRevenue = ytRevenue + storeRevenue
  const combinedRevenue = getCombinedRevenueByMonth()
  const combinedActivity = getCombinedViewsAndUnits()

  // Pie chart data for revenue split
  const revenuePie = [
    { name: 'YouTube', value: Math.round(ytRevenue) },
    { name: 'Web Store', value: Math.round(storeRevenue) },
  ]

  // Channel + store performance for breakdown
  const channelPerformance = channels.map((ch) => ({
    name: ch.name,
    avatar: ch.avatar,
    type: 'YouTube',
    revenue: ch.monthlyData.reduce((s, m) => s + m.revenue, 0),
  }))
  const storePerformance = stores.map((st) => ({
    name: st.name,
    avatar: st.logo,
    type: 'Web Store',
    revenue: st.monthlyData.reduce((s, m) => s + m.revenue, 0),
  }))
  const allPerformance = [...channelPerformance, ...storePerformance].sort(
    (a, b) => b.revenue - a.revenue
  )

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-white">
          <span className="gradient-text">Overview</span> Dashboard
        </h1>
        <p className="mt-1 text-sm text-slate-500">Combined analytics across all channels and stores</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-5">
        <StatCard
          id="stat-total-revenue"
          title="Total Revenue"
          value={formatCompactCurrency(totalRevenue)}
          change={22.4}
          icon={<DollarSign className="h-5 w-5 text-white" />}
          gradient="from-indigo-500 to-purple-600"
          glowClass="glow-indigo"
          delay={1}
        />
        <StatCard
          id="stat-total-views"
          title="Total Views"
          value={formatNumber(ytViews)}
          change={16.8}
          icon={<Eye className="h-5 w-5 text-white" />}
          gradient="from-cyan-500 to-blue-600"
          glowClass="glow-cyan"
          delay={2}
        />
        <StatCard
          id="stat-total-units"
          title="Units Sold"
          value={formatNumber(storeUnits)}
          change={14.2}
          icon={<ShoppingBag className="h-5 w-5 text-white" />}
          gradient="from-emerald-500 to-teal-600"
          glowClass="glow-emerald"
          delay={3}
        />
        <StatCard
          id="stat-yt-revenue"
          title="YouTube Revenue"
          value={formatCompactCurrency(ytRevenue)}
          change={19.5}
          icon={<Activity className="h-5 w-5 text-white" />}
          gradient="from-rose-500 to-pink-600"
          delay={4}
        />
        <StatCard
          id="stat-avg-conv"
          title="Conversion Rate"
          value={formatPercent(avgConv)}
          change={2.1}
          icon={<TrendingUp className="h-5 w-5 text-white" />}
          gradient="from-amber-500 to-orange-600"
          delay={5}
        />
      </div>

      {/* Combined Revenue Chart */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <ChartCard
          id="chart-combined-revenue"
          title="Revenue Breakdown"
          subtitle="YouTube vs Web Store revenue by month"
          className="xl:col-span-2"
        >
          <ResponsiveContainer width="100%" height={360}>
            <AreaChart data={combinedRevenue}>
              <defs>
                <linearGradient id="ytRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="stRevGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => formatCompactCurrency(v)} />
              <Tooltip
                content={<CustomTooltip formatter={(v) => formatCurrency(v)} />}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ paddingTop: 16, fontSize: 12 }}
              />
              <Area
                type="monotone"
                dataKey="youtube"
                name="YouTube"
                stroke="#6366f1"
                strokeWidth={2}
                fill="url(#ytRevGrad)"
                stackId="1"
              />
              <Area
                type="monotone"
                dataKey="store"
                name="Web Store"
                stroke="#34d399"
                strokeWidth={2}
                fill="url(#stRevGrad)"
                stackId="1"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Revenue Split Pie */}
        <ChartCard
          id="chart-revenue-split"
          title="Revenue Split"
          subtitle="YouTube vs Web Store"
        >
          <ResponsiveContainer width="100%" height={360}>
            <PieChart>
              <Pie
                data={revenuePie}
                cx="50%"
                cy="45%"
                innerRadius={80}
                outerRadius={120}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
              >
                {revenuePie.map((_entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip
                content={<CustomTooltip formatter={(v) => formatCurrency(v)} />}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: 12 }}
                formatter={(value: string) => <span style={{ color: '#94a3b8' }}>{value}</span>}
              />
            </PieChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Activity Overview */}
      <ChartCard
        id="chart-combined-activity"
        title="Activity Overview"
        subtitle="Views and units sold across all channels and stores"
      >
        <ResponsiveContainer width="100%" height={320}>
          <ComposedChart data={combinedActivity}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="date" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
            <YAxis yAxisId="left" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => formatNumber(v)} />
            <YAxis yAxisId="right" orientation="right" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
            <Tooltip
              content={<CustomTooltip formatter={(v, n) => n === 'Views' ? formatNumber(v) : v.toLocaleString()} />}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ paddingTop: 16, fontSize: 12 }}
            />
            <Bar
              yAxisId="right"
              dataKey="unitsSold"
              name="Units Sold"
              fill="#34d399"
              radius={[4, 4, 0, 0]}
              maxBarSize={36}
              opacity={0.7}
            />
            <Line
              yAxisId="left"
              type="monotone"
              dataKey="views"
              name="Views"
              stroke="#6366f1"
              strokeWidth={2.5}
              dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }}
              activeDot={{ r: 5, fill: '#6366f1', stroke: '#0a0f1a', strokeWidth: 2 }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Performance Ranking Table */}
      <ChartCard
        id="table-performance-ranking"
        title="Performance Ranking"
        subtitle="All channels and stores ranked by revenue"
      >
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-white/[0.06]">
                <th className="pb-3 text-left text-xs font-semibold tracking-wider text-slate-500 uppercase">Rank</th>
                <th className="pb-3 text-left text-xs font-semibold tracking-wider text-slate-500 uppercase">Name</th>
                <th className="pb-3 text-left text-xs font-semibold tracking-wider text-slate-500 uppercase">Type</th>
                <th className="pb-3 text-right text-xs font-semibold tracking-wider text-slate-500 uppercase">Revenue</th>
                <th className="pb-3 text-right text-xs font-semibold tracking-wider text-slate-500 uppercase">Share</th>
              </tr>
            </thead>
            <tbody>
              {allPerformance.map((item, idx) => (
                <tr
                  key={item.name}
                  className="border-b border-white/[0.03] transition-colors hover:bg-white/[0.02]"
                >
                  <td className="py-4 text-sm font-bold text-slate-500">#{idx + 1}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">{item.avatar}</span>
                      <span className="text-sm font-medium text-slate-200">{item.name}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span
                      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                        item.type === 'YouTube'
                          ? 'bg-indigo-500/10 text-indigo-400'
                          : 'bg-emerald-500/10 text-emerald-400'
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td className="py-4 text-right text-sm font-semibold text-white">
                    {formatCurrency(item.revenue)}
                  </td>
                  <td className="py-4 text-right text-sm text-slate-400">
                    {((item.revenue / totalRevenue) * 100).toFixed(1)}%
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </ChartCard>
    </div>
  )
}
