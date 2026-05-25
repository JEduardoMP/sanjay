import { FC } from 'react';
import { Asset } from '../../types';
import { ModalShell, Badge, Divider, SectionLabel, Button } from '../ui/index';

interface LayoutModalProps {
  asset: Asset;
  onClose: () => void;
  onBack: (asset: Asset) => void;
}

// Minimal page preview thumbnail rendered via SVG
const PageThumb: FC<{ page: number }> = ({ page }) => (
  <div className="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
    <svg viewBox="0 0 160 100" className="w-full">
      <rect width="160" height="100" fill="#f8fafc" />
      <rect x="8" y="8" width="144" height="12" rx="3" fill="#e2e8f0" />
      <rect x="8" y="26" width="70" height="50" rx="3" fill="#eef2ff" />
      <rect x="84" y="26" width="68" height="22" rx="3" fill="#e0f2fe" />
      <rect x="84" y="54" width="68" height="22" rx="3" fill="#fef3c7" />
      <rect x="8" y="82" width="144" height="10" rx="3" fill="#f1f5f9" />
      {/* Bar chart lines */}
      {[0, 1, 2, 3, 4].map((i) => (
        <rect
          key={i}
          x={14 + i * 11}
          y={46 - i * 4}
          width={8}
          height={20 + i * 4}
          rx={2}
          fill="#a5b4fc"
          opacity={0.8}
        />
      ))}
    </svg>
    <div className="px-3 py-2 bg-slate-50 border-t border-slate-100">
      <p className="text-xs text-slate-500 font-medium">Page {page}</p>
    </div>
  </div>
);

const LayoutModal: FC<LayoutModalProps> = ({
  asset,
  onClose,
  onBack,
}) => {
  const layout = asset.layoutDetails!;

  return (
    <ModalShell
      title={`${asset.name} — Layout`}
      onClose={onClose}
      onBack={() => onBack(asset)}
      width="max-w-2xl"
    >
      {/* Summary row */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <div className="bg-indigo-50 rounded-xl p-4 text-center">
          <p className="text-3xl font-bold text-indigo-700">
            {layout.amountOfPages}
          </p>
          <p className="text-xs text-indigo-500 mt-0.5">Pages in Layout</p>
        </div>
        <div className="bg-slate-50 rounded-xl p-4">
          <p className="text-xs text-slate-400 mb-1.5">KPIs Being Used</p>
          <div className="flex flex-col gap-1">
            {layout.kpisBeingUsed.map((k) => (
              <Badge key={k} label={k} variant="accent" />
            ))}
          </div>
        </div>
      </div>

      <Divider />

      {/* Description */}
      <div className="mb-5">
        <SectionLabel>Description</SectionLabel>
        <p className="text-sm text-slate-600 leading-relaxed">
          {layout.description}
        </p>
      </div>

      <Divider />

      {/* Page Previews */}
      <div>
        <SectionLabel>Preview Layout</SectionLabel>
        <div className="grid grid-cols-3 gap-3">
          {Array.from({ length: layout.amountOfPages }).map((_, i) => (
            <PageThumb key={i} page={i + 1} />
          ))}
        </div>
        {layout.amountOfPages > 3 && (
          <p className="text-xs text-slate-400 mt-2 text-center">
            Showing 3 of {layout.amountOfPages} pages
          </p>
        )}
      </div>

      <div className="mt-6">
        <Button variant="primary" className="w-full justify-center">
          Open Full Layout
        </Button>
      </div>
    </ModalShell>
  );
};

export default LayoutModal;
