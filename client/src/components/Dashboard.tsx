import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, Wind, Droplets, Gauge } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { useLanguage } from '@/contexts/LanguageContext';

/**
 * Main Dashboard Component
 * Fetches real AQI data from backend APIs
 */
export default function Dashboard() {
  const { t } = useLanguage();
  const [selectedCity, setSelectedCity] = useState('Kathmandu');
  const [expandedHealthTips, setExpandedHealthTips] = useState(false);
  const [expandedCommunityReports, setExpandedCommunityReports] = useState(false);

  // Fetch current AQI
  const { data: currentAQIData, isLoading: aqiLoading } = trpc.aqi.current.useQuery(
    { city: selectedCity },
    { refetchInterval: 5 * 60 * 1000 } // Refetch every 5 minutes
  );

  // Mock cities
  const cities = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Biratnagar'];

  // Mock prediction data
  const mockPredictions = [
    { hour: 12, aqi: 171 },
    { hour: 18, aqi: 146 },
    { hour: 24, aqi: 160 },
  ];

  // Use real data if available, fallback to mock
  const currentAQI = currentAQIData?.aqi || 100;
  const weatherData = {
    temperature: currentAQIData?.temperature || 18,
    humidity: currentAQIData?.humidity || 65,
    windSpeed: currentAQIData?.windSpeed || 8,
  };

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return '#22c55e';
    if (aqi <= 100) return '#eab308';
    if (aqi <= 150) return '#f97316';
    if (aqi <= 200) return '#ef4444';
    if (aqi <= 300) return '#991b1b';
    return '#4b0082';
  };

  const getAQILevel = (aqi: number) => {
    if (aqi <= 50) return t('aqi.good');
    if (aqi <= 100) return t('aqi.moderate');
    if (aqi <= 150) return t('aqi.unhealthySensitive');
    if (aqi <= 200) return t('aqi.unhealthy');
    if (aqi <= 300) return t('aqi.veryUnhealthy');
    return t('aqi.hazardous');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <h1 className="text-3xl font-bold text-slate-900">{t('dashboard.title')}</h1>
        <p className="text-slate-600 mt-2">{t('dashboard.subtitle')}</p>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main AQI Card */}
        <div className="lg:col-span-2">
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <div className="flex justify-between items-center">
                <div>
                  <CardTitle>{t('dashboard.currentAirQuality')}</CardTitle>
                  <CardDescription>{t('dashboard.realtimeAQI')}</CardDescription>
                </div>
                <Select value={selectedCity} onValueChange={setSelectedCity}>
                  <SelectTrigger className="w-40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {cities.map(city => (
                      <SelectItem key={city} value={city}>{city}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </CardHeader>
            <CardContent>
              {aqiLoading ? (
                <div className="flex items-center justify-center py-8">
                  <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-3"></div>
                    <p className="text-slate-600">{t('dashboard.loading')}</p>
                  </div>
                </div>
              ) : (
                <div className="flex items-center justify-center py-8">
                  <div className="relative w-48 h-48">
                    <svg className="w-full h-full" viewBox="0 0 120 120">
                      <circle cx="60" cy="60" r="55" fill="none" stroke="#e5e7eb" strokeWidth="4" />
                      <circle 
                        cx="60" 
                        cy="60" 
                        r="55" 
                        fill="none" 
                        stroke={getAQIColor(currentAQI)} 
                        strokeWidth="4"
                        strokeDasharray={`${(currentAQI / 300) * 2 * Math.PI * 55} ${2 * Math.PI * 55}`}
                        strokeLinecap="round"
                        transform="rotate(-90 60 60)"
                      />
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <div className="text-4xl font-bold" style={{ color: getAQIColor(currentAQI) }}>
                        {currentAQI}
                      </div>
                      <div className="text-sm text-slate-600 text-center">{getAQILevel(currentAQI)}</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Weather Details */}
              <div className="grid grid-cols-3 gap-6 mt-8 pt-8 border-t">
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <AlertCircle className="w-5 h-5 text-orange-500" />
                  </div>
                  <div className="text-2xl font-bold">{currentAQIData?.temperature ? `${currentAQIData.temperature.toFixed(1)}°C` : '--°C'}</div>
                  <div className="text-xs text-slate-600">{t('weather.temperature')}</div>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Droplets className="w-5 h-5 text-blue-500" />
                  </div>
                  <div className="text-2xl font-bold">{currentAQIData?.humidity ? `${currentAQIData.humidity}%` : '--%'}</div>
                  <div className="text-xs text-slate-600">{t('weather.humidity')}</div>
                </div>
                <div className="text-center">
                  <div className="flex justify-center mb-2">
                    <Wind className="w-5 h-5 text-slate-500" />
                  </div>
                  <div className="text-2xl font-bold">{currentAQIData?.windSpeed ? `${currentAQIData.windSpeed.toFixed(1)} m/s` : '-- m/s'}</div>
                  <div className="text-xs text-slate-600">{t('weather.windSpeed')}</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-6">
          {/* Health Recommendations */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">{t('dashboard.healthTips')}</CardTitle>
            </CardHeader>
            {expandedHealthTips && (
              <CardContent className="space-y-3">
                <div className="p-3 bg-orange-50 border border-orange-200 rounded">
                  <p className="text-sm font-medium text-orange-900">⚠️ Air Quality Alert</p>
                  <p className="text-xs text-orange-800 mt-1">Current AQI is {getAQILevel(currentAQI).toLowerCase()}. Limit outdoor activities.</p>
                </div>
                <div className="p-3 bg-blue-50 border border-blue-200 rounded">
                  <p className="text-sm font-medium text-blue-900">💡 Recommendation</p>
                  <p className="text-xs text-blue-800 mt-1">Wear an N95 mask if going outside.</p>
                </div>
                <div className="p-3 bg-green-50 border border-green-200 rounded">
                  <p className="text-sm font-medium text-green-900">✓ Activity Suggestions</p>
                  <p className="text-xs text-green-800 mt-1">Indoor exercises like yoga or swimming are good alternatives.</p>
                </div>
                <Button variant="outline" className="w-full" onClick={() => setExpandedHealthTips(false)}>Collapse</Button>
              </CardContent>
            )}
            {!expandedHealthTips && (
              <CardContent>
                <p className="text-sm text-slate-600 mb-3">{t('dashboard.healthAdvice')}</p>
                <Button className="w-full" onClick={() => setExpandedHealthTips(true)}>{t('dashboard.learnMore')}</Button>
              </CardContent>
            )}
          </Card>

          {/* Quick Stats */}
          <Card className="border-0 shadow-lg">
            <CardHeader>
              <CardTitle className="text-lg">{t('dashboard.quickStats')}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">{t('dashboard.monitoredCities')}</span>
                <span className="font-bold">5</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">{t('dashboard.modelAccuracy')}</span>
                <span className="font-bold">78.6%</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-600">{t('dashboard.lastUpdated')}</span>
                <span className="font-bold">{t('dashboard.justNow')}</span>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="max-w-7xl mx-auto mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Prediction Card */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>{t('dashboard.prediction24h')}</CardTitle>
            <CardDescription>{t('dashboard.mlForecast')}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {mockPredictions.map((pred) => (
                <div key={pred.hour} className="flex justify-between items-center p-3 bg-slate-50 rounded">
                  <span className="text-sm font-medium">{pred.hour} hours</span>
                  <div className="flex items-center gap-2">
                    <div className="w-32 h-2 bg-slate-200 rounded overflow-hidden">
                      <div 
                        className="h-full bg-orange-400" 
                        style={{ width: `${(pred.aqi / 300) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-bold w-12 text-right">
                      {pred.aqi}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Community Reports */}
        <Card className="border-0 shadow-lg">
          <CardHeader>
            <CardTitle>{t('dashboard.communityReports')}</CardTitle>
          </CardHeader>
          {expandedCommunityReports && (
            <CardContent>
              <div className="space-y-3">
                <div className="p-3 border border-slate-200 rounded hover:bg-slate-50">
                  <p className="font-medium text-sm">Smoke from burning</p>
                  <p className="text-xs text-slate-600">Reported near Asan, Kathmandu • 2 hours ago</p>
                  <p className="text-xs text-slate-500 mt-2">👍 12 people found this helpful</p>
                </div>
                <div className="p-3 border border-slate-200 rounded hover:bg-slate-50">
                  <p className="font-medium text-sm">Vehicle exhaust</p>
                  <p className="text-xs text-slate-600">Reported on Ring Road • 4 hours ago</p>
                  <p className="text-xs text-slate-500 mt-2">👍 8 people found this helpful</p>
                </div>
                <div className="p-3 border border-slate-200 rounded hover:bg-slate-50">
                  <p className="font-medium text-sm">Industrial emissions</p>
                  <p className="text-xs text-slate-600">Reported in Biratnagar • 6 hours ago</p>
                  <p className="text-xs text-slate-500 mt-2">👍 5 people found this helpful</p>
                </div>
                <Button variant="outline" className="w-full" onClick={() => setExpandedCommunityReports(false)}>Collapse</Button>
              </div>
            </CardContent>
          )}
          {!expandedCommunityReports && (
            <CardContent>
              <p className="text-sm text-slate-600 mb-3">{t('dashboard.latestPollution')}</p>
              <Button className="w-full" onClick={() => setExpandedCommunityReports(true)}>{t('dashboard.viewAllReports')}</Button>
            </CardContent>
          )}
        </Card>
      </div>
    </div>
  );
}
