'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import Link from 'next/link';
import { ChartBarIcon, BellIcon, CubeIcon, BeakerIcon } from '@heroicons/react/24/solid';

interface HeaderProps {
  variant?: 'default' | 'minimal';
}

export function Header({ variant = 'default' }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-surface/80 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
              <ChartBarIcon className="w-5 h-5 text-bg" />
            </div>
            <span className="text-xl font-bold text-gradient">AlphaBeacon</span>
          </Link>

          {variant === 'default' && (
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/scores" className="text-sm text-text-muted hover:text-text-light transition-colors duration-base flex items-center gap-2">
                <ChartBarIcon className="w-4 h-4" />
                100x Scores
              </Link>
              <Link href="/trends" className="text-sm text-text-muted hover:text-text-light transition-colors duration-base flex items-center gap-2">
                <BellIcon className="w-4 h-4" />
                Trends & Alerts
              </Link>
              <Link href="/vaults" className="text-sm text-text-muted hover:text-text-light transition-colors duration-base flex items-center gap-2">
                <CubeIcon className="w-4 h-4" />
                Vaults
              </Link>
              <Link href="/simulator" className="text-sm text-text-muted hover:text-text-light transition-colors duration-base flex items-center gap-2">
                <BeakerIcon className="w-4 h-4" />
                Simulator
              </Link>
            </nav>
          )}

          <div className="flex items-center gap-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}
