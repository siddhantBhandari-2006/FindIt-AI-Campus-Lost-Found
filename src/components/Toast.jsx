import { AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';

const STYLES = {
  success: {
    bg: 'bg-slate-900 text-white border-slate-800',
    icon: CheckCircle2,
    iconColor: 'text-emerald-400',
  },
  error: {
    bg: 'bg-rose-600 text-white border-rose-500',
    icon: AlertTriangle,
    iconColor: 'text-white',
  },
  info: {
    bg: 'bg-indigo-600 text-white border-indigo-500',
    icon: Info,
    iconColor: 'text-indigo-100',
  },
};

export default function Toast({ toast, onDismiss }) {
  if (!toast) return null;
  const style = STYLES[toast.type] || STYLES.success;
  const Icon = style.icon;

  return (
    <div className="pointer-events-none fixed bottom-5 left-1/2 z-50 w-full max-w-md -translate-x-1/2 px-4 sm:left-auto sm:right-6 sm:translate-x-0">
      <div
        role="status"
        className={`animate-toast-in pointer-events-auto flex items-center gap-3 rounded-2xl border px-4 py-3 shadow-xl ${style.bg}`}
      >
        <Icon className={`h-5 w-5 shrink-0 ${style.iconColor}`} />
        <p className="flex-1 text-sm font-medium">{toast.message}</p>
        <button
          type="button"
          onClick={onDismiss}
          className="rounded-lg p-1 opacity-75 transition hover:bg-white/15 hover:opacity-100"
          aria-label="Dismiss notification"
        >
          <X className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
