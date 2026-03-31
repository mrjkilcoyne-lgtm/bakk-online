'use client';

import { motion } from 'framer-motion';
import { Users, BookOpen, Landmark } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface MissionCard {
  icon: LucideIcon;
  title: string;
  description: string;
}

const cards: MissionCard[] = [
  {
    icon: Users,
    title: 'Community Hub',
    description:
      "Connect with people who've walked your path. Ask questions, share reviews, and find your people.",
  },
  {
    icon: BookOpen,
    title: 'Settlement Guides',
    description:
      '14 categories of practical wisdom. Banking, healthcare, housing \u2014 everything for Day 1 and beyond.',
  },
  {
    icon: Landmark,
    title: 'Civic Tools',
    description:
      'Know your rights. Find your MP. Register to vote. Commonwealth citizens have a voice \u2014 use it.',
  },
];

export default function MissionCards() {
  return (
    <section className="bg-stone py-20 px-6">
      <div className="text-center mb-12">
        <p className="text-xs uppercase tracking-widest text-gold mb-3">
          OUR MISSION
        </p>
        <h2 className="font-display text-3xl font-bold text-navy">
          What BAKK Builds
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {cards.map((card, i) => {
          const Icon = card.icon;
          return (
            <motion.div
              key={card.title}
              className="rounded-2xl bg-white/60 backdrop-blur-md border border-white/40 shadow-sm p-8 text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
            >
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-gold/15">
                <Icon className="h-7 w-7 text-gold" />
              </div>
              <h3 className="font-display text-xl font-bold text-navy mb-3">
                {card.title}
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                {card.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
