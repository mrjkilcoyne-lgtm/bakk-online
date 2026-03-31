import { type ReactNode, type MouseEventHandler } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  onClick?: MouseEventHandler<HTMLDivElement>;
}

export default function Card({ children, className = '', hover = true, onClick }: CardProps) {
  const hoverStyles = hover
    ? 'hover:shadow-lg hover:border-[#C8A951]/30 hover:-translate-y-0.5'
    : '';

  return (
    <div
      className={[
        'rounded-2xl p-6 bg-white/5 backdrop-blur-md border border-white/10',
        'transition-all duration-200',
        hoverStyles,
        onClick ? 'cursor-pointer' : '',
        className,
      ]
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
