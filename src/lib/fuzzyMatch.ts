const REPLACEMENT_A = "ae";
const REPLACEMENT_O = "oe";
const REPLACEMENT_U = "ue";
const REPLACEMENT_SZ = "ss";

const PATTERN_A = /ä/g;
const PATTERN_O = /ö/g;
const PATTERN_U = /ü/g;
const PATTERN_SZ = /ß/g;

const ARTICLES = ["der", "die", "das", "ein", "eine", "einen", "einem", "einer", "eines", "the", "a", "an"];
const SPACE_CHARACTER = " ";
const MIN_LENGTH_FOR_TYPO = 5;
const MAX_ALLOWED_DISTANCE = 1;
const INDEX_OFFSET_ONE = 1;
const VALUE_ZERO = 0;

export function normalizeText(text: string): string {
  let normalized = text.toLowerCase().trim();
  
  normalized = normalized
    .replace(PATTERN_A, REPLACEMENT_A)
    .replace(PATTERN_O, REPLACEMENT_O)
    .replace(PATTERN_U, REPLACEMENT_U)
    .replace(PATTERN_SZ, REPLACEMENT_SZ);
    
  const words = normalized.split(SPACE_CHARACTER);
  const filteredWords = words.filter(word => !ARTICLES.includes(word));
  
  return filteredWords.join(SPACE_CHARACTER).trim();
}

export function getLevenshteinDistance(a: string, b: string): number {
  const matrix = Array.from({ length: b.length + INDEX_OFFSET_ONE }, () => 
    Array.from({ length: a.length + INDEX_OFFSET_ONE }, () => VALUE_ZERO)
  );

  for (let i = VALUE_ZERO; i <= a.length; i += INDEX_OFFSET_ONE) {
    matrix[VALUE_ZERO][i] = i;
  }
  for (let j = VALUE_ZERO; j <= b.length; j += INDEX_OFFSET_ONE) {
    matrix[j][VALUE_ZERO] = j;
  }

  for (let j = INDEX_OFFSET_ONE; j <= b.length; j += INDEX_OFFSET_ONE) {
    for (let i = INDEX_OFFSET_ONE; i <= a.length; i += INDEX_OFFSET_ONE) {
      if (b[j - INDEX_OFFSET_ONE] === a[i - INDEX_OFFSET_ONE]) {
        matrix[j][i] = matrix[j - INDEX_OFFSET_ONE][i - INDEX_OFFSET_ONE];
      } else {
        matrix[j][i] = Math.min(
          matrix[j - INDEX_OFFSET_ONE][i - INDEX_OFFSET_ONE] + INDEX_OFFSET_ONE,
          matrix[j][i - INDEX_OFFSET_ONE] + INDEX_OFFSET_ONE,
          matrix[j - INDEX_OFFSET_ONE][i] + INDEX_OFFSET_ONE
        );
      }
    }
  }

  return matrix[b.length][a.length];
}

export function isFuzzyMatch(guess: string, answer: string): boolean {
  const normGuess = normalizeText(guess);
  const normAnswer = normalizeText(answer);

  if (normGuess === normAnswer) {
    return true;
  }

  if (normAnswer.length >= MIN_LENGTH_FOR_TYPO) {
    const distance = getLevenshteinDistance(normGuess, normAnswer);
    return distance <= MAX_ALLOWED_DISTANCE;
  }

  return false;
}
