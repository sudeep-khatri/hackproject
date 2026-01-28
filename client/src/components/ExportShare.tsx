import React, { useState, useRef } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Download, Share2, Image, FileText, Link as LinkIcon } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

/**
 * Export & Share Component
 * Export AQI data as PDF, images, or shareable links
 */
export default function ExportShare() {
  const [selectedCity, setSelectedCity] = useState('Kathmandu');
  const [isExporting, setIsExporting] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);

  // Fetch current data
  const { data: currentData } = trpc.aqi.current.useQuery({ city: selectedCity });

  const handleExportPDF = async () => {
    if (!contentRef.current) return;
    
    setIsExporting(true);
    try {
      const canvas = await html2canvas(contentRef.current);
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`AQI-Report-${selectedCity}-${new Date().toLocaleDateString()}.pdf`);
      
      toast.success('PDF exported successfully!');
    } catch (error) {
      toast.error('Failed to export PDF');
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportImage = async () => {
    if (!contentRef.current) return;
    
    setIsExporting(true);
    try {
      const canvas = await html2canvas(contentRef.current);
      const link = document.createElement('a');
      link.download = `AQI-${selectedCity}-${new Date().toLocaleDateString()}.png`;
      link.href = canvas.toDataURL();
      link.click();
      
      toast.success('Image exported successfully!');
    } catch (error) {
      toast.error('Failed to export image');
    } finally {
      setIsExporting(false);
    }
  };

  const handleShare = async () => {
    const shareData = {
      title: `Air Quality in ${selectedCity}`,
      text: `Current AQI: ${currentData?.aqi || 'N/A'} - ${getAQILevel(currentData?.aqi || 0)}. Check it out!`,
      url: window.location.href,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        toast.success('Shared successfully!');
      } else {
        // Fallback: copy to clipboard
        await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
        toast.success('Link copied to clipboard!');
      }
    } catch (error) {
      toast.error('Failed to share');
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied to clipboard!');
    } catch (error) {
      toast.error('Failed to copy link');
    }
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
    if (aqi <= 50) return 'Good';
    if (aqi <= 100) return 'Moderate';
    if (aqi <= 150) return 'Unhealthy for Sensitive';
    if (aqi <= 200) return 'Unhealthy';
    if (aqi <= 300) return 'Very Unhealthy';
    return 'Hazardous';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Export & Share</h2>
        <p className="text-gray-500">Download reports or share air quality data</p>
      </div>

      {/* Export Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Export Options</CardTitle>
          <CardDescription>Choose your preferred format</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              onClick={handleExportPDF}
              disabled={isExporting}
              className="flex flex-col gap-2 h-auto py-6"
              variant="outline"
            >
              <FileText className="w-8 h-8" />
              <span>Export PDF</span>
            </Button>
            <Button
              onClick={handleExportImage}
              disabled={isExporting}
              className="flex flex-col gap-2 h-auto py-6"
              variant="outline"
            >
              <Image className="w-8 h-8" />
              <span>Export Image</span>
            </Button>
            <Button
              onClick={handleShare}
              className="flex flex-col gap-2 h-auto py-6"
              variant="outline"
            >
              <Share2 className="w-8 h-8" />
              <span>Share</span>
            </Button>
            <Button
              onClick={handleCopyLink}
              className="flex flex-col gap-2 h-auto py-6"
              variant="outline"
            >
              <LinkIcon className="w-8 h-8" />
              <span>Copy Link</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Exportable Content */}
      <div ref={contentRef}>
        <Card className="border-2">
          <CardHeader className="bg-gradient-to-r from-blue-600 to-purple-600 text-white">
            <CardTitle className="text-2xl">Air Quality Report</CardTitle>
            <CardDescription className="text-blue-100">
              {selectedCity}, Nepal - {new Date().toLocaleDateString()}
            </CardDescription>
          </CardHeader>
          <CardContent className="pt-6">
            {/* Current AQI */}
            <div className="text-center mb-8">
              <div className="text-gray-600 mb-2">Current Air Quality Index</div>
              <div
                className="text-7xl font-bold mb-2"
                style={{ color: getAQIColor(currentData?.aqi || 0) }}
              >
                {currentData?.aqi || 'N/A'}
              </div>
              <div className="text-2xl font-semibold text-gray-700">
                {getAQILevel(currentData?.aqi || 0)}
              </div>
            </div>

            {/* Weather Conditions */}
            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600">Temperature</div>
                <div className="text-2xl font-bold">{currentData?.temperature?.toFixed(1) || 'N/A'}°C</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600">Humidity</div>
                <div className="text-2xl font-bold">{currentData?.humidity || 'N/A'}%</div>
              </div>
              <div className="text-center p-4 bg-gray-50 rounded-lg">
                <div className="text-sm text-gray-600">Wind Speed</div>
                <div className="text-2xl font-bold">{currentData?.windSpeed?.toFixed(1) || 'N/A'} m/s</div>
              </div>
            </div>

            {/* Health Recommendations */}
            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold mb-2">Health Recommendations</h3>
              <ul className="text-sm space-y-1 text-gray-700">
                {(currentData?.aqi || 0) <= 50 && (
                  <li>✅ Air quality is excellent. Perfect for outdoor activities!</li>
                )}
                {(currentData?.aqi || 0) > 50 && (currentData?.aqi || 0) <= 100 && (
                  <li>⚠️ Air quality is acceptable. Sensitive individuals should consider limiting prolonged outdoor exertion.</li>
                )}
                {(currentData?.aqi || 0) > 100 && (currentData?.aqi || 0) <= 150 && (
                  <li>⚠️ Unhealthy for sensitive groups. General public should limit prolonged outdoor exertion.</li>
                )}
                {(currentData?.aqi || 0) > 150 && (
                  <li>🚨 Air quality is unhealthy. Everyone should avoid prolonged outdoor exertion.</li>
                )}
              </ul>
            </div>

            {/* Footer */}
            <div className="mt-6 pt-6 border-t text-center text-sm text-gray-500">
              <p>Generated by Air Quality Predictor Nepal</p>
              <p className="mt-1">Data source: OpenAQ, OpenWeatherMap</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
