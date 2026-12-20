export interface SearchEntry {
  id: string;
  keywords: readonly string[];
  examples?: readonly string[];
}

export interface QuestionMatch<Entry extends SearchEntry> {
  entry: Entry;
  confidence: 'exact' | 'related';
}

const stopWords = new Set(
  'a ai and as at au aux avec bonjour bonsoir can ce ces cette chez comme comment could coucou dans de des did do does du elle en est et etre fait fall for from had has have he hello her hey hi him his how i il in is it je la le les leur lui ma mais me merci mes moi mon my ne nos notre nous of on or ou papa par pas peu peut peux please pour pouvez puis qu que quel quelle quelles quels qui quoi sa salut se ses she si sidy son sur svp t ta tell tes than thank thanks that the their them they this to ton tu un une us va ve veut vos votre vous want was we were what when where which who why will with would you your'.split(' '),
);

function normalize(text: string): string {
  const words = text
    .normalize('NFKD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/œ/g, 'oe')
    .replace(/\b(node|next|nest)[.\s-]+js\b/g, '$1js')
    .replace(/\b(react|vue|express|angular)[.\s-]*js\b/g, '$1')
    .replace(/\b(front|back)[\s-]+end\b/g, '$1end')
    .replace(/\bfull[\s-]+stack\b/g, 'fullstack')
    .match(/\.net\b|[\p{L}\p{N}]+(?:\+\+|#)?/gu);

  return (words ?? []).map((word) => {
    if (word === 'js') return 'javascript';
    if (word === 'ts') return 'typescript';
    if (word === 'apis' || word === 'pwas') return word.slice(0, -1);
    if (word === 'postgres' || word === 'pgsql') return 'postgresql';
    return word.length > 4 && word.endsWith('s') ? word.slice(0, -1) : word;
  }).join(' ');
}

function terms(normalized: string): string[] {
  return [...new Set(normalized
    .split(' ')
    .filter((word) => word.length > 1 && !stopWords.has(word)))];
}

function near(left: string, right: string): boolean {
  const shorterLength = Math.min(left.length, right.length);
  if (shorterLength < 5 || Math.abs(left.length - right.length) > 1) return false;

  let index = 0;
  while (index < shorterLength && left[index] === right[index]) index++;

  if (left.length !== right.length) {
    const [shorter, longer] = left.length < right.length ? [left, right] : [right, left];
    return shorter.slice(index) === longer.slice(index + 1);
  }

  return left.slice(index + 1) === right.slice(index + 1)
    || (left[index] === right[index + 1]
      && left[index + 1] === right[index]
      && left.slice(index + 2) === right.slice(index + 2));
}

export function matchQuestion<Entry extends SearchEntry>(
  question: string,
  entries: readonly Entry[],
): QuestionMatch<Entry> | undefined {
  const normalized = normalize(question.slice(0, 600));
  if (!normalized) return undefined;

  const documents = entries.map((entry) => ({
    entry,
    keywords: [...new Set(entry.keywords.map(normalize).filter(Boolean))],
    examples: (entry.examples ?? []).map(normalize),
  }));
  const exact = documents.filter(({ examples, keywords }) =>
    examples.includes(normalized) || keywords.includes(normalized));
  if (exact.length) return { entry: exact[0].entry, confidence: exact.length === 1 ? 'exact' : 'related' };

  const queryTerms = terms(normalized);
  if (!queryTerms.length) return undefined;

  const frequency = new Map<string, number>();
  const searchable = documents.map((document) => {
    const keywordTerms = terms(document.keywords.join(' '));
    const allTerms = new Set([...keywordTerms, ...terms(document.examples.join(' '))]);
    for (const word of allTerms) frequency.set(word, (frequency.get(word) ?? 0) + 1);

    return { ...document, keywordTerms, allTerms };
  });

  const phrase = ` ${normalized} `;
  const contentPhrase = ` ${queryTerms.join(' ')} `;
  const ranked = searchable.flatMap(({ entry, keywords, keywordTerms, allTerms }) => {
    const longestKeyword = Math.max(0, ...keywords.map((keyword) => {
      const words = terms(keyword);
      const direct = phrase.includes(` ${keyword} `);
      const withFillers = words.length > 1 && contentPhrase.includes(` ${words.join(' ')} `);
      return direct || withFillers ? words.length : 0;
    }));
    const exactHits = queryTerms.filter((word) => allTerms.has(word)).length;
    const typoCandidates = exactHits ? [...allTerms] : keywordTerms;
    let evidence = 0;
    let fuzzyHits = 0;

    for (const word of queryTerms) {
      if (allTerms.has(word)) {
        const weight = 1 + Math.log1p(documents.length / (frequency.get(word) ?? 1));
        evidence += keywordTerms.includes(word) ? weight * 1.3 : weight * 0.75;
      } else if (typoCandidates.some((candidate) => near(word, candidate))) {
        evidence += 1.5;
        fuzzyHits++;
      }
    }

    const coverage = (exactHits + fuzzyHits) / queryTerms.length;
    const hasRelatedEvidence = (exactHits >= 2 && coverage >= 0.4)
      || (fuzzyHits > 0 && coverage >= 0.5 && (exactHits + fuzzyHits >= 2 || queryTerms.length === 1));
    if (!longestKeyword && !hasRelatedEvidence) return [];

    const anchor = longestKeyword ? 3 + 2 * longestKeyword : 0;
    const score = (evidence + anchor) * (0.5 + 0.5 * coverage);
    return [{
      entry,
      score,
      direct: longestKeyword >= 2 || (longestKeyword > 0 && coverage >= 0.75 && !fuzzyHits),
    }];
  }).sort((left, right) => right.score - left.score);

  const [first, second] = ranked;
  if (!first) return undefined;

  const confident = first.direct && (!second || first.score >= second.score * 1.15);
  return { entry: first.entry, confidence: confident ? 'exact' : 'related' };
}
