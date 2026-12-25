import { useState } from 'react';
import {
  AlertCircle,
  Camera,
  CheckCircle2,
  ImagePlus,
  Loader2,
  Sparkles,
  Trash2,
  X,
} from 'lucide-react';
import { CAMPUS_LOCATIONS, CATEGORIES, COLOR_OPTIONS } from '../data/constants.js';
import { createItemId, getTodayInputDate } from '../utils/formatters.js';
import { compressImageFile } from '../utils/storage.js';

export default function ReportForm({
  initialType = 'lost',
  onClose,
  onSubmitReport,
}) {
  const [type, setType] = useState(initialType);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Electronics');
  const [description, setDescription] = useState('');
  const [location, setLocation] = useState('Central Library');
  const [specificSpot, setSpecificSpot] = useState('');
  const [date, setDate] = useState(getTodayInputDate());
  const [color, setColor] = useState('');
  const [brand, setBrand] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [image, setImage] = useState(null);
  const [imageError, setImageError] = useState('');
  const [isProcessingImage, setIsProcessingImage] = useState(false);
  const [errors, setErrors] = useState({});

  const isLost = type === 'lost';

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;
    setImageError('');
    setIsProcessingImage(true);
    try {
      const compressed = await compressImageFile(file);
      setImage(compressed);
    } catch (err) {
      setImageError(err.message || 'Could not process that image.');
    } finally {
      setIsProcessingImage(false);
      event.target.value = '';
    }
  };

  const validate = () => {
    const next = {};
    if (title.trim().length < 3) {
      next.title = 'Please enter a short item title (at least 3 characters).';
    }
    if (description.trim().length < 10) {
      next.description = 'Add a few helpful details (color, marks, contents) so Smart Matching works well.';
    }
    if (!location) {
      next.location = 'Please select a campus location.';
    }
    if (!date) {
      next.date = 'Please pick the date.';
    }
    if (contactName.trim().length < 2) {
      next.contactName = 'Please enter your name or campus desk.';
    }
    if (contactInfo.trim().length < 4) {
      next.contactInfo = 'Please provide an email or phone number so you can be reached.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const newItem = {
      id: createItemId(type),
      type,
      status: 'open',
      title: title.trim(),
      category,
      description: description.trim(),
      location,
      specificSpot: specificSpot.trim(),
      date,
      color: color.trim(),
      brand: brand.trim(),
      image,
      contactName: contactName.trim(),
      contactInfo: contactInfo.trim(),
      isMine: true,
      createdAt: new Date().toISOString(),
    };

    onSubmitReport(newItem);
  };

  return (
    <div
      className="animate-fade-in fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="report-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-slide-up flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-100 px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <h2
              id="report-modal-title"
              className="font-display text-xl font-extrabold text-slate-900"
            >
              {isLost ? 'Report a Lost Item' : 'Report a Found Item'}
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Our smart matcher will automatically check for similar campus reports.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-xl p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
            aria-label="Close report form"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto px-5 py-5 sm:px-7">
          {/* Lost / Found Switcher */}
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5">
            <button
              type="button"
              onClick={() => setType('lost')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all ${
                isLost
                  ? 'bg-rose-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <AlertCircle className="h-4 w-4" />
              I Lost Something
            </button>
            <button
              type="button"
              onClick={() => setType('found')}
              className={`flex items-center justify-center gap-2 rounded-xl py-2.5 text-sm font-bold transition-all ${
                !isLost
                  ? 'bg-emerald-600 text-white shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" />
              I Found Something
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {/* Item Title */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Item Title <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={
                  isLost
                    ? 'e.g., Black Hydro Flask Water Bottle'
                    : 'e.g., Found White Earbuds in Clear Case'
                }
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.title
                    ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                    : 'border-slate-200 bg-white focus:border-indigo-500 focus:ring-indigo-100'
                }`}
              />
              {errors.title && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.title}</p>
              )}
            </div>

            {/* Category */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Category <span className="text-rose-500">*</span>
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.label}
                  </option>
                ))}
              </select>
            </div>

            {/* Date */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                {isLost ? 'Date Lost' : 'Date Found'} <span className="text-rose-500">*</span>
              </label>
              <input
                type="date"
                max={getTodayInputDate()}
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.date
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
              />
              {errors.date && (
                <p className="mt-1 text-xs font-medium text-rose-600">{errors.date}</p>
              )}
            </div>

            {/* Campus Location */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Campus Building <span className="text-rose-500">*</span>
              </label>
              <select
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              >
                {CAMPUS_LOCATIONS.map((loc) => (
                  <option key={loc.name} value={loc.name}>
                    {loc.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Specific Spot */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Specific Spot <span className="text-xs font-normal text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                value={specificSpot}
                onChange={(e) => setSpecificSpot(e.target.value)}
                placeholder="e.g., 2nd floor study desk"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Color & Brand */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Primary Color <span className="text-xs font-normal text-slate-400">(helps matching)</span>
              </label>
              <select
                value={color}
                onChange={(e) => setColor(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              >
                <option value="">Not sure / Skip</option>
                {COLOR_OPTIONS.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Brand <span className="text-xs font-normal text-slate-400">(optional)</span>
              </label>
              <input
                type="text"
                value={brand}
                onChange={(e) => setBrand(e.target.value)}
                placeholder="e.g., Apple, Hydro Flask, Nike"
                className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-100"
              />
            </div>

            {/* Description */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 flex items-center justify-between text-sm font-semibold text-slate-800">
                <span>
                  Description <span className="text-rose-500">*</span>
                </span>
                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-indigo-600">
                  <Sparkles className="h-3 w-3" />
                  More details = better matches
                </span>
              </label>
              <textarea
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Mention stickers, scratches, case type, keychains, or anything inside..."
                className={`w-full resize-none rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.description
                    ? 'border-rose-400 bg-rose-50/40 focus:ring-rose-200'
                    : 'border-slate-200 bg-white focus:border-indigo-500 focus:ring-indigo-100'
                }`}
              />
              {errors.description && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.description}
                </p>
              )}
            </div>

            {/* Photo Upload */}
            <div className="sm:col-span-2">
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Photo <span className="text-xs font-normal text-slate-400">(optional, saved locally)</span>
              </label>

              {image ? (
                <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50">
                  <img
                    src={image}
                    alt="Uploaded item preview"
                    className="h-48 w-full object-cover"
                  />
                  <button
                    type="button"
                    onClick={() => setImage(null)}
                    className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-xl bg-slate-900/80 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-xs transition hover:bg-rose-600"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                    Remove
                  </button>
                </div>
              ) : (
                <label className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center transition hover:border-indigo-400 hover:bg-indigo-50/40">
                  {isProcessingImage ? (
                    <Loader2 className="h-6 w-6 animate-spin text-indigo-600" />
                  ) : (
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                      <ImagePlus className="h-5 w-5" />
                    </div>
                  )}
                  <span className="mt-2 text-sm font-semibold text-slate-700">
                    {isProcessingImage ? 'Optimizing photo...' : 'Click to upload a photo'}
                  </span>
                  <span className="mt-0.5 text-xs text-slate-500">
                    PNG, JPG or WebP · automatically resized for fast local storage
                  </span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="sr-only"
                  />
                </label>
              )}

              {imageError && (
                <p className="mt-1.5 flex items-center gap-1 text-xs font-medium text-rose-600">
                  <Camera className="h-3.5 w-3.5" />
                  {imageError}
                </p>
              )}
            </div>

            {/* Contact Info */}
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Your Name <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={contactName}
                onChange={(e) => setContactName(e.target.value)}
                placeholder="e.g., Alex Rivera"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.contactName
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
              />
              {errors.contactName && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.contactName}
                </p>
              )}
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-semibold text-slate-800">
                Contact Email or Phone <span className="text-rose-500">*</span>
              </label>
              <input
                type="text"
                value={contactInfo}
                onChange={(e) => setContactInfo(e.target.value)}
                placeholder="e.g., alex@campus.edu"
                className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.contactInfo
                    ? 'border-rose-400 focus:ring-rose-200'
                    : 'border-slate-200 focus:border-indigo-500 focus:ring-indigo-100'
                }`}
              />
              {errors.contactInfo && (
                <p className="mt-1 text-xs font-medium text-rose-600">
                  {errors.contactInfo}
                </p>
              )}
            </div>
          </div>

          {/* Submit Footer */}
          <div className="mt-6 flex flex-col-reverse gap-2.5 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className={`inline-flex items-center justify-center gap-2 rounded-xl px-6 py-2.5 text-sm font-bold text-white shadow-sm transition active:scale-[0.98] ${
                isLost
                  ? 'bg-rose-600 hover:bg-rose-700'
                  : 'bg-emerald-600 hover:bg-emerald-700'
              }`}
            >
              <Sparkles className="h-4 w-4" />
              {isLost ? 'Post Lost Report & Find Matches' : 'Post Found Report & Find Matches'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
