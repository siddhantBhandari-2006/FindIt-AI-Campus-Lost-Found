import { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export default function ClaimModal({ item, onClose, onSubmitClaim }) {
  const [claimantName, setClaimantName] = useState('');
  const [claimantContact, setClaimantContact] = useState('');
  const [verificationNote, setVerificationNote] = useState('');
  const [error, setError] = useState('');

  if (!item) return null;

  const handleSubmit = (event) => {
    event.preventDefault();
    if (
      claimantName.trim().length < 2 ||
      claimantContact.trim().length < 4 ||
      verificationNote.trim().length < 8
    ) {
      setError('Please enter your name, contact info, and a short verifying detail.');
      return;
    }

    onSubmitClaim({
      id: `claim-${Date.now().toString(36)}`,
      itemId: item.id,
      itemTitle: item.title,
      claimantName: claimantName.trim(),
      claimantContact: claimantContact.trim(),
      verificationNote: verificationNote.trim(),
      createdAt: new Date().toISOString(),
    });
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="animate-slide-up w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between border-b border-slate-100 px-6 py-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <h2 className="font-display text-lg font-extrabold text-slate-900">
                Verify &amp; Claim Item
              </h2>
              <p className="text-xs text-slate-500">Prove ownership to claim safely</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close claim dialog"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 px-6 py-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5">
            <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-400">
              Claiming
            </p>
            <p className="text-sm font-bold text-slate-900">{item.title}</p>
            <p className="text-xs text-slate-500">Held by {item.contactName}</p>
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Your Full Name *
            </label>
            <input
              type="text"
              value={claimantName}
              onChange={(e) => setClaimantName(e.target.value)}
              placeholder="e.g., Maya Patel"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Email or Phone *
            </label>
            <input
              type="text"
              value={claimantContact}
              onChange={(e) => setClaimantContact(e.target.value)}
              placeholder="e.g., maya@campus.edu"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-semibold text-slate-700">
              Verifying Detail *
            </label>
            <textarea
              rows={3}
              value={verificationNote}
              onChange={(e) => setVerificationNote(e.target.value)}
              placeholder="Describe something unique (lock-screen wallpaper, sticker, initials, or contents)..."
              className="w-full resize-none rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
            />
          </div>

          {error && (
            <p className="rounded-lg bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
              {error}
            </p>
          )}

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="rounded-xl bg-indigo-600 px-5 py-2 text-sm font-bold text-white shadow-sm hover:bg-indigo-700"
            >
              Submit Claim
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
