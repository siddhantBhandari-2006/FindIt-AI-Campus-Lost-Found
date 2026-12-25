import { useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  SearchX,
  Sparkles,
} from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import StatsBar from './components/StatsBar.jsx';
import FilterBar from './components/FilterBar.jsx';
import ItemCard from './components/ItemCard.jsx';
import ReportForm from './components/ReportForm.jsx';
import MatchesView from './components/MatchesView.jsx';
import ItemDetailModal from './components/ItemDetailModal.jsx';
import ClaimModal from './components/ClaimModal.jsx';
import MyReportsView from './components/MyReportsView.jsx';
import Toast from './components/Toast.jsx';
import { computeAllMatches, getMatchesForItem } from './utils/matching.js';
import {
  loadClaims,
  loadDismissedMatches,
  loadItems,
  resetAllDemoData,
  saveClaims,
  saveDismissedMatches,
  saveItems,
} from './utils/storage.js';

export default function App() {
  // Persistent app data (loaded from localStorage on first render)
  const [items, setItems] = useState(() => loadItems());
  const [dismissedMatchIds, setDismissedMatchIds] = useState(() =>
    loadDismissedMatches()
  );
  const [claims, setClaims] = useState(() => loadClaims());

  // Navigation & UI state
  const [activeView, setActiveView] = useState('explore'); // 'explore' | 'matches' | 'my-reports'
  const [reportModalType, setReportModalType] = useState(null); // null | 'lost' | 'found'
  const [selectedItemId, setSelectedItemId] = useState(null);
  const [claimTargetItem, setClaimTargetItem] = useState(null);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Explore filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Persist changes back to localStorage automatically
  useEffect(() => {
    saveItems(items);
  }, [items]);

  useEffect(() => {
    saveDismissedMatches(dismissedMatchIds);
  }, [dismissedMatchIds]);

  useEffect(() => {
    saveClaims(claims);
  }, [claims]);

  // Show a brief notification toast
  const showToast = (message, type = 'success') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => setToast(null), 4000);
  };

  // Fast ID -> Item lookup map
  const itemsById = useMemo(() => {
    const map = new Map();
    for (const item of items) {
      map.set(item.id, item);
    }
    return map;
  }, [items]);

  // Run the Smart Matching Engine whenever items or dismissed matches change
  const allMatches = useMemo(
    () => computeAllMatches(items, dismissedMatchIds),
    [items, dismissedMatchIds]
  );

  // Count how many matches (and highest score) belong to each item
  const { matchCountByItem, topScoreByItem } = useMemo(() => {
    const counts = new Map();
    const topScores = new Map();
    for (const match of allMatches) {
      for (const id of [match.lostItemId, match.foundItemId]) {
        counts.set(id, (counts.get(id) || 0) + 1);
        topScores.set(id, Math.max(topScores.get(id) || 0, match.score));
      }
    }
    return { matchCountByItem: counts, topScoreByItem: topScores };
  }, [allMatches]);

  // Live dashboard statistics
  const stats = useMemo(() => {
    const openLost = items.filter((i) => i.type === 'lost' && i.status === 'open').length;
    const openFound = items.filter((i) => i.type === 'found' && i.status === 'open').length;
    const returned = items.filter((i) => i.status === 'returned').length;
    const highMatches = allMatches.filter((m) => m.score >= 80).length;
    const strongMatches = allMatches.filter((m) => m.score >= 60).length;
    return {
      openLost,
      openFound,
      returned,
      totalMatches: allMatches.length,
      highMatches,
      strongMatches,
    };
  }, [items, allMatches]);

  // Filtered & sorted reports for the Explore grid
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = items.filter((item) => {
      if (statusFilter === 'lost' && (item.type !== 'lost' || item.status === 'returned')) {
        return false;
      }
      if (statusFilter === 'found' && (item.type !== 'found' || item.status === 'returned')) {
        return false;
      }
      if (statusFilter === 'resolved' && item.status !== 'returned') {
        return false;
      }
      if (categoryFilter !== 'all' && item.category !== categoryFilter) {
        return false;
      }
      if (locationFilter !== 'all' && item.location !== locationFilter) {
        return false;
      }
      if (query) {
        const searchable = [
          item.title,
          item.description,
          item.category,
          item.location,
          item.specificSpot,
          item.color,
          item.brand,
          item.contactName,
        ]
          .filter(Boolean)
          .join(' ')
          .toLowerCase();
        if (!searchable.includes(query)) return false;
      }
      return true;
    });

    return filtered.sort((a, b) => {
      if (sortBy === 'oldest') {
        return new Date(a.date) - new Date(b.date);
      }
      if (sortBy === 'matches') {
        const diff = (topScoreByItem.get(b.id) || 0) - (topScoreByItem.get(a.id) || 0);
        if (diff !== 0) return diff;
      }
      return new Date(b.createdAt) - new Date(a.createdAt);
    });
  }, [items, searchQuery, statusFilter, categoryFilter, locationFilter, sortBy, topScoreByItem]);

  const myItems = useMemo(
    () => items.filter((item) => item.isMine),
    [items]
  );

  const selectedItem = selectedItemId ? itemsById.get(selectedItemId) : null;
  const selectedItemMatches = useMemo(
    () => getMatchesForItem(selectedItem, allMatches),
    [selectedItem, allMatches]
  );

  // Handlers
  const handleResetFilters = () => {
    setSearchQuery('');
    setStatusFilter('all');
    setCategoryFilter('all');
    setLocationFilter('all');
    setSortBy('newest');
  };

  const handleQuickFilter = ({ status, navigate }) => {
    if (navigate) {
      setActiveView(navigate);
      return;
    }
    setActiveView('explore');
    setStatusFilter(status || 'all');
  };

  const handleSubmitReport = (newItem) => {
    const nextItems = [newItem, ...items];
    setItems(nextItems);
    setReportModalType(null);

    // Check immediately if this new report produced any smart matches!
    const nextMatches = computeAllMatches(nextItems, dismissedMatchIds);
    const newItemMatches = getMatchesForItem(newItem, nextMatches);

    if (newItemMatches.length > 0) {
      const topScore = newItemMatches[0].score;
      setSelectedItemId(newItem.id);
      showToast(
        `Report posted! Found ${newItemMatches.length} smart ${
          newItemMatches.length === 1 ? 'match' : 'matches'
        } (top: ${topScore}%).`,
        'info'
      );
    } else {
      setActiveView('explore');
      showToast(
        `${newItem.type === 'lost' ? 'Lost' : 'Found'} item reported successfully!`
      );
    }
  };

  const handleToggleReturned = (itemId) => {
    const target = itemsById.get(itemId);
    if (!target) return;
    const nextStatus = target.status === 'returned' ? 'open' : 'returned';
    setItems((prev) =>
      prev.map((item) =>
        item.id === itemId ? { ...item, status: nextStatus } : item
      )
    );
    showToast(
      nextStatus === 'returned'
        ? 'Awesome! Item marked as returned.'
        : 'Report reopened and added back to Smart Matching.'
    );
  };

  const handleDeleteItem = (itemId) => {
    setItems((prev) => prev.filter((item) => item.id !== itemId));
    setClaims((prev) => prev.filter((c) => c.itemId !== itemId));
    setSelectedItemId(null);
    showToast('Report deleted.', 'info');
  };

  const handleDismissMatch = (matchId) => {
    setDismissedMatchIds((prev) =>
      prev.includes(matchId) ? prev : [...prev, matchId]
    );
    showToast('Match dismissed. You can restore it anytime.', 'info');
  };

  const handleRestoreDismissed = () => {
    setDismissedMatchIds([]);
    showToast('All dismissed matches restored.');
  };

  const handleSubmitClaim = (claim) => {
    setClaims((prev) => [claim, ...prev]);
    setItems((prev) =>
      prev.map((item) =>
        item.id === claim.itemId && item.status === 'open'
          ? { ...item, status: 'claimed' }
          : item
      )
    );
    setClaimTargetItem(null);
    showToast('Claim submitted! The finder can now verify your details.');
  };

  const handleResetDemo = () => {
    const fresh = resetAllDemoData();
    setItems(fresh);
    setDismissedMatchIds([]);
    setClaims([]);
    handleResetFilters();
    setSelectedItemId(null);
    showToast('Demo campus reports restored to default.');
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50">
      <Navbar
        activeView={activeView}
        onNavigate={setActiveView}
        onOpenReport={(type) => setReportModalType(type)}
        strongMatchCount={stats.strongMatches}
        myReportsCount={myItems.length}
      />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        {activeView === 'explore' && (
          <div className="space-y-6">
            {/* Hero Banner */}
            <section className="bg-hero-pattern relative overflow-hidden rounded-3xl border border-indigo-100 bg-white px-5 py-7 shadow-xs sm:px-8 sm:py-10">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
                <div className="max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3 py-1 text-xs font-bold text-indigo-700">
                    <Sparkles className="h-3.5 w-3.5" />
                    AI-Powered Campus Recovery
                  </span>
                  <h1 className="font-display mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                    Lost something on campus?{' '}
                    <span className="bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">
                      Let FindIt match it.
                    </span>
                  </h1>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
                    Report lost or found belongings in seconds. Our smart matching
                    engine automatically compares descriptions, synonyms, buildings,
                    and dates to reunite students with their gear.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 lg:shrink-0">
                  <button
                    type="button"
                    onClick={() => setReportModalType('lost')}
                    className="inline-flex items-center gap-2 rounded-2xl bg-rose-600 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-rose-200 transition hover:bg-rose-700 active:scale-[0.98]"
                  >
                    <AlertCircle className="h-4.5 w-4.5" />
                    I Lost Something
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportModalType('found')}
                    className="inline-flex items-center gap-2 rounded-2xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white shadow-sm shadow-emerald-200 transition hover:bg-emerald-700 active:scale-[0.98]"
                  >
                    <CheckCircle2 className="h-4.5 w-4.5" />
                    I Found Something
                  </button>
                </div>
              </div>
            </section>

            {/* Live Stats */}
            <StatsBar stats={stats} onQuickFilter={handleQuickFilter} />

            {/* Smart Matches Teaser Callout */}
            {stats.highMatches > 0 && (
              <button
                type="button"
                onClick={() => setActiveView('matches')}
                className="flex w-full items-center justify-between gap-4 rounded-2xl border border-indigo-200 bg-gradient-to-r from-indigo-50 via-white to-violet-50 px-5 py-3.5 text-left transition hover:border-indigo-300 hover:shadow-xs"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-600 text-white shadow-xs">
                    <Sparkles className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      {stats.highMatches} high-confidence{' '}
                      {stats.highMatches === 1 ? 'match' : 'matches'} detected right now!
                    </p>
                    <p className="text-xs text-slate-600">
                      Open Smart Matches to inspect paired lost &amp; found items side-by-side.
                    </p>
                  </div>
                </div>
                <span className="hidden shrink-0 rounded-xl bg-indigo-600 px-3.5 py-2 text-xs font-bold text-white sm:inline-block">
                  View Matches →
                </span>
              </button>
            )}

            {/* Search & Filter Controls */}
            <FilterBar
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusChange={setStatusFilter}
              categoryFilter={categoryFilter}
              onCategoryChange={setCategoryFilter}
              locationFilter={locationFilter}
              onLocationChange={setLocationFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              resultCount={filteredItems.length}
              onResetFilters={handleResetFilters}
            />

            {/* Item Cards Grid */}
            {filteredItems.length > 0 ? (
              <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filteredItems.map((item) => (
                  <ItemCard
                    key={item.id}
                    item={item}
                    matchCount={matchCountByItem.get(item.id) || 0}
                    topMatchScore={topScoreByItem.get(item.id) || 0}
                    onSelect={(selected) => setSelectedItemId(selected.id)}
                  />
                ))}
              </section>
            ) : (
              <section className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
                  <SearchX className="h-7 w-7" />
                </div>
                <h3 className="font-display mt-4 text-lg font-bold text-slate-900">
                  No reports match your filters
                </h3>
                <p className="mt-1 max-w-md text-sm text-slate-500">
                  Try clearing your search or filters—or post a new report so other
                  students know what to look out for.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleResetFilters}
                    className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                  >
                    Clear Filters
                  </button>
                  <button
                    type="button"
                    onClick={() => setReportModalType('lost')}
                    className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                  >
                    Post New Report
                  </button>
                </div>
              </section>
            )}
          </div>
        )}

        {activeView === 'matches' && (
          <MatchesView
            matches={allMatches}
            itemsById={itemsById}
            dismissedCount={dismissedMatchIds.length}
            onSelectItem={(item) => setSelectedItemId(item.id)}
            onClaimItem={(item) => setClaimTargetItem(item)}
            onDismissMatch={handleDismissMatch}
            onRestoreDismissed={handleRestoreDismissed}
            onOpenReport={(type) => setReportModalType(type)}
          />
        )}

        {activeView === 'my-reports' && (
          <MyReportsView
            myItems={myItems}
            claims={claims}
            matchCountByItem={matchCountByItem}
            topScoreByItem={topScoreByItem}
            onSelectItem={(item) => setSelectedItemId(item.id)}
            onOpenReport={(type) => setReportModalType(type)}
            onResetDemo={handleResetDemo}
          />
        )}
      </main>

      {/* Clean Footer */}
      <footer className="mt-10 border-t border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-5 text-center text-xs text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>
            <strong className="font-semibold text-slate-800">FindIt</strong> — AI-Powered
            Campus Lost &amp; Found System
          </p>
          <p>Built with React, JavaScript, Tailwind CSS &amp; Vite · Data saved locally</p>
        </div>
      </footer>

      {/* Modals & Notifications */}
      {reportModalType && (
        <ReportForm
          initialType={reportModalType}
          onClose={() => setReportModalType(null)}
          onSubmitReport={handleSubmitReport}
        />
      )}

      {selectedItem && (
        <ItemDetailModal
          item={selectedItem}
          itemMatches={selectedItemMatches}
          itemsById={itemsById}
          claims={claims}
          onClose={() => setSelectedItemId(null)}
          onSelectItem={(item) => setSelectedItemId(item.id)}
          onClaimItem={(item) => setClaimTargetItem(item)}
          onToggleReturned={handleToggleReturned}
          onDeleteItem={handleDeleteItem}
        />
      )}

      {claimTargetItem && (
        <ClaimModal
          item={claimTargetItem}
          onClose={() => setClaimTargetItem(null)}
          onSubmitClaim={handleSubmitClaim}
        />
      )}

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
