import Hero from '@/components/landing/Hero';
import StatsCounter from '@/components/landing/StatsCounter';
import MissionCards from '@/components/landing/MissionCards';
import FeaturesGrid from '@/components/landing/FeaturesGrid';

export default function HomePage() {
  return (
    <main>
      <Hero />
      <StatsCounter />
      <MissionCards />
      <FeaturesGrid />

      {/* Footer */}
      <footer className="bg-navy-deep py-12 text-center">
        <p className="text-stone text-sm">
          BACK Online Ltd | No one moves alone | &copy; 2026
        </p>
      </footer>
    </main>
  );
}
