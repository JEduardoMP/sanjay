import { FC } from 'react';
import { Asset } from '../../../types';
import AssetGrid from '../AssetGrid';

interface SearchResultsViewProps {
  query: string;
  results: Asset[];
  onClearSearch: () => void;
  onExplore: (asset: Asset) => void;
  onFavorite: (id: string) => void;
}

const SearchResultsView: FC<SearchResultsViewProps> = ({
  query,
  results,
  onClearSearch,
  onExplore,
  onFavorite,
}) => (
  <div>
    <div className="flex items-center justify-between mb-4">
      <p className="text-sm text-slate-500">
        <span className="font-semibold text-slate-800">{results.length}</span>{' '}
        result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
      </p>
      <button
        type="button"
        onClick={onClearSearch}
        className="text-xs text-indigo-500 hover:text-indigo-700"
      >
        Clear search
      </button>
    </div>
    {results.length === 0 ? (
      <div className="text-center py-16 text-slate-400">
        <p className="text-4xl mb-3">🔍</p>
        <p className="text-base font-medium text-slate-500 mb-1">
          Not seeing what you need?
        </p>
        <p className="text-sm">
          Try a different search term or browse by category.
        </p>
      </div>
    ) : (
      <AssetGrid
        assets={results}
        onExplore={onExplore}
        onFavorite={onFavorite}
      />
    )}
  </div>
);

export default SearchResultsView;
