import { useState, useCallback, useMemo, useEffect } from 'react';
import {
  Asset,
  LibraryTab,
  ModalState,
  NewRequestForm,
  RecentSearch,
} from '../types';
import { mockAssets } from '../data/assets';
import { useDebounce } from './useDebounce';

const RECENT_SEARCHES_KEY = 'kpi-library:recent-searches';
const FAVORITES_KEY = 'kpi-library:favorites';
const MAX_RECENT_SEARCHES = 5;
const FILTER_DEBOUNCE_MS = 300;
const HISTORY_COMMIT_DEBOUNCE_MS = 700;

function loadRecentSearches(): RecentSearch[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(RECENT_SEARCHES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as Array<{
      id: string;
      query: string;
      timestamp: string;
    }>;
    return parsed.map((r) => ({ ...r, timestamp: new Date(r.timestamp) }));
  } catch {
    return [];
  }
}

function loadFavoriteIds(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(FAVORITES_KEY);
    if (!raw) return new Set();
    return new Set(JSON.parse(raw) as string[]);
  } catch {
    return new Set();
  }
}

function applyFavorites(assets: Asset[], favoriteIds: Set<string>): Asset[] {
  return assets.map((a) => ({ ...a, isFavorited: favoriteIds.has(a.id) }));
}

export function useLibrary() {
  const [assets, setAssets] = useState<Asset[]>(() =>
    applyFavorites(mockAssets, loadFavoriteIds()),
  );
  const [searchInput, setSearchInput] = useState('');
  const searchQuery = useDebounce(searchInput, FILTER_DEBOUNCE_MS);
  const historyQuery = useDebounce(searchInput, HISTORY_COMMIT_DEBOUNCE_MS);
  const [activeTab, setActiveTab] = useState<LibraryTab>('featured');
  const [recentSearches, setRecentSearches] =
    useState<RecentSearch[]>(loadRecentSearches);
  const [modalState, setModalState] = useState<ModalState>({
    type: null,
    asset: null,
  });
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [requestForm, setRequestForm] = useState({ reason: '', email: '' });
  const [newRequestForm, setNewRequestForm] = useState<NewRequestForm>({
    email: '',
    assetType: 'any',
    name: '',
    reason: '',
  });

  // Filter assets based on search query and active tab
  const filteredAssets = useMemo(() => {
    let result = assets;

    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (a) =>
          a.name.toLowerCase().includes(query) ||
          a.shortDescription.toLowerCase().includes(query) ||
          a.tags.some((t) => t.toLowerCase().includes(query)),
      );
    }

    if (activeTab === 'layout') {
      result = result.filter((a) => a.type === 'layout');
    } else if (activeTab === 'templates') {
      result = result.filter((a) => a.type === 'storyboard');
    }

    return result;
  }, [assets, searchQuery, activeTab]);

  const featuredAssets = useMemo(() => assets.slice(0, 4), [assets]);
  const trendingAssets = useMemo(() => assets.slice(2, 6), [assets]);
  const layoutAssets = useMemo(
    () => assets.filter((a) => a.type === 'layout'),
    [assets],
  );
  const storyboardAssets = useMemo(
    () => assets.filter((a) => a.type === 'storyboard'),
    [assets],
  );

  const handleSearch = useCallback((query: string) => {
    setSearchInput(query);
  }, []);

  useEffect(() => {
    const trimmed = historyQuery.trim();
    if (!trimmed) return;
    const lower = trimmed.toLowerCase();
    setRecentSearches((prev) => {
      const pruned = prev.filter((r) => {
        const rl = r.query.toLowerCase();
        if (rl === lower) return false;
        if (lower.startsWith(rl)) return false;
        return true;
      });
      return [
        { id: Date.now().toString(), query: trimmed, timestamp: new Date() },
        ...pruned,
      ].slice(0, MAX_RECENT_SEARCHES);
    });
  }, [historyQuery]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      window.localStorage.setItem(
        RECENT_SEARCHES_KEY,
        JSON.stringify(recentSearches),
      );
    } catch {
      /* ignore */
    }
  }, [recentSearches]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    try {
      const ids = assets.filter((a) => a.isFavorited).map((a) => a.id);
      window.localStorage.setItem(FAVORITES_KEY, JSON.stringify(ids));
    } catch {
      /* ignore */
    }
  }, [assets]);

  const clearSearch = useCallback(() => {
    setSearchInput('');
    setIsSearchFocused(false);
  }, []);

  const clearRecentSearches = useCallback(() => {
    setRecentSearches([]);
    setIsSearchFocused(false);
  }, []);

  const removeRecentSearch = useCallback((id: string) => {
    setRecentSearches((prev) => prev.filter((r) => r.id !== id));
  }, []);

  const toggleFavorite = useCallback((assetId: string) => {
    setAssets((prev) =>
      prev.map((a) =>
        a.id === assetId ? { ...a, isFavorited: !a.isFavorited } : a,
      ),
    );
    // Keep modal asset in sync
    setModalState((prev) =>
      prev.asset?.id === assetId
        ? {
            ...prev,
            asset: { ...prev.asset, isFavorited: !prev.asset.isFavorited },
          }
        : prev,
    );
  }, []);

  const openAssetModal = useCallback((asset: Asset) => {
    setModalState({ type: 'asset-base', asset });
  }, []);

  const openKpiModal = useCallback((asset: Asset) => {
    setModalState({ type: 'kpi', asset });
  }, []);

  const openDataVizModal = useCallback((asset: Asset) => {
    setModalState({ type: 'dataviz', asset });
  }, []);

  const openLayoutModal = useCallback((asset: Asset) => {
    setModalState({ type: 'layout', asset });
  }, []);

  const openStoryboardModal = useCallback((asset: Asset) => {
    setModalState({ type: 'storyboard', asset });
  }, []);

  const openRequestModal = useCallback((asset: Asset) => {
    setModalState({ type: 'request-access', asset });
  }, []);

  const openNewRequestModal = useCallback(() => {
    setModalState({ type: 'new-request', asset: null });
  }, []);

  const closeModal = useCallback(() => {
    setModalState({ type: null, asset: null });
    setRequestForm({ reason: '', email: '' });
    setNewRequestForm({ email: '', assetType: 'any', name: '', reason: '' });
  }, []);

  const goBackToBase = useCallback((asset: Asset) => {
    setModalState({ type: 'asset-base', asset });
  }, []);

  const copyLink = useCallback((asset: Asset) => {
    const url = `${window.location.origin}/library/asset/${asset.id}`;
    navigator.clipboard.writeText(url).catch(() => {});
  }, []);

  const submitRequest = useCallback(() => {
    // Assumption: In a real app this would POST to an API
    console.info('Access request submitted', {
      asset: modalState.asset?.id,
      ...requestForm,
    });
    closeModal();
  }, [modalState.asset, requestForm, closeModal]);

  const submitNewRequest = useCallback(() => {
    console.info('New asset request submitted', newRequestForm);
    closeModal();
  }, [newRequestForm, closeModal]);

  return {
    assets,
    filteredAssets,
    featuredAssets,
    trendingAssets,
    layoutAssets,
    storyboardAssets,
    searchInput,
    searchQuery,
    activeTab,
    recentSearches,
    modalState,
    isSearchFocused,
    requestForm,
    newRequestForm,
    setActiveTab,
    setIsSearchFocused,
    setRequestForm,
    setNewRequestForm,
    handleSearch,
    clearSearch,
    clearRecentSearches,
    removeRecentSearch,
    toggleFavorite,
    openAssetModal,
    openKpiModal,
    openDataVizModal,
    openLayoutModal,
    openStoryboardModal,
    openRequestModal,
    openNewRequestModal,
    closeModal,
    goBackToBase,
    copyLink,
    submitRequest,
    submitNewRequest,
  };
}
