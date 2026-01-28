import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Calendar, TrendingDown, TrendingUp } from 'lucide-react';
import { trpc } from '@/lib/trpc';

/**
 * Historical Trends & Analytics Component
 * Shows weekly, monthly, and yearly AQI trends with comparative analysis
 */
export default function HistoricalTrends() {
  const [selectedCity, setSelectedCity] = useState('Kathmandu');
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');

  const cities = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Biratnagar'];

  // Fetch historical data
  const { data: historicalData, isLoading } = trpc.aqi.historical.useQuery({
    city: selectedCity,
    timeRange,
  });

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    );
  }

  const chartData = historicalData?.data || [];
  const stats = historicalData?.stats || {
    avgAQI: 0,
    trend: 0,
    bestDay: null,
    worstDay: null,
  };

  const getTrendColor = (trend: number) => {
    if (trend < -5) return 'text-green-600';
    if (trend > 5) return 'text-red-600';
    return 'text-gray-600';
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="flex flex-col md:flex-row justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Historical Trends & Analytics</h2>
          <p className="text-gray-500">Analyze air quality patterns over time</p>
        </div>
        <div className="flex gap-3">
          <Select value={selectedCity} onValueChange={setSelectedCity}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {cities.map((city) => (
                <SelectItem key={city} value={city}>
                  {city}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select value={timeRange} onValueChange={(v) => setTimeRange(v as any)}>
            <SelectTrigger className="w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="week">Week</SelectItem>
              <SelectItem value="month">Month</SelectItem>
              <SelectItem value="year">Year</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Average AQI</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{Math.round(stats.avgAQI)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Trend</CardDescription>
          </CardHeader>
          <CardContent>
            <div className={`text-3xl font-bold flex items-center gap-2 ${getTrendColor(stats.trend)}`}>
              {stats.trend > 0 ? <TrendingUp className="w-6 h-6" /> : <TrendingDown className="w-6 h-6" />}
              {Math.abs(stats.trend).toFixed(1)}%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Best Day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-green-600">
              {stats.bestDay?.aqi || 'N/A'}
            </div>
            <div className="text-sm text-gray-500">
              {stats.bestDay?.date ? new Date(stats.bestDay.date).toLocaleDateString() : ''}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Worst Day</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold text-red-600">
              {stats.worstDay?.aqi || 'N/A'}
            </div>
            <div className="text-sm text-gray-500">
              {stats.worstDay?.date ? new Date(stats.worstDay.date).toLocaleDateString() : ''}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Chart */}
      <Card>
        <CardHeader>
          <CardTitle>AQI Trend Over Time</CardTitle>
          <CardDescription>
            {timeRange === 'week' && 'Last 7 days'}
            {timeRange === 'month' && 'Last 30 days'}
            {timeRange === 'year' && 'Last 12 months'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={350}>
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorAQI" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.8} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.1} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="label"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="avgAQI"
                stroke="#3b82f6"
                fillOpacity={1}
                fill="url(#colorAQI)"
                name="Average AQI"
              />
              <Line
                type="monotone"
                dataKey="maxAQI"
                stroke="#ef4444"
                strokeWidth={2}
                dot={false}
                name="Peak AQI"
              />
            </AreaChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Weather Correlation */}
      <Card>
        <CardHeader>
          <CardTitle>Weather Impact on Air Quality</CardTitle>
          <CardDescription>How weather conditions affect AQI</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="label" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis yAxisId="left" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <YAxis yAxisId="right" orientation="right" stroke="#6b7280" style={{ fontSize: '12px' }} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Legend />
              <Bar yAxisId="left" dataKey="avgAQI" fill="#3b82f6" name="AQI" />
              <Bar yAxisId="right" dataKey="avgWindSpeed" fill="#10b981" name="Wind Speed (m/s)" />
            </BarChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>
    </div>
  );
}
