import { FC, useState } from 'react';
import { Asset } from '../../types';
import {
  ModalShell,
  Badge,
  Divider,
  SectionLabel,
  MiniChart,
  Button,
} from '../ui/index';

interface DataVizModalProps {
  asset: Asset;
  onClose: () => void;
  onBack: (asset: Asset) => void;
}

const DataVizModal: FC<DataVizModalProps> = ({
  asset,
  onClose,
  onBack,
}) => {
  const viz = asset.dataVizDetails!;
  const [annotation, setAnnotation] = useState('');
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    if (!annotation.trim()) return;
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
    setAnnotation('');
  };

  return (
    <ModalShell
      title={`${asset.name} — Data Viz`}
      onClose={onClose}
      onBack={() => onBack(asset)}
      width="max-w-2xl"
    >
      {/* Applicable KPI Favourites */}
      <div className="mb-5">
        <SectionLabel>Applicable KPI Favourites</SectionLabel>
        <div className="flex gap-2 flex-wrap">
          {viz.applicableKpiFavorites.map((k) => (
            <Badge key={k} label={k} variant="accent" />
          ))}
        </div>
      </div>

      <Divider />

      {/* Asset Info Context */}
      <div className="mb-5">
        <SectionLabel>Asset Info Context</SectionLabel>
        <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
          <p className="text-sm text-indigo-800 leading-relaxed">
            ℹ️ {viz.assetInfoContext}
          </p>
        </div>
      </div>

      <Divider />

      {/* Interact with Chart */}
      <div className="mb-5">
        <SectionLabel>Interact with Chart</SectionLabel>
        <div className="bg-white border border-slate-100 rounded-xl p-4 shadow-sm">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-medium text-slate-500 capitalize">
              {viz.chartType} chart — {asset.name}
            </p>
            <div className="flex gap-1">
              <span className="inline-flex items-center gap-1 text-xs text-slate-400">
                <span className="w-3 h-2 bg-indigo-500 rounded-sm inline-block" />{' '}
                Primary
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-slate-400 ml-2">
                <span className="w-3 h-2 bg-indigo-200 rounded-sm inline-block" />{' '}
                Benchmark
              </span>
            </div>
          </div>
          <MiniChart
            data={viz.chartData}
            type={
              viz.chartType === 'line'
                ? 'line'
                : viz.chartType === 'area'
                  ? 'area'
                  : 'bar'
            }
            height={140}
          />
        </div>
      </div>

      <Divider />

      {/* Annotate insight */}
      <div>
        <SectionLabel>Capture Insight</SectionLabel>
        <textarea
          className="w-full border border-slate-200 rounded-xl p-3 text-sm text-slate-700 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-300 placeholder-slate-300"
          rows={3}
          placeholder="Add an annotation or insight to share with your team…"
          value={annotation}
          onChange={(e) => setAnnotation(e.target.value)}
        />
        <Button
          variant="primary"
          size="sm"
          className="mt-2"
          onClick={handleSave}
          disabled={!annotation.trim()}
        >
          {saved ? '✓ Saved!' : 'Save Insight'}
        </Button>
      </div>
    </ModalShell>
  );
};

export default DataVizModal;
