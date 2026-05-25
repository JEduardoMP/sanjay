import { FC } from 'react';
import { Asset } from '../../../types';
import AssetCard from '../AssetCard';
import AssetGrid from '../AssetGrid';

interface FeaturedSectionProps {
  featured: Asset[];
  trending: Asset[];
  onExplore: (asset: Asset) => void;
  onFavorite: (id: string) => void;
  onShowMore: () => void;
}

const FeaturedSection: FC<FeaturedSectionProps> = ({
  featured,
  trending,
  onExplore,
  onFavorite,
  onShowMore,
}) => (
  <>
    <section className="mb-8">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-base font-bold text-slate-800">Featured</h2>
          <p className="text-xs text-slate-400">
            Curated top picks from this week
          </p>
        </div>
        <button
          type="button"
          onClick={onShowMore}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
        >
          Show more →
        </button>
      </div>
      <AssetGrid
        assets={featured}
        onExplore={onExplore}
        onFavorite={onFavorite}
        variant="featured"
        columnsClassName="grid grid-cols-2 sm:grid-cols-4 gap-4"
      />
    </section>

    <section>
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-base font-bold text-slate-800">Trending</h2>
          <p className="text-xs text-slate-400">
            Most accessed in your community
          </p>
        </div>
        <button
          type="button"
          onClick={onShowMore}
          className="text-xs font-semibold text-indigo-600 hover:text-indigo-800"
        >
          Show more →
        </button>
      </div>
      <div className="bg-white rounded-2xl border border-slate-100 divide-y divide-slate-50">
        {trending.map((a) => (
          <AssetCard
            key={a.id}
            asset={a}
            onExplore={onExplore}
            onFavorite={onFavorite}
            variant="trending"
          />
        ))}
      </div>
    </section>
  </>
);

export default FeaturedSection;
