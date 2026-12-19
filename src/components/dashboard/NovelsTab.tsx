/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  BookOpen,
  Users,
  CheckCircle2,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Play,
  Layers,
  Search,
  Quote,
} from 'lucide-react';
import {
  JAMB_NOVELS,
  NOVEL_EXAM_QUESTIONS,
  NovelDetails,
} from '../../data/jambNovelsData';

interface NovelsTabProps {
  onLaunchTest: (title: string, type: string, subject?: string, year?: number) => void;
  showToast: (msg: string) => void;
}

export const NovelsTab: React.FC<NovelsTabProps> = ({ onLaunchTest, showToast }) => {
  const [selectedNovelId] = useState<string>(JAMB_NOVELS[0]?.id || '');
  const [activeSection, setActiveSection] = useState<'summary' | 'characters' | 'chapters' | null>(null);
  const [selectedChapterNum, setSelectedChapterNum] = useState<number>(1);
  const [searchCharacter, setSearchCharacter] = useState<string>('');
  const [showChapters, setShowChapters] = useState<boolean>(false);

  const activeNovel: NovelDetails | null =
    JAMB_NOVELS.find((n) => n.id === selectedNovelId) || JAMB_NOVELS[0] || null;

  const characters = activeNovel?.characters || [];
  const chapters = activeNovel?.chapters || [];

  const filteredCharacters = characters.filter((c) => {
    const q = searchCharacter.trim().toLowerCase();
    if (!q) return true;
    return (
      c.name.toLowerCase().includes(q) ||
      (c.role || '').toLowerCase().includes(q) ||
      (c.group || '').toLowerCase().includes(q) ||
      c.description.toLowerCase().includes(q)
    );
  });

  const groupedCharacters = filteredCharacters.reduce<{ group: string; items: typeof filteredCharacters }[]>(
    (acc, char) => {
      const groupName = char.group || 'Characters';
      const existing = acc.find((g) => g.group === groupName);
      if (existing) {
        existing.items.push(char);
      } else {
        acc.push({ group: groupName, items: [char] });
      }
      return acc;
    },
    []
  );

  const activeChapter =
    chapters.find((c) => c.chapterNumber === selectedChapterNum) ||
    chapters[0] ||
    null;

  const handlePracticeNovelCbt = () => {
    if (!activeNovel || NOVEL_EXAM_QUESTIONS.length === 0) {
      showToast('No prescribed novel questions are currently in the question bank.');
      return;
    }
    onLaunchTest(`${activeNovel.title} CBT Examination`, 'novel', activeNovel.title);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner: Green Horizontal Hero */}
      <div className="relative rounded-2xl overflow-hidden p-5 sm:p-6 bg-gradient-to-r from-[#047857] via-[#059669] to-[#065f46] text-white shadow-xs border border-emerald-600/40">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-900/70 text-emerald-200 border border-emerald-400/30">
              <BookOpen className="w-3.5 h-3.5" />
              <span>Official JAMB UTME Prescribed Novel</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
              {activeNovel
                ? `Master ${activeNovel.title} & Characters`
                : 'Prescribed UTME Novel Study Guide'}
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={handlePracticeNovelCbt}
              className="px-4 py-2.5 bg-white hover:bg-emerald-50 text-emerald-900 font-extrabold text-xs rounded-xl shadow-xs flex items-center gap-2 transition-all cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-emerald-900" />
              <span>
                {activeNovel
                  ? `Practice ${activeNovel.title} CBT`
                  : 'Practice Prescribed Novel CBT'}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Stacked Section Buttons */}
      <div className="flex flex-col gap-2">
        {[
          { id: 'summary' as const, label: 'Overview', icon: Layers },
          { id: 'characters' as const, label: `Major Characters (${characters.length})`, icon: Users },
          { id: 'chapters' as const, label: `Chapter Summaries (${chapters.length})`, icon: BookOpen },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeSection === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setActiveSection((prev) => (prev === tab.id ? null : tab.id));
                setShowChapters(false);
              }}
              className={`w-full px-4 py-3 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-between transition-all cursor-pointer border ${
                isActive
                  ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-900 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800 shadow-2xs'
                  : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-800 hover:bg-slate-50 dark:hover:bg-slate-800/60'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{tab.label}</span>
              </span>
              <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? 'rotate-90 text-emerald-700 dark:text-emerald-300' : 'opacity-60'}`} />
            </button>
          );
        })}
      </div>

      {/* SECTION 1: Overview */}
      {activeSection === 'summary' && (
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-2">
          <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
            Synopsis &amp; Core Plot
          </h4>
          {activeNovel ? (
            <div className="space-y-3">
              {activeNovel.overview.split('\n\n').map((para, idx, arr) => (
                <p
                  key={idx}
                  className={`text-sm text-slate-700 dark:text-slate-300 leading-relaxed ${
                    idx === arr.length - 1 && para.startsWith('In essence,')
                      ? 'font-semibold text-slate-900 dark:text-white pt-1'
                      : 'font-normal'
                  }`}
                >
                  {para}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-normal">
              No prescribed novel synopsis is currently loaded. Add a new UTME novel to view its overview, central themes, and setting here.
            </p>
          )}
        </div>
      )}

      {/* SECTION 2: Major Characters */}
      {activeSection === 'characters' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-200 dark:border-slate-800">
            <div>
              <h3 className="text-base font-black text-slate-900 dark:text-white">
                {activeNovel
                  ? `Major Characters & Roles in “${activeNovel.title}”`
                  : 'Major Characters & Roles'}
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Detailed personality, pivotal actions, and specific JAMB exam significance for each character.
              </p>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchCharacter}
                onChange={(e) => setSearchCharacter(e.target.value)}
                placeholder="Search character name..."
                className="w-full pl-9 pr-3 py-1.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {filteredCharacters.length > 0 ? (
            <div className="space-y-6">
              {groupedCharacters.map(({ group, items }) => (
                <section key={group} className="space-y-3">
                  <div className="flex items-center justify-between gap-2 px-1 pb-1.5 border-b border-emerald-200 dark:border-emerald-900/60">
                    <h4 className="text-sm sm:text-base font-black text-emerald-900 dark:text-emerald-200 tracking-tight">
                      {group}
                    </h4>
                    <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 px-2.5 py-0.5 rounded-full border border-emerald-200/80 dark:border-emerald-800/60">
                      {items.length} {items.length === 1 ? 'Character' : 'Characters'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                    {items.map((char) => (
                      <div
                        key={`${char.number ?? ''}-${char.name}`}
                        className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-2.5 flex flex-col justify-between hover:border-emerald-300 dark:hover:border-emerald-700 transition-all"
                      >
                        <div className="space-y-2">
                          <div className="flex items-start gap-2.5">
                            {typeof char.number === 'number' && (
                              <span className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950/70 text-emerald-800 dark:text-emerald-300 text-xs font-black flex items-center justify-center shrink-0 mt-0.5 border border-emerald-200 dark:border-emerald-800/70">
                                {char.number}
                              </span>
                            )}
                            <div className="min-w-0">
                              <h5 className="text-sm sm:text-base font-black text-slate-900 dark:text-white leading-snug">
                                {char.name}
                              </h5>
                              {char.role && (
                                <span className="inline-block mt-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                                  {char.role}
                                </span>
                              )}
                            </div>
                          </div>

                          <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
                            {char.description}
                          </p>

                          {char.keyActions && char.keyActions.length > 0 && (
                            <div>
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-1">
                                Pivotal Actions in the Novel:
                              </span>
                              <ul className="space-y-1">
                                {char.keyActions.map((act, i) => (
                                  <li key={i} className="text-xs text-slate-700 dark:text-slate-300 flex items-start gap-2">
                                    <span className="text-emerald-600 font-bold shrink-0">•</span>
                                    <span>{act}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>

                        {char.examSignificance && (
                          <div className="pt-3 border-t border-slate-100 dark:border-slate-800 bg-emerald-50/40 dark:bg-emerald-950/20 p-2.5 rounded-xl border border-emerald-100 dark:border-emerald-900/30">
                            <span className="text-[10px] font-bold text-emerald-800 dark:text-emerald-300 uppercase tracking-wide block">
                              JAMB Exam Tip:
                            </span>
                            <p className="text-[11px] text-emerald-900 dark:text-emerald-200 leading-snug mt-0.5">
                              {char.examSignificance}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
              {characters.length === 0
                ? 'No character profiles are currently loaded.'
                : 'No character matches your search query.'}
            </div>
          )}

          {/* Quick Character Relationship Guide */}
          {!searchCharacter.trim() &&
            activeNovel?.characterRelationshipGuide &&
            activeNovel.characterRelationshipGuide.length > 0 && (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3">
                <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight">
                  Quick character relationship guide
                </h4>
                <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                  <table className="w-full text-left text-xs sm:text-sm border-collapse">
                    <thead>
                      <tr className="bg-emerald-50 dark:bg-emerald-950/60 border-b border-slate-200 dark:border-slate-700">
                        <th className="py-2.5 px-4 font-bold text-emerald-900 dark:text-emerald-200">
                          Character
                        </th>
                        <th className="py-2.5 px-4 font-bold text-emerald-900 dark:text-emerald-200">
                          Relationship to Ade
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                      {activeNovel.characterRelationshipGuide.map((row) => (
                        <tr
                          key={row.character}
                          className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors"
                        >
                          <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                            {row.character}
                          </td>
                          <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300">
                            {row.relationship}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          {/* Important Observation */}
          {!searchCharacter.trim() && activeNovel?.characterObservations && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3">
              <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight">
                Important observation
              </h4>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                {activeNovel.characterObservations.intro}
              </p>
              <ul className="space-y-2 pl-1">
                {activeNovel.characterObservations.themes.map((t) => (
                  <li
                    key={t.label}
                    className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2 leading-relaxed"
                  >
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">•</span>
                    <span>
                      <strong className="text-slate-900 dark:text-white">{t.label}</strong> {t.detail}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs sm:text-[13px] text-slate-600 dark:text-slate-400 italic leading-relaxed">
                <strong className="not-italic text-slate-800 dark:text-slate-200">Note:</strong>{' '}
                {activeNovel.characterObservations.note}
              </p>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: Chapter-by-Chapter Summaries */}
      {activeSection === 'chapters' && (
        <div className="space-y-4">
          {showChapters && chapters.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-2xs space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Chapter Directory ({chapters.length} Chapters)
                </h4>
                <button
                  type="button"
                  onClick={() => setShowChapters(false)}
                  className="text-xs font-bold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                >
                  Close
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                {chapters.map((ch) => {
                  const isSelected = selectedChapterNum === ch.chapterNumber;
                  return (
                    <button
                      key={ch.chapterNumber}
                      type="button"
                      onClick={() => {
                        setSelectedChapterNum(ch.chapterNumber);
                        setShowChapters(false);
                      }}
                      className={`p-3 rounded-xl text-left flex items-center justify-between text-xs transition-all cursor-pointer ${
                        isSelected
                          ? 'bg-emerald-700 text-white font-bold shadow-xs'
                          : 'bg-slate-50 dark:bg-slate-800/60 hover:bg-emerald-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                      }`}
                    >
                      <div className="min-w-0 pr-2">
                        <span className="font-bold block">
                          Chapter {ch.chapterNumber}
                        </span>
                        <span className="truncate block opacity-90 text-[11px]">
                          {ch.title}
                        </span>
                      </div>
                      <ChevronRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Chapter Content Canvas */}
          {activeChapter ? (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-2xs space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
                <div>
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded">
                    Chapter {activeChapter.chapterNumber} of {chapters.length}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 dark:text-white mt-1">
                    {activeChapter.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setShowChapters((prev) => !prev)}
                  aria-expanded={showChapters}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer flex items-center gap-1.5 border shrink-0 ${
                    showChapters
                      ? 'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-200 border-emerald-300 dark:border-emerald-800'
                      : 'bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>{showChapters ? 'Hide Chapters' : 'View Chapters'}</span>
                  {showChapters ? (
                    <ChevronUp className="w-3.5 h-3.5" />
                  ) : (
                    <ChevronDown className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>

              <div>
                <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2.5">
                  Detailed Chapter Summary:
                </h4>
                <div className="space-y-3">
                  {activeChapter.summary.split('\n\n').map((block, idx) => {
                    const lines = block.split('\n').filter((line) => line.trim().length > 0);
                    const isBulletList = lines.length > 0 && lines.every((line) => line.trim().startsWith('- '));
                    if (isBulletList) {
                      return (
                        <ul
                          key={idx}
                          className="space-y-1.5 pl-4 text-sm text-slate-700 dark:text-slate-300"
                        >
                          {lines.map((line, lineIdx) => (
                            <li key={lineIdx} className="flex items-start gap-2 leading-relaxed">
                              <span className="text-emerald-600 dark:text-emerald-400 font-bold shrink-0">•</span>
                              <span>{line.trim().slice(2)}</span>
                            </li>
                          ))}
                        </ul>
                      );
                    }
                    return (
                      <p
                        key={idx}
                        className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-normal"
                      >
                        {block}
                      </p>
                    );
                  })}
                </div>
              </div>

              {activeChapter.mainLesson && (
                <div className="p-3.5 bg-emerald-50/70 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/50">
                  <p className="text-xs sm:text-sm text-emerald-900 dark:text-emerald-200 leading-relaxed">
                    <strong className="font-black">Main lesson:</strong> {activeChapter.mainLesson}
                  </p>
                </div>
              )}

              {activeChapter.keyEvents && activeChapter.keyEvents.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Key Plot Events to Remember for UTME:
                  </h4>
                  <div className="space-y-2">
                    {activeChapter.keyEvents.map((evt, i) => (
                      <div
                        key={i}
                        className="p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 flex items-start gap-2.5 text-xs text-slate-800 dark:text-slate-200"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{evt}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Vital Quotes from Chapter */}
              {activeChapter.vitalExamQuotes && activeChapter.vitalExamQuotes.length > 0 && (
                <div>
                  <h4 className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-2">
                    Key Character Quote &amp; Context:
                  </h4>
                  <div className="space-y-2.5">
                    {activeChapter.vitalExamQuotes.map((vq, i) => (
                      <div
                        key={i}
                        className="p-3.5 bg-emerald-50/60 dark:bg-emerald-950/30 rounded-xl border border-emerald-200 dark:border-emerald-800/50 space-y-1.5"
                      >
                        <div className="flex items-center gap-2 text-emerald-800 dark:text-emerald-300 font-bold text-xs">
                          <Quote className="w-3.5 h-3.5" />
                          <span>&ldquo;{vq.quote}&rdquo;</span>
                        </div>
                        <div className="text-[11px] text-slate-600 dark:text-slate-400 pl-5">
                          — Spoken by <strong className="text-slate-900 dark:text-white">{vq.speaker}</strong> ({vq.context})
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                <button
                  disabled={selectedChapterNum <= 1}
                  onClick={() => setSelectedChapterNum((prev) => Math.max(1, prev - 1))}
                  className="px-3.5 py-1.5 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-300 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  ← Previous Chapter
                </button>
                <button
                  disabled={selectedChapterNum >= chapters.length}
                  onClick={() => setSelectedChapterNum((prev) => Math.min(chapters.length, prev + 1))}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-bold disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Next Chapter →
                </button>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 text-center text-xs text-slate-500 dark:text-slate-400">
              No chapter summaries are currently loaded.
            </div>
          )}

          {/* Summary of all 11 chapters at a glance */}
          {activeNovel?.chapterSummaryTable && activeNovel.chapterSummaryTable.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3">
              <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight">
                Summary of all {activeNovel.chapterSummaryTable.length} chapters at a glance
              </h4>
              <div className="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-700">
                <table className="w-full text-left text-xs sm:text-sm border-collapse">
                  <thead>
                    <tr className="bg-emerald-50 dark:bg-emerald-950/60 border-b border-slate-200 dark:border-slate-700">
                      <th className="py-2.5 px-4 font-bold text-emerald-900 dark:text-emerald-200 whitespace-nowrap">
                        Chapter
                      </th>
                      <th className="py-2.5 px-4 font-bold text-emerald-900 dark:text-emerald-200 whitespace-nowrap">
                        Title
                      </th>
                      <th className="py-2.5 px-4 font-bold text-emerald-900 dark:text-emerald-200">
                        Central Event
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {activeNovel.chapterSummaryTable.map((row) => {
                      const isCurrent = selectedChapterNum === row.chapter;
                      return (
                        <tr
                          key={row.chapter}
                          onClick={() => setSelectedChapterNum(row.chapter)}
                          className={`cursor-pointer transition-colors ${
                            isCurrent
                              ? 'bg-emerald-50/70 dark:bg-emerald-950/30'
                              : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                          }`}
                        >
                          <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                            {row.chapter}
                          </td>
                          <td className="py-2.5 px-4 font-semibold text-slate-900 dark:text-white whitespace-nowrap">
                            {row.title}
                          </td>
                          <td className="py-2.5 px-4 text-slate-700 dark:text-slate-300">
                            {row.centralEvent}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* Major themes from the entire novel */}
          {activeNovel?.majorThemesList && activeNovel.majorThemesList.length > 0 && (
            <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 shadow-2xs space-y-3">
              <h4 className="text-sm sm:text-base font-black text-slate-900 dark:text-white tracking-tight">
                Major themes from the entire novel
              </h4>
              <ol className="space-y-2">
                {activeNovel.majorThemesList.map((theme, idx) => (
                  <li
                    key={theme.title}
                    className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 flex items-start gap-2.5 leading-relaxed"
                  >
                    <span className="font-bold text-emerald-700 dark:text-emerald-400 shrink-0 w-5 text-right">
                      {idx + 1}.
                    </span>
                    <span>
                      <strong className="text-slate-900 dark:text-white">{theme.title}</strong> {theme.detail}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* The central message of the novel */}
          {activeNovel?.centralMessage && (
            <div className="bg-emerald-50/70 dark:bg-emerald-950/30 rounded-2xl border border-emerald-200 dark:border-emerald-800/60 p-5 shadow-2xs space-y-2">
              <h4 className="text-sm sm:text-base font-black text-emerald-900 dark:text-emerald-200 tracking-tight">
                The central message of the novel
              </h4>
              <p className="text-xs sm:text-sm text-emerald-950 dark:text-emerald-100 leading-relaxed">
                {activeNovel.centralMessage}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
