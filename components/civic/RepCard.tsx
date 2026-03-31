'use client';

interface RepCardProps {
  name: string;
  party: string;
  constituency: string;
  thumbnailUrl?: string;
}

const partyColors: Record<string, string> = {
  Conservative: 'text-blue-600',
  Labour: 'text-red-600',
  'Liberal Democrat': 'text-orange-500',
  'Scottish National Party': 'text-yellow-500',
  Green: 'text-green-600',
  'Plaid Cymru': 'text-green-700',
  'Democratic Unionist Party': 'text-red-800',
  'Sinn Féin': 'text-green-800',
  'Alliance Party': 'text-amber-500',
  Independent: 'text-gray-600',
};

function getPartyColor(party: string): string {
  for (const [key, color] of Object.entries(partyColors)) {
    if (party.toLowerCase().includes(key.toLowerCase())) return color;
  }
  return 'text-gray-500';
}

function getInitials(name: string): string {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export default function RepCard({ name, party, constituency, thumbnailUrl }: RepCardProps) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-white/20 bg-white/60 backdrop-blur-md p-4 transition-all duration-200 hover:border-gold/20 hover:shadow-md">
      {/* Avatar */}
      {thumbnailUrl ? (
        <img
          src={thumbnailUrl}
          alt={name}
          className="w-[60px] h-[60px] rounded-full object-cover flex-shrink-0"
        />
      ) : (
        <div className="w-[60px] h-[60px] rounded-full bg-navy text-stone flex items-center justify-center text-lg font-semibold flex-shrink-0">
          {getInitials(name)}
        </div>
      )}

      {/* Info */}
      <div className="flex-1 min-w-0">
        <h3 className="font-semibold text-navy truncate">{name}</h3>
        <p className={`text-sm font-medium ${getPartyColor(party)}`}>{party}</p>
        <p className="text-sm text-gray-500 truncate">{constituency}</p>
      </div>

      {/* Contact button */}
      <a
        href={`https://www.writetothem.com/`}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-shrink-0 rounded-lg border-2 border-gold text-gold px-3 py-1.5 text-sm font-medium hover:bg-gold/10 transition-colors"
      >
        Contact
      </a>
    </div>
  );
}
