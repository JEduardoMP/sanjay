import { FC, RefObject } from 'react';
import { RecentSearch } from '../../../types';

interface SearchBarProps {
  value: string;
  isFocused: boolean;
  recentSearches: RecentSearch[];
  inputRef?: RefObject<HTMLInputElement>;
  onChange: (value: string) => void;
  onClear: () => void;
  onFocus: () => void;
  onBlur: () => void;
  onRecentSelect: (query: string) => void;
  onRecentRemove: (id: string) => void;
  onClearHistory: () => void;
}

export const SearchBar: FC<SearchBarProps> = ({
  value,
  isFocused,
  recentSearches,
  inputRef,
  onChange,
  onClear,
  onFocus,
  onBlur,
  onRecentSelect,
  onRecentRemove,
  onClearHistory,
}) => {
  const showDropdown = isFocused && !value && recentSearches.length > 0;

  return (
    <div className="relative mb-6">
      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm">
        🔍
      </span>
      <input
        ref={inputRef}
        type="text"
        placeholder="Type to search…"
        className="w-full pl-9 pr-10 py-3 rounded-2xl border border-slate-200 bg-white text-sm text-slate-800 placeholder-slate-300 focus:outline-none focus:ring-2 focus:ring-indigo-300 shadow-sm transition"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        onBlur={() => setTimeout(onBlur, 150)}
      />
      {value && (
        <button
          type="button"
          onClick={onClear}
          className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors text-sm"
        >
          ✕
        </button>
      )}

      {showDropdown && (
        <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 z-20 overflow-hidden">
          <div className="px-4 pt-3 pb-1">
            <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Recent Searches
            </p>
          </div>
          {recentSearches.map((rs) => (
            <div
              key={rs.id}
              className="group flex items-center hover:bg-slate-50 transition-colors"
            >
              <button
                type="button"
                className="flex-1 text-left px-4 py-2.5 text-sm text-slate-600 flex items-center gap-2"
                onMouseDown={() => onRecentSelect(rs.query)}
              >
                <span className="text-slate-300">🕐</span> {rs.query}
              </button>
              <button
                type="button"
                aria-label={`Remove "${rs.query}" from history`}
                className="px-3 py-2.5 text-slate-300 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                onMouseDown={(e) => {
                  e.preventDefault();
                  onRecentRemove(rs.id);
                }}
              >
                ✕
              </button>
            </div>
          ))}
          <div className="px-4 py-2 border-t border-slate-50">
            <button
              type="button"
              className="text-xs text-indigo-500 hover:text-indigo-700"
              onMouseDown={(e) => {
                e.preventDefault();
                onClearHistory();
              }}
            >
              Clear search history
            </button>
          </div>
        </div>
      )}
    </div>
  );
};


