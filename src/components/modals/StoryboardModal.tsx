import { FC } from 'react';
import { Asset } from '../../types';
import { ModalShell, Badge, Divider, SectionLabel, Button } from '../ui/index';

interface StoryboardModalProps {
  asset: Asset;
  onClose: () => void;
  onBack: (asset: Asset) => void;
  onRequestAccess: (asset: Asset) => void;
}

const StoryboardModal: FC<StoryboardModalProps> = ({
  asset,
  onClose,
  onBack,
  onRequestAccess,
}) => {
  const sb = asset.storyboardDetails!;

  return (
    <ModalShell
      title={`${asset.name} — Storyboard`}
      onClose={onClose}
      onBack={() => onBack(asset)}
      width="max-w-2xl"
    >
      {/* Summary */}
      <div className="flex gap-3 mb-5">
        <div className="bg-rose-50 rounded-xl p-4 text-center flex-1">
          <p className="text-3xl font-bold text-rose-600">{sb.slideCount}</p>
          <p className="text-xs text-rose-400 mt-0.5">Slides</p>
        </div>
        <div className="bg-slate-50 rounded-xl p-4 flex-1">
          <p className="text-xs text-slate-400 mb-1">Affiliates</p>
          <p className="text-2xl font-bold text-slate-700">
            {sb.applicableAffiliates.length}
          </p>
          <p className="text-xs text-slate-400">applicable</p>
        </div>
      </div>

      <Divider />

      {/* Coupled KPIs */}
      <div className="mb-5">
        <SectionLabel>Coupled KPIs</SectionLabel>
        <div className="flex gap-2 flex-wrap">
          {sb.coupledKpis.map((k) => (
            <Badge key={k} label={k} variant="accent" />
          ))}
        </div>
      </div>

      {/* Coupled Filters */}
      <div className="mb-5">
        <SectionLabel>Coupled Filters</SectionLabel>
        <div className="flex gap-2 flex-wrap">
          {sb.coupledFilters.map((f) => (
            <span
              key={f}
              className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-50 border border-slate-200 text-xs text-slate-600 rounded-lg"
            >
              🔽 {f}
            </span>
          ))}
        </div>
      </div>

      <Divider />

      {/* Applicable Affiliates */}
      <div className="mb-5">
        <SectionLabel>Applicable Affiliates</SectionLabel>
        <div className="grid grid-cols-2 gap-2">
          {sb.applicableAffiliates.map((aff) => (
            <div
              key={aff.id}
              className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2"
            >
              <span className="w-7 h-7 rounded-full bg-rose-100 text-rose-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
                {aff.region}
              </span>
              <span className="text-xs text-slate-700 truncate">
                {aff.name}
              </span>
            </div>
          ))}
        </div>
      </div>

      <Divider />

      {/* Request Access CTA */}
      {asset.accessLevel !== 'full' ? (
        <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-3">
          <span className="text-xl flex-shrink-0">🔒</span>
          <div className="flex-1">
            <p className="text-sm font-semibold text-amber-800 mb-0.5">
              Access Required
            </p>
            <p className="text-xs text-amber-700 mb-3">
              You don't currently have access to export or use this storyboard.
              Request access below and a team lead will review your request.
            </p>
            <Button
              variant="danger"
              size="sm"
              onClick={() => onRequestAccess(asset)}
            >
              Request Access
            </Button>
          </div>
        </div>
      ) : (
        <Button variant="primary" className="w-full justify-center">
          Export as PowerPoint
        </Button>
      )}
    </ModalShell>
  );
};

export default StoryboardModal;
