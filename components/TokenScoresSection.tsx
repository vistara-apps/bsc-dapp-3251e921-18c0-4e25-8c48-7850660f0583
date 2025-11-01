'use client';

import { useState } from 'react';
import { TokenCard } from './TokenCard';
import { DataGrid } from './DataGrid';
import { mockTokens } from '@/lib/mockData';

export function TokenScoresSection() {
  const [view, setView] = useState<'grid' | 'table'>('grid');

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl font-bold mb-2">Top 100x Opportunities</h2>
          <p className="text-text-muted">AI-scored BEP20 tokens with highest growth potential</p>
        </div>
        
        <div className="flex gap-2 bg-surface rounded-lg p-1">
          <button
            onClick={() => setView('grid')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === 'grid' 
                ? 'bg-primary text-bg' 
                : 'text-text-muted hover:text-text-light'
            }`}
          >
            Grid
          </button>
          <button
            onClick={() => setView('table')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
              view === 'table' 
                ? 'bg-primary text-bg' 
                : 'text-text-muted hover:text-text-light'
            }`}
          >
            Table
          </button>
        </div>
      </div>

      {view === 'grid' ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {mockTokens.slice(0, 6).map((token) => (
            <TokenCard key={token.address} token={token} variant="default" />
          ))}
        </div>
      ) : (
        <DataGrid tokens={mockTokens} variant="sortable" />
      )}
    </section>
  );
}
