'use client';

import { Alert } from './Alert';
import { mockTrends, mockAnomalies } from '@/lib/mockData';
import { FireIcon, ExclamationTriangleIcon } from '@heroicons/react/24/solid';

export function TrendsSection() {
  return (
    <section className="max-w-7xl mx-auto px-6 py-16 bg-surface/30">
      <div className="mb-8">
        <h2 className="text-3xl font-bold mb-2">Market Intelligence</h2>
        <p className="text-text-muted">Real-time trends and anomalies detected by AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <FireIcon className="w-5 h-5 text-accent" />
            <h3 className="text-xl font-semibold">Emerging Trends</h3>
          </div>
          <div className="space-y-3">
            {mockTrends.map((trend) => (
              <Alert
                key={trend.id}
                variant="info"
                title={trend.description}
                message={`Strength: ${(trend.strength * 100).toFixed(0)}% | ${trend.relatedTokens.length} tokens affected`}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center gap-2 mb-4">
            <ExclamationTriangleIcon className="w-5 h-5 text-warning" />
            <h3 className="text-xl font-semibold">Recent Anomalies</h3>
          </div>
          <div className="space-y-3">
            {mockAnomalies.map((anomaly) => (
              <Alert
                key={anomaly.id}
                variant={anomaly.severity === 'high' ? 'error' : anomaly.severity === 'medium' ? 'warning' : 'info'}
                title={anomaly.anomalyType.replace(/([A-Z])/g, ' $1').trim()}
                message={`Severity: ${anomaly.severity} | Token: ${anomaly.tokenAddress.substring(0, 10)}...`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
