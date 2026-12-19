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
export const NOVEL_EXAM_QUESTIONS: NovelQuestion[] = [];
