import { FC, useState } from 'react';
import { Asset } from '../../types';
import { ModalShell, Badge, Divider, SectionLabel, Button } from '../ui/index';

interface KpiModalProps {
  asset: Asset;
  onClose: () => void;
  onBack: (asset: Asset) => void;
  onFavorite: (id: string) => void;
}

const KpiModal: FC<KpiModalProps> = ({ asset, onClose, onBack, onFavorite }) => {
  const [expandedQ, setExpandedQ] = useState<number | null>(0);
  const kpi = asset.kpiDetails!;

  const stats: Array<{ label: string; value: string }> = [
    { label: 'Views', value: asset.views.toLocaleString() },
    { label: 'Type', value: asset.type.toUpperCase() },
    { label: 'Pages by ID', value: String(kpi.metricIds.length) },
    { label: 'Last Updated', value: asset.lastUpdated },
  ];

  return (
    <ModalShell
      title={`${asset.name} — KPI Details`}
      onClose={onClose}
      onBack={() => onBack(asset)}
      width="max-w-2xl"
    >
      {/* Stats row */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        {stats.map((s) => (
          <div
            key={s.label}
            className="bg-slate-50 rounded-xl p-3 text-center"
          >
            <p className="text-base font-bold text-slate-800 truncate">
              {s.value}
            </p>
            <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">
              {s.label}
            </p>
          </div>
        ))}
      </div>

      <Divider />

      {/* Metric IDs */}
      <div className="mb-5">
        <SectionLabel>Metric IDs</SectionLabel>
        <div className="flex gap-2 flex-wrap">
          {kpi.metricIds.map((id) => (
            <span
              key={id}
              className="px-3 py-1 bg-slate-900 text-slate-100 text-xs font-mono rounded-lg"
            >
              {id}
            </span>
          ))}
        </div>
      </div>

      <Divider />

      {/* Description */}
      <div className="mb-5">
        <SectionLabel>Description</SectionLabel>
        <p className="text-sm text-slate-600 leading-relaxed">
          {kpi.description}
        </p>
      </div>

      <Divider />

      {/* Calculation */}
      <div className="mb-5">
        <SectionLabel>Calculation</SectionLabel>
        <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
          <p className="text-sm text-slate-700 font-mono leading-relaxed">
            {kpi.calculation}
          </p>
        </div>
      </div>

      <Divider />

      {/* Visuals Available */}
      <div className="mb-5">
        <SectionLabel>Visuals Available</SectionLabel>
        <div className="flex gap-2 flex-wrap">
          {kpi.visualsAvailable.map((v) => (
            <Badge key={v} label={v} variant="accent" />
          ))}
        </div>
      </div>

      <Divider />

      {/* Affiliate Applicability */}
      <div className="mb-5">
        <SectionLabel>Affiliate Applicability</SectionLabel>
        <div className="grid grid-cols-2 gap-2">
          {kpi.affiliateApplicability.map((aff) => (
            <div
              key={aff.id}
              className="flex items-center gap-2 bg-slate-50 rounded-lg px-3 py-2"
            >
              <span className="w-7 h-7 rounded-full bg-indigo-100 text-indigo-700 text-xs font-bold flex items-center justify-center flex-shrink-0">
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

      {/* Business Questions */}
      <div>
        <SectionLabel>Business Questions</SectionLabel>
        <div className="space-y-2">
          {kpi.businessQuestions.map((bq, i) => (
            <div
              key={i}
              className="border border-slate-100 rounded-xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-slate-50 transition-colors"
                onClick={() => setExpandedQ(expandedQ === i ? null : i)}
              >
                <span className="text-sm font-medium text-slate-700 pr-4">
                  {bq.question}
                </span>
                <span className="text-slate-400 flex-shrink-0 text-xs">
                  {expandedQ === i ? '▲' : '▼'}
                </span>
              </button>
              {expandedQ === i && (
                <div className="px-4 pb-3 pt-0">
                  <p className="text-sm text-slate-500 leading-relaxed">
                    {bq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Favourite */}
      <div className="mt-6">
        <Button
          variant={asset.isFavorited ? 'secondary' : 'primary'}
          className="w-full justify-center"
          onClick={() => onFavorite(asset.id)}
        >
          {asset.isFavorited ? '★ Favourited Item' : '☆ Favourite Item'}
        </Button>
      </div>
    </ModalShell>
  );
};

export default KpiModal;
