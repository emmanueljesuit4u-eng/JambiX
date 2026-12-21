/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Verified Use of English Question Bank
 * Topic: Comprehension & Summary Extraction Techniques (100 Questions across 12 Passages)
 * Shared across:
 * 1. JAMB CBT Full Simulator (ENGLISH_GENERAL_BANK)
 * 2. Topic By Topic Drills Tab (TOPIC_DRILL_QUESTIONS_BANK)
 *
 * Intentionally NOT added to the UNIPORT Basic Tab.
 */

export interface EnglishComprehensionItem {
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

export const ENGLISH_COMPREHENSION_TOPIC_TITLE = 'Comprehension & Summary Extraction Techniques';

const PASSAGES: Record<number, string> = {
  1: [
    'Read the passage carefully:',
    'The development of modern medicine has considerably improved human health, yet the availability of medicines does not automatically guarantee their effective use. In many communities, patients purchase medications without consulting qualified healthcare professionals, often relying on recommendations from friends, relatives or unverified online sources. This practice, commonly associated with self-medication, can produce serious consequences, particularly when antibiotics are used indiscriminately.',
    'Antibiotics are designed to combat bacterial infections, not viral illnesses such as the common cold. Nevertheless, many individuals take them whenever they experience symptoms they do not understand. Apart from exposing patients to unnecessary adverse effects, such behaviour contributes to antimicrobial resistance, a condition in which microorganisms gradually develop the ability to survive medicines previously capable of destroying them.',
    'The responsibility for addressing this problem does not rest exclusively on healthcare professionals. Governments must strengthen pharmaceutical regulation, while educational institutions should improve public awareness of responsible medicine use. Equally important is the willingness of individuals to seek appropriate medical advice rather than treating every illness as an opportunity for experimentation.',
    'Ultimately, the effectiveness of modern medicine depends not merely on scientific discoveries but also on the wisdom with which society applies them.',
  ].join('\n\n'),
  2: [
    'Read the passage carefully:',
    'Education is frequently regarded as a pathway to economic prosperity, but its significance extends far beyond the acquisition of certificates and professional qualifications. A genuinely educated individual should possess the ability to evaluate information, question established assumptions and make rational decisions. Unfortunately, some educational institutions place excessive emphasis on examination performance at the expense of intellectual development.',
    'This approach encourages learners to memorise information without necessarily understanding its underlying principles. Although memorisation has a legitimate place in education, it becomes counterproductive when students are unable to apply acquired knowledge to unfamiliar situations. Consequently, individuals may graduate with impressive academic records yet struggle to address practical challenges.',
    'The problem is not that examinations are inherently useless. Rather, it is that examinations sometimes measure only a narrow portion of human intellectual ability. An effective educational system should therefore combine assessment with practical experience, independent research, creativity and critical discussion.',
    'Education should ultimately produce individuals who can think independently, contribute meaningfully to society and adapt intelligently to changing circumstances.',
  ].join('\n\n'),
  3: [
    'Read the passage carefully:',
    'The rapid expansion of digital technology has transformed the way people communicate, acquire information and conduct business. However, the convenience associated with technological advancement has introduced a paradox: individuals have unprecedented access to information but are not necessarily better informed.',
    'The difficulty lies partly in the inability of many users to distinguish credible information from misleading content. Social media platforms frequently reward sensational publications with greater visibility, irrespective of their accuracy. Consequently, false information can circulate more rapidly than carefully researched explanations.',
    'Furthermore, the continuous consumption of short, fragmented content may discourage sustained attention and deep reflection. While digital platforms are not inherently harmful, their influence depends substantially on how individuals interact with them.',
    'The solution is therefore not necessarily to reject technological advancement but to cultivate digital literacy. Individuals must learn to verify sources, examine evidence and recognise the difference between popularity and credibility.',
  ].join('\n\n'),
  4: [
    'Read the passage carefully:',
    'Environmental degradation is often discussed as though it were exclusively the consequence of industrial activities. Although industries contribute significantly to pollution, individual behaviour also plays an important role in determining environmental quality.',
    'Improper waste disposal, excessive consumption of disposable materials and the destruction of vegetation are practices that collectively intensify environmental problems. These activities may appear insignificant when considered individually, but their cumulative effects can be substantial.',
    'Unfortunately, environmental responsibility is sometimes treated as the exclusive obligation of government agencies. Citizens expect authorities to provide clean surroundings while continuing practices that undermine such efforts. This contradiction reveals a fundamental weakness in public environmental consciousness.',
    'Effective environmental protection requires cooperation between governments, industries and individuals. Regulations are necessary, but their success depends partly on public willingness to comply with them. Environmental sustainability cannot be achieved through legislation alone; it must also become a shared social responsibility.',
  ].join('\n\n'),
  5: [
    'Read the passage carefully:',
    'Many students believe that studying for extended hours automatically produces excellent academic results. However, the quality of study is often more important than the number of hours spent reading. Effective learning requires concentration, proper organisation and regular revision.',
    'One useful technique is active recall, which involves retrieving information from memory rather than repeatedly reading the same material. Another is spaced repetition, whereby learners revisit previously studied information at increasing intervals. Both techniques encourage stronger retention and help students identify areas requiring further attention.',
    'Adequate sleep is equally important because the brain requires sufficient rest to consolidate newly acquired information. Students who sacrifice sleep excessively may experience reduced concentration and impaired memory.',
  ].join('\n\n'),
  6: [
    'Read the passage carefully:',
    'The establishment of small businesses is frequently encouraged as a means of reducing unemployment. Nevertheless, starting a business does not automatically guarantee profitability or long-term survival. Many enterprises collapse because their owners fail to conduct adequate market research, underestimate operating costs or neglect financial management.',
    'Successful entrepreneurs must understand the needs of their customers and develop products or services capable of meeting those needs. They must also maintain accurate financial records and distinguish between business capital and personal expenditure.',
    'Furthermore, businesses must be willing to adapt to changing economic conditions. An enterprise that refuses to innovate may gradually lose its relevance, even when it initially enjoys considerable public acceptance.',
  ].join('\n\n'),
  7: [
    'Read the passage carefully:',
    'Public transportation plays a significant role in the economic development of urban centres. It allows workers to travel to their workplaces, enables students to access educational institutions and facilitates the movement of goods and services.',
    'However, inadequate transportation infrastructure can produce serious difficulties. Traffic congestion increases travel time, while poorly maintained roads contribute to vehicle damage and accidents. In some cities, the absence of reliable public transportation forces residents to depend on expensive private alternatives.',
    'Addressing these challenges requires coordinated investment in roads, railways and other transportation systems. It also requires effective urban planning and proper maintenance of existing facilities.',
  ].join('\n\n'),
  8: [
    'Read the passage carefully:',
    'The increasing demand for higher education has encouraged universities to admit larger numbers of students. Although expanding access to education is desirable, it can create difficulties when institutional resources fail to increase proportionately.',
    "Overcrowded classrooms, insufficient laboratory equipment and inadequate accommodation can compromise the quality of students' learning experiences. Lecturers may also struggle to provide individual attention when the student population exceeds available teaching capacity.",
    'Consequently, educational expansion should be accompanied by corresponding investment in infrastructure, academic personnel and learning resources. Increasing admission numbers without strengthening institutional capacity may undermine the very objectives that educational expansion seeks to achieve.',
  ].join('\n\n'),
  9: [
    'Read the passage carefully:',
    'Leadership is often confused with the possession of authority. In many organisations, individuals assume that occupying a senior position automatically makes them effective leaders. However, authority and leadership are not necessarily synonymous.',
    'An effective leader must inspire confidence, communicate expectations clearly and accept responsibility for decisions. Such a person does not merely issue instructions but also recognises the contributions of others and creates an environment in which individuals can develop their abilities.',
    'Unfortunately, some people in positions of authority interpret disagreement as disloyalty. They surround themselves with individuals who merely endorse their opinions, thereby depriving themselves of valuable criticism. This practice may create an appearance of harmony while concealing serious weaknesses in decision-making.',
    'True leadership requires the courage to accommodate constructive disagreement, acknowledge mistakes and prioritise collective progress over personal recognition.',
  ].join('\n\n'),
  10: [
    'Read the passage carefully:',
    'Scientific research is frequently celebrated for its capacity to generate new knowledge and solve practical problems. Yet research findings should not automatically be accepted as unquestionable truths. Scientific knowledge develops through continuous investigation, criticism and the revision of previously established explanations.',
    'A study may produce convincing findings within a particular population or experimental environment without necessarily being applicable to every other circumstance. Researchers must therefore consider the limitations of their methods, the reliability of their data and the extent to which their conclusions can be generalised.',
    'Furthermore, the credibility of scientific research depends on transparency. When researchers conceal unfavourable findings or manipulate data to support predetermined conclusions, they undermine public confidence in science.',
    'Scientific progress is therefore not merely a product of discovery; it also depends on intellectual honesty, methodological rigour and the willingness to revise conclusions when stronger evidence becomes available.',
  ].join('\n\n'),
  11: [
    'Read the passage carefully:',
    'The increasing popularity of online learning has created opportunities for individuals who might otherwise struggle to access conventional educational institutions. Students can attend lectures remotely, access recorded materials and interact with instructors without necessarily being physically present in a classroom.',
    'Nevertheless, online learning is not without limitations. Some students experience unreliable internet connections, inadequate access to electronic devices and difficulty maintaining motivation without direct supervision. Additionally, practical disciplines may require physical demonstrations and supervised activities that cannot be fully replicated through digital platforms.',
    'Consequently, online education should not necessarily be regarded as a complete replacement for conventional learning. A blended approach, combining digital resources with appropriate face-to-face instruction, may provide a more balanced educational experience.',
  ].join('\n\n'),
  12: [
    'Read the passage carefully:',
    'The preservation of cultural heritage is sometimes mistakenly regarded as an obstacle to modernisation. In reality, cultural identity and technological advancement do not necessarily contradict each other. Societies can embrace scientific progress while preserving the languages, traditions and historical experiences that distinguish them.',
    'However, cultural preservation should not mean the unquestioning retention of every inherited practice. Some traditions may conflict with contemporary principles of human dignity, equality and social justice. It is therefore necessary to distinguish between cultural practices that deserve protection and those that require critical reconsideration.',
    'The challenge facing modern societies is to achieve a thoughtful balance between continuity and change. Cultural heritage should provide a foundation for collective identity without preventing individuals from questioning harmful practices or adopting beneficial innovations.',
  ].join('\n\n'),
};

const mk = (
  number: number,
  passageNum: number,
  question: string,
  options: { A: string; B: string; C: string; D: string },
  answer: 'A' | 'B' | 'C' | 'D',
  explanation: string
): EnglishComprehensionItem => ({
  number,
  text: `${PASSAGES[passageNum]}\n\nQuestion: ${question}`,
  options,
  answer,
  explanation,
});

export const ENGLISH_COMPREHENSION_ITEMS: EnglishComprehensionItem[] = [
  // Section A: Reading comprehension and inference — Passage 1 (Q1–10)
  mk(
    1,
    1,
    'What is the central argument of the passage?',
    {
      A: 'Modern medicine has failed to improve human health.',
      B: 'The availability of medicines is more important than their proper use.',
      C: 'Responsible medicine use is essential to achieving the benefits of modern medicine.',
      D: 'Antibiotics should be withdrawn from public circulation.',
    },
    'C',
    'The entire passage emphasises that medical advancement alone is insufficient; medicines must also be used responsibly.'
  ),
  mk(
    2,
    1,
    'According to the passage, antibiotics are specifically designed to combat ______.',
    {
      A: 'all infectious diseases',
      B: 'bacterial infections',
      C: 'viral infections',
      D: 'every form of inflammation',
    },
    'B',
    'The second paragraph explicitly distinguishes bacterial infections from viral illnesses.'
  ),
  mk(
    3,
    1,
    'The expression "indiscriminately" as used in the passage means ______.',
    {
      A: 'with careful consideration',
      B: 'without proper distinction or judgement',
      C: 'under professional supervision',
      D: 'in accordance with medical instructions',
    },
    'B',
    'Indiscriminate use involves taking medicines without appropriate judgement or consideration of whether they are necessary.'
  ),
  mk(
    4,
    1,
    'Which of the following can be inferred from the passage?',
    {
      A: 'Every patient who purchases medicine without a prescription develops resistance.',
      B: 'Self-medication is always more effective than professional treatment.',
      C: 'Improper antibiotic use can create consequences beyond the individual patient.',
      D: 'Viral illnesses are more dangerous than bacterial infections.',
    },
    'C',
    'Antimicrobial resistance affects the wider community, not merely the person misusing antibiotics.'
  ),
  mk(
    5,
    1,
    'What does the author suggest about the responsibility of governments?',
    {
      A: 'They should manufacture all available medicines.',
      B: 'They should strengthen pharmaceutical regulation.',
      C: 'They should discourage the training of pharmacists.',
      D: 'They should prevent individuals from accessing medical information.',
    },
    'B',
    'The third paragraph specifically identifies stronger pharmaceutical regulation as a governmental responsibility.'
  ),
  mk(
    6,
    1,
    'The phrase "rather than treating every illness as an opportunity for experimentation" implies that individuals should ______.',
    {
      A: 'experiment with different medicines until they recover.',
      B: 'avoid seeking medical attention.',
      C: 'seek professional guidance instead of using medicines carelessly.',
      D: 'rely exclusively on traditional remedies.',
    },
    'C',
    'The author criticises trial-and-error medication practices and advocates informed medical decisions.'
  ),
  mk(
    7,
    1,
    "Which statement best describes the author's attitude towards self-medication?",
    {
      A: 'Entirely supportive.',
      B: 'Unconcerned.',
      C: 'Critical and cautionary.',
      D: 'Amused.',
    },
    'C',
    'The author highlights the dangers of self-medication and recommends responsible alternatives.'
  ),
  mk(
    8,
    1,
    'The expression "microorganisms gradually develop the ability to survive medicines" describes ______.',
    {
      A: 'immunity',
      B: 'antimicrobial resistance',
      C: 'pharmaceutical synthesis',
      D: 'immunisation',
    },
    'B',
    'Antimicrobial resistance occurs when microorganisms become less susceptible to medicines designed to eliminate them.'
  ),
  mk(
    9,
    1,
    "Which of the following best represents the author's purpose?",
    {
      A: 'To advertise pharmaceutical products.',
      B: 'To explain the dangers of irresponsible medicine use and advocate better practices.',
      C: 'To compare traditional and modern medicine.',
      D: 'To discourage the production of antibiotics.',
    },
    'B',
    'The passage informs readers about medicine misuse and encourages responsible behaviour and stronger regulation.'
  ),
  mk(
    10,
    1,
    'The final paragraph suggests that scientific discoveries become truly beneficial when ______.',
    {
      A: 'they are exclusively controlled by governments.',
      B: 'they are applied wisely by society.',
      C: 'they are made available without restrictions.',
      D: 'patients use them without professional assistance.',
    },
    'B',
    'The concluding statement reinforces the importance of responsible application of scientific knowledge.'
  ),

  // Passage 2 (Q11–20)
  mk(
    11,
    2,
    'What is the principal theme of the passage?',
    {
      A: 'The superiority of examinations over practical education.',
      B: 'The need to redefine education beyond certificates and memorisation.',
      C: 'The importance of obtaining professional qualifications.',
      D: 'The elimination of examinations from educational institutions.',
    },
    'B',
    'The passage argues that education should develop intellectual and practical abilities rather than concentrate exclusively on certificates and examination scores.'
  ),
  mk(
    12,
    2,
    'According to the passage, a genuinely educated individual should be able to ______.',
    {
      A: 'memorise every textbook.',
      B: 'avoid questioning established ideas.',
      C: 'evaluate information and make rational decisions.',
      D: 'obtain professional qualifications without difficulty.',
    },
    'C',
    'The first paragraph directly identifies evaluation, questioning assumptions and rational decision-making as qualities of an educated person.'
  ),
  mk(
    13,
    2,
    'The expression "at the expense of" means ______.',
    {
      A: 'in addition to',
      B: 'to the disadvantage of',
      C: 'as a consequence of',
      D: 'in exchange for',
    },
    'B',
    'Excessive emphasis on examinations occurs to the detriment of intellectual development.'
  ),
  mk(
    14,
    2,
    'What does the author imply about memorisation?',
    {
      A: 'It is completely unnecessary in education.',
      B: 'It is useful only for young children.',
      C: 'It has value but should not replace understanding.',
      D: 'It is the only reliable means of acquiring knowledge.',
    },
    'C',
    'The author acknowledges its legitimate role but criticises excessive dependence on it.'
  ),
  mk(
    15,
    2,
    'Why might some graduates struggle with practical challenges?',
    {
      A: 'They have never attended educational institutions.',
      B: 'They have concentrated on memorising information without learning how to apply it.',
      C: 'They have acquired too much practical experience.',
      D: 'They have been discouraged from obtaining certificates.',
    },
    'B',
    'The second paragraph explains that memorisation without understanding limits the application of knowledge.'
  ),
  mk(
    16,
    2,
    "The author's view of examinations can best be described as ______.",
    {
      A: 'completely dismissive.',
      B: 'unreservedly favourable.',
      C: 'balanced but critical of their limitations.',
      D: 'indifferent.',
    },
    'C',
    'The author accepts that examinations have value but argues that they measure only part of intellectual ability.'
  ),
  mk(
    17,
    2,
    'Which of the following is NOT recommended as part of an effective educational system?',
    {
      A: 'Independent research.',
      B: 'Practical experience.',
      C: 'Critical discussion.',
      D: 'Unquestioning memorisation.',
    },
    'D',
    'The passage discourages excessive reliance on memorisation without understanding.'
  ),
  mk(
    18,
    2,
    'The word "inherently" in the third paragraph means ______.',
    {
      A: 'naturally or essentially.',
      B: 'temporarily.',
      C: 'accidentally.',
      D: 'externally.',
    },
    'A',
    'Inherently refers to a quality that belongs naturally or essentially to something.'
  ),
  mk(
    19,
    2,
    'Which of the following can be inferred from the passage?',
    {
      A: 'Academic excellence and practical competence are necessarily identical.',
      B: 'A good educational system should develop more than examination skills.',
      C: 'Certificates have no relevance in modern society.',
      D: 'Every graduate lacks independent thinking.',
    },
    'B',
    'The author advocates a broader educational system that develops critical thinking, creativity and practical competence.'
  ),
  mk(
    20,
    2,
    'The most appropriate title for the passage is ______.',
    {
      A: 'The Complete Elimination of Examinations.',
      B: 'Certificates as the Ultimate Measure of Intelligence.',
      C: 'Education Beyond Memorisation and Examination Scores.',
      D: 'The Economic Benefits of Professional Qualifications.',
    },
    'C',
    'This title captures the central argument and the discussion throughout the passage.'
  ),

  // Section B: Critical comprehension, vocabulary and author's intention — Passage 3 (Q21–30)
  mk(
    21,
    3,
    'What paradox does the author identify?',
    {
      A: 'Technology has reduced access to information while increasing communication.',
      B: 'People have more access to information without necessarily becoming better informed.',
      C: 'Social media has completely replaced traditional education.',
      D: 'Digital technology has made information entirely unreliable.',
    },
    'B',
    "The first paragraph establishes the contradiction between increased access to information and the actual quality of people's knowledge."
  ),
  mk(
    22,
    3,
    'According to the passage, social media platforms sometimes give greater visibility to information because it is ______.',
    {
      A: 'scientifically verified.',
      B: 'written by professionals.',
      C: 'sensational.',
      D: 'academically published.',
    },
    'C',
    'The author observes that sensational publications can receive greater visibility regardless of their accuracy.'
  ),
  mk(
    23,
    3,
    'The word "credible" as used in the passage means ______.',
    {
      A: 'popular.',
      B: 'believable and trustworthy.',
      C: 'controversial.',
      D: 'entertaining.',
    },
    'B',
    'Credible information is information that can reasonably be trusted or believed.'
  ),
  mk(
    24,
    3,
    'What does the expression "fragmented content" suggest?',
    {
      A: 'Information presented in disconnected or small portions.',
      B: 'Information that has been scientifically verified.',
      C: 'Information published exclusively in academic journals.',
      D: 'Information that is permanently inaccessible.',
    },
    'A',
    'Fragmented content refers to information broken into separate, often brief pieces rather than presented in a continuous and detailed manner.'
  ),
  mk(
    25,
    3,
    "The author's attitude towards digital technology is ______.",
    {
      A: 'completely hostile.',
      B: 'blindly enthusiastic.',
      C: 'balanced and analytical.',
      D: 'entirely indifferent.',
    },
    'C',
    'The author recognises both the advantages and potential disadvantages of technology.'
  ),
  mk(
    26,
    3,
    'Which statement is implied by the passage?',
    {
      A: 'Every popular publication contains false information.',
      B: 'Popularity does not necessarily establish the accuracy of information.',
      C: 'Social media should be prohibited in all educational institutions.',
      D: 'Traditional newspapers are always more accurate than online sources.',
    },
    'B',
    "The distinction between popularity and credibility is one of the passage's central arguments."
  ),
  mk(
    27,
    3,
    'What does the author propose as the most appropriate response to the challenges associated with digital technology?',
    {
      A: 'Complete withdrawal from social media.',
      B: 'Restricting access to all online information.',
      C: 'Developing digital literacy.',
      D: 'Replacing digital communication with handwritten letters.',
    },
    'C',
    'The final paragraph explicitly advocates digital literacy rather than rejecting technological advancement.'
  ),
  mk(
    28,
    3,
    'The expression "irrespective of their accuracy" means ______.',
    {
      A: 'provided that they are accurate.',
      B: 'without considering whether they are accurate.',
      C: 'because they are accurate.',
      D: 'only when they are accurate.',
    },
    'B',
    'Irrespective of means regardless of or without taking something into consideration.'
  ),
  mk(
    29,
    3,
    'The word "cultivate" in the final paragraph is closest in meaning to ______.',
    {
      A: 'destroy.',
      B: 'develop.',
      C: 'conceal.',
      D: 'discourage.',
    },
    'B',
    'Cultivate means encourage, nurture or develop a particular ability or quality.'
  ),
  mk(
    30,
    3,
    'Which of the following best summarises the passage?',
    {
      A: 'Digital technology should be rejected because it spreads misinformation.',
      B: 'The increasing popularity of social media has eliminated the need for traditional education.',
      C: 'Although digital technology offers considerable advantages, users must develop the ability to evaluate information critically.',
      D: 'The internet contains more false information than reliable information.',
    },
    'C',
    "This option captures the central argument without exaggerating the author's claims."
  ),

  // Passage 4 (Q31–40)
  mk(
    31,
    4,
    'What is the main argument of the passage?',
    {
      A: 'Industrial activities are the only cause of environmental degradation.',
      B: 'Environmental protection requires collective responsibility.',
      C: 'Governments should assume complete responsibility for environmental sanitation.',
      D: 'Individual behaviour has no significant environmental consequences.',
    },
    'B',
    'The passage repeatedly emphasises cooperation among governments, industries and individuals.'
  ),
  mk(
    32,
    4,
    'According to the passage, which of the following contributes to environmental degradation?',
    {
      A: 'Responsible waste disposal.',
      B: 'Excessive consumption of disposable materials.',
      C: 'Environmental education.',
      D: 'Compliance with environmental regulations.',
    },
    'B',
    'The second paragraph identifies excessive consumption of disposable materials as a harmful practice.'
  ),
  mk(
    33,
    4,
    'The word "cumulative" means ______.',
    {
      A: 'occurring accidentally.',
      B: 'resulting from the gradual combination of effects.',
      C: 'having no significant consequence.',
      D: 'occurring only once.',
    },
    'B',
    'Cumulative effects are produced by the gradual addition of several individual actions or influences.'
  ),
  mk(
    34,
    4,
    'What contradiction does the author identify among citizens?',
    {
      A: 'They demand clean surroundings while engaging in environmentally harmful practices.',
      B: 'They oppose environmental protection while demanding more industries.',
      C: 'They support environmental regulations but refuse to elect representatives.',
      D: 'They prefer industrial development to economic prosperity.',
    },
    'A',
    "The third paragraph highlights the inconsistency between citizens' expectations and their own behaviour."
  ),
  mk(
    35,
    4,
    "Which of the following best describes the author's tone?",
    {
      A: 'Sarcastic and humorous.',
      B: 'Concerned and persuasive.',
      C: 'Celebratory and optimistic.',
      D: 'Indifferent and detached.',
    },
    'B',
    'The author expresses concern about environmental practices and persuades readers to embrace collective responsibility.'
  ),
  mk(
    36,
    4,
    'The expression "exclusive obligation" means ______.',
    {
      A: 'a responsibility shared equally.',
      B: 'a responsibility belonging solely to a particular party.',
      C: 'an unnecessary responsibility.',
      D: 'a temporary responsibility.',
    },
    'B',
    'Exclusive means restricted to or belonging solely to one person or group.'
  ),
  mk(
    37,
    4,
    'What can be inferred about environmental regulations?',
    {
      A: 'They are completely unnecessary.',
      B: 'Their effectiveness depends partly on public compliance.',
      C: 'They automatically eliminate environmental degradation.',
      D: 'They are useful only in industrialised countries.',
    },
    'B',
    'The final paragraph explicitly connects the success of regulations to the willingness of the public to obey them.'
  ),
  mk(
    38,
    4,
    'Why does the author mention individual activities that appear insignificant?',
    {
      A: 'To demonstrate that small actions can produce substantial combined effects.',
      B: 'To suggest that individual activities are harmless.',
      C: 'To prove that industries do not cause pollution.',
      D: 'To discourage citizens from participating in environmental programmes.',
    },
    'A',
    'The author uses these examples to illustrate how the cumulative effects of small actions can become significant.'
  ),
  mk(
    39,
    4,
    'The expression "legislation alone" implies that ______.',
    {
      A: 'laws are sufficient to guarantee environmental sustainability.',
      B: 'environmental protection requires more than the enactment of laws.',
      C: 'citizens should ignore government regulations.',
      D: 'industrial pollution cannot be controlled.',
    },
    'B',
    'The author argues that laws must be accompanied by responsible public behaviour and cooperation.'
  ),
  mk(
    40,
    4,
    'Which title best captures the passage?',
    {
      A: 'Industrialisation and Economic Expansion.',
      B: 'Government as the Sole Guardian of Nature.',
      C: 'Environmental Protection as a Shared Responsibility.',
      D: 'The Decline of Environmental Legislation.',
    },
    'C',
    'The title reflects the central theme that environmental protection requires collective participation.'
  ),

  // Section C: Summary extraction and identification of essential ideas — Passage 5 (Q41–45)
  mk(
    41,
    5,
    'Which statement best summarises the first paragraph?',
    {
      A: 'Students should study continuously throughout the day.',
      B: 'Effective learning depends more on the quality and organisation of study than on study duration alone.',
      C: 'Long hours of reading always produce excellent academic results.',
      D: 'Concentration is unnecessary when students revise regularly.',
    },
    'B',
    'The paragraph contrasts the duration of study with the quality and organisation of learning.'
  ),
  mk(
    42,
    5,
    'Which option best summarises the second paragraph?',
    {
      A: 'Active recall and spaced repetition improve learning by encouraging memory retrieval and systematic revision.',
      B: 'Students should repeatedly read the same textbook without interruption.',
      C: 'Memory retention depends entirely on the number of textbooks purchased.',
      D: 'Students should avoid revisiting previously studied materials.',
    },
    'A',
    'The option combines the essential functions of both learning techniques without unnecessary detail.'
  ),
  mk(
    43,
    5,
    'Which is the most appropriate summary of the third paragraph?',
    {
      A: 'Sleep is a waste of valuable study time.',
      B: 'Adequate sleep supports memory consolidation, whereas sleep deprivation can impair learning.',
      C: 'Students should sleep throughout the day.',
      D: 'Academic performance is unrelated to memory.',
    },
    'B',
    'This captures both the benefit of adequate sleep and the consequence of insufficient rest.'
  ),
  mk(
    44,
    5,
    'Which of the following best summarises the entire passage?',
    {
      A: 'Academic success requires studying for the longest possible hours.',
      B: 'Effective learning combines organised study, evidence-based revision techniques and adequate rest.',
      C: 'Students should abandon traditional textbooks and rely exclusively on memory.',
      D: 'Sleep is more important than every other academic activity.',
    },
    'B',
    'This statement integrates all three major ideas in the passage.'
  ),
  mk(
    45,
    5,
    'Which of the following is an unnecessary detail when summarising the passage?',
    {
      A: 'Active recall supports memory retrieval.',
      B: 'Spaced repetition strengthens retention.',
      C: 'The exact number of hours spent studying is not the sole determinant of success.',
      D: 'Students who sacrifice sleep excessively may experience reduced concentration.',
    },
    'D',
    'Although factually relevant, this is a specific supporting detail. A concise summary can capture the broader point that adequate rest supports effective learning.'
  ),

  // Passage 6 (Q46–50)
  mk(
    46,
    6,
    'Which option best summarises the first paragraph?',
    {
      A: 'Establishing a business guarantees employment and profitability.',
      B: 'Small businesses often fail because of inadequate planning and poor financial management.',
      C: 'Unemployment can only be solved through large industries.',
      D: 'Market research is unnecessary for small enterprises.',
    },
    'B',
    'The paragraph identifies inadequate research, underestimated costs and poor financial management as major causes of business failure.'
  ),
  mk(
    47,
    6,
    'Which statement best summarises the second paragraph?',
    {
      A: 'Successful entrepreneurs must understand customer needs and maintain sound financial management.',
      B: 'Business owners should spend their capital freely.',
      C: 'Customer satisfaction is irrelevant to business survival.',
      D: 'Financial records are useful only to large companies.',
    },
    'A',
    'It combines the two central requirements identified in the paragraph: customer understanding and financial discipline.'
  ),
  mk(
    48,
    6,
    'What is the main idea of the third paragraph?',
    {
      A: 'Businesses should maintain their original methods regardless of economic changes.',
      B: 'Innovation and adaptability are important for business survival.',
      C: 'Public acceptance guarantees permanent business success.',
      D: 'Economic conditions have no influence on business operations.',
    },
    'B',
    'The paragraph stresses the need for businesses to adapt and innovate as circumstances change.'
  ),
  mk(
    49,
    6,
    'Which option provides the best summary of the entire passage?',
    {
      A: 'Business success depends on adequate planning, financial discipline, customer understanding and adaptability.',
      B: 'Every small business eventually becomes profitable.',
      C: 'Entrepreneurs should concentrate exclusively on advertising.',
      D: 'Business survival depends entirely on government assistance.',
    },
    'A',
    'This option captures the central arguments across all three paragraphs.'
  ),
  mk(
    50,
    6,
    'Which of the following would be considered a redundant expression in a summary?',
    {
      A: 'Proper financial management.',
      B: 'Customer satisfaction.',
      C: 'Business adaptation.',
      D: 'Small businesses must plan properly and engage in adequate planning.',
    },
    'D',
    '"Plan properly" and "engage in adequate planning" communicate essentially the same idea, creating unnecessary repetition.'
  ),

  // Passage 7 (Q51–55)
  mk(
    51,
    7,
    'Which option best summarises the first paragraph?',
    {
      A: 'Public transportation is useful only to commercial drivers.',
      B: 'Public transportation facilitates economic and social activities in urban areas.',
      C: 'Urban transportation systems are unnecessary in developing economies.',
      D: 'The movement of goods is unrelated to transportation.',
    },
    'B',
    'The paragraph explains how transportation supports employment, education and commerce.'
  ),
  mk(
    52,
    7,
    'What is the central idea of the second paragraph?',
    {
      A: 'Private transportation is always cheaper than public transportation.',
      B: 'Inadequate transportation infrastructure creates congestion, safety problems and financial difficulties.',
      C: 'Road maintenance is unnecessary when traffic is heavy.',
      D: 'Poor transportation affects only vehicle owners.',
    },
    'B',
    'The paragraph identifies several consequences of inadequate transportation infrastructure.'
  ),
  mk(
    53,
    7,
    'Which option best summarises the final paragraph?',
    {
      A: 'Transportation problems can be addressed through coordinated investment, planning and maintenance.',
      B: 'Governments should abandon railway development.',
      C: 'Existing roads should be replaced without proper planning.',
      D: 'Urban planning has no relationship with transportation.',
    },
    'A',
    'The statement captures all the major solutions proposed by the author.'
  ),
  mk(
    54,
    7,
    'Which is the best overall summary of the passage?',
    {
      A: 'Urban development depends exclusively on private transportation.',
      B: 'Efficient public transportation supports urban development, but its effectiveness requires adequate infrastructure, investment and maintenance.',
      C: 'Traffic congestion is the only problem associated with transportation.',
      D: 'Railway systems are more important than every other form of transportation.',
    },
    'B',
    'This option incorporates the importance of transportation, its challenges and the proposed solutions.'
  ),
  mk(
    55,
    7,
    'Which of the following details should ordinarily be omitted from a concise summary of the passage?',
    {
      A: 'Public transportation facilitates access to workplaces.',
      B: 'Poor roads can contribute to accidents.',
      C: 'Students use transportation to reach educational institutions.',
      D: 'The passage gives examples of several categories of road users.',
    },
    'D',
    'Listing specific examples of beneficiaries may be unnecessary when their broader importance can be expressed collectively.'
  ),

  // Passage 8 (Q56–60)
  mk(
    56,
    8,
    'What is the central argument of the first paragraph?',
    {
      A: 'Universities should stop admitting students.',
      B: 'Expanding access to higher education must be supported by adequate institutional resources.',
      C: 'Higher education is unnecessary for economic development.',
      D: 'Universities should prioritise accommodation over teaching.',
    },
    'B',
    'The paragraph identifies the problem created when student enrolment increases without a corresponding increase in resources.'
  ),
  mk(
    57,
    8,
    'Which of the following is a consequence of inadequate institutional resources?',
    {
      A: 'Improved individual attention.',
      B: 'Reduced classroom congestion.',
      C: 'Compromised learning experiences.',
      D: 'Automatic improvement in academic standards.',
    },
    'C',
    'The second paragraph directly identifies compromised learning experiences as a consequence.'
  ),
  mk(
    58,
    8,
    'The expression "proportionately" means ______.',
    {
      A: 'without any relationship.',
      B: 'in a corresponding or balanced ratio.',
      C: 'at an unpredictable time.',
      D: 'without consideration.',
    },
    'B',
    'Proportionately means in a way that corresponds appropriately to another quantity or change.'
  ),
  mk(
    59,
    8,
    "Which statement best captures the author's recommendation?",
    {
      A: 'Universities should increase admission numbers regardless of available facilities.',
      B: 'Educational expansion should be matched by investment in institutional capacity.',
      C: 'Lecturers should stop providing individual attention.',
      D: 'Laboratory facilities should be reserved exclusively for postgraduate students.',
    },
    'B',
    'The final paragraph explicitly recommends corresponding investment in infrastructure, personnel and learning resources.'
  ),
  mk(
    60,
    8,
    'Which of the following best summarises the passage?',
    {
      A: 'Increasing university enrolment is beneficial only when supported by adequate infrastructure, personnel and learning resources.',
      B: 'University admission should be restricted to a small number of students.',
      C: 'Institutional resources have little influence on academic performance.',
      D: 'Overcrowded classrooms are unavoidable in higher education.',
    },
    'A',
    'This captures the central argument without introducing an extreme position that the author did not express.'
  ),

  // Section D: Advanced inference, tone, purpose and contextual meaning — Passage 9 (Q61–70)
  mk(
    61,
    9,
    'What distinction does the author make between authority and leadership?',
    {
      A: 'Authority is always more effective than leadership.',
      B: 'Holding a position of authority does not automatically make someone an effective leader.',
      C: 'Leadership is exclusively determined by professional qualifications.',
      D: 'Authority and leadership have exactly the same meaning.',
    },
    'B',
    'The first paragraph explicitly argues that occupying a senior position does not guarantee effective leadership.'
  ),
  mk(
    62,
    9,
    'According to the passage, an effective leader should ______.',
    {
      A: 'discourage contributions from subordinates.',
      B: 'issue instructions without explanation.',
      C: 'inspire confidence and recognise the contributions of others.',
      D: 'avoid accepting responsibility for decisions.',
    },
    'C',
    'These qualities are directly identified in the second paragraph.'
  ),
  mk(
    63,
    9,
    'The expression "interpret disagreement as disloyalty" suggests that some leaders ______.',
    {
      A: 'welcome criticism from everyone.',
      B: 'regard opposing opinions as signs of betrayal.',
      C: 'encourage independent thinking.',
      D: 'deliberately invite criticism.',
    },
    'B',
    'The expression describes leaders who wrongly associate disagreement with a lack of loyalty.'
  ),
  mk(
    64,
    9,
    'Why do some leaders surround themselves with individuals who merely endorse their opinions?',
    {
      A: 'To obtain a wider range of perspectives.',
      B: 'To eliminate the possibility of making mistakes.',
      C: 'Because they mistake agreement for loyalty and avoid criticism.',
      D: 'Because they are interested in independent evaluation.',
    },
    'C',
    'The passage criticises leaders who prefer unquestioning agreement instead of valuable criticism.'
  ),
  mk(
    65,
    9,
    'The word "thereby" in the third paragraph means ______.',
    {
      A: 'nevertheless.',
      B: 'by that means or as a result.',
      C: 'previously.',
      D: 'alternatively.',
    },
    'B',
    'Thereby introduces the consequence of the preceding action.'
  ),
  mk(
    66,
    9,
    'What is implied by the phrase "an appearance of harmony"?',
    {
      A: 'Genuine agreement exists among all members.',
      B: 'There may be outward agreement despite hidden organisational problems.',
      C: 'Every disagreement has been resolved.',
      D: 'The organisation has achieved complete success.',
    },
    'B',
    'The author suggests that apparent unity may conceal weaknesses and the absence of constructive criticism.'
  ),
  mk(
    67,
    9,
    "Which of the following best describes the author's tone?",
    {
      A: 'Admiring and celebratory.',
      B: 'Critical and instructive.',
      C: 'Humorous and entertaining.',
      D: 'Apathetic and indifferent.',
    },
    'B',
    'The author criticises ineffective leadership while explaining the qualities of effective leadership.'
  ),
  mk(
    68,
    9,
    'What does the author consider an important quality of true leadership?',
    {
      A: 'Avoiding accountability.',
      B: 'Demanding unquestioning obedience.',
      C: 'Accepting constructive disagreement.',
      D: 'Seeking personal recognition above collective progress.',
    },
    'C',
    'The final paragraph explicitly identifies the willingness to accommodate constructive disagreement as an essential leadership quality.'
  ),
  mk(
    69,
    9,
    'Which of the following can be inferred from the passage?',
    {
      A: 'Organisations benefit when leaders encourage honest criticism.',
      B: 'All individuals in senior positions are ineffective.',
      C: 'Employees should always oppose their leaders.',
      D: 'Personal recognition is the primary objective of leadership.',
    },
    'A',
    'The passage indicates that constructive criticism improves decision-making and exposes weaknesses.'
  ),
  mk(
    70,
    9,
    'Which title best represents the passage?',
    {
      A: 'Authority as the Foundation of Absolute Control.',
      B: 'Leadership Beyond Position and Authority.',
      C: 'The Elimination of Disagreement in Organisations.',
      D: 'Why Subordinates Should Avoid Criticism.',
    },
    'B',
    'The passage examines leadership as a quality that goes beyond occupying an authoritative position.'
  ),

  // Passage 10 (Q71–80)
  mk(
    71,
    10,
    'What is the central message of the passage?',
    {
      A: 'Scientific findings should never be questioned.',
      B: 'Scientific progress depends on reliable methods, transparency and continuous evaluation.',
      C: 'Scientific research is useful only when it produces immediate commercial benefits.',
      D: 'Previously established scientific explanations should never be revised.',
    },
    'B',
    'The entire passage emphasises the importance of scientific integrity and continuous examination of research findings.'
  ),
  mk(
    72,
    10,
    'Why should scientific findings not automatically be generalised?',
    {
      A: 'Every scientific study is deliberately misleading.',
      B: 'Findings obtained under particular conditions may not apply universally.',
      C: 'Scientific research is unrelated to practical problems.',
      D: 'Researchers are incapable of collecting reliable information.',
    },
    'B',
    'The second paragraph explains that findings from one population or environment may not apply to other circumstances.'
  ),
  mk(
    73,
    10,
    'The expression "methodological rigour" means ______.',
    {
      A: 'strict adherence to careful and reliable research procedures.',
      B: 'deliberate avoidance of scientific experimentation.',
      C: 'the use of complicated vocabulary in research.',
      D: 'the rejection of previously established knowledge.',
    },
    'A',
    'Methodological rigour refers to the strictness, accuracy and reliability of research methods.'
  ),
  mk(
    74,
    10,
    'According to the passage, researchers undermine public confidence when they ______.',
    {
      A: 'publish their research methods.',
      B: 'acknowledge the limitations of their studies.',
      C: 'manipulate data to support predetermined conclusions.',
      D: 'revise their conclusions when new evidence emerges.',
    },
    'C',
    'Manipulating data and concealing unfavourable findings violate scientific integrity.'
  ),
  mk(
    75,
    10,
    "What is the author's attitude towards the revision of scientific explanations?",
    {
      A: 'Hostile.',
      B: 'Supportive.',
      C: 'Indifferent.',
      D: 'Suspicious.',
    },
    'B',
    'The author regards revising conclusions in response to stronger evidence as an essential part of scientific progress.'
  ),
  mk(
    76,
    10,
    'The word "unfavourable" in the third paragraph means ______.',
    {
      A: 'advantageous.',
      B: 'undesirable.',
      C: 'convincing.',
      D: 'predictable.',
    },
    'B',
    'Unfavourable findings are results that do not support the expected or preferred conclusion.'
  ),
  mk(
    77,
    10,
    'Which of the following can be inferred from the passage?',
    {
      A: 'Scientific knowledge is permanent and unchangeable.',
      B: "A researcher's credibility increases when limitations are honestly acknowledged.",
      C: 'Research conclusions should be determined before experiments begin.',
      D: 'All scientific studies must produce identical results.',
    },
    'B',
    'Transparency and acknowledgement of methodological limitations are presented as foundations of credible research.'
  ),
  mk(
    78,
    10,
    'What does the expression "predetermined conclusions" imply?',
    {
      A: 'Conclusions formed before examining the relevant evidence.',
      B: 'Conclusions reached after independent verification.',
      C: 'Conclusions that are universally accepted.',
      D: 'Conclusions that have been rejected by researchers.',
    },
    'A',
    'Predetermined conclusions are decisions or findings established in advance rather than derived objectively from evidence.'
  ),
  mk(
    79,
    10,
    "Which statement best expresses the author's purpose?",
    {
      A: 'To discourage people from conducting scientific research.',
      B: 'To explain why scientific integrity and critical evaluation are essential to credible research.',
      C: 'To demonstrate that scientific discoveries are always inaccurate.',
      D: 'To argue that research should be limited to laboratory experiments.',
    },
    'B',
    'The author explains the principles that make scientific research trustworthy and useful.'
  ),
  mk(
    80,
    10,
    'Which of the following best captures the final paragraph?',
    {
      A: 'Scientific progress depends exclusively on the discovery of new medicines.',
      B: 'Scientific advancement requires honest research, sound methodology and openness to new evidence.',
      C: 'Researchers should avoid changing previously published conclusions.',
      D: 'Methodological procedures are less important than public acceptance.',
    },
    'B',
    'The option combines the three major qualities identified in the concluding paragraph.'
  ),

  // Section E: Difficult summary techniques and comprehension traps — Passage 11 (Q81–90)
  mk(
    81,
    11,
    'What is the principal argument of the passage?',
    {
      A: 'Online education is entirely superior to conventional education.',
      B: 'Online learning offers advantages but may be more effective when combined with conventional instruction.',
      C: 'Conventional education should be abolished.',
      D: 'Digital learning is suitable only for theoretical subjects.',
    },
    'B',
    'The author recognises the advantages and limitations of online learning and recommends a blended approach.'
  ),
  mk(
    82,
    11,
    'Which of the following is identified as a challenge of online learning?',
    {
      A: 'Excessive access to physical classrooms.',
      B: 'Inadequate access to electronic devices.',
      C: 'The complete absence of recorded materials.',
      D: 'The inability to access any instructor.',
    },
    'B',
    'The second paragraph explicitly mentions inadequate access to electronic devices.'
  ),
  mk(
    83,
    11,
    'The word "replicated" means ______.',
    {
      A: 'reproduced or imitated.',
      B: 'permanently destroyed.',
      C: 'deliberately concealed.',
      D: 'completely misunderstood.',
    },
    'A',
    'Replicated means reproduced or recreated. The passage argues that some practical experiences cannot be fully recreated online.'
  ),
  mk(
    84,
    11,
    'What does the author mean by a "blended approach"?',
    {
      A: 'Completely replacing lecturers with technology.',
      B: 'Combining online resources with face-to-face instruction.',
      C: 'Teaching students exclusively through recorded lectures.',
      D: 'Abandoning practical demonstrations.',
    },
    'B',
    'The final paragraph defines the approach as combining digital resources and physical instruction.'
  ),
  mk(
    85,
    11,
    'Which of the following is implied by the passage?',
    {
      A: 'Every student learns more effectively online.',
      B: 'The suitability of online learning may depend on the nature of the discipline.',
      C: 'Practical disciplines do not require supervision.',
      D: 'Physical classrooms are no longer useful.',
    },
    'B',
    'The author notes that some practical disciplines require physical demonstrations and supervised activities.'
  ),
  mk(
    86,
    11,
    "The author's tone is best described as ______.",
    {
      A: 'balanced and evaluative.',
      B: 'hostile and dismissive.',
      C: 'excessively enthusiastic.',
      D: 'sarcastic and humorous.',
    },
    'A',
    'The author considers both the advantages and disadvantages of online education.'
  ),
  mk(
    87,
    11,
    'Which option best summarises the first paragraph?',
    {
      A: 'Online learning expands educational access through remote lectures and digital materials.',
      B: 'Online education eliminates the need for instructors.',
      C: 'Students can only learn effectively in physical classrooms.',
      D: 'Remote education is unavailable to individuals outside universities.',
    },
    'A',
    "This captures the paragraph's central point without listing every individual benefit."
  ),
  mk(
    88,
    11,
    'Which option best summarises the second paragraph?',
    {
      A: 'Online learning is completely ineffective because students lack motivation.',
      B: 'Online learning faces technological, motivational and practical limitations.',
      C: 'Electronic devices are the only requirements for successful learning.',
      D: 'Practical disciplines should never be taught online.',
    },
    'B',
    'This combines the major limitations discussed in the paragraph without exaggerating them.'
  ),
  mk(
    89,
    11,
    'Which of the following would be an inappropriate conclusion based on the passage?',
    {
      A: 'Digital learning can increase educational accessibility.',
      B: 'Some subjects require physical supervision.',
      C: 'A combination of learning approaches may be beneficial.',
      D: 'Online education should completely replace conventional education.',
    },
    'D',
    'The author explicitly rejects the idea that online learning should necessarily replace conventional education.'
  ),
  mk(
    90,
    11,
    'Which statement best summarises the entire passage?',
    {
      A: 'Online learning is ineffective and should be discontinued.',
      B: 'Conventional learning is the only acceptable educational method.',
      C: 'Online learning improves accessibility but has limitations that make blended education a potentially more balanced approach.',
      D: 'Students should be allowed to choose their preferred method without considering educational requirements.',
    },
    'C',
    'The statement captures the advantages, limitations and recommendation presented in the passage.'
  ),

  // Passage 12 (Q91–100)
  mk(
    91,
    12,
    'What is the central theme of the passage?',
    {
      A: 'Modernisation requires the abandonment of cultural traditions.',
      B: 'Cultural preservation and modernisation can coexist through thoughtful evaluation.',
      C: 'All inherited cultural practices must be retained.',
      D: 'Scientific advancement destroys cultural identity.',
    },
    'B',
    'The author argues that societies can preserve valuable cultural elements while embracing beneficial innovations.'
  ),
  mk(
    92,
    12,
    'According to the passage, cultural preservation should not involve ______.',
    {
      A: 'protecting valuable historical experiences.',
      B: 'preserving languages.',
      C: 'unquestioningly retaining every inherited practice.',
      D: 'maintaining collective identity.',
    },
    'C',
    'The second paragraph explicitly rejects the uncritical preservation of every tradition.'
  ),
  mk(
    93,
    12,
    'The word "contradict" as used in the passage means ______.',
    {
      A: 'support.',
      B: 'oppose or be incompatible with.',
      C: 'improve.',
      D: 'reproduce.',
    },
    'B',
    'Contradict means conflict with or be inconsistent with something.'
  ),
  mk(
    94,
    12,
    'What does the expression "critical reconsideration" imply?',
    {
      A: 'Rejecting all traditional practices immediately.',
      B: 'Examining inherited practices carefully before deciding whether they should continue.',
      C: 'Preserving traditions without examination.',
      D: 'Replacing cultural practices with foreign alternatives.',
    },
    'B',
    'Critical reconsideration involves evaluating a practice thoughtfully rather than accepting it automatically.'
  ),
  mk(
    95,
    12,
    'Which of the following can be inferred from the passage?',
    {
      A: 'Every cultural practice is beneficial to society.',
      B: 'Cultural identity can be preserved without rejecting technological progress.',
      C: 'Modernisation requires the elimination of historical knowledge.',
      D: 'Cultural preservation and human rights are always incompatible.',
    },
    'B',
    'The author explicitly maintains that cultural identity and scientific progress can coexist.'
  ),
  mk(
    96,
    12,
    "The author's attitude towards cultural traditions is ______.",
    {
      A: 'entirely dismissive.',
      B: 'unconditionally supportive.',
      C: 'appreciative but critical.',
      D: 'hostile and antagonistic.',
    },
    'C',
    'The author values cultural heritage but insists that harmful practices should be reconsidered.'
  ),
  mk(
    97,
    12,
    'What does "continuity and change" refer to in the passage?',
    {
      A: 'Maintaining valuable cultural elements while adapting to new developments.',
      B: 'Preserving every tradition regardless of its consequences.',
      C: 'Abandoning history in favour of technological advancement.',
      D: 'Preventing society from undergoing any transformation.',
    },
    'A',
    'Continuity represents preservation, while change represents adaptation and improvement.'
  ),
  mk(
    98,
    12,
    "Which of the following best expresses the author's purpose?",
    {
      A: 'To encourage the rejection of all inherited traditions.',
      B: 'To explain the need to balance cultural preservation with social progress.',
      C: 'To establish that technology is harmful to cultural identity.',
      D: 'To argue that traditional societies should reject scientific research.',
    },
    'B',
    'The passage advocates a balanced relationship between cultural heritage and modern development.'
  ),
  mk(
    99,
    12,
    'Which of the following would be the most suitable summary of the second paragraph?',
    {
      A: 'Every inherited practice deserves permanent protection.',
      B: 'Cultural practices should be evaluated because some may conflict with contemporary social values.',
      C: 'Traditional practices are necessarily harmful to society.',
      D: 'Human dignity is unrelated to cultural preservation.',
    },
    'B',
    'The paragraph stresses the importance of distinguishing valuable traditions from harmful ones.'
  ),
  mk(
    100,
    12,
    'Which title best captures the entire passage?',
    {
      A: 'The Destruction of Traditional Societies.',
      B: 'Cultural Heritage Against Scientific Advancement.',
      C: 'Balancing Cultural Preservation and Modernisation.',
      D: 'Why Every Traditional Practice Must Be Abandoned.',
    },
    'C',
    "This title accurately represents the passage's central argument: preserving cultural identity while embracing beneficial social and technological change."
  ),
];
