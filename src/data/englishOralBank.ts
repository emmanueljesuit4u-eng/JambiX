/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Verified Use of English Question Bank — Oral English (100 Questions)
 * Split cleanly across official syllabus Topics 9, 10, and 11 (with all 6 user-supplied
 * corrected replacements applied for Q2, Q22, Q33, Q58, Q77, and Q84):
 * - Topic 9:  Oral English: Vowel Contrasts & Monophthongs/Diphthongs (Q1–34: 34 Qs)
 * - Topic 10: Oral English: Consonant Contrasts & Silent Letters (Q35–67: 33 Qs)
 * - Topic 11: Stress Placement: Noun-Verb Stress Shifts & Emphatic Stress (Q68–100: 33 Qs)
 *
 * Shared across:
 * 1. JAMB CBT Full Simulator (ENGLISH_GENERAL_BANK — Oral English bucket)
 * 2. Topic By Topic Drills Tab (TOPIC_DRILL_QUESTIONS_BANK — strictly isolated per topic)
 *
 * Intentionally NOT added to the UNIPORT Basic Tab.
 */

export interface EnglishOralItem {
  number: number;
  text: string;
  options: {
    A: string;
    B: string;
    C: string;
    D: string;
  };
  answer: 'A' | 'B' | 'C' | 'D';
  explanation: string;
}

export const ENGLISH_VOWELS_TOPIC_TITLE =
  'Oral English: Vowel Contrasts & Monophthongs/Diphthongs';

export const ENGLISH_CONSONANTS_TOPIC_TITLE =
  'Oral English: Consonant Contrasts & Silent Letters';

export const ENGLISH_STRESS_TOPIC_TITLE =
  'Stress Placement: Noun-Verb Stress Shifts & Emphatic Stress';

// =========================================================================
// TOPIC 9: VOWEL CONTRASTS, MONOPHTHONGS AND DIPHTHONGS (Questions 1–34)
// =========================================================================
export const ENGLISH_VOWELS_ITEMS: EnglishOralItem[] = [
  {
    number: 1,
    text: 'Which of the following words contains the same vowel sound as the word SEAT /siːt/?',
    options: { A: 'Sit', B: 'Beat', C: 'Set', D: 'Site' },
    answer: 'B',
    explanation: 'Both seat and beat contain the long vowel /iː/.',
  },
  {
    number: 2,
    text: 'Which word contains the vowel sound /ɪ/?',
    options: { A: 'Leave', B: 'Live', C: 'Led', D: 'Late' },
    answer: 'B',
    explanation: 'Live /lɪv/ contains the short vowel /ɪ/. Leave contains /iː/, led contains /e/, and late contains /eɪ/.',
  },
  {
    number: 3,
    text: 'Identify the word that contains a different vowel sound from the other three.',
    options: { A: 'Blood', B: 'Flood', C: 'Good', D: 'Mud' },
    answer: 'C',
    explanation: 'Good contains /ʊ/, while blood, flood and mud contain /ʌ/.',
  },
  {
    number: 4,
    text: 'Which of the following contains the diphthong /eɪ/?',
    options: { A: 'Said', B: 'Paid', C: 'Bed', D: 'Set' },
    answer: 'B',
    explanation: 'Paid contains /eɪ/, whereas said contains /e/ in standard British pronunciation.',
  },
  {
    number: 5,
    text: 'Which pair demonstrates a contrast between /æ/ and /ɑː/?',
    options: { A: 'Hat – Heart', B: 'Seat – Sit', C: 'Pool – Pull', D: 'Cot – Cut' },
    answer: 'A',
    explanation: 'Hat contains /æ/, while heart contains /ɑː/.',
  },
  {
    number: 6,
    text: 'Which word contains the diphthong /aɪ/?',
    options: { A: 'Boy', B: 'Buy', C: 'Bay', D: 'Bee' },
    answer: 'B',
    explanation: 'Buy is pronounced /baɪ/, containing the diphthong /aɪ/.',
  },
  {
    number: 7,
    text: 'Which word has a different vowel sound from the others?',
    options: { A: 'Pear', B: 'Pair', C: 'Bear', D: 'Beer' },
    answer: 'D',
    explanation: 'Pear, pair and bear contain /eə/ in traditional RP, while beer contains /ɪə/.',
  },
  {
    number: 8,
    text: 'Which of the following words contains the vowel /ɜː/?',
    options: { A: 'Bird', B: 'Beard', C: 'Bid', D: 'Bad' },
    answer: 'A',
    explanation: 'Bird contains the long central vowel /ɜː/.',
  },
  {
    number: 9,
    text: 'Select the word with the same vowel sound as CUP.',
    options: { A: 'Hope', B: 'Blood', C: 'Food', D: 'Boot' },
    answer: 'B',
    explanation: 'Both cup and blood contain /ʌ/ in standard British pronunciation.',
  },
  {
    number: 10,
    text: 'Which of the following contains the diphthong /ɔɪ/?',
    options: { A: 'Boy', B: 'Buy', C: 'Bow', D: 'Bay' },
    answer: 'A',
    explanation: 'Boy is pronounced /bɔɪ/, containing the diphthong /ɔɪ/.',
  },
  {
    number: 11,
    text: 'Identify the word whose vowel sound differs from the others.',
    options: { A: 'Food', B: 'Moon', C: 'Blood', D: 'Shoe' },
    answer: 'C',
    explanation: 'Blood contains /ʌ/, while the other words contain /uː/.',
  },
  {
    number: 12,
    text: 'Which pair consists of words that differ only in the vowel sound?',
    options: { A: 'Fan – Van', B: 'Pin – Pen', C: 'Ship – Sheep', D: 'Both B and C' },
    answer: 'D',
    explanation: 'Pin–pen contrasts /ɪ/ and /e/, while ship–sheep contrasts /ɪ/ and /iː/. The pair fan–van contrasts consonants.',
  },
  {
    number: 13,
    text: 'Which word contains the diphthong /əʊ/ in standard British English?',
    options: { A: 'Cow', B: 'Coat', C: 'Cut', D: 'Cart' },
    answer: 'B',
    explanation: 'Coat is pronounced /kəʊt/, whereas cow contains /aʊ/.',
  },
  {
    number: 14,
    text: 'Which word contains the vowel /ʊ/?',
    options: { A: 'Fool', B: 'Full', C: 'Feel', D: 'Fail' },
    answer: 'B',
    explanation: 'Full contains /ʊ/, while fool contains /uː/.',
  },
  {
    number: 15,
    text: 'Which of the following words has the same vowel sound as THERE in traditional RP?',
    options: { A: 'Here', B: 'Their', C: 'Hair', D: 'Hire' },
    answer: 'C',
    explanation: 'There and hair contain /eə/ in traditional RP.',
  },
  {
    number: 16,
    text: 'Which word contains a monophthong rather than a diphthong?',
    options: { A: 'Face', B: 'Price', C: 'Goat', D: 'Dress' },
    answer: 'D',
    explanation: 'Dress contains the pure vowel /e/, whereas the other words contain diphthongs.',
  },
  {
    number: 17,
    text: 'Which of these words contains the vowel /ɒ/?',
    options: { A: 'Port', B: 'Pot', C: 'Put', D: 'Part' },
    answer: 'B',
    explanation: 'In standard British English, pot contains /ɒ/.',
  },
  {
    number: 18,
    text: 'Which word contains the same vowel sound as NURSE?',
    options: { A: 'Horse', B: 'Curse', C: 'House', D: 'Course' },
    answer: 'B',
    explanation: 'Nurse and curse contain /ɜː/ in standard British English.',
  },
  {
    number: 19,
    text: 'Identify the word that contains /aʊ/.',
    options: { A: 'Though', B: 'Thought', C: 'Through', D: 'Now' },
    answer: 'D',
    explanation: 'Now is pronounced /naʊ/, containing the diphthong /aʊ/.',
  },
  {
    number: 20,
    text: 'Which of the following words contains /eə/ in traditional RP?',
    options: { A: 'Care', B: 'Cure', C: 'Core', D: 'Car' },
    answer: 'A',
    explanation: 'Care contains /eə/, while the other words have different vowel sounds.',
  },
  {
    number: 21,
    text: 'Which pair represents a contrast between /ʊ/ and /uː/?',
    options: { A: 'Full – Fool', B: 'Cat – Cut', C: 'Bed – Bad', D: 'Sit – Set' },
    answer: 'A',
    explanation: 'Full contains /ʊ/, while fool contains /uː/.',
  },
  {
    number: 22,
    text: 'Which word contains the same vowel sound as LEARN?',
    options: { A: 'Work', B: 'Lean', C: 'Lane', D: 'Lawn' },
    answer: 'A',
    explanation: 'In standard British English, learn and work contain the vowel /ɜː/.',
  },
  {
    number: 23,
    text: 'Which word has the vowel sound /e/?',
    options: { A: 'Late', B: 'Let', C: 'Light', D: 'Loot' },
    answer: 'B',
    explanation: 'Let contains /e/, a short front vowel.',
  },
  {
    number: 24,
    text: 'Select the word whose vowel sound is different.',
    options: { A: 'Great', B: 'Break', C: 'Steak', D: 'Threat' },
    answer: 'D',
    explanation: 'Great, break and steak contain /eɪ/, while threat contains /e/.',
  },
  {
    number: 25,
    text: 'Which word contains the diphthong /ɪə/ in traditional RP?',
    options: { A: 'Near', B: 'Hair', C: 'Fair', D: 'Care' },
    answer: 'A',
    explanation: 'Near contains /ɪə/, whereas the other words contain /eə/.',
  },
  {
    number: 26,
    text: 'Which of the following is a correct example of a minimal pair involving /æ/ and /e/?',
    options: { A: 'Bat – Bet', B: 'Bit – Beat', C: 'Pool – Pull', D: 'Coat – Goat' },
    answer: 'A',
    explanation: 'Bat contains /æ/ and bet contains /e/. The other pairs contrast either different vowels or consonants.',
  },
  {
    number: 27,
    text: 'Which word contains the same vowel sound as BIRD?',
    options: { A: 'Beard', B: 'Burn', C: 'Board', D: 'Bad' },
    answer: 'B',
    explanation: 'Both bird and burn contain /ɜː/.',
  },
  {
    number: 28,
    text: 'Which word contains a triphthong in traditional RP?',
    options: { A: 'Fire', B: 'Sit', C: 'Bed', D: 'Food' },
    answer: 'A',
    explanation: 'Fire may be pronounced /faɪə/, containing a triphthong /aɪə/ in traditional RP.',
  },
  {
    number: 29,
    text: 'Which word contains the vowel /ɑː/?',
    options: { A: 'Hat', B: 'Hard', C: 'Head', D: 'Hot' },
    answer: 'B',
    explanation: 'Hard contains /ɑː/ in standard British English.',
  },
  {
    number: 30,
    text: 'Which of the following words contains /ɔː/?',
    options: { A: 'Saw', B: 'Sit', C: 'Sat', D: 'Set' },
    answer: 'A',
    explanation: 'Saw contains the long vowel /ɔː/.',
  },
  {
    number: 31,
    text: 'Identify the word that does not contain the diphthong /əʊ/.',
    options: { A: 'Home', B: 'Road', C: 'Boat', D: 'Hot' },
    answer: 'D',
    explanation: 'Hot contains the monophthong /ɒ/, not /əʊ/.',
  },
  {
    number: 32,
    text: 'Which of the following pairs contains the same vowel sound in both words?',
    options: {
      A: 'Great – Meat',
      B: 'Blood – Flood',
      C: 'Put – Putty',
      D: 'Wind (air movement) – Wind (to turn)',
    },
    answer: 'B',
    explanation: 'Both words contain /ʌ/. The other options contain different vowel sounds.',
  },
  {
    number: 33,
    text: 'Which of the following words contains the vowel /ɒ/ in standard British English?',
    options: { A: 'Wane', B: 'Watch', C: 'Walk', D: 'Water' },
    answer: 'B',
    explanation: 'Watch contains /ɒ/. Wane contains /eɪ/, while walk and water contain /ɔː/ in standard British English.',
  },
  {
    number: 34,
    text: 'Which statement correctly describes a monophthong?',
    options: {
      A: 'It consists of two vowel sounds joined together.',
      B: 'It involves a glide from one vowel position to another.',
      C: 'It has a relatively stable tongue position throughout its production.',
      D: 'It must always be a long vowel.',
    },
    answer: 'C',
    explanation: 'A monophthong is a pure vowel whose quality remains relatively constant during articulation. It can be short or long.',
  },
];

// =========================================================================
// TOPIC 10: CONSONANT CONTRASTS AND SILENT LETTERS (Questions 35–67)
// =========================================================================
export const ENGLISH_CONSONANTS_ITEMS: EnglishOralItem[] = [
  {
    number: 35,
    text: 'Which pair differs in the voicing of the initial consonant?',
    options: { A: 'Fan – Van', B: 'Ship – Sheep', C: 'Cat – Cut', D: 'Bet – Bat' },
    answer: 'A',
    explanation: '/f/ is voiceless, while /v/ is voiced.',
  },
  {
    number: 36,
    text: 'Which word begins with the voiced dental fricative /ð/?',
    options: { A: 'Thin', B: 'Then', C: 'Thought', D: 'Thank' },
    answer: 'B',
    explanation: 'Then begins with /ð/, while the other words begin with the voiceless dental fricative /θ/.',
  },
  {
    number: 37,
    text: 'Which of the following words contains the consonant sound /ʃ/?',
    options: { A: 'Chair', B: 'Machine', C: 'School', D: 'Character' },
    answer: 'B',
    explanation: "The letters 'ch' in machine represent /ʃ/.",
  },
  {
    number: 38,
    text: 'Which word contains the sound /tʃ/?',
    options: { A: 'Chef', B: 'Character', C: 'Church', D: 'Machine' },
    answer: 'C',
    explanation: 'Church begins and ends with the affricate /tʃ/.',
  },
  {
    number: 39,
    text: 'Which of the following words has a silent initial consonant?',
    options: { A: 'Knife', B: 'Know', C: 'Knee', D: 'All of the above' },
    answer: 'D',
    explanation: 'The initial /k/ is silent in knife, know and knee.',
  },
  {
    number: 40,
    text: "Which word contains a silent 'b'?",
    options: { A: 'Rabbit', B: 'Debt', C: 'About', D: 'Robber' },
    answer: 'B',
    explanation: "The 'b' in debt is silent.",
  },
  {
    number: 41,
    text: "Identify the word in which the letter 'g' is silent.",
    options: { A: 'Giant', B: 'Gnome', C: 'General', D: 'Gentle' },
    answer: 'B',
    explanation: "The initial 'g' is silent in gnome.",
  },
  {
    number: 42,
    text: 'Which word contains the voiced palato-alveolar affricate /dʒ/?',
    options: { A: 'Judge', B: 'Ship', C: 'Vision', D: 'Thin' },
    answer: 'A',
    explanation: 'Judge begins and ends with /dʒ/.',
  },
  {
    number: 43,
    text: "Which of the following words contains a silent 'w'?",
    options: { A: 'Water', B: 'Window', C: 'Write', D: 'Wonder' },
    answer: 'C',
    explanation: "The 'w' is silent in write, which is pronounced /raɪt/.",
  },
  {
    number: 44,
    text: 'Which word contains the consonant sound /ŋ/?',
    options: { A: 'Finger', B: 'Sing', C: 'Singer', D: 'All of the above' },
    answer: 'D',
    explanation: 'All three words contain /ŋ/. However, finger and singer also have different consonant sequences after the nasal in standard pronunciation.',
  },
  {
    number: 45,
    text: 'Which pair contrasts a plosive with a fricative?',
    options: { A: 'Pat – Fat', B: 'Bat – Pat', C: 'Ship – Sheep', D: 'Pin – Bin' },
    answer: 'A',
    explanation: '/p/ is a voiceless bilabial plosive, while /f/ is a voiceless labiodental fricative.',
  },
  {
    number: 46,
    text: "Which word contains a silent 'l'?",
    options: { A: 'Little', B: 'Calm', C: 'Light', D: 'Love' },
    answer: 'B',
    explanation: "The 'l' in calm is silent in standard British pronunciation.",
  },
  {
    number: 47,
    text: 'Which of the following words contains the sound /ʒ/?',
    options: { A: 'Vision', B: 'Mission', C: 'Nation', D: 'Action' },
    answer: 'A',
    explanation: 'The medial consonant in vision is /ʒ/, a voiced postalveolar fricative.',
  },
  {
    number: 48,
    text: "Which word has a silent 't'?",
    options: { A: 'Table', B: 'Listen', C: 'Attack', D: 'Today' },
    answer: 'B',
    explanation: "The 't' in listen is silent.",
  },
  {
    number: 49,
    text: 'Which of the following contains the sound /θ/?',
    options: { A: 'This', B: 'Those', C: 'Thick', D: 'There' },
    answer: 'C',
    explanation: 'Thick begins with the voiceless dental fricative /θ/.',
  },
  {
    number: 50,
    text: "Which word contains a silent 'h'?",
    options: { A: 'House', B: 'Honest', C: 'Horse', D: 'Hope' },
    answer: 'B',
    explanation: "The initial 'h' in honest is silent.",
  },
  {
    number: 51,
    text: 'Which pair differs in the place of articulation of the initial consonant?',
    options: { A: 'Pin – Bin', B: 'Tin – Kin', C: 'Fan – Van', D: 'Ship – Chip' },
    answer: 'B',
    explanation: '/t/ is alveolar, whereas /k/ is velar.',
  },
  {
    number: 52,
    text: 'Which word contains the consonant cluster /str/ at its beginning?',
    options: { A: 'Street', B: 'Three', C: 'Sheet', D: 'Seat' },
    answer: 'A',
    explanation: 'Street begins with the three-consonant cluster /str/.',
  },
  {
    number: 53,
    text: "Which word contains a silent 'k'?",
    options: { A: 'King', B: 'Know', C: 'Keep', D: 'Kind' },
    answer: 'B',
    explanation: "The initial 'k' in know is silent.",
  },
  {
    number: 54,
    text: 'Which of the following words contains the voiced alveolar fricative /z/?',
    options: { A: 'Rice', B: 'Rise', C: 'Race', D: 'Wreath' },
    answer: 'B',
    explanation: 'Rise ends with /z/, whereas rice and race end with /s/.',
  },
  {
    number: 55,
    text: "Which word contains a silent 'p'?",
    options: { A: 'Psychology', B: 'Paper', C: 'People', D: 'Pepper' },
    answer: 'A',
    explanation: "The initial 'p' is silent in psychology.",
  },
  {
    number: 56,
    text: 'Which of these words has the same final consonant sound as LAUGH?',
    options: { A: 'Live', B: 'Love', C: 'Cough', D: 'Leave' },
    answer: 'C',
    explanation: 'Both laugh and cough end in /f/.',
  },
  {
    number: 57,
    text: 'Which word contains the consonant /j/ as in yes?',
    options: { A: 'Yellow', B: 'Jam', C: 'Zoo', D: 'Ship' },
    answer: 'A',
    explanation: 'The initial sound in yellow is the palatal approximant /j/.',
  },
  {
    number: 58,
    text: "Which word contains a silent 'c'?",
    options: { A: 'Muscle', B: 'Cinema', C: 'Circle', D: 'City' },
    answer: 'A',
    explanation: "The 'c' in muscle is silent. The word is pronounced /ˈmʌsəl/.",
  },
  {
    number: 59,
    text: 'Which word contains the consonant cluster /ks/?',
    options: { A: 'Box', B: 'Bag', C: 'Bat', D: 'Ban' },
    answer: 'A',
    explanation: "The final 'x' in box represents the consonant sequence /ks/.",
  },
  {
    number: 60,
    text: "Which of the following contains a silent 'n'?",
    options: { A: 'Name', B: 'Know', C: 'Autumn', D: 'Nine' },
    answer: 'C',
    explanation: "The 'n' in autumn is silent.",
  },
  {
    number: 61,
    text: 'Which pair demonstrates a contrast between a voiced and a voiceless alveolar plosive?',
    options: { A: 'Tie – Die', B: 'Fan – Van', C: 'Ship – Sheep', D: 'Thin – Then' },
    answer: 'A',
    explanation: '/t/ is voiceless, while /d/ is voiced. Both are alveolar plosives.',
  },
  {
    number: 62,
    text: 'Which word contains the consonant /ʃ/ at its end?',
    options: { A: 'Brush', B: 'Bridge', C: 'Buzz', D: 'Breath' },
    answer: 'A',
    explanation: 'Brush ends with the voiceless postalveolar fricative /ʃ/.',
  },
  {
    number: 63,
    text: "Which word has a silent 'e' that changes the pronunciation of the preceding vowel?",
    options: { A: 'Hope', B: 'Hop', C: 'Hot', D: 'Hut' },
    answer: 'A',
    explanation: "The final 'e' is silent but changes the vowel from /ɒ/ in hop to /əʊ/ in hope.",
  },
  {
    number: 64,
    text: "Which word contains a silent 'gh'?",
    options: { A: 'Ghost', B: 'Enough', C: 'Night', D: 'Both A and C' },
    answer: 'C',
    explanation: "In night, 'gh' is silent. In ghost, 'gh' represents /g/, while in enough, it represents /f/.",
  },
  {
    number: 65,
    text: 'Which word contains the consonant /ð/ in its middle?',
    options: { A: 'Mother', B: 'Method', C: 'Author', D: 'Athlete' },
    answer: 'A',
    explanation: 'Mother contains /ð/ in its medial position.',
  },
  {
    number: 66,
    text: "Which of the following words contains a silent 's'?",
    options: { A: 'Island', B: 'Inside', C: 'Sister', D: 'Season' },
    answer: 'A',
    explanation: "The 's' in island is silent.",
  },
  {
    number: 67,
    text: 'Which statement about English consonants is correct?',
    options: {
      A: 'All consonants are produced with complete closure of the vocal tract.',
      B: 'Fricatives are produced by forcing air through a narrow passage.',
      C: 'All consonants are voiced.',
      D: 'Nasals are produced without any obstruction in the oral cavity.',
    },
    answer: 'B',
    explanation: 'Fricatives involve turbulent airflow through a narrow constriction, as in /f/, /v/, /s/ and /z/.',
  },
];

// =========================================================================
// TOPIC 11: STRESS PLACEMENT — NOUN-VERB STRESS SHIFTS & EMPHATIC STRESS (Questions 68–100)
// =========================================================================
export const ENGLISH_STRESS_ITEMS: EnglishOralItem[] = [
  {
    number: 68,
    text: 'In which pair does the noun normally receive first-syllable stress while the verb receives second-syllable stress?',
    options: {
      A: 'PREsent – preSENT',
      B: 'aBOUT – aBOUT',
      C: 'TAble – TAble',
      D: 'DOCtor – DOCtor',
    },
    answer: 'A',
    explanation: 'The noun PREsent has first-syllable stress, while the verb preSENT has second-syllable stress.',
  },
  {
    number: 69,
    text: 'Which word is stressed on the second syllable when used as a noun?',
    options: { A: 'REcord', B: 'OBject', C: 'PREsent', D: 'reLAX' },
    answer: 'D',
    explanation: 'Relax is stressed on its second syllable regardless of its grammatical role. The other words are commonly stressed on the first syllable as nouns.',
  },
  {
    number: 70,
    text: 'Identify the correct stress pattern for the noun CONtract and the verb conTRACT.',
    options: {
      A: 'First syllable for both',
      B: 'Second syllable for both',
      C: 'First syllable for the noun and second for the verb',
      D: 'Second syllable for the noun and first for the verb',
    },
    answer: 'C',
    explanation: 'The noun is /ˈkɒntrækt/, while the verb is /kənˈtrækt/.',
  },
  {
    number: 71,
    text: 'Which of the following words has second-syllable stress?',
    options: { A: 'TAble', B: 'WINdow', C: 'aRRIVE', D: 'DOCtor' },
    answer: 'C',
    explanation: 'Arrive has stress on its second syllable.',
  },
  {
    number: 72,
    text: 'Select the correctly stressed noun-verb pair.',
    options: {
      A: 'INcrease (noun) – inCREASE (verb)',
      B: 'inCREASE (noun) – INcrease (verb)',
      C: 'INcrease (noun) – INcrease (verb)',
      D: 'inCREASE (noun) – inCREASE (verb)',
    },
    answer: 'A',
    explanation: 'The noun increase normally has first-syllable stress, while the verb has second-syllable stress.',
  },
  {
    number: 73,
    text: 'In the sentence, "I wanted the RED dress, not the BLUE one," which word receives emphatic stress if the speaker is correcting the colour?',
    options: { A: 'Wanted', B: 'Dress', C: 'Red', D: 'One' },
    answer: 'C',
    explanation: 'Emphatic stress highlights the specific information being corrected or contrasted.',
  },
  {
    number: 74,
    text: 'Which of the following words has first-syllable stress as a noun but second-syllable stress as a verb?',
    options: { A: 'Permit', B: 'Enter', C: 'Offer', D: 'Follow' },
    answer: 'A',
    explanation: 'The noun is PERmit, while the verb is perMIT.',
  },
  {
    number: 75,
    text: 'Which word has the stress pattern Ooo, where O represents a stressed syllable?',
    options: { A: 'Beautiful', B: 'About', C: 'Understand', D: 'Academic' },
    answer: 'A',
    explanation: 'Beautiful is pronounced /ˈbjuːtɪfəl/, with primary stress on the first syllable.',
  },
  {
    number: 76,
    text: 'Identify the correctly stressed word.',
    options: { A: 'PHOtograph', B: 'phoTOGraph', C: 'photoGRAPH', D: 'phoTOgraph' },
    answer: 'A',
    explanation: 'Photograph has primary stress on its first syllable.',
  },
  {
    number: 77,
    text: 'Which word has a different stress pattern from the others?',
    options: { A: 'Economy', B: 'Photography', C: 'Biology', D: 'Photographic' },
    answer: 'D',
    explanation: 'Photographic has primary stress on its third syllable, while the other three words have primary stress on their second syllables.',
  },
  {
    number: 78,
    text: 'Which word has primary stress on the third syllable?',
    options: { A: 'Education', B: 'Beautiful', C: 'Hospital', D: 'Dangerous' },
    answer: 'A',
    explanation: 'Education is pronounced /ˌedʒuˈkeɪʃən/, with primary stress on the third syllable.',
  },
  {
    number: 79,
    text: 'In the sentence, "JOHN borrowed my book," what does stressing John most likely communicate?',
    options: {
      A: 'John returned the book.',
      B: 'It was John, not somebody else, who borrowed the book.',
      C: 'John purchased the book.',
      D: 'John disliked the book.',
    },
    answer: 'B',
    explanation: 'Emphatic stress on the subject can establish contrast between the person mentioned and other possible people.',
  },
  {
    number: 80,
    text: 'Which word is stressed on its second syllable?',
    options: { A: 'PREsent (noun)', B: 'OBject (noun)', C: 'reLAX', D: 'CONduct (noun)' },
    answer: 'C',
    explanation: 'Relax carries primary stress on the second syllable.',
  },
  {
    number: 81,
    text: 'Which pair correctly illustrates the noun-verb stress shift?',
    options: {
      A: 'CONvict – conVICT',
      B: 'CONvict – CONvict',
      C: 'conVICT – conVICT',
      D: 'conVICT – CONvict',
    },
    answer: 'A',
    explanation: 'The noun CONvict has first-syllable stress, while the verb conVICT has second-syllable stress.',
  },
  {
    number: 82,
    text: 'What is the main function of primary stress in a word?',
    options: {
      A: 'To make every syllable equally prominent.',
      B: 'To identify the syllable with the greatest prominence.',
      C: 'To eliminate unstressed vowels.',
      D: 'To increase the number of syllables.',
    },
    answer: 'B',
    explanation: 'Primary stress marks the most prominent syllable in a word.',
  },
  {
    number: 83,
    text: 'Which word is correctly stressed on the first syllable?',
    options: { A: 'ReLAX', B: 'BeGIN', C: 'TAble', D: 'AROUND' },
    answer: 'C',
    explanation: 'Table has first-syllable stress.',
  },
  {
    number: 84,
    text: 'Which word means rubbish or waste when used as a noun and has first-syllable stress?',
    options: { A: 'Refuse', B: 'Record', C: 'Permit', D: 'Conduct' },
    answer: 'A',
    explanation: 'The noun REFuse (rubbish or waste) has first-syllable stress. The verb reFUSE has second-syllable stress and means to decline or reject something.',
  },
  {
    number: 85,
    text: 'Which sentence uses emphatic stress to correct the identity of the person who performed an action?',
    options: {
      A: 'I DID the assignment.',
      B: 'I did the ASSIGNMENT.',
      C: 'I DID the assignment yesterday.',
      D: 'I did the assignment QUICKLY.',
    },
    answer: 'A',
    explanation: 'Stressing did emphasises that the speaker actually performed the action, possibly contradicting an accusation.',
  },
  {
    number: 86,
    text: 'Which word has primary stress on its final syllable?',
    options: { A: 'Engineer', B: 'Medicine', C: 'Family', D: 'Hospital' },
    answer: 'A',
    explanation: 'Engineer is pronounced /ˌendʒɪˈnɪə/, with primary stress on the final syllable.',
  },
  {
    number: 87,
    text: 'Which of the following has first-syllable stress as a noun?',
    options: { A: 'conDUCT', B: 'reBEL', C: 'PROgress', D: 'perMIT' },
    answer: 'C',
    explanation: 'The noun progress has first-syllable stress, while the verb progress has second-syllable stress.',
  },
  {
    number: 88,
    text: 'Which word has the stress pattern ooO, with the primary stress on the final syllable?',
    options: { A: 'Understand', B: 'Beautiful', C: 'Hospital', D: 'Photograph' },
    answer: 'A',
    explanation: 'Understand has primary stress on its final syllable: /ˌʌndəˈstænd/.',
  },
  {
    number: 89,
    text: 'In the sentence, "She ONLY borrowed the money," what is emphasised by stressing only?',
    options: {
      A: 'She borrowed more than the money.',
      B: 'The action was limited to borrowing.',
      C: 'She returned the money.',
      D: 'Someone else borrowed it.',
    },
    answer: 'B',
    explanation: "Stressing only highlights a restriction on the action or the speaker's intended meaning.",
  },
  {
    number: 90,
    text: 'Which of the following words has a different stress pattern from the others?',
    options: { A: 'Begin', B: 'Forget', C: 'Arrive', D: 'Enter' },
    answer: 'D',
    explanation: 'Begin, forget and arrive have second-syllable stress, while enter has first-syllable stress.',
  },
  {
    number: 91,
    text: 'Which word has first-syllable stress when used as a noun?',
    options: { A: 'conTEST', B: 'imPORT', C: 'REbel', D: 'deCIDE' },
    answer: 'C',
    explanation: 'The noun rebel is stressed on the first syllable, unlike the verb reBEL.',
  },
  {
    number: 92,
    text: 'Which word has primary stress on the second syllable?',
    options: { A: 'Capital', B: 'Computer', C: 'Family', D: 'Vegetable' },
    answer: 'B',
    explanation: 'Computer is pronounced /kəmˈpjuːtə/, with primary stress on the second syllable.',
  },
  {
    number: 93,
    text: 'Which of the following correctly identifies the stress difference between record as a noun and record as a verb?',
    options: {
      A: 'Both are stressed on the first syllable.',
      B: 'Both are stressed on the second syllable.',
      C: 'The noun is stressed on the first syllable and the verb on the second.',
      D: 'The noun is stressed on the second syllable and the verb on the first.',
    },
    answer: 'C',
    explanation: 'REcord is the noun, while reCORD is the verb.',
  },
  {
    number: 94,
    text: 'Which word has the stress pattern oOo, where the middle syllable receives primary stress?',
    options: { A: 'Banana', B: 'Education', C: 'Photograph', D: 'Hospital' },
    answer: 'A',
    explanation: 'Banana is pronounced /bəˈnɑːnə/, with stress on its second syllable.',
  },
  {
    number: 95,
    text: 'In the sentence, "I asked HIM to submit the assignment," what is emphasised?',
    options: {
      A: 'The assignment was submitted.',
      B: 'The speaker asked someone else.',
      C: 'He, rather than another person, was asked.',
      D: 'The speaker did not make a request.',
    },
    answer: 'C',
    explanation: 'Emphatic stress on him establishes a contrast between the person addressed and other possible individuals.',
  },
  {
    number: 96,
    text: 'Which word is stressed on its first syllable?',
    options: { A: 'Maintain', B: 'Obtain', C: 'Explain', D: 'Mountain' },
    answer: 'D',
    explanation: 'Mountain has first-syllable stress, whereas the other words have second-syllable stress.',
  },
  {
    number: 97,
    text: 'Which word has a different stress pattern from the others?',
    options: { A: 'Industry', B: 'Interesting', C: 'University', D: 'Territory' },
    answer: 'C',
    explanation: 'University has primary stress on its third syllable, whereas the other words have primary stress on their first syllables in standard British pronunciation.',
  },
  {
    number: 98,
    text: 'In the sentence, "I wanted TWO books, not three," what does the emphatic stress communicate?',
    options: {
      A: 'The speaker wanted books of two different colours.',
      B: 'The exact quantity requested was two.',
      C: 'The speaker did not want books.',
      D: 'The books belonged to two people.',
    },
    answer: 'B',
    explanation: 'Stressing two highlights the exact number and contrasts it with another quantity.',
  },
  {
    number: 99,
    text: 'Which word has primary stress on the second syllable?',
    options: { A: 'Photograph', B: 'Photography', C: 'Photographic', D: 'Photographer' },
    answer: 'B',
    explanation: 'Photography is pronounced /fəˈtɒɡrəfi/, with primary stress on the second syllable.',
  },
  {
    number: 100,
    text: "Consider the sentence: \"THE STUDENT did not steal the lecturer's book.\" If the speaker wants to emphasise that the student was not responsible, which word should receive the strongest stress?",
    options: { A: 'Student', B: 'Did', C: 'Not', D: 'Book' },
    answer: 'C',
    explanation: 'Strong stress on not reinforces the negation and makes it clear that the speaker is denying the accusation.',
  },
];
