import Link from 'next/link';
import { Heart, Users, Vote, Shield } from 'lucide-react';

export const metadata = {
  title: 'About | BACK Online',
  description: 'BACK was built to make moving between the UK, Canada, Australia, and New Zealand feel less like starting from zero.',
};

const values = [
  {
    icon: Heart,
    title: 'Practical Help',
    description:
      'Every guide, every tool, every feature exists to solve a real problem that movers face. No fluff, no filler — just the information you actually need.',
  },
  {
    icon: Users,
    title: 'Community Power',
    description:
      'The best advice comes from people who have done it. BACK connects you with others on the same journey so you never have to figure it out alone.',
  },
  {
    icon: Vote,
    title: 'Democratic Participation',
    description:
      'Commonwealth citizens have democratic rights that most do not know about. We help you understand and exercise them — wherever you land.',
  },
  {
    icon: Shield,
    title: 'No One Alone',
    description:
      'Moving countries is one of the hardest things a person can do. Our buddy system means nobody spends their first weekend without a friendly face.',
  },
];

export default function AboutPage() {
  return (
    <section className="min-h-screen bg-stone pt-24 px-6 pb-16">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-navy mb-6">
            About BACK
          </h1>
        </div>

        {/* Story */}
        <div className="prose prose-navy max-w-none mb-16">
          <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-8 space-y-4">
            <p className="text-gray-700 text-lg leading-relaxed">
              BACK was born from a simple observation: moving between the UK, Canada,
              Australia, and New Zealand — countries that share a language, a monarch,
              and deep cultural ties — should not mean starting from zero.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Yet that is exactly what happens. You arrive in a new country and discover
              that your credit history does not exist, your professional qualifications
              may not be recognised, you cannot get a phone contract without a local
              address, and nobody told you that as a Commonwealth citizen you can
              actually vote. The bureaucratic maze is real, and it is exhausting.
            </p>
            <p className="text-gray-700 leading-relaxed">
              BACK is the social infrastructure that should have existed decades ago.
              Settlement guides written by people who have been through it. A community
              of movers helping movers. Civic tools that unlock the democratic rights
              you already have. And a buddy system that makes sure nobody spends their
              first weekend alone in a new country.
            </p>
            <p className="text-gray-700 leading-relaxed">
              We are building this for every Commonwealth citizen who has ever stood
              in a foreign council office wondering why nobody told them how any of
              this works. You are not alone anymore.
            </p>
          </div>
        </div>

        {/* Team */}
        <div className="mb-16">
          <h2 className="font-display text-2xl font-semibold text-navy mb-6">
            The Team
          </h2>
          <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-full bg-navy text-stone flex items-center justify-center text-xl font-semibold flex-shrink-0">
                MK
              </div>
              <div>
                <h3 className="font-semibold text-navy text-lg">Matt Kilcoyne</h3>
                <p className="text-sm text-gold font-medium mb-2">Founder</p>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Policy researcher and advocate for free movement between CANZUK
                  nations. Former Head of Communications at the Adam Smith Institute.
                  Matt has spent years working on the practical policy frameworks that
                  would make life easier for people moving between these four countries
                  — and built BACK to deliver that help right now, regardless of what
                  governments decide.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="mb-16">
          <h2 className="font-display text-2xl font-semibold text-navy mb-6">
            What We Stand For
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div
                  key={value.title}
                  className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-6"
                >
                  <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center mb-3">
                    <Icon className="w-5 h-5 text-gold" />
                  </div>
                  <h3 className="font-semibold text-navy mb-1">{value.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link
            href="/auth/signup"
            className="inline-flex items-center justify-center rounded-lg bg-gold text-navy font-semibold px-8 py-3 text-lg hover:bg-gold-light transition-colors"
          >
            Join the Movement
          </Link>
          <p className="text-sm text-gray-500 mt-3">
            Free to join. No credit card required.
          </p>
        </div>
      </div>
    </section>
  );
}
