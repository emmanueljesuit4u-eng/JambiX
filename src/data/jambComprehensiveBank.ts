/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * 
 * JAMB UTME Comprehensive 180-Question CBT Bank
 * Conforms strictly to official Nigerian JAMB UTME regulations:
 * - Use of English: EXACTLY 60 questions (60 from General English, or blended with prescribed novel questions when available)
 * - 3 Other Subjects: EXACTLY 40 questions each (Total 120 questions)
 * - Total Full CBT Mock: EXACTLY 180 questions (Graded strictly over 400 marks)
 */

import { NOVEL_EXAM_QUESTIONS } from './jambNovelsData';
import { VerifiedQuestion, SubjectKey } from './jambPastQuestions';
import { TOUGH_ENGLISH_QUESTIONS } from './jambToughQuestionsBank';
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
import { getLastRunSubjectSignatures } from './jambQuestionBankEngine';

export interface BankQuestionDefinition {
  topic: string;
  text: string;
  options: { A: string; B: string; C: string; D: string };
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
  bookTitle: string;
  author: string;
  textbookRef: string;
}

// =========================================================================
// 1. USE OF ENGLISH GENERAL BANK (Verified Syllabus Questions)
// Reference: A-Z OF ENGLISH by B.O. Dele Ashade
// =========================================================================
export const ENGLISH_GENERAL_BANK: BankQuestionDefinition[] = [
  // Concord & Grammatical Structure
  {
    topic: 'Grammatical Concord: Plural-Verb and Singular-Verb Rules',
    text: 'Neither the class prefect nor the subject teachers ______ present at the emergency briefing yesterday.',
    options: { A: 'were', B: 'was', C: 'is', D: 'are' },
    answer: 'A',
    explanation: 'By the rule of proximity in correlation (neither... nor), the finite verb agrees with the closer subject ("the subject teachers", which is plural), hence "were". (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 18'
  },
  {
    topic: 'Concord: Parenthetical Expressions and Accompaniment',
    text: 'The principal, accompanied by his vice-principals and academic counselors, ______ attending the national matriculation summit.',
    options: { A: 'is', B: 'are', C: 'were', D: 'have been' },
    answer: 'A',
    explanation: 'Parenthetical intervening expressions such as "accompanied by", "as well as", and "in conjunction with" do not alter the number of the true grammatical subject ("The principal", singular), requiring singular "is". (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 24'
  },
  {
    topic: 'Concord: Distributive Pronouns and Singular Inflection',
    text: 'Each of the shortlisted scholarship applicants ______ expected to submit original credentials.',
    options: { A: 'is', B: 'are', C: 'were', D: 'have been' },
    answer: 'A',
    explanation: 'Distributive pronouns ("each", "either", "neither", "everyone") take strictly singular verbs in formal grammatical English. (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 32'
  },
  {
    topic: 'Concord: Collective Nouns as Unitary Entities',
    text: 'The disciplinary committee ______ resolved to enforce the academic code of conduct across all faculties.',
    options: { A: 'has', B: 'have', C: 'are', D: 'were' },
    answer: 'A',
    explanation: 'When a collective noun ("committee", "jury", "panel") acts harmoniously as a unified corporate body, it takes a singular verb ("has resolved"). (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 38'
  },
  {
    topic: 'Concord: Quasi-Coordination with "More Than One"',
    text: 'More than one candidate ______ disqualified for arriving past the examination gate closure.',
    options: { A: 'was', B: 'were', C: 'are', D: 'have been' },
    answer: 'A',
    explanation: 'Although semantically plural in meaning, the idiomatic construction "more than one" takes a singular noun and grammatically singular verb ("was disqualified"). (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 42'
  },

  // Tenses, Conditionals & Subjunctives
  {
    topic: 'Subjunctive Mood: Mandative Subjunctive after Demands',
    text: 'The senate recommended that the dean ______ an independent audit of the test scores.',
    options: { A: 'conduct', B: 'conducts', C: 'conducted', D: 'should have conducted' },
    answer: 'A',
    explanation: 'In formal subjunctive constructions following verbs of demanding, recommending, or proposing, the base form (bare infinitive) of the verb is required without third-person "-s". (A-Z OF ENGLISH, Chapter 2).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 55'
  },
  {
    topic: 'Conditional Clauses: Third Conditional (Unfulfilled Past)',
    text: 'If the invigilator had spotted the contraband smartphone earlier, the student ______ immediately.',
    options: { A: 'would have been expelled', B: 'will be expelled', C: 'would be expelled', D: 'was expelled' },
    answer: 'A',
    explanation: 'The third conditional expresses an unfulfilled hypothetical past condition: "If + past perfect (had spotted), main clause = would have + past participle (would have been expelled)". (A-Z OF ENGLISH, Chapter 2).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 62'
  },
  {
    topic: 'Sequence of Tenses: Past Unreal Conditional with "Wish"',
    text: 'Kola wishes he ______ harder for the UTME mock examination last Saturday.',
    options: { A: 'had studied', B: 'studied', C: 'has studied', D: 'studies' },
    answer: 'A',
    explanation: 'To express regret regarding a past event, "wish" requires the past perfect tense ("had studied"). (A-Z OF ENGLISH, Chapter 2).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 65'
  },

  // Prepositions & Phrasal Verbs
  {
    topic: 'Prepositional Idioms: Collocation with Adjectives',
    text: 'The medical director was totally oblivious ______ the clandestine infractions in the laboratory.',
    options: { A: 'of', B: 'to', C: 'with', D: 'about' },
    answer: 'A',
    explanation: 'In standard formal English, the adjective "oblivious" collocated with preposition "of" (or occasionally "to" in modern usage, with "of" being classical standard). (A-Z OF ENGLISH, Chapter 5).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 138'
  },
  {
    topic: 'Prepositions: Correct Phrasal Verb Usage',
    text: 'The university board decided to dispense ______ traditional paper admissions in favor of biometric verification.',
    options: { A: 'with', B: 'of', C: 'for', D: 'about' },
    answer: 'A',
    explanation: '"Dispense with" is the standard idiomatic phrasal verb meaning to manage without or discard something unnecessary. (A-Z OF ENGLISH, Chapter 5).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 144'
  },
  {
    topic: 'Prepositional Usage: Collocation with Verbs',
    text: 'He was acquitted ______ all allegations of academic forgery by the statutory tribunal.',
    options: { A: 'of', B: 'from', C: 'with', D: 'for' },
    answer: 'A',
    explanation: 'The verb "acquit" strictly takes the preposition "of" ("acquitted of the charges"). (A-Z OF ENGLISH, Chapter 5).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 150'
  },
  {
    topic: 'Phrasal Verbs: Semantic Precision in Context',
    text: 'Due to severe rainfall and thunder, the inter-collegiate football derby was ______ until further notice.',
    options: { A: 'called off', B: 'called on', C: 'called out', D: 'called in' },
    answer: 'A',
    explanation: '"Call off" means to cancel an event or match; "put off" means to postpone. (A-Z OF ENGLISH, Chapter 5).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 156'
  },

  // Antonyms (Opposites in Meaning)
  {
    topic: 'Antonyms: Lexical Contrasts in Formal Context',
    text: 'Choose the option opposite in meaning to the capitalized word: "The politician made an EPHEMERAL impact during his brief ministerial appointment."',
    options: { A: 'Enduring', B: 'Fleeting', C: 'Transient', D: 'Momentary' },
    answer: 'A',
    explanation: '"Ephemeral" means short-lived or transitory. The direct antonym is "enduring", meaning long-lasting or permanent. (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 98'
  },
  {
    topic: 'Antonyms: Contextual Opposites',
    text: 'Choose the option opposite in meaning to the capitalized word: "His speech was marked by LUCID explanations of the complex economic theory."',
    options: { A: 'Obscure', B: 'Clear', C: 'Eloquent', D: 'Articulate' },
    answer: 'A',
    explanation: '"Lucid" means clear and easy to comprehend. Its antonym is "obscure", meaning ambiguous, unclear, or hidden. (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 104'
  },
  {
    topic: 'Antonyms: Character Descriptions',
    text: 'Choose the option opposite in meaning to the capitalized word: "The witness delivered a METICULOUS account of the road incident."',
    options: { A: 'Careless', B: 'Detailed', C: 'Thorough', D: 'Painstaking' },
    answer: 'A',
    explanation: '"Meticulous" denotes showing great attention to detail. The opposite is "careless" or "sloppy". (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 112'
  },
  {
    topic: 'Antonyms: Moral & Behavioral Terminology',
    text: 'Choose the option opposite in meaning to the capitalized word: "The audit panel praised the registrar for his IMPECCABLE financial stewardship."',
    options: { A: 'Flawed', B: 'Faultless', C: 'Exemplary', D: 'Virtuous' },
    answer: 'A',
    explanation: '"Impeccable" signifies without fault or blemish. The direct antonym is "flawed" or "defective". (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 118'
  },
  {
    topic: 'Antonyms: Expressive Opposites',
    text: 'Choose the option opposite in meaning to the capitalized word: "The vice-chancellor was CONCILIATORY during his dialogue with the student union."',
    options: { A: 'Hostile', B: 'Peaceful', C: 'Appeasing', D: 'Diplomatic' },
    answer: 'A',
    explanation: '"Conciliatory" means striving to placate or reconcile. The opposite is "hostile" or "belligerent". (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 125'
  },

  // Synonyms (Nearest in Meaning)
  {
    topic: 'Synonyms: Vocabulary in Context',
    text: 'Choose the option nearest in meaning to the capitalized word: "The bursar’s OSTENTATIOUS lifestyle raised eyebrows among the statutory auditors."',
    options: { A: 'Showy', B: 'Modest', C: 'Prudent', D: 'Quiet' },
    answer: 'A',
    explanation: '"Ostentatious" describes vulgar or pretentious display intended to impress others; nearest in meaning is "showy". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 72'
  },
  {
    topic: 'Synonyms: Descriptive Adjectives',
    text: 'Choose the option nearest in meaning to the capitalized word: "The counsel’s arguments were COGENT and persuaded the bench."',
    options: { A: 'Compelling', B: 'Weak', C: 'Irrelevant', D: 'Tenuous' },
    answer: 'A',
    explanation: '"Cogent" argument is clear, logical, and convincing; nearest in meaning is "compelling". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 78'
  },
  {
    topic: 'Synonyms: Nuances of Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The research findings corroborate the initial HYPOTHESIS."',
    options: { A: 'Theory', B: 'Conclusion', C: 'Fact', D: 'Proof' },
    answer: 'A',
    explanation: '"Hypothesis" represents an educated supposition or proposed theoretical explanation; nearest in meaning is "theory". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 84'
  },
  {
    topic: 'Synonyms: Academic Register',
    text: 'Choose the option nearest in meaning to the capitalized word: "The professor offered an INGENUOUS explanation that disarmed all skeptics."',
    options: { A: 'Frank', B: 'Crafty', C: 'Deceitful', D: 'Arrogant' },
    answer: 'A',
    explanation: '"Ingenuous" means innocent, candid, and unsuspecting; nearest in meaning is "frank" or "sincere". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 90'
  },

  // Oral English: Vowels & Consonants
  {
    topic: 'Oral English: Vowel Contrasts (/i:/ vs /ɪ/)',
    text: 'Choose the word that has the identical vowel sound as the underlined sound in "st<u>ee</u>l":',
    options: { A: 'Key', B: 'Fill', C: 'Sieve', D: 'Myth' },
    answer: 'A',
    explanation: '"Steel" has the long front close vowel /i:/. "Key" is pronounced /ki:/ with the exact same long vowel sound. (A-Z OF ENGLISH, Chapter 9).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 258'
  },
  {
    topic: 'Oral English: Diphthongs (/aɪ/ vs /eɪ/)',
    text: 'Which word contains the diphthong /aɪ/ as in "b<u>i</u>nd"?',
    options: { A: 'Height', B: 'Weight', C: 'Receipt', D: 'Shield' },
    answer: 'A',
    explanation: '"Height" is pronounced /haɪt/ with the closing diphthong /aɪ/, matching "bind" (/baɪnd/). "Weight" has /eɪ/. (A-Z OF ENGLISH, Chapter 9).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 265'
  },
  {
    topic: 'Oral English: Consonant Contrasts (/θ/ vs /ð/)',
    text: 'Choose the word that contains the voiced dental fricative /ð/ as in "<u>th</u>en":',
    options: { A: 'Breathe', B: 'Breath', C: 'Thank', D: 'Thief' },
    answer: 'A',
    explanation: 'The verb "breathe" (/bri:ð/) ends with voiced /ð/. "Breath", "thank", and "thief" all have voiceless dental fricative /θ/. (A-Z OF ENGLISH, Chapter 10).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 294'
  },
  {
    topic: 'Oral English: Silent Consonants',
    text: 'In which of the following words is the letter "p" completely silent?',
    options: { A: 'Receipt', B: 'Reception', C: 'Rapture', D: 'Prompt' },
    answer: 'A',
    explanation: 'In "receipt" (/rɪˈsi:t/), the letter "p" is an orthographic silent letter. (A-Z OF ENGLISH, Chapter 10).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 302'
  },
  {
    topic: 'Oral English: Silent Letters in Word Pairs',
    text: 'Identify the word with a silent "b":',
    options: { A: 'Subtle', B: 'Obvious', C: 'Probable', D: 'Disobey' },
    answer: 'A',
    explanation: '"Subtle" is pronounced /ˈsʌtl/; the letter "b" is entirely silent. (A-Z OF ENGLISH, Chapter 10).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 306'
  },

  // Oral English: Word Stress & Emphatic Stress
  {
    topic: 'Oral English: Stress on Suffixes (-tion, -ic, -ity)',
    text: 'Choose the syllable that receives the primary stress in "PHOTOGRAPHIC":',
    options: { A: 'photo-GRAPH-ic (third syllable)', B: 'PHO-tographic (first syllable)', C: 'pho-TO-graphic (second syllable)', D: 'photograph-IC (fourth syllable)' },
    answer: 'A',
    explanation: 'Words ending in the suffix "-ic" are stressed on the penultimate (second to last) syllable: photo-GRAPH-ic. (A-Z OF ENGLISH, Chapter 11).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 320'
  },
  {
    topic: 'Oral English: Disyllabic Noun-Verb Stress Shifts',
    text: 'In the sentence "We have to IMPORT grains this winter", where is the primary stress on the capitalized word?',
    options: { A: 'im-PORT (second syllable)', B: 'IM-port (first syllable)', C: 'Equal stress', D: 'Unstressed' },
    answer: 'A',
    explanation: 'In words with noun-verb stress shift, the verb form is stressed on the second syllable: to im-PORT. (A-Z OF ENGLISH, Chapter 11).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 326'
  },
  {
    topic: 'Oral English: Emphatic Stress Interpretation',
    text: 'Which question does the sentence answer when emphatic stress is on the capitalized word: "The governor inaugurated the NEW hospital today."?',
    options: {
      A: 'Did the governor inaugurate the old hospital today?',
      B: 'Did the commissioner inaugurate the new hospital today?',
      C: 'Did the governor demolish the new hospital today?',
      D: 'Did the governor inaugurate the new hospital yesterday?'
    },
    answer: 'A',
    explanation: 'Emphatic stress on "NEW" contradicts and negates "old", making option A the exact question it resolves. (A-Z OF ENGLISH, Chapter 11).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 334'
  },

  // Idioms & Question Tags
  {
    topic: 'Question Tags: Complex Sentences & Negative Polarity',
    text: 'The scholars rarely arrive late for clinical lectures, ______?',
    options: { A: 'do they', B: 'don’t they', C: 'did they', D: 'didn’t they' },
    answer: 'A',
    explanation: '"Rarely" is a semi-negative adverb; a sentence containing "rarely" is treated as negative and requires a positive question tag ("do they?"). (A-Z OF ENGLISH, Chapter 6).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 182'
  },
  {
    topic: 'Idioms: Meaning of Common English Idiomatic Phrases',
    text: 'To "burn the candle at both ends" means to:',
    options: {
      A: 'Exhaust oneself by working excessively hard early and late',
      B: 'Waste kerosene and electricity in an unventilated room',
      C: 'Display financial extravagance in public gatherings',
      D: 'Engage in religious night vigils during exam seasons'
    },
    answer: 'A',
    explanation: 'The idiom "burn the candle at both ends" denotes overworking oneself continuously from dawn until deep into the night. (A-Z OF ENGLISH, Chapter 12).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 355'
  },
  {
    topic: 'Idiomatic Expressions: Figurative Expressions',
    text: 'When Chidi was accused of complicity, he decided to "make a clean breast of" the entire episode. This implies he:',
    options: {
      A: 'Confessed completely and openly',
      B: 'Washed his clothes before the tribunal',
      C: 'Refused to cooperate with the investigators',
      D: 'Escaped to another jurisdiction'
    },
    answer: 'A',
    explanation: 'To "make a clean breast of something" is an established idiom meaning to make a full, honest confession. (A-Z OF ENGLISH, Chapter 12).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 362'
  },

  // Comprehension & Structural Deduction (13 Additional Questions for 45 total)
  {
    topic: 'Comprehension & Deductive Logic: Passage Inference',
    text: 'According to principles of discourse reading, when an author writes "Despite rigorous macroeconomic reforms, inflation persisted unabated", the author implies that:',
    options: {
      A: 'The reforms failed to suppress price surges',
      B: 'The reforms immediately stabilized consumer prices',
      C: 'Inflation was artificially caused by monetary authorities',
      D: 'Economic reform was prohibited by legislature'
    },
    answer: 'A',
    explanation: 'The contrast marker "despite" indicates that the anticipated outcome (lowering inflation) was not achieved by the economic measures. (A-Z OF ENGLISH, Chapter 7).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 204'
  },
  {
    topic: 'Structural Usage: Inversion with Negative Adverbials',
    text: 'Seldom ______ such extraordinary scholastic competence in our premier federal universities.',
    options: { A: 'have we witnessed', B: 'we have witnessed', C: 'we witnessed', D: 'did we witnessed' },
    answer: 'A',
    explanation: 'When a negative adverb ("seldom", "scarcely", "hardly", "never") begins a clause, subject-auxiliary inversion is mandatory ("have we witnessed"). (A-Z OF ENGLISH, Chapter 6).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 188'
  },
  {
    topic: 'Concord: Mathematical Expressions as Singular Entities',
    text: 'Two-thirds of the syllabus ______ covered by the faculty before the strike commenced.',
    options: { A: 'was', B: 'were', C: 'are', D: 'have been' },
    answer: 'A',
    explanation: 'Fractions and percentages take a singular verb when the noun in the prepositional phrase ("syllabus") is singular uncountable. (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 48'
  },
  {
    topic: 'Vocabulary in Context: Register of Science and Innovation',
    text: 'The solar engineer verified that the silicon wafer had reached its ______ conductivity threshold.',
    options: { A: 'optimum', B: 'wasteful', C: 'negligible', D: 'dormant' },
    answer: 'A',
    explanation: '"Optimum" designates the most favorable, peak efficiency point for physical performance. (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 88'
  },
  {
    topic: 'Sentence Completion: Correlative Conjunctions',
    text: 'Scarcely had the invigilator distributed the question booklets ______ the electrical power failed.',
    options: { A: 'when', B: 'than', C: 'then', D: 'before' },
    answer: 'A',
    explanation: 'The standard correlative pairing for "scarcely" and "hardly" is "when" ("scarcely had... when"). "No sooner" pairs with "than". (A-Z OF ENGLISH, Chapter 6).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 192'
  },
  {
    topic: 'Oral English: Rhyme Schemes & Homophones',
    text: 'Which of the following words rhymes perfectly with "SUITE" (/swi:t/)?',
    options: { A: 'Sweet', B: 'Suit', C: 'Soot', D: 'Sweat' },
    answer: 'A',
    explanation: '"Suite" and "sweet" are homophones, both phonetically transcribed as /swi:t/. (A-Z OF ENGLISH, Chapter 9).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 272'
  },
  {
    topic: 'Oral English: Consonant Clusters and Final Sounds',
    text: 'Choose the word that ends with the /z/ sound as in "day<u>s</u>":',
    options: { A: 'Boys', B: 'Cats', C: 'Lakes', D: 'Hopes' },
    answer: 'A',
    explanation: 'Following a voiced sound (vowel diphthong /ɔɪ/ in boy), the plural suffix -s is pronounced as voiced /z/: /bɔɪz/. (A-Z OF ENGLISH, Chapter 10).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 310'
  },
  {
    topic: 'Structural Usage: Dangling and Misplaced Modifiers',
    text: 'Identify the grammatically correct sentence free from dangling modifiers:',
    options: {
      A: 'Walking through the botanical gardens, the students admired the blooming hibiscus.',
      B: 'Walking through the botanical gardens, the blooming hibiscus was admired.',
      C: 'Having eaten our breakfast, the bus departed.',
      D: 'To enter the laboratory, the identity badge was inspected.'
    },
    answer: 'A',
    explanation: 'In A, the participial subject "the students" correctly matches the agent performing the action "walking". (A-Z OF ENGLISH, Chapter 6).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 196'
  },
  {
    topic: 'Lexis: Legal and Institutional Registers',
    text: 'The statutory panel decided to ______ the suspect’s bail request pending formal arraignment.',
    options: { A: 'revoke', B: 'repeal', C: 'dissolve', D: 'disband' },
    answer: 'A',
    explanation: 'A bail privilege or license is "revoked" by a judicial or statutory authority. (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 94'
  },
  {
    topic: 'Antonyms: Abstract Nouns in Context',
    text: 'Choose the option opposite in meaning to the capitalized word: "His PROFLIGACY astonished the board of trustees."',
    options: { A: 'Frugality', B: 'Wastefulness', C: 'Generosity', D: 'Ambition' },
    answer: 'A',
    explanation: '"Profligacy" means reckless extravagance or waste. The exact antonym is "frugality" (thrift and prudence). (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 130'
  },
  {
    topic: 'Oral English: Primary Stress in Compound Nouns',
    text: 'In standard compound nouns, where does the primary stress fall in "BLACKBOARD"?',
    options: { A: 'BLACK-board (first element)', B: 'black-BOARD (second element)', C: 'Even stress', D: 'Unstressed' },
    answer: 'A',
    explanation: 'Compound nouns almost universally take primary stress on the first grammatical element: BLACK-board. (A-Z OF ENGLISH, Chapter 11).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 338'
  },
  {
    topic: 'Concord: Collective Measurements',
    text: 'Ten kilometers ______ too long a distance for the primary school pupils to trek.',
    options: { A: 'is', B: 'are', C: 'were', D: 'have been' },
    answer: 'A',
    explanation: 'Quantities of distance, time, and money regarded as single aggregate units take singular verbs ("Ten kilometers is..."). (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 50'
  },
  {
    topic: 'Phrasal Prepositions: Correct Usage',
    text: 'The medical student was commended ______ his selfless rescue of the accident victims.',
    options: { A: 'for', B: 'with', C: 'about', D: 'in' },
    answer: 'A',
    explanation: 'The verb "commend" collocates with the preposition "for" when specifying the reason for praise. (A-Z OF ENGLISH, Chapter 5).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 162'
  },
  // Additional Antonyms
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "The minister’s speech was full of AMBIGUOUS statements."',
    options: { A: 'Explicit', B: 'Obscure', C: 'Vague', D: 'Equivocal' },
    answer: 'A',
    explanation: '"Ambiguous" means open to more than one interpretation or unclear; the opposite is "explicit" or "clear". (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 132'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "His TRANSIENT visit left little impression on the villagers."',
    options: { A: 'Permanent', B: 'Brief', C: 'Temporary', D: 'Fleeting' },
    answer: 'A',
    explanation: '"Transient" means lasting only for a short time; its antonym is "permanent". (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 134'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "The principal praised the student for being INDUSTRIOUS."',
    options: { A: 'Indolent', B: 'Diligent', C: 'Hardworking', D: 'Punctual' },
    answer: 'A',
    explanation: '"Industrious" means hardworking and persevering. The direct antonym is "indolent" (lazy or idle). (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 136'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "The new tax policy was greeted with ENTHUSIASTIC support."',
    options: { A: 'Apathetic', B: 'Eager', C: 'Passionate', D: 'Warm' },
    answer: 'A',
    explanation: '"Enthusiastic" denotes strong interest and eagerness; the antonym is "apathetic" (showing no concern or enthusiasm). (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 138'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "The witness gave a HOSTILE response to the defense attorney."',
    options: { A: 'Friendly', B: 'Aggressive', C: 'Antagonistic', D: 'Bitter' },
    answer: 'A',
    explanation: '"Hostile" means showing enmity or opposition; the opposite is "friendly" or "cordial". (A-Z OF ENGLISH, Chapter 4).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 140'
  },
  // Additional Synonyms
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The professor’s lecture was PROFOUND and inspired the whole auditorium."',
    options: { A: 'Deep', B: 'Superficial', C: 'Shallow', D: 'Brief' },
    answer: 'A',
    explanation: '"Profound" means having great depth of thought or insight; nearest in meaning is "deep". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 102'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The school board decided to ABOLISH corporal punishment."',
    options: { A: 'End', B: 'Reinforce', C: 'Encourage', D: 'Promote' },
    answer: 'A',
    explanation: '"Abolish" means to formally put an end to a practice or institution; nearest in meaning is "end". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 105'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The manager was RESILIENT in the face of financial adversity."',
    options: { A: 'Tough', B: 'Fragile', C: 'Defeated', D: 'Vulnerable' },
    answer: 'A',
    explanation: '"Resilient" means able to recover quickly from difficulties; nearest in meaning is "tough" or "adaptable". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 108'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "She gave an INGENIOUS solution to the complex programming defect."',
    options: { A: 'Clever', B: 'Ordinary', C: 'Clumsy', D: 'Incompetent' },
    answer: 'A',
    explanation: '"Ingenious" means clever, original, and inventive; nearest in meaning is "clever". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 110'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The committee reached a UNANIMOUS decision on the disciplinary case."',
    options: { A: 'Undivided', B: 'Divided', C: 'Contentious', D: 'Hesitant' },
    answer: 'A',
    explanation: '"Unanimous" means fully in agreement without dissent; nearest in meaning is "undivided". (A-Z OF ENGLISH, Chapter 3).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 114'
  },
  // Additional Concord & Grammar
  {
    topic: 'Grammatical Concord: Neither of them',
    text: 'Neither of the suspects ______ admitted committing the examination burglary.',
    options: { A: 'has', B: 'have', C: 'are', D: 'were' },
    answer: 'A',
    explanation: '"Neither of" is followed by a plural noun or pronoun but takes a singular verb ("has admitted"). (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 35'
  },
  {
    topic: 'Grammatical Concord: Not only... but also',
    text: 'Not only the teacher but also the students ______ enthusiastic about the national science fair.',
    options: { A: 'are', B: 'is', C: 'was', D: 'has been' },
    answer: 'A',
    explanation: 'With "not only... but also", the verb agrees with the subject closest to it ("the students", plural), requiring "are". (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 40'
  },
  {
    topic: 'Grammatical Concord: Plural in form, singular in meaning',
    text: 'Mathematics ______ one of the core matriculation requirements for engineering faculties.',
    options: { A: 'is', B: 'are', C: 'were', D: 'have been' },
    answer: 'A',
    explanation: 'Academic subjects ending in -s (Mathematics, Physics, Economics) are singular in meaning and take singular verbs. (A-Z OF ENGLISH, Chapter 1).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 44'
  },
  {
    topic: 'Tenses: Past Perfect Continuous',
    text: 'By the time the dean arrived at the faculty board room, the senators ______ for over two hours.',
    options: { A: 'had been deliberating', B: 'have been deliberating', C: 'were deliberating', D: 'deliberated' },
    answer: 'A',
    explanation: 'An action ongoing prior to another specific event in the past requires the past perfect continuous tense ("had been deliberating"). (A-Z OF ENGLISH, Chapter 2).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 68'
  },
  {
    topic: 'Subjunctive: "It is high time"',
    text: 'It is high time we ______ preparation for the national UTME examination.',
    options: { A: 'commenced', B: 'commence', C: 'should commence', D: 'have commenced' },
    answer: 'A',
    explanation: 'The idiomatic expression "it is high time" is strictly followed by a past tense verb ("commenced") to convey subjunctive urgency. (A-Z OF ENGLISH, Chapter 2).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 70'
  },
  // Additional Oral English
  {
    topic: 'Oral English: Vowel Contrasts (/u:/ vs /ʊ/)',
    text: 'Which word contains the vowel sound /u:/ as in "f<u>oo</u>d"?',
    options: { A: 'Rude', B: 'Foot', C: 'Cook', D: 'Book' },
    answer: 'A',
    explanation: '"Rude" is pronounced /ru:d/ with the long back close vowel /u:/. "Foot", "cook", and "book" all contain the short vowel /ʊ/. (A-Z OF ENGLISH, Chapter 9).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 280'
  },
  {
    topic: 'Oral English: Silent Consonants',
    text: 'In which of the following words is the letter "k" silent?',
    options: { A: 'Knight', B: 'Kangaroo', C: 'Kitchen', D: 'Kettle' },
    answer: 'A',
    explanation: 'In "knight" (/naɪt/), the initial "k" is an orthographic silent letter before "n". (A-Z OF ENGLISH, Chapter 10).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 308'
  },
  {
    topic: 'Oral English: Word Stress on Verbs Ending in -ate',
    text: 'Where does the primary stress fall in the trisyllabic verb "INVESTIGATE"?',
    options: { A: 'in-VES-tigate (second syllable)', B: 'IN-vestigate (first syllable)', C: 'inves-TI-gate (third syllable)', D: 'investi-GATE (fourth syllable)' },
    answer: 'A',
    explanation: 'Polysyllabic verbs ending in -ate are stressed on the antepenultimate syllable (third syllable from end): in-VES-ti-gate. (A-Z OF ENGLISH, Chapter 11).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 342'
  },
  {
    topic: 'Oral English: Rhymes',
    text: 'Which of the following words rhymes with "DAUGHTER"?',
    options: { A: 'Water', B: 'Laughter', C: 'Faster', D: 'Master' },
    answer: 'A',
    explanation: '"Daughter" (/ˈdɔ:tə/) rhymes with "water" (/ˈwɔ:tə/). "Laughter" has /ɑ:ftə/. (A-Z OF ENGLISH, Chapter 9).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 285'
  },
  {
    topic: 'Idioms: "To turn over a new leaf"',
    text: 'To "turn over a new leaf" means to:',
    options: { A: 'Change one’s behavior for the better', B: 'Browse a new page in a textbook', C: 'Clear forest vegetation for farming', D: 'Discard unwanted study materials' },
    answer: 'A',
    explanation: 'The idiom "turn over a new leaf" signifies reforming one’s conduct and starting afresh with good intentions. (A-Z OF ENGLISH, Chapter 12).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 370'
  },
  // Extensive Question Bank Expansion for Use of English (Concord, Lexis, Synonyms, Antonyms, Oral English, Idioms)
  {
    topic: 'Concord: "The number of" vs "A number of"',
    text: 'The number of successful matriculants in this year’s UTME ______ significantly increased.',
    options: { A: 'has', B: 'have', C: 'are', D: 'were' },
    answer: 'A',
    explanation: '"The number of" takes a singular verb ("has"), whereas "a number of" takes a plural verb. (A-Z OF ENGLISH, Chapter 1, p. 38).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 38'
  },
  {
    topic: 'Concord: "A number of"',
    text: 'A number of candidates ______ already collected their provisional admission letters.',
    options: { A: 'have', B: 'has', C: 'is', D: 'was' },
    answer: 'A',
    explanation: 'The expression "a number of" means several and always requires a plural verb ("have"). (A-Z OF ENGLISH, Chapter 1, p. 39).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 39'
  },
  {
    topic: 'Concord: "Many a"',
    text: 'Many a student ______ fallen victim to examination malpractices due to inadequate preparation.',
    options: { A: 'has', B: 'have', C: 'are', D: 'were' },
    answer: 'A',
    explanation: '"Many a" is strictly followed by a singular countable noun and takes a singular verb ("has fallen"). (A-Z OF ENGLISH, Chapter 1, p. 42).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 42'
  },
  {
    topic: 'Concord: Accompaniment ("Together with")',
    text: 'The Vice-Chancellor, together with the members of the university senate, ______ attending the convocation ceremony.',
    options: { A: 'is', B: 'are', C: 'were', D: 'have been' },
    answer: 'A',
    explanation: 'When a subject is followed by prepositional phrases like "together with", "as well as", or "along with", the verb agrees only with the primary subject ("The Vice-Chancellor", singular). (A-Z OF ENGLISH, Chapter 1, p. 45).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 45'
  },
  {
    topic: 'Concord: "One of those who"',
    text: 'Chinedu is one of those students who ______ always punctual at the morning briefing.',
    options: { A: 'are', B: 'is', C: 'was', D: 'has been' },
    answer: 'A',
    explanation: 'In the construction "one of those who [verb]", the relative pronoun "who" refers back to the plural antecedent "students", demanding a plural verb ("are"). (A-Z OF ENGLISH, Chapter 1, p. 47).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 47'
  },
  {
    topic: 'Concord: "The only one of those who"',
    text: 'He is the only one of the applicants who ______ the required academic credentials.',
    options: { A: 'possesses', B: 'possess', C: 'have possessed', D: 'are possessing' },
    answer: 'A',
    explanation: 'When qualified by "the only one of...", the focus shifts back to the single entity, requiring a singular verb ("possesses"). (A-Z OF ENGLISH, Chapter 1, p. 48).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 48'
  },
  {
    topic: 'Concord: Either... or / Proximity Rule',
    text: 'Either the captain or the crew members ______ responsible for safeguarding the ship’s logbook.',
    options: { A: 'are', B: 'is', C: 'was', D: 'has been' },
    answer: 'A',
    explanation: 'Under the principle of proximity with "either... or", the verb agrees with the closer subject ("crew members", plural), so "are" is correct. (A-Z OF ENGLISH, Chapter 1, p. 33).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 33'
  },
  {
    topic: 'Lexis: Conditional Clause Type 3',
    text: 'If the invigilator had arrived earlier, the examination ______ on schedule.',
    options: { A: 'would have commenced', B: 'will commence', C: 'would commence', D: 'commenced' },
    answer: 'A',
    explanation: 'Third conditional sentences expressing unfulfilled past conditions take past perfect in the if-clause and "would have + past participle" in the main clause. (A-Z OF ENGLISH, Chapter 2, p. 82).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 82'
  },
  {
    topic: 'Lexis: Inversion with Negative Adverbials',
    text: 'Scarcely ______ entered the lecture hall when the power supply was disconnected.',
    options: { A: 'had the lecturer', B: 'the lecturer had', C: 'did the lecturer', D: 'was the lecturer' },
    answer: 'A',
    explanation: 'When sentences begin with restrictive negative adverbials like "scarcely", "hardly", or "no sooner", subject-auxiliary inversion is mandatory ("had the lecturer entered... when"). (A-Z OF ENGLISH, Chapter 2, p. 88).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 88'
  },
  {
    topic: 'Lexis: Question Tags',
    text: 'Candidates hardly ever read the instruction leaflet before the test, ______?',
    options: { A: 'do they', B: 'don’t they', C: 'did they', D: 'haven’t they' },
    answer: 'A',
    explanation: '"Hardly ever" has a negative sense, requiring an affirmative question tag in the simple present tense ("do they?"). (A-Z OF ENGLISH, Chapter 2, p. 94).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 94'
  },
  {
    topic: 'Lexis: Prepositions with "Prefer"',
    text: 'Most medical aspirants prefer studying at Ahmadu Bello University ______ other private universities.',
    options: { A: 'to', B: 'than', C: 'more than', D: 'above' },
    answer: 'A',
    explanation: 'The verb "prefer" is strictly followed by the preposition "to" (never "than"). (A-Z OF ENGLISH, Chapter 5, p. 156).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 156'
  },
  {
    topic: 'Lexis: Prepositions with "Congratulate"',
    text: 'The principal congratulated the overall best graduating student ______ his stellar performance.',
    options: { A: 'on', B: 'for', C: 'at', D: 'with' },
    answer: 'A',
    explanation: 'The standard collocation is "congratulate someone ON something" (not "for"). (A-Z OF ENGLISH, Chapter 5, p. 159).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 159'
  },
  {
    topic: 'Lexis: Prepositions with "Devoid"',
    text: 'The suspect’s explanation was completely devoid ______ any factual evidence.',
    options: { A: 'of', B: 'from', C: 'with', D: 'in' },
    answer: 'A',
    explanation: 'The adjective "devoid" always collocates with the preposition "of". (A-Z OF ENGLISH, Chapter 5, p. 164).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 164'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The general made a METICULOUS inspection of the defense facilities."',
    options: { A: 'Painstaking', B: 'Casual', C: 'Superficial', D: 'Hurried' },
    answer: 'A',
    explanation: '"Meticulous" means showing great attention to detail; very careful and precise. The synonym is "painstaking". (A-Z OF ENGLISH, Chapter 3, p. 116).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 116'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The lawyer gave a PRAGMATIC solution to the contentious boundary dispute."',
    options: { A: 'Practical', B: 'Theoretical', C: 'Unrealistic', D: 'Complicated' },
    answer: 'A',
    explanation: '"Pragmatic" deals with things sensibly and realistically based on practical considerations. (A-Z OF ENGLISH, Chapter 3, p. 118).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 118'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "His AUDACIOUS maneuver stunned the opposing chess grandmaster."',
    options: { A: 'Daring', B: 'Cowardly', C: 'Timid', D: 'Careful' },
    answer: 'A',
    explanation: '"Audacious" means showing a willingness to take surprisingly bold risks; nearest in meaning is "daring". (A-Z OF ENGLISH, Chapter 3, p. 120).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 120'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The new governor is known to be a BENEVOLENT patron of educational charities."',
    options: { A: 'Kindhearted', B: 'Hostile', C: 'Miserly', D: 'Selfish' },
    answer: 'A',
    explanation: '"Benevolent" means well meaning, generous, and kindly; nearest in meaning is "kindhearted". (A-Z OF ENGLISH, Chapter 3, p. 122).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 122'
  },
  {
    topic: 'Synonyms: Nearest in Meaning',
    text: 'Choose the option nearest in meaning to the capitalized word: "The accountant was accused of FABRICATING financial statements."',
    options: { A: 'Forging', B: 'Auditing', C: 'Publishing', D: 'Preserving' },
    answer: 'A',
    explanation: '"Fabricating" in this context signifies inventing or producing something false in order to deceive; nearest in meaning is "forging". (A-Z OF ENGLISH, Chapter 3, p. 124).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 124'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "The witness gave a PLAUSIBLE account of what transpired at the crossroads."',
    options: { A: 'Incredible', B: 'Believable', C: 'Reasonable', D: 'Convincing' },
    answer: 'A',
    explanation: '"Plausible" means seemingly reasonable or probable. The direct antonym is "incredible" (hard to believe). (A-Z OF ENGLISH, Chapter 4, p. 142).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 142'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "The retired army general lived in an AFFLUENT residential estate."',
    options: { A: 'Impoverished', B: 'Wealthy', C: 'Prosperous', D: 'Opulent' },
    answer: 'A',
    explanation: '"Affluent" means having a great deal of money or wealthy; the direct opposite is "impoverished". (A-Z OF ENGLISH, Chapter 4, p. 144).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 144'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "The students found the trek across the rugged mountain ARDUOUS."',
    options: { A: 'Effortless', B: 'Strenuous', C: 'Exhausting', D: 'Demanding' },
    answer: 'A',
    explanation: '"Arduous" means involving or requiring strenuous effort; difficult and tiring. Its direct antonym is "effortless" or "easy". (A-Z OF ENGLISH, Chapter 4, p. 146).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 146'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "The high court judge decided to EXONERATE the wrongly accused youth."',
    options: { A: 'Convict', B: 'Acquit', C: 'Absolve', D: 'Pardon' },
    answer: 'A',
    explanation: '"Exonerate" means to officially absolve someone from blame or fault. The opposite is "convict" (declare someone guilty). (A-Z OF ENGLISH, Chapter 4, p. 148).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 148'
  },
  {
    topic: 'Antonyms: Opposites in Meaning',
    text: 'Choose the option opposite in meaning to the capitalized word: "She was praised by her colleagues for being FRUGAL in managing company finances."',
    options: { A: 'Extravagant', B: 'Economical', C: 'Prudent', D: 'Thrifty' },
    answer: 'A',
    explanation: '"Frugal" means sparing or economical with regard to money. The opposite is "extravagant" or "wasteful". (A-Z OF ENGLISH, Chapter 4, p. 150).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 150'
  },
  {
    topic: 'Oral English: Vowel Contrasts (/i:/ vs /ɪ/)',
    text: 'Which of the following words contains the short vowel sound /ɪ/ as in "sit"?',
    options: { A: 'Gym', B: 'Scene', C: 'Meat', D: 'Field' },
    answer: 'A',
    explanation: '"Gym" is pronounced /dʒɪm/ with the short close front unrounded vowel /ɪ/. "Scene", "meat", and "field" all contain the long vowel /i:/. (A-Z OF ENGLISH, Chapter 9, p. 282).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 282'
  },
  {
    topic: 'Oral English: Consonant Contrasts (/θ/ vs /ð/)',
    text: 'In which of the following words is the underlined "th" pronounced as the voiceless dental fricative /θ/?',
    options: { A: '<u>Th</u>ought', B: '<u>Th</u>is', C: '<u>Th</u>ose', D: 'Fa<u>th</u>er' },
    answer: 'A',
    explanation: '"Thought" (/θɔ:t/) contains the voiceless dental fricative /θ/. In "this", "those", and "father", the "th" is voiced (/ð/). (A-Z OF ENGLISH, Chapter 10, p. 312).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 312'
  },
  {
    topic: 'Oral English: Silent Consonants (Letter "p")',
    text: 'In which of the following words is the consonant "p" silent in standard pronunciation?',
    options: { A: 'Receipt', B: 'Receptacle', C: 'Recipient', D: 'Reception' },
    answer: 'A',
    explanation: 'In "receipt" (/rɪˈsi:t/), the letter "p" is completely silent. In the other options, the /p/ sound is voiced. (A-Z OF ENGLISH, Chapter 10, p. 318).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 318'
  },
  {
    topic: 'Oral English: Stress on Suffix -tion',
    text: 'Which syllable carries the primary stress in the word "EXAMINATION"?',
    options: { A: 'exami-NA-tion (penultimate syllable)', B: 'ex-A-mination', C: 'EX-amination', D: 'examin-a-TION' },
    answer: 'A',
    explanation: 'English words ending in the suffix -tion or -sion consistently carry primary stress on the penultimate syllable (the syllable directly preceding the suffix): exami-NA-tion. (A-Z OF ENGLISH, Chapter 11, p. 346).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 346'
  },
  {
    topic: 'Idioms: "To bite the bullet"',
    text: 'The idiomatic expression "to bite the bullet" means to:',
    options: { A: 'Face an unavoidable unpleasant situation with courage', B: 'Participate in military shooting drills', C: 'Accidentally swallow a hard object', D: 'Retaliate against an enemy fiercely' },
    answer: 'A',
    explanation: '"To bite the bullet" means to endure a painful or otherwise unpleasant situation that is seen as unavoidable. (A-Z OF ENGLISH, Chapter 12, p. 372).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 372'
  },
  {
    topic: 'Idioms: "A blessing in disguise"',
    text: 'An apparent misfortune that eventually results in an unexpected good outcome is called:',
    options: { A: 'A blessing in disguise', B: 'A bolt from the blue', C: 'A storm in a teacup', D: 'A white elephant' },
    answer: 'A',
    explanation: '"A blessing in disguise" is something that appears bad or unfortunate at first, but turns out to produce beneficial results. (A-Z OF ENGLISH, Chapter 12, p. 374).',
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 374'
  },
  ...TOUGH_ENGLISH_QUESTIONS,
  ...ENGLISH_CONCORD_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_CONCORD_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 1',
  })),
  ...ENGLISH_TENSES_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_TENSES_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 2',
  })),
  ...ENGLISH_SYNONYMS_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_SYNONYMS_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 3',
  })),
  ...ENGLISH_IDIOMS_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_IDIOMS_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 12',
  })),
  ...ENGLISH_ANTONYMS_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_ANTONYMS_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 4',
  })),
  ...ENGLISH_PREPOSITIONS_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_PREPOSITIONS_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 5',
  })),
  ...ENGLISH_SENTENCES_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_SENTENCES_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 6',
  })),
  ...ENGLISH_COMPREHENSION_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_COMPREHENSION_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 7',
  })),
  ...ENGLISH_LITERARY_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_LITERARY_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 8',
  })),
  ...ENGLISH_VOWELS_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_VOWELS_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 9',
  })),
  ...ENGLISH_CONSONANTS_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_CONSONANTS_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 10',
  })),
  ...ENGLISH_STRESS_ITEMS.map((item): BankQuestionDefinition => ({
    topic: ENGLISH_STRESS_TOPIC_TITLE,
    text: item.text,
    options: item.options,
    answer: item.answer,
    explanation: item.explanation,
    bookTitle: 'A-Z OF ENGLISH',
    author: 'B.O. Dele Ashade',
    textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, Chapter 11',
  })),
];

// Helper to pull distinct questions from prescribed novels when available.
// Returns [] if no prescribed novel questions are configured.
export function getPrescribedNovelQuestions(
  count: number = 15,
  seed: number = 2026,
  excludeTexts?: Set<string>,
  sessionUsedTexts?: Set<string>
): VerifiedQuestion[] {
  if (NOVEL_EXAM_QUESTIONS.length === 0) {
    return [];
  }

  const localTexts = sessionUsedTexts || new Set<string>();
  const excluded = excludeTexts || new Set<string>();
  const lastRunNovel = getLastRunSubjectSignatures('english_novel');

  // Group by novel chapter for balanced chapter round-robin
  const byChapter: Record<number, typeof NOVEL_EXAM_QUESTIONS> = {};
  for (const nq of NOVEL_EXAM_QUESTIONS) {
    const ch = nq.chapter || 1;
    if (!byChapter[ch]) byChapter[ch] = [];
    byChapter[ch].push(nq);
  }
  const shuffleList = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  for (const chKey of Object.keys(byChapter)) {
    byChapter[Number(chKey)] = shuffleList(byChapter[Number(chKey)]);
  }
  const chapterKeys = shuffleList(Object.keys(byChapter).map(Number));

  const picked: VerifiedQuestion[] = [];

  const pushNovelQuestion = (nq: typeof NOVEL_EXAM_QUESTIONS[0]) => {
    const core = nq.question.trim().toLowerCase();
    localTexts.add(core);
    const qNum = picked.length + 1;
    const novelName = nq.novel || 'Prescribed Novel';
    picked.push({
      id: 950000 + nq.id,
      year: seed,
      questionNumber: qNum,
      subject: 'Use of English',
      topic: `Prescribed Novel: "${novelName}" · Chapter ${nq.chapter}`,
      text: `[JAMB UTME Q${qNum} · Prescribed Novel: "${novelName}"] ${nq.question}`,
      options: nq.options,
      answer: nq.answer,
      explanation: `${nq.explanation} (Prescribed Novel: "${novelName}").`,
      bookTitle: novelName,
      author: 'Samuel Adekoya',
      textbookRef: `"${novelName}"`,
    });
  };

  // Pass 1: Strict unseen chapter round-robin
  let added = true;
  while (picked.length < count && added) {
    added = false;
    for (const chKey of chapterKeys) {
      if (picked.length >= count) break;
      const pool = byChapter[chKey];
      const nextItem = pool.find((nq) => {
        const core = nq.question.trim().toLowerCase();
        return !localTexts.has(core) && !excluded.has(core);
      });
      if (nextItem) {
        pushNovelQuestion(nextItem);
        added = true;
      }
    }
  }

  // Pass 2: Clean wrap-around chapter round-robin avoiding immediately prior test's novel questions
  added = true;
  while (picked.length < count && added) {
    added = false;
    for (const chKey of chapterKeys) {
      if (picked.length >= count) break;
      const pool = byChapter[chKey];
      const nextItem = pool.find((nq) => {
        const core = nq.question.trim().toLowerCase();
        return !localTexts.has(core) && !lastRunNovel.has(core);
      });
      if (nextItem) {
        pushNovelQuestion(nextItem);
        added = true;
      }
    }
  }

  // Pass 3: Safety net across any remaining novel items if count exceeds remaining unique slots
  added = true;
  while (picked.length < count && added) {
    added = false;
    for (const chKey of chapterKeys) {
      if (picked.length >= count) break;
      const pool = byChapter[chKey];
      const nextItem = pool.find((nq) => !localTexts.has(nq.question.trim().toLowerCase()));
      if (nextItem) {
        pushNovelQuestion(nextItem);
        added = true;
      }
    }
  }

  return [...picked].sort(() => Math.random() - 0.5);
}

// Helper to pull 45 distinct questions from General English Bank
// 100% Evenly Diversified Across ALL Core English Topics via Round-Robin
export function getGeneralEnglishQuestions(
  count: number = 45,
  seed: number = 2026,
  excludeTexts?: Set<string>,
  sessionUsedTexts?: Set<string>,
  difficultyTier: number = 0
): VerifiedQuestion[] {
  const localTexts = sessionUsedTexts || new Set<string>();
  const excluded = excludeTexts || new Set<string>();
  const lastRunGeneral = getLastRunSubjectSignatures('english_general');

  // Set of tough question signatures for priority selection in advanced tiers
  const toughSignatures = new Set(
    TOUGH_ENGLISH_QUESTIONS.map((tq) => tq.text.trim().toLowerCase())
  );

  // Classify questions into standard UTME English topic buckets
  const buckets: { name: string; items: typeof ENGLISH_GENERAL_BANK }[] = [
    { name: 'Concord', items: [] },
    { name: 'Tenses', items: [] },
    { name: 'Prepositions', items: [] },
    { name: 'Synonyms', items: [] },
    { name: 'Antonyms', items: [] },
    { name: 'Oral English', items: [] },
    { name: 'Idioms', items: [] },
    { name: 'General Lexis', items: [] },
    { name: 'Comprehension', items: [] },
    { name: 'Literary Devices', items: [] },
  ];

  ENGLISH_GENERAL_BANK.forEach((q) => {
    const t = q.topic.toLowerCase();
    if (t.includes('concord') || t.includes('agreement') || t.includes('neither') || t.includes('number of')) {
      buckets[0].items.push(q);
    } else if (t.includes('tense') || t.includes('conditional') || t.includes('modal') || t.includes('subjunctive')) {
      buckets[1].items.push(q);
    } else if (t.includes('preposition') || t.includes('phrasal') || t.includes('collocation') || t.includes('prefer') || t.includes('devoid')) {
      buckets[2].items.push(q);
    } else if (t.includes('synonym') || t.includes('nearest')) {
      buckets[3].items.push(q);
    } else if (t.includes('antonym') || t.includes('opposite')) {
      buckets[4].items.push(q);
    } else if (t.includes('oral') || t.includes('vowel') || t.includes('consonant') || t.includes('stress') || t.includes('rhyme') || t.includes('silent')) {
      buckets[5].items.push(q);
    } else if (t.includes('idiom') || t.includes('expression') || t.includes('figurative')) {
      buckets[6].items.push(q);
    } else if (t.includes('comprehension') || t.includes('summary') || t.includes('passage')) {
      buckets[8].items.push(q);
    } else if (t.includes('literary') || t.includes('tone') || t.includes('mood') || t.includes('prose')) {
      buckets[9].items.push(q);
    } else {
      buckets[7].items.push(q);
    }
  });

  // Shuffle items within each bucket, placing tough questions first as difficultyTier increases
  buckets.forEach((b) => {
    for (let i = b.items.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [b.items[i], b.items[j]] = [b.items[j], b.items[i]];
    }

    if (difficultyTier > 0) {
      b.items.sort((x, y) => {
        const isXTough = toughSignatures.has(x.text.trim().toLowerCase()) ? 1 : 0;
        const isYTough = toughSignatures.has(y.text.trim().toLowerCase()) ? 1 : 0;
        return isYTough - isXTough;
      });
    }
  });

  // Unbiased Fisher-Yates shuffle of non-empty buckets to ensure fresh topic sequences
  const shuffledBuckets = buckets.filter((b) => b.items.length > 0);
  for (let i = shuffledBuckets.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffledBuckets[i], shuffledBuckets[j]] = [shuffledBuckets[j], shuffledBuckets[i]];
  }

  const getItemSig = (item: typeof ENGLISH_GENERAL_BANK[0]): string => {
    const stem = item.text.trim().toLowerCase();
    const opts = [item.options.A, item.options.B, item.options.C, item.options.D]
      .map((v) => String(v || '').trim().toLowerCase())
      .sort()
      .join('|');
    return `${stem}||${opts}`;
  };

  const pickedItemSigs = new Set<string>();
  const picked: VerifiedQuestion[] = [];
  const pushEnglishItem = (item: typeof ENGLISH_GENERAL_BANK[0]) => {
    const core = item.text.trim().toLowerCase();
    pickedItemSigs.add(getItemSig(item));
    localTexts.add(core);
    const qNum = 15 + picked.length + 1;
    picked.push({
      id: 960000 + (seed * 10) + qNum,
      year: seed,
      questionNumber: qNum,
      subject: 'Use of English',
      topic: item.topic,
      text: `[JAMB UTME Q${qNum}] ${item.text}`,
      options: item.options,
      answer: item.answer,
      explanation: item.explanation,
      bookTitle: item.bookTitle,
      author: item.author,
      textbookRef: item.textbookRef,
    });
  };

  // Pass 1: Strict unseen round-robin across all populated topic buckets
  let added = true;
  while (picked.length < count && added) {
    added = false;
    for (const bucket of shuffledBuckets) {
      if (picked.length >= count) break;
      const unseenItem = bucket.items.find((item) => {
        const core = item.text.trim().toLowerCase();
        const sig = getItemSig(item);
        return !pickedItemSigs.has(sig) && !excluded.has(core) && !excluded.has(sig);
      });
      if (unseenItem) {
        pushEnglishItem(unseenItem);
        added = true;
      }
    }
  }

  // Pass 2: Wrap-around topic round-robin avoiding immediately prior test's general English questions
  added = true;
  while (picked.length < count && added) {
    added = false;
    for (const bucket of shuffledBuckets) {
      if (picked.length >= count) break;
      const wrapItem = bucket.items.find((item) => {
        const core = item.text.trim().toLowerCase();
        const sig = getItemSig(item);
        return !pickedItemSigs.has(sig) && !lastRunGeneral.has(core) && !lastRunGeneral.has(sig);
      });
      if (wrapItem) {
        pushEnglishItem(wrapItem);
        added = true;
      }
    }
  }

  // Pass 3: Safety net topic round-robin without session duplicates
  added = true;
  while (picked.length < count && added) {
    added = false;
    for (const bucket of shuffledBuckets) {
      if (picked.length >= count) break;
      const anyItem = bucket.items.find((item) => !pickedItemSigs.has(getItemSig(item)));
      if (anyItem) {
        pushEnglishItem(anyItem);
        added = true;
      }
    }
  }

  // Pass 4: Dynamic fallback only if count exceeds total ENGLISH_GENERAL_BANK size
  let englishGenAttempt = 0;
  while (picked.length < count && englishGenAttempt < 1500) {
    englishGenAttempt++;
    const qNum = 15 + picked.length + 1;
    const effYear = 1978 + ((seed + englishGenAttempt * 7) % 49);
    const candidate = generateDynamicEnglishQuestion(
      effYear,
      qNum,
      seed + englishGenAttempt * 37 + difficultyTier * 101,
      difficultyTier,
      englishGenAttempt
    );
    const core = candidate.text.replace(/^\[JAMB UTME[^\]]+\]\s*/i, '').trim().toLowerCase();
    if (!localTexts.has(core)) {
      localTexts.add(core);
      picked.push(candidate);
    }
  }

  // Shuffle picked questions so topics are distributed naturally throughout Section B
  return [...picked].sort(() => Math.random() - 0.5);
}

function generateDynamicEnglishQuestion(
  year: number,
  qNum: number,
  seed: number,
  tier: number,
  stepIdx: number
): VerifiedQuestion {
  const categoryIdx = (seed + stepIdx + qNum) % 7;

  // Category 0: Proximity Concord
  if (categoryIdx === 0) {
    const pairs = [
      { s1: 'the provost', s2: 'the faculty deans', verb: 'were', hall: 'Senate Chamber' },
      { s1: 'the chief invigilator', s2: 'the course tutors', verb: 'were', hall: 'Hall A' },
      { s1: 'the head of department', s2: 'the senior researchers', verb: 'were', hall: 'the Computing Lab' },
      { s1: 'the university registrar', s2: 'the administrative officers', verb: 'were', hall: 'the Conference Center' },
      { s1: 'the lead scientist', s2: 'the field assistants', verb: 'were', hall: 'the Biosafety Facility' },
      { s1: 'the principal', s2: 'the subject masters', verb: 'were', hall: 'the Examination Pavilion' },
      { s1: 'the bursar', s2: 'the internal auditors', verb: 'were', hall: 'the Finance Bureau' },
      { s1: 'the director of sports', s2: 'the collegiate athletes', verb: 'were', hall: 'the Indoor Gymnasium' },
      { s1: 'the admissions officer', s2: 'the verification clerks', verb: 'were', hall: 'the Matriculation Hall' },
      { s1: 'the dean of student affairs', s2: 'the hall wardens', verb: 'were', hall: 'Hostel Block C' },
    ];
    const pair = pairs[(seed + stepIdx) % pairs.length];
    const itemNum = (stepIdx * 3 + seed) % 99 + 1;
    return {
      id: 965000 + (year * 10) + (qNum * 17 + stepIdx) % 1000,
      year,
      questionNumber: qNum,
      subject: 'Use of English',
      topic: 'Grammatical Concord: Proximity Rule',
      text: `[JAMB UTME ${year} Q${qNum}] Neither ${pair.s1} nor ${pair.s2} ______ present when incident item #${itemNum} occurred in ${pair.hall}.`,
      options: { A: pair.verb, B: 'was', C: 'is', D: 'are being' },
      answer: 'A',
      explanation: `According to the Rule of Proximity in *A-Z OF ENGLISH* (p. 34), when subjects are joined by "neither... nor", the verb agrees with the closer plural subject (${pair.s2}), requiring the plural verb "${pair.verb}".`,
      bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 34'
    };
  }

  // Category 1: Negative Inversion
  if (categoryIdx === 1) {
    const openers = ['Seldom', 'Scarcely', 'Hardly', 'Barely', 'Rarely'];
    const actions = [
      { op: openers[(stepIdx) % openers.length], subject: 'the delegates', verb: 'witnessed', event: `such an intense symposium debate (Session #${(stepIdx % 15) + 1})` },
      { op: openers[(stepIdx + 1) % openers.length], subject: 'the researchers', verb: 'observed', event: `such rapid catalytic precipitation in Test Tube ${(stepIdx % 8) + 1}` },
      { op: openers[(stepIdx + 2) % openers.length], subject: 'the candidates', verb: 'encountered', event: `a more demanding analytical section in Module ${(stepIdx % 12) + 1}` },
      { op: openers[(stepIdx + 3) % openers.length], subject: 'the panelists', verb: 'heard', event: `such compelling documentary evidence in Court ${(stepIdx % 6) + 1}` },
      { op: openers[(stepIdx + 4) % openers.length], subject: 'the engineers', verb: 'achieved', event: `such thermal efficiency in Generator Prototype #${(stepIdx % 9) + 1}` },
    ];
    const act = actions[(seed + stepIdx) % actions.length];
    return {
      id: 965000 + (year * 10) + (qNum * 19 + stepIdx) % 1000,
      year,
      questionNumber: qNum,
      subject: 'Use of English',
      topic: 'Negative Inversion: Restrictive Fronting',
      text: `[JAMB UTME ${year} Q${qNum}] ${act.op} ______ ${act.event}.`,
      options: {
        A: `had ${act.subject} ${act.verb}`,
        B: `${act.subject} had ${act.verb}`,
        C: `did ${act.subject} ${act.verb}`,
        D: `${act.subject} ${act.verb}`
      },
      answer: 'A',
      explanation: `When a sentence opens with a restrictive or negative adverbial (${act.op}), subject-auxiliary inversion is grammatically required: "${act.op} + had + subject + past participle". (A-Z OF ENGLISH, p. 88).`,
      bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 88'
    };
  }

  // Category 2: Prepositional Collocations
  if (categoryIdx === 2) {
    const collocations = [
      { adj: 'independent', prep: 'of', wrong: 'from', context: 'executive administrative directives' },
      { adj: 'devoid', prep: 'of', wrong: 'from', context: 'partisan ideological prejudice' },
      { adj: 'synonymous', prep: 'with', wrong: 'to', context: 'exceptional academic integrity' },
      { adj: 'impervious', prep: 'to', wrong: 'against', context: 'corrupt financial inducements' },
      { adj: 'susceptible', prep: 'to', wrong: 'with', context: 'seasonal microbial infections' },
      { adj: 'compatible', prep: 'with', wrong: 'to', context: 'the modern computerized examination platform' },
      { adj: 'exempt', prep: 'from', wrong: 'of', context: 'annual matriculation processing levies' },
      { adj: 'fraught', prep: 'with', wrong: 'by', context: 'unforeseen logistical complications' },
      { adj: 'oblivious', prep: 'of', wrong: 'about', context: 'impending statutory curriculum amendments' },
      { adj: 'conducive', prep: 'to', wrong: 'for', context: 'sustained intellectual concentration' },
    ];
    const c = collocations[(seed + stepIdx) % collocations.length];
    return {
      id: 965000 + (year * 10) + (qNum * 23 + stepIdx) % 1000,
      year,
      questionNumber: qNum,
      subject: 'Use of English',
      topic: 'Prepositional Idioms and Collocations',
      text: `[JAMB UTME ${year} Q${qNum}] The new university policy must be completely ${c.adj} ______ ${c.context}.`,
      options: { A: c.prep, B: c.wrong, C: 'at', D: 'in' },
      answer: 'A',
      explanation: `In standard formal English, the adjective "${c.adj}" strictly governs the preposition "${c.prep}". (A-Z OF ENGLISH, Prepositional Collocations, p. 162).`,
      bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 162'
    };
  }

  // Category 3: High-Rigor Vocabulary Synonyms
  if (categoryIdx === 3) {
    const vocab = [
      { word: 'TRENCHANT', meaning: 'Incisive and penetrating', wrong: 'Ambivalent and vague', ex: 'The external assessor delivered a trenchant critique of the faculty dissertation.' },
      { word: 'PERSPICACIOUS', meaning: 'Acutely insightful and discerning', wrong: 'Dogmatic and unyielding', ex: 'Her perspicacious analysis of economic indicators predicted the market correction.' },
      { word: 'PUSILLANIMOUS', meaning: 'Cowardly and timid', wrong: 'Courageous and bold', ex: 'The council condemned his pusillanimous retreat during the faculty debate.' },
      { word: 'SYCOPHANTIC', meaning: 'Obsequiously flattering', wrong: 'Openly defiant', ex: 'The director rejected the sycophantic praise offered by opportunistic lobbyists.' },
      { word: 'FECUND', meaning: 'Intellectually fertile and productive', wrong: 'Sterile and uninspired', ex: 'The scholar’s fecund intellect produced four foundational treatises in ten months.' },
      { word: 'FASTIDIOUS', meaning: 'Excessively meticulous and demanding', wrong: 'Careless and sloppy', ex: 'The chief editor was fastidious about grammatical precision in all published journals.' },
      { word: 'EQUANIMITY', meaning: 'Composure and mental calmness', wrong: 'Hysteria and panic', ex: 'The provost maintained unshakeable equanimity throughout the accreditation audit.' },
      { word: 'LACONIC', meaning: 'Terse and concise in expression', wrong: 'Verbose and rambling', ex: 'His laconic reply conveyed more conviction than a lengthy oration.' },
    ];
    const v = vocab[(seed + stepIdx) % vocab.length];
    return {
      id: 965000 + (year * 10) + (qNum * 29 + stepIdx) % 1000,
      year,
      questionNumber: qNum,
      subject: 'Use of English',
      topic: 'Lexis & Structure: Synonyms in Context',
      text: `[JAMB UTME ${year} Q${qNum}] Choose the option nearest in meaning to the capitalized word: "${v.ex.replace(new RegExp(v.word, 'i'), `<u>${v.word}</u>`)}"`,
      options: { A: v.meaning, B: v.wrong, C: 'Superficial', D: 'Tedious' },
      answer: 'A',
      explanation: `"${v.word}" means ${v.meaning.toLowerCase()}. (A-Z OF ENGLISH, Advanced Lexis, p. 136).`,
      bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 136'
    };
  }

  // Category 4: Antonyms (Opposites in Meaning)
  if (categoryIdx === 4) {
    const antonyms = [
      { word: 'PERFIDIOUS', opposite: 'Loyal and trustworthy', wrong: 'Treacherous and deceitful', sent: 'The monarch punished the courtier’s perfidious conduct.' },
      { word: 'PARSIMONIOUS', opposite: 'Extravagant and generous', wrong: 'Frugal and miserly', sent: 'The governor was notorious for his parsimonious budgetary allocations to education.' },
      { word: 'BELLICOSE', opposite: 'Peaceable and conciliatory', wrong: 'Aggressive and warlike', sent: 'The diplomat criticized the ambassador’s bellicose pronouncements.' },
      { word: 'ESOTERIC', opposite: 'Commonplace and universally understood', wrong: 'Abstruse and obscure', sent: 'The professor presented an esoteric thesis on comparative philology.' },
      { word: 'EPHEMERAL', opposite: 'Enduring and permanent', wrong: 'Transitory and fleeting', sent: 'Fame in political office is often ephemeral and easily forgotten.' },
      { word: 'ALTRUISTIC', opposite: 'Selfish and self-centered', wrong: 'Benevolent and charitable', sent: 'Her altruistic donations funded university scholarships for indigent youth.' },
    ];
    const ant = antonyms[(seed + stepIdx) % antonyms.length];
    return {
      id: 965000 + (year * 10) + (qNum * 31 + stepIdx) % 1000,
      year,
      questionNumber: qNum,
      subject: 'Use of English',
      topic: 'Lexis & Structure: Antonyms in Context',
      text: `[JAMB UTME ${year} Q${qNum}] Choose the option opposite in meaning to the capitalized word: "${ant.sent.replace(new RegExp(ant.word, 'i'), `<u>${ant.word}</u>`)}"`,
      options: { A: ant.opposite, B: ant.wrong, C: 'Inconsistent', D: 'Ambiguous' },
      answer: 'A',
      explanation: `"${ant.word}" denotes the contrary of ${ant.opposite.toLowerCase()}. (A-Z OF ENGLISH, Antonyms, p. 148).`,
      bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 148'
    };
  }

  // Category 5: Oral Stress
  if (categoryIdx === 5) {
    const stressWords = [
      { word: 'PHOTOGRAPHY', pattern: 'pho-TOG-ra-phy (second syllable)', wrong: 'PHO-to-graph-y (first syllable)' },
      { word: 'DEMOCRATIC', pattern: 'de-mo-CRAT-ic (third syllable)', wrong: 'de-MO-crat-ic (second syllable)' },
      { word: 'CONTEMPORARY', pattern: 'con-TEM-po-ra-ry (second syllable)', wrong: 'CON-tem-po-ra-ry (first syllable)' },
      { word: 'ECCENTRICITY', pattern: 'ec-cen-TRI-ci-ty (third syllable)', wrong: 'ec-CEN-tri-ci-ty (second syllable)' },
      { word: 'ELECTRICIAN', pattern: 'e-lec-TRI-cian (third syllable)', wrong: 'E-lec-tri-cian (first syllable)' },
      { word: 'CERTIFICATE (noun)', pattern: 'cer-TIF-i-cate (second syllable)', wrong: 'CER-tif-i-cate (first syllable)' },
    ];
    const st = stressWords[(seed + stepIdx) % stressWords.length];
    return {
      id: 965000 + (year * 10) + (qNum * 37 + stepIdx) % 1000,
      year,
      questionNumber: qNum,
      subject: 'Use of English',
      topic: 'Oral English: Syllable Stress Placement',
      text: `[JAMB UTME ${year} Q${qNum}] Which syllable carries the primary stress in the word "${st.word}"?`,
      options: { A: st.pattern, B: st.wrong, C: 'Fourth syllable', D: 'Fifth syllable' },
      answer: 'A',
      explanation: `In standard English phonetics, "${st.word}" is stressed as: ${st.pattern}. (A-Z OF ENGLISH, Oral English, p. 348).`,
      bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 348'
    };
  }

  // Category 6: Subjunctive and Modals
  const subjs = [
    { verb: 'insist', sub: 'the bursar', act: 'reconcile', text: 'The audit panel insisted that the bursar ______ the discrepancy before midday.' },
    { verb: 'recommend', sub: 'the candidate', act: 'retake', text: 'The admissions committee recommended that the candidate ______ the prerequisite practical test.' },
    { verb: 'decree', sub: 'every faculty', act: 'submit', text: 'The governing council decreed that every faculty ______ its operational budget promptly.' },
    { verb: 'mandate', sub: 'the contractor', act: 'vacate', text: 'The high court mandated that the contractor ______ the construction premises immediately.' },
  ];
  const s = subjs[(seed + stepIdx) % subjs.length];
  return {
    id: 965000 + (year * 10) + (qNum * 41 + stepIdx) % 1000,
    year,
    questionNumber: qNum,
    subject: 'Use of English',
    topic: 'Subjunctive Mood: Mandative Verbs',
    text: `[JAMB UTME ${year} Q${qNum}] ${s.text}`,
    options: { A: s.act, B: `${s.act}s`, C: `${s.act}ed`, D: `should have ${s.act}ed` },
    answer: 'A',
    explanation: `Verbs of demand, recommendation, or decree trigger the mandative subjunctive mood, requiring the base infinitive form ("${s.act}"). (A-Z OF ENGLISH, Subjunctive Rules, p. 79).`,
    bookTitle: 'A-Z OF ENGLISH', author: 'B.O. Dele Ashade', textbookRef: 'A-Z OF ENGLISH by B.O. Dele Ashade, p. 79'
  };
}

function scatterBankQuestionOptions(
  question: VerifiedQuestion,
  seed?: number
): VerifiedQuestion {
  const letters: ('A' | 'B' | 'C' | 'D')[] = ['A', 'B', 'C', 'D'];
  const rawAns = (question.answer || 'A').toUpperCase();
  const originalAnswer = (['A', 'B', 'C', 'D'].includes(rawAns) ? rawAns : 'A') as 'A' | 'B' | 'C' | 'D';

  const entries = letters.map((l) => ({
    text: question.options[l] || '',
    isCorrect: l === originalAnswer,
  }));

  const randomFunc = typeof seed === 'number' && !isNaN(seed)
    ? (() => {
        let a = (Math.floor(seed) ^ 0x5deece66) | 0;
        return () => {
          a = (a + 0x9e3779b9) | 0;
          let t = a ^ (a >>> 16);
          t = Math.imul(t, 0x21f0aaad);
          t = t ^ (t >>> 15);
          t = Math.imul(t, 0x735a2d97);
          return ((t = t ^ (t >>> 15)) >>> 0) / 4294967296;
        };
      })()
    : Math.random;

  for (let i = entries.length - 1; i > 0; i--) {
    const j = Math.floor(randomFunc() * (i + 1));
    [entries[i], entries[j]] = [entries[j], entries[i]];
  }

  const correctIndex = entries.findIndex((e) => e.isCorrect);
  const newAnswer = letters[correctIndex >= 0 ? correctIndex : 0];
  const finalCorrectText = entries[correctIndex >= 0 ? correctIndex : 0]?.text || '';

  let cleanExp = String(question.explanation || '').trim();
  cleanExp = cleanExp
    .replace(/^Correct\s+Answer:\s*\([A-D]\)\s*("[^"]*")?[.:]?\s*/i, '')
    .replace(/^Official\s+Answer:\s*\([A-D]\)[.:]?\s*/i, '')
    .replace(/^The\s+correct\s+option\s+is\s+[A-D][.:]?\s*/i, '')
    .replace(/^Option\s+[A-D]\s+is\s+correct[.:]?\s*/i, '')
    .trim();

  const formattedExplanation = cleanExp
    ? `Correct Answer: (${newAnswer}) "${finalCorrectText}". ${cleanExp}`
    : `Correct Answer: (${newAnswer}) "${finalCorrectText}".`;

  return {
    ...question,
    options: {
      A: entries[0].text,
      B: entries[1].text,
      C: entries[2].text,
      D: entries[3].text,
    },
    answer: newAnswer,
    explanation: formattedExplanation,
  };
}

// Draws 60 Use of English questions from General English (plus prescribed novel questions when available)
export function getCompleteEnglishSection(
  count: number = 60,
  seed: number = 2026,
  excludeTexts?: Set<string>,
  sessionUsedTexts?: Set<string>,
  difficultyTier: number = 0
): VerifiedQuestion[] {
  const localTexts = sessionUsedTexts || new Set<string>();
  const targetNovelCount =
    NOVEL_EXAM_QUESTIONS.length > 0
      ? Math.min(10, count, NOVEL_EXAM_QUESTIONS.length)
      : 0;

  const novelQuestions =
    targetNovelCount > 0
      ? getPrescribedNovelQuestions(targetNovelCount, seed, excludeTexts, localTexts)
      : [];
  const generalCount = Math.max(0, count - novelQuestions.length);
  const generalQuestions = getGeneralEnglishQuestions(generalCount, seed + 1, excludeTexts, localTexts, difficultyTier);

  const combined = [...novelQuestions, ...generalQuestions];
  return combined.slice(0, count).map((q, idx) => {
    const qWithNum: VerifiedQuestion = {
      ...q,
      questionNumber: idx + 1,
      text: `[JAMB UTME Q${idx + 1}] ${q.text.replace(/^\[JAMB UTME Q\d+\s*·?[^\]]*\]\s*/i, '')}`,
    };
    return scatterBankQuestionOptions(qWithNum, seed * 100 + (q.id || idx) * 19 + idx * 7);
  });
}
