import React from 'react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';

/**
 * Prediction Chart Component
 * Displays 24-hour AQI predictions as an area chart
 */
export default function PredictionChart({ data }: { data: any[] }) {
  if (!data || data.length === 0) {
    return <div className="text-center py-8 text-slate-500">No predictions available</div>;
  }

  // Format data for chart
  const chartData = data.map((item) => ({
    hour: `${item.hour}h`,
    predictedAQI: Math.round(item.predicted_aqi),
    confidence: Math.round(item.confidence * 100),
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="colorAQI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor="#8b5cf6" stopOpacity={0.8} />
            <stop offset="95%" stopColor="#8b5cf6" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
        <XAxis
          dataKey="hour"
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
          formatter={(value, name) => {
            if (name === 'predictedAQI') return [`${value}`, 'Predicted AQI'];
            return [`${value}%`, 'Confidence'];
          }}
        />
        <Legend />
        <Area
          type="monotone"
          dataKey="predictedAQI"
          stroke="#8b5cf6"
          strokeWidth={2}
          fillOpacity={1}
          fill="url(#colorAQI)"
          name="Predicted AQI"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
