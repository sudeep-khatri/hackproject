import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Heart, Award, TrendingUp, TrendingDown, Calendar } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

/**
 * Personal Air Quality Score Tracker
 * Track daily exposure and health impact
 */
export default function PersonalScore() {
  const [timeRange, setTimeRange] = useState<'week' | 'month'>('week');

  // Fetch user exposure data
  const { data: exposureData } = trpc.user.exposure.useQuery({ timeRange });

  const todayScore = exposureData?.todayScore || 85;
  const weeklyAvg = exposureData?.weeklyAvg || 82;
  const trend = exposureData?.trend || 5;
  const exposureHistory = exposureData?.history || [];
  const healthyDays = exposureData?.healthyDays || 5;
  const totalDays = timeRange === 'week' ? 7 : 30;

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    if (score >= 50) return 'text-orange-600';
    return 'text-red-600';
  };

  const getScoreLabel = (score: number) => {
    if (score >= 90) return 'Excellent';
    if (score >= 70) return 'Good';
    if (score >= 50) return 'Fair';
    return 'Poor';
  };

  const getProgressColor = (score: number) => {
    if (score >= 90) return 'bg-green-500';
    if (score >= 70) return 'bg-yellow-500';
    if (score >= 50) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Personal Air Quality Score</h2>
          <p className="text-gray-500">Track your daily air exposure and health impact</p>
        </div>
        <Select value={timeRange} onValueChange={(v) => setTimeRange(v as any)}>
          <SelectTrigger className="w-32">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="week">Week</SelectItem>
            <SelectItem value="month">Month</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Today's Score */}
      <Card className="border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-white">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-6 h-6 text-blue-600" />
            Today's Health Score
          </CardTitle>
          <CardDescription>Based on your air quality exposure</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <div className={`text-6xl font-bold ${getScoreColor(todayScore)}`}>
                {todayScore}
              </div>
              <div className="text-xl mt-2">{getScoreLabel(todayScore)}</div>
            </div>
            <div className="text-right">
              <div className="text-sm text-gray-600">Weekly Average</div>
              <div className={`text-3xl font-bold ${getScoreColor(weeklyAvg)}`}>
                {weeklyAvg}
              </div>
              <div className={`flex items-center gap-1 mt-1 ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {trend > 0 ? <TrendingUp className="w-4 h-4" /> : <TrendingDown className="w-4 h-4" />}
                <span className="text-sm">{Math.abs(trend)}% vs last {timeRange}</span>
              </div>
            </div>
          </div>
          <div className="mt-6">
            <div className="flex justify-between text-sm mb-2">
              <span>Your Health Score</span>
              <span>{todayScore}/100</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div
                className={`h-3 rounded-full ${getProgressColor(todayScore)}`}
                style={{ width: `${todayScore}%` }}
              ></div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Award className="w-4 h-4" />
              Healthy Air Days
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {healthyDays}/{totalDays}
            </div>
            <Progress value={(healthyDays / totalDays) * 100} className="mt-2" />
            <p className="text-xs text-gray-500 mt-2">
              Days with AQI below 100
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Calendar className="w-4 h-4" />
              Total Exposure
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">
              {exposureData?.totalHours || 168}h
            </div>
            <p className="text-sm text-gray-600 mt-1">
              Avg AQI: {exposureData?.avgExposureAQI || 125}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Time spent outdoors
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4" />
              Best Day
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-600">
              {exposureData?.bestDay?.score || 95}
            </div>
            <p className="text-sm text-gray-600 mt-1">
              {exposureData?.bestDay?.date ? new Date(exposureData.bestDay.date).toLocaleDateString() : 'Today'}
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Lowest exposure day
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Trend Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Health Score Trend</CardTitle>
          <CardDescription>Your daily health score over time</CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={exposureHistory}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis
                dataKey="date"
                stroke="#6b7280"
                style={{ fontSize: '12px' }}
              />
              <YAxis stroke="#6b7280" style={{ fontSize: '12px' }} domain={[0, 100]} />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#1f2937',
                  border: 'none',
                  borderRadius: '8px',
                  color: '#fff',
                }}
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#3b82f6"
                strokeWidth={3}
                dot={{ fill: '#3b82f6', r: 4 }}
                activeDot={{ r: 6 }}
                name="Health Score"
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Insights & Tips */}
      <Card className="bg-gradient-to-r from-purple-50 to-pink-50 border-purple-200">
        <CardHeader>
          <CardTitle className="text-purple-900">Personalized Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-purple-900">
            {todayScore >= 90 && (
              <li className="flex items-start gap-2">
                <span className="text-2xl">🎉</span>
                <div>
                  <strong>Excellent!</strong> You're breathing healthy air today. Keep it up!
                </div>
              </li>
            )}
            {todayScore < 70 && (
              <li className="flex items-start gap-2">
                <span className="text-2xl">⚠️</span>
                <div>
                  <strong>Caution:</strong> Your exposure to polluted air is higher than usual. Consider limiting outdoor activities.
                </div>
              </li>
            )}
            {trend > 10 && (
              <li className="flex items-start gap-2">
                <span className="text-2xl">📈</span>
                <div>
                  <strong>Improving!</strong> Your health score improved by {trend}% this {timeRange}. Great progress!
                </div>
              </li>
            )}
            {healthyDays >= (totalDays * 0.7) && (
              <li className="flex items-start gap-2">
                <span className="text-2xl">🏆</span>
                <div>
                  <strong>Achievement Unlocked!</strong> You had {healthyDays} healthy air days this {timeRange}!
                </div>
              </li>
            )}
            <li className="flex items-start gap-2">
              <span className="text-2xl">💡</span>
              <div>
                <strong>Tip:</strong> Check your daily predictions to plan outdoor activities during low-AQI hours.
              </div>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
