import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Bell, BellOff, Mail, Smartphone, Check } from 'lucide-react';
import { trpc } from '@/lib/trpc';
import { toast } from 'sonner';

/**
 * Real-Time Alerts System Component
 * Configure and manage AQI alert notifications
 */
export default function AlertsManager() {
  const [selectedCity, setSelectedCity] = useState('Kathmandu');
  const [threshold, setThreshold] = useState(150);
  const [notifyEmail, setNotifyEmail] = useState(false);
  const [notifyPush, setNotifyPush] = useState(true);

  const cities = ['Kathmandu', 'Pokhara', 'Lalitpur', 'Bhaktapur', 'Biratnagar'];

  // Fetch user's alerts
  const { data: alerts, refetch } = trpc.alerts.list.useQuery();

  // Fetch recent alert history
  const { data: history } = trpc.alerts.history.useQuery({ limit: 10 });

  // Create alert mutation
  const createAlertMutation = trpc.alerts.create.useMutation({
    onSuccess: () => {
      toast.success('Alert configured successfully!');
      refetch();
    },
    onError: (error) => {
      toast.error(`Failed to create alert: ${error.message}`);
    },
  });

  // Delete alert mutation
  const deleteAlertMutation = trpc.alerts.delete.useMutation({
    onSuccess: () => {
      toast.success('Alert deleted');
      refetch();
    },
  });

  // Toggle alert mutation
  const toggleAlertMutation = trpc.alerts.toggle.useMutation({
    onSuccess: () => {
      refetch();
    },
  });

  const handleCreateAlert = () => {
    createAlertMutation.mutate({
      city: selectedCity,
      aqiLevel: threshold,
      message: `Alert when AQI exceeds ${threshold} in ${selectedCity}`,
      notificationType: notifyEmail ? 'email' as const : 'browser' as const,
    });
  };

  const getThresholdLevel = (threshold: number) => {
    if (threshold <= 50) return { label: 'Good', color: 'text-green-600' };
    if (threshold <= 100) return { label: 'Moderate', color: 'text-yellow-600' };
    if (threshold <= 150) return { label: 'Unhealthy for Sensitive', color: 'text-orange-600' };
    if (threshold <= 200) return { label: 'Unhealthy', color: 'text-red-600' };
    return { label: 'Very Unhealthy', color: 'text-purple-600' };
  };

  const thresholdInfo = getThresholdLevel(threshold);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Alert System</h2>
        <p className="text-gray-500">Get notified when air quality crosses your thresholds</p>
      </div>

      {/* Create Alert */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Create New Alert
          </CardTitle>
          <CardDescription>Set up notifications for a city</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">City</label>
              <Select value={selectedCity} onValueChange={setSelectedCity}>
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
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">
                Alert Threshold: <span className={thresholdInfo.color}>{threshold}</span>
              </label>
              <Input
                type="range"
                min="50"
                max="300"
                step="10"
                value={threshold}
                onChange={(e) => setThreshold(Number(e.target.value))}
                className="w-full"
              />
              <p className="text-xs text-gray-500">
                Alert when AQI exceeds {threshold} ({thresholdInfo.label})
              </p>
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-gray-600" />
                <span className="text-sm">Email notifications</span>
              </div>
              <Switch checked={notifyEmail} onCheckedChange={setNotifyEmail} />
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-gray-600" />
                <span className="text-sm">Push notifications</span>
              </div>
              <Switch checked={notifyPush} onCheckedChange={setNotifyPush} />
            </div>
          </div>

          <Button
            onClick={handleCreateAlert}
            disabled={createAlertMutation.isPending}
            className="w-full"
          >
            {createAlertMutation.isPending ? 'Creating...' : 'Create Alert'}
          </Button>
        </CardContent>
      </Card>

      {/* Active Alerts */}
      <Card>
        <CardHeader>
          <CardTitle>Your Alerts</CardTitle>
          <CardDescription>Manage your active alert configurations</CardDescription>
        </CardHeader>
        <CardContent>
          {!alerts || alerts.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No alerts configured yet. Create one above!
            </div>
          ) : (
            <div className="space-y-3">
              {alerts.map((alert: any) => {
                const info = getThresholdLevel(alert.threshold);
                return (
                  <div
                    key={alert.id}
                    className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`p-2 rounded-lg ${alert.enabled ? 'bg-blue-100' : 'bg-gray-100'}`}>
                        {alert.enabled ? (
                          <Bell className="w-5 h-5 text-blue-600" />
                        ) : (
                          <BellOff className="w-5 h-5 text-gray-400" />
                        )}
                      </div>
                      <div>
                        <div className="font-semibold">{alert.city}</div>
                        <div className="text-sm text-gray-600">
                          Threshold: <span className={info.color}>{alert.threshold}</span> ({info.label})
                        </div>
                        <div className="flex gap-2 mt-1">
                          {alert.notifyEmail && (
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">Email</span>
                          )}
                          {alert.notifyPush && (
                            <span className="text-xs bg-gray-100 px-2 py-1 rounded">Push</span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Switch
                        checked={alert.enabled}
                        onCheckedChange={() => toggleAlertMutation.mutate({ id: alert.id })}
                      />
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => deleteAlertMutation.mutate({ id: alert.id })}
                      >
                        Delete
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Alert History */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Alerts</CardTitle>
          <CardDescription>Your notification history</CardDescription>
        </CardHeader>
        <CardContent>
          {!history || history.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No alerts triggered yet
            </div>
          ) : (
            <div className="space-y-2">
              {history.map((item: any) => (
                <div
                  key={item.id}
                  className="flex items-start gap-3 p-3 border rounded-lg hover:bg-gray-50"
                >
                  <div className={`p-2 rounded-lg ${item.read ? 'bg-gray-100' : 'bg-red-100'}`}>
                    <Bell className={`w-4 h-4 ${item.read ? 'text-gray-400' : 'text-red-600'}`} />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="font-semibold">{item.city}</div>
                      <div className="text-xs text-gray-500">
                        {new Date(item.createdAt).toLocaleString()}
                      </div>
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{item.message}</div>
                    <div className="text-xs text-gray-500 mt-1">AQI: {item.aqiLevel}</div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
