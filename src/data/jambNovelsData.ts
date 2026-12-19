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

export const JAMB_NOVELS: NovelDetails[] = [
  {
    id: 'wounds-to-wings',
    title: 'Wounds to Wings: A Journey of Reclamation and Rise',
    author: 'Samuel Adekoya',
    jambUsage: 'Official Prescribed JAMB UTME Novel',
    overview: [
      'Wounds to Wings: A Journey of Reclamation and Rise by Samuel Adekoya is an inspirational novel about resilience, determination, personal growth, family, friendship and the power of making the right choices.',
      "The novel tells the story of Ade, a brilliant young boy who dreams of becoming an ophthalmologist. After completing his WAEC examinations with eight A's and one B, his father decides to reward him with a trip to the zoo. Unfortunately, during the journey, his father develops a severe breathing difficulty and eventually dies despite efforts to save him. His death marks the beginning of Ade's struggles because his father was his greatest supporter and the person who encouraged him to pursue his dreams.",
      "Following his father's death, Ade moves in with his paternal uncle, Uncle Deji, and his family. However, instead of receiving the care and support he expects, he experiences hostility, exploitation and disappointment, particularly from his uncle's wife, Mrs Deji. His education is neglected, and he eventually begins learning graphic design as a way of developing a skill and becoming financially independent. With determination, he works, saves money and purchases a laptop to improve his design skills. During this period, he also meets people who influence his thinking and personal development, especially Mr Frederick, who teaches him important lessons about discipline, time management, goal-setting, consistency and perseverance.",
      "Ade's situation becomes worse when Mrs Deji discovers a substance in his bag and accuses him of possessing cocaine. Despite his denial, Uncle Deji believes the accusation and throws him out of the house. Homeless and desperate, Ade searches for employment and shelter. He eventually encounters Jerry, his former secondary school friend, who offers to help him. However, Ade discovers that Jerry is involved in criminal activities, including drug trafficking and robbery. Although Jerry tries to persuade him to join the group, Ade refuses because he does not want his difficult circumstances to compromise his values.",
      "After escaping from Jerry and his companions, Ade finds temporary shelter near a hotel, where he meets Mr Nagoma, the hotel's gateman. Mr Nagoma treats him kindly, listens to his story and offers him support. Through this relationship, Ade becomes connected to the hotel's owner, Mrs Bunmi Akintunde, a wealthy businesswoman who is facing a murder accusation. She is accused of poisoning her business partner, Miss Clara, but Ade discovers information that suggests her business partner, Mr Dominic, may be responsible. With the help of an audio recording he unknowingly made, Ade provides evidence that helps expose the truth and secure Mrs Bunmi's freedom.",
      "Grateful for Ade's courage and honesty, Mrs Bunmi takes an interest in his life. After listening to his experiences, she decides to adopt him and provide the parental support he lost following his father's death. With her assistance, Ade returns to school, gains admission into a university to study medicine and surgery, and eventually specialises in ophthalmology. He fulfils his childhood ambition and becomes a successful medical professional.",
      "As the story progresses, Ade, Mrs Bunmi and Mr Nagoma visit a prison, where they interact with inmates and discuss the consequences of poor decisions, addiction and criminal behaviour. During the visit, Ade encounters Jerry, who has been imprisoned because of his involvement in criminal activities. Jerry regrets his decisions and recognises that he wasted the opportunities he once had. His situation contrasts sharply with Ade's achievements, showing how different choices can lead to completely different outcomes.",
      "Towards the end of the novel, Ade reconnects with his former uncle's family through Simi, his cousin. He discovers that Mrs Deji has developed serious eye complications and has lost her sight following an earlier surgery. Despite the terrible way she treated him in the past, Ade uses his medical knowledge and professional connections to organise treatment for her. The medical team successfully performs surgery to repair her detached retinas. Although her recovery is initially uncertain, she eventually responds to Ade, leading to an emotional moment of reconciliation. Uncle Deji also expresses regret for his previous treatment of Ade.",
      'Ultimately, Wounds to Wings demonstrates how a person can rise above painful experiences without allowing bitterness, revenge or negative circumstances to determine their future. Through Ade’s journey, the author emphasises that success requires discipline, integrity, perseverance, positive relationships and the courage to make the right decisions. The novel also teaches that true greatness is not measured only by personal achievements or wealth but by the willingness to forgive, show kindness and use one’s success to improve the lives of others.',
      "In essence, the novel follows Ade's journey from loss, suffering and rejection to education, professional success, forgiveness and service to humanity.",
    ].join('\n\n'),
    centralThemes: [
      'Resilience, Discipline, and Perseverance',
      'Integrity and Making the Right Choices',
      'Family, Mentorship, and Supportive Relationships',
      'Forgiveness, Kindness, and Service to Humanity',
    ],
    setting: 'Nigeria',
    characters: [],
    chapters: [],
  },
];

/**
 * Authentic JAMB-style multiple-choice questions for prescribed UTME novels
 */
export const NOVEL_EXAM_QUESTIONS: NovelQuestion[] = [];
