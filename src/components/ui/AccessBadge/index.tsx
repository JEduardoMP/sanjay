import { FC } from 'react';
import { Asset } from '../../../types';

interface AccessBadgeProps {
  level: Asset['accessLevel'];
}

export const AccessBadge: FC<AccessBadgeProps> = ({ level }) => {
  if (level === 'full') return null;
  const styles = {
    restricted: 'bg-amber-50 text-amber-700 border border-amber-200',
    none: 'bg-red-50 text-red-600 border border-red-200',
  };
  const labels = { restricted: 'Restricted', none: 'No Access' };
  return (
    <span
      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium ${styles[level]}`}
    >
      <span>🔒</span> {labels[level]}
    </span>
  );
};
