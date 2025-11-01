import { AppShell } from '@/components/AppShell';
import { HeroSection } from '@/components/HeroSection';
import { TokenScoresSection } from '@/components/TokenScoresSection';
import { TrendsSection } from '@/components/TrendsSection';
import { FeaturesSection } from '@/components/FeaturesSection';

export default function Home() {
  return (
    <AppShell>
      <HeroSection />
      <TokenScoresSection />
      <TrendsSection />
      <FeaturesSection />
    </AppShell>
  );
}
