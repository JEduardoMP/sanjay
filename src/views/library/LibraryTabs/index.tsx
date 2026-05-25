import { FC } from 'react';
import { LibraryTab } from '../../../types';

interface LibraryTabsProps {
  activeTab: LibraryTab;
  onTabChange: (tab: LibraryTab) => void;
}

const TABS: ReadonlyArray<{ key: LibraryTab; label: string }> = [
  { key: 'featured', label: 'Featured' },
  { key: 'all', label: 'All' },
  { key: 'layout', label: 'Layout' },
  { key: 'templates', label: 'Templates' },
];

const LibraryTabs: FC<LibraryTabsProps> = ({ activeTab, onTabChange }) => (
  <div
    role="tablist"
    className="flex gap-1 mb-6 bg-slate-100 rounded-xl p-1 w-fit"
  >
    {TABS.map((tab) => (
      <button
        type="button"
        key={tab.key}
        role="tab"
        aria-selected={activeTab === tab.key}
        onClick={() => onTabChange(tab.key)}
        className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all duration-150 ${
          activeTab === tab.key
            ? 'bg-white text-slate-900 shadow-sm'
            : 'text-slate-500 hover:text-slate-700'
        }`}
      >
        {tab.label}
      </button>
    ))}
  </div>
);

export default LibraryTabs;
