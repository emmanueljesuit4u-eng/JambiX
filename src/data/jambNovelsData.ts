/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NovelChapter {
  chapterNumber: number;
  title: string;
  summary: string;
  keyEvents: string[];
  vitalExamQuotes: { quote: string; speaker: string; context: string }[];
}

export interface NovelCharacter {
  name: string;
  role: string;
  description: string;
  keyActions: string[];
  examSignificance: string;
}

export interface NovelQuestion {
  id: number;
  novel: string;
  chapter: number;
  question: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export interface NovelDetails {
  id: string;
  title: string;
  author: string;
  jambUsage: string;
  overview: string;
  centralThemes: string[];
  setting: string;
  characters: NovelCharacter[];
  chapters: NovelChapter[];
}

export const JAMB_NOVELS: NovelDetails[] = [];

/**
 * Authentic JAMB-style multiple-choice questions for prescribed UTME novels
 */
export const NOVEL_EXAM_QUESTIONS: NovelQuestion[] = [];
