import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-surface border-t border-gray-800 mt-24">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-lg font-bold text-gradient mb-4">AlphaBeacon</h3>
            <p className="text-sm text-text-muted">
              AI-Driven Crypto Insights for 100x Potential on BSC
            </p>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-4">Features</h4>
            <ul className="space-y-2">
              <li><Link href="/scores" className="text-sm text-text-muted hover:text-primary transition-colors">100x Scores</Link></li>
              <li><Link href="/trends" className="text-sm text-text-muted hover:text-primary transition-colors">Trend Detection</Link></li>
              <li><Link href="/vaults" className="text-sm text-text-muted hover:text-primary transition-colors">Auto Rebalancing</Link></li>
              <li><Link href="/simulator" className="text-sm text-text-muted hover:text-primary transition-colors">Scenario Modeling</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li><Link href="/docs" className="text-sm text-text-muted hover:text-primary transition-colors">Documentation</Link></li>
              <li><Link href="/api" className="text-sm text-text-muted hover:text-primary transition-colors">API</Link></li>
              <li><a href="https://docs.bnbchain.org" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-primary transition-colors">BSC Docs</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="text-sm font-semibold mb-4">Community</h4>
            <ul className="space-y-2">
              <li><a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-primary transition-colors">Twitter</a></li>
              <li><a href="https://t.me" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-primary transition-colors">Telegram</a></li>
              <li><a href="https://discord.com" target="_blank" rel="noopener noreferrer" className="text-sm text-text-muted hover:text-primary transition-colors">Discord</a></li>
            </ul>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-gray-800 text-center">
          <p className="text-sm text-text-muted">
            © 2024 AlphaBeacon. Built on Binance Smart Chain.
          </p>
        </div>
      </div>
    </footer>
  );
}
