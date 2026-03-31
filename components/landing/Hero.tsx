'use client';

import { motion } from 'framer-motion';

const flags = [
  { code: 'gb', label: 'United Kingdom' },
  { code: 'ca', label: 'Canada' },
  { code: 'au', label: 'Australia' },
  { code: 'nz', label: 'New Zealand' },
];

export default function Hero() {
  return (
    <section
      className="relative w-full pt-32 pb-20 text-center overflow-hidden"
      style={{
        background: 'linear-gradient(to bottom, #0F1A2E, #1B2A4A)',
      }}
    >
      {/* Dot pattern overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.3) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.04,
        }}
      />

      <motion.div
        className="relative z-10 px-6"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
      >
        {/* Country flags */}
        <div className="flex items-center justify-center gap-4 mb-10">
          {flags.map((flag) => (
            <div
              key={flag.code}
              className="rounded-lg bg-white/10 p-2 backdrop-blur-sm transition-transform duration-200 hover:scale-110"
            >
              <img
                src={`https://flagcdn.com/w40/${flag.code}.png`}
                srcSet={`https://flagcdn.com/w80/${flag.code}.png 2x`}
                alt={flag.label}
                className="w-12 h-8 object-cover rounded"
              />
            </div>
          ))}
        </div>

        {/* Headline */}
        <h1 className="font-display text-5xl md:text-7xl font-bold text-stone mb-4">
          No One Moves{' '}
          <span className="text-gold">Alone</span>
        </h1>

        {/* Tagline */}
        <p className="text-sm uppercase tracking-[0.3em] text-gold mb-6">
          THE SOCIAL INFRASTRUCTURE FOR FREE MOVEMENT
        </p>

        {/* Subtitle */}
        <p className="text-lg text-stone/70 max-w-2xl mx-auto mb-10">
          Connecting citizens of the UK, Canada, Australia, and New Zealand with
          the tools, community, and support to thrive in their new home.
        </p>

        {/* CTA buttons */}
        <div className="flex items-center justify-center gap-4 flex-wrap">
          <button className="bg-gold text-navy font-semibold px-8 py-3.5 rounded-lg text-lg transition-colors duration-200 hover:bg-gold-light">
            Join BAKK
          </button>
          <button className="border-2 border-gold text-gold font-semibold px-8 py-3.5 rounded-lg text-lg transition-colors duration-200 hover:bg-gold/10">
            Explore Guides
          </button>
        </div>
      </motion.div>
    </section>
  );
}
