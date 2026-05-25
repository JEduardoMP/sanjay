import { FC } from 'react';
import { Asset } from '../../../types';
import AssetCard from '../AssetCard';

interface AssetGridProps {
  assets: Asset[];
  onExplore: (asset: Asset) => void;
  onFavorite: (id: string) => void;
  variant?: 'featured' | 'grid';
  columnsClassName?: string;
}

const DEFAULT_COLUMNS = 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4';

const AssetGrid: FC<AssetGridProps> = ({
  assets,
  onExplore,
  onFavorite,
  variant = 'grid',
  columnsClassName = DEFAULT_COLUMNS,
}) => (
  <div className={columnsClassName}>
    {assets.map((a) => (
      <AssetCard
        key={a.id}
        asset={a}
        onExplore={onExplore}
        onFavorite={onFavorite}
        variant={variant}
      />
    ))}
  </div>
);

export default AssetGrid;
