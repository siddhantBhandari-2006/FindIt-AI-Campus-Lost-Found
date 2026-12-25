import {
  COLOR_OPTIONS,
  KNOWN_BRANDS,
  MATCH_THRESHOLDS,
  STOP_WORDS,
  SYNONYM_GROUPS,
  getLocationZone,
} from '../data/constants.js';

/**
 * FindIt Smart Matching Engine
 * ----------------------------
 * Runs 100% in the browser (no API keys required!) and can later be swapped
 * for a real AI/embedding API without changing any UI components.
 *
 * Weighted signals (total = 100 points):
 *   1. Category Match       -> 30 points
 *   2. Text Similarity      -> 35 points (with synonym normalization)
 *   3. Location Proximity   -> 15 points (same building or same campus zone)
 *   4. Date Closeness       -> 10 points (rewards found on/after lost date)
 *   5. Color & Brand Bonus  -> 10 points
 */

// Build a quick lookup map: "airpods" -> "earbuds", "flask" -> "bottle", etc.
const SYNONYM_MAP = new Map();
for (const group of SYNONYM_GROUPS) {
  const canonical = group[0];
  for (const word of group) {
    SYNONYM_MAP.set(word, canonical);
  }
}

const COLOR_SET = new Set(COLOR_OPTIONS.map((c) => c.toLowerCase()));

// Clean text into meaningful normalized tokens.
export function tokenize(text = '') {
  const cleaned = text
    .toLowerCase()
    .replace(/hydro\s+flask/g, 'hydroflask')
    .replace(/ti[\s-]?84/g, 'ti84')
    .replace(/ti[\s-]?83/g, 'ti83')
    .replace(/ray[\s-]?ban/g, 'rayban')
    .replace(/zip[\s-]?up/g, 'zipup')
    .replace(/north\s+face/g, 'northface')
    .replace(/car\s+key(s)?/g, 'carkey')
    .replace(/water\s+bottle/g, 'waterbottle')
    .replace(/[^a-z0-9\s]/g, ' ');

  const tokens = cleaned
    .split(/\s+/)
    .map((word) => word.trim())
    .filter(
      (word) =>
        (word.length >= 3 || word === 'id' || word === 'ti') &&
        !STOP_WORDS.has(word)
    )
    .map((word) => {
      // Check direct synonym first (e.g., "airpods" -> "earbuds", "keys" -> "key")
      if (SYNONYM_MAP.has(word)) return SYNONYM_MAP.get(word);

      // Light singularization without mangling words like "canvas" or "calculus"
      const canSingularize =
        word.length > 4 &&
        word.endsWith('s') &&
        !word.endsWith('ss') &&
        !word.endsWith('us') &&
        !word.endsWith('as') &&
        !word.endsWith('is');
      const singular = canSingularize ? word.slice(0, -1) : word;
      return SYNONYM_MAP.get(singular) || singular;
    });

  return tokens;
}

function getUniqueColors(item) {
  const found = new Set();
  if (item.color) {
    const normalized = SYNONYM_MAP.get(item.color.toLowerCase()) || item.color.toLowerCase();
    found.add(normalized);
  }
  const textTokens = tokenize(`${item.title} ${item.description}`);
  for (const token of textTokens) {
    if (COLOR_SET.has(token)) {
      found.add(token);
    } else if (['grey', 'blue', 'green', 'black', 'clear', 'brown'].includes(token)) {
      found.add(token);
    }
  }
  return found;
}

function getUniqueBrands(item) {
  const found = new Set();
  if (item.brand && item.brand.trim()) {
    found.add(item.brand.trim().toLowerCase().replace(/\s+/g, ' '));
  }
  const haystack = `${item.title} ${item.description}`.toLowerCase();
  for (const brand of KNOWN_BRANDS) {
    if (haystack.includes(brand)) {
      found.add(brand.replace('hydroflask', 'hydro flask').replace('ti84', 'ti-84'));
    }
  }
  return found;
}

function getDayDifference(lostDateStr, foundDateStr) {
  if (!lostDateStr || !foundDateStr) return null;
  const lostMs = new Date(`${lostDateStr}T00:00:00`).getTime();
  const foundMs = new Date(`${foundDateStr}T00:00:00`).getTime();
  if (Number.isNaN(lostMs) || Number.isNaN(foundMs)) return null;
  // Positive means found AFTER lost (expected). Negative means found BEFORE lost.
  return Math.round((foundMs - lostMs) / (1000 * 60 * 60 * 24));
}

function getConfidenceLevel(score) {
  if (score >= MATCH_THRESHOLDS.HIGH) return 'high';
  if (score >= MATCH_THRESHOLDS.STRONG) return 'strong';
  return 'possible';
}

export function scoreMatchPair(lostItem, foundItem) {
  const reasons = [];

  // 1. Category Match (30 points)
  const categoryScore = lostItem.category === foundItem.category ? 30 : 0;
  if (categoryScore > 0) {
    reasons.push(`Same category: ${lostItem.category}`);
  }

  // 2. Text Similarity (35 points) — blends overlap coefficient & Jaccard similarity
  const lostTokens = new Set(tokenize(`${lostItem.title} ${lostItem.description} ${lostItem.specificSpot || ''}`));
  const foundTokens = new Set(tokenize(`${foundItem.title} ${foundItem.description} ${foundItem.specificSpot || ''}`));

  const matchedKeywords = [];
  for (const token of lostTokens) {
    if (foundTokens.has(token)) {
      matchedKeywords.push(token);
    }
  }

  let textScore = 0;
  if (lostTokens.size > 0 && foundTokens.size > 0 && matchedKeywords.length > 0) {
    const unionSize = new Set([...lostTokens, ...foundTokens]).size;
    const minSize = Math.min(lostTokens.size, foundTokens.size);
    const jaccard = matchedKeywords.length / unionSize;
    const overlap = matchedKeywords.length / minSize;
    const similarity = jaccard * 0.45 + overlap * 0.55;
    textScore = Math.min(35, Math.round(similarity * 35));

    const previewWords = matchedKeywords.slice(0, 5).join(', ');
    reasons.push(`Matching words: ${previewWords}`);
  }

  // 3. Location Proximity (15 points)
  let locationScore = 0;
  if (lostItem.location && foundItem.location) {
    if (lostItem.location === foundItem.location) {
      locationScore = 15;
      reasons.push(`Same location: ${lostItem.location}`);
    } else {
      const lostZone = getLocationZone(lostItem.location);
      const foundZone = getLocationZone(foundItem.location);
      if (lostZone && foundZone && lostZone === foundZone) {
        locationScore = 8;
        reasons.push(`Nearby area: ${lostItem.location} & ${foundItem.location}`);
      }
    }
  }

  // 4. Date Closeness (10 points)
  let dateScore = 0;
  const dayDiff = getDayDifference(lostItem.date, foundItem.date);
  if (dayDiff !== null) {
    if (dayDiff >= 0 && dayDiff <= 1) {
      dateScore = 10;
      reasons.push(dayDiff === 0 ? 'Reported on the same day' : 'Found 1 day after lost');
    } else if (dayDiff >= 2 && dayDiff <= 3) {
      dateScore = 8;
      reasons.push(`Found ${dayDiff} days after lost`);
    } else if (dayDiff >= 4 && dayDiff <= 7) {
      dateScore = 5;
      reasons.push(`Found within ${dayDiff} days`);
    } else if (dayDiff >= 8 && dayDiff <= 14) {
      dateScore = 2;
    } else if (dayDiff === -1) {
      dateScore = 6;
      reasons.push('Reported within 1 day of each other');
    } else if (dayDiff < -1) {
      // Found noticeably before it was reported lost — slightly penalize.
      dateScore = -6;
    }
  }

  // 5. Color & Brand Bonus (10 points)
  const lostColors = getUniqueColors(lostItem);
  const foundColors = getUniqueColors(foundItem);
  const matchedColors = [...lostColors].filter((c) => foundColors.has(c));

  const lostBrands = getUniqueBrands(lostItem);
  const foundBrands = getUniqueBrands(foundItem);
  const matchedBrands = [...lostBrands].filter((b) => foundBrands.has(b));

  let detailScore = 0;
  if (matchedColors.length > 0) {
    detailScore += 5;
    reasons.push(`Same color: ${matchedColors[0]}`);
  }
  if (matchedBrands.length > 0) {
    detailScore += 5;
    reasons.push(`Same brand: ${matchedBrands[0]}`);
  }

  const rawScore = categoryScore + textScore + locationScore + dateScore + detailScore;
  const score = Math.max(0, Math.min(100, rawScore));

  return {
    id: `${lostItem.id}__${foundItem.id}`,
    lostItemId: lostItem.id,
    foundItemId: foundItem.id,
    score,
    confidence: getConfidenceLevel(score),
    reasons,
    matchedKeywords,
    breakdown: {
      category: { earned: categoryScore, max: 30 },
      text: { earned: textScore, max: 35 },
      location: { earned: locationScore, max: 15 },
      date: { earned: Math.max(0, dateScore), max: 10 },
      details: { earned: detailScore, max: 10 },
    },
  };
}

/**
 * Computes all open Lost <-> Found matches above the minimum threshold,
 * sorted from highest confidence score to lowest.
 */
export function computeAllMatches(items, dismissedMatchIds = []) {
  const dismissed = new Set(dismissedMatchIds);
  const openLost = items.filter((item) => item.type === 'lost' && item.status === 'open');
  const openFound = items.filter((item) => item.type === 'found' && item.status === 'open');

  const matches = [];
  for (const lostItem of openLost) {
    for (const foundItem of openFound) {
      const matchId = `${lostItem.id}__${foundItem.id}`;
      if (dismissed.has(matchId)) continue;

      const result = scoreMatchPair(lostItem, foundItem);
      if (result.score >= MATCH_THRESHOLDS.POSSIBLE) {
        matches.push(result);
      }
    }
  }

  return matches.sort((a, b) => b.score - a.score);
}

/**
 * Returns ranked matches involving one specific item.
 */
export function getMatchesForItem(targetItem, allMatches) {
  if (!targetItem) return [];
  return allMatches.filter(
    (match) =>
      match.lostItemId === targetItem.id || match.foundItemId === targetItem.id
  );
}
