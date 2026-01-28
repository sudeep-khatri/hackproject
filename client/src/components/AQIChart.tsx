import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

/**
 * AQI Chart Component
 * Displays historical AQI data as a line chart
 */
export default function AQIChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) {
    return <div className="text-center py-8 text-slate-500">No data available</div>;
  }

  // Format data for chart
  const chartData = data.map((item) => ({
    time: new Date(item.timestamp).toLocaleTimeString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }),
    aqi: Math.round(item.aqi),
    pm25: item.pm25 ? Math.round(item.pm25 * 10) / 10 : 0,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="time"
          stroke="#64748b"
          style={{ fontSize: '12px' }}
        />
        <YAxis stroke="#64748b" style={{ fontSize: '12px' }} />
        <Tooltip
          contentStyle={{
            backgroundColor: '#1e293b',
            border: 'none',
            borderRadius: '8px',
            color: '#fff',
          }}
          formatter={(value) => `${value}`}
        />
        <Legend />
        <Line
          type="monotone"
          dataKey="aqi"
          stroke="#f97316"
          strokeWidth={2}
          dot={false}
          name="AQI"
        />
        <Line
          type="monotone"
          dataKey="pm25"
          stroke="#3b82f6"
          strokeWidth={2}
          dot={false}
          name="PM2.5 (μg/m³)"
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
