/**
 * Rule-Based Bilingual Normalizer for Bangla, English, and Banglish
 * No external AI APIs - deterministic, fast, testable rule pipeline.
 */

// Common built-in transliteration & term pairs for Bangladesh commerce
const BUILTIN_MAPPINGS: Record<string, { en: string[]; bn: string[]; banglish: string[] }> = {
  choshma: {
    en: ['glasses', 'sunglasses', 'spectacles'],
    bn: ['চশমা', 'সানগ্লাস'],
    banglish: ['choshma', 'chosma', 'sunglass'],
  },
  ghori: {
    en: ['watch', 'clock', 'smartwatch'],
    bn: ['ঘড়ি', 'ঘড়ি', 'স্মার্টওয়াচ'],
    banglish: ['ghori', 'ghuri', 'watch'],
  },
  mobile: {
    en: ['mobile', 'phone', 'smartphone'],
    bn: ['মোবাইল', 'ফোন', 'স্মার্টফোন'],
    banglish: ['mobile', 'mobail', 'phon'],
  },
  juta: {
    en: ['shoes', 'sneakers', 'sandals'],
    bn: ['জুতা', 'জুতো', 'স্যান্ডেল'],
    banglish: ['juta', 'juto', 'shoe'],
  },
  panjabi: {
    en: ['panjabi', 'kurta'],
    bn: ['পাঞ্জাবি', 'পাঞ্জাবী'],
    banglish: ['panjabi', 'panzabi', 'punjabi'],
  },
  sharee: {
    en: ['saree', 'sharee', 'sari'],
    bn: ['শাড়ি', 'শাড়ী', 'শাড়ি'],
    banglish: ['sharee', 'saree', 'sari'],
  },
  tshirt: {
    en: ['tshirt', 't-shirt', 'tee'],
    bn: ['টিশার্ট', 'টি-শার্ট'],
    banglish: ['tshirt', 't-shirt'],
  },
  borkha: {
    en: ['burqa', 'abaya', 'borkha'],
    bn: ['বোরকা', 'বোরখা', 'আবায়া'],
    banglish: ['borkha', 'borka', 'abaya'],
  },
  laptop: {
    en: ['laptop', 'notebook'],
    bn: ['ল্যাপটপ', 'নোটবুক'],
    banglish: ['laptop', 'leptop'],
  },
  fan: {
    en: ['fan', 'table fan', 'ceiling fan'],
    bn: ['ফ্যান', 'পাখা'],
    banglish: ['fan', 'pakha'],
  },
};

export const isBanglaText = (text: string): boolean => {
  return /[\u0980-\u09FF]/.test(text);
};

export const normalizeSearchText = (text: string): string => {
  if (!text) return '';

  return text
    .normalize('NFKC') // Unicode canonical decomposition followed by canonical composition
    .toLowerCase()
    .trim()
    .replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?"'<>\[\]\\|]/g, ' ') // Punctuation cleanup
    .replace(/\s+/g, ' '); // Collapse consecutive whitespace
};

export interface INormalizedSearchResult {
  raw: string;
  normalized: string;
  isBangla: boolean;
  tokens: string[];
  expandedTerms: string[];
}

export const expandQueryTerms = (query: string): INormalizedSearchResult => {
  const normalized = normalizeSearchText(query);
  const isBangla = isBanglaText(normalized);
  const tokens = normalized.split(' ').filter((t) => t.length > 0);

  const termSet = new Set<string>();
  termSet.add(normalized);
  tokens.forEach((t) => termSet.add(t));

  // Check built-in mappings
  for (const token of tokens) {
    // Check key
    if (BUILTIN_MAPPINGS[token]) {
      const entry = BUILTIN_MAPPINGS[token];
      entry.en.forEach((t) => termSet.add(t));
      entry.bn.forEach((t) => termSet.add(t));
      entry.banglish.forEach((t) => termSet.add(t));
    }

    // Check inside arrays
    for (const [key, mapping] of Object.entries(BUILTIN_MAPPINGS)) {
      if (mapping.bn.includes(token) || mapping.en.includes(token) || mapping.banglish.includes(token)) {
        termSet.add(key);
        mapping.en.forEach((t) => termSet.add(t));
        mapping.bn.forEach((t) => termSet.add(t));
        mapping.banglish.forEach((t) => termSet.add(t));
      }
    }
  }

  return {
    raw: query,
    normalized,
    isBangla,
    tokens,
    expandedTerms: Array.from(termSet),
  };
};
