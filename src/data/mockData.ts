// Mock data for the analytics dashboard

export interface YouTubeMetrics {
  date: string;
  views: number;
  revenue: number;
}

export interface WebStoreMetrics {
  date: string;
  unitsSold: number;
  revenue: number;
  conversionRate: number;
}

export interface Channel {
  id: string;
  name: string;
  avatar: string;
  subscribers: string;
  totalViews: string;
  monthlyData: YouTubeMetrics[];
}

export interface Store {
  id: string;
  name: string;
  logo: string;
  category: string;
  totalRevenue: string;
  monthlyData: WebStoreMetrics[];
}

const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function generateYouTubeData(baseViews: number, baseRevenue: number): YouTubeMetrics[] {
  return months.map((month, i) => {
    const growth = 1 + (i * 0.08) + (Math.random() * 0.15 - 0.05);
    return {
      date: month,
      views: Math.round(baseViews * growth),
      revenue: Math.round(baseRevenue * growth * 100) / 100,
    };
  });
}

function generateWebStoreData(baseUnits: number, baseRevenue: number, baseConversion: number): WebStoreMetrics[] {
  return months.map((month, i) => {
    const growth = 1 + (i * 0.06) + (Math.random() * 0.12 - 0.04);
    const convVariation = baseConversion + (Math.random() * 2 - 1);
    return {
      date: month,
      unitsSold: Math.round(baseUnits * growth),
      revenue: Math.round(baseRevenue * growth * 100) / 100,
      conversionRate: Math.round(convVariation * 100) / 100,
    };
  });
}

export const channels: Channel[] = [
  {
    id: 'ch-1',
    name: 'GreenThumb Gardens',
    avatar: '🌿',
    subscribers: '1.2M',
    totalViews: '45.8M',
    monthlyData: generateYouTubeData(320000, 4800),
  },
  {
    id: 'ch-2',
    name: 'Urban Harvest Co.',
    avatar: '🌱',
    subscribers: '890K',
    totalViews: '32.1M',
    monthlyData: generateYouTubeData(245000, 3650),
  },
  {
    id: 'ch-3',
    name: 'Bloom & Grow TV',
    avatar: '🌸',
    subscribers: '2.1M',
    totalViews: '78.3M',
    monthlyData: generateYouTubeData(580000, 8200),
  },
  {
    id: 'ch-4',
    name: 'The Compost King',
    avatar: '👑',
    subscribers: '560K',
    totalViews: '18.9M',
    monthlyData: generateYouTubeData(150000, 2100),
  },
];

export const stores: Store[] = [
  {
    id: 'st-1',
    name: 'GreenThumb Supply Co.',
    logo: '🏪',
    category: 'Garden Tools & Supplies',
    totalRevenue: '$284,500',
    monthlyData: generateWebStoreData(1200, 23700, 3.8),
  },
  {
    id: 'st-2',
    name: 'Urban Seeds Direct',
    logo: '🌻',
    category: 'Seeds & Starter Kits',
    totalRevenue: '$156,200',
    monthlyData: generateWebStoreData(850, 13000, 4.2),
  },
  {
    id: 'st-3',
    name: 'Bloom Essentials',
    logo: '💐',
    category: 'Plant Care Products',
    totalRevenue: '$412,800',
    monthlyData: generateWebStoreData(2100, 34400, 3.1),
  },
];

// Aggregate helpers
export function getTotalYouTubeViews(): number {
  return channels.reduce((sum, ch) => {
    return sum + ch.monthlyData.reduce((s, m) => s + m.views, 0);
  }, 0);
}

export function getTotalYouTubeRevenue(): number {
  return channels.reduce((sum, ch) => {
    return sum + ch.monthlyData.reduce((s, m) => s + m.revenue, 0);
  }, 0);
}

export function getTotalStoreUnits(): number {
  return stores.reduce((sum, st) => {
    return sum + st.monthlyData.reduce((s, m) => s + m.unitsSold, 0);
  }, 0);
}

export function getTotalStoreRevenue(): number {
  return stores.reduce((sum, st) => {
    return sum + st.monthlyData.reduce((s, m) => s + m.revenue, 0);
  }, 0);
}

export function getAvgConversionRate(): number {
  const allRates = stores.flatMap(st => st.monthlyData.map(m => m.conversionRate));
  return Math.round((allRates.reduce((a, b) => a + b, 0) / allRates.length) * 100) / 100;
}

export function getCombinedRevenueByMonth(): { date: string; youtube: number; store: number; total: number }[] {
  return months.map((month, i) => {
    const ytRevenue = channels.reduce((sum, ch) => sum + ch.monthlyData[i].revenue, 0);
    const stRevenue = stores.reduce((sum, st) => sum + st.monthlyData[i].revenue, 0);
    return {
      date: month,
      youtube: Math.round(ytRevenue * 100) / 100,
      store: Math.round(stRevenue * 100) / 100,
      total: Math.round((ytRevenue + stRevenue) * 100) / 100,
    };
  });
}

export function getCombinedViewsAndUnits(): { date: string; views: number; unitsSold: number }[] {
  return months.map((month, i) => {
    const views = channels.reduce((sum, ch) => sum + ch.monthlyData[i].views, 0);
    const units = stores.reduce((sum, st) => sum + st.monthlyData[i].unitsSold, 0);
    return { date: month, views, unitsSold: units };
  });
}
