import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLocation } from 'wouter';
import { 
  TrendingUp, 
  GitCompare, 
  Map, 
  Bell, 
  Heart, 
  Lightbulb, 
  Share2, 
  MessageSquare,
  Globe,
  WifiOff
} from 'lucide-react';

/**
 * Features Overview Page
 * Showcases all the new features added to the Air Quality Predictor
 */
export default function FeaturesOverview() {
  const [, setLocation] = useLocation();

  const features = [
    {
      icon: TrendingUp,
      title: 'Historical Trends & Analytics',
      description: 'Analyze air quality patterns over time with weekly, monthly, and yearly trends.',
      path: '/trends',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      icon: GitCompare,
      title: 'Multi-City Comparison',
      description: 'Compare air quality across multiple cities side-by-side with detailed metrics.',
      path: '/comparison',
      color: 'bg-purple-100 text-purple-600',
    },
    {
      icon: Map,
      title: 'Interactive AQI Map',
      description: 'Explore real-time air quality across Nepal with an interactive heatmap.',
      path: '/map',
      color: 'bg-green-100 text-green-600',
    },
    {
      icon: Bell,
      title: 'Real-Time Alerts',
      description: 'Get notified when air quality crosses your custom thresholds.',
      path: '/alerts',
      color: 'bg-red-100 text-red-600',
    },
    {
      icon: Heart,
      title: 'Personal Air Quality Score',
      description: 'Track your daily air exposure and get personalized health insights.',
      path: '/personal-score',
      color: 'bg-pink-100 text-pink-600',
    },
    {
      icon: Lightbulb,
      title: 'Smart Recommendations',
      description: 'AI-powered suggestions for the best times to exercise and go outdoors.',
      path: '/recommendations',
      color: 'bg-yellow-100 text-yellow-600',
    },
    {
      icon: Share2,
      title: 'Export & Share',
      description: 'Download AQI reports as PDF or images, and share with others.',
      path: '/export',
      color: 'bg-indigo-100 text-indigo-600',
    },
    {
      icon: MessageSquare,
      title: 'Community Reports',
      description: 'Submit and view pollution reports from community members.',
      path: '/reports',
      color: 'bg-orange-100 text-orange-600',
    },
    {
      icon: Globe,
      title: 'Language Toggle',
      description: 'Switch between English and Nepali (नेपाली) for better accessibility.',
      path: '/dashboard',
      color: 'bg-teal-100 text-teal-600',
    },
    {
      icon: WifiOff,
      title: 'Offline Mode',
      description: 'Access cached data even without internet connection.',
      path: '/dashboard',
      color: 'bg-gray-100 text-gray-600',
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">
          Air Quality Predictor - Nepal
        </h1>
        <p className="text-xl text-gray-600 mb-2">
          Your Complete Air Quality Monitoring Solution
        </p>
        <p className="text-gray-500">
          10 powerful features to help you breathe easier
        </p>
      </div>

      {/* Features Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
        {features.map((feature, index) => {
          const Icon = feature.icon;
          return (
            <Card 
              key={index} 
              className="hover:shadow-lg transition-shadow cursor-pointer"
              onClick={() => setLocation(feature.path)}
            >
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${feature.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-6 h-6" />
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <Button 
                  variant="outline" 
                  className="w-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLocation(feature.path);
                  }}
                >
                  Explore Feature
                </Button>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Key Highlights */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-2 border-blue-200">
        <CardHeader>
          <CardTitle className="text-2xl">Why Choose Us?</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                🎯 ML-Based Predictions
              </h3>
              <p className="text-sm text-gray-700">
                Advanced machine learning models predict air quality 24 hours ahead with 78.6% accuracy.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                🇳🇵 Nepal-Focused
              </h3>
              <p className="text-sm text-gray-700">
                Specialized coverage for Nepali cities with multiple API sources for accurate data.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                👥 Community-Driven
              </h3>
              <p className="text-sm text-gray-700">
                Crowdsourced pollution reports fill gaps where official sensors don't exist.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2 flex items-center gap-2">
                💊 Health-Centric
              </h3>
              <p className="text-sm text-gray-700">
                Personalized health recommendations based on your age, conditions, and air quality.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CTA */}
      <div className="text-center mt-12">
        <Button 
          size="lg" 
          onClick={() => setLocation('/dashboard')}
          className="px-8"
        >
          Go to Dashboard
        </Button>
      </div>
    </div>
  );
}
