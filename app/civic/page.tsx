import PostcodeLookup from '@/components/civic/PostcodeLookup';
import VoterEducation from '@/components/civic/VoterEducation';

export const metadata = {
  title: 'Civic Tools | BAKK Online',
  description: 'Find your MP, register to vote, and understand your democratic rights as a Commonwealth citizen in the UK.',
};

export default function CivicPage() {
  return (
    <section className="min-h-screen bg-stone pt-24 px-6 pb-16">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-10">
          <span className="inline-block text-xs font-semibold tracking-widest text-gold uppercase mb-3">
            Civic Tools
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-navy mb-3">
            Know Your Rights. Use Your Voice.
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl">
            Commonwealth citizens have democratic rights in the UK. Here's how to exercise them.
          </p>
        </div>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div>
            <h2 className="font-display text-xl font-semibold text-navy mb-4">
              Find Your Representatives
            </h2>
            <PostcodeLookup />
          </div>
          <div>
            <VoterEducation />
          </div>
        </div>
      </div>
    </section>
  );
}
