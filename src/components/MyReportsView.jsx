import { FileText, Plus, RotateCcw, ShieldCheck } from 'lucide-react';
import ItemCard from './ItemCard.jsx';

export default function MyReportsView({
  myItems,
  claims,
  matchCountByItem,
  topScoreByItem,
  onSelectItem,
  onOpenReport,
  onResetDemo,
}) {
  return (
    <div className="space-y-6">
      {/* Header */}
      <section className="flex flex-col justify-between gap-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-xs sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-slate-900">
            My Reports &amp; Claims
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Everything you post or claim is saved privately inside this browser using{' '}
            <code className="rounded bg-slate-100 px-1.5 py-0.5 text-xs font-semibold text-slate-700">
              localStorage
            </code>
            .
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={onResetDemo}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
          >
            <RotateCcw className="h-4 w-4" />
            Reset Demo Data
          </button>
          <button
            type="button"
            onClick={() => onOpenReport('lost')}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
          >
            <Plus className="h-4 w-4" />
            New Report
          </button>
        </div>
      </section>

      {/* Submitted Reports */}
      <section>
        <h2 className="font-display mb-3 text-lg font-bold text-slate-900">
          Items You Reported ({myItems.length})
        </h2>

        {myItems.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {myItems.map((item) => (
              <ItemCard
                key={item.id}
                item={item}
                matchCount={matchCountByItem.get(item.id) || 0}
                topMatchScore={topScoreByItem.get(item.id) || 0}
                onSelect={onSelectItem}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
              <FileText className="h-6 w-6" />
            </div>
            <h3 className="font-display mt-3 text-base font-bold text-slate-900">
              You haven&apos;t posted any reports yet
            </h3>
            <p className="mt-1 max-w-sm text-sm text-slate-500">
              Try posting a lost bottle or found earbuds to watch FindIt automatically
              detect matching campus items!
            </p>
            <div className="mt-5 flex flex-wrap justify-center gap-2.5">
              <button
                type="button"
                onClick={() => onOpenReport('lost')}
                className="rounded-xl bg-rose-600 px-4 py-2 text-sm font-semibold text-white hover:bg-rose-700"
              >
                Report Lost Item
              </button>
              <button
                type="button"
                onClick={() => onOpenReport('found')}
                className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
              >
                Report Found Item
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Submitted Claims */}
      <section>
        <h2 className="font-display mb-3 text-lg font-bold text-slate-900">
          Verification Claims Submitted ({claims.length})
        </h2>

        {claims.length > 0 ? (
          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {claims.map((claim) => (
              <div
                key={claim.id}
                className="rounded-2xl border border-indigo-100 bg-white p-4 shadow-xs"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-50 text-indigo-600">
                      <ShieldCheck className="h-4 w-4" />
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900">
                        {claim.itemTitle}
                      </h3>
                      <p className="text-xs text-slate-500">
                        By {claim.claimantName} · {claim.claimantContact}
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-bold text-indigo-700">
                    Pending
                  </span>
                </div>
                <p className="mt-2.5 rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
                  &ldquo;{claim.verificationNote}&rdquo;
                </p>
              </div>
            ))}
          </div>
        ) : (
          <p className="rounded-2xl border border-slate-200/80 bg-white px-5 py-6 text-sm text-slate-500">
            No claims submitted yet. Open any found item or match card and click{' '}
            <strong className="text-slate-700">Start Claim</strong> to test the
            verification flow.
          </p>
        )}
      </section>
    </div>
  );
}
