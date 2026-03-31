'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Plane, MapPin, Home, RotateCcw } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const COUNTRIES = [
  { code: 'GB', name: 'United Kingdom', flag: 'https://flagcdn.com/w160/gb.png' },
  { code: 'CA', name: 'Canada', flag: 'https://flagcdn.com/w160/ca.png' },
  { code: 'AU', name: 'Australia', flag: 'https://flagcdn.com/w160/au.png' },
  { code: 'NZ', name: 'New Zealand', flag: 'https://flagcdn.com/w160/nz.png' },
];

const STATUS_OPTIONS = [
  { value: 'pre-mover', label: 'Pre-Mover', description: "I'm planning my move", Icon: Plane },
  { value: 'new-arrival', label: 'New Arrival', description: "I've just arrived (< 6 months)", Icon: MapPin },
  { value: 'settled-veteran', label: 'Settled Veteran', description: "I've been here a while (6+ months)", Icon: Home },
  { value: 'returning-home', label: 'Returning Home', description: "I'm moving back", Icon: RotateCcw },
];

const SECTORS = [
  'Technology', 'Healthcare', 'Finance', 'Education', 'Legal', 'Housing',
  'Culture', 'Food', 'Sports', 'Networking', 'Volunteering', 'Business',
];

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 300 : -300,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction: number) => ({
    x: direction > 0 ? -300 : 300,
    opacity: 0,
  }),
};

export default function OnboardingFlow() {
  const router = useRouter();
  const supabase = createClient();

  const [step, setStep] = useState(1);
  const [direction, setDirection] = useState(1);
  const [countryFrom, setCountryFrom] = useState('');
  const [countryTo, setCountryTo] = useState('');
  const [city, setCity] = useState('');
  const [settlerStatus, setSettlerStatus] = useState('');
  const [sectors, setSectors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const next = () => {
    setDirection(1);
    setStep((s) => s + 1);
  };

  const back = () => {
    setDirection(-1);
    setStep((s) => s - 1);
  };

  const toggleSector = (sector: string) => {
    setSectors((prev) =>
      prev.includes(sector) ? prev.filter((s) => s !== sector) : [...prev, sector]
    );
  };

  const handleComplete = async () => {
    setLoading(true);
    try {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) throw new Error('Not authenticated');

      const { error } = await supabase.from('profiles').insert({
        id: user.id,
        display_name: user.email?.split('@')[0] || 'user',
        country_from: countryFrom,
        country_to: countryTo,
        city: city || null,
        settler_status: settlerStatus,
        sectors,
      });

      if (error) throw error;
      router.push('/dashboard');
    } catch (err) {
      console.error('Onboarding error:', err);
    } finally {
      setLoading(false);
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return !!countryFrom;
      case 2: return !!countryTo;
      case 3: return !!settlerStatus;
      case 4: return true;
      default: return false;
    }
  };

  return (
    <div className="w-full">
      {/* Progress dots */}
      <div className="flex items-center justify-center gap-3 mb-10">
        {[1, 2, 3, 4].map((s) => (
          <div
            key={s}
            className={`w-3 h-3 rounded-full transition-colors ${
              s <= step ? 'bg-[#C8A951]' : 'bg-white/20'
            }`}
          />
        ))}
      </div>

      {/* Steps */}
      <div className="relative overflow-hidden min-h-[400px]">
        <AnimatePresence mode="wait" custom={direction}>
          {/* Step 1: Where are you from? */}
          {step === 1 && (
            <motion.div
              key="step-1"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h2
                className="text-2xl text-[#F5F2ED] text-center mb-8"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Where are you from?
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {COUNTRIES.map((country) => (
                  <button
                    key={country.code}
                    onClick={() => setCountryFrom(country.code)}
                    className={`bg-white/5 backdrop-blur-md border rounded-xl p-6 flex flex-col items-center gap-3 transition-all hover:bg-white/10 ${
                      countryFrom === country.code
                        ? 'border-[#C8A951] ring-1 ring-[#C8A951]'
                        : 'border-white/10'
                    }`}
                  >
                    <img
                      src={country.flag}
                      alt={country.name}
                      className="w-16 h-auto rounded"
                    />
                    <span className="text-[#F5F2ED] text-sm font-medium">
                      {country.name}
                    </span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 2: Where are you moving to? */}
          {step === 2 && (
            <motion.div
              key="step-2"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h2
                className="text-2xl text-[#F5F2ED] text-center mb-8"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                Where are you moving to?
              </h2>
              <div className="grid grid-cols-2 gap-4 mb-6">
                {COUNTRIES.filter((c) => c.code !== countryFrom).map((country) => (
                  <button
                    key={country.code}
                    onClick={() => setCountryTo(country.code)}
                    className={`bg-white/5 backdrop-blur-md border rounded-xl p-6 flex flex-col items-center gap-3 transition-all hover:bg-white/10 ${
                      countryTo === country.code
                        ? 'border-[#C8A951] ring-1 ring-[#C8A951]'
                        : 'border-white/10'
                    }`}
                  >
                    <img
                      src={country.flag}
                      alt={country.name}
                      className="w-16 h-auto rounded"
                    />
                    <span className="text-[#F5F2ED] text-sm font-medium">
                      {country.name}
                    </span>
                  </button>
                ))}
              </div>
              <div>
                <label className="block text-sm text-[#F5F2ED]/70 mb-1.5">
                  Which city? <span className="text-[#F5F2ED]/40">(optional)</span>
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="e.g. Toronto, Sydney, Auckland"
                  className="border border-[#F5F2ED]/20 rounded-lg px-4 py-3 w-full bg-white/5 text-[#F5F2ED] placeholder:text-[#F5F2ED]/30 focus:border-[#C8A951] focus:ring-1 focus:ring-[#C8A951] outline-none transition-colors"
                />
              </div>
            </motion.div>
          )}

          {/* Step 3: Status */}
          {step === 3 && (
            <motion.div
              key="step-3"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h2
                className="text-2xl text-[#F5F2ED] text-center mb-8"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                What&apos;s your status?
              </h2>
              <div className="flex flex-col gap-3">
                {STATUS_OPTIONS.map(({ value, label, description, Icon }) => (
                  <button
                    key={value}
                    onClick={() => setSettlerStatus(value)}
                    className={`bg-white/5 backdrop-blur-md border rounded-xl p-4 flex items-center gap-4 text-left transition-all hover:bg-white/10 ${
                      settlerStatus === value
                        ? 'border-[#C8A951] ring-1 ring-[#C8A951]'
                        : 'border-white/10'
                    }`}
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#C8A951]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="w-5 h-5 text-[#C8A951]" />
                    </div>
                    <div>
                      <p className="text-[#F5F2ED] font-medium">{label}</p>
                      <p className="text-[#F5F2ED]/50 text-sm">{description}</p>
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* Step 4: Interests */}
          {step === 4 && (
            <motion.div
              key="step-4"
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <h2
                className="text-2xl text-[#F5F2ED] text-center mb-8"
                style={{ fontFamily: 'Georgia, serif' }}
              >
                What are your interests?
              </h2>
              <div className="flex flex-wrap gap-3 justify-center">
                {SECTORS.map((sector) => (
                  <button
                    key={sector}
                    onClick={() => toggleSector(sector)}
                    className={`px-4 py-2 rounded-full border text-sm font-medium transition-all ${
                      sectors.includes(sector)
                        ? 'border-[#C8A951] bg-[#C8A951]/10 text-[#C8A951]'
                        : 'border-white/10 text-[#F5F2ED]/70 hover:border-white/30'
                    }`}
                  >
                    {sector}
                  </button>
                ))}
              </div>
              <button
                onClick={() => setSectors([])}
                className="block mx-auto mt-4 text-[#F5F2ED]/40 text-sm hover:text-[#F5F2ED]/60 transition-colors"
              >
                Skip
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between mt-8">
        {step > 1 ? (
          <button
            onClick={back}
            className="border border-white/20 text-[#F5F2ED]/70 rounded-lg px-6 py-2.5 text-sm font-medium hover:bg-white/5 transition-colors"
          >
            Back
          </button>
        ) : (
          <div />
        )}

        {step < 4 ? (
          <button
            onClick={next}
            disabled={!canProceed()}
            className="bg-[#C8A951] text-[#1B2A4A] rounded-lg px-8 py-2.5 font-semibold hover:bg-[#C8A951]/90 transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
          >
            Next
          </button>
        ) : (
          <button
            onClick={handleComplete}
            disabled={loading}
            className="bg-[#C8A951] text-[#1B2A4A] rounded-lg px-8 py-2.5 font-semibold hover:bg-[#C8A951]/90 transition-colors disabled:opacity-50"
          >
            {loading ? 'Saving...' : 'Complete'}
          </button>
        )}
      </div>
    </div>
  );
}
