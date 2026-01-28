import React, { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { AlertCircle, Heart, Activity, Shield } from 'lucide-react';

/**
 * Health Advice Component
 * Displays personalized health recommendations based on AQI and user profile
 */
export default function HealthAdvice() {
  const [selectedCity, setSelectedCity] = useState('Kathmandu');

  // Fetch recommendations
  const { data: recommendations, isLoading } = trpc.user.recommendations.useQuery(
    { city: selectedCity }
  );

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    );
  }

  if (!recommendations) {
    return <div className="text-center py-12 text-slate-600">No data available</div>;
  }

  const getRiskColor = (level: string) => {
    switch (level) {
      case 'normal':
        return 'bg-green-50 border-green-200 text-green-900';
      case 'sensitive':
        return 'bg-yellow-50 border-yellow-200 text-yellow-900';
      case 'high_risk':
        return 'bg-red-50 border-red-200 text-red-900';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-900';
    }
  };

  const getRiskIcon = (level: string) => {
    switch (level) {
      case 'normal':
        return <Shield className="w-6 h-6 text-green-600" />;
      case 'sensitive':
        return <AlertCircle className="w-6 h-6 text-yellow-600" />;
      case 'high_risk':
        return <Heart className="w-6 h-6 text-red-600" />;
      default:
        return <Activity className="w-6 h-6 text-slate-600" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            {getRiskIcon(recommendations.userRiskLevel)}
            Health Recommendations
          </CardTitle>
          <CardDescription>
            Personalized advice for {recommendations.city} (AQI: {recommendations.currentAQI})
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Risk Level Alert */}
          <div className={`p-4 rounded-lg border-2 ${getRiskColor(recommendations.userRiskLevel)}`}>
            <p className="font-semibold mb-2">Your Risk Level: {recommendations.userRiskLevel.toUpperCase()}</p>
            <p className="text-sm">{recommendations.advice}</p>
          </div>

          {/* Recommendations Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className={`p-4 rounded-lg ${recommendations.recommendations.outdoorActivities ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className="font-semibold mb-2">Outdoor Activities</p>
              <p className="text-sm">
                {recommendations.recommendations.outdoorActivities
                  ? '✓ Safe to engage in outdoor activities'
                  : '✗ Avoid outdoor activities'}
              </p>
            </div>

            <div className={`p-4 rounded-lg ${recommendations.recommendations.exercise ? 'bg-green-50' : 'bg-red-50'}`}>
              <p className="font-semibold mb-2">Exercise</p>
              <p className="text-sm">
                {recommendations.recommendations.exercise
                  ? '✓ Safe for outdoor exercise'
                  : '✗ Avoid outdoor exercise'}
              </p>
            </div>

            <div className={`p-4 rounded-lg ${recommendations.recommendations.maskRecommended ? 'bg-yellow-50' : 'bg-green-50'}`}>
              <p className="font-semibold mb-2">Mask Usage</p>
              <p className="text-sm">
                {recommendations.recommendations.maskRecommended
                  ? '⚠ N95 mask recommended if going outside'
                  : '✓ Mask not necessary'}
              </p>
            </div>

            <div className={`p-4 rounded-lg ${recommendations.recommendations.airPurifierRecommended ? 'bg-yellow-50' : 'bg-green-50'}`}>
              <p className="font-semibold mb-2">Air Purifier</p>
              <p className="text-sm">
                {recommendations.recommendations.airPurifierRecommended
                  ? '⚠ Air purifier recommended indoors'
                  : '✓ Air purifier not necessary'}
              </p>
            </div>
          </div>

          {/* Pollutants Info */}
          <div className="bg-slate-50 p-4 rounded-lg">
            <p className="font-semibold mb-3">Current Pollutant Levels</p>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-sm">
              <div>
                <p className="text-slate-600">PM2.5</p>
                <p className="font-semibold">{recommendations.pollutants.pm25?.toFixed(1)} μg/m³</p>
              </div>
              <div>
                <p className="text-slate-600">PM10</p>
                <p className="font-semibold">{recommendations.pollutants.pm10?.toFixed(1)} μg/m³</p>
              </div>
              <div>
                <p className="text-slate-600">NO₂</p>
                <p className="font-semibold">{recommendations.pollutants.no2?.toFixed(1)} ppb</p>
              </div>
              <div>
                <p className="text-slate-600">O₃</p>
                <p className="font-semibold">{recommendations.pollutants.o3?.toFixed(1)} ppb</p>
              </div>
              <div>
                <p className="text-slate-600">SO₂</p>
                <p className="font-semibold">{recommendations.pollutants.so2?.toFixed(1)} ppb</p>
              </div>
              <div>
                <p className="text-slate-600">CO</p>
                <p className="font-semibold">{recommendations.pollutants.co?.toFixed(1)} ppm</p>
              </div>
            </div>
          </div>

          {/* Weather Info */}
          <div className="bg-blue-50 p-4 rounded-lg">
            <p className="font-semibold mb-3">Weather Conditions</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div>
                <p className="text-slate-600">Temperature</p>
                <p className="font-semibold">{recommendations.weather.temperature?.toFixed(1)}°C</p>
              </div>
              <div>
                <p className="text-slate-600">Humidity</p>
                <p className="font-semibold">{recommendations.weather.humidity?.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-slate-600">Wind Speed</p>
                <p className="font-semibold">{recommendations.weather.windSpeed?.toFixed(1)} m/s</p>
              </div>
              <div>
                <p className="text-slate-600">Pressure</p>
                <p className="font-semibold">{recommendations.weather.pressure?.toFixed(1)} hPa</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
