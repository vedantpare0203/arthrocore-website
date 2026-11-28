import { COMPANY } from '@/lib/company';

interface LogoProps {
  variant?: 'dark' | 'light';
}

export function Logo({ variant = 'dark' }: LogoProps) {
  return (
    <span className="inline-flex items-center gap-2.5">
      <img
        src="/logo.jpeg"
        alt={`${COMPANY.brand} logo`}
        width={36}
        height={36}
        className="h-9 w-9 shrink-0 rounded-xl object-cover shadow-sm"
      />
      <span
        className={`text-lg font-semibold tracking-tight ${
          variant === 'light' ? 'text-white' : 'text-ink'
        }`}
      >
        {COMPANY.brand}
      </span>
    </span>
  );
}
