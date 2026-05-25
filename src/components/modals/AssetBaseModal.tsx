import { FC, useState } from 'react';
import { Asset } from '../../types';
import {
  ModalShell,
  TypeIcon,
  Badge,
  AccessBadge,
  Button,
  Divider,
  SectionLabel,
} from '../ui/index';

interface AssetBaseModalProps {
  asset: Asset;
  onClose: () => void;
  onFavorite: (id: string) => void;
  onCopyLink: (asset: Asset) => void;
  onOpenKpi: (asset: Asset) => void;
  onOpenDataViz: (asset: Asset) => void;
  onOpenLayout: (asset: Asset) => void;
  onOpenStoryboard: (asset: Asset) => void;
  onRequestAccess: (asset: Asset) => void;
}

const AssetBaseModal: FC<AssetBaseModalProps> = ({
  asset,
  onClose,
  onFavorite,
  onCopyLink,
  onOpenKpi,
  onOpenDataViz,
  onOpenLayout,
  onOpenStoryboard,
  onRequestAccess,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    onCopyLink(asset);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const getDeepDiveLabel = () => {
    switch (asset.type) {
      case 'kpi':
        return 'View KPI Details';
      case 'dataviz':
        return 'Explore Data Viz';
      case 'layout':
        return 'Preview Layout';
      case 'storyboard':
        return 'Open Storyboard';
    }
  };

  const handleDeepDive = () => {
    switch (asset.type) {
      case 'kpi':
        return onOpenKpi(asset);
      case 'dataviz':
        return onOpenDataViz(asset);
      case 'layout':
        return onOpenLayout(asset);
      case 'storyboard':
        return onOpenStoryboard(asset);
    }
  };

  return (
    <ModalShell onClose={onClose}>
      {/* Asset header */}
      <div className="flex items-start gap-4 mb-5">
        <TypeIcon type={asset.type} size="lg" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h2 className="text-xl font-bold text-slate-900">{asset.name}</h2>
            <AccessBadge level={asset.accessLevel} />
          </div>
          <p className="text-sm text-slate-500">{asset.shortDescription}</p>
          <div className="flex gap-1.5 mt-2 flex-wrap">
            {asset.tags.map((t) => (
              <Badge key={t} label={t} variant="accent" />
            ))}
          </div>
        </div>
        {/* Meta */}
        <div className="text-right flex-shrink-0 hidden sm:block">
          <p className="text-xs text-slate-400">
            {asset.views.toLocaleString()} views
          </p>
          <p className="text-xs text-slate-300 mt-0.5">
            Updated {asset.lastUpdated}
          </p>
          <p className="text-xs text-slate-300">{asset.owner}</p>
        </div>
      </div>

      <Divider />

      {/* Description */}
      <div className="mb-5">
        <SectionLabel>Description</SectionLabel>
        <p className="text-sm text-slate-600 leading-relaxed">
          {asset.fullDescription}
        </p>
      </div>

      {/* Actions row */}
      <div className="flex items-center gap-2 flex-wrap">
        {asset.accessLevel === 'full' && (
          <Button variant="primary" onClick={handleDeepDive}>
            {getDeepDiveLabel()} →
          </Button>
        )}
        {asset.accessLevel !== 'full' && (
          <Button variant="danger" onClick={() => onRequestAccess(asset)}>
            🔒 Request Access
          </Button>
        )}
        <Button variant="secondary" onClick={() => onFavorite(asset.id)}>
          {asset.isFavorited ? '★ Favourited' : '☆ Favourite'}
        </Button>
        <Button variant="ghost" onClick={handleCopy}>
          {copied ? '✓ Copied!' : '🔗 Copy link'}
        </Button>
      </div>

      <Divider />

      {/* Quick meta grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {[
          {
            label: 'Type',
            value: asset.type.charAt(0).toUpperCase() + asset.type.slice(1),
          },
          { label: 'Owner', value: asset.owner },
          { label: 'Last Updated', value: asset.lastUpdated },
          { label: 'Views', value: asset.views.toLocaleString() },
          {
            label: 'Access',
            value:
              asset.accessLevel === 'full'
                ? 'Full access'
                : asset.accessLevel === 'restricted'
                  ? 'Restricted'
                  : 'No access',
          },
          { label: 'Tags', value: asset.tags.join(', ') },
        ].map(({ label, value }) => (
          <div key={label} className="bg-slate-50 rounded-xl p-3">
            <p className="text-xs text-slate-400 mb-0.5">{label}</p>
            <p className="text-sm font-medium text-slate-700 truncate">
              {value}
            </p>
          </div>
        ))}
      </div>
    </ModalShell>
  );
};

export default AssetBaseModal;
