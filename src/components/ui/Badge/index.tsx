import { FC } from 'react';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'accent' | 'muted';
}

export const Badge: FC<BadgeProps> = ({ label, variant = 'default' }) => {
  const styles: Record<string, string> = {
    default: 'bg-slate-100 text-slate-600',
    accent: 'bg-indigo-50 text-indigo-700',
    muted: 'bg-slate-50 text-slate-400',
  };
  return (
    <span
      className={`inline-block px-2 py-0.5 rounded-full text-xs font-medium ${styles[variant]}`}
    >
      {label}
    </span>
  );
};
