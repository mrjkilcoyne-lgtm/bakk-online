import { type ButtonHTMLAttributes, type ReactNode, forwardRef } from 'react';
import Link from 'next/link';

type Variant = 'primary' | 'secondary' | 'outline';
type Size = 'sm' | 'md' | 'lg';

interface ButtonBaseProps {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = ButtonBaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBaseProps> & {
    as?: 'button';
    href?: never;
  };

type ButtonAsLink = ButtonBaseProps & {
  as: typeof Link;
  href: string;
};

type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<Variant, string> = {
  primary: 'bg-[#C8A951] text-[#1B2A4A] font-semibold hover:bg-[#d4b96a]',
  secondary: 'bg-[#1B2A4A] text-[#F5F2ED] font-semibold hover:bg-[#243557]',
  outline: 'border-2 border-[#C8A951] text-[#C8A951] hover:bg-[#C8A951]/10',
};

const sizeStyles: Record<Size, string> = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-5 py-2.5',
  lg: 'px-8 py-3 text-lg',
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', children, className = '', ...rest },
  ref,
) {
  const classes = [
    'inline-flex items-center justify-center rounded-lg transition-all duration-200',
    variantStyles[variant],
    sizeStyles[size],
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if ('as' in rest && rest.as === Link) {
    const { as: _as, href, ...linkRest } = rest as ButtonAsLink;
    return (
      <Link href={href} className={classes} {...(linkRest as any)}>
        {children}
      </Link>
    );
  }

  const { as: _as, ...btnRest } = rest as ButtonAsButton;
  return (
    <button ref={ref} className={classes} {...btnRest}>
      {children}
    </button>
  );
});

export default Button;
