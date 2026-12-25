import {
  AlertCircle,
  CheckCircle2,
  PackageSearch,
  Sparkles,
} from 'lucide-react';

export default function StatsBar({ stats, onQuickFilter }) {
  const cards = [
    {
      label: 'Open Lost',
      value: stats.openLost,
      icon: AlertCircle,
      iconClass: 'bg-rose-50 text-rose-600',
      ringHover: 'hover:border-rose-200',
      hint: 'Students looking',
      action: () => onQuickFilter({ status: 'lost' }),
    },
    {
      label: 'Open Found',
      value: stats.openFound,
      icon: PackageSearch,
      iconClass: 'bg-emerald-50 text-emerald-600',
      ringHover: 'hover:border-emerald-200',
      hint: 'Waiting for owner',
      action: () => onQuickFilter({ status: 'found' }),
    },
    {
      label: 'Smart Matches',
      value: stats.totalMatches,
      icon: Sparkles,
      iconClass: 'bg-indigo-50 text-indigo-600',
      ringHover: 'hover:border-indigo-200',
      hint: `${stats.highMatches} high confidence`,
      action: () => onQuickFilter({ navigate: 'matches' }),
    },
    {
      label: 'Items Returned',
      value: stats.returned,
      icon: CheckCircle2,
      iconClass: 'bg-amber-50 text-amber-600',
      ringHover: 'hover:border-amber-200',
      hint: 'Reunited on campus',
      action: () => onQuickFilter({ status: 'resolved' }),
    },
  ];

  return (
    <section className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <button
            key={card.label}
            type="button"
            onClick={card.action}
            className={`group flex flex-col justify-between rounded-2xl border border-slate-200/80 bg-white p-4 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:shadow-md ${card.ringHover} sm:p-5`}
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {card.label}
              </span>
              <span
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-transform group-hover:scale-105 ${card.iconClass}`}
              >
                <Icon className="h-4.5 w-4.5" />
              </span>
            </div>
            <div className="mt-3">
              <p className="font-display text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                {card.value}
              </p>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {card.hint}
              </p>
            </div>
          </button>
        );
      })}
    </section>
  );
}
