/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface NovelChapter {
  chapterNumber: number;
  title: string;
  summary: string;
  mainLesson?: string;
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
  chapterSummaryTable?: { chapter: number; title: string; centralEvent: string }[];
  majorThemesList?: { title: string; detail: string }[];
  centralMessage?: string;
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
    chapters: [
      {
        chapterNumber: 1,
        title: 'Reality Check',
        summary: `The story begins with Ade celebrating his excellent WAEC result of eight A's and one B. His father, Mr Mike, takes him and Uncle Deji on a trip to the zoo to celebrate.

Unfortunately, during the journey, Mr Mike suddenly suffers a medical emergency while driving. Uncle Deji takes control of the vehicle and rushes him to the hospital.

While waiting for his father to receive treatment, Ade remembers how he became friends with Jerry. He also recalls a conversation in which Jerry expressed concern about failing a talent competition.

Mr Mike uses the opportunity to teach them important lessons about success, personal potential and preparation. He tells them the story of Ara and Agbara, two men who are given ten days to move ten blocks. Ara moves one block daily, while Agbara delays his work until the last minute and struggles to complete it.

The story teaches that consistent effort is better than waiting until the last minute.`,
        mainLesson: 'Success requires discipline, preparation and consistent effort.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 2,
        title: 'Fragility',
        summary: `Ade receives the painful news that his father has died. He struggles to accept the reality of losing the person who has always supported and encouraged him.

He even wonders whether asking his father to take him to the zoo somehow contributed to the tragedy. The medical explanation given for his father's death is asphyxia caused by laryngospasm, which obstructed his airway.

The chapter also explains why Ade wants to become an ophthalmologist. He remembers meeting a talented blind drummer at an event organised by his father's employer. The drummer's blindness, which resulted from an eye condition that was diagnosed too late, inspires Ade to help people with visual problems.

Since his mother had died when he was young, his father's death leaves him without either parent. Arrangements are therefore made for him to live with his paternal uncle, Uncle Deji, and his family.`,
        mainLesson: 'Life is fragile, and difficult experiences can give someone a stronger purpose.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 3,
        title: 'The Tides',
        summary: `Ade moves into Uncle Deji's house, where he initially receives a welcome. However, life gradually becomes difficult because of Mrs Deji's attitude towards him.

Ade decides to learn graphic design because he believes the skill will help him earn money while keeping his dream of becoming a doctor alive. He plans to save enough money to purchase a laptop costing ₦50,000.

He works towards this goal and expects to receive money from different sources, including his wages and support from people who believe in him.

However, Mrs Deji takes the money he expects to receive and spends it on foodstuff. This destroys much of his plan to buy the laptop.

Ade is eventually forced to leave graphic design training and begin hawking drinks full-time.

Despite this difficulty, Simi continues to support him. She lends him medical textbooks and introduces him to her school counsellor, Mr Fredrick.`,
        mainLesson: "Hardship may delay someone's progress, but support, determination and a clear goal can keep the dream alive.",
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 4,
        title: 'Reasons and Reality',
        summary: `Ade meets Mr Fredrick, who becomes an important mentor in his life.

Mr Fredrick teaches him how to manage his time despite his busy schedule as a street hawker. He introduces him to SMART goals, which means:

- Specific
- Measurable
- Achievable
- Relevant
- Time-bound

He encourages Ade to read a little every day rather than waiting until he has enough free time.

Mr Fredrick also tells him a story about a hunter who faces a dangerous wolf. Initially, the hunter concentrates on enduring pain, but later realises that his real purpose should be to help the villagers who are suffering because they cannot farm. The story teaches that personal struggles can prepare someone to help others.

Mr Fredrick supports Ade with books and gives him a Nokia phone with a memory card. This phone later becomes very important.

However, trouble begins when Mrs Deji searches for her missing jewellery and claims to find white powder in Ade's bag. David identifies the substance as cocaine. Ade denies knowing anything about it, but his uncle threatens to report him to the NDLEA.

Mrs Deji eventually orders Ade to leave the house.`,
        mainLesson: 'Your reasons for pursuing a goal must be stronger than the difficulties you face.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 5,
        title: 'Through the Milestone',
        summary: `After being sent away, Ade becomes homeless. He wanders around without knowing where to go or how to survive.

He finds himself around the Pathfinder Orphanage and reflects on his situation. The loss of his father and the rejection from his uncle's family have left him with very little hope.

During this difficult period, he encounters Jerry, his former secondary school friend. However, Jerry has changed significantly. He is now involved in armed robbery and tries to convince Ade to join his gang.

Ade refuses because he remembers the values his father taught him. Jerry becomes aggressive and threatens him with a gun.

Ade narrowly escapes the dangerous situation.

Later, he finds shelter outside a hotel. While there, he uses his phone to make a recording. Unknown to him, the recording captures a conversation in which a man named Dominic Otche admits his involvement in a killing.

This recording later becomes important in a murder trial.`,
        mainLesson: 'Difficult circumstances should not make someone abandon their values or choose crime as a way out.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 6,
        title: 'Gratitude',
        summary: `Ade spends the night outside the hotel and is eventually discovered by Mr Nagoma Maikasua.

Ade initially assumes that Nagoma is simply the hotel's gateman. Nagoma gives him food and water and listens to his story.

He teaches Ade about gratitude and the importance of appreciating even small acts of kindness.

Nagoma also reveals that he is actually Mrs Bunmi's driver. He explains that he owns a poultry business and a water factory and offers Ade an opportunity to work at the factory.

Ade learns more about Mrs Bunmi, who is currently in detention and facing a murder trial over the death of her business partner, Miss Clara.

Nagoma explains that Mrs Bunmi has been kind and supportive towards him, even encouraging him to build a business that could benefit his children.

After learning about her situation, Ade decides to accompany Nagoma to court.`,
        mainLesson: 'Gratitude is important, and kindness can come from people we least expect.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 7,
        title: 'The Verdict',
        summary: `Ade accompanies Nagoma to Mrs Bunmi's murder trial.

During the proceedings, Ade recognises Dominic Otche as the man whose conversation he accidentally recorded outside the hotel.

Dominic is the person accusing Mrs Bunmi of murdering Miss Clara. However, Ade remembers hearing Dominic admit to the crime during the recorded conversation.

Ade decides to speak up and provide the recording as evidence.

The recording exposes Dominic's involvement in the murder and helps reveal that Mrs Bunmi has been wrongly accused.

The evidence changes the direction of the trial, and Mrs Bunmi is declared innocent.

Ade's decision to speak up becomes a major turning point in the story. The same phone Mr Fredrick gave him, which he had used to record the conversation, now helps save an innocent woman.`,
        mainLesson: 'Courage and honesty can help expose injustice. Remaining silent when one has evidence can allow wrongdoing to continue.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 8,
        title: 'The Written Words',
        summary: `Following Mrs Bunmi's victory in court, a thanksgiving gathering is organised.

The events surrounding Miss Clara's murder are further discussed. Barrister Jide Bode also speaks about corruption and the importance of justice.

Mrs Bunmi becomes deeply grateful to Ade for helping to clear her name. She decides to adopt him and provide him with the support he needs to rebuild his life.

With her assistance, Ade is able to pursue his dream of studying medicine.

He eventually becomes a qualified ophthalmologist and establishes a hospital where he can help people with visual problems.

The chapter shows how Ade moves from being a homeless young man to becoming a successful medical professional.`,
        mainLesson: 'One act of courage can change lives, and people who receive kindness should also learn to extend it to others.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 9,
        title: "The Four Letters of 'Love'",
        summary: `Years later, Ade is now a successful ophthalmologist. He travels with Mrs Bunmi and Mr Nagoma on a visit to a prison.

During the journey, Mrs Bunmi discusses love, marriage and relationships with Ade. She explains that love is not merely a feeling but something that requires commitment, patience and deliberate effort.

Ade also shares some information about his past relationship experiences, allowing Mrs Bunmi to advise him about the influence of early relationships on a person's life.

While they are travelling, Ade notices a young woman hawking cold drinks by the roadside.

He recognises her as Simi, his cousin, who had supported him during his difficult days. He is surprised to find her in such circumstances.

Simi's appearance suggests that Uncle Deji's family may be experiencing serious financial difficulties.

She joins them, and the encounter creates an opportunity for Ade to reconnect with his former family.`,
        mainLesson: 'Love requires commitment, and success should not make someone forget the people who helped them along the way.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 10,
        title: 'The Cost of Freedom',
        summary: `Ade, Mrs Bunmi and Nagoma arrive at the prison to meet inmates and offer support.

During the visit, Ade meets different prisoners with different backgrounds, talents and personal struggles.

One of them is Jimmy, who is serving a 15-year sentence for cocaine trafficking. Jimmy is also struggling with drug addiction.

Ade speaks with him and encourages him to replace destructive habits with positive ones. He explains that freedom is not only about leaving prison but also about freeing oneself from harmful habits and decisions.

Ade also meets Tope, Emeka and Bayo, who share their experiences and hopes for life after prison.

The most emotional encounter occurs when Ade meets Jerry again.

Jerry is now in prison and has suffered serious injuries from gun violence. He regrets the choices he made and realises that he wasted his potential by pursuing quick money and criminal activities.

His regret reflects the earlier lessons Mr Mike taught him about preparation, discipline and using one's abilities properly.`,
        mainLesson: 'Bad decisions have consequences, and true freedom requires a change in character and behaviour.',
        keyEvents: [],
        vitalExamQuotes: [],
      },
      {
        chapterNumber: 11,
        title: 'Collision',
        summary: `The final chapter brings Ade back into contact with the family that once rejected him.

Simi explains that her mother, Mrs Deji, has lost her sight following complications from an eye operation.

Despite the way Mrs Deji treated him in the past, Ade agrees to help.

He uses his medical knowledge and professional experience to arrange the necessary treatment. He leads a medical team that works to restore her sight.

After the successful operation, Mrs Deji eventually recognises Ade as the doctor who treated her.

She becomes emotional and apologises for the way she treated him when he was younger.

Ade chooses to forgive her rather than seek revenge.

The novel ends with Ade demonstrating that his success has not made him bitter. Instead, his painful experiences have made him more compassionate and willing to help others.`,
        mainLesson: "Forgiveness is a sign of strength. A person's past should not prevent them from doing good.",
        keyEvents: [],
        vitalExamQuotes: [],
      },
    ],
    chapterSummaryTable: [
      { chapter: 1, title: 'Reality Check', centralEvent: "Ade's father suffers a medical emergency during their trip to the zoo." },
      { chapter: 2, title: 'Fragility', centralEvent: "Ade's father dies, and Ade becomes an orphan." },
      { chapter: 3, title: 'The Tides', centralEvent: "Ade struggles with his uncle's family while learning graphic design." },
      { chapter: 4, title: 'Reasons and Reality', centralEvent: 'Mr Fredrick mentors Ade, but a false accusation gets him evicted.' },
      { chapter: 5, title: 'Through the Milestone', centralEvent: "Ade refuses Jerry's criminal offer and accidentally records Dominic." },
      { chapter: 6, title: 'Gratitude', centralEvent: "Nagoma helps Ade and introduces him to Mrs Bunmi's situation." },
      { chapter: 7, title: 'The Verdict', centralEvent: "Ade's recording helps prove Mrs Bunmi's innocence." },
      { chapter: 8, title: 'The Written Words', centralEvent: 'Mrs Bunmi adopts Ade, and he eventually becomes an ophthalmologist.' },
      { chapter: 9, title: "The Four Letters of 'Love'", centralEvent: 'Ade learns about love and unexpectedly meets Simi again.' },
      { chapter: 10, title: 'The Cost of Freedom', centralEvent: 'Ade visits prisoners and meets Jimmy and Jerry.' },
      { chapter: 11, title: 'Collision', centralEvent: "Ade restores Mrs Deji's sight and forgives her." },
    ],
    majorThemesList: [
      { title: 'Discipline:', detail: 'Consistency and preparation are important for success.' },
      { title: 'Resilience:', detail: "Difficult situations should not destroy one's dreams." },
      { title: 'Integrity:', detail: 'Never sacrifice your values for quick money.' },
      { title: 'Mentorship:', detail: 'Good mentors can help people discover and develop their potential.' },
      { title: 'Gratitude:', detail: 'Appreciate people who help you, regardless of their social position.' },
      { title: 'Justice:', detail: 'Speak up against wrongdoing when you have the opportunity.' },
      { title: 'Forgiveness:', detail: 'Do not allow past mistreatment to turn you into a bitter person.' },
      { title: 'Freedom:', detail: 'A person must be free from destructive habits, not just physical confinement.' },
      { title: 'Love:', detail: 'Genuine love requires commitment, patience and deliberate effort.' },
      { title: 'Service:', detail: "Success becomes more meaningful when it is used to improve other people's lives." },
    ],
    centralMessage:
      'Your circumstances may wound you, but they do not have to define your future. With discipline, courage, the right support and determination, you can rise above hardship and use your success to help others.',
  },
];

/**
 * Authentic JAMB-style multiple-choice questions for prescribed UTME novels
 */
const WOUNDS_TO_WINGS_TITLE = 'Wounds to Wings: A Journey of Reclamation and Rise';

export const NOVEL_EXAM_QUESTIONS: NovelQuestion[] = [
  // Chapter 1: Reality Check (1–15)
  {
    id: 1,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What was the main reason Ade's father organised the trip to the zoo?",
    options: {
      A: "To celebrate Ade's birthday",
      B: "To reward Ade for his excellent WAEC performance",
      C: "To introduce Ade to wildlife",
      D: "To celebrate Uncle Deji's promotion",
    },
    answer: 'B',
    explanation: "Ade had obtained eight A's and one B in his WAEC examination, making his father proud.",
  },
  {
    id: 2,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What happened to Ade's father during the journey to the zoo?",
    options: {
      A: "He suffered a road accident",
      B: "He experienced a seizure and began struggling to breathe",
      C: "He lost consciousness after a heart attack",
      D: "He was attacked by another passenger",
    },
    answer: 'B',
    explanation: "His sudden medical emergency changed what was supposed to be a happy celebration.",
  },
  {
    id: 3,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "Who was driving the vehicle when Ade's father became ill?",
    options: {
      A: "Ade",
      B: "Jerry",
      C: "Uncle Deji",
      D: "Mr Fredrick",
    },
    answer: 'C',
    explanation: "Uncle Deji was driving and quickly took over the situation when Ade's father became ill.",
  },
  {
    id: 4,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What did Uncle Deji do immediately after noticing Ade's father's condition?",
    options: {
      A: "He abandoned the vehicle",
      B: "He called Jerry",
      C: "He switched seats with Ade's father and drove to the hospital",
      D: "He waited for an ambulance",
    },
    answer: 'C',
    explanation: "He acted quickly and drove to the nearest hospital.",
  },
  {
    id: 5,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What was Ade's WAEC result?",
    options: {
      A: "Seven A's and two B's",
      B: "Eight A's and one B",
      C: "Nine A's",
      D: "Six A's and three B's",
    },
    answer: 'B',
    explanation: "Ade had promised his father that he would perform excellently, and he fulfilled that promise.",
  },
  {
    id: 6,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What was the title of Chapter One?",
    options: {
      A: "Fragility",
      B: "Reality Check",
      C: "The Verdict",
      D: "Reasons and Reality",
    },
    answer: 'B',
    explanation: "The chapter introduces Ade's academic achievement and the sudden tragedy that changes his life.",
  },
  {
    id: 7,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What was Ade's immediate emotional reaction to his father's medical emergency?",
    options: {
      A: "Excitement",
      B: "Anger towards Uncle Deji",
      C: "Fear, panic and helplessness",
      D: "Indifference",
    },
    answer: 'C',
    explanation: "Ade was terrified as he watched his father struggle to breathe.",
  },
  {
    id: 8,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What did Ade's father teach him through his conversation with Jerry about success?",
    options: {
      A: "Success depends mainly on wealth",
      B: "Success is measured by defeating others",
      C: "Success involves developing one's potential and using it effectively",
      D: "Success comes from avoiding competition",
    },
    answer: 'C',
    explanation: "Mr Mike emphasised personal growth rather than comparing oneself with others.",
  },
  {
    id: 9,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "Why did Ade initially pay for Jerry's doughnut?",
    options: {
      A: "Jerry had promised to repay him",
      B: "Jerry's money had fallen through a hole in his pocket",
      C: "Jerry had forgotten his lunch",
      D: "The vendor had refused to sell to Jerry",
    },
    answer: 'B',
    explanation: "Ade helped Jerry when he could not recover the money he had lost.",
  },
  {
    id: 10,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What did Jerry regret during his conversation with Ade?",
    options: {
      A: "Not attending the zoo trip",
      B: "Not preparing early enough for the competition",
      C: "Not choosing another school",
      D: "Not visiting Ade's father earlier",
    },
    answer: 'B',
    explanation: "Jerry admitted that he had spent too much time worrying about pressure instead of preparing.",
  },
  {
    id: 11,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "According to Mr Mike, what is the most valuable asset people should manage?",
    options: {
      A: "Money",
      B: "Fame",
      C: "Time",
      D: "Connections",
    },
    answer: 'C',
    explanation: "Mr Mike explained that people should use their time wisely instead of becoming trapped in regret.",
  },
  {
    id: 12,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What was the central message of the story of Ara and Agbara?",
    options: {
      A: "Physical strength is more important than discipline",
      B: "Consistent effort can outperform delayed effort",
      C: "Success depends on luck",
      D: "Preparation is unnecessary when someone is talented",
    },
    answer: 'B',
    explanation: "Ara completed one block daily, while Agbara delayed his task and later struggled to complete it.",
  },
  {
    id: 13,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "How many blocks were Ara and Agbara expected to move?",
    options: {
      A: "Five",
      B: "Eight",
      C: "Ten",
      D: "Fifteen",
    },
    answer: 'C',
    explanation: "They were assigned ten blocks to move within ten days.",
  },
  {
    id: 14,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What happened when Agbara delayed his task until the final day?",
    options: {
      A: "He completed it without difficulty",
      B: "He moved all ten blocks at once",
      C: "He struggled to complete the task and had to move several blocks at once",
      D: "He abandoned the assignment",
    },
    answer: 'C',
    explanation: "The story demonstrates the consequences of procrastination.",
  },
  {
    id: 15,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 1,
    question: "What did Mr Mike say about failure?",
    options: {
      A: "Failure is the opposite of success",
      B: "Failure proves that someone lacks intelligence",
      C: "Failure is part of the journey towards success",
      D: "Failure should always be avoided",
    },
    answer: 'C',
    explanation: "He taught that failure should encourage resilience rather than end one's ambition.",
  },

  // Chapter 2: Fragility (16–22)
  {
    id: 16,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 2,
    question: "What was the title of Chapter Two?",
    options: {
      A: "Fragility",
      B: "Gratitude",
      C: "Collision",
      D: "The Written Words",
    },
    answer: 'A',
    explanation: "The chapter focuses on the painful consequences of Ade's father's medical emergency.",
  },
  {
    id: 17,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 2,
    question: "What ultimately caused Ade's father's death?",
    options: {
      A: "A road accident",
      B: "Asphyxia resulting from laryngospasm",
      C: "Poisoning",
      D: "A gunshot injury",
    },
    answer: 'B',
    explanation: "The condition obstructed his airway and prevented normal breathing.",
  },
  {
    id: 18,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 2,
    question: "Which childhood experience influenced Ade's ambition to become an ophthalmologist?",
    options: {
      A: "Meeting a blind drummer",
      B: "Visiting a medical laboratory",
      C: "Watching a television documentary",
      D: "Meeting a famous surgeon",
    },
    answer: 'A',
    explanation: "The encounter inspired Ade's interest in helping people with visual impairment.",
  },
  {
    id: 19,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 2,
    question: "What medical speciality did Ade aspire to pursue?",
    options: {
      A: "Cardiology",
      B: "Dentistry",
      C: "Ophthalmology",
      D: "Paediatrics",
    },
    answer: 'C',
    explanation: "Ophthalmology deals with the eyes and their diseases.",
  },
  {
    id: 20,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 2,
    question: "Following his father's death, where did Ade go to live?",
    options: {
      A: "With Jerry",
      B: "With Uncle Deji's family",
      C: "With Mrs Bunmi",
      D: "With Mr Fredrick",
    },
    answer: 'B',
    explanation: "Ade moved into Uncle Deji's household after losing his father.",
  },
  {
    id: 21,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 2,
    question: "Which of the following best describes the title Fragility?",
    options: {
      A: "The strength of family relationships",
      B: "The uncertainty and vulnerability of human life",
      C: "The importance of academic success",
      D: "The power of wealth",
    },
    answer: 'B',
    explanation: "Ade's father's sudden death shows how quickly life can change.",
  },
  {
    id: 22,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 2,
    question: "What major change occurred in Ade's life after his father's death?",
    options: {
      A: "He abandoned education permanently",
      B: "He became responsible for his father's business",
      C: "He lost his father and had to depend on extended family",
      D: "He moved abroad for university",
    },
    answer: 'C',
    explanation: "His father's death left him emotionally vulnerable and dependent on Uncle Deji's household.",
  },

  // Chapter 3: The Tides / Through the Tides (23–32)
  {
    id: 23,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "What was the title of Chapter Three?",
    options: {
      A: "Through the Tides",
      B: "The Cost of Freedom",
      C: "The Verdict",
      D: "Reality Check",
    },
    answer: 'A',
    explanation: "This chapter explores Ade's struggles and attempts to build a better future.",
  },
  {
    id: 24,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "What skill did Ade decide to learn?",
    options: {
      A: "Tailoring",
      B: "Graphic design",
      C: "Automobile repair",
      D: "Photography",
    },
    answer: 'B',
    explanation: "Ade saw graphic design as an opportunity to develop a skill and earn money.",
  },
  {
    id: 25,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "How much money did Ade plan to save towards buying a laptop?",
    options: {
      A: "₦20,000",
      B: "₦30,000",
      C: "₦50,000",
      D: "₦100,000",
    },
    answer: 'C',
    explanation: "He wanted to save ₦50,000 to purchase a laptop for his graphic design training.",
  },
  {
    id: 26,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "What did Mrs Deji do with the money Ade earned?",
    options: {
      A: "She invested it for his education",
      B: "She deposited it in a bank",
      C: "She took it and spent it on food",
      D: "She used it to buy him a laptop",
    },
    answer: 'C',
    explanation: "Her actions frustrated Ade's attempts to save money.",
  },
  {
    id: 27,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "What did Ade begin doing to earn money?",
    options: {
      A: "Teaching at a school",
      B: "Hawking drinks",
      C: "Working in a hospital",
      D: "Selling textbooks",
    },
    answer: 'B',
    explanation: "He turned to hawking as a means of earning money despite his difficult circumstances.",
  },
  {
    id: 28,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "Who lent Ade nursing and medical textbooks?",
    options: {
      A: "Amaka",
      B: "Simi",
      C: "Mrs Bunmi",
      D: "Nagoma",
    },
    answer: 'A',
    explanation: "Amaka supported Ade by providing access to educational materials.",
  },
  {
    id: 29,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "Who connected Ade with the counsellor, Mr Fredrick?",
    options: {
      A: "Jerry",
      B: "Amaka",
      C: "Simi",
      D: "Uncle Deji",
    },
    answer: 'C',
    explanation: "Simi played an important role in connecting Ade with someone who could guide him.",
  },
  {
    id: 30,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "What role did Mr Fredrick play in Ade's life?",
    options: {
      A: "He employed Ade as a driver",
      B: "He provided guidance, mentorship and encouragement",
      C: "He introduced Ade to criminal activities",
      D: "He became Ade's school principal",
    },
    answer: 'B',
    explanation: "Mr Fredrick helped Ade develop a better approach to his goals and difficulties.",
  },
  {
    id: 31,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "Which of these best describes Amaka's contribution to Ade's journey?",
    options: {
      A: "She provided him with medical textbooks",
      B: "She helped him escape from prison",
      C: "She employed him in a factory",
      D: "She introduced him to Dominic",
    },
    answer: 'A',
    explanation: "Her support helped Ade continue learning despite his circumstances.",
  },
  {
    id: 32,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 3,
    question: "What does Ade's decision to learn graphic design reveal about him?",
    options: {
      A: "He wanted to avoid responsibility",
      B: "He was willing to develop practical skills to improve his situation",
      C: "He had abandoned his medical ambition",
      D: "He preferred depending on others",
    },
    answer: 'B',
    explanation: "He sought an independent means of building his future.",
  },

  // Chapter 4: Reasons and Reality (33–42)
  {
    id: 33,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "What was the title of Chapter Four?",
    options: {
      A: "The Written Words",
      B: "Reasons and Reality",
      C: "Gratitude",
      D: "Fragility",
    },
    answer: 'B',
    explanation: "The chapter explores Ade's challenges, his mentorship and the false accusation against him.",
  },
  {
    id: 34,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "Which goal-setting method did Mr Fredrick teach Ade?",
    options: {
      A: "SWOT",
      B: "SMART",
      C: "SWOT-PEST",
      D: "PESTLE",
    },
    answer: 'B',
    explanation: "SMART goals are specific, measurable, achievable, relevant and time-bound.",
  },
  {
    id: 35,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "What was one major lesson Mr Fredrick taught Ade?",
    options: {
      A: "Avoid planning because life is unpredictable",
      B: "Set clear goals and manage time effectively",
      C: "Depend entirely on other people",
      D: "Focus only on immediate rewards",
    },
    answer: 'B',
    explanation: "Mr Fredrick encouraged Ade to organise his efforts and pursue realistic goals.",
  },
  {
    id: 36,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "What did Mr Fredrick give Ade besides books?",
    options: {
      A: "A laptop and a tablet",
      B: "A Nokia phone with a memory card",
      C: "A television and a radio",
      D: "A digital camera",
    },
    answer: 'B',
    explanation: "The phone later became important in the events surrounding Dominic's confession.",
  },
  {
    id: 37,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "What did Mrs Deji accuse Ade of possessing?",
    options: {
      A: "Stolen money",
      B: "Cocaine",
      C: "A stolen phone",
      D: "Illegal documents",
    },
    answer: 'B',
    explanation: "A white powder found in Ade's bag led to the accusation.",
  },
  {
    id: 38,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "Who identified the white powder as cocaine?",
    options: {
      A: "Uncle Deji",
      B: "Jerry",
      C: "David",
      D: "Mr Fredrick",
    },
    answer: 'C',
    explanation: "David identified the substance, worsening the accusation against Ade.",
  },
  {
    id: 39,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "What organisation did Uncle Deji threaten to involve?",
    options: {
      A: "EFCC",
      B: "NDLEA",
      C: "NAFDAC",
      D: "ICPC",
    },
    answer: 'B',
    explanation: "Uncle Deji threatened to involve the National Drug Law Enforcement Agency.",
  },
  {
    id: 40,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "What happened to Ade after the accusation?",
    options: {
      A: "He was promoted at work",
      B: "Mrs Deji threw him out of the house",
      C: "He was immediately imprisoned",
      D: "He was sent abroad",
    },
    answer: 'B',
    explanation: "The accusation resulted in Ade being expelled from the home.",
  },
  {
    id: 41,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "What does the false cocaine accusation mainly reveal?",
    options: {
      A: "The dangers of prejudice and hasty judgement",
      B: "The importance of expensive clothing",
      C: "The benefits of avoiding education",
      D: "The superiority of wealthy families",
    },
    answer: 'A',
    explanation: "Ade suffered serious consequences because of an accusation made without proper consideration.",
  },
  {
    id: 42,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 4,
    question: "Which of the following best describes Mr Fredrick's influence on Ade?",
    options: {
      A: "He encouraged revenge",
      B: "He taught discipline, goal-setting and purposeful living",
      C: "He advised Ade to abandon his dreams",
      D: "He encouraged Ade to join Jerry's gang",
    },
    answer: 'B',
    explanation: "His mentorship helped Ade develop the mindset needed to face difficult circumstances.",
  },

  // Chapter 5: Through the Milestone (43–51)
  {
    id: 43,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "What was the title of Chapter Five?",
    options: {
      A: "Through the Milestone",
      B: "Collision",
      C: "The Verdict",
      D: "The Four Letters of Love",
    },
    answer: 'A',
    explanation: "The chapter follows Ade's struggle to survive after being thrown out.",
  },
  {
    id: 44,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "What happened to Ade after leaving Uncle Deji's house?",
    options: {
      A: "He immediately found a permanent job",
      B: "He became homeless",
      C: "He moved into Mrs Bunmi's house",
      D: "He travelled outside Nigeria",
    },
    answer: 'B',
    explanation: "He had to find a way to survive without the security of a home.",
  },
  {
    id: 45,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "Who offered Ade an opportunity to join an armed robbery gang?",
    options: {
      A: "Dominic",
      B: "Jerry",
      C: "David",
      D: "Uncle Deji",
    },
    answer: 'B',
    explanation: "Jerry attempted to draw Ade into criminal activity.",
  },
  {
    id: 46,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "How did Ade respond to Jerry's offer?",
    options: {
      A: "He accepted immediately",
      B: "He demanded a higher share",
      C: "He rejected the offer",
      D: "He reported Jerry to Uncle Deji",
    },
    answer: 'C',
    explanation: "Despite his desperation, Ade refused to abandon his values.",
  },
  {
    id: 47,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "What happened when Ade rejected the criminal offer?",
    options: {
      A: "Jerry rewarded him",
      B: "He faced a threat at gunpoint",
      C: "He was offered a scholarship",
      D: "He was taken to hospital",
    },
    answer: 'B',
    explanation: "His refusal placed him in danger.",
  },
  {
    id: 48,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "Where did Ade eventually find temporary shelter?",
    options: {
      A: "A church",
      B: "A hotel",
      C: "A classroom",
      D: "A police station",
    },
    answer: 'B',
    explanation: "He sought shelter at a hotel while struggling to survive.",
  },
  {
    id: 49,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "What unusual event occurred involving Ade's phone?",
    options: {
      A: "It received a scholarship notification",
      B: "It accidentally recorded Dominic Otche admitting involvement in a killing",
      C: "It was stolen by Jerry",
      D: "It received a call from Mrs Deji",
    },
    answer: 'B',
    explanation: "The recording later became crucial evidence in a murder trial.",
  },
  {
    id: 50,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "Why was the recording significant?",
    options: {
      A: "It helped Ade become a graphic designer",
      B: "It provided evidence that could expose the truth about a killing",
      C: "It proved that Jerry was innocent",
      D: "It revealed Uncle Deji's financial activities",
    },
    answer: 'B',
    explanation: "The recording connected Dominic to the crime and became important to the case against Mrs Bunmi.",
  },
  {
    id: 51,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 5,
    question: "Which quality did Ade demonstrate by refusing to join Jerry's gang?",
    options: {
      A: "Greed",
      B: "Integrity",
      C: "Arrogance",
      D: "Cowardice",
    },
    answer: 'B',
    explanation: "He maintained his moral principles even when he was desperate and vulnerable.",
  },

  // Chapter 6: Gratitude (52–60)
  {
    id: 52,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "What was the title of Chapter Six?",
    options: {
      A: "Gratitude",
      B: "Reality Check",
      C: "The Cost of Freedom",
      D: "The Written Words",
    },
    answer: 'A',
    explanation: "The chapter focuses on kindness, appreciation and the opportunity Ade receives.",
  },
  {
    id: 53,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "Who found Ade outside the hotel?",
    options: {
      A: "Simi",
      B: "Nagoma Maikasua",
      C: "Amaka",
      D: "Mrs Deji",
    },
    answer: 'B',
    explanation: "Nagoma encountered Ade when he was in a difficult situation.",
  },
  {
    id: 54,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "What did Nagoma initially offer Ade?",
    options: {
      A: "Money and a phone",
      B: "Food and water",
      C: "A university admission letter",
      D: "A house and a car",
    },
    answer: 'B',
    explanation: "Her kindness provided immediate relief to Ade.",
  },
  {
    id: 55,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "What did Nagoma teach Ade?",
    options: {
      A: "Revenge",
      B: "Gratitude",
      C: "Competition",
      D: "Wealth accumulation",
    },
    answer: 'B',
    explanation: "She encouraged him to appreciate the good things he received, even during difficult times.",
  },
  {
    id: 56,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "Where did Nagoma offer Ade an opportunity to work?",
    options: {
      A: "A hospital",
      B: "A water factory",
      C: "A police station",
      D: "A printing press",
    },
    answer: 'B',
    explanation: "The job offered Ade an opportunity to regain stability.",
  },
  {
    id: 57,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "Who was Nagoma's employer?",
    options: {
      A: "Mrs Bunmi",
      B: "Mrs Deji",
      C: "Amaka",
      D: "Simi",
    },
    answer: 'A',
    explanation: "Ade learnt that Nagoma worked as Mrs Bunmi's driver.",
  },
  {
    id: 58,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "What was Mrs Bunmi's situation when Ade learnt about her?",
    options: {
      A: "She was celebrating a promotion",
      B: "She was detained and facing a murder trial",
      C: "She was preparing to travel abroad",
      D: "She was recovering from an accident",
    },
    answer: 'B',
    explanation: "Mrs Bunmi had been accused of murder and was awaiting the outcome of the case.",
  },
  {
    id: 59,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "What did Ade decide to do after learning about Mrs Bunmi's case?",
    options: {
      A: "Ignore the situation",
      B: "Travel to another state",
      C: "Go to court",
      D: "Contact Jerry",
    },
    answer: 'C',
    explanation: "Ade recognised the importance of the information stored on his phone.",
  },
  {
    id: 60,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 6,
    question: "Which theme is most clearly represented by Nagoma's actions?",
    options: {
      A: "Human kindness and compassion",
      B: "Political rivalry",
      C: "Academic competition",
      D: "Greed and selfishness",
    },
    answer: 'A',
    explanation: "Nagoma helped Ade when he had almost nothing.",
  },

  // Chapter 7: The Verdict (61–67)
  {
    id: 61,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 7,
    question: "What was the title of Chapter Seven?",
    options: {
      A: "The Verdict",
      B: "Collision",
      C: "Gratitude",
      D: "Fragility",
    },
    answer: 'A',
    explanation: "The chapter focuses on the court proceedings and the revelation of evidence.",
  },
  {
    id: 62,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 7,
    question: "Who did Ade recognise during the trial?",
    options: {
      A: "Jerry",
      B: "Dominic Otche",
      C: "David",
      D: "Mr Fredrick",
    },
    answer: 'B',
    explanation: "Ade recognised Dominic as the man whose confession had been recorded on his phone.",
  },
  {
    id: 63,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 7,
    question: "What did Ade present as evidence in court?",
    options: {
      A: "A written confession",
      B: "A photograph",
      C: "An audio recording",
      D: "A newspaper report",
    },
    answer: 'C',
    explanation: "The recording captured Dominic admitting involvement in a killing.",
  },
  {
    id: 64,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 7,
    question: "What was the major effect of the recording?",
    options: {
      A: "It exposed Dominic and helped clear Mrs Bunmi",
      B: "It resulted in Ade's imprisonment",
      C: "It led to Jerry becoming a witness against Ade",
      D: "It caused the court to abandon the case",
    },
    answer: 'A',
    explanation: "The evidence helped reveal the truth about the case.",
  },
  {
    id: 65,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 7,
    question: "Which character was wrongly accused in the murder case?",
    options: {
      A: "Nagoma",
      B: "Mrs Bunmi",
      C: "Amaka",
      D: "Simi",
    },
    answer: 'B',
    explanation: "The recording helped expose the person connected to the crime.",
  },
  {
    id: 66,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 7,
    question: "What quality did Ade demonstrate by presenting the recording?",
    options: {
      A: "Dishonesty",
      B: "Courage",
      C: "Selfishness",
      D: "Indifference",
    },
    answer: 'B',
    explanation: "He took action that could expose the truth despite the risks involved.",
  },
  {
    id: 67,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 7,
    question: "What does the chapter teach about evidence?",
    options: {
      A: "Evidence is unnecessary when someone is wealthy",
      B: "Reliable evidence can help reveal the truth",
      C: "Accusations should always be accepted",
      D: "Court cases are decided by popularity",
    },
    answer: 'B',
    explanation: "The recording became important because it provided information relevant to the case.",
  },

  // Chapter 8: The Written Words (68–75)
  {
    id: 68,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 8,
    question: "What was the title of Chapter Eight?",
    options: {
      A: "The Written Words",
      B: "Reasons and Reality",
      C: "Through the Tides",
      D: "The Verdict",
    },
    answer: 'A',
    explanation: "The chapter follows the positive change in Ade's life after the court case.",
  },
  {
    id: 69,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 8,
    question: "What happened to Mrs Bunmi after the court proceedings?",
    options: {
      A: "She was sentenced to prison",
      B: "She was cleared of the accusation",
      C: "She left the country",
      D: "She was charged with another crime",
    },
    answer: 'B',
    explanation: "The evidence Ade provided helped establish the truth.",
  },
  {
    id: 70,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 8,
    question: "What major decision did Mrs Bunmi make concerning Ade?",
    options: {
      A: "She employed him as a security guard",
      B: "She adopted him",
      C: "She sent him to live with Jerry",
      D: "She made him her driver",
    },
    answer: 'B',
    explanation: "Mrs Bunmi welcomed Ade into her family.",
  },
  {
    id: 71,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 8,
    question: "How did Mrs Bunmi support Ade's future?",
    options: {
      A: "She discouraged him from studying",
      B: "She supported his medical education",
      C: "She forced him to become a businessman",
      D: "She asked him to abandon his ambition",
    },
    answer: 'B',
    explanation: "She helped him pursue the dream he had held since childhood.",
  },
  {
    id: 72,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 8,
    question: "What profession did Ade eventually become?",
    options: {
      A: "Lawyer",
      B: "Ophthalmologist",
      C: "Pharmacist",
      D: "Engineer",
    },
    answer: 'B',
    explanation: "He fulfilled his childhood ambition of working in eye care.",
  },
  {
    id: 73,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 8,
    question: "What did Ade establish after becoming an ophthalmologist?",
    options: {
      A: "A printing company",
      B: "A hospital",
      C: "A private university",
      D: "A law firm",
    },
    answer: 'B',
    explanation: "He used his success to provide medical services to others.",
  },
  {
    id: 74,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 8,
    question: "Which theme is strongly reflected in Mrs Bunmi's decision to adopt Ade?",
    options: {
      A: "Revenge",
      B: "Compassion and family beyond biological relationships",
      C: "Jealousy",
      D: "Competition",
    },
    answer: 'B',
    explanation: "Mrs Bunmi offered Ade the care and support he had lost.",
  },
  {
    id: 75,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 8,
    question: "What does Ade's transformation from a homeless teenager to an ophthalmologist demonstrate?",
    options: {
      A: "Success is impossible after hardship",
      B: "Difficult circumstances do not have to determine one's future",
      C: "Wealth is the only requirement for success",
      D: "People should avoid helping strangers",
    },
    answer: 'B',
    explanation: "Ade's life changed through perseverance, support and determination.",
  },

  // Chapter 9: The Four Letters of 'Love' (76–81)
  {
    id: 76,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 9,
    question: "What was the title of Chapter Nine?",
    options: {
      A: "The Four Letters of 'Love'",
      B: "The Cost of Freedom",
      C: "The Written Words",
      D: "Collision",
    },
    answer: 'A',
    explanation: "The chapter explores love, relationships and Ade's reconnection with Simi.",
  },
  {
    id: 77,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 9,
    question: "What did Mrs Bunmi discuss with Ade during their later journey?",
    options: {
      A: "The importance of joining politics",
      B: "Love and marriage",
      C: "The need to abandon medicine",
      D: "The dangers of travelling",
    },
    answer: 'B',
    explanation: "Their conversation focused on personal relationships and the meaning of love.",
  },
  {
    id: 78,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 9,
    question: "Who did Ade encounter while travelling with Mrs Bunmi and Nagoma?",
    options: {
      A: "Amaka",
      B: "Simi",
      C: "David",
      D: "Jerry",
    },
    answer: 'B',
    explanation: "Ade saw Simi hawking drinks and reconnected with her.",
  },
  {
    id: 79,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 9,
    question: "What was Simi doing when Ade saw her again?",
    options: {
      A: "Teaching in a school",
      B: "Hawking drinks",
      C: "Working in a hospital",
      D: "Selling clothes",
    },
    answer: 'B',
    explanation: "The encounter reminded Ade of their earlier connection.",
  },
  {
    id: 80,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 9,
    question: "What does Ade's reunion with Simi suggest?",
    options: {
      A: "Past relationships and kindness can remain meaningful",
      B: "People should forget everyone from their past",
      C: "Success requires abandoning old friendships",
      D: "Hardship always destroys relationships",
    },
    answer: 'A',
    explanation: "Their reunion shows that people who contributed to one's journey can remain important.",
  },
  {
    id: 81,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 9,
    question: "Which of the following characters supported Ade during his difficult period and later reappeared in his life?",
    options: {
      A: "Dominic",
      B: "Simi",
      C: "David",
      D: "Agbara",
    },
    answer: 'B',
    explanation: "Simi helped connect Ade with Mr Fredrick and later became part of his renewed personal life.",
  },

  // Chapter 10: The Cost of Freedom (82–91)
  {
    id: 82,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "What was the title of Chapter Ten?",
    options: {
      A: "The Cost of Freedom",
      B: "Fragility",
      C: "The Verdict",
      D: "Gratitude",
    },
    answer: 'A',
    explanation: "The chapter explores imprisonment, addiction, regret and the consequences of criminal choices.",
  },
  {
    id: 83,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "Who did Ade counsel during the prison visit?",
    options: {
      A: "Jimmy",
      B: "Dominic",
      C: "David",
      D: "Mr Fredrick",
    },
    answer: 'A',
    explanation: "Ade used his experience and position to encourage people in prison.",
  },
  {
    id: 84,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "How long was Jimmy serving in prison?",
    options: {
      A: "Five years",
      B: "Ten years",
      C: "Fifteen years",
      D: "Twenty years",
    },
    answer: 'C',
    explanation: "Jimmy was serving a fifteen-year sentence for cocaine trafficking.",
  },
  {
    id: 85,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "What major problem was Jimmy struggling with?",
    options: {
      A: "Gambling addiction",
      B: "Drug addiction",
      C: "Alcohol addiction",
      D: "Internet addiction",
    },
    answer: 'B',
    explanation: "His struggle with addiction was an important part of Ade's prison counselling.",
  },
  {
    id: 86,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "Which of the following characters did Ade encounter in prison alongside Jimmy?",
    options: {
      A: "Tope, Emeka and Bayo",
      B: "Amaka, Simi and Nagoma",
      C: "Ara, Agbara and David",
      D: "Mrs Bunmi, Mrs Deji and Uncle Deji",
    },
    answer: 'A',
    explanation: "They were among the people Ade encountered during his prison visit.",
  },
  {
    id: 87,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "Which former friend did Ade meet in prison?",
    options: {
      A: "Amaka",
      B: "Jerry",
      C: "Simi",
      D: "Nagoma",
    },
    answer: 'B',
    explanation: "Jerry had become imprisoned after his involvement in criminal activities.",
  },
  {
    id: 88,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "What was Jerry's condition when Ade encountered him in prison?",
    options: {
      A: "He was wealthy and successful",
      B: "He was injured and regretted his criminal choices",
      C: "He was preparing to become a lawyer",
      D: "He was working as a prison officer",
    },
    answer: 'B',
    explanation: "His situation showed the consequences of the path he had chosen.",
  },
  {
    id: 89,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "What is the central message of Jerry's situation?",
    options: {
      A: "Crime is a reliable path to wealth",
      B: "Criminal choices can lead to suffering and regret",
      C: "Friendship guarantees success",
      D: "Prison is a place for personal advancement",
    },
    answer: 'B',
    explanation: "Jerry's experience contrasts sharply with Ade's decision to reject criminal activity.",
  },
  {
    id: 90,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "Why was Ade's visit to the prison significant?",
    options: {
      A: "He wanted to recruit prisoners for his hospital",
      B: "He used the opportunity to encourage and counsel inmates",
      C: "He wanted to become a prison officer",
      D: "He intended to confront Dominic physically",
    },
    answer: 'B',
    explanation: "Ade's success did not make him forget people facing difficult circumstances.",
  },
  {
    id: 91,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 10,
    question: "Which contrast is most evident between Ade and Jerry?",
    options: {
      A: "Ade rejected crime while Jerry became involved in it",
      B: "Ade rejected education while Jerry pursued it",
      C: "Ade became a driver while Jerry became a doctor",
      D: "Ade lived abroad while Jerry became a businessman",
    },
    answer: 'A',
    explanation: "Their different decisions produced very different outcomes.",
  },

  // Chapter 11: Collision (92–100)
  {
    id: 92,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "What was the title of Chapter Eleven?",
    options: {
      A: "Collision",
      B: "Gratitude",
      C: "Reality Check",
      D: "Through the Tides",
    },
    answer: 'A',
    explanation: "The final chapter brings Ade face-to-face with the consequences of his past and provides an opportunity for reconciliation.",
  },
  {
    id: 93,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "Who approached Ade for help concerning Mrs Deji?",
    options: {
      A: "Amaka",
      B: "Simi",
      C: "Nagoma",
      D: "Jerry",
    },
    answer: 'B',
    explanation: "Simi asked Ade to help her mother, Mrs Deji.",
  },
  {
    id: 94,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "What health problem was Mrs Deji experiencing?",
    options: {
      A: "Hearing loss",
      B: "Loss of sight following eye surgery complications",
      C: "Kidney failure",
      D: "A heart condition",
    },
    answer: 'B',
    explanation: "Mrs Deji had lost her sight after complications from an eye operation.",
  },
  {
    id: 95,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "What was Ade's response to Simi's request?",
    options: {
      A: "He refused to help",
      B: "He demanded an apology first",
      C: "He led a medical team to help Mrs Deji",
      D: "He referred her to another country",
    },
    answer: 'C',
    explanation: "Ade chose to help despite the painful history between them.",
  },
  {
    id: 96,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "What was the outcome of the medical intervention?",
    options: {
      A: "Mrs Deji's condition worsened",
      B: "Mrs Deji regained her sight",
      C: "Mrs Deji refused treatment",
      D: "Mrs Deji became permanently bedridden",
    },
    answer: 'B',
    explanation: "The medical team successfully restored her sight.",
  },
  {
    id: 97,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "How did Mrs Deji respond after Ade helped her?",
    options: {
      A: "She accused him again",
      B: "She apologised to him",
      C: "She refused to acknowledge him",
      D: "She asked him to leave",
    },
    answer: 'B',
    explanation: "She acknowledged the wrong she had done to Ade.",
  },
  {
    id: 98,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "How did Ade respond to Mrs Deji's apology?",
    options: {
      A: "He refused to forgive her",
      B: "He sought revenge",
      C: "He forgave her",
      D: "He reported her to the police",
    },
    answer: 'C',
    explanation: "Ade demonstrated forgiveness instead of allowing past suffering to control his actions.",
  },
  {
    id: 99,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "Which theme is most strongly demonstrated by Ade's decision to treat Mrs Deji?",
    options: {
      A: "Revenge",
      B: "Forgiveness and compassion",
      C: "Greed",
      D: "Betrayal",
    },
    answer: 'B',
    explanation: "Ade helped someone who had previously treated him unfairly.",
  },
  {
    id: 100,
    novel: WOUNDS_TO_WINGS_TITLE,
    chapter: 11,
    question: "Which statement best captures the overall message of Wounds to Wings?",
    options: {
      A: "People who experience hardship can never become successful",
      B: "Wealth is more important than character",
      C: "Discipline, courage, kindness and perseverance can help people rise above difficult circumstances",
      D: "Success depends entirely on family connections",
    },
    answer: 'C',
    explanation: "Ade's journey shows how determination, good decisions and the support of others can transform a person's life.",
  },
];

