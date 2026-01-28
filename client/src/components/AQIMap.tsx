import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { trpc } from '@/lib/trpc';
import { MapContainer, TileLayer, GeoJSON, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix default marker icons
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

/**
 * Interactive Air Quality Map Component
 * Shows AQI heatmap across Nepal with district boundary coloring
 */

interface CityData {
  name: string;
  lat: number;
  lng: number;
  aqi: number;
}

// Component to handle map view changes
function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  React.useEffect(() => {
    map.setView(center, map.getZoom());
  }, [center, map]);
  return null;
}

const NEPAL_CITIES = [
  { name: 'Kathmandu', lat: 27.7172, lng: 85.3240 },
  { name: 'Pokhara', lat: 28.2096, lng: 83.9856 },
  { name: 'Lalitpur', lat: 27.6667, lng: 85.3167 },
  { name: 'Bhaktapur', lat: 27.6710, lng: 85.4298 },
  { name: 'Biratnagar', lat: 26.4525, lng: 87.2718 },
  { name: 'Janakpur', lat: 26.7288, lng: 85.9246 },
  { name: 'Dharan', lat: 26.8000, lng: 87.2833 },
  { name: 'Itahari', lat: 26.6650, lng: 87.2794 },
  { name: 'Birgunj', lat: 27.0000, lng: 84.8667 },
  { name: 'Nepalgunj', lat: 28.0500, lng: 81.6167 },
];

export default function AQIMap() {
  const [mapCenter, setMapCenter] = useState<[number, number]>([27.7172, 85.3240]); // Kathmandu
  const [selectedCity, setSelectedCity] = useState<string | null>(null);
  const [geoData, setGeoData] = useState<any>(null);

  // Load GeoJSON district boundaries
  useEffect(() => {
    fetch('/nepal-districts.json')
      .then(res => res.json())
      .then(data => {
        console.log('GeoJSON loaded, total features:', data.features?.length);
        console.log('Sample district names:', data.features?.slice(0, 10).map((f: any) => f.properties.NAME_3));
        setGeoData(data);
      })
      .catch(err => console.error('Failed to load district boundaries:', err));
  }, []);

  // Fetch AQI for all cities with auto-refresh every 5 minutes
  const citiesData: CityData[] = NEPAL_CITIES.map(city => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const { data } = trpc.aqi.current.useQuery(
      { city: city.name },
      { 
        refetchInterval: 5 * 60 * 1000, // Auto-refresh every 5 minutes
        staleTime: 4 * 60 * 1000, // Consider data stale after 4 minutes
      }
    );
    return {
      ...city,
      aqi: data?.aqi || 100,
    };
  });

  // Create a map of city names to AQI values
  const aqiMap = citiesData.reduce((acc, city) => {
    acc[city.name] = city.aqi;
    return acc;
  }, {} as Record<string, number>);

  const getMarkerColor = (aqi: number) => {
    if (aqi <= 50) return '#22c55e';
    if (aqi <= 100) return '#eab308';
    if (aqi <= 150) return '#f97316';
    if (aqi <= 200) return '#ef4444';
    if (aqi <= 300) return '#991b1b';
    return '#4b0082';
  };

  const getAreaOpacity = (aqi: number) => {
    // Higher AQI = more visible
    if (aqi <= 50) return 0.4;
    if (aqi <= 100) return 0.5;
    if (aqi <= 150) return 0.6;
    if (aqi <= 200) return 0.7;
    if (aqi <= 300) return 0.75;
    return 0.8;
  };

  // Map city names to GADM district names (some may differ)
  const cityToDistrictMap: Record<string, string> = {
    'Kathmandu': 'Kathmandu',
    'Pokhara': 'Kaski',
    'Lalitpur': 'Lalitpur',
    'Bhaktapur': 'Bhaktapur',
    'Biratnagar': 'Morang',
    'Janakpur': 'Dhanusha',
    'Dharan': 'Sunsari',
    'Itahari': 'Sunsari',
    'Birgunj': 'Parsa',
    'Nepalgunj': 'Banke',
  };

  // Style function for GeoJSON features
  const getFeatureStyle = (feature: any) => {
    const districtName = feature.properties.NAME_3; // GADM ADM3 uses NAME_3 for district names
    
    // Find matching city for this district
    let aqi: number | null = null;
    for (const [cityName, districtMapping] of Object.entries(cityToDistrictMap)) {
      if (districtMapping === districtName && aqiMap[cityName]) {
        aqi = aqiMap[cityName];
        break;
      }
    }
    
    // Only color districts with actual AQI data
    if (aqi !== null) {
      return {
        fillColor: getMarkerColor(aqi),
        fillOpacity: getAreaOpacity(aqi),
        color: getMarkerColor(aqi),
        weight: 2,
        opacity: 0.9,
      };
    } else {
      // Districts without AQI data: transparent fill with subtle border
      return {
        fillColor: '#e5e7eb',
        fillOpacity: 0.1,
        color: '#9ca3af',
        weight: 1,
        opacity: 0.4,
      };
    }
  };

  // Event handlers for GeoJSON features
  const onEachFeature = (feature: any, layer: any) => {
    const districtName = feature.properties.NAME_3;
    
    // Find matching city for this district
    let cityInfo: CityData | undefined;
    for (const [cityName, districtMapping] of Object.entries(cityToDistrictMap)) {
      if (districtMapping === districtName) {
        cityInfo = citiesData.find(c => c.name === cityName);
        break;
      }
    }
    
    if (cityInfo) {
      layer.bindPopup(`
        <div style="padding: 8px; min-width: 150px;">
          <h3 style="font-weight: bold; font-size: 18px; margin-bottom: 4px;">${districtName} District</h3>
          <div style="margin-top: 4px; font-size: 14px; color: #666;">
            Monitoring: ${cityInfo.name}
          </div>
          <div style="margin-top: 8px;">
            <div style="font-size: 32px; font-weight: bold; color: ${getMarkerColor(cityInfo.aqi)};">
              ${cityInfo.aqi}
            </div>
            <div style="font-size: 14px; color: #666; margin-top: 4px;">${getAQILevel(cityInfo.aqi)}</div>
          </div>
        </div>
      `);
      
      layer.on({
        click: () => {
          setMapCenter([cityInfo.lat, cityInfo.lng]);
          setSelectedCity(cityInfo.name);
        }
      });
    } else {
      // Show district without AQI data
      layer.bindPopup(`
        <div style="padding: 8px; min-width: 150px;">
          <h3 style="font-weight: bold; font-size: 18px; margin-bottom: 4px;">${districtName} District</h3>
          <div style="margin-top: 8px; color: #999;">
            No AQI monitoring station available
          </div>
        </div>
      `);
    }
  };

  const getMarkerSize = (aqi: number) => {
    // Removed - using GeoJSON boundaries instead
    return 20;
  };

  const getAQILevel = (aqi: number) => {
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Interactive Air Quality Map</h2>
        <p className="text-gray-500">Explore real-time AQI across Nepal</p>
      </div>

      {/* Legend */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">AQI Scale</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#22c55e' }}></div>
              <span className="text-sm">0-50 Good</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#eab308' }}></div>
              <span className="text-sm">51-100 Moderate</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#f97316' }}></div>
              <span className="text-sm">101-150 Unhealthy for Sensitive</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#ef4444' }}></div>
              <span className="text-sm">151-200 Unhealthy</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#991b1b' }}></div>
              <span className="text-sm">201-300 Very Unhealthy</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#4b0082' }}></div>
              <span className="text-sm">300+ Hazardous</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Map */}
      <Card>
        <CardContent className="p-0">
          <div className="h-[600px] rounded-lg overflow-hidden">
            {geoData ? (
              <MapContainer
                center={mapCenter}
                zoom={7}
                scrollWheelZoom={true}
                style={{ height: '100%', width: '100%' }}
              >
                <TileLayer
                  attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                  url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <MapController center={mapCenter} />
                
                {/* District boundaries with AQI coloring */}
                <GeoJSON 
                  data={geoData} 
                  style={getFeatureStyle}
                  onEachFeature={onEachFeature}
                />
              </MapContainer>
            ) : (
              <div className="h-full flex items-center justify-center text-gray-500">
                Loading district boundaries...
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* City List */}
      <Card>
        <CardHeader>
          <CardTitle>All Cities</CardTitle>
          <CardDescription>Click a city to view on map</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
            {citiesData.map((city, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setMapCenter([city.lat, city.lng]);
                  setSelectedCity(city.name);
                }}
                className={`p-3 rounded-lg border-2 transition-all text-left ${
                  selectedCity === city.name 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <div className="font-semibold">{city.name}</div>
                <div className="text-2xl font-bold" style={{ color: getMarkerColor(city.aqi) }}>
                  {city.aqi}
                </div>
                <div className="text-xs text-gray-500">{getAQILevel(city.aqi)}</div>
              </button>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
