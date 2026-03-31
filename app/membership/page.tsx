'use client';

import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import PricingCard from '@/components/membership/PricingCard';

const faqs = [
  {
    question: 'Can I cancel at any time?',
    answer:
      'Absolutely. You can cancel your Pro subscription at any time from your account settings. You will keep Pro access until the end of your current billing period, and you will not be charged again.',
  },
  {
    question: 'What payment methods do you accept?',
    answer:
      'We accept all major credit and debit cards through Stripe, including Visa, Mastercard, and American Express. All payments are processed securely.',
  },
  {
    question: 'What do I get with the free tier?',
    answer:
      'The free BACKer tier includes community access, three settlement guide categories, the Find Your Rep civic tool, and a basic profile in the member directory. It is free forever with no hidden costs.',
  },
  {
    question: 'Is there a discount for annual billing?',
    answer:
      'We are working on an annual plan that will offer two months free. Stay tuned — it will be available soon.',
  },
];

export default function MembershipPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <section className="min-h-screen bg-stone pt-24 px-6 pb-16">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold tracking-widest text-gold uppercase mb-3">
            Membership
          </span>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-navy mb-3">
            Choose Your Plan
          </h1>
          <p className="text-gray-600 text-lg">
            Free forever, or go Pro for the full BACK experience
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <PricingCard tier="free" />
          <PricingCard tier="premium" recommended />
        </div>

        {/* FAQ */}
        <div>
          <h2 className="font-display text-2xl font-semibold text-navy mb-6 text-center">
            Frequently Asked Questions
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <div
                key={i}
                className="rounded-xl border border-white/20 bg-white/60 backdrop-blur-md overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-5 text-left"
                >
                  <span className="font-medium text-navy pr-4">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                      openFaq === i ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === i && (
                  <div className="px-5 pb-5 text-sm text-gray-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
