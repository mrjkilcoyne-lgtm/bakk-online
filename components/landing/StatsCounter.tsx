'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';

interface Stat {
  target: number;
  suffix: string;
  label: string;
}

const stats: Stat[] = [
  { target: 10, suffix: 'M+', label: 'Citizens across four nations' },
  { target: 1.6, suffix: 'M', label: 'Projected UK settlers by 2030' },
  { target: 4, suffix: '', label: 'Nations, one community' },
];

function AnimatedNumber({ target, suffix, duration = 2 }: { target: number; suffix: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;

    const isDecimal = target % 1 !== 0;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      current = Math.min(current + increment, target);
      setCount(isDecimal ? parseFloat(current.toFixed(1)) : Math.round(current));

      if (step >= steps) {
        setCount(target);
        clearInterval(timer);
      }
    }, (duration * 1000) / steps);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsCounter() {
  return (
    <section className="bg-navy pb-20 px-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-3xl mx-auto text-center">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
          >
            <p className="text-4xl font-bold font-display text-gold mb-2">
              <AnimatedNumber target={stat.target} suffix={stat.suffix} />
            </p>
            <p className="text-sm text-stone/70">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Placeholder for live Supabase realtime counter */}
      <div id="live-counter" className="mt-8" />
    </section>
  );
}
