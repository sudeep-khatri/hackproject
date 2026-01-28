import React, { useState } from 'react';
import { trpc } from '@/lib/trpc';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertCircle, MapPin, ThumbsUp, Clock } from 'lucide-react';
import { toast } from 'sonner';

/**
 * Community Reports Component
 * Displays pollution reports from community and allows users to submit new reports
 */
export default function CommunityReports() {
  const [latitude, setLatitude] = useState('27.7172');
  const [longitude, setLongitude] = useState('85.324');
  const [radiusKm, setRadiusKm] = useState('10');
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    city: 'Kathmandu',
    roadAddress: '',
    latitude: 27.7172,
    longitude: 85.324,
    description: '',
    pollutionType: 'smoke',
    severity: '3',
  });

  // Fetch reports
  const { data: reports, isLoading, refetch } = trpc.reports.list.useQuery({
    latitude: parseFloat(latitude),
    longitude: parseFloat(longitude),
    radiusKm: parseFloat(radiusKm),
  });

  // Fetch statistics
  const { data: stats } = trpc.reports.statistics.useQuery();

  // Create report mutation
  const createReportMutation = trpc.reports.create.useMutation({
    onSuccess: () => {
      toast.success('Report submitted successfully!');
      setShowForm(false);
      setFormData({
        city: 'Kathmandu',
        roadAddress: '',
        latitude: 27.7172,
        longitude: 85.324,
        description: '',
        pollutionType: 'smoke',
        severity: '3',
      });
      refetch();
    },
    onError: (error) => {
      toast.error(`Error: ${error.message}`);
    },
  });

  // Upvote mutation
  const upvoteMutation = trpc.reports.upvote.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  const handleSubmitReport = async () => {
    if (!formData.description.trim()) {
      toast.error('Please enter a description');
      return;
    }

    createReportMutation.mutate({
      city: formData.city,
      latitude: formData.latitude,
      longitude: formData.longitude,
      description: formData.description,
      pollutionType: formData.pollutionType as any,
      severity: parseInt(formData.severity),
    });
  };

  const getSeverityColor = (severity: number) => {
    if (severity <= 2) return 'bg-yellow-100 text-yellow-800';
    if (severity <= 3) return 'bg-orange-100 text-orange-800';
    return 'bg-red-100 text-red-800';
  };

  const getPollutionIcon = (type: string) => {
    const icons: Record<string, string> = {
      smoke: '💨',
      dust: '🌪️',
      industrial: '🏭',
      vehicle: '🚗',
      construction: '🏗️',
      burning: '🔥',
      other: '⚠️',
    };
    return icons[type] || '⚠️';
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Statistics Cards */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-600 mb-1">Total Reports</p>
              <p className="text-3xl font-bold text-slate-900">{stats.totalReports}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-600 mb-1">Total Upvotes</p>
              <p className="text-3xl font-bold text-blue-600">{stats.totalUpvotes}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-600 mb-1">High Severity</p>
              <p className="text-3xl font-bold text-red-600">{stats.severityDistribution.high}</p>
            </CardContent>
          </Card>
          <Card className="border-0 shadow-lg">
            <CardContent className="pt-6">
              <p className="text-sm text-slate-600 mb-1">Most Common</p>
              <p className="text-3xl font-bold text-orange-600">
                {Object.entries(stats.pollutionTypes).sort((a, b) => b[1] - a[1])[0]?.[0] || 'N/A'}
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Filter and Submit */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Latitude</label>
          <Input
            type="number"
            step="0.0001"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            placeholder="27.7172"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Longitude</label>
          <Input
            type="number"
            step="0.0001"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            placeholder="85.324"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Radius (km)</label>
          <Input
            type="number"
            value={radiusKm}
            onChange={(e) => setRadiusKm(e.target.value)}
            placeholder="10"
          />
        </div>
      </div>

      <Button onClick={() => refetch()} variant="outline" className="w-full">
        Search Reports
      </Button>

      {/* Submit Report Form */}
      {showForm && (
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle>Submit Pollution Report</CardTitle>
            <CardDescription>Help the community by reporting pollution incidents</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">City</label>
              <Input
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="Kathmandu"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Road Address</label>
              <Input
                value={formData.roadAddress}
                onChange={(e) => setFormData({ ...formData, roadAddress: e.target.value })}
                placeholder="e.g., Durbar Marg, Ring Road, etc."
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Latitude</label>
                <Input
                  type="number"
                  step="0.0001"
                  value={formData.latitude}
                  onChange={(e) => setFormData({ ...formData, latitude: parseFloat(e.target.value) })}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Longitude</label>
                <Input
                  type="number"
                  step="0.0001"
                  value={formData.longitude}
                  onChange={(e) => setFormData({ ...formData, longitude: parseFloat(e.target.value) })}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Pollution Type</label>
              <Select value={formData.pollutionType} onValueChange={(value) => setFormData({ ...formData, pollutionType: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="smoke">Smoke</SelectItem>
                  <SelectItem value="dust">Dust</SelectItem>
                  <SelectItem value="industrial">Industrial</SelectItem>
                  <SelectItem value="vehicle">Vehicle Emissions</SelectItem>
                  <SelectItem value="construction">Construction</SelectItem>
                  <SelectItem value="burning">Burning</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Severity (1-5)</label>
              <Select value={formData.severity} onValueChange={(value) => setFormData({ ...formData, severity: value })}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="1">1 - Very Low</SelectItem>
                  <SelectItem value="2">2 - Low</SelectItem>
                  <SelectItem value="3">3 - Medium</SelectItem>
                  <SelectItem value="4">4 - High</SelectItem>
                  <SelectItem value="5">5 - Very High</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
              <Textarea
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                placeholder="Describe the pollution incident..."
                rows={4}
              />
            </div>

            <div className="flex gap-2">
              <Button
                onClick={handleSubmitReport}
                disabled={createReportMutation.isPending}
                className="flex-1"
              >
                {createReportMutation.isPending ? 'Submitting...' : 'Submit Report'}
              </Button>
              <Button
                onClick={() => setShowForm(false)}
                variant="outline"
                className="flex-1"
              >
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {!showForm && (
        <Button onClick={() => setShowForm(true)} className="w-full" size="lg">
          + Submit Pollution Report
        </Button>
      )}

      {/* Reports List */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-slate-900">Community Reports</h2>

        {isLoading ? (
          <div className="text-center py-12">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
          </div>
        ) : reports && reports.length > 0 ? (
          reports.map((report) => (
            <Card key={report.id} className="border-0 shadow-lg">
              <CardContent className="pt-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-3 flex-1">
                    <span className="text-2xl">{getPollutionIcon(report.pollutionType)}</span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h3 className="font-semibold text-lg">{report.city}</h3>
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${getSeverityColor(report.severity)}`}>
                          Severity: {report.severity}/5
                        </span>
                      </div>
                      <p className="text-slate-700 mb-2">{report.description}</p>
                      <div className="flex items-center gap-4 text-sm text-slate-600">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-4 h-4" />
                          {Number(report.latitude).toFixed(4)}, {Number(report.longitude).toFixed(4)}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {new Date(report.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between pt-4 border-t">
                  <span className="text-sm text-slate-600">
                    Type: <span className="font-semibold capitalize">{report.pollutionType}</span>
                  </span>
                  <Button
                    onClick={() => upvoteMutation.mutate({ id: report.id })}
                    variant="outline"
                    size="sm"
                    className="flex items-center gap-2"
                  >
                    <ThumbsUp className="w-4 h-4" />
                    {report.upvotes || 0}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))
        ) : (
          <Card className="border-0 shadow-lg">
            <CardContent className="py-12 text-center">
              <p className="text-slate-600">No reports in this area. Be the first to report!</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
