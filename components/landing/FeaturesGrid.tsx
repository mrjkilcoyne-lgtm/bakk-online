'use client';

import { motion } from 'framer-motion';
import { Heart, Compass, Building2, Star, Shield, Crown } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface Feature {
  icon: LucideIcon;
  title: string;
  description: string;
}

const features: Feature[] = [
  {
    icon: Heart,
    title: 'Buddy Matching',
    description:
      'No BACKer spends their first weekend alone. Our algorithm pairs new arrivals with settled veterans.',
  },
  {
    icon: Compass,
    title: 'BACKer OS',
    description:
      'Your complete settlement operating system. 14 categories, constantly updated, community-verified.',
  },
  {
    icon: Building2,
    title: 'Find Your Rep',
    description:
      'Enter your postcode. See your MP, councillors, and devolved representatives instantly.',
  },
  {
    icon: Star,
    title: 'Peer Reviews',
    description:
      'Real reviews from real migrants. Which banks actually open accounts? Which agents to avoid?',
  },
  {
    icon: Shield,
    title: 'Trust Infrastructure',
    description:
      'Verified profiles. Escrow accounts. Video consultations with transcription.',
  },
  {
    icon: Crown,
    title: 'Premium Membership',
    description:
      '\u00A310/month unlocks all guides, verified badge, priority matching, and job board access.',
  },
];

export default function FeaturesGrid() {
  return (
    <section className="bg-stone-dark py-20 px-6">
      <div className="text-center mb-12">
        <h2 className="font-display text-3xl font-bold text-navy">
          Built for the Journey
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
        {features.map((feature, i) => {
          const Icon = feature.icon;
          return (
            <motion.div
              key={feature.title}
              className="flex items-start gap-4 rounded-xl bg-white/50 p-6"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <div className="flex-shrink-0 flex h-12 w-12 items-center justify-center rounded-full bg-gold/15">
                <Icon className="h-6 w-6 text-gold" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-navy mb-1">
                  {feature.title}
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
