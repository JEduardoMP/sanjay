import { FC } from 'react';
import { AssetType } from '../../../types';

interface TypeIconProps {
  type: AssetType;
  size?: 'sm' | 'md' | 'lg';
}

export const TypeIcon: FC<TypeIconProps> = ({ type, size = 'md' }) => {
  const sizeClass = {
    sm: 'w-6 h-6 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base',
  }[size];
  const styles: Record<AssetType, { bg: string; label: string }> = {
    kpi: { bg: 'bg-emerald-100 text-emerald-700', label: 'KPI' },
    dataviz: { bg: 'bg-violet-100 text-violet-700', label: 'VIZ' },
    layout: { bg: 'bg-amber-100 text-amber-700', label: 'LAY' },
    storyboard: { bg: 'bg-rose-100 text-rose-700', label: 'SBD' },
  };
  const s = styles[type];
  return (
    <div
      className={`${sizeClass} ${s.bg} rounded-lg flex items-center justify-center font-bold flex-shrink-0`}
    >
      {s.label}
    </div>
  );
};
