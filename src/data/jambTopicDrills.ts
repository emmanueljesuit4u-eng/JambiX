/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated Topic By Topic Drills question bank, topic directory,
 * and strictly isolated per-topic exhaustion engine for all 26 accredited subjects.
 *
 * Guarantees for every subject and every topic:
 * 1. Strictly draws questions ONLY from the selected topic — never round-robins or
 *    pulls questions from any other topic in the subject.
 * 2. Tracks seen and last-run signatures independently per topic so practicing one topic
 *    never affects another topic's rotation or reset state.
 * 3. Independently resets each topic's cycle once 100% of that topic's questions have
 *    been seen, preserving only wrap-around items and last-run signatures to prevent
 *    immediate back-to-back repeats within that topic.
 * 4. Strictly isolated from the main JAMB CBT Simulator, Novels tab, and Basic tab tracking.
 */

import {
  SUBJECT_CONFIGS,
  SubjectKey,
  VerifiedQuestion,
} from './verifiedTextbooks';
import {
  normalizeSubjectKey,
  scatterQuestionOptions,
} from './jambPastQuestions';

function getDrillSig(q: Pick<VerifiedQuestion, 'text' | 'options'>): string {
  const stem = (q.text || '')
    .replace(/^\[JAMB[^\]]+\]\s*/i, '')
    .trim()
    .toLowerCase();
  const opts = q.options
    ? [q.options.A, q.options.B, q.options.C, q.options.D]
        .map((o) => String(o || '').trim().toLowerCase())
        .sort()
        .join('|')
    : '';
  return opts ? `${stem}||${opts}` : stem;
}
import {
  ENGLISH_CONCORD_ITEMS,
  ENGLISH_CONCORD_TOPIC_TITLE,
} from './englishConcordBank';
import {
  ENGLISH_TENSES_ITEMS,
  ENGLISH_TENSES_TOPIC_TITLE,
} from './englishTensesBank';
import {
  ENGLISH_SYNONYMS_ITEMS,
  ENGLISH_SYNONYMS_TOPIC_TITLE,
} from './englishSynonymsBank';
import {
  ENGLISH_IDIOMS_ITEMS,
  ENGLISH_IDIOMS_TOPIC_TITLE,
} from './englishIdiomsBank';
import {
  ENGLISH_ANTONYMS_ITEMS,
  ENGLISH_ANTONYMS_TOPIC_TITLE,
} from './englishAntonymsBank';
import {
  ENGLISH_PREPOSITIONS_ITEMS,
  ENGLISH_PREPOSITIONS_TOPIC_TITLE,
} from './englishPrepositionsBank';
import {
  ENGLISH_SENTENCES_ITEMS,
  ENGLISH_SENTENCES_TOPIC_TITLE,
} from './englishSentencesBank';
import {
  ENGLISH_COMPREHENSION_ITEMS,
  ENGLISH_COMPREHENSION_TOPIC_TITLE,
} from './englishComprehensionBank';
import {
  ENGLISH_LITERARY_ITEMS,
  ENGLISH_LITERARY_TOPIC_TITLE,
} from './englishLiteraryBank';
import {
  ENGLISH_VOWELS_ITEMS,
  ENGLISH_VOWELS_TOPIC_TITLE,
  ENGLISH_CONSONANTS_ITEMS,
  ENGLISH_CONSONANTS_TOPIC_TITLE,
  ENGLISH_STRESS_ITEMS,
  ENGLISH_STRESS_TOPIC_TITLE,
} from './englishOralBank';

export interface SubjectDrillTopic {
  id: string;
  title: string;
  questionCount: number;
}

export const TOPIC_DRILL_SEEN_STORAGE_KEY = 'jambix_topic_drill_seen_v1';
export const TOPIC_DRILL_LAST_RUN_STORAGE_KEY = 'jambix_topic_drill_last_run_v1';
export const TOPIC_DRILL_VISITS_STORAGE_KEY = 'jambix_topic_drill_visits_v1';

function cleanTopicDisplay(raw: string): string {
  return raw
    .replace(/^Topic\s*\d*\s*:\s*/i, '')
    .replace(/^Chapter\s*\d*\s*:\s*/i, '')
    .trim();
}

function normKey(raw: string): string {
  return cleanTopicDisplay(raw)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function getBucketKey(subjectKey: SubjectKey, topicTitle: string): string {
  return `${subjectKey}::${normKey(topicTitle)}`;
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Dedicated question store for the Topic By Topic Drills tab.
 * Keyed by `${subjectKey}::${normalizedTopicKey}`.
 * Add new topic banks here for any of the 26 subjects; the round-robin engine
 * automatically handles unseen exhaustion and independent per-subject cycle resets.
 */
export const TOPIC_DRILL_QUESTIONS_BANK: Record<string, VerifiedQuestion[]> = {
  [getBucketKey('english', ENGLISH_CONCORD_TOPIC_TITLE)]: ENGLISH_CONCORD_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 920000 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_CONCORD_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 1 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_TENSES_TOPIC_TITLE)]: ENGLISH_TENSES_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 920200 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_TENSES_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 2 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_SYNONYMS_TOPIC_TITLE)]: ENGLISH_SYNONYMS_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 920300 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_SYNONYMS_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 3 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_IDIOMS_TOPIC_TITLE)]: ENGLISH_IDIOMS_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 920500 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_IDIOMS_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 12 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_ANTONYMS_TOPIC_TITLE)]: ENGLISH_ANTONYMS_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 920800 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_ANTONYMS_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 4 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_PREPOSITIONS_TOPIC_TITLE)]: ENGLISH_PREPOSITIONS_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 920900 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_PREPOSITIONS_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 5 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_SENTENCES_TOPIC_TITLE)]: ENGLISH_SENTENCES_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 921000 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_SENTENCES_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 6 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_COMPREHENSION_TOPIC_TITLE)]: ENGLISH_COMPREHENSION_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 921100 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_COMPREHENSION_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 7 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_LITERARY_TOPIC_TITLE)]: ENGLISH_LITERARY_ITEMS.map(
    (item): VerifiedQuestion => ({
      id: 921200 + item.number,
      year: 2026,
      questionNumber: item.number,
      subject: 'Use of English',
      topic: ENGLISH_LITERARY_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 8 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_VOWELS_TOPIC_TITLE)]: ENGLISH_VOWELS_ITEMS.map(
    (item, idx): VerifiedQuestion => ({
      id: 921300 + item.number,
      year: 2026,
      questionNumber: idx + 1,
      subject: 'Use of English',
      topic: ENGLISH_VOWELS_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 9 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_CONSONANTS_TOPIC_TITLE)]: ENGLISH_CONSONANTS_ITEMS.map(
    (item, idx): VerifiedQuestion => ({
      id: 921300 + item.number,
      year: 2026,
      questionNumber: idx + 1,
      subject: 'Use of English',
      topic: ENGLISH_CONSONANTS_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 10 (Q${item.number})`,
      hasImage: false,
    })
  ),
  [getBucketKey('english', ENGLISH_STRESS_TOPIC_TITLE)]: ENGLISH_STRESS_ITEMS.map(
    (item, idx): VerifiedQuestion => ({
      id: 921300 + item.number,
      year: 2026,
      questionNumber: idx + 1,
      subject: 'Use of English',
      topic: ENGLISH_STRESS_TOPIC_TITLE,
      text: item.text,
      options: { ...item.options },
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: 'A-Z OF ENGLISH',
      author: 'B.O. Dele Ashade',
      textbookRef: `A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 11 (Q${item.number})`,
      hasImage: false,
    })
  ),
};

// =========================================================================
// ISOLATED PER-SUBJECT TRACKING FOR TOPIC BY TOPIC DRILLS
// =========================================================================

export function getTopicDrillSeenSignatures(): Set<string> {
  if (typeof window === 'undefined') return new Set();
  try {
    const raw = window.localStorage.getItem(TOPIC_DRILL_SEEN_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

function saveTopicDrillSeenSignatures(seen: Set<string>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      TOPIC_DRILL_SEEN_STORAGE_KEY,
      JSON.stringify(Array.from(seen))
    );
  } catch {
    // ignore storage errors
  }
}

function getTopicDrillLastRunMap(): Record<string, string[]> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(TOPIC_DRILL_LAST_RUN_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function getTopicDrillLastRunSignatures(
  subjectKey: SubjectKey,
  topicTitle?: string
): Set<string> {
  const map = getTopicDrillLastRunMap();
  if (topicTitle && topicTitle.trim()) {
    const arr = map[getBucketKey(subjectKey, topicTitle)];
    return Array.isArray(arr) ? new Set(arr) : new Set();
  }
  const arr = map[subjectKey];
  return Array.isArray(arr) ? new Set(arr) : new Set();
}

function saveTopicDrillLastRunMap(map: Record<string, string[]>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TOPIC_DRILL_LAST_RUN_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function getTopicDrillVisitsMap(): Record<string, Record<string, number>> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = window.localStorage.getItem(TOPIC_DRILL_VISITS_STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

export function getTopicDrillSubjectVisits(subjectKey: SubjectKey): Record<string, number> {
  const entry = getTopicDrillVisitsMap()[subjectKey];
  return entry && typeof entry === 'object' && !Array.isArray(entry) ? entry : {};
}

function saveTopicDrillVisitsMap(map: Record<string, Record<string, number>>): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(TOPIC_DRILL_VISITS_STORAGE_KEY, JSON.stringify(map));
  } catch {
    // ignore storage errors
  }
}

function getSubjectBuckets(subjectKey: SubjectKey): { bucketKey: string; items: VerifiedQuestion[] }[] {
  const prefix = `${subjectKey}::`;
  return Object.entries(TOPIC_DRILL_QUESTIONS_BANK)
    .filter(([key, items]) => key.startsWith(prefix) && items.length > 0)
    .map(([bucketKey, items]) => ({ bucketKey, items }));
}

function sortBucketsByLeastVisited(
  bucketKeys: string[],
  visits: Record<string, number>
): string[] {
  const byVisits = new Map<number, string[]>();
  for (const key of shuffle(bucketKeys)) {
    const v = visits[key] || 0;
    const list = byVisits.get(v) || [];
    list.push(key);
    byVisits.set(v, list);
  }
  return Array.from(byVisits.keys())
    .sort((a, b) => a - b)
    .flatMap((c) => byVisits.get(c)!);
}

/**
 * Returns the question count stored specifically in the Topic By Topic Drills bank
 * for a given subject and topic (or across all topics of the subject when omitted).
 */
export function getTopicDrillQuestionCount(
  subjectKey: SubjectKey,
  topicTitle?: string
): number {
  const trimmed = (topicTitle || '').trim();
  if (
    !trimmed ||
    normKey(trimmed) === 'all topics mixed drill' ||
    normKey(trimmed) === 'all topics'
  ) {
    return getSubjectBuckets(subjectKey).reduce((sum, b) => sum + b.items.length, 0);
  }
  return TOPIC_DRILL_QUESTIONS_BANK[getBucketKey(subjectKey, trimmed)]?.length || 0;
}

/**
 * Returns the full list of official syllabus topics for any of the 26 accredited subjects,
 * with counts reflecting ONLY questions stored in TOPIC_DRILL_QUESTIONS_BANK.
 */
export function getSubjectDrillTopics(subjectKey: SubjectKey): SubjectDrillTopic[] {
  const config = SUBJECT_CONFIGS[subjectKey];
  if (!config) return [];

  const result: SubjectDrillTopic[] = [];
  const seen = new Set<string>();

  for (const ch of config.standardChapters || []) {
    const clean = cleanTopicDisplay(ch.title);
    const k = normKey(clean);
    if (!clean || !k || seen.has(k)) continue;
    seen.add(k);
    result.push({
      id: `${subjectKey}_${k.replace(/\s+/g, '_')}`,
      title: clean,
      questionCount: getTopicDrillQuestionCount(subjectKey, clean),
    });
  }

  return result;
}

/**
 * Generates a CBT Topic Drill strictly from TOPIC_DRILL_QUESTIONS_BANK.
 * - When a specific topic is selected, draws EXCLUSIVELY from that topic's bucket.
 *   Never round-robins or pulls questions from any other topic in the subject.
 * - Prioritizes unseen questions within the selected topic (avoiding immediate last-run repeats).
 * - If the selected topic has fewer questions than `targetCount`, returns all available
 *   questions from that topic only (never pads from other topics).
 * - Wraps around cleanly within the same topic once 100% of its unseen items are exhausted.
 * - Never pulls questions from the main JAMB CBT bank, Novels tab, or Basic tab.
 */
export function generateTopicDrillQuestions(
  subjectInput: string,
  topicTitle: string | undefined,
  targetCount: number,
  excludeSignatures: Set<string> = getTopicDrillSeenSignatures()
): VerifiedQuestion[] {
  const subjectKey = normalizeSubjectKey(subjectInput);
  const config = SUBJECT_CONFIGS[subjectKey] || SUBJECT_CONFIGS.english;
  const buckets = getSubjectBuckets(subjectKey);

  if (buckets.length === 0 || targetCount <= 0) {
    return [];
  }

  const trimmedTopic = (topicTitle || '').trim();
  const isAllTopics =
    !trimmedTopic ||
    normKey(trimmedTopic) === 'all topics mixed drill' ||
    normKey(trimmedTopic) === 'all topics';
  const primaryBucketKey = isAllTopics ? null : getBucketKey(subjectKey, trimmedTopic);

  // Strict per-topic isolation: when a topic is specified, operate ONLY on that topic's bucket
  const activeBuckets = isAllTopics
    ? buckets
    : buckets.filter((b) => b.bucketKey === primaryBucketKey);

  if (activeBuckets.length === 0) {
    return [];
  }

  const maxAvailable = activeBuckets.reduce((sum, b) => sum + b.items.length, 0);
  const effectiveTarget = Math.min(targetCount, maxAvailable);

  const unseenPools: Record<string, VerifiedQuestion[]> = {};
  const seenPools: Record<string, VerifiedQuestion[]> = {};
  const allBucketKeys: string[] = [];

  for (const { bucketKey, items } of activeBuckets) {
    allBucketKeys.push(bucketKey);
    const unseen: VerifiedQuestion[] = [];
    const seen: VerifiedQuestion[] = [];
    for (const q of items) {
      const sig = getDrillSig(q);
      if (excludeSignatures.has(sig)) {
        seen.push(q);
      } else {
        unseen.push(q);
      }
    }
    unseenPools[bucketKey] = shuffle(unseen);
    seenPools[bucketKey] = shuffle(seen);
  }

  const lastRunSigs = primaryBucketKey
    ? getTopicDrillLastRunSignatures(subjectKey, trimmedTopic)
    : getTopicDrillLastRunSignatures(subjectKey);
  const visits = getTopicDrillSubjectVisits(subjectKey);
  const usedSigs = new Set<string>();
  const pickedCountByBucket: Record<string, number> = {};
  const picked: { q: VerifiedQuestion; bucketKey: string }[] = [];

  const pullOne = (
    pool: VerifiedQuestion[],
    bucketKey: string,
    skipLastRun: boolean
  ): boolean => {
    const nextIdx = pool.findIndex((q) => {
      const sig = getDrillSig(q);
      if (usedSigs.has(sig)) return false;
      if (skipLastRun && lastRunSigs.has(sig)) return false;
      return true;
    });
    if (nextIdx === -1) return false;
    const [item] = pool.splice(nextIdx, 1);
    usedSigs.add(getDrillSig(item));
    pickedCountByBucket[bucketKey] = (pickedCountByBucket[bucketKey] || 0) + 1;
    picked.push({ q: item, bucketKey });
    return true;
  };

  if (!isAllTopics && primaryBucketKey) {
    // STRICT SINGLE-TOPIC MODE: draw strictly from this topic only
    const unseenPool = unseenPools[primaryBucketKey];
    const seenPool = seenPools[primaryBucketKey];

    // Pass 1A & 1B: Unseen questions in this topic (non-last-run first)
    while (picked.length < effectiveTarget && pullOne(unseenPool, primaryBucketKey, true)) {
      // keep drawing unseen non-last-run items from this topic
    }
    while (picked.length < effectiveTarget && pullOne(unseenPool, primaryBucketKey, false)) {
      // draw any remaining unseen items from this topic
    }

    // Pass 2A & 2B: Wrap around ONLY within this same topic once all unseen items are exhausted
    while (picked.length < effectiveTarget && pullOne(seenPool, primaryBucketKey, true)) {
      // prefer seen items not in the immediately preceding run of this topic
    }
    while (picked.length < effectiveTarget && pullOne(seenPool, primaryBucketKey, false)) {
      // fill up to topic size without duplicating within the same drill
    }
  } else {
    // Mixed "all topics" fallback (only when no specific topic is requested)
    const rrUnseenKeys = sortBucketsByLeastVisited(allBucketKeys, visits);

    let madeProgress = true;
    while (picked.length < effectiveTarget && madeProgress) {
      madeProgress = false;
      for (const bKey of rrUnseenKeys) {
        if (picked.length >= effectiveTarget) break;
        if (pullOne(unseenPools[bKey], bKey, true)) {
          madeProgress = true;
        }
      }
    }
    madeProgress = true;
    while (picked.length < effectiveTarget && madeProgress) {
      madeProgress = false;
      for (const bKey of rrUnseenKeys) {
        if (picked.length >= effectiveTarget) break;
        if (pullOne(unseenPools[bKey], bKey, false)) {
          madeProgress = true;
        }
      }
    }

    if (picked.length < effectiveTarget) {
      const wrapVisits: Record<string, number> = {};
      for (const bKey of allBucketKeys) {
        wrapVisits[bKey] = (pickedCountByBucket[bKey] || 0) * 10000 + (visits[bKey] || 0);
      }
      const wrapOrder = sortBucketsByLeastVisited(allBucketKeys, wrapVisits);

      madeProgress = true;
      while (picked.length < effectiveTarget && madeProgress) {
        madeProgress = false;
        for (const bKey of wrapOrder) {
          if (picked.length >= effectiveTarget) break;
          if (pullOne(seenPools[bKey], bKey, true)) {
            madeProgress = true;
          }
        }
      }

      madeProgress = true;
      while (picked.length < effectiveTarget && madeProgress) {
        madeProgress = false;
        for (const bKey of wrapOrder) {
          if (picked.length >= effectiveTarget) break;
          if (pullOne(seenPools[bKey], bKey, false)) {
            madeProgress = true;
          }
        }
      }
    }
  }

  const seed = Date.now() % 100000;
  return picked.map(({ q }, idx) => {
    const qNum = idx + 1;
    const cleanedText = q.text.replace(/^\[JAMB[^\]]+\]\s*/i, '');
    const numbered: VerifiedQuestion = {
      ...q,
      questionNumber: qNum,
      subjectQuestionNumber: qNum,
      subjectTotalQuestions: picked.length,
      subject: config.name,
      text: `[JAMB Drill Q${qNum}] ${cleanedText}`,
    };
    return scatterQuestionOptions(numbered, seed + idx * 17);
  });
}

/**
 * Records seen signatures, per-topic last-run signatures, and per-topic visit counts
 * for a Topic By Topic Drill. Independently resets each topic's cycle once 100% of that
 * topic's questions have been seen—carrying over only wrap-around items from that topic
 * while per-topic `lastRunSigs` prevents immediate back-to-back repeats.
 */
export function recordTopicDrillProgress(
  subjectInput: string,
  pickedQuestions: VerifiedQuestion[],
  existingSet?: Set<string>,
  topicTitle?: string
): Set<string> {
  const subjectKey = normalizeSubjectKey(subjectInput);
  const buckets = getSubjectBuckets(subjectKey);
  const prevSeen = new Set<string>(existingSet ?? getTopicDrillSeenSignatures());
  const nextSeen = new Set<string>(prevSeen);

  const sigToBucket = new Map<string, string>();
  const bucketToSigs = new Map<string, string[]>();
  for (const { bucketKey, items } of buckets) {
    const sigs: string[] = [];
    for (const q of items) {
      const sig = getDrillSig(q);
      sigToBucket.set(sig, bucketKey);
      sigs.push(sig);
    }
    bucketToSigs.set(bucketKey, sigs);
  }

  const lastRunMap = getTopicDrillLastRunMap();
  const visitsMap = getTopicDrillVisitsMap();
  const subjectVisits: Record<string, number> = { ...(visitsMap[subjectKey] || {}) };

  const currentRunSigs = new Set<string>();
  const touchedBuckets = new Map<string, Set<string>>();
  const explicitBucketKey =
    topicTitle && topicTitle.trim() ? getBucketKey(subjectKey, topicTitle) : null;

  for (const q of pickedQuestions) {
    const sig = getDrillSig(q);
    if (!sig) continue;
    nextSeen.add(sig);
    currentRunSigs.add(sig);
    const bKey = sigToBucket.get(sig) || (q.topic ? getBucketKey(subjectKey, q.topic) : explicitBucketKey);
    if (bKey) {
      subjectVisits[bKey] = (subjectVisits[bKey] || 0) + 1;
      let bucketRunSigs = touchedBuckets.get(bKey);
      if (!bucketRunSigs) {
        bucketRunSigs = new Set<string>();
        touchedBuckets.set(bKey, bucketRunSigs);
      }
      bucketRunSigs.add(sig);
    }
  }

  if (currentRunSigs.size > 0) {
    lastRunMap[subjectKey] = Array.from(currentRunSigs);
  }

  // Update last-run signatures and check cycle exhaustion independently PER TOPIC
  for (const [bKey, bucketRunSigs] of touchedBuckets.entries()) {
    if (bucketRunSigs.size > 0) {
      lastRunMap[bKey] = Array.from(bucketRunSigs);
    }

    const topicSigs = bucketToSigs.get(bKey) || [];
    const isTopicExhausted =
      topicSigs.length > 0 && topicSigs.every((sig) => nextSeen.has(sig));

    if (isTopicExhausted) {
      for (const sig of topicSigs) {
        nextSeen.delete(sig);
      }
      let resetCount = 0;
      for (const sig of bucketRunSigs) {
        if (prevSeen.has(sig)) {
          nextSeen.add(sig);
          resetCount += 1;
        }
      }
      subjectVisits[bKey] = resetCount;
    }
  }

  visitsMap[subjectKey] = subjectVisits;
  saveTopicDrillSeenSignatures(nextSeen);
  saveTopicDrillLastRunMap(lastRunMap);
  saveTopicDrillVisitsMap(visitsMap);
  return nextSeen;
}
