import { useState } from 'react'
import {
  AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend
} from 'recharts'
import { Eye, DollarSign, Tv, Users } from 'lucide-react'
import { channels, getTotalYouTubeViews, getTotalYouTubeRevenue } from '../data/mockData'
import { formatCurrency, formatNumber, formatCompactCurrency } from '../utils/formatters'
import StatCard from '../components/StatCard'
import ChartCard from '../components/ChartCard'
import CustomTooltip from '../components/CustomTooltip'

export default function YouTubePage() {
  const [selectedChannel, setSelectedChannel] = useState<string>('all')

  const totalViews = getTotalYouTubeViews()
  const totalRevenue = getTotalYouTubeRevenue()

  const activeChannel = selectedChannel === 'all' ? null : channels.find(c => c.id === selectedChannel)
  const displayData = activeChannel
    ? activeChannel.monthlyData
    : channels[0].monthlyData.map((_, i) => ({
        date: channels[0].monthlyData[i].date,
        views: channels.reduce((sum, ch) => sum + ch.monthlyData[i].views, 0),
        revenue: Math.round(channels.reduce((sum, ch) => sum + ch.monthlyData[i].revenue, 0) * 100) / 100,
      }))

  const displayViews = activeChannel
    ? activeChannel.monthlyData.reduce((s, m) => s + m.views, 0)
    : totalViews
  const displayRevenue = activeChannel
    ? activeChannel.monthlyData.reduce((s, m) => s + m.revenue, 0)
    : totalRevenue

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-white">
            <span className="gradient-text-rose">YouTube</span> Analytics
          </h1>
          <p className="mt-1 text-sm text-slate-500">Track views and revenue across your channels</p>
        </div>

        {/* Channel Selector */}
        <select
          id="channel-selector"
          value={selectedChannel}
          onChange={(e) => setSelectedChannel(e.target.value)}
          className="glass-card cursor-pointer rounded-xl border-white/[0.08] bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-300 outline-none transition-all focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/25"
        >
          <option value="all">All Channels</option>
          {channels.map((channel) => (
            <option key={channel.id} value={channel.id}>
              {channel.avatar} {channel.name}
            </option>
          ))}
        </select>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-4">
        <StatCard
          id="stat-yt-views"
          title="Total Views"
          value={formatNumber(displayViews)}
          change={16.8}
          icon={<Eye className="h-5 w-5 text-white" />}
          gradient="from-cyan-500 to-blue-600"
          glowClass="glow-cyan"
          delay={1}
        />
        <StatCard
          id="stat-yt-revenue"
          title="YouTube Revenue"
          value={formatCompactCurrency(displayRevenue)}
          change={19.5}
          icon={<DollarSign className="h-5 w-5 text-white" />}
          gradient="from-indigo-500 to-purple-600"
          glowClass="glow-indigo"
          delay={2}
        />
        <StatCard
          id="stat-yt-channels"
          title="Active Channels"
          value={activeChannel ? '1' : channels.length.toString()}
          icon={<Tv className="h-5 w-5 text-white" />}
          gradient="from-rose-500 to-pink-600"
          delay={3}
        />
        <StatCard
          id="stat-yt-subscribers"
          title="Total Subscribers"
          value={activeChannel ? activeChannel.subscribers : '4.75M'}
          change={8.3}
          icon={<Users className="h-5 w-5 text-white" />}
          gradient="from-amber-500 to-orange-600"
          delay={4}
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        {/* Views Chart */}
        <ChartCard
          id="chart-yt-views"
          title="Views Over Time"
          subtitle="Monthly view count"
        >
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={displayData}>
              <defs>
                <linearGradient id="viewsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#22d3ee" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#22d3ee" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => formatNumber(v)} />
              <Tooltip
                content={<CustomTooltip formatter={(v, n) => n.includes('Views') ? formatNumber(v) : formatCurrency(v)} />}
              />
              <Area
                type="monotone"
                dataKey="views"
                name="Views"
                stroke="#22d3ee"
                strokeWidth={2.5}
                fill="url(#viewsGrad)"
                dot={{ r: 3, fill: '#22d3ee', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#22d3ee', stroke: '#0a0f1a', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* Revenue Chart */}
        <ChartCard
          id="chart-yt-revenue"
          title="Revenue Over Time"
          subtitle="Monthly ad revenue"
        >
          <ResponsiveContainer width="100%" height={320}>
            <AreaChart data={displayData}>
              <defs>
                <linearGradient id="ytRevenueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="date" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} />
              <YAxis stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => formatCompactCurrency(v)} />
              <Tooltip
                content={<CustomTooltip formatter={(v) => formatCurrency(v)} />}
              />
              <Area
                type="monotone"
                dataKey="revenue"
                name="Revenue"
                stroke="#6366f1"
                strokeWidth={2.5}
                fill="url(#ytRevenueGrad)"
                dot={{ r: 3, fill: '#6366f1', strokeWidth: 0 }}
                activeDot={{ r: 5, fill: '#6366f1', stroke: '#0a0f1a', strokeWidth: 2 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>
      </div>

      {/* Channel Comparison */}
      <ChartCard
        id="chart-yt-comparison"
        title="Channel Comparison"
        subtitle="Revenue by channel"
      >
        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={channels.map(ch => ({
              name: ch.name,
              revenue: ch.monthlyData.reduce((s, m) => s + m.revenue, 0),
              views: ch.monthlyData.reduce((s, m) => s + m.views, 0),
            }))}
            layout="vertical"
          >
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
            <XAxis type="number" stroke="#475569" tick={{ fill: '#64748b', fontSize: 12 }} tickFormatter={(v) => formatCompactCurrency(v)} />
            <YAxis type="category" dataKey="name" stroke="#475569" tick={{ fill: '#94a3b8', fontSize: 12 }} width={150} />
            <Tooltip
              content={<CustomTooltip formatter={(v, n) => n === 'Revenue' ? formatCurrency(v) : formatNumber(v)} />}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ paddingTop: 16, fontSize: 12 }}
            />
            <Bar dataKey="revenue" name="Revenue" fill="#6366f1" radius={[0, 6, 6, 0]} maxBarSize={28} />
          </BarChart>
        </ResponsiveContainer>
      </ChartCard>

      {/* Channel Cards */}
      <div>
        <h2 className="mb-4 text-lg font-semibold text-white">Channel Details</h2>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {channels.map((channel) => {
            const totalViews = channel.monthlyData.reduce((s, m) => s + m.views, 0)
            const totalRev = channel.monthlyData.reduce((s, m) => s + m.revenue, 0)
            return (
              <div
                key={channel.id}
                className="glass-card-hover cursor-pointer p-5"
                onClick={() => setSelectedChannel(channel.id)}
              >
                <div className="flex items-center gap-4">
                  <span className="text-3xl">{channel.avatar}</span>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-white">{channel.name}</h3>
                    <p className="text-xs text-slate-500">{channel.subscribers} subscribers</p>
                  </div>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-slate-500">Views</p>
                    <p className="text-lg font-bold text-cyan-400">{formatNumber(totalViews)}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-500">Revenue</p>
                    <p className="text-lg font-bold text-indigo-400">{formatCurrency(totalRev)}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
