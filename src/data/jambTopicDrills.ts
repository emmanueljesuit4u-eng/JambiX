/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Dedicated Topic By Topic Drills question bank & topic directory.
 * All topics start with 0 questions until explicitly populated for Topic By Topic Drills.
 * Kept strictly separate from the main JAMB CBT Full Simulator, Novels tab, and Basic tab.
 */

import {
  SUBJECT_CONFIGS,
  SubjectKey,
  VerifiedQuestion,
} from './verifiedTextbooks';
import {
  getQuestionCoreSignature,
  normalizeSubjectKey,
  scatterQuestionOptions,
} from './jambPastQuestions';

export interface SubjectDrillTopic {
  id: string;
  title: string;
  questionCount: number;
}

/**
 * Dedicated question store for the Topic By Topic Drills tab.
 * Keyed by `${subjectKey}::${normalizedTopicKey}`.
 * Intentionally empty until questions are added per topic.
 */
export const TOPIC_DRILL_QUESTIONS_BANK: Record<string, VerifiedQuestion[]> = {};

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
    const prefix = `${subjectKey}::`;
    return Object.entries(TOPIC_DRILL_QUESTIONS_BANK).reduce(
      (sum, [key, items]) => (key.startsWith(prefix) ? sum + items.length : sum),
      0
    );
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
 * Never pulls questions from the main JAMB CBT bank, Novels tab, or Basic tab.
 * Returns [] if no questions have been added to the selected topic yet.
 */
export function generateTopicDrillQuestions(
  subjectInput: string,
  topicTitle: string | undefined,
  targetCount: number,
  excludeSignatures: Set<string>
): VerifiedQuestion[] {
  const subjectKey = normalizeSubjectKey(subjectInput);
  const config = SUBJECT_CONFIGS[subjectKey] || SUBJECT_CONFIGS.english;
  const trimmedTopic = (topicTitle || '').trim();

  let pool: VerifiedQuestion[] = [];

  if (
    !trimmedTopic ||
    normKey(trimmedTopic) === 'all topics mixed drill' ||
    normKey(trimmedTopic) === 'all topics'
  ) {
    const prefix = `${subjectKey}::`;
    for (const [key, items] of Object.entries(TOPIC_DRILL_QUESTIONS_BANK)) {
      if (key.startsWith(prefix)) {
        pool.push(...items);
      }
    }
  } else {
    pool = [...(TOPIC_DRILL_QUESTIONS_BANK[getBucketKey(subjectKey, trimmedTopic)] || [])];
  }

  if (pool.length === 0) {
    return [];
  }

  const unseen = shuffle(
    pool.filter((q) => !excludeSignatures.has(getQuestionCoreSignature(q.text)))
  );
  const seen = shuffle(
    pool.filter((q) => excludeSignatures.has(getQuestionCoreSignature(q.text)))
  );

  const usedSigs = new Set<string>();
  const picked: VerifiedQuestion[] = [];
  for (const q of [...unseen, ...seen]) {
    if (picked.length >= targetCount) break;
    const sig = getQuestionCoreSignature(q.text);
    if (usedSigs.has(sig)) continue;
    usedSigs.add(sig);
    picked.push(q);
  }

  const seed = Date.now() % 100000;
  return picked.map((q, idx) => {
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
