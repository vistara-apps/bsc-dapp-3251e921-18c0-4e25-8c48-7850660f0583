'use client';

import { SparklesIcon, ChartBarIcon, BoltIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />
      
      <div className="max-w-7xl mx-auto px-6 py-24 relative">
        <div className="text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-surface rounded-full border border-primary/20 mb-8">
            <SparklesIcon className="w-4 h-4 text-primary" />
            <span className="text-sm text-text-muted">AI-Powered BSC Analytics</span>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            Discover <span className="text-gradient">100x Gems</span> on BSC
          </h1>
          
          <p className="text-xl text-text-muted mb-12 leading-relaxed">
            Leverage AI-driven insights to identify high-potential BEP20 tokens, 
            automate portfolio rebalancing, and stay ahead of market trends.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/scores"
              className="px-8 py-4 bg-gradient-to-r from-primary to-accent text-bg font-semibold rounded-lg hover:shadow-hover transition-all duration-base"
            >
              Explore 100x Scores
            </Link>
            <Link 
              href="/vaults"
              className="px-8 py-4 bg-surface border border-primary/20 text-text-light font-semibold rounded-lg hover:border-primary/40 transition-all duration-base"
            >
              Create Vault
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            <div className="bg-surface p-6 rounded-lg border border-gray-800 card-glow">
              <ChartBarIcon className="w-8 h-8 text-primary mb-4" />
              <h3 className="text-lg font-semibold mb-2">AI Scoring</h3>
              <p className="text-sm text-text-muted">
                Data-driven 100x potential scores for every BEP20 token
              </p>
            </div>
            
            <div className="bg-surface p-6 rounded-lg border border-gray-800 card-glow">
              <BoltIcon className="w-8 h-8 text-accent mb-4" />
              <h3 className="text-lg font-semibold mb-2">Real-Time Alerts</h3>
              <p className="text-sm text-text-muted">
                Instant notifications for trends and anomalies
              </p>
            </div>
            
            <div className="bg-surface p-6 rounded-lg border border-gray-800 card-glow">
              <SparklesIcon className="w-8 h-8 text-success mb-4" />
              <h3 className="text-lg font-semibold mb-2">Auto Rebalancing</h3>
              <p className="text-sm text-text-muted">
                Smart vaults that optimize your portfolio automatically
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
