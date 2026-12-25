import { useState } from 'react';
import {
  ArrowLeftRight,
  Calendar,
  ChevronDown,
  ChevronUp,
  EyeOff,
  MapPin,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CONFIDENCE_META, getCategoryMeta } from '../data/constants.js';
import { formatRelativeDate } from '../utils/formatters.js';
import CategoryIcon from './CategoryIcon.jsx';

function MiniItemPanel({ item, onSelect }) {
  const category = getCategoryMeta(item.category);
  const isLost = item.type === 'lost';

  return (
    <button
      type="button"
      onClick={() => onSelect(item)}
      className="group flex flex-1 items-start gap-3.5 rounded-2xl border border-slate-200/80 bg-slate-50/60 p-3.5 text-left transition hover:border-indigo-300 hover:bg-white"
    >
      {/* Thumbnail */}
      <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-slate-100">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover"
          />
        ) : (
          <div
            className={`flex h-full w-full items-center justify-center bg-gradient-to-br ${category.iconBgClass}`}
          >
            <CategoryIcon category={item.category} className="h-7 w-7 opacity-85" />
          </div>
        )}
      </div>

      {/* Info */}
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-white ${
              isLost ? 'bg-rose-600' : 'bg-emerald-600'
            }`}
          >
            {isLost ? 'Lost' : 'Found'}
          </span>
          {item.isMine && (
            <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-700">
              Yours
            </span>
          )}
        </div>
        <h4 className="font-display mt-1 truncate text-sm font-bold text-slate-900 group-hover:text-indigo-700">
          {item.title}
        </h4>
        <p className="mt-0.5 line-clamp-2 text-xs text-slate-600">
          {item.description}
        </p>
        <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3 w-3 text-slate-400" />
            {item.location}
          </span>
          <span className="inline-flex items-center gap-1">
            <Calendar className="h-3 w-3 text-slate-400" />
            {formatRelativeDate(item.date)}
          </span>
        </div>
      </div>
    </button>
  );
}

export default function MatchCard({
  match,
  lostItem,
  foundItem,
  onSelectItem,
  onClaimItem,
  onDismissMatch,
}) {
  const [showBreakdown, setShowBreakdown] = useState(false);
  const meta = CONFIDENCE_META[match.confidence] || CONFIDENCE_META.possible;

  if (!lostItem || !foundItem) return null;

  const breakdownRows = [
    { label: 'Category', ...match.breakdown.category },
    { label: 'Text & Synonyms', ...match.breakdown.text },
    { label: 'Location', ...match.breakdown.location },
    { label: 'Date Closeness', ...match.breakdown.date },
    { label: 'Color & Brand', ...match.breakdown.details },
  ];

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-4 shadow-xs transition-shadow hover:shadow-md sm:p-5">
      {/* Header: Score Meter + Confidence Badge */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <div
            className={`flex h-12 min-w-[56px] items-center justify-center rounded-2xl border px-2.5 font-display text-lg font-extrabold ${meta.bgClass} ${meta.textClass} ${meta.borderClass}`}
          >
            {match.score}%
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <Sparkles className={`h-4 w-4 ${meta.textClass}`} />
              <span className={`text-sm font-bold ${meta.textClass}`}>
                {meta.label}
              </span>
            </div>
            <div className="mt-1.5 h-2 w-36 overflow-hidden rounded-full bg-slate-100 sm:w-44">
              <div
                className={`h-full rounded-full transition-all duration-500 ${meta.barClass}`}
                style={{ width: `${match.score}%` }}
              />
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onDismissMatch(match.id)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:bg-slate-100 hover:text-slate-900"
            title="Hide this match suggestion"
          >
            <EyeOff className="h-3.5 w-3.5" />
            Dismiss
          </button>
          <button
            type="button"
            onClick={() => onClaimItem(foundItem)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs transition hover:bg-indigo-700"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Start Claim
          </button>
        </div>
      </div>

      {/* Side-by-Side Pair Comparison */}
      <div className="mt-4 flex flex-col items-stretch gap-3 lg:flex-row lg:items-center">
        <MiniItemPanel item={lostItem} onSelect={onSelectItem} />
        <div className="flex items-center justify-center">
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-indigo-100 bg-indigo-50 text-indigo-600">
            <ArrowLeftRight className="h-4 w-4 rotate-90 lg:rotate-0" />
          </span>
        </div>
        <MiniItemPanel item={foundItem} onSelect={onSelectItem} />
      </div>

      {/* Explainable Match Reasons */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3.5">
        <div className="flex flex-wrap gap-1.5">
          {match.reasons.map((reason) => (
            <span
              key={reason}
              className="inline-flex items-center rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
            >
              {reason}
            </span>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setShowBreakdown((prev) => !prev)}
          className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800"
        >
          Score Breakdown
          {showBreakdown ? (
            <ChevronUp className="h-3.5 w-3.5" />
          ) : (
            <ChevronDown className="h-3.5 w-3.5" />
          )}
        </button>
      </div>

      {/* Beginner-Friendly Score Breakdown */}
      {showBreakdown && (
        <div className="animate-fade-in mt-3 grid grid-cols-1 gap-2.5 rounded-2xl bg-slate-50 p-3.5 sm:grid-cols-2 lg:grid-cols-5">
          {breakdownRows.map((row) => {
            const pct = Math.round((row.earned / row.max) * 100);
            return (
              <div key={row.label} className="space-y-1">
                <div className="flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-slate-600">{row.label}</span>
                  <span className="text-slate-900">
                    {row.earned}/{row.max}
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className={`h-full rounded-full ${meta.barClass}`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </article>
  );
}
