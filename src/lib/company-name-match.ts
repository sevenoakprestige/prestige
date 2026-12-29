/**
 * Shared Companies House "same as" name-matching utility.
 * Used across the homepage configurator, CompanyChecker, and NameCheck.
 */

const LEGAL_SUFFIX_REGEX =
  /\b(ltd|limited|plc|p\.l\.c\.?|llp|limited liability partnership|public limited company|cic|community interest company)\b/gi;

const NUMBER_WORDS: Record<string, string> = {
  "0": "zero",
  "1": "one",
  "2": "two",
  "3": "three",
  "4": "four",
  "5": "five",
  "6": "six",
  "7": "seven",
  "8": "eight",
  "9": "nine",
};

/** Normalize a company name by removing UK legal suffixes and standardizing punctuation/&. */
export function normalizeCompanyName(name: string): string {
  return name
    .toLowerCase()
    .trim()
    .replace(LEGAL_SUFFIX_REGEX, "")
    .replace(/[.,\-–—]/g, " ")
    .replace(/&/g, "and")
    .replace(/\s+/g, " ")
    .trim();
}

/** Calculate Levenshtein edit distance between two strings. */
export function levenshteinDistance(str1: string, str2: string): number {
  const matrix: number[][] = [];
  for (let i = 0; i <= str2.length; i++) {
    matrix[i] = [i];
  }
  for (let j = 0; j <= str1.length; j++) {
    matrix[0][j] = j;
  }
  for (let i = 1; i <= str2.length; i++) {
    for (let j = 1; j <= str1.length; j++) {
      if (str2.charAt(i - 1) === str1.charAt(j - 1)) {
        matrix[i][j] = matrix[i - 1][j - 1];
      } else {
        matrix[i][j] = Math.min(
          matrix[i - 1][j - 1] + 1,
          matrix[i][j - 1] + 1,
          matrix[i - 1][j] + 1
        );
      }
    }
  }
  return matrix[str2.length][str1.length];
}

/** Normalized similarity score between 0 and 1. */
export function calculateNameSimilarity(str1: string, str2: string): number {
  const s1 = normalizeCompanyName(str1);
  const s2 = normalizeCompanyName(str2);
  const longer = s1.length > s2.length ? s1 : s2;
  const shorter = s1.length > s2.length ? s2 : s1;
  if (longer.length === 0) return 1.0;
  return (longer.length - levenshteinDistance(longer, shorter)) / longer.length;
}

/** Generate Companies House "same as" variations (spaceless acronyms, &/and, numbers/words). */
export function generateNameVariations(name: string): string[] {
  const normalized = normalizeCompanyName(name);
  const variations = new Set<string>([normalized]);

  const spaceless = normalized.replace(/\s+/g, "");
  if (spaceless !== normalized) variations.add(spaceless);

  variations.add(normalized.replace(/\band\b/g, "&"));
  variations.add(normalized.replace(/&/g, "and"));

  Object.entries(NUMBER_WORDS).forEach(([num, word]) => {
    if (normalized.includes(num)) {
      variations.add(normalized.replace(new RegExp(num, "g"), word));
    }
    if (normalized.includes(word)) {
      variations.add(normalized.replace(new RegExp(`\\b${word}\\b`, "g"), num));
    }
  });

  if (normalized.includes("2")) {
    variations.add(normalized.replace(/2/g, "to"));
    variations.add(normalized.replace(/2/g, "too"));
  }
  if (normalized.includes("to")) {
    variations.add(normalized.replace(/\bto\b/g, "2"));
  }
  if (normalized.includes("4")) {
    variations.add(normalized.replace(/4/g, "for"));
  }
  if (normalized.includes("for")) {
    variations.add(normalized.replace(/\bfor\b/g, "4"));
  }

  for (const v of Array.from(variations)) {
    const sv = v.replace(/\s+/g, "");
    if (sv !== v) variations.add(sv);
  }

  return Array.from(variations);
}

/** True when two company names are legally equivalent ("same as") under Companies House rules. */
export function areLegallyEquivalent(name1: string, name2: string): boolean {
  const v1List = generateNameVariations(name1);
  const v2List = generateNameVariations(name2);

  for (const v1 of v1List) {
    for (const v2 of v2List) {
      if (v1 === v2) return true;
      if (calculateNameSimilarity(v1, v2) >= 0.95) return true;
    }
  }
  return false;
}

/** True if the Companies House item is still active/blocking (ignores dissolved/closed companies). */
export function isActiveCompanyStatus(status?: string): boolean {
  if (!status) return true;
  const s = status.toLowerCase();
  return s !== "dissolved" && s !== "closed" && s !== "converted-closed";
}

export interface CompaniesHouseSearchItem {
  title?: string;
  company_status?: string;
  company_number?: string;
}

/** Evaluate whether a proposed company name conflicts with any active "same as" company. */
export function evaluateCompanyNameCheck(
  query: string,
  items: CompaniesHouseSearchItem[]
): {
  taken: boolean;
  matchName?: string;
  similar: string[];
} {
  const activeItems = items.filter(
    (item) => item.title && isActiveCompanyStatus(item.company_status)
  );

  const exactMatch = activeItems.find(
    (item) => item.title && areLegallyEquivalent(query, item.title)
  );

  if (exactMatch?.title) {
    return {
      taken: true,
      matchName: exactMatch.title,
      similar: [],
    };
  }

  const similar = activeItems
    .map((item) => item.title!)
    .filter(Boolean)
    .slice(0, 4);

  return {
    taken: false,
    similar,
  };
}
