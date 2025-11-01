'use client';

import { AppShell } from '@/components/AppShell';
import { CubeIcon, PlusIcon } from '@heroicons/react/24/solid';
import { useState } from 'react';
import { useAccount } from 'wagmi';
import { SubscriptionModal } from '@/components/SubscriptionModal';

export default function VaultsPage() {
  const { address, isConnected } = useAccount();
  const [showSubscriptionModal, setShowSubscriptionModal] = useState(false);

  const handleCreateVault = () => {
    if (!isConnected) {
      alert('Please connect your wallet first');
      return;
    }
    setShowSubscriptionModal(true);
  };

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <CubeIcon className="w-6 h-6 text-bg" />
            </div>
            <div>
              <h1 className="text-4xl font-bold">Dynamic Rebalancing Vaults</h1>
              <p className="text-text-muted">Automated portfolio optimization on BSC</p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="bg-surface p-6 rounded-lg border border-gray-800">
            <h3 className="text-lg font-semibold mb-2">Total Value Locked</h3>
            <p className="text-3xl font-bold text-primary">$0.00</p>
            <p className="text-sm text-text-muted mt-2">Across all vaults</p>
          </div>
          
          <div className="bg-surface p-6 rounded-lg border border-gray-800">
            <h3 className="text-lg font-semibold mb-2">Active Vaults</h3>
            <p className="text-3xl font-bold text-accent">0</p>
            <p className="text-sm text-text-muted mt-2">Currently running</p>
          </div>
          
          <div className="bg-surface p-6 rounded-lg border border-gray-800">
            <h3 className="text-lg font-semibold mb-2">Avg. Performance</h3>
            <p className="text-3xl font-bold text-success">+0.00%</p>
            <p className="text-sm text-text-muted mt-2">30-day average</p>
          </div>
        </div>

        <div className="bg-surface p-8 rounded-lg border border-gray-800 mb-8">
          <h2 className="text-2xl font-semibold mb-4">How Vaults Work</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mb-3">
                <span className="text-primary font-bold">1</span>
              </div>
              <h3 className="font-semibold mb-2">Select Tokens</h3>
              <p className="text-sm text-text-muted">
                Choose high-potential BEP20 tokens based on AI scores
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mb-3">
                <span className="text-accent font-bold">2</span>
              </div>
              <h3 className="font-semibold mb-2">Set Strategy</h3>
              <p className="text-sm text-text-muted">
                Define allocation percentages and rebalancing frequency
              </p>
            </div>
            <div>
              <div className="w-10 h-10 bg-success/20 rounded-lg flex items-center justify-center mb-3">
                <span className="text-success font-bold">3</span>
              </div>
              <h3 className="font-semibold mb-2">Auto-Optimize</h3>
              <p className="text-sm text-text-muted">
                Smart contracts automatically rebalance based on market conditions
              </p>
            </div>
          </div>
        </div>

        <div className="text-center">
          <button
            onClick={handleCreateVault}
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary to-accent text-bg font-semibold rounded-lg hover:shadow-hover transition-all duration-base"
          >
            <PlusIcon className="w-5 h-5" />
            Create New Vault
          </button>
          <p className="text-sm text-text-muted mt-4">
            Premium feature - Subscription required
          </p>
        </div>

        {showSubscriptionModal && (
          <SubscriptionModal onClose={() => setShowSubscriptionModal(false)} />
        )}
      </div>
    </AppShell>
  );
}
