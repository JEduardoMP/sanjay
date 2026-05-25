import { FC } from 'react';
import { Asset } from '../../../types';
import AssetGrid from '../AssetGrid';

interface ExpandedAssetSectionProps {
  assets: Asset[];
  onExplore: (asset: Asset) => void;
  onFavorite: (id: string) => void;
  onTrySearch: () => void;
}

const ExpandedAssetSection: FC<ExpandedAssetSectionProps> = ({
  assets,
  onExplore,
  onFavorite,
  onTrySearch,
}) => (
  <>
    <AssetGrid
      assets={assets}
      onExplore={onExplore}
      onFavorite={onFavorite}
    />
    <div className="mt-6 bg-indigo-50 border border-indigo-100 rounded-2xl px-5 py-4 flex items-center justify-between">
      <div>
        <p className="text-sm font-medium text-indigo-800">
          Not seeing what you need?
        </p>
        <p className="text-xs text-indigo-500 mt-0.5">
          Use search to find any KPI, layout, or storyboard
        </p>
      </div>
      <button
        type="button"
        onClick={onTrySearch}
        className="text-xs font-semibold text-indigo-700 hover:text-indigo-900 bg-white px-3 py-1.5 rounded-lg border border-indigo-200 transition-colors"
      >
        Try search →
      </button>
    </div>
  </>
);

export default ExpandedAssetSection;
