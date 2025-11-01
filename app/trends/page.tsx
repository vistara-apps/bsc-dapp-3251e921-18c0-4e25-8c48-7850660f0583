import { AppShell } from '@/components/AppShell';
import { Alert } from '@/components/Alert';
import { mockTrends, mockAnomalies } from '@/lib/mockData';
import { BellIcon, FireIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';

export default function TrendsPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <BellIcon className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Trends & Alerts</h1>
              <p className="text-text-muted">Real-time market intelligence powered by AI</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-6">
              <FireIcon className="w-6 h-6 text-accent" />
              <h2 className="text-2xl font-semibold">Emerging Trends</h2>
            </div>
            <div className="space-y-4">
              {mockTrends.map((trend) => (
                <div key={trend.id} className="bg-surface p-6 rounded-lg border border-gray-800">
                  <div className="flex items-start justify-between mb-3">
                    <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-semibold rounded-full">
                      {trend.trendType}
                    </span>
                    <span className="text-sm text-text-muted">
                      Strength: {(trend.strength * 100).toFixed(0)}%
                    </span>
                  </div>
                  <h3 className="font-semibold mb-2">{trend.description}</h3>
                  <p className="text-sm text-text-muted">
                    {trend.relatedTokens.length} tokens affected
                  </p>
                  <div className="mt-3 flex-1 bg-gray-800 rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-accent rounded-full"
                      style={{ width: `${trend.strength * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-6">
              <ExclamationTriangleIcon className="w-6 h-6 text-warning" />
              <h2 className="text-2xl font-semibold">Anomaly Detection</h2>
            </div>
            <div className="space-y-4">
              {mockAnomalies.map((anomaly) => (
                <Alert
                  key={anomaly.id}
                  variant={
                    anomaly.severity === 'high' ? 'error' :
                    anomaly.severity === 'medium' ? 'warning' : 'info'
                  }
                  title={anomaly.anomalyType.replace(/([A-Z])/g, ' $1').trim()}
                  message={`Severity: ${anomaly.severity} | Token: ${anomaly.tokenAddress.substring(0, 10)}...${anomaly.tokenAddress.substring(anomaly.tokenAddress.length - 8)}`}
                />
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 bg-surface p-8 rounded-lg border border-gray-800">
          <h2 className="text-2xl font-semibold mb-4">Configure Alerts</h2>
          <p className="text-text-muted mb-6">
            Set up custom alerts to stay informed about market movements that matter to you
          </p>
          <button className="px-6 py-3 bg-gradient-to-r from-primary to-accent text-bg font-semibold rounded-lg hover:shadow-hover transition-all duration-base">
            Configure Alert Preferences
          </button>
        </div>
      </div>
    </AppShell>
  );
}
