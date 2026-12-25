import { createSeedItems } from '../data/seedData.js';

const ITEMS_KEY = 'findit_items_v1';
const DISMISSED_KEY = 'findit_dismissed_matches_v1';
const CLAIMS_KEY = 'findit_claims_v1';

export function loadItems() {
  try {
    const raw = localStorage.getItem(ITEMS_KEY);
    if (!raw) {
      const seed = createSeedItems();
      localStorage.setItem(ITEMS_KEY, JSON.stringify(seed));
      return seed;
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : createSeedItems();
  } catch {
    return createSeedItems();
  }
}

export function saveItems(items) {
  try {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(items));
    return true;
  } catch {
    // Handles quota errors gracefully (e.g., if browser storage is full).
    return false;
  }
}

export function loadDismissedMatches() {
  try {
    const raw = localStorage.getItem(DISMISSED_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveDismissedMatches(ids) {
  try {
    localStorage.setItem(DISMISSED_KEY, JSON.stringify(ids));
  } catch {
    // Ignore storage errors silently for non-critical UI preferences.
  }
}

export function loadClaims() {
  try {
    const raw = localStorage.getItem(CLAIMS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveClaims(claims) {
  try {
    localStorage.setItem(CLAIMS_KEY, JSON.stringify(claims));
  } catch {
    // Ignore storage errors silently.
  }
}

export function resetAllDemoData() {
  const seed = createSeedItems();
  try {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(seed));
    localStorage.removeItem(DISMISSED_KEY);
    localStorage.removeItem(CLAIMS_KEY);
  } catch {
    // Still return fresh seed data in memory.
  }
  return seed;
}

/**
 * Resizes and compresses uploaded photos so they fit comfortably in localStorage.
 */
export function compressImageFile(file, maxWidth = 720, quality = 0.72) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (PNG, JPG, or WebP).'));
      return;
    }
    if (file.size > 6 * 1024 * 1024) {
      reject(new Error('Image is too large. Please choose a photo under 6 MB.'));
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read that image file.'));
    reader.onload = (event) => {
      const img = new Image();
      img.onerror = () => reject(new Error('Could not load image preview.'));
      img.onload = () => {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
  });
}
