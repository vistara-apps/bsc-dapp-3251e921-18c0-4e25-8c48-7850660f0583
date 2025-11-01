'use client';

import { CubeIcon, BeakerIcon, BoltIcon, ShieldCheckIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

export function FeaturesSection() {
  const features = [
    {
      icon: CubeIcon,
      title: 'Dynamic Rebalancing Vaults',
      description: 'Automated portfolio optimization with smart contract-based strategies',
      link: '/vaults',
      color: 'text-primary',
    },
    {
      icon: BeakerIcon,
      title: 'Scenario Modeling',
      description: 'Test your strategies under various market conditions risk-free',
      link: '/simulator',
      color: 'text-accent',
    },
    {
      icon: BoltIcon,
      title: 'Real-Time Alerts',
      description: 'Never miss emerging trends or critical market movements',
      link: '/trends',
      color: 'text-warning',
    },
    {
      icon: ShieldCheckIcon,
      title: 'Risk Analysis',
      description: 'Comprehensive risk assessment for every investment decision',
      link: '/scores',
      color: 'text-success',
    },
  ];

  return (
    <section className="max-w-7xl mx-auto px-6 py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl font-bold mb-4">Powerful Features for Alpha Seekers</h2>
        <p className="text-text-muted max-w-2xl mx-auto">
          Everything you need to identify, analyze, and capitalize on high-potential opportunities in the BSC ecosystem
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {features.map((feature) => {
          const Icon = feature.icon;
          return (
            <Link
              key={feature.title}
              href={feature.link}
              className="bg-surface p-8 rounded-lg border border-gray-800 card-glow group"
            >
              <Icon className={`w-12 h-12 ${feature.color} mb-4 group-hover:scale-110 transition-transform duration-base`} />
              <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                {feature.title}
              </h3>
              <p className="text-text-muted">
                {feature.description}
              </p>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
