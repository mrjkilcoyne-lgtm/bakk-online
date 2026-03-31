'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const flags = [
  { code: 'gb', label: 'United Kingdom', short: 'UK' },
  { code: 'ca', label: 'Canada', short: 'CA' },
  { code: 'au', label: 'Australia', short: 'AU' },
  { code: 'nz', label: 'New Zealand', short: 'NZ' },
];

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.4, 0.25, 1] } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.25, 0.4, 0.25, 1] } },
};

export default function Hero() {
  return (
    <section className="relative w-full min-h-[100vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#080F1D] via-[#0F1A2E] to-[#1B2A4A]" />

      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(200,169,81,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(200,169,81,0.03) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial glow behind headline */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] rounded-full bg-[#C8A951]/5 blur-[120px] pointer-events-none" />

      <motion.div
        className="relative z-10 px-6 text-center max-w-5xl mx-auto"
        variants={stagger}
        initial="hidden"
        animate="visible"
      >
        {/* Country flags with connection line */}
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-3 mb-12">
          {flags.map((flag, i) => (
            <div key={flag.code} className="flex items-center gap-3">
              <motion.div
                variants={scaleIn}
                className="group relative rounded-xl bg-white/[0.06] border border-white/[0.08] p-2.5 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.1] hover:border-[#C8A951]/30 hover:scale-105"
              >
                <img
                  src={`https://flagcdn.com/w80/${flag.code}.png`}
                  alt={flag.label}
                  className="w-14 h-10 object-cover rounded-md"
                />
                <span className="absolute -bottom-6 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-widest text-[#C8A951]/60 font-medium">
                  {flag.short}
                </span>
              </motion.div>
              {i < flags.length - 1 && (
                <motion.div
                  variants={fadeUp}
                  className="w-8 h-px bg-gradient-to-r from-transparent via-[#C8A951]/40 to-transparent"
                />
              )}
            </div>
          ))}
        </motion.div>

        {/* Headline — the arresting moment */}
        <motion.h1
          variants={fadeUp}
          className="text-5xl sm:text-6xl md:text-8xl font-bold tracking-tight leading-[0.95] mb-6"
          style={{ fontFamily: 'Georgia, serif' }}
        >
          <span className="text-[#F5F2ED]">No One Moves</span>
          <br />
          <span className="text-[#C8A951]">Alone</span>
        </motion.h1>

        {/* Tagline — editorial authority */}
        <motion.p
          variants={fadeUp}
          className="text-xs sm:text-sm uppercase tracking-[0.35em] text-[#C8A951]/80 mb-6 font-medium"
        >
          Social Infrastructure for Free Movement
        </motion.p>

        {/* Subtitle — the human promise */}
        <motion.p
          variants={fadeUp}
          className="text-lg sm:text-xl text-[#F5F2ED]/50 max-w-2xl mx-auto mb-10 leading-relaxed"
        >
          The platform for citizens of the UK, Canada, Australia, and New Zealand.
          Tools, community, and support — from Day 1 to forever home.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={fadeUp} className="flex items-center justify-center gap-4 flex-wrap mb-12">
          <Link
            href="/auth/signup"
            className="group relative bg-[#C8A951] text-[#0F1A2E] font-semibold px-10 py-4 rounded-xl text-lg transition-all duration-300 hover:bg-[#E8D5A0] hover:shadow-[0_0_40px_rgba(200,169,81,0.3)]"
          >
            Join BAKK
            <span className="absolute inset-0 rounded-xl bg-white/0 transition-all duration-300 group-hover:bg-white/10" />
          </Link>
          <Link
            href="/guides"
            className="border border-[#C8A951]/40 text-[#C8A951] font-medium px-10 py-4 rounded-xl text-lg transition-all duration-300 hover:border-[#C8A951] hover:bg-[#C8A951]/5"
          >
            Explore Guides
          </Link>
        </motion.div>

        {/* Social proof line */}
        <motion.div
          variants={fadeUp}
          className="flex items-center justify-center gap-6 text-sm text-[#F5F2ED]/30"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live now
          </span>
          <span className="w-px h-4 bg-white/10" />
          <span>4 nations</span>
          <span className="w-px h-4 bg-white/10" />
          <span>14 settlement categories</span>
          <span className="w-px h-4 bg-white/10" />
          <span>Free to join</span>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          className="w-6 h-10 rounded-full border border-[#C8A951]/30 flex items-start justify-center p-1.5"
          animate={{ y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
        >
          <div className="w-1 h-2 rounded-full bg-[#C8A951]/50" />
        </motion.div>
      </motion.div>
    </section>
  );
}
