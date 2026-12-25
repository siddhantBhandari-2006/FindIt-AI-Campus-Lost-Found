import { Calendar, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { getCategoryMeta } from '../data/constants.js';
import { formatRelativeDate } from '../utils/formatters.js';
import CategoryIcon from './CategoryIcon.jsx';

export default function ItemCard({ item, matchCount = 0, topMatchScore = 0, onSelect }) {
  const category = getCategoryMeta(item.category);
  const isLost = item.type === 'lost';
  const isResolved = item.status === 'returned' || item.status === 'claimed';

  return (
    <article
      onClick={() => onSelect(item)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item);
        }
      }}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-indigo-400"
    >
      {/* Visual Header: Uploaded Photo or Clean Category Placeholder */}
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        {item.image ? (
          <img
            src={item.image}
            alt={item.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div
            className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${category.iconBgClass}`}
          >
            <CategoryIcon category={item.category} className="h-12 w-12 opacity-85 transition-transform duration-300 group-hover:scale-110" />
            <span className="mt-2 text-xs font-semibold uppercase tracking-wider opacity-75">
              {item.category}
            </span>
          </div>
        )}

        {/* Status / Type Badges */}
        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide shadow-xs ${
              isLost
                ? 'bg-rose-600 text-white'
                : 'bg-emerald-600 text-white'
            }`}
          >
            {isLost ? 'Lost' : 'Found'}
          </span>
          {isResolved && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
              <CheckCircle2 className="h-3 w-3 text-emerald-400" />
              {item.status === 'returned' ? 'Returned' : 'Claimed'}
            </span>
          )}
          {item.isMine && (
            <span className="inline-flex items-center rounded-full bg-indigo-600/95 px-2 py-1 text-[11px] font-semibold text-white shadow-xs">
              Yours
            </span>
          )}
        </div>

        {/* Smart Match Pill */}
        {!isResolved && matchCount > 0 && (
          <div className="absolute right-3 top-3">
            <span className="inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-bold text-indigo-700 shadow-sm ring-1 ring-indigo-200/80 backdrop-blur-xs">
              <Sparkles className="h-3 w-3 text-indigo-500" />
              {topMatchScore}% Match
            </span>
          </div>
        )}
      </div>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2">
          <span
            className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-semibold ${category.bgClass} ${category.textClass} ${category.borderClass}`}
          >
            {item.category}
          </span>
          {item.color && (
            <span className="text-[11px] font-medium text-slate-500">
              {item.color}
            </span>
          )}
        </div>

        <h3 className="font-display mt-2.5 line-clamp-1 text-base font-bold text-slate-900 transition-colors group-hover:text-indigo-700">
          {item.title}
        </h3>

        <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600">
          {item.description}
        </p>

        {/* Meta Footer */}
        <div className="mt-auto space-y-1.5 border-t border-slate-100 pt-3 text-xs text-slate-500">
          <div className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            <span className="truncate font-medium text-slate-700">{item.location}</span>
            {item.specificSpot && (
              <span className="truncate text-slate-400">· {item.specificSpot}</span>
            )}
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
              {formatRelativeDate(item.date)}
            </span>
            {!isResolved && matchCount > 1 && (
              <span className="font-semibold text-indigo-600">
                {matchCount} matches
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
