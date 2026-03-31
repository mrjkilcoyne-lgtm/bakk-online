import BuddyGate from '@/components/buddy/BuddyGate';

export const metadata = {
  title: 'Buddy Matching | BACK Online',
  description: 'Get matched with a buddy in your destination country. No BACKer spends their first weekend alone.',
};

export default function BuddyPage() {
  return (
    <section className="min-h-screen">
      {/* Navy deep header with dot pattern */}
      <div className="bg-navy-deep relative overflow-hidden pt-24 pb-16 px-6">
        {/* Dot pattern */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'radial-gradient(circle, #C8A951 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        <div className="relative max-w-2xl mx-auto text-center mb-8">
          <span className="inline-block text-xs font-semibold tracking-widest text-gold uppercase mb-3">
            Buddy System
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-stone mb-3">
            Never Arrive Alone
          </h1>
          <p className="text-stone/70 text-lg">
            We match you with someone who has already settled in your destination city.
            A friendly face, local tips, and someone to grab a coffee with on day one.
          </p>
        </div>
      </div>

      {/* BuddyGate card */}
      <div className="bg-stone px-6 pb-16 -mt-4">
        <div className="max-w-2xl mx-auto">
          <BuddyGate />
        </div>
      </div>
    </section>
  );
}
