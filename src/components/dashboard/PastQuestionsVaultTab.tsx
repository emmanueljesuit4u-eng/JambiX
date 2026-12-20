/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 *
 * Topic By Topic Drills Tab
 * 2-tab flow:
 * 1. Subjects tab: student picks any of the 26 accredited UTME subjects.
 * 2. Topics tab: opens automatically after selecting a subject, showing the full list
 *    of topics under that subject. Clicking any topic launches the JAMB CBT TOPIC DRILLS
 *    popup (100 Qs / 45 mins or 50 Qs / 25 mins). Questions are never displayed outside a test.
 */

import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  BookMarked,
  ChevronRight,
  ChevronLeft,
  Layers,
  ListChecks,
} from 'lucide-react';
import {
  SUBJECT_CONFIGS,
  SubjectKey,
} from '../../data/verifiedTextbooks';
import {
  getSubjectDrillTopics,
  getTopicDrillQuestionCount,
  SubjectDrillTopic,
} from '../../data/jambTopicDrills';

interface PastQuestionsVaultTabProps {
  onLaunchTest: (title: string, type: string, subject?: string, year?: number, topic?: string) => void;
  showToast: (msg: string) => void;
}

export const PastQuestionsVaultTab: React.FC<PastQuestionsVaultTabProps> = ({
  onLaunchTest,
  showToast,
}) => {
  const [selectedSubjectKey, setSelectedSubjectKey] = useState<SubjectKey | null>(null);
  const [activeDrillTab, setActiveDrillTab] = useState<'subjects' | 'topics'>('subjects');

  const allSubjectKeys = useMemo(() => {
    return Object.keys(SUBJECT_CONFIGS) as SubjectKey[];
  }, []);

  const currentConfig = selectedSubjectKey ? SUBJECT_CONFIGS[selectedSubjectKey] : null;

  const subjectTopics: SubjectDrillTopic[] = useMemo(() => {
    if (!selectedSubjectKey) return [];
    return getSubjectDrillTopics(selectedSubjectKey);
  }, [selectedSubjectKey]);

  const handleSelectSubject = (key: SubjectKey) => {
    setSelectedSubjectKey(key);
    setActiveDrillTab('topics');
  };

  const handleSelectTopic = (topicTitle: string) => {
    if (!selectedSubjectKey) return;
    const cfg = SUBJECT_CONFIGS[selectedSubjectKey];
    if (!cfg) return;
    const count = getTopicDrillQuestionCount(selectedSubjectKey, topicTitle);
    if (count === 0) {
      showToast(`No questions added under "${topicTitle}" yet.`);
      return;
    }
    onLaunchTest(
      `JAMB CBT Topic Drills (${cfg.name})`,
      'topic_drill_100',
      cfg.name,
      undefined,
      topicTitle
    );
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-200">
      {/* Top Hero Banner */}
      <div className="relative rounded-3xl p-6 sm:p-7 bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white shadow-xl overflow-hidden border border-slate-800">
        <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white">
              Topic By Topic Drills
            </h2>
          </div>
        </div>
      </div>

      {/* 2-Tab Navigation Bar: Subjects -> Topics */}
      <div className="grid grid-cols-2 gap-2 p-1.5 rounded-2xl bg-slate-100 dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700">
        <button
          type="button"
          onClick={() => setActiveDrillTab('subjects')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all cursor-pointer ${
            activeDrillTab === 'subjects'
              ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-xs border border-slate-200 dark:border-slate-700'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4 shrink-0" />
          <span>1. Select Subject</span>
        </button>

        <button
          type="button"
          disabled={!currentConfig}
          onClick={() => currentConfig && setActiveDrillTab('topics')}
          className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
            !currentConfig
              ? 'text-slate-400 dark:text-slate-600 cursor-not-allowed'
              : activeDrillTab === 'topics'
              ? 'bg-white dark:bg-slate-900 text-emerald-700 dark:text-emerald-300 shadow-xs border border-slate-200 dark:border-slate-700 cursor-pointer'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer'
          }`}
        >
          <ListChecks className="w-4 h-4 shrink-0" />
          <span className="truncate">
            2. {currentConfig ? `${currentConfig.name} Topics` : 'Select Topic'}
          </span>
        </button>
      </div>

      {/* TAB 1: SUBJECTS */}
      {activeDrillTab === 'subjects' && (
        <div className="space-y-4">
          <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <label
                htmlFor="vault-subject-dropdown"
                className="text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                <span>Choose a Subject</span>
              </label>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                26 Accredited UTME Subjects Available
              </span>
            </div>

            <select
              id="vault-subject-dropdown"
              value={selectedSubjectKey ?? ''}
              onChange={(e) => {
                const val = e.target.value as SubjectKey | '';
                if (val) {
                  handleSelectSubject(val);
                }
              }}
              className="w-full px-3.5 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs sm:text-sm cursor-pointer shadow-2xs focus:ring-2 focus:ring-emerald-500/30 transition-all"
            >
              <option value="" disabled>
                -- Choose a Subject --
              </option>
              {allSubjectKeys.map((key) => {
                const cfg = SUBJECT_CONFIGS[key];
                if (!cfg) return null;
                return (
                  <option key={key} value={key}>
                    {cfg.name} {key === 'english' ? '(Compulsory)' : ''}
                  </option>
                );
              })}
            </select>
          </div>
        </div>
      )}

      {/* TAB 2: TOPICS LIST FOR SELECTED SUBJECT */}
      {activeDrillTab === 'topics' && currentConfig && (
        <div className="space-y-4 animate-in fade-in duration-150">
          {/* Selected Subject Header */}
          <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-300 dark:border-emerald-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-xs shrink-0">
                <BookMarked className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-white truncate">
                  {currentConfig.name} — Select a Topic
                </h3>
                <p className="text-xs text-emerald-800 dark:text-emerald-300">
                  {subjectTopics.length} topics available. Pick a topic to launch a timed CBT drill.
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setActiveDrillTab('subjects')}
              className="px-3.5 py-2 rounded-xl border border-emerald-300 dark:border-emerald-700 bg-white dark:bg-slate-900 hover:bg-emerald-100/60 dark:hover:bg-emerald-900/40 text-emerald-900 dark:text-emerald-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer shrink-0 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Change Subject</span>
            </button>
          </div>

          {/* All Topics Mixed Option */}
          <button
            type="button"
            onClick={() => handleSelectTopic('All Topics (Mixed Drill)')}
            className="w-full p-4 rounded-2xl bg-white dark:bg-slate-900 border-2 border-emerald-500/70 hover:bg-emerald-50/70 dark:hover:bg-emerald-950/30 flex items-center justify-between gap-3 text-left transition-all cursor-pointer shadow-2xs"
          >
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Layers className="w-4 h-4" />
              </div>
              <div className="min-w-0">
                <span className="text-sm font-black text-slate-900 dark:text-white block">
                  All Topics (Mixed Drill)
                </span>
                <span className="text-xs text-slate-500 dark:text-slate-400 block">
                  Practice across every topic in {currentConfig.name}
                </span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 text-[10px] font-bold">
                {selectedSubjectKey ? getTopicDrillQuestionCount(selectedSubjectKey) : 0} Qs
              </span>
              <ChevronRight className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            </div>
          </button>

          {/* Full List of Topics */}
          <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-2xs divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden">
            {subjectTopics.map((topic, idx) => (
              <button
                key={topic.id}
                type="button"
                onClick={() => handleSelectTopic(topic.title)}
                className="w-full px-4 py-3.5 hover:bg-emerald-50/70 dark:hover:bg-slate-800/70 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span className="w-7 h-7 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-black text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white leading-snug">
                    {topic.title}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                    topic.questionCount > 0
                      ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300'
                      : 'bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400'
                  }`}>
                    {topic.questionCount} Qs
                  </span>
                  <ChevronRight className="w-4 h-4 text-slate-400" />
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
