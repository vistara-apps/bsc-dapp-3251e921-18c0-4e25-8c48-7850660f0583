import { AppShell } from '@/components/AppShell';
import { DataGrid } from '@/components/DataGrid';
import { mockTokens } from '@/lib/mockData';
import { ChartBarIcon } from '@heroicons/react/24/solid';

export default function ScoresPage() {
  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <ChartBarIcon className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">100x Token Scores</h1>
              <p className="text-text-muted">AI-powered analysis of BEP20 tokens on BSC</p>
            </div>
          </div>
        </div>

        <div className="bg-surface p-6 rounded-lg border border-gray-800 mb-8">
          <h2 className="text-xl font-semibold mb-4">How Scoring Works</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="font-semibold text-primary mb-2">On-Chain Metrics</h3>
              <p className="text-sm text-text-muted">
                Liquidity depth, holder distribution, transaction volume, and smart contract interactions
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-accent mb-2">Tokenomics Analysis</h3>
              <p className="text-sm text-text-muted">
                Supply dynamics, vesting schedules, distribution fairness, and governance structure
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-success mb-2">Community Sentiment</h3>
              <p className="text-sm text-text-muted">
                Social media engagement, developer activity, community growth, and market sentiment
              </p>
            </div>
          </div>
        </div>

        <DataGrid tokens={mockTokens} variant="sortable" />
      </div>
    </AppShell>
  );
}
