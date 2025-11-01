'use client';

import { ArrowUpIcon, ArrowDownIcon } from '@heroicons/react/24/solid';
import Link from 'next/link';

interface Token {
  address: string;
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: number;
  score: number;
  volume24h: number;
}

interface TokenCardProps {
  token: Token;
  variant?: 'default' | 'compact';
}

export function TokenCard({ token, variant = 'default' }: TokenCardProps) {
  const isPositive = token.change24h >= 0;
  const scoreColor = 
    token.score >= 80 ? 'text-success' :
    token.score >= 60 ? 'text-accent' :
    token.score >= 40 ? 'text-warning' :
    'text-text-muted';

  return (
    <Link href={`/token/${token.address}`}>
      <div className="bg-surface p-6 rounded-lg border border-gray-800 card-glow cursor-pointer group">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-semibold group-hover:text-primary transition-colors">
              {token.name}
            </h3>
            <p className="text-sm text-text-muted">{token.symbol}</p>
          </div>
          
          <div className={`text-2xl font-bold ${scoreColor}`}>
            {token.score}
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm text-text-muted">Price</span>
            <span className="text-sm font-medium">${token.price.toFixed(6)}</span>
          </div>

          <div className="flex items-center justify-between">
            <span className="text-sm text-text-muted">24h Change</span>
            <div className={`flex items-center gap-1 text-sm font-medium ${
              isPositive ? 'text-success' : 'text-danger'
            }`}>
              {isPositive ? (
                <ArrowUpIcon className="w-3 h-3" />
              ) : (
                <ArrowDownIcon className="w-3 h-3" />
              )}
              {Math.abs(token.change24h).toFixed(2)}%
            </div>
          </div>

          {variant === 'default' && (
            <>
              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Market Cap</span>
                <span className="text-sm font-medium">
                  ${(token.marketCap / 1000000).toFixed(2)}M
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-text-muted">Volume 24h</span>
                <span className="text-sm font-medium">
                  ${(token.volume24h / 1000000).toFixed(2)}M
                </span>
              </div>
            </>
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-gray-800">
          <div className="flex items-center justify-between text-xs">
            <span className="text-text-muted">100x Potential</span>
            <div className="flex-1 mx-3 bg-gray-800 rounded-full h-2 overflow-hidden">
              <div 
                className={`h-full rounded-full ${
                  token.score >= 80 ? 'bg-success' :
                  token.score >= 60 ? 'bg-accent' :
                  token.score >= 40 ? 'bg-warning' :
                  'bg-gray-600'
                }`}
                style={{ width: `${token.score}%` }}
              />
            </div>
            <span className={`font-medium ${scoreColor}`}>{token.score}/100</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
