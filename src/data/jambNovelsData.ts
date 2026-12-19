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
  number?: number;
  group?: string;
  name: string;
  role?: string;
  description: string;
  keyActions?: string[];
  examSignificance?: string;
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
  characterRelationshipGuide?: { character: string; relationship: string }[];
  characterObservations?: {
    intro: string;
    themes: { label: string; detail: string }[];
    note: string;
  };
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
    characters: [
      // 1. Main characters
      {
        number: 1,
        group: '1. Main characters',
        name: 'Ade',
        description:
          "The protagonist and narrator of the story. He is intelligent, hardworking and determined to become an ophthalmologist. Despite losing his father and facing rejection from his uncle's family, he refuses to abandon his dreams. He learns graphic design, works to support himself and eventually becomes an ophthalmologist.",
      },
      {
        number: 2,
        group: '1. Main characters',
        name: 'Uncle Deji',
        description:
          "Ade's paternal uncle who takes him into his home after his father's death. Although he initially accommodates Ade, he later allows family pressure and his wife's attitude to influence how he treats him. He eventually regrets his actions.",
      },
      {
        number: 3,
        group: '1. Main characters',
        name: 'Mrs Deji (Deji Molara)',
        description:
          "Uncle Deji's wife and a lawyer who also runs a drinks business. She initially appears welcoming but later treats Ade harshly, accuses him of stealing her bracelet and possessing cocaine, and eventually sends him away. Later, she suffers serious eye complications, and Ade helps restore her sight.",
      },
      {
        number: 4,
        group: '1. Main characters',
        name: 'Mr Frederick',
        description:
          "Ade's mentor and counsellor. He teaches him important lessons about time management, discipline, consistency, goal-setting, resilience and personal development. He also supports Ade financially when he is trying to buy a laptop.",
      },
      {
        number: 5,
        group: '1. Main characters',
        name: 'Mr Nagoma Maikasua',
        description:
          'The gateman and driver of Mrs Bunmi. He gives Ade shelter when he has nowhere to go. He becomes a source of encouragement and support and helps Ade understand the importance of gratitude, kindness and perseverance.',
      },
      {
        number: 6,
        group: '1. Main characters',
        name: 'Jerry',
        description:
          "Ade's former secondary school friend. He initially visits Ade to discuss a competition, but later becomes involved in drug trafficking and armed robbery. He tries to recruit Ade into criminal activities. Their paths cross again in prison, where Jerry regrets his choices.",
      },
      {
        number: 7,
        group: '1. Main characters',
        name: 'Mrs Bunmi Akintunde',
        description:
          "A successful businesswoman and hotel owner. She is falsely accused of poisoning and murdering her business partner, Miss Clara. Ade's evidence helps expose the truth. She later becomes a mother figure and mentor to Ade.",
      },

      // 2. Ade's family members
      {
        number: 8,
        group: "2. Ade's family members",
        name: "Ade's father (Mr Mike)",
        description:
          "A loving and supportive father who encourages Ade to pursue his ambition of becoming an ophthalmologist. He teaches him valuable lessons about time, success and life. His sudden death becomes the turning point in Ade's life.",
      },
      {
        number: 9,
        group: "2. Ade's family members",
        name: "Ade's mother",
        description:
          'She died when Ade was very young. Her absence is part of the difficult family background Ade grows up with.',
      },
      {
        number: 10,
        group: "2. Ade's family members",
        name: 'David',
        description:
          "Uncle Deji and Mrs Deji's son. He is Ade's cousin. He is portrayed as proud, rude and unaccommodating towards Ade. He later travels abroad on a scholarship.",
      },
      {
        number: 11,
        group: "2. Ade's family members",
        name: 'Similoluwa (Simi)',
        description:
          "Ade's younger cousin and David's sister. Unlike David, she is kind, welcoming and supportive. She lends Ade medical textbooks and encourages him to keep pursuing his dream. She also helps reconnect Ade with the family later in the story.",
      },

      // 3. Friends, teachers and people who support Ade
      {
        number: 12,
        group: '3. Friends, teachers and people who support Ade',
        name: 'Mr Gideon',
        description:
          "Ade's graphic design boss and instructor. He gives Ade the opportunity to learn graphic design and supports his efforts to acquire a laptop.",
      },
      {
        number: 13,
        group: '3. Friends, teachers and people who support Ade',
        name: 'Amaka',
        description:
          'A fellow graphic design trainee who is learning the skill while waiting to gain admission to study Nursing. She shares medical textbooks with Ade and becomes a helpful companion during his training.',
      },
      {
        number: 14,
        group: '3. Friends, teachers and people who support Ade',
        name: 'Mr Moses',
        description:
          "A manager at Mrs Deji's drinks shop. He allows Ade to sell drinks and keep the profit as a way of earning extra money.",
      },
      {
        number: 15,
        group: '3. Friends, teachers and people who support Ade',
        name: 'Margret',
        description:
          "Mr Frederick's maid. She welcomes Ade into the house when he visits his mentor.",
      },

      // 4. Characters connected to Mrs Bunmi's case
      {
        number: 16,
        group: "4. Characters connected to Mrs Bunmi's case",
        name: 'Miss Clara',
        description:
          "Mrs Bunmi's friend and business partner in De-Classic Group. She dies after being poisoned, and her death becomes the centre of the murder case against Mrs Bunmi.",
      },
      {
        number: 17,
        group: "4. Characters connected to Mrs Bunmi's case",
        name: 'Mr Dominic Otche',
        description:
          "Mrs Bunmi and Miss Clara's business partner. He accuses Mrs Bunmi of murdering Miss Clara but is later exposed as the actual murderer through a voice recording Ade discovers.",
      },
      {
        number: 18,
        group: "4. Characters connected to Mrs Bunmi's case",
        name: 'Barrister Jide Bode',
        description:
          "Mrs Bunmi's defence lawyer. He represents her during the murder trial.",
      },
      {
        number: 19,
        group: "4. Characters connected to Mrs Bunmi's case",
        name: 'Barrister Tony Otche',
        description:
          "The lawyer who represents the prosecution in Mrs Bunmi's case.",
      },
      {
        number: 20,
        group: "4. Characters connected to Mrs Bunmi's case",
        name: 'Zani',
        description:
          "A hotel room-service staff member who is called to testify during the trial. Her testimony provides information about the events surrounding Miss Clara's death.",
      },
      {
        number: 21,
        group: "4. Characters connected to Mrs Bunmi's case",
        name: 'The Judge',
        description:
          "The female judge who presides over Mrs Bunmi's murder trial and delivers the verdict.",
      },
      {
        number: 22,
        group: "4. Characters connected to Mrs Bunmi's case",
        name: "Mr Dominic's Driver",
        description:
          "The driver who speaks with Dominic outside the hotel. Their conversation helps Ade discover evidence of Dominic's involvement in the murder.",
      },

      // 5. Prison characters
      {
        number: 23,
        group: '5. Prison characters',
        name: 'Tope',
        description:
          'One of the inmates Ade meets during his prison visit. He is skilled in fashion design and hopes to establish a fashion design company after his release.',
      },
      {
        number: 24,
        group: '5. Prison characters',
        name: 'Jimmy',
        description:
          'An inmate convicted of cocaine trafficking and sentenced to 15 years in prison. He struggles with drug addiction but hopes to change his life. Ade counsels him on replacing bad habits with positive ones.',
      },
      {
        number: 25,
        group: '5. Prison characters',
        name: 'Emeka',
        description:
          'One of the inmates Ade meets. He has a good sense of humour and discusses his plans for a new business.',
      },
      {
        number: 26,
        group: '5. Prison characters',
        name: 'Bayo',
        description:
          'Another inmate who is reserved and introspective. He also discusses his plans for the future.',
      },
      {
        number: 27,
        group: '5. Prison characters',
        name: 'Officer Otche',
        description:
          'One of the prison officers who helps guide Ade and his family during their visit to the prison.',
      },
      {
        number: 28,
        group: '5. Prison characters',
        name: 'Officer Duke',
        description:
          'The prison officer who accompanies the visitors and provides information about the inmates.',
      },

      // 6. Characters in the illustrative story
      {
        number: 29,
        group: '6. Characters in the illustrative story',
        name: 'Ara',
        description:
          'A character in the story Mr Mike tells Jerry and Ade. He represents consistency, discipline and the importance of doing work gradually.',
      },
      {
        number: 30,
        group: '6. Characters in the illustrative story',
        name: 'Agbara',
        description:
          'The other character in the illustrative story. He represents someone who relies mainly on strength and attempts to do too much at once instead of working consistently.',
      },
    ],
    characterRelationshipGuide: [
      { character: 'Mr Mike', relationship: 'Father' },
      { character: 'Uncle Deji', relationship: 'Paternal uncle' },
      { character: 'Mrs Deji', relationship: 'Aunt by marriage' },
      { character: 'David', relationship: 'Cousin' },
      { character: 'Simi', relationship: 'Cousin' },
      { character: 'Jerry', relationship: 'Secondary school friend' },
      { character: 'Mr Frederick', relationship: 'Mentor' },
      { character: 'Mr Gideon', relationship: 'Graphic design instructor' },
      { character: 'Amaka', relationship: 'Graphic design trainee' },
      { character: 'Mr Nagoma', relationship: 'Supporter and father figure' },
      { character: 'Mrs Bunmi', relationship: 'Employer, mentor and later mother figure' },
    ],
    characterObservations: {
      intro: 'The characters in the novel help develop some of its major themes:',
      themes: [
        { label: 'Perseverance:', detail: 'Ade continues pursuing his dreams despite hardship.' },
        { label: 'Mentorship:', detail: "Mr Frederick, Mr Mike and Mr Nagoma influence Ade's decisions." },
        { label: 'Betrayal and forgiveness:', detail: "Mrs Deji's treatment of Ade and his eventual decision to help her." },
        { label: 'Peer pressure:', detail: "Jerry's involvement in crime and Ade's refusal to follow him." },
        { label: 'Justice:', detail: 'The murder case involving Mrs Bunmi and Mr Dominic.' },
        { label: 'Rehabilitation:', detail: "Jimmy's struggle with addiction and Ade's counselling." },
        { label: 'Gratitude and kindness:', detail: "Mr Nagoma's decision to help a stranger." },
      ],
      note: 'Ara and Agbara belong to an illustrative lesson within the novel, rather than the main storyline. The list also includes supporting and minor characters, not just the central characters.',
    },
    chapters: [],
  },
];

/**
 * Authentic JAMB-style multiple-choice questions for prescribed UTME novels
 */
export const NOVEL_EXAM_QUESTIONS: NovelQuestion[] = [];
