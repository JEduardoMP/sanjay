import { FC } from 'react';
import { Asset } from '../../../types';
import { TypeIcon, AccessBadge, Badge } from '../../../components/ui/index';

interface AssetCardProps {
  asset: Asset;
  onExplore: (asset: Asset) => void;
  onFavorite: (id: string) => void;
  variant?: 'featured' | 'trending' | 'grid';
}

const AssetCard: FC<AssetCardProps> = ({
  asset,
  onExplore,
  onFavorite,
  variant = 'featured',
}) => {
  if (variant === 'trending') {
    return (
      <div
        className="flex items-start gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
        onClick={() => onExplore(asset)}
      >
        <TypeIcon type={asset.type} size="sm" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-0.5">
            <span className="text-sm font-semibold text-slate-800 truncate">
              {asset.name}
            </span>
            <AccessBadge level={asset.accessLevel} />
          </div>
          <p className="text-xs text-slate-400 truncate">
            {asset.shortDescription}
          </p>
          <p className="text-xs text-slate-300 mt-0.5">{asset.lastUpdated}</p>
        </div>
        <button
          className="opacity-0 group-hover:opacity-100 transition-opacity p-1 rounded-lg hover:bg-slate-100"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite(asset.id);
          }}
          title={
            asset.isFavorited ? 'Remove from favourites' : 'Add to favourites'
          }
        >
          <span className="text-base">{asset.isFavorited ? '★' : '☆'}</span>
        </button>
      </div>
    );
  }

  // Featured / grid card
  return (
    <div
      className="flex flex-col p-4 rounded-2xl border border-slate-100 hover:border-indigo-100 hover:shadow-md transition-all duration-150 cursor-pointer group bg-white"
      onClick={() => onExplore(asset)}
    >
      <div className="flex items-start justify-between mb-3">
        <TypeIcon type={asset.type} size="md" />
        <button
          className="p-1.5 rounded-lg hover:bg-slate-100 transition-colors"
          onClick={(e) => {
            e.stopPropagation();
            onFavorite(asset.id);
          }}
          title={
            asset.isFavorited ? 'Remove from favourites' : 'Add to favourites'
          }
        >
          <span
            className={`text-lg ${asset.isFavorited ? 'text-amber-400' : 'text-slate-300 group-hover:text-slate-400'}`}
          >
            {asset.isFavorited ? '★' : '☆'}
          </span>
        </button>
      </div>
      <p className="text-sm font-semibold text-slate-800 mb-1 leading-tight">
        {asset.name}
      </p>
      <p className="text-xs text-slate-400 leading-snug mb-3 line-clamp-2">
        {asset.shortDescription}
      </p>
      <div className="flex items-center gap-1.5 flex-wrap mt-auto">
        {asset.tags.slice(0, 2).map((t) => (
          <Badge key={t} label={t} />
        ))}
        <AccessBadge level={asset.accessLevel} />
      </div>
      <p className="text-xs text-slate-300 mt-2">{asset.lastUpdated}</p>
    </div>
  );
};

export default AssetCard;
