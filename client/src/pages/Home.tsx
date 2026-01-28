import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getLoginUrl } from "@/const";
import { Link } from "wouter";
import { Activity, AlertCircle, Leaf, Map, TrendingUp } from "lucide-react";

/**
 * Home Page / Landing Page
 * Showcases the application features and provides navigation
 */
export default function Home() {
  const { user, isAuthenticated } = useAuth();

  const features = [
    {
      icon: <TrendingUp className="w-8 h-8 text-blue-600" />,
      title: "Real-Time AQI Monitoring",
      description: "Get current air quality data for Nepal cities with color-coded risk levels",
    },
    {
      icon: <AlertCircle className="w-8 h-8 text-orange-600" />,
      title: "24-Hour Predictions",
      description: "ML-powered AQI forecasts to help you plan your day",
    },
    {
      icon: <Activity className="w-8 h-8 text-green-600" />,
      title: "Personalized Health Advice",
      description: "Get recommendations based on your age and health conditions",
    },
    {
      icon: <Map className="w-8 h-8 text-purple-600" />,
      title: "Pollution Hotspots",
      description: "Community-reported pollution incidents on interactive maps",
    },
    {
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
      title: "Carbon Footprint Tips",
      description: "Learn how to reduce your environmental impact",
    },
    {
      icon: <AlertCircle className="w-8 h-8 text-red-600" />,
      title: "Smart Alerts",
      description: "Browser notifications when AQI exceeds your thresholds",
    },
  ];

  const stats = [
    { label: "Nepal Cities Covered", value: "10+" },
    { label: "Real-Time Data Sources", value: "Multiple APIs" },
    { label: "Prediction Accuracy", value: "78.6%" },
    { label: "Community Reports", value: "Growing" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      {/* Navigation */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-slate-900">
            🌍 Air Quality Predictor
          </h1>
          <div className="flex gap-4">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button variant="outline">Dashboard</Button>
                </Link>
                <span className="text-sm text-slate-600 py-2">Welcome, {user?.name}</span>
              </>
            ) : (
              <Link href="/dashboard">
                <Button>Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-slate-900 mb-6">
            Monitor Air Quality. Protect Your Health.
          </h2>
          <p className="text-xl text-slate-600 mb-8 max-w-2xl mx-auto">
            Real-time air quality monitoring and 24-hour predictions powered by machine learning.
            Get personalized health advice and stay informed about pollution in Nepal.
          </p>
          <div className="flex gap-4 justify-center">
            {isAuthenticated ? (
              <>
                <Link href="/dashboard">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Go to Dashboard
                  </Button>
                </Link>
                <Link href="/health-advice">
                  <Button size="lg" variant="outline">
                    Get Health Advice
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/dashboard">
                  <Button size="lg" className="bg-blue-600 hover:bg-blue-700">
                    Get Started
                  </Button>
                </Link>
                <Button size="lg" variant="outline" asChild>
                  <a href="#features">Learn More</a>
                </Button>
              </>
            )}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <Card key={index} className="border-0 shadow-lg text-center">
              <CardContent className="pt-6">
                <p className="text-3xl font-bold text-blue-600 mb-2">{stat.value}</p>
                <p className="text-sm text-slate-600">{stat.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Features Section */}
        <div id="features" className="mb-20">
          <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            Comprehensive Air Quality Solution
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="mb-3">{feature.icon}</div>
                  <CardTitle className="text-lg">{feature.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-slate-600">{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* How It Works */}
        <div className="bg-white rounded-lg shadow-lg p-12 mb-20">
          <h3 className="text-3xl font-bold text-slate-900 mb-12 text-center">
            How It Works
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                1
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Real-Time Data</h4>
              <p className="text-slate-600 text-sm">
                Fetch current AQI from multiple APIs
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                2
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">ML Prediction</h4>
              <p className="text-slate-600 text-sm">
                Predict next 24 hours using Random Forest
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                3
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Health Analysis</h4>
              <p className="text-slate-600 text-sm">
                Generate personalized recommendations
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold mx-auto mb-4">
                4
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Stay Informed</h4>
              <p className="text-slate-600 text-sm">
                Receive alerts and community reports
              </p>
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg shadow-lg p-12 text-white text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to Monitor Your Air Quality?
          </h3>
          <p className="text-lg mb-8 text-blue-100">
            Sign in to access real-time AQI data, predictions, and personalized health advice.
          </p>
          {!isAuthenticated && (
            <Button size="lg" asChild className="bg-white text-blue-600 hover:bg-blue-50">
              <a href={getLoginUrl()}>Get Started Now</a>
            </Button>
          )}
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p>
            Air Quality + Health Risk Predictor for Nepal
          </p>
          <p className="text-sm mt-2">
            Built with ❤️ to improve air quality awareness and public health
          </p>
        </div>
      </footer>
    </div>
  );
}
