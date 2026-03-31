'use client';

import { Vote, Landmark, Building2, Building } from 'lucide-react';

export default function VoterEducation() {
  return (
    <div className="space-y-6">
      {/* Did You Know card */}
      <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-6 border-l-4 border-l-gold">
        <h3 className="font-display text-xl font-semibold text-navy mb-3">
          Did You Know?
        </h3>
        <p className="text-gray-700 text-sm leading-relaxed mb-4">
          As a Commonwealth citizen living in the UK, you have the right to vote
          in all UK elections — local, devolved, and general. You can also stand
          for elected office. This is a right most Commonwealth citizens don't
          know they have.
        </p>
        <a
          href="https://www.gov.uk/register-to-vote"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-gold text-navy font-semibold rounded-lg px-5 py-2.5 hover:bg-gold-light transition-colors text-sm"
        >
          <Vote className="w-4 h-4" />
          Register to Vote
        </a>
      </div>

      {/* Governance tiers */}
      <div className="rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-6">
        <h3 className="font-display text-lg font-semibold text-navy mb-4">
          UK Governance Tiers
        </h3>
        <p className="text-sm text-gray-600 mb-5">
          You can vote and stand in elections at every level of UK government.
        </p>

        <div className="flex flex-col items-center gap-3">
          {/* Parliament */}
          <div className="flex items-center gap-3 w-full max-w-xs rounded-xl bg-navy/5 p-3">
            <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
              <Landmark className="w-5 h-5 text-navy" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy">UK Parliament</p>
              <p className="text-xs text-gray-500">General elections</p>
            </div>
          </div>

          {/* Arrow */}
          <div className="w-px h-4 bg-navy/20" />

          {/* Devolved Assemblies */}
          <div className="flex items-center gap-3 w-full max-w-xs rounded-xl bg-navy/5 p-3">
            <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-navy" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy">Devolved Assemblies</p>
              <p className="text-xs text-gray-500">Scotland, Wales, N. Ireland</p>
            </div>
          </div>

          {/* Arrow */}
          <div className="w-px h-4 bg-navy/20" />

          {/* Local Councils */}
          <div className="flex items-center gap-3 w-full max-w-xs rounded-xl bg-navy/5 p-3">
            <div className="w-10 h-10 rounded-full bg-navy/10 flex items-center justify-center">
              <Building className="w-5 h-5 text-navy" />
            </div>
            <div>
              <p className="text-sm font-semibold text-navy">Local Councils</p>
              <p className="text-xs text-gray-500">Borough and council elections</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
