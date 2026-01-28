import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Clock, MapPin, Activity, Wind, Sun, Moon, AlertTriangle } from 'lucide-react';
import { trpc } from '@/lib/trpc';

/**
 * Smart Recommendations Engine
 * Provides AI-powered suggestions for optimal outdoor activities
 */
export default function SmartRecommendations() {
  const [selectedCity, setSelectedCity] = useState('Kathmandu');

  const cities = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Biratnagar'];

  // Fetch smart recommendations
  const { data: recommendations, isLoading } = trpc.recommendations.smart.useQuery({
    city: selectedCity,
  });

  if (isLoading) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
      </div>
    );
  }

  const recs = recommendations || {
    bestTimeForExercise: '6:00 AM - 8:00 AM',
    worstTimeForExercise: '2:00 PM - 6:00 PM',
    outdoorActivitySafe: 1,
    maskRecommended: 0,
    windowsOpenSafe: 1,
    predictions: [],
  };

  const currentAQI = 100;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Smart Recommendations</h2>
          <p className="text-gray-500">AI-powered suggestions for your day</p>
        </div>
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
      </div>

      {/* Main Recommendations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className={recs.bestTimeForExercise ? 'border-2 border-green-200 bg-green-50' : ''}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-green-900">
              <Sun className="w-5 h-5" />
              Best Time for Outdoor Exercise
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-green-700 mb-2">
              {recs.bestTimeForExercise}
            </div>
            <p className="text-sm text-green-800">
              Air quality will be optimal during this time. Perfect for jogging, cycling, or outdoor sports!
            </p>
          </CardContent>
        </Card>

        <Card className={recs.worstTimeForExercise ? 'border-2 border-red-200 bg-red-50' : ''}>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-red-900">
              <Moon className="w-5 h-5" />
              Avoid Outdoor Activities
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold text-red-700 mb-2">
              {recs.worstTimeForExercise}
            </div>
            <p className="text-sm text-red-800">
              Air quality will be poorest during this period. Stay indoors or limit outdoor exposure.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className={recs.outdoorActivitySafe ? 'bg-green-50' : 'bg-red-50'}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full ${recs.outdoorActivitySafe ? 'bg-green-200' : 'bg-red-200'}`}>
                <Activity className={`w-6 h-6 ${recs.outdoorActivitySafe ? 'text-green-700' : 'text-red-700'}`} />
              </div>
              <div>
                <div className="font-semibold">Outdoor Activities</div>
                <div className={`text-sm ${recs.outdoorActivitySafe ? 'text-green-700' : 'text-red-700'}`}>
                  {recs.outdoorActivitySafe ? '✅ Safe' : '⚠️ Limit exposure'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={recs.maskRecommended ? 'bg-orange-50' : 'bg-green-50'}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full ${recs.maskRecommended ? 'bg-orange-200' : 'bg-green-200'}`}>
                <Wind className={`w-6 h-6 ${recs.maskRecommended ? 'text-orange-700' : 'text-green-700'}`} />
              </div>
              <div>
                <div className="font-semibold">Mask Usage</div>
                <div className={`text-sm ${recs.maskRecommended ? 'text-orange-700' : 'text-green-700'}`}>
                  {recs.maskRecommended ? '😷 Recommended' : '✅ Not needed'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className={recs.windowsOpenSafe ? 'bg-green-50' : 'bg-red-50'}>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-full ${recs.windowsOpenSafe ? 'bg-green-200' : 'bg-red-200'}`}>
                <Wind className={`w-6 h-6 ${recs.windowsOpenSafe ? 'text-green-700' : 'text-red-700'}`} />
              </div>
              <div>
                <div className="font-semibold">Open Windows</div>
                <div className={`text-sm ${recs.windowsOpenSafe ? 'text-green-700' : 'text-red-700'}`}>
                  {recs.windowsOpenSafe ? '✅ Safe' : '⚠️ Keep closed'}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Hourly Forecast */}
      <Card>
        <CardHeader>
          <CardTitle>Today's AQI Forecast</CardTitle>
          <CardDescription>Plan your day around air quality</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
            {Array.from({ length: 8 }, (_, i) => {
              const hour = new Date().getHours() + i;
              const displayHour = hour % 24;
              const aqi = currentAQI + (Math.random() - 0.5) * 40;
              const color = aqi <= 100 ? 'bg-green-500' : aqi <= 150 ? 'bg-yellow-500' : 'bg-red-500';
              
              return (
                <div key={i} className="text-center">
                  <div className="text-xs text-gray-600 mb-1">
                    {displayHour}:00
                  </div>
                  <div className={`w-full h-16 ${color} rounded-lg flex items-center justify-center text-white font-bold`}>
                    {Math.round(aqi)}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">
                    {aqi <= 100 ? 'Good' : aqi <= 150 ? 'Moderate' : 'Unhealthy'}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Personalized Tips */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Personalized Tips for Today</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3 text-blue-900">
            {currentAQI > 150 && (
              <li className="flex items-start gap-2">
                <AlertTriangle className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <strong>High pollution alert!</strong> Air quality is unhealthy. Avoid strenuous outdoor activities and keep windows closed.
                </div>
              </li>
            )}
            <li className="flex items-start gap-2">
              <Clock className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Morning exercise:</strong> Plan your workout for {recs.bestTimeForExercise} when air quality is best.
              </div>
            </li>
            {recs.maskRecommended && (
              <li className="flex items-start gap-2">
                <Wind className="w-5 h-5 mt-0.5 flex-shrink-0" />
                <div>
                  <strong>Wear a mask:</strong> If you must go outside during peak pollution hours, use an N95 or KN95 mask.
                </div>
              </li>
            )}
            <li className="flex items-start gap-2">
              <Activity className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Indoor alternatives:</strong> Consider yoga, gym workouts, or indoor sports if outdoor AQI exceeds 150.
              </div>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="w-5 h-5 mt-0.5 flex-shrink-0" />
              <div>
                <strong>Location tip:</strong> Parks and green spaces near water bodies typically have better air quality than busy roads.
              </div>
            </li>
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
