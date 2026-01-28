import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Leaf, Zap, Droplet, Bike, Home, Utensils } from 'lucide-react';

/**
 * Carbon Footprint Tips Page
 * Educational content about reducing personal carbon footprint and improving air quality
 */
export default function CarbonFootprint() {
  const tips = [
    {
      icon: <Bike className="w-8 h-8 text-green-600" />,
      title: 'Transportation',
      description: 'Use public transport, carpool, or cycle',
      details: [
        'Walk or bike for short distances',
        'Use public transportation when possible',
        'Carpool with colleagues and friends',
        'Consider an electric or hybrid vehicle',
        'Combine errands to reduce trips',
      ],
    },
    {
      icon: <Home className="w-8 h-8 text-blue-600" />,
      title: 'Home Energy',
      description: 'Reduce energy consumption at home',
      details: [
        'Switch to LED bulbs',
        'Improve home insulation',
        'Use programmable thermostats',
        'Unplug devices when not in use',
        'Consider renewable energy sources',
      ],
    },
    {
      icon: <Utensils className="w-8 h-8 text-orange-600" />,
      title: 'Diet & Food',
      description: 'Make sustainable food choices',
      details: [
        'Eat more plant-based meals',
        'Buy local and seasonal produce',
        'Reduce food waste',
        'Compost organic waste',
        'Choose sustainable seafood',
      ],
    },
    {
      icon: <Zap className="w-8 h-8 text-yellow-600" />,
      title: 'Energy Efficiency',
      description: 'Optimize your energy usage',
      details: [
        'Use energy-efficient appliances',
        'Air dry clothes when possible',
        'Take shorter showers',
        'Use cold water for laundry',
        'Maintain HVAC systems regularly',
      ],
    },
    {
      icon: <Droplet className="w-8 h-8 text-cyan-600" />,
      title: 'Water Conservation',
      description: 'Save water and reduce waste',
      details: [
        'Fix leaks promptly',
        'Install water-saving fixtures',
        'Collect rainwater for plants',
        'Reduce lawn watering',
        'Use full loads in dishwashers',
      ],
    },
    {
      icon: <Leaf className="w-8 h-8 text-emerald-600" />,
      title: 'Consumption',
      description: 'Reduce, reuse, recycle',
      details: [
        'Buy less and choose quality',
        'Repair instead of replacing',
        'Donate or sell unused items',
        'Use reusable bags and containers',
        'Support eco-friendly brands',
      ],
    },
  ];

  const impacts = [
    {
      action: 'Switch to public transport',
      co2Saved: '2.4 tons/year',
      airQualityImpact: 'Reduces vehicle emissions by 40%',
    },
    {
      action: 'Go vegetarian 1 day/week',
      co2Saved: '0.5 tons/year',
      airQualityImpact: 'Reduces agricultural emissions',
    },
    {
      action: 'Use LED bulbs',
      co2Saved: '0.2 tons/year',
      airQualityImpact: 'Reduces power plant emissions',
    },
    {
      action: 'Reduce meat consumption',
      co2Saved: '1.0 tons/year',
      airQualityImpact: 'Significant reduction in livestock emissions',
    },
    {
      action: 'Plant trees',
      co2Saved: '0.2 tons/year per tree',
      airQualityImpact: 'Absorbs CO2 and filters air',
    },
    {
      action: 'Reduce energy use 10%',
      co2Saved: '0.5 tons/year',
      airQualityImpact: 'Reduces power plant emissions',
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">
            Reduce Your Carbon Footprint
          </h1>
          <p className="text-xl text-slate-600">
            Simple actions to improve air quality and combat climate change
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card className="border-0 shadow-lg bg-gradient-to-br from-green-50 to-green-100">
            <CardContent className="pt-6">
              <p className="text-sm text-green-700 mb-2">Global CO₂ Emissions</p>
              <p className="text-3xl font-bold text-green-900">37 Gt/year</p>
              <p className="text-xs text-green-700 mt-2">Need 50% reduction by 2030</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-gradient-to-br from-blue-50 to-blue-100">
            <CardContent className="pt-6">
              <p className="text-sm text-blue-700 mb-2">Air Quality Impact</p>
              <p className="text-3xl font-bold text-blue-900">7M Deaths</p>
              <p className="text-xs text-blue-700 mt-2">Annually from air pollution</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg bg-gradient-to-br from-orange-50 to-orange-100">
            <CardContent className="pt-6">
              <p className="text-sm text-orange-700 mb-2">Nepal's AQI</p>
              <p className="text-3xl font-bold text-orange-900">Unhealthy</p>
              <p className="text-xs text-orange-700 mt-2">During winter months</p>
            </CardContent>
          </Card>
        </div>

        {/* Tips Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Practical Tips</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {tips.map((tip, index) => (
              <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-shadow">
                <CardHeader>
                  <div className="flex items-center gap-3 mb-2">
                    {tip.icon}
                    <CardTitle className="text-lg">{tip.title}</CardTitle>
                  </div>
                  <CardDescription>{tip.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {tip.details.map((detail, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-slate-700">
                        <span className="text-green-600 font-bold mt-0.5">✓</span>
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Impact Comparison */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Impact of Individual Actions</h2>
          <div className="space-y-4">
            {impacts.map((impact, index) => (
              <Card key={index} className="border-0 shadow-lg">
                <CardContent className="pt-6">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Action</p>
                      <p className="font-semibold text-slate-900">{impact.action}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">CO₂ Saved Annually</p>
                      <p className="font-semibold text-green-600">{impact.co2Saved}</p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-600 mb-1">Air Quality Impact</p>
                      <p className="font-semibold text-blue-600">{impact.airQualityImpact}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <Card className="border-0 shadow-lg bg-gradient-to-r from-green-500 to-emerald-600 text-white">
          <CardContent className="pt-8 pb-8">
            <h3 className="text-2xl font-bold mb-4">Start Your Journey Today</h3>
            <p className="mb-6 text-green-50">
              Every action counts. By making small changes in your daily life, you can contribute to cleaner air and a healthier planet. Start with one tip and build from there.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <p className="font-semibold mb-2">Week 1</p>
                <p className="text-sm">Choose one transportation tip</p>
              </div>
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <p className="font-semibold mb-2">Week 2-3</p>
                <p className="text-sm">Add one energy efficiency tip</p>
              </div>
              <div className="bg-white bg-opacity-20 p-4 rounded-lg">
                <p className="font-semibold mb-2">Week 4+</p>
                <p className="text-sm">Build sustainable habits</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Resources */}
        <div className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Learn More</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Environmental Organizations</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>• World Wildlife Fund (WWF)</p>
                <p>• Greenpeace</p>
                <p>• The Nature Conservancy</p>
                <p>• Climate Action Network</p>
              </CardContent>
            </Card>
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle>Nepal-Specific Resources</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <p>• Nepal Environmental Forum</p>
                <p>• Clean Air Nepal</p>
                <p>• Kathmandu Valley Air Quality Study</p>
                <p>• Ministry of Environment, Nepal</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
