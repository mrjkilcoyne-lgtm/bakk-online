import Link from 'next/link';
import OnboardingFlow from '@/components/onboarding/OnboardingFlow';

export const dynamic = 'force-dynamic';

export default function OnboardingPage() {
  return (
    <div className="min-h-screen bg-[#1B2A4A] flex flex-col items-center pt-24 px-4 pb-12">
      <Link
        href="/"
        className="text-[#C8A951] text-2xl tracking-wide mb-10"
        style={{ fontFamily: 'Georgia, serif' }}
      >
        BACK
      </Link>

      <h1
        className="text-3xl text-[#F5F2ED] mb-10"
        style={{ fontFamily: 'Georgia, serif' }}
      >
        Let&apos;s Get You Set Up
      </h1>

      <div className="w-full max-w-lg mx-auto">
        <OnboardingFlow />
      </div>
    </div>
  );
}
