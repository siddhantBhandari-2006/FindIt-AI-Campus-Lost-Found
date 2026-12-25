import { useMemo, useState } from 'react';
import { Info, RotateCcw, Sparkles } from 'lucide-react';
import { CATEGORIES } from '../data/constants.js';
import MatchCard from './MatchCard.jsx';

const CONFIDENCE_TABS = [
  { id: 'all', label: 'All Matches' },
  { id: 'high', label: 'High (80%+)' },
  { id: 'strong', label: 'Strong (60%+)' },
  { id: 'possible', label: 'Possible (40%+)' },
];

export default function MatchesView({
  matches,
  itemsById,
  dismissedCount,
  onSelectItem,
  onClaimItem,
  onDismissMatch,
  onRestoreDismissed,
  onOpenReport,
}) {
  const [confidenceFilter, setConfidenceFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const filteredMatches = useMemo(() => {
    return matches.filter((match) => {
      if (confidenceFilter === 'high' && match.score < 80) return false;
      if (confidenceFilter === 'strong' && match.score < 60) return false;
      if (confidenceFilter === 'possible' && match.score < 40) return false;

      if (categoryFilter !== 'all') {
        const lostItem = itemsById.get(match.lostItemId);
        const foundItem = itemsById.get(match.foundItemId);
        if (
          lostItem?.category !== categoryFilter &&
          foundItem?.category !== categoryFilter
        ) {
          return false;
        }
      }
      return true;
    });
  }, [matches, confidenceFilter, categoryFilter, itemsById]);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <section className="relative overflow-hidden rounded-3xl border border-indigo-100 bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 max-w-2xl">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-semibold backdrop-blur-xs">
            <Sparkles className="h-3.5 w-3.5 text-amber-300" />
            Explainable Smart Matching Engine
          </span>
          <h1 className="font-display mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Potential Lost &amp; Found Matches
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-indigo-100 sm:text-base">
            Every open lost report is automatically compared with open found reports
            using category (30%), smart text &amp; synonyms (35%), campus proximity
            (15%), date closeness (10%), and color/brand signals (10%).
          </p>
        </div>
        <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 right-24 h-48 w-48 rounded-full bg-violet-400/25 blur-2xl" />
      </section>

      {/* Filter Toolbar */}
      <section className="flex flex-col gap-3 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-xs sm:flex-row sm:items-center sm:justify-between">
        <div className="no-scrollbar flex gap-1 overflow-x-auto rounded-xl bg-slate-100 p-1">
          {CONFIDENCE_TABS.map((tab) => {
            const active = confidenceFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setConfidenceFilter(tab.id)}
                className={`shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'bg-white text-indigo-700 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter matches by category"
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-medium text-slate-700 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100 sm:text-sm"
          >
            <option value="all">All Categories</option>
            {CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>

          {dismissedCount > 0 && (
            <button
              type="button"
              onClick={onRestoreDismissed}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition hover:bg-slate-50 hover:text-slate-900"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore {dismissedCount} dismissed
            </button>
          )}
        </div>
      </section>

      {/* Matches List or Empty State */}
      {filteredMatches.length > 0 ? (
        <div className="space-y-4">
          {filteredMatches.map((match) => (
            <MatchCard
              key={match.id}
              match={match}
              lostItem={itemsById.get(match.lostItemId)}
              foundItem={itemsById.get(match.foundItemId)}
              onSelectItem={onSelectItem}
              onClaimItem={onClaimItem}
              onDismissMatch={onDismissMatch}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
            <Info className="h-7 w-7" />
          </div>
          <h3 className="font-display mt-4 text-lg font-bold text-slate-900">
            No matches for this filter yet
          </h3>
          <p className="mt-1 max-w-md text-sm text-slate-500">
            Try switching to “All Matches” or post a new lost or found report to see
            the smart matcher pair it automatically.
          </p>
          <button
            type="button"
            onClick={() => onOpenReport('found')}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-700"
          >
            <Sparkles className="h-4 w-4" />
            Report an Item
          </button>
        </div>
      )}
    </div>
  );
}
