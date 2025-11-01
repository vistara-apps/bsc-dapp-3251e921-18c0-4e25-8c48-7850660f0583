'use client';

import { useState } from 'react';
import { ArrowUpIcon, ArrowDownIcon, ChevronUpIcon, ChevronDownIcon } from '@heroicons/react/24/solid';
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

interface DataGridProps {
  tokens: Token[];
  variant?: 'default' | 'searchable' | 'sortable';
}

type SortField = 'name' | 'price' | 'change24h' | 'marketCap' | 'score' | 'volume24h';
type SortDirection = 'asc' | 'desc';

export function DataGrid({ tokens, variant = 'default' }: DataGridProps) {
  const [sortField, setSortField] = useState<SortField>('score');
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');
  const [searchTerm, setSearchTerm] = useState('');

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDirection('desc');
    }
  };

  const filteredTokens = tokens.filter(token =>
    token.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    token.symbol.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sortedTokens = [...filteredTokens].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];
    const multiplier = sortDirection === 'asc' ? 1 : -1;
    
    if (typeof aValue === 'string' && typeof bValue === 'string') {
      return aValue.localeCompare(bValue) * multiplier;
    }
    return ((aValue as number) - (bValue as number)) * multiplier;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) return null;
    return sortDirection === 'asc' ? (
      <ChevronUpIcon className="w-4 h-4" />
    ) : (
      <ChevronDownIcon className="w-4 h-4" />
    );
  };

  return (
    <div className="bg-surface rounded-lg border border-gray-800 overflow-hidden">
      {variant === 'searchable' && (
        <div className="p-4 border-b border-gray-800">
          <input
            type="text"
            placeholder="Search tokens..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 bg-bg border border-gray-800 rounded-lg text-text-light placeholder-text-muted focus:outline-none focus:border-primary transition-colors"
          />
        </div>
      )}

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-bg/50">
            <tr>
              <th 
                className="px-6 py-4 text-left text-xs font-semibold text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-light transition-colors"
                onClick={() => handleSort('name')}
              >
                <div className="flex items-center gap-2">
                  Token
                  <SortIcon field="name" />
                </div>
              </th>
              <th 
                className="px-6 py-4 text-right text-xs font-semibold text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-light transition-colors"
                onClick={() => handleSort('score')}
              >
                <div className="flex items-center justify-end gap-2">
                  Score
                  <SortIcon field="score" />
                </div>
              </th>
              <th 
                className="px-6 py-4 text-right text-xs font-semibold text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-light transition-colors"
                onClick={() => handleSort('price')}
              >
                <div className="flex items-center justify-end gap-2">
                  Price
                  <SortIcon field="price" />
                </div>
              </th>
              <th 
                className="px-6 py-4 text-right text-xs font-semibold text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-light transition-colors"
                onClick={() => handleSort('change24h')}
              >
                <div className="flex items-center justify-end gap-2">
                  24h
                  <SortIcon field="change24h" />
                </div>
              </th>
              <th 
                className="px-6 py-4 text-right text-xs font-semibold text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-light transition-colors"
                onClick={() => handleSort('marketCap')}
              >
                <div className="flex items-center justify-end gap-2">
                  Market Cap
                  <SortIcon field="marketCap" />
                </div>
              </th>
              <th 
                className="px-6 py-4 text-right text-xs font-semibold text-text-muted uppercase tracking-wider cursor-pointer hover:text-text-light transition-colors"
                onClick={() => handleSort('volume24h')}
              >
                <div className="flex items-center justify-end gap-2">
                  Volume
                  <SortIcon field="volume24h" />
                </div>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-800">
            {sortedTokens.map((token) => {
              const isPositive = token.change24h >= 0;
              const scoreColor = 
                token.score >= 80 ? 'text-success' :
                token.score >= 60 ? 'text-accent' :
                token.score >= 40 ? 'text-warning' :
                'text-text-muted';

              return (
                <tr key={token.address} className="hover:bg-bg/50 transition-colors">
                  <td className="px-6 py-4">
                    <Link href={`/token/${token.address}`} className="flex items-center gap-3 group">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary/20 to-accent/20 rounded-full flex items-center justify-center">
                        <span className="text-sm font-bold text-primary">
                          {token.symbol.substring(0, 2)}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium group-hover:text-primary transition-colors">
                          {token.name}
                        </div>
                        <div className="text-sm text-text-muted">{token.symbol}</div>
                      </div>
                    </Link>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className={`text-lg font-bold ${scoreColor}`}>
                      {token.score}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-medium">
                    ${token.price.toFixed(6)}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className={`flex items-center justify-end gap-1 font-medium ${
                      isPositive ? 'text-success' : 'text-danger'
                    }`}>
                      {isPositive ? (
                        <ArrowUpIcon className="w-3 h-3" />
                      ) : (
                        <ArrowDownIcon className="w-3 h-3" />
                      )}
                      {Math.abs(token.change24h).toFixed(2)}%
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-medium">
                    ${(token.marketCap / 1000000).toFixed(2)}M
                  </td>
                  <td className="px-6 py-4 text-right font-medium">
                    ${(token.volume24h / 1000000).toFixed(2)}M
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
