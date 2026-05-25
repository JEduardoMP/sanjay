import { FC, useRef } from 'react';
import { useLibrary } from '../../hooks/useLibrary';
import { SearchBar } from '../../components/ui/index';
import LibraryHeader from './LibraryHeader';
import LibraryTabs from './LibraryTabs';
import AssetGrid from './AssetGrid';
import FeaturedSection from './FeaturedSection';
import ExpandedAssetSection from './ExpandedAssetSection';
import SearchResultsView from './SearchResultsView';
import ModalManager from './ModalManager';

const Library: FC = () => {
  const lib = useLibrary();
  const searchInputRef = useRef<HTMLInputElement>(null);
  const isSearching = lib.searchQuery.trim().length > 0;
  const focusSearch = () => searchInputRef.current?.focus();

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <LibraryHeader onRequest={lib.openNewRequestModal} />

      <main className="max-w-5xl mx-auto px-6 py-6">
        <SearchBar
          value={lib.searchInput}
          isFocused={lib.isSearchFocused}
          recentSearches={lib.recentSearches}
          inputRef={searchInputRef}
          onChange={lib.handleSearch}
          onClear={lib.clearSearch}
          onFocus={() => lib.setIsSearchFocused(true)}
          onBlur={() => lib.setIsSearchFocused(false)}
          onRecentSelect={lib.handleSearch}
          onRecentRemove={lib.removeRecentSearch}
          onClearHistory={lib.clearRecentSearches}
        />

        {isSearching ? (
          <SearchResultsView
            query={lib.searchQuery}
            results={lib.filteredAssets}
            onClearSearch={lib.clearSearch}
            onExplore={lib.openAssetModal}
            onFavorite={lib.toggleFavorite}
          />
        ) : (
          <>
            <LibraryTabs
              activeTab={lib.activeTab}
              onTabChange={lib.setActiveTab}
            />

            {lib.activeTab === 'featured' && (
              <FeaturedSection
                featured={lib.featuredAssets}
                trending={lib.trendingAssets}
                onExplore={lib.openAssetModal}
                onFavorite={lib.toggleFavorite}
                onShowMore={() => lib.setActiveTab('all')}
              />
            )}

            {lib.activeTab === 'all' && (
              <ExpandedAssetSection
                assets={lib.assets}
                onExplore={lib.openAssetModal}
                onFavorite={lib.toggleFavorite}
                onTrySearch={focusSearch}
              />
            )}

            {lib.activeTab === 'layout' && (
              <AssetGrid
                assets={lib.layoutAssets}
                onExplore={lib.openAssetModal}
                onFavorite={lib.toggleFavorite}
                columnsClassName="grid grid-cols-2 sm:grid-cols-3 gap-4"
              />
            )}

            {lib.activeTab === 'templates' && (
              <AssetGrid
                assets={lib.storyboardAssets}
                onExplore={lib.openAssetModal}
                onFavorite={lib.toggleFavorite}
                columnsClassName="grid grid-cols-2 sm:grid-cols-3 gap-4"
              />
            )}
          </>
        )}
      </main>

      <ModalManager
        modalState={lib.modalState}
        requestForm={lib.requestForm}
        newRequestForm={lib.newRequestForm}
        onClose={lib.closeModal}
        onBack={lib.goBackToBase}
        onFavorite={lib.toggleFavorite}
        onCopyLink={lib.copyLink}
        onOpenKpi={lib.openKpiModal}
        onOpenDataViz={lib.openDataVizModal}
        onOpenLayout={lib.openLayoutModal}
        onOpenStoryboard={lib.openStoryboardModal}
        onRequestAccess={lib.openRequestModal}
        onRequestFormChange={lib.setRequestForm}
        onSubmitRequest={lib.submitRequest}
        onNewRequestFormChange={lib.setNewRequestForm}
        onSubmitNewRequest={lib.submitNewRequest}
      />
    </div>
  );
};

export default Library;
