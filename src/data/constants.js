// Shared constants used across forms, filters, cards, and the smart matching engine.

export const CATEGORIES = [
  {
    id: 'Electronics',
    label: 'Electronics',
    bgClass: 'bg-sky-50',
    textClass: 'text-sky-700',
    borderClass: 'border-sky-200',
    iconBgClass: 'from-sky-100 to-indigo-100 text-sky-600',
  },
  {
    id: 'ID & Cards',
    label: 'ID & Cards',
    bgClass: 'bg-violet-50',
    textClass: 'text-violet-700',
    borderClass: 'border-violet-200',
    iconBgClass: 'from-violet-100 to-purple-100 text-violet-600',
  },
  {
    id: 'Keys',
    label: 'Keys',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
    iconBgClass: 'from-amber-100 to-orange-100 text-amber-600',
  },
  {
    id: 'Bottles',
    label: 'Bottles',
    bgClass: 'bg-cyan-50',
    textClass: 'text-cyan-700',
    borderClass: 'border-cyan-200',
    iconBgClass: 'from-cyan-100 to-teal-100 text-cyan-600',
  },
  {
    id: 'Bags',
    label: 'Bags',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
    iconBgClass: 'from-emerald-100 to-green-100 text-emerald-600',
  },
  {
    id: 'Books',
    label: 'Books',
    bgClass: 'bg-rose-50',
    textClass: 'text-rose-700',
    borderClass: 'border-rose-200',
    iconBgClass: 'from-rose-100 to-pink-100 text-rose-600',
  },
  {
    id: 'Clothing',
    label: 'Clothing',
    bgClass: 'bg-fuchsia-50',
    textClass: 'text-fuchsia-700',
    borderClass: 'border-fuchsia-200',
    iconBgClass: 'from-fuchsia-100 to-purple-100 text-fuchsia-600',
  },
  {
    id: 'Accessories',
    label: 'Accessories',
    bgClass: 'bg-orange-50',
    textClass: 'text-orange-700',
    borderClass: 'border-orange-200',
    iconBgClass: 'from-orange-100 to-amber-100 text-orange-600',
  },
  {
    id: 'Other',
    label: 'Other',
    bgClass: 'bg-slate-100',
    textClass: 'text-slate-700',
    borderClass: 'border-slate-200',
    iconBgClass: 'from-slate-100 to-slate-200 text-slate-600',
  },
];

// Campus buildings grouped by zone so nearby locations earn partial matching credit.
export const CAMPUS_LOCATIONS = [
  { name: 'Central Library', zone: 'academic-north' },
  { name: 'Science Building', zone: 'academic-north' },
  { name: 'Engineering Hall', zone: 'academic-east' },
  { name: 'Computer Lab Center', zone: 'academic-east' },
  { name: 'Student Union', zone: 'central' },
  { name: 'Cafeteria', zone: 'central' },
  { name: 'Campus Quad', zone: 'central' },
  { name: 'Rec Center & Gym', zone: 'west' },
  { name: 'Sports Field', zone: 'west' },
  { name: 'North Dorms', zone: 'residence' },
  { name: 'South Dorms', zone: 'residence' },
  { name: 'Main Parking Lot', zone: 'perimeter' },
  { name: 'Bus Stop / Main Gate', zone: 'perimeter' },
];

export const COLOR_OPTIONS = [
  'Black',
  'White',
  'Silver',
  'Grey',
  'Blue',
  'Navy',
  'Red',
  'Green',
  'Olive',
  'Yellow',
  'Orange',
  'Pink',
  'Purple',
  'Brown',
  'Tan',
  'Gold',
  'Clear',
  'Multicolor',
];

// Popular campus brands recognized automatically during smart matching.
export const KNOWN_BRANDS = [
  'apple',
  'airpods',
  'macbook',
  'iphone',
  'ipad',
  'samsung',
  'galaxy',
  'dell',
  'hp',
  'lenovo',
  'asus',
  'sony',
  'bose',
  'jbl',
  'logitech',
  'anker',
  'kindle',
  'hydro flask',
  'hydroflask',
  'stanley',
  'yeti',
  'owala',
  'nalgene',
  'contigo',
  'nike',
  'adidas',
  'north face',
  'patagonia',
  'jansport',
  'herschel',
  'fjallraven',
  'fossil',
  'casio',
  'seiko',
  'honda',
  'toyota',
  'ford',
  'tesla',
  'ray-ban',
  'rayban',
  'ti-84',
  'ti84',
  'texas instruments',
];

// Common filler words ignored when comparing item descriptions.
export const STOP_WORDS = new Set([
  'the', 'and', 'for', 'with', 'from', 'that', 'this', 'have', 'has', 'had',
  'was', 'were', 'are', 'but', 'not', 'you', 'your', 'our', 'their', 'his',
  'her', 'its', 'one', 'two', 'out', 'off', 'about', 'into', 'over', 'after',
  'before', 'near', 'around', 'left', 'lost', 'found', 'missing', 'item',
  'thing', 'please', 'help', 'return', 'contact', 'desk', 'lobby', 'room',
  'floor', 'building', 'hall', 'area', 'side', 'inside', 'outside', 'maybe',
  'think', 'looks', 'like', 'very', 'small', 'large', 'big', 'little', 'some',
  'any', 'just', 'been', 'also', 'someone', 'anyone', 'there', 'here', 'when',
  'where', 'who', 'what', 'which', 'would', 'could', 'should', 'will', 'can',
  'all', 'too', 'more', 'most', 'other', 'new', 'old', 'still', 'turned',
  'picked', 'handed', 'kept', 'wearing', 'putting', 'sitting', 'lying',
]);

// Groups of words that mean roughly the same thing on a college campus.
// Every word in a group is normalized to the first (canonical) word during matching.
export const SYNONYM_GROUPS = [
  ['earbuds', 'airpods', 'airpod', 'earphones', 'earphone', 'earbud', 'pods', 'buds', 'headphones', 'headset'],
  ['bottle', 'flask', 'hydroflask', 'tumbler', 'thermos', 'waterbottle', 'canteen'],
  ['laptop', 'macbook', 'notebook', 'chromebook', 'ultrabook', 'computer'],
  ['phone', 'iphone', 'smartphone', 'mobile', 'cellphone', 'android', 'pixel'],
  ['id', 'card', 'badge', 'pass', 'license', 'campuscard', 'studentcard', 'smartcard'],
  ['key', 'keys', 'keychain', 'keyring', 'fob', 'keyfob', 'carkey', 'carkeys'],
  ['lanyard', 'strap', 'ribbon', 'holder'],
  ['bag', 'backpack', 'pack', 'rucksack', 'tote', 'satchel', 'bookbag', 'daypack'],
  ['wallet', 'purse', 'billfold', 'cardholder', 'pouch'],
  ['glasses', 'eyeglasses', 'spectacles', 'sunglasses', 'shades', 'frames'],
  ['hoodie', 'sweatshirt', 'jacket', 'coat', 'sweater', 'zipup', 'pullover', 'fleece'],
  ['charger', 'cable', 'adapter', 'cord', 'powerbank', 'brick', 'usbc'],
  ['calculator', 'calc', 'ti84', 'ti83', 'graphing'],
  ['book', 'textbook', 'binder', 'journal', 'planner', 'novel', 'manual'],
  ['watch', 'smartwatch', 'fitbit', 'applewatch', 'timepiece'],
  ['grey', 'gray', 'charcoal', 'slate'],
  ['blue', 'navy', 'cobalt', 'royal'],
  ['green', 'olive', 'emerald', 'forest', 'sage'],
  ['black', 'matte', 'dark', 'ebony'],
  ['clear', 'transparent', 'translucent'],
  ['brown', 'tan', 'leather', 'beige', 'khaki'],
  ['sticker', 'stickers', 'decal', 'decals'],
  ['insulated', 'metal', 'stainless', 'steel'],
  ['sleeve', 'case', 'cover', 'shell'],
  ['student', 'college', 'university', 'campus', 'school'],
  ['car', 'auto', 'vehicle', 'sedan'],
];

// Match score thresholds matching our approved plan.
export const MATCH_THRESHOLDS = {
  POSSIBLE: 40,
  STRONG: 60,
  HIGH: 80,
};

export const CONFIDENCE_META = {
  high: {
    label: 'High Confidence',
    shortLabel: 'High Match',
    bgClass: 'bg-emerald-50',
    textClass: 'text-emerald-700',
    borderClass: 'border-emerald-200',
    barClass: 'bg-emerald-500',
    ringClass: 'ring-emerald-200',
  },
  strong: {
    label: 'Strong Match',
    shortLabel: 'Strong',
    bgClass: 'bg-indigo-50',
    textClass: 'text-indigo-700',
    borderClass: 'border-indigo-200',
    barClass: 'bg-indigo-500',
    ringClass: 'ring-indigo-200',
  },
  possible: {
    label: 'Possible Match',
    shortLabel: 'Possible',
    bgClass: 'bg-amber-50',
    textClass: 'text-amber-700',
    borderClass: 'border-amber-200',
    barClass: 'bg-amber-500',
    ringClass: 'ring-amber-200',
  },
};

export function getCategoryMeta(categoryId) {
  return (
    CATEGORIES.find((cat) => cat.id === categoryId) ||
    CATEGORIES[CATEGORIES.length - 1]
  );
}

export function getLocationZone(locationName) {
  const match = CAMPUS_LOCATIONS.find((loc) => loc.name === locationName);
  return match ? match.zone : null;
}
