import { FC, ReactNode } from 'react';

interface SectionLabelProps {
  children: ReactNode;
}

export const SectionLabel: FC<SectionLabelProps> = ({ children }) => (
  <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-3">
    {children}
  </p>
);
