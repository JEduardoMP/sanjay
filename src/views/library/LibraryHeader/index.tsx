import { FC } from 'react';
import { Button } from '../../../components/ui/index';

interface LibraryHeaderProps {
  onRequest: () => void;
}

const LibraryHeader: FC<LibraryHeaderProps> = ({ onRequest }) => (
  <header className="bg-white border-b border-slate-100 sticky top-0 z-30">
    <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
      <div>
        <h1 className="text-xl font-bold text-slate-900 tracking-tight">
          Library
        </h1>
        <p className="text-xs text-slate-400 mt-0.5">
          Browse for assets needed to report and present analysis.
        </p>
      </div>
      <Button variant="primary" size="sm" onClick={onRequest}>
        + Request
      </Button>
    </div>
  </header>
);

export default LibraryHeader;
