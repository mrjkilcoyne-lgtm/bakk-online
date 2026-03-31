import Image from 'next/image';

type Country = 'UK' | 'CA' | 'AU' | 'NZ';
type BadgeSize = 'sm' | 'md';

interface CountryBadgeProps {
  country: Country;
  size?: BadgeSize;
}

const flagCodes: Record<Country, string> = {
  UK: 'gb',
  CA: 'ca',
  AU: 'au',
  NZ: 'nz',
};

const countryNames: Record<Country, string> = {
  UK: 'United Kingdom',
  CA: 'Canada',
  AU: 'Australia',
  NZ: 'New Zealand',
};

const sizeConfig: Record<BadgeSize, { flag: number; text: string; px: string; py: string }> = {
  sm: { flag: 16, text: 'text-xs', px: 'px-2', py: 'py-0.5' },
  md: { flag: 20, text: 'text-sm', px: 'px-3', py: 'py-1' },
};

export default function CountryBadge({ country, size = 'sm' }: CountryBadgeProps) {
  const config = sizeConfig[size];
  const flagSrc = `https://flagcdn.com/w40/${flagCodes[country]}.png`;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full bg-[#F5F2ED] border border-[#1B2A4A]/10 ${config.px} ${config.py}`}
    >
      <Image
        src={flagSrc}
        alt={`${countryNames[country]} flag`}
        width={config.flag}
        height={Math.round(config.flag * 0.75)}
        className="rounded-sm object-cover"
        unoptimized
      />
      <span className={`${config.text} font-medium text-[#1B2A4A]`}>{country}</span>
    </span>
  );
}
