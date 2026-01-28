import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { trpc } from '@/lib/trpc';
import { ArrowUp, ArrowDown, Minus, MapPin } from 'lucide-react';

/**
 * Multi-City Comparison Component
 * Compare air quality across multiple cities side-by-side
 */
export default function CityComparison() {
  const [city1, setCity1] = useState('Kathmandu');
  const [city2, setCity2] = useState('Pokhara');
  const [city3, setCity3] = useState('Lalitpur');
  const [city4, setCity4] = useState('Bhaktapur');

  const cities = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Biratnagar', 'Janakpur', 'Dharan', 'Itahari', 'Birgunj', 'Nepalgunj'];

  // Fetch data for all selected cities
  const { data: data1 } = trpc.aqi.current.useQuery({ city: city1 });
  const { data: data2 } = trpc.aqi.current.useQuery({ city: city2 });
  const { data: data3 } = trpc.aqi.current.useQuery({ city: city3 });
  const { data: data4 } = trpc.aqi.current.useQuery({ city: city4 });

  const citiesData = [
    { name: city1, data: data1, setter: setCity1 },
    { name: city2, data: data2, setter: setCity2 },
    { name: city3, data: data3, setter: setCity3 },
    { name: city4, data: data4, setter: setCity4 },
  ];

  // Sort cities by AQI
  const sortedCities = [...citiesData]
    .filter(c => c.data)
    .sort((a, b) => (a.data?.aqi || 0) - (b.data?.aqi || 0));

  const getAQIColor = (aqi: number) => {
    if (aqi <= 50) return 'bg-green-500';
    if (aqi <= 100) return 'bg-yellow-500';
    if (aqi <= 150) return 'bg-orange-500';
    if (aqi <= 200) return 'bg-red-500';
    if (aqi <= 300) return 'bg-purple-700';
    return 'bg-purple-950';
  };

  const getAQILevel = (aqi: number) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
  };

  const compareMetric = (value1: number, value2: number) => {
    const diff = ((value1 - value2) / value2) * 100;
    if (Math.abs(diff) < 5) return <Minus className="w-4 h-4 text-gray-500" />;
    if (diff > 0) return <ArrowUp className="w-4 h-4 text-red-500" />;
    return <ArrowDown className="w-4 h-4 text-green-500" />;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Multi-City Comparison</h2>
          <p className="text-gray-500">Compare air quality across cities</p>
        </div>
      </div>

      {/* City Selectors */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {citiesData.map((cityInfo, idx) => (
          <Select key={idx} value={cityInfo.name} onValueChange={cityInfo.setter}>
            <SelectTrigger>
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
        ))}
      </div>

      {/* Ranking */}
      <Card>
        <CardHeader>
          <CardTitle>Air Quality Ranking</CardTitle>
          <CardDescription>Cities ranked by current AQI (lower is better)</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {sortedCities.map((cityInfo, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-700">
                  {idx + 1}
                </div>
                <div className="flex-1">
                  <div className="font-semibold">{cityInfo.name}</div>
                  <div className="text-sm text-gray-500">{getAQILevel(cityInfo.data?.aqi || 0)}</div>
                </div>
                <div className={`px-4 py-2 rounded-lg text-white font-bold ${getAQIColor(cityInfo.data?.aqi || 0)}`}>
                  {cityInfo.data?.aqi || 0}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Detailed Comparison */}
      <Card>
        <CardHeader>
          <CardTitle>Detailed Comparison</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-semibold">Metric</th>
                  {citiesData.map((cityInfo, idx) => (
                    <th key={idx} className="text-center py-3 px-4 font-semibold">
                      {cityInfo.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">AQI</td>
                  {citiesData.map((cityInfo, idx) => (
                    <td key={idx} className="text-center py-3 px-4">
                      <span className={`px-3 py-1 rounded-full text-white text-sm ${getAQIColor(cityInfo.data?.aqi || 0)}`}>
                        {cityInfo.data?.aqi || 'N/A'}
                      </span>
                    </td>
                  ))}
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">Temperature (°C)</td>
                  {citiesData.map((cityInfo, idx) => (
                    <td key={idx} className="text-center py-3 px-4">
                      {cityInfo.data?.temperature?.toFixed(1) || 'N/A'}
                    </td>
                  ))}
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">Humidity (%)</td>
                  {citiesData.map((cityInfo, idx) => (
                    <td key={idx} className="text-center py-3 px-4">
                      {cityInfo.data?.humidity || 'N/A'}
                    </td>
                  ))}
                </tr>
                <tr className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">Wind Speed (m/s)</td>
                  {citiesData.map((cityInfo, idx) => (
                    <td key={idx} className="text-center py-3 px-4">
                      {cityInfo.data?.windSpeed?.toFixed(1) || 'N/A'}
                    </td>
                  ))}
                </tr>
                <tr className="hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">Air Quality</td>
                  {citiesData.map((cityInfo, idx) => (
                    <td key={idx} className="text-center py-3 px-4 text-sm">
                      {getAQILevel(cityInfo.data?.aqi || 0)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Insights */}
      <Card className="bg-blue-50 border-blue-200">
        <CardHeader>
          <CardTitle className="text-blue-900">Insights</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-blue-900">
            {sortedCities.length > 0 && (
              <>
                <li>✅ <strong>{sortedCities[0].name}</strong> has the best air quality with AQI of {sortedCities[0].data?.aqi}</li>
                <li>⚠️ <strong>{sortedCities[sortedCities.length - 1].name}</strong> has the worst air quality with AQI of {sortedCities[sortedCities.length - 1].data?.aqi}</li>
                {sortedCities.length > 1 && (
                  <li>
                    📊 AQI difference between best and worst: {(sortedCities[sortedCities.length - 1].data?.aqi || 0) - (sortedCities[0].data?.aqi || 0)} points
                  </li>
                )}
              </>
            )}
          </ul>
        </CardContent>
      </Card>
    </div>
  );
}
