import {
  Calendar,
  CheckCircle2,
  Mail,
  MapPin,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Tag,
  Trash2,
  User,
  X,
} from 'lucide-react';
import { CONFIDENCE_META, getCategoryMeta } from '../data/constants.js';
import { formatRelativeDate, formatShortDate } from '../utils/formatters.js';
import CategoryIcon from './CategoryIcon.jsx';

export default function ItemDetailModal({
  item,
  itemMatches,
  itemsById,
  claims,
  onClose,
  onSelectItem,
  onClaimItem,
  onToggleReturned,
  onDeleteItem,
}) {
  if (!item) return null;

  const category = getCategoryMeta(item.category);
  const isLost = item.type === 'lost';
  const isReturned = item.status === 'returned';
  const itemClaims = claims.filter((c) => c.itemId === item.id);

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/55 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="animate-slide-up flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Image / Banner Header */}
        <div className="relative h-56 w-full shrink-0 overflow-hidden bg-slate-100 sm:h-64">
          {item.image ? (
            <img
              src={item.image}
              alt={item.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <div
              className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${category.iconBgClass}`}
            >
              <CategoryIcon category={item.category} className="h-16 w-16 opacity-85" />
              <span className="mt-2 text-xs font-bold uppercase tracking-widest opacity-70">
                {item.category}
              </span>
            </div>
          )}

          <button
            type="button"
            onClick={onClose}
            className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm backdrop-blur-xs transition hover:bg-white"
            aria-label="Close item details"
          >
            <X className="h-5 w-5" />
          </button>

          <div className="absolute bottom-4 left-4 flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm ${
                isLost ? 'bg-rose-600' : 'bg-emerald-600'
              }`}
            >
              {isLost ? 'Lost Item' : 'Found Item'}
            </span>
            {isReturned && (
              <span className="inline-flex items-center gap-1 rounded-full bg-slate-900/90 px-3 py-1 text-xs font-semibold text-white">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                Returned to Owner
              </span>
            )}
            {item.status === 'claimed' && (
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3 py-1 text-xs font-semibold text-white">
                <ShieldCheck className="h-3.5 w-3.5" />
                Claim Pending
              </span>
            )}
          </div>
        </div>

        {/* Scrollable Details */}
        <div className="overflow-y-auto px-5 py-5 sm:px-7 sm:py-6">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <span
                className={`inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-semibold ${category.bgClass} ${category.textClass} ${category.borderClass}`}
              >
                {item.category}
              </span>
              <h2 className="font-display mt-2 text-2xl font-extrabold text-slate-900">
                {item.title}
              </h2>
            </div>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {item.description}
          </p>

          {/* Details Grid */}
          <div className="mt-5 grid grid-cols-1 gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-4 sm:grid-cols-2">
            <div className="flex items-start gap-2.5 text-sm">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Location
                </p>
                <p className="font-semibold text-slate-800">{item.location}</p>
                {item.specificSpot && (
                  <p className="text-xs text-slate-500">{item.specificSpot}</p>
                )}
              </div>
            </div>

            <div className="flex items-start gap-2.5 text-sm">
              <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Date {isLost ? 'Lost' : 'Found'}
                </p>
                <p className="font-semibold text-slate-800">
                  {formatShortDate(item.date)}
                </p>
                <p className="text-xs text-slate-500">
                  {formatRelativeDate(item.date)}
                </p>
              </div>
            </div>

            {(item.color || item.brand) && (
              <div className="flex items-start gap-2.5 text-sm">
                <Palette className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                    Appearance
                  </p>
                  <p className="font-semibold text-slate-800">
                    {[item.color, item.brand].filter(Boolean).join(' · ')}
                  </p>
                </div>
              </div>
            )}

            <div className="flex items-start gap-2.5 text-sm">
              <User className="mt-0.5 h-4 w-4 shrink-0 text-indigo-500" />
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">
                  Reported By
                </p>
                <p className="font-semibold text-slate-800">{item.contactName}</p>
                <p className="inline-flex items-center gap-1 text-xs text-slate-500">
                  <Mail className="h-3 w-3" />
                  {item.contactInfo}
                </p>
              </div>
            </div>
          </div>

          {/* Pending Claims Summary */}
          {itemClaims.length > 0 && (
            <div className="mt-5 rounded-2xl border border-indigo-200 bg-indigo-50/60 p-4">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-indigo-900">
                <Tag className="h-4 w-4 text-indigo-600" />
                Verification Requests ({itemClaims.length})
              </h3>
              <ul className="mt-2 space-y-2">
                {itemClaims.map((claim) => (
                  <li
                    key={claim.id}
                    className="rounded-xl bg-white p-3 text-xs text-slate-700 shadow-xs"
                  >
                    <div className="flex items-center justify-between font-semibold text-slate-900">
                      <span>{claim.claimantName}</span>
                      <span className="text-slate-500">{claim.claimantContact}</span>
                    </div>
                    <p className="mt-1 text-slate-600">{claim.verificationNote}</p>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5">
            {!isReturned && !isLost && (
              <button
                type="button"
                onClick={() => onClaimItem(item)}
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <ShieldCheck className="h-4 w-4" />
                This Is Mine — Claim Item
              </button>
            )}

            <button
              type="button"
              onClick={() => onToggleReturned(item.id)}
              className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                isReturned
                  ? 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              {isReturned ? (
                <>
                  <RotateCcw className="h-4 w-4" />
                  Reopen Report
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  Mark as Returned
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => onDeleteItem(item.id)}
              className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-rose-200 px-3.5 py-2.5 text-sm font-semibold text-rose-600 transition hover:bg-rose-50"
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </button>
          </div>

          {/* Suggested Smart Matches for This Item */}
          {!isReturned && itemMatches.length > 0 && (
            <div className="mt-6 border-t border-slate-100 pt-5">
              <h3 className="font-display flex items-center gap-2 text-base font-bold text-slate-900">
                <Sparkles className="h-4 w-4 text-indigo-600" />
                Smart Matches for This Item ({itemMatches.length})
              </h3>
              <div className="mt-3 space-y-2.5">
                {itemMatches.map((match) => {
                  const otherId = isLost ? match.foundItemId : match.lostItemId;
                  const otherItem = itemsById.get(otherId);
                  if (!otherItem) return null;
                  const meta = CONFIDENCE_META[match.confidence];

                  return (
                    <button
                      key={match.id}
                      type="button"
                      onClick={() => onSelectItem(otherItem)}
                      className="flex w-full items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50/30"
                    >
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase text-white ${
                              otherItem.type === 'lost'
                                ? 'bg-rose-600'
                                : 'bg-emerald-600'
                            }`}
                          >
                            {otherItem.type}
                          </span>
                          <span className="truncate text-sm font-bold text-slate-900">
                            {otherItem.title}
                          </span>
                        </div>
                        <p className="mt-1 truncate text-xs text-slate-500">
                          {match.reasons.slice(0, 3).join(' · ')}
                        </p>
                      </div>
                      <span
                        className={`shrink-0 rounded-xl border px-2.5 py-1 text-xs font-extrabold ${meta.bgClass} ${meta.textClass} ${meta.borderClass}`}
                      >
                        {match.score}%
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
