/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  X,
  Play,
  Clock,
  BookOpen,
  CheckCircle,
  Award,
  WifiOff,
  Cloud,
  RefreshCw,
  Check,
  Sparkles,
  BookMarked,
  Filter,
  Calendar,
  Layers,
  ChevronRight,
  ChevronLeft,
  ChevronDown,
  RotateCcw,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Calculator,
} from 'lucide-react';
import { auth } from '../../lib/firebase';
import { saveTestResult, getUserProfile } from '../../lib/firestoreService';
import { saveLocalTestResult } from '../../lib/offlineStorage';
import { useNetwork } from '../../context/NetworkContext';
import {
  assembleUtmeTest,
  calculateJambGrade,
  JAMB_YEARS,
  SUBJECT_CONFIGS,
  VerifiedQuestion,
  JambGradingResult,
  SubjectKey,
  normalizeSubjectKey,
  markQuestionsSeen,
  recordJambSubjectProgress,
  getSeenQuestionSignatures,
  getQuestionCoreSignature,
  getCompletedTwoHourTestsCount,
} from '../../data/verifiedTextbooks';
import { QuestionImageDisplay } from '../common/QuestionImageDisplay';
import { JambCalculator } from '../common/JambCalculator';
import {
  getLocalCustomQuestions,
  convertToVerifiedQuestion,
} from '../../lib/customQuestionsService';
import {
  generateUniportBasicTest,
  getBasicSeenSignatures,
  recordBasicSubjectProgress,
  BASIC_SUBJECT_ORDER,
} from '../../data/basicQuestionBank';
import { getNewSchoolPhysicsRef } from '../../data/newSchoolPhysicsRefs';
import {
  generateTopicDrillQuestions,
  getTopicDrillSeenSignatures,
  recordTopicDrillProgress,
} from '../../data/jambTopicDrills';

interface CbtTestModalProps {
  isOpen: boolean;
  onClose: () => void;
  testTitle: string;
  testType: string;
  initialSubject?: string;
  initialYear?: number;
  initialTopic?: string;
  studentName?: string;
  studentEmail?: string;
}

export const isPrescribedNovelCheck = (title?: string, type?: string, subject?: string) => {
  const t = (title || '').toLowerCase();
  const s = (subject || '').toLowerCase();
  const tp = (type || '').toLowerCase();
  return tp === 'novel' || t.includes('novel') || s.includes('novel');
};

export const isBasicBiologyCheck = (title?: string, type?: string, subject?: string) => {
  const t = (title || '').toLowerCase();
  const s = (subject || '').toLowerCase().trim();
  const tp = (type || '').toLowerCase().trim();
  return (
    tp === 'basic_biology_100' ||
    tp === 'basic_biology_50' ||
    tp === 'basic_100' ||
    tp === 'basic_50' ||
    s === 'uniport basic' ||
    s === 'basic biology' ||
    t.includes('uniport basic') ||
    t.includes('basic biology')
  );
};

export const isUniportBasicCheck = isBasicBiologyCheck;

export const isTopicDrillCheck = (title?: string, type?: string) => {
  const t = (title || '').toLowerCase();
  const tp = (type || '').toLowerCase().trim();
  return (
    tp === 'topic_drill_100' ||
    tp === 'topic_drill_50' ||
    t.includes('topic drill')
  );
};

export const getTopicDrillFormat = (title?: string, type?: string): 'topic_drill_100' | 'topic_drill_50' => {
  const t = (title || '').toLowerCase();
  const tp = (type || '').toLowerCase().trim();
  if (tp === 'topic_drill_50' || t.includes('50 questions') || t.includes('25 mins')) {
    return 'topic_drill_50';
  }
  return 'topic_drill_100';
};

export const getBasicBiologyFormat = (title?: string, type?: string): 'basic_100' | 'basic_50' => {
  const t = (title || '').toLowerCase();
  const tp = (type || '').toLowerCase().trim();
  if (tp === 'basic_biology_50' || tp === 'basic_50' || t.includes('50 questions') || t.includes('25 mins') || t.includes('30 mins')) {
    return 'basic_50';
  }
  return 'basic_100';
};

export const CbtTestModal: React.FC<CbtTestModalProps> = ({
  isOpen,
  onClose,
  testTitle,
  testType,
  initialSubject,
  initialYear,
  initialTopic,
  studentName,
  studentEmail,
}) => {
  const { effectiveOnline } = useNetwork();
  const isInitialBasic = isBasicBiologyCheck(testTitle, testType, initialSubject);
  const initialBasicMode = getBasicBiologyFormat(testTitle, testType);
  const isInitialTopicDrill = !isInitialBasic && isTopicDrillCheck(testTitle, testType);
  const initialTopicDrillMode = getTopicDrillFormat(testTitle, testType);
  const isInitialNovel = !isInitialBasic && !isInitialTopicDrill && isPrescribedNovelCheck(testTitle, testType, initialSubject);

  // Test Configuration State
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>(
    isInitialBasic
      ? [...BASIC_SUBJECT_ORDER]
      : isInitialTopicDrill
      ? [initialSubject || 'Use of English']
      : isInitialNovel
      ? [initialSubject || 'Prescribed Novel']
      : ['Use of English', 'Mathematics', 'Physics', 'Chemistry']
  );
  const [selectedYear, setSelectedYear] = useState<number | 'random'>(
    initialYear || 2026
  );
  const [examMode, setExamMode] = useState<'full' | 'single' | 'sprint' | 'novel' | 'basic_100' | 'basic_50' | 'topic_drill_100' | 'topic_drill_50'>(
    isInitialBasic
      ? initialBasicMode
      : isInitialTopicDrill
      ? initialTopicDrillMode
      : isInitialNovel
      ? 'novel'
      : 'full'
  );
  const [duration, setDuration] = useState<number>(
    isInitialBasic
      ? initialBasicMode === 'basic_50' ? 25 : 45
      : isInitialTopicDrill
      ? initialTopicDrillMode === 'topic_drill_50' ? 25 : 45
      : isInitialNovel
      ? 20
      : 120
  );
  const [isSubjectSelectionMenuOpen, setIsSubjectSelectionMenuOpen] = useState<boolean>(false);

  // Active Test State
  const [testStarted, setTestStarted] = useState(false);
  const [activeQuestions, setActiveQuestions] = useState<VerifiedQuestion[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<Record<number, string>>({});
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(
    (isInitialBasic
      ? initialBasicMode === 'basic_50' ? 25 : 45
      : isInitialTopicDrill
      ? initialTopicDrillMode === 'topic_drill_50' ? 25 : 45
      : isInitialNovel
      ? 20
      : 120) * 60
  );
  const [isCalculatorOpen, setIsCalculatorOpen] = useState(false);
  const [showBasicExitConfirm, setShowBasicExitConfirm] = useState(false);

  // Completed Test State
  const [testCompleted, setTestCompleted] = useState<{
    testId?: string;
    grade: JambGradingResult;
    savedLocally: boolean;
    syncedToCloud: boolean;
  } | null>(null);

  // Review Filter State
  const [reviewSubjectFilter, setReviewSubjectFilter] = useState<string>('All');
  const [reviewStatusFilter, setReviewStatusFilter] = useState<'All' | 'Correct' | 'Incorrect' | 'Unattempted'>('All');
  const isSubmittingRef = useRef(false);
  const submitExamRef = useRef<() => Promise<void>>(async () => {});

  // Auto-configure when opened with a specific initialSubject
  useEffect(() => {
    if (!isOpen) return;

    // Reset previous run state so every launch is pristine
    isSubmittingRef.current = false;
    setTestStarted(false);
    setTestCompleted(null);
    setCurrentQuestionIndex(0);
    setSelectedAnswers({});
    setActiveQuestions([]);
    setIsSubjectSelectionMenuOpen(false);
    setShowBasicExitConfirm(false);

    const titleLower = (testTitle || '').toLowerCase();
    const typeLower = (testType || '').toLowerCase();
    const isBasicBio = isBasicBiologyCheck(testTitle, testType, initialSubject);
    const isTopicDrill = !isBasicBio && isTopicDrillCheck(testTitle, testType);
    const isNovelMode = !isBasicBio && !isTopicDrill && isPrescribedNovelCheck(testTitle, testType, initialSubject);
    const isCustomPdf = !isBasicBio && !isTopicDrill && (typeLower === 'custom_pdf' || titleLower.includes('pdf') || titleLower.includes('extracted'));

    if (isBasicBio) {
      const basicFmt = getBasicBiologyFormat(testTitle, testType);
      const mins = basicFmt === 'basic_50' ? 25 : 45;
      setSelectedSubjects([...BASIC_SUBJECT_ORDER]);
      setExamMode(basicFmt);
      setDuration(mins);
      setTimeLeftSeconds(mins * 60);
    } else if (isTopicDrill) {
      const drillFmt = getTopicDrillFormat(testTitle, testType);
      const mins = drillFmt === 'topic_drill_50' ? 25 : 45;
      setSelectedSubjects([initialSubject || 'Use of English']);
      setExamMode(drillFmt);
      setDuration(mins);
      setTimeLeftSeconds(mins * 60);
    } else if (isCustomPdf) {
      const customList = getLocalCustomQuestions();
      const filtered = initialSubject && initialSubject !== 'Custom Extracted Questions'
        ? customList.filter((q) => q.subject.toLowerCase() === initialSubject.toLowerCase())
        : customList;
      const effectiveQs = filtered.length > 0 ? filtered : customList;
      const count = effectiveQs.length || 20;
      setSelectedSubjects(Array.from(new Set(effectiveQs.map((q) => q.subject))).slice(0, 4));
      setExamMode('single');
      setDuration(Math.max(15, Math.round(count * 1.2)));
      setTimeLeftSeconds(Math.max(15, Math.round(count * 1.2)) * 60);
    } else if (isNovelMode) {
      setSelectedSubjects([initialSubject || 'Prescribed Novel']);
      setExamMode('novel');
      setDuration(20);
      setTimeLeftSeconds(20 * 60);
    } else if (initialSubject) {
      const key = normalizeSubjectKey(initialSubject);
      const conf = SUBJECT_CONFIGS[key];
      if (conf) {
        setSelectedSubjects([conf.name]);
        setExamMode('single');
        setDuration(conf.name === 'Use of English' ? 60 : 45);
        setTimeLeftSeconds((conf.name === 'Use of English' ? 60 : 45) * 60);
      }
    } else if (
      typeLower === 'jamb' ||
      typeLower === 'offline' ||
      titleLower.includes('full') ||
      titleLower.includes('180') ||
      titleLower.includes('mock') ||
      titleLower.includes('simulation') ||
      titleLower.includes('jamb cbt')
    ) {
      // Standard Full JAMB CBT Mock: Exactly 60 English + 40 each for 3 other subjects (180 questions)
      setSelectedSubjects(['Use of English', 'Mathematics', 'Physics', 'Chemistry']);
      setExamMode('full');
      setDuration(120);
      setTimeLeftSeconds(120 * 60);
    } else if (testTitle && !titleLower.includes('full') && !titleLower.includes('180')) {
      const key = normalizeSubjectKey(testTitle);
      const conf = SUBJECT_CONFIGS[key];
      if (conf && titleLower.includes(conf.name.toLowerCase())) {
        setSelectedSubjects([conf.name]);
        setExamMode('single');
        setDuration(conf.name === 'Use of English' ? 60 : 45);
        setTimeLeftSeconds((conf.name === 'Use of English' ? 60 : 45) * 60);
      } else {
        setSelectedSubjects(['Use of English', 'Mathematics', 'Physics', 'Chemistry']);
        setExamMode('full');
        setDuration(120);
        setTimeLeftSeconds(120 * 60);
      }
    } else {
      setSelectedSubjects(['Use of English', 'Mathematics', 'Physics', 'Chemistry']);
      setExamMode('full');
      setDuration(120);
      setTimeLeftSeconds(120 * 60);
    }

    if (initialYear && initialYear >= 1978 && initialYear <= 2026) {
      setSelectedYear(initialYear);
    } else {
      setSelectedYear('random');
    }
  }, [testTitle, initialSubject, initialYear, isOpen, testType]);

  // Available subjects for UTME (all 18 accredited subjects)
  const availableSubjects = useMemo(() => {
    return (Object.keys(SUBJECT_CONFIGS) as SubjectKey[]).map((key) => {
      const cfg = SUBJECT_CONFIGS[key];
      return {
        key,
        name: cfg.name,
        category: cfg.category || 'Sciences',
        compulsory: key === 'english',
        book: cfg.bookTitle,
        author: cfg.author,
      };
    });
  }, []);

  const handleSlotSubjectChange = (slotIndex: number, subjectName: string) => {
    const updated = [...selectedSubjects];
    if (examMode === 'full') {
      updated[0] = 'Use of English'; // Compulsory
      const existingIdx = updated.findIndex((s, idx) => idx !== slotIndex && idx > 0 && s === subjectName);
      if (existingIdx !== -1 && updated[slotIndex]) {
        updated[existingIdx] = updated[slotIndex];
      }
      updated[slotIndex] = subjectName;
      setSelectedSubjects(updated.slice(0, 4));
    } else {
      setSelectedSubjects([subjectName]);
    }
  };

  // Start Exam
  const handleStartExam = () => {
    const isBasicBio =
      examMode === 'basic_100' ||
      examMode === 'basic_50' ||
      isBasicBiologyCheck(testTitle, testType, initialSubject);
    const basicMode: 'basic_100' | 'basic_50' =
      examMode === 'basic_50'
        ? 'basic_50'
        : examMode === 'basic_100'
        ? 'basic_100'
        : getBasicBiologyFormat(testTitle, testType);
    const isTopicDrill =
      examMode === 'topic_drill_100' ||
      examMode === 'topic_drill_50' ||
      (!isBasicBio && isTopicDrillCheck(testTitle, testType));
    const topicDrillMode: 'topic_drill_100' | 'topic_drill_50' =
      examMode === 'topic_drill_50'
        ? 'topic_drill_50'
        : examMode === 'topic_drill_100'
        ? 'topic_drill_100'
        : getTopicDrillFormat(testTitle, testType);
    const isNovelMode = !isBasicBio && !isTopicDrill && (isPrescribedNovelCheck(testTitle, testType, initialSubject) || examMode === 'novel');

    const effectiveSubjects = isBasicBio
      ? [...BASIC_SUBJECT_ORDER]
      : isTopicDrill
      ? [initialSubject || selectedSubjects[0] || 'Use of English']
      : isNovelMode
      ? [initialSubject || 'Prescribed Novel']
      : selectedSubjects;
    const effectiveMode = isBasicBio ? basicMode : isTopicDrill ? 'single' : isNovelMode ? 'novel' : examMode;
    const effectiveCount = isBasicBio
      ? basicMode === 'basic_50'
        ? 50
        : 100
      : isTopicDrill
      ? topicDrillMode === 'topic_drill_50'
        ? 50
        : 100
      : isNovelMode
      ? 30
      : examMode === 'sprint'
      ? 20
      : undefined;
    // During a full CBT test, ensure the system reads exactly 120 minutes and nothing more
    const isFullCbtExam = !isBasicBio && !isTopicDrill && !isNovelMode && (effectiveMode === 'full' || effectiveSubjects.length >= 4);
    const effectiveDurationMinutes = isBasicBio
      ? basicMode === 'basic_50'
        ? 25
        : 45
      : isTopicDrill
      ? topicDrillMode === 'topic_drill_50'
        ? 25
        : 45
      : isNovelMode
      ? 20
      : isFullCbtExam
      ? 120
      : Math.min(120, duration);

    const difficultyTier = getCompletedTwoHourTestsCount();

    // Generate questions according to user requirements:
    // Full CBT test brings out 60 questions from English and 40 from the 3 other subjects;
    // UNIPORT Basic brings out 100 Qs (45 mins) or 50 Qs (25 mins) via round-robin across all topic clusters;
    // Prescribed Novel test brings out up to 30 questions for 20 minutes when novel questions are available;
    // Progressive toughness increases with every completed 2-hour test without repeating questions.
    const titleLower = (testTitle || '').toLowerCase();
    const typeLower = (testType || '').toLowerCase();
    const isCustomPdf = !isBasicBio && !isNovelMode && (typeLower === 'custom_pdf' || titleLower.includes('pdf') || titleLower.includes('extracted'));
    let finalQuestions: VerifiedQuestion[] = [];

    if (isCustomPdf) {
      const allCustom = getLocalCustomQuestions();
      const filtered = initialSubject && initialSubject !== 'Custom Extracted Questions'
        ? allCustom.filter((q) => q.subject.toLowerCase() === initialSubject.toLowerCase())
        : allCustom;
      const targetPool = filtered.length > 0 ? filtered : allCustom;
      if (targetPool.length > 0) {
        // Enforce random selection without repetition using seen signatures
        const seenSigs = getSeenQuestionSignatures();
        const unseen = targetPool.filter((q) => !seenSigs.has(getQuestionCoreSignature(q.text)));
        const poolToSample = unseen.length >= (examMode === 'sprint' ? 20 : 40) ? unseen : targetPool;

        // Fisher-Yates random shuffle
        const shuffled = [...poolToSample];
        for (let i = shuffled.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          const temp = shuffled[i];
          shuffled[i] = shuffled[j];
          shuffled[j] = temp;
        }

        const targetCount = examMode === 'sprint' ? 20 : 40;
        const selected = shuffled.slice(0, Math.min(targetCount, shuffled.length));
        finalQuestions = selected.map((cq, idx) => {
          const vq = convertToVerifiedQuestion(cq, idx);
          return {
            ...vq,
            questionNumber: idx + 1,
            subjectQuestionNumber: idx + 1,
            subjectTotalQuestions: selected.length,
          };
        });
      }
    }

    if (finalQuestions.length === 0) {
      const questions = isBasicBio
        ? generateUniportBasicTest(basicMode, getBasicSeenSignatures())
        : isTopicDrill
        ? generateTopicDrillQuestions(
            effectiveSubjects[0] || 'Use of English',
            initialTopic,
            effectiveCount || 100,
            getTopicDrillSeenSignatures()
          )
        : assembleUtmeTest({
            subjects: effectiveSubjects,
            year: selectedYear,
            mode: effectiveMode as 'full' | 'single' | 'sprint' | 'novel',
            customQuestionCount: effectiveCount,
            difficultyTier,
            excludeSignatures: getSeenQuestionSignatures(),
          });

      finalQuestions = questions;
    }

    if (finalQuestions.length === 0) {
      onClose();
      return;
    }

    // Final validation: during a full CBT test, ensure the system reads exactly 120 minutes and nothing more
    const isFullTwoHourTest = (effectiveMode === 'full' || finalQuestions.length === 180) && !isNovelMode && !isBasicBio && !isTopicDrill;
    const finalAllocatedMinutes = isBasicBio
      ? basicMode === 'basic_50'
        ? 25
        : 45
      : isTopicDrill
      ? topicDrillMode === 'topic_drill_50'
        ? 25
        : 45
      : isNovelMode
      ? 20
      : isFullTwoHourTest
      ? 120
      : Math.min(120, effectiveDurationMinutes);

    setActiveQuestions(finalQuestions);
    setSelectedAnswers({});
    setCurrentQuestionIndex(0);
    setTimeLeftSeconds(finalAllocatedMinutes * 60);
    setDuration(finalAllocatedMinutes);
    setReviewSubjectFilter('All');
    setReviewStatusFilter('All');
    setTestCompleted(null);
    setShowBasicExitConfirm(false);
    setTestStarted(true);

    // Record question IDs and signatures per subject/topic bucket so cycles reset cleanly
    if (isBasicBio) {
      recordBasicSubjectProgress(finalQuestions);
    } else if (isTopicDrill) {
      recordTopicDrillProgress(
        effectiveSubjects[0] || 'Use of English',
        finalQuestions,
        undefined,
        initialTopic
      );
    } else {
      markQuestionsSeen(finalQuestions.map((q) => q.id));
      recordJambSubjectProgress(finalQuestions);
    }

    // Advance 2-hour test progression counter so every subsequent 2-hour test becomes progressively tougher
    if (isFullTwoHourTest) {
      try {
        const prevStarted = parseInt(localStorage.getItem('jambix_2hr_tests_started_count') || '0', 10);
        localStorage.setItem('jambix_2hr_tests_started_count', String((isNaN(prevStarted) ? 0 : prevStarted) + 1));
      } catch {}
    }
  };

  // Timer countdown
  useEffect(() => {
    if (!testStarted || testCompleted) return;

    const interval = setInterval(() => {
      setTimeLeftSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [testStarted, testCompleted]);

  // Auto-submit cleanly once countdown reaches zero
  useEffect(() => {
    if (testStarted && !testCompleted && timeLeftSeconds === 0 && !isSubmittingRef.current) {
      submitExamRef.current();
    }
  }, [testStarted, testCompleted, timeLeftSeconds]);

  // Format time:
  // In authentic JAMB CBT exams, the on-screen countdown timer reads strictly in MINUTES and SECONDS
  // (MM:SS, starting at exactly 120:00 for a full CBT exam and counting down to 00:00).
  // This guarantees that during a full CBT test, the system reads exactly 120 minutes and nothing more.
  const formattedTime = useMemo(() => {
    const isBasic50 = examMode === 'basic_50';
    const isBasic100 = examMode === 'basic_100';
    const isFullTest = !isBasic50 && !isBasic100 && (examMode === 'full' || activeQuestions.length === 180 || duration === 120);
    // Strict clamp: never allow seconds to exceed allocated CBT time (25m / 45m for Basic, 120m for Full UTME)
    const clampedSeconds = isBasic50
      ? Math.min(25 * 60, Math.max(0, timeLeftSeconds))
      : isBasic100
      ? Math.min(45 * 60, Math.max(0, timeLeftSeconds))
      : isFullTest
      ? Math.min(120 * 60, Math.max(0, timeLeftSeconds))
      : Math.max(0, timeLeftSeconds);

    const totalMinutes = Math.floor(clampedSeconds / 60);
    const seconds = clampedSeconds % 60;

    return `${totalMinutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  }, [timeLeftSeconds, examMode, activeQuestions.length, duration]);

  // Subject partition ranges for quick jumping in the CBT interface
  const subjectPartitions = useMemo(() => {
    const map: { subject: string; startIndex: number; count: number; answeredCount: number }[] = [];
    activeQuestions.forEach((q, idx) => {
      const existing = map.find((m) => m.subject === q.subject);
      if (existing) {
        existing.count++;
        if (selectedAnswers[idx]) {
          existing.answeredCount++;
        }
      } else {
        map.push({
          subject: q.subject,
          startIndex: idx,
          count: 1,
          answeredCount: selectedAnswers[idx] ? 1 : 0,
        });
      }
    });
    return map;
  }, [activeQuestions, selectedAnswers]);

  // Current active subject partition
  const currentPartition = useMemo(() => {
    if (!activeQuestions[currentQuestionIndex]) return null;
    const curSub = activeQuestions[currentQuestionIndex].subject;
    return subjectPartitions.find((p) => p.subject === curSub) || null;
  }, [activeQuestions, currentQuestionIndex, subjectPartitions]);

  const currentPartitionQuestions = useMemo(() => {
    if (!currentPartition) {
      return activeQuestions.map((_, i) => ({ globalIndex: i, subjectNumber: i + 1 }));
    }
    const list: { globalIndex: number; subjectNumber: number }[] = [];
    for (let i = 0; i < currentPartition.count; i++) {
      const globalIdx = currentPartition.startIndex + i;
      list.push({ globalIndex: globalIdx, subjectNumber: i + 1 });
    }
    return list;
  }, [currentPartition, activeQuestions]);

  const currentSubjectQNum = currentPartition
    ? currentQuestionIndex - currentPartition.startIndex + 1
    : currentQuestionIndex + 1;
  const currentSubjectTotal = currentPartition?.count || activeQuestions.length;

  // Determine if active session is a JAMB CBT Topic Drill
  const isCurrentTopicDrill = useMemo(() => {
    return (
      examMode === 'topic_drill_100' ||
      examMode === 'topic_drill_50' ||
      isTopicDrillCheck(testTitle, testType)
    );
  }, [examMode, testTitle, testType]);

  // Determine if active session is a Prescribed Novel CBT test
  const isCurrentNovelTest = useMemo(() => {
    if (examMode === 'full' || examMode === 'basic_100' || examMode === 'basic_50' || examMode === 'topic_drill_100' || examMode === 'topic_drill_50') return false;
    return isPrescribedNovelCheck(testTitle, testType, initialSubject) || examMode === 'novel';
  }, [testTitle, testType, initialSubject, examMode]);

  // Determine if active session is strictly UNIPORT Basic CBT
  const isCurrentBasicTest = useMemo(() => {
    if (examMode === 'full' || examMode === 'novel' || examMode === 'topic_drill_100' || examMode === 'topic_drill_50') return false;
    return (
      examMode === 'basic_100' ||
      examMode === 'basic_50' ||
      isBasicBiologyCheck(testTitle, testType, initialSubject) ||
      (activeQuestions.length > 0 &&
        activeQuestions.every(
          (q) =>
            q.bookTitle === 'UNIPORT BASIC QUESTION BANK' ||
            q.bookTitle === 'UNIPORT BASIC BIOLOGY QUESTION BANK' ||
            q.subject === 'Basic Biology'
        ))
    );
  }, [testTitle, testType, initialSubject, examMode, activeQuestions]);

  // Official JAMB 8-key keyboard navigation (A, B, C, D, N, P, R, S)
  useEffect(() => {
    if (!isOpen || !testStarted || testCompleted || showBasicExitConfirm) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (['input', 'textarea', 'select'].includes((e.target as HTMLElement).tagName.toLowerCase())) {
        return;
      }

      const key = e.key.toUpperCase();
      if (['A', 'B', 'C', 'D'].includes(key)) {
        e.preventDefault();
        setSelectedAnswers((prev) => ({
          ...prev,
          [currentQuestionIndex]: key,
        }));
      } else if (key === 'N') {
        e.preventDefault();
        if (currentQuestionIndex < activeQuestions.length - 1) {
          setCurrentQuestionIndex((prev) => prev + 1);
        }
      } else if (key === 'P') {
        e.preventDefault();
        if (currentQuestionIndex > 0) {
          setCurrentQuestionIndex((prev) => prev - 1);
        }
      } else if (key === 'R') {
        e.preventDefault();
        setSelectedAnswers((prev) => {
          const updated = { ...prev };
          delete updated[currentQuestionIndex];
          return updated;
        });
      } else if (key === 'S') {
        e.preventDefault();
        submitExamRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, testStarted, testCompleted, showBasicExitConfirm, currentQuestionIndex, activeQuestions.length]);

  // Submit and grade the test
  const submitExam = async () => {
    if (isSubmittingRef.current || testCompleted) return;
    isSubmittingRef.current = true;
    setShowBasicExitConfirm(false);
    const grade = calculateJambGrade(activeQuestions, selectedAnswers);
    const testId = `test_${Date.now()}`;
    const timeSpent = duration * 60 - timeLeftSeconds;

    // Strict Leaderboard Regulation: ONLY 2-hour full CBT exams (180 questions across 4 subjects and 120-minute duration) are submitted to the live leaderboard
    const isFullTwoHour =
      (examMode === 'full' || activeQuestions.length === 180) &&
      (duration === 120 || !duration) &&
      !isCurrentBasicTest &&
      !isCurrentTopicDrill;
    const computedTestType = isFullTwoHour ? 'full' : (examMode || testType || 'single');
    const computedTitle = isCurrentBasicTest
      ? (examMode === 'basic_50' || activeQuestions.length === 50
          ? 'UNIPORT Basic CBT (50 Questions · 25 Mins)'
          : 'UNIPORT Basic CBT (100 Questions · 45 Mins)')
      : isCurrentTopicDrill
      ? (examMode === 'topic_drill_50' || activeQuestions.length === 50
          ? `JAMB CBT Topic Drills — ${initialSubject || 'Subject'}${initialTopic ? ` · ${initialTopic}` : ''} (50 Questions · 25 Mins)`
          : `JAMB CBT Topic Drills — ${initialSubject || 'Subject'}${initialTopic ? ` · ${initialTopic}` : ''} (100 Questions · 45 Mins)`)
      : isFullTwoHour
      ? (selectedYear === 'random'
          ? 'Full JAMB UTME CBT (2-Hr Standard Mock - 1978-2026 Mix)'
          : `Full JAMB UTME CBT (2-Hr Standard Mock - ${selectedYear})`)
      : (selectedYear === 'random'
          ? `${testTitle} (1978-2026 Cross-Year Mix)`
          : `${testTitle} (${selectedYear} UTME)`);

    let candidateName = (studentName || '').trim();
    if (!candidateName || candidateName === 'UTME Candidate' || candidateName.includes('@')) {
      try {
        if (auth.currentUser) {
          const profile = await getUserProfile(auth.currentUser.uid);
          if (profile && profile.fullName && profile.fullName.trim()) {
            candidateName = profile.fullName.trim();
          }
        }
      } catch (e) {
        console.warn('Could not fetch user profile for registered name:', e);
      }
    }
    if (!candidateName) {
      candidateName = auth.currentUser?.displayName || auth.currentUser?.email?.split('@')[0] || 'UTME Candidate';
    }
    const userEmail = (studentEmail || auth.currentUser?.email || '').trim();

    let synced = false;
    // ONLY the 2-Hour Full CBT Mock Exam (180 questions) is recorded to the live stream leaderboard
    if (auth.currentUser && effectiveOnline && isFullTwoHour) {
      try {
        const subjectScores = grade.subjectBreakdowns.map((sb) => ({
          subject: sb.subject,
          score: sb.jambScaledScore,
          total: sb.total,
          correct: sb.correct,
          percentage: sb.percentage,
          bookTitle: sb.bookTitle,
        }));

        await saveTestResult({
          id: testId,
          userId: auth.currentUser.uid,
          testTitle: computedTitle,
          testType: computedTestType,
          score: grade.totalRawCorrect, // Conforms strictly to score <= totalQuestions rule
          totalQuestions: 180,
          jambScore: grade.totalJambScore, // Official JAMB marking scheme aggregate score (out of 400)
          percentage: grade.overallPercentage,
          timeSpentSeconds: timeSpent > 0 ? timeSpent : 180,
          candidateName,
          userEmail,
          subjectScores,
        });
        synced = true;
      } catch (err) {
        console.warn('Sync delayed, saved locally:', err);
      }
    }

    saveLocalTestResult({
      id: testId,
      userId: auth.currentUser?.uid,
      candidateName,
      userEmail,
      testTitle: computedTitle,
      testType: computedTestType,
      score: grade.totalRawCorrect,
      jambScore: isCurrentBasicTest ? undefined : grade.totalJambScore,
      totalRawCorrect: grade.totalRawCorrect,
      totalQuestions: grade.totalQuestions,
      percentage: grade.overallPercentage,
      timeSpentSeconds: timeSpent > 0 ? timeSpent : 180,
      subjects: selectedSubjects,
      syncedToCloud: synced,
      subjectScores: grade.subjectBreakdowns.map((sb) => ({
        subject: sb.subject,
        score: isCurrentBasicTest ? sb.correct : sb.jambScaledScore,
        total: sb.total,
        correct: sb.correct,
        percentage: sb.percentage,
        bookTitle: isCurrentBasicTest ? 'UNIPORT BASIC QUESTION BANK' : sb.bookTitle,
      })),
      questions: activeQuestions,
      selectedAnswers: selectedAnswers,
    });

    // Notify components immediately so live leaderboard updates in real-time
    if (typeof window !== 'undefined') {
      if (isFullTwoHour) {
        try {
          const prevCount = parseInt(localStorage.getItem('jambix_completed_2hr_tests_count') || '0', 10);
          localStorage.setItem('jambix_completed_2hr_tests_count', String((isNaN(prevCount) ? 0 : prevCount) + 1));
        } catch {}
      }
      window.dispatchEvent(new CustomEvent('jambix_test_submitted', { detail: { testId, isFullTwoHour } }));
    }

    setTestCompleted({
      testId,
      grade,
      savedLocally: true,
      syncedToCloud: synced,
    });
  };

  submitExamRef.current = submitExam;

  if (!isOpen) return null;

  // Filtered review questions preserving exact original question index
  const filteredReviewItems = activeQuestions
    .map((q, idx) => ({ q, actualIdx: idx }))
    .filter(({ q, actualIdx }) => {
      if (reviewSubjectFilter !== 'All' && q.subject !== reviewSubjectFilter) {
        return false;
      }
      const studentAns = selectedAnswers[actualIdx];
      if (reviewStatusFilter === 'Correct' && studentAns !== q.answer) return false;
      if (reviewStatusFilter === 'Incorrect' && (studentAns === q.answer || !studentAns)) return false;
      if (reviewStatusFilter === 'Unattempted' && studentAns) return false;
      return true;
    });

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-xs animate-in fade-in"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-4xl bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden flex flex-col max-h-[96vh] sm:max-h-[92vh] transition-colors">
        {/* Header - Streamlined for mobile */}
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-900/90">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-black text-xs shrink-0">
              CBT
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <h3 className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white truncate max-w-[200px] sm:max-w-xs">
                  {isCurrentTopicDrill
                    ? `${initialSubject || 'Subject'} (${examMode === 'topic_drill_50' ? '50 Questions · 25 Mins' : '100 Questions · 45 Mins'})`
                    : testTitle}
                </h3>
                {isCurrentBasicTest ? (
                  <span className="hidden sm:inline-block px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 rounded text-[10px] font-bold">
                    UNIPORT Basic
                  </span>
                ) : isCurrentTopicDrill ? (
                  <span className="inline-block px-1.5 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 rounded text-[10px] font-bold">
                    JAMB CBT TOPIC DRILLS
                  </span>
                ) : selectedYear !== 'random' ? (
                  <span className="hidden sm:inline-block px-1.5 py-0.5 bg-rose-100 dark:bg-rose-950/60 text-rose-800 dark:text-rose-300 rounded text-[10px] font-bold">
                    UTME {selectedYear}
                  </span>
                ) : null}
              </div>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 truncate">
                {testStarted && !testCompleted
                  ? isCurrentTopicDrill && initialTopic
                    ? `Exam in progress · ${initialTopic}`
                    : 'Exam in progress'
                  : isCurrentBasicTest
                  ? 'UNIPORT Basic CBT Simulator'
                  : isCurrentTopicDrill
                  ? initialTopic
                    ? `Topic: ${initialTopic}`
                    : 'Topic By Topic Drills Simulator'
                  : 'Official CBT Simulator'}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {testStarted && !testCompleted && (
              <button
                type="button"
                onClick={() => setIsCalculatorOpen((prev) => !prev)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer shadow-xs ${
                  isCalculatorOpen
                    ? 'bg-amber-500 text-slate-950 font-black ring-2 ring-amber-400/50'
                    : 'bg-white hover:bg-slate-100 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700'
                }`}
                title={isCurrentBasicTest ? 'Toggle On-Screen Calculator' : 'Toggle JAMB CBT On-Screen Calculator'}
              >
                <Calculator className="w-3.5 h-3.5 text-amber-500" />
                <span className="hidden sm:inline">{isCurrentBasicTest ? 'Calculator' : 'JAMB Calculator'}</span>
                <span className="sm:hidden">Calc</span>
              </button>
            )}
            <button
              onClick={() => {
                if (isCurrentBasicTest && testStarted && !testCompleted) {
                  setShowBasicExitConfirm(true);
                  return;
                }
                setShowBasicExitConfirm(false);
                setIsCalculatorOpen(false);
                onClose();
              }}
              className="p-1.5 text-slate-400 hover:text-slate-700 dark:text-slate-400 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-800 rounded-lg transition-colors cursor-pointer shrink-0"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-5 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-100 flex-1">
          {testCompleted ? (
            /* ========================================================
               1. JAMB-STYLE RESULTS SCREEN (GRADED OVER 400 MARKS)
               ======================================================== */
            <div className="space-y-6">
              {/* Aggregate Score Over 400 (or Raw Score for UNIPORT Basic) */}
              <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-emerald-50 via-teal-50 to-slate-50 dark:from-emerald-950/40 dark:via-slate-900 dark:to-slate-900 border-2 border-emerald-500/40 text-center relative overflow-hidden">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-emerald-600 text-white rounded-full text-xs font-black uppercase tracking-wider mb-2 shadow-xs">
                  <Award className="w-4 h-4" />
                  <span>
                    {isCurrentBasicTest
                      ? 'UNIPORT Basic CBT Score'
                      : 'Official JAMB UTME Aggregate Score'}
                  </span>
                </div>

                <div className="mt-2 flex flex-col items-center justify-center">
                  <div className="flex items-baseline gap-2">
                    <span className="text-5xl sm:text-6xl font-black text-emerald-700 dark:text-emerald-400 tracking-tight">
                      {isCurrentBasicTest ? testCompleted.grade.totalRawCorrect : testCompleted.grade.totalJambScore}
                    </span>
                    <span className="text-2xl sm:text-3xl font-extrabold text-slate-400 dark:text-slate-500">
                      / {isCurrentBasicTest ? testCompleted.grade.totalQuestions : 400}
                    </span>
                  </div>
                  <p className="mt-1 text-sm font-bold text-slate-800 dark:text-slate-200">
                    {testCompleted.grade.performanceRemark}
                  </p>
                  <p className="mt-0.5 text-xs text-emerald-800 dark:text-emerald-300 font-medium">
                    {isCurrentBasicTest
                      ? 'Balanced Round-Robin · Use of English, Biology, Physics, Chemistry & Mathematics'
                      : testCompleted.grade.admissionTier}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-emerald-200 dark:border-emerald-900/60 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <span className="text-lg font-black text-slate-900 dark:text-white">
                      {testCompleted.grade.totalRawCorrect} / {testCompleted.grade.totalQuestions}
                    </span>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold">Total Correct</p>
                  </div>
                  <div>
                    <span className="text-lg font-black text-emerald-600 dark:text-emerald-400">
                      {testCompleted.grade.overallPercentage}%
                    </span>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold">Raw Accuracy</p>
                  </div>
                  <div>
                    <span className="text-lg font-black text-rose-600 dark:text-rose-400">
                      {testCompleted.grade.totalQuestions - testCompleted.grade.totalRawCorrect}
                    </span>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold">Mistakes</p>
                  </div>
                  <div>
                    <span className="text-lg font-black text-teal-600 dark:text-teal-400">
                      {isCurrentBasicTest ? 'UNIPORT' : selectedYear === 'random' ? '1978–2026' : `${selectedYear}`}
                    </span>
                    <p className="text-[10px] text-slate-500 uppercase font-semibold">
                      {isCurrentBasicTest ? 'Basic Syllabus' : 'Exam Year'}
                    </p>
                  </div>
                </div>
              </div>

              {/* Subject Breakdown */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-emerald-600" />
                  <span>
                    {isCurrentBasicTest
                      ? 'UNIPORT Basic Subject Score Breakdown'
                      : 'Subject Score Breakdown (Graded / 100 Each)'}
                  </span>
                </h4>
                <div className={`grid grid-cols-1 sm:grid-cols-2 ${isCurrentBasicTest ? 'lg:grid-cols-5' : 'lg:grid-cols-4'} gap-3`}>
                  {testCompleted.grade.subjectBreakdowns.map((sb) => (
                    <div
                      key={sb.subject}
                      className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                            {sb.subject}
                          </span>
                          <span className="text-base font-black text-emerald-600 dark:text-emerald-400 shrink-0">
                            {isCurrentBasicTest ? sb.correct : sb.jambScaledScore}{' '}
                            <span className="text-xs text-slate-400">/ {isCurrentBasicTest ? sb.total : 100}</span>
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                          {sb.correct} of {sb.total} questions correct ({sb.percentage}%)
                        </p>
                      </div>
                      <div className="mt-2.5 pt-2 border-t border-slate-200 dark:border-slate-700/60">
                        <span className="text-[10px] font-semibold text-emerald-800 dark:text-emerald-300 truncate block">
                          Ref: {isCurrentBasicTest ? 'UNIPORT BASIC QUESTION BANK' : sb.bookTitle}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Verified Answers & Textbook Citations Review */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-2 border-b border-slate-200 dark:border-slate-800">
                  <div>
                    <h4 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                      <BookOpen className="w-4 h-4 text-emerald-600" />
                      <span>Answers &amp; Verified Explanations</span>
                    </h4>
                    <p className="text-[11px] text-slate-500">
                      {isCurrentBasicTest
                        ? 'Detailed explanations cited from the UNIPORT Basic Question Bank'
                        : 'Step-by-step solutions cited from the 5 standard UTME textbooks'}
                    </p>
                  </div>

                  {/* Review Filters */}
                  <div className="flex items-center gap-2 flex-wrap">
                    {/* Subject Filter */}
                    <select
                      value={reviewSubjectFilter}
                      onChange={(e) => setReviewSubjectFilter(e.target.value)}
                      className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium cursor-pointer"
                    >
                      {isCurrentNovelTest ? (
                        <option value="All">{initialSubject || 'Prescribed Novel'} ({activeQuestions.length} Questions)</option>
                      ) : (
                        <>
                          <option value="All">All Subjects ({activeQuestions.length})</option>
                          {Array.from(new Set(activeQuestions.map((q) => q.subject))).map((sub) => (
                            <option key={sub} value={sub}>
                              {sub}
                            </option>
                          ))}
                        </>
                      )}
                    </select>

                    {/* Status Filter */}
                    <select
                      value={reviewStatusFilter}
                      onChange={(e) => setReviewStatusFilter(e.target.value as any)}
                      className="text-xs px-2.5 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium cursor-pointer"
                    >
                      <option value="All">All Status</option>
                      <option value="Correct">Correct Only</option>
                      <option value="Incorrect">Incorrect Only</option>
                      <option value="Unattempted">Unattempted</option>
                    </select>
                  </div>
                </div>

                {/* Review Questions List */}
                <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                  {filteredReviewItems.length === 0 ? (
                    <div className="p-6 text-center text-xs text-slate-500">
                      No questions match the current filter selection.
                    </div>
                  ) : (
                    filteredReviewItems.map(({ q, actualIdx }) => {
                      const studentAns = selectedAnswers[actualIdx];
                      const isCorrect = studentAns === q.answer;
                      const isUnattempted = !studentAns;
                      const isCustomPdfReview =
                        !isCurrentBasicTest &&
                        !isCurrentNovelTest &&
                        ((testType || '').toLowerCase() === 'custom_pdf' ||
                          (testTitle || '').toLowerCase().includes('pdf') ||
                          (testTitle || '').toLowerCase().includes('extracted'));
                      const physicsPageRef = !isCustomPdfReview ? getNewSchoolPhysicsRef(q) : null;

                      return (
                        <div
                          key={`cbt-rev-${q.id || 'q'}-${actualIdx}`}
                          className={`p-4 rounded-xl border text-xs transition-colors space-y-2.5 ${
                            isCorrect
                              ? 'bg-emerald-50/60 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-900/40'
                              : isUnattempted
                              ? 'bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-800'
                              : 'bg-rose-50/60 dark:bg-rose-950/20 border-rose-200 dark:border-rose-900/40'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className="font-bold text-slate-900 dark:text-white">
                                Q{actualIdx + 1}.
                              </span>
                              <span className="px-2 py-0.5 bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded font-bold text-[10px]">
                                {q.subject}
                              </span>
                              <span className="px-2 py-0.5 bg-amber-100 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 rounded font-bold text-[10px]">
                                {isCurrentBasicTest || q.bookTitle === 'UNIPORT BASIC QUESTION BANK' || q.subject === 'Basic Biology'
                                  ? 'UNIPORT Basic'
                                  : `JAMB ${q.year}`}
                              </span>
                              <span className="text-slate-500 text-[11px] font-medium">
                                [{q.topic}]
                              </span>
                            </div>

                            <span
                              className={`px-2.5 py-0.5 rounded text-[11px] font-black shrink-0 flex items-center gap-1 ${
                                isCorrect
                                  ? 'bg-emerald-200 dark:bg-emerald-900 text-emerald-900 dark:text-emerald-100'
                                  : isUnattempted
                                  ? 'bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                                  : 'bg-rose-200 dark:bg-rose-900 text-rose-900 dark:text-rose-100'
                              }`}
                            >
                              {isCorrect ? (
                                <>
                                  <CheckCircle2 className="w-3.5 h-3.5" />
                                  <span>Correct (Option {q.answer})</span>
                                </>
                              ) : isUnattempted ? (
                                <>
                                  <HelpCircle className="w-3.5 h-3.5" />
                                  <span>Unanswered · Ans: {q.answer}</span>
                                </>
                              ) : (
                                <>
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>Your Ans: {studentAns} · Correct: {q.answer}</span>
                                </>
                              )}
                            </span>
                          </div>

                          {/* Question text */}
                          <p className="font-semibold text-slate-800 dark:text-slate-100 leading-relaxed text-xs whitespace-pre-line">
                            {q.text}
                          </p>

                          {/* Question Image / Visual Diagram in Review */}
                          {(q.imageSvg || q.imageUrl) && (
                            <QuestionImageDisplay
                              imageSvg={q.imageSvg}
                              imageUrl={q.imageUrl}
                              caption={q.imageCaption}
                              alt={q.imageAlt}
                              className="my-2"
                            />
                          )}

                          {/* Options grid */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-[11px]">
                            {Object.entries(q.options).map(([optKey, optVal]) => {
                              const isOptCorrect = optKey === q.answer;
                              const isOptChosen = studentAns === optKey;
                              return (
                                <div
                                  key={optKey}
                                  className={`p-2 rounded-lg border flex items-center gap-2 ${
                                    isOptCorrect
                                      ? 'bg-emerald-100/70 dark:bg-emerald-900/40 border-emerald-300 text-emerald-950 dark:text-emerald-200 font-bold'
                                      : isOptChosen
                                      ? 'bg-rose-100/70 dark:bg-rose-900/40 border-rose-300 text-rose-950 dark:text-rose-200'
                                      : 'bg-white/80 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                                  }`}
                                >
                                  <span
                                    className={`w-5 h-5 rounded-full flex items-center justify-center font-bold text-[10px] shrink-0 ${
                                      isOptCorrect
                                        ? 'bg-emerald-600 text-white'
                                        : isOptChosen
                                        ? 'bg-rose-600 text-white'
                                        : 'bg-slate-200 dark:bg-slate-700'
                                    }`}
                                  >
                                    {optKey}
                                  </span>
                                  <span>{optVal}</span>
                                </div>
                              );
                            })}
                          </div>

                          {/* Verified Reference & In-Depth Explanation */}
                          <div className="p-3 bg-white/95 dark:bg-slate-800/90 rounded-xl border border-slate-200 dark:border-slate-700 space-y-1.5 shadow-2xs">
                            <div className="flex items-center gap-2 flex-wrap text-emerald-800 dark:text-emerald-300 font-bold text-[11px]">
                              <BookMarked className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                              {physicsPageRef ? (
                                <>
                                  <span>New School Physics (M.W. Anyakoha):</span>
                                  <span className="font-mono text-emerald-900 dark:text-emerald-200">
                                    {physicsPageRef.book}, {physicsPageRef.chapter} · {physicsPageRef.section}
                                  </span>
                                  <span className="px-2 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-900/60 text-emerald-900 dark:text-emerald-100 font-black text-[10px] border border-emerald-300 dark:border-emerald-700">
                                    {physicsPageRef.page}
                                  </span>
                                </>
                              ) : (
                                <>
                                  <span>
                                    {isCurrentBasicTest || q.bookTitle === 'UNIPORT BASIC QUESTION BANK' || q.subject === 'Basic Biology'
                                      ? 'Basic Question Bank Syllabus:'
                                      : 'Verified Textbook Reference:'}
                                  </span>
                                  <span className="font-mono text-emerald-900 dark:text-emerald-200">
                                    {q.textbookRef}
                                  </span>
                                </>
                              )}
                            </div>
                            <p className="text-slate-700 dark:text-slate-300 leading-relaxed font-normal pl-6">
                              {q.explanation}
                            </p>
                          </div>
                        </div>
                      );
                    })
                  )}
                </div>
              </div>

              {/* Done / Retake controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  type="button"
                  onClick={() => {
                    const finishedTestId = testCompleted?.testId;
                    setTestCompleted(null);
                    setTestStarted(false);
                    onClose();
                    if (typeof window !== 'undefined') {
                      window.dispatchEvent(new CustomEvent('jambix_open_history', { detail: { testId: finishedTestId } }));
                    }
                  }}
                  className="px-4 py-2 bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 dark:hover:bg-rose-900/60 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-900/60 text-xs font-bold rounded-xl cursor-pointer transition-colors flex items-center gap-1.5"
                >
                  <Clock className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                  <span>Go Through Test in History</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      handleStartExam();
                    }}
                    className="px-4 py-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200 text-xs font-bold rounded-xl cursor-pointer transition-colors"
                  >
                    Retake Exam
                  </button>
                  <button
                    onClick={() => {
                      setTestCompleted(null);
                      setTestStarted(false);
                      onClose();
                    }}
                    className="px-6 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl cursor-pointer transition-colors shadow-xs"
                  >
                    Finish Review &amp; Close
                  </button>
                </div>
              </div>
            </div>
          ) : !testStarted ? (
            /* ========================================================
               2. EXAM SETUP & YEAR SELECTION SCREEN (1978 - 2025)
               ======================================================== */
            <div className="space-y-5">
              {examMode === 'basic_100' || examMode === 'basic_50' ? (
                /* COMPACT UNIPORT BASIC CBT FORMAT SWITCHER */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setExamMode('basic_100');
                      setDuration(45);
                      setTimeLeftSeconds(45 * 60);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      examMode === 'basic_100'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200 shadow-2xs'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">100 questions, 45 mins</span>
                      <span className="text-[10px] font-black px-1.5 py-0.5 bg-emerald-600 text-white rounded">
                        100 Qs · 45 Mins
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setExamMode('basic_50');
                      setDuration(25);
                      setTimeLeftSeconds(25 * 60);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      examMode === 'basic_50'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200 shadow-2xs'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">50 questions, 25 mins</span>
                      <span className="text-[10px] font-black px-1.5 py-0.5 bg-slate-900 dark:bg-slate-700 text-white rounded">
                        50 Qs · 25 Mins
                      </span>
                    </div>
                  </button>
                </div>
              ) : examMode === 'topic_drill_100' || examMode === 'topic_drill_50' ? (
                /* COMPACT JAMB CBT TOPIC DRILLS FORMAT SWITCHER */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      setExamMode('topic_drill_100');
                      setDuration(45);
                      setTimeLeftSeconds(45 * 60);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      examMode === 'topic_drill_100'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200 shadow-2xs'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">100 questions, 45 mins</span>
                      <span className={`text-[10px] font-black px-1.5 py-0.5 text-white rounded ${
                        examMode === 'topic_drill_100' ? 'bg-emerald-600' : 'bg-slate-900 dark:bg-slate-700'
                      }`}>
                        100 Qs · 45 Mins
                      </span>
                    </div>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setExamMode('topic_drill_50');
                      setDuration(25);
                      setTimeLeftSeconds(25 * 60);
                    }}
                    className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                      examMode === 'topic_drill_50'
                        ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500 text-emerald-950 dark:text-emerald-200 shadow-2xs'
                        : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs">50 questions, 25 mins</span>
                      <span className={`text-[10px] font-black px-1.5 py-0.5 text-white rounded ${
                        examMode === 'topic_drill_50' ? 'bg-emerald-600' : 'bg-slate-900 dark:bg-slate-700'
                      }`}>
                        50 Qs · 25 Mins
                      </span>
                    </div>
                  </button>
                </div>
              ) : examMode === 'novel' ? (
                /* DEDICATED PRESCRIBED NOVEL CBT EXAM PANEL */
                <div className="space-y-4">
                  <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 border-2 border-emerald-500/50 text-white shadow-lg space-y-3 relative overflow-hidden">
                    <div className="absolute top-0 right-0 -mr-12 -mt-12 w-48 h-48 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

                    <div className="relative z-10 flex items-center justify-between">
                      <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-400/40">
                        <BookOpen className="w-3.5 h-3.5" />
                        <span>Official UTME Prescribed Novel</span>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                        {initialSubject || 'Prescribed Novel'} CBT Examination
                      </h3>
                      <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 leading-relaxed">
                        Practice chapter-by-chapter plot questions, character motivations, key dialogues, and literary themes from the prescribed JAMB UTME novel.
                      </p>
                    </div>

                    <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10 text-xs">
                      <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                        <span className="text-[10px] text-emerald-300 uppercase font-bold block">Examination Scope</span>
                        <span className="text-base sm:text-lg font-black text-white">30 Questions</span>
                        <span className="text-[10px] text-emerald-200/70 block">Prescribed Novel</span>
                      </div>
                      <div className="bg-white/5 p-3 rounded-xl border border-white/10">
                        <span className="text-[10px] text-emerald-300 uppercase font-bold block">Official CBT Timer</span>
                        <span className="text-base sm:text-lg font-black text-amber-300">20 Minutes</span>
                        <span className="text-[10px] text-emerald-200/70 block">Official 20-min timed drill</span>
                      </div>
                      <div className="bg-white/5 p-3 rounded-xl border border-white/10 col-span-2 sm:col-span-1">
                        <span className="text-[10px] text-emerald-300 uppercase font-bold block">Coverage</span>
                        <span className="text-base sm:text-lg font-black text-emerald-400">All Chapters</span>
                        <span className="text-[10px] text-emerald-200/70 block">Full Novel Mastery</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 mb-2">
                      1. Select Examination Mode
                    </label>
                    <div className="grid grid-cols-1 gap-3">
                      <button
                        type="button"
                        onClick={() => {
                          setExamMode('full');
                          setDuration(120);
                          setSelectedSubjects(['Use of English', 'Mathematics', 'Physics', 'Chemistry']);
                        }}
                        className={`p-3.5 rounded-xl border text-left transition-all cursor-pointer ${
                          examMode === 'full'
                            ? 'bg-rose-50 dark:bg-rose-950/40 border-rose-500 text-rose-950 dark:text-rose-200 shadow-2xs'
                            : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-xs">Full JAMB CBT Exam</span>
                          <span className="text-[10px] font-black px-1.5 py-0.5 bg-rose-600 text-white rounded">
                            180 Qs · Exactly 120 Mins
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-1">
                          60 English + 40 each for 3 other subjects. Exactly 120 minutes. Graded over 400.
                        </p>
                      </button>
                    </div>
                  </div>

                  {/* Year Selector (1978 to 2026) */}
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between mb-2">
                      <label htmlFor="cbt-modal-year-select" className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5 cursor-pointer">
                        <Calendar className="w-4 h-4 text-emerald-600" />
                        <span>2. Select UTME Past Questions Year (1978 – 2026)</span>
                      </label>
                      <span className="text-[11px] font-bold text-emerald-700 dark:text-emerald-400">
                        49 Examination Years
                      </span>
                    </div>

                    <div>
                      <select
                        id="cbt-modal-year-select"
                        value={selectedYear}
                        onChange={(e) => {
                          const val = e.target.value;
                          setSelectedYear(val === 'random' ? 'random' : parseInt(val, 10));
                        }}
                        className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold text-xs cursor-pointer shadow-2xs focus:ring-2 focus:ring-rose-500/30"
                      >
                        <option value="random">🌟 Random Cross-Year UTME Mix (1978 – 2026)</option>
                        <optgroup label="Recent UTME Years (2020 – 2026)">
                          {[2026, 2025, 2024, 2023, 2022, 2021, 2020].map((y) => (
                            <option key={y} value={y}>
                              JAMB UTME {y} (Official Authentic Paper)
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="2010 – 2019 Past Questions">
                          {[2019, 2018, 2017, 2016, 2015, 2014, 2013, 2012, 2011, 2010].map((y) => (
                            <option key={y} value={y}>
                              JAMB UTME {y}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="2000 – 2009 Past Questions">
                          {[2009, 2008, 2007, 2006, 2005, 2004, 2003, 2002, 2001, 2000].map((y) => (
                            <option key={y} value={y}>
                              JAMB UTME {y}
                            </option>
                          ))}
                        </optgroup>
                        <optgroup label="1978 – 1999 Classic Archive">
                          {JAMB_YEARS.filter((y) => y < 2000).map((y) => (
                            <option key={y} value={y}>
                              JAMB UTME {y} Classic
                            </option>
                          ))}
                        </optgroup>
                      </select>
                    </div>
                  </div>

                  {/* Subject Selection Dropdown Menus */}
                  <div className="space-y-3 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center justify-between">
                      <label className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                        <BookOpen className="w-4 h-4 text-emerald-600" />
                        <span>3. Select Subjects</span>
                      </label>
                      <span className="px-2.5 py-1 bg-white dark:bg-slate-700 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-600 rounded-full text-[11px] font-bold shadow-2xs">
                        All Subjects (18)
                      </span>
                    </div>

                    {examMode === 'single' ? (
                      <div>
                        <label className="block text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1.5">
                          Select Subject to Practice:
                        </label>
                        <select
                          value={selectedSubjects[0] || 'Use of English'}
                          onChange={(e) => setSelectedSubjects([e.target.value])}
                          className="w-full p-2.5 rounded-xl border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold text-xs cursor-pointer shadow-2xs focus:ring-2 focus:ring-rose-500/30"
                        >
                          {availableSubjects.map((sub) => (
                            <option key={sub.name} value={sub.name}>
                              {sub.name} ({sub.name === 'Use of English' ? '60 Qs' : '40 Qs'}) — Ref: {sub.book}
                            </option>
                          ))}
                        </select>
                      </div>
                    ) : (
                      <div className="space-y-2.5">
                        <p className="text-[11px] text-slate-500 dark:text-slate-400">
                          Use of English is compulsory. Open the dropdown menu below to choose your other 3 examination subjects:
                        </p>

                        {/* Slot 1: Use of English (Compulsory) */}
                        <div className="p-2.5 rounded-xl border border-emerald-300 dark:border-emerald-800 bg-white dark:bg-slate-900 flex items-center justify-between shadow-2xs">
                          <div>
                            <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-400 block tracking-wider">
                              Subject 1 · Compulsory
                            </span>
                            <span className="text-xs font-bold text-slate-900 dark:text-white">Use of English</span>
                          </div>
                          <span className="text-[10px] font-bold px-2 py-0.5 bg-emerald-100 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 rounded-md">
                            60 Qs
                          </span>
                        </div>

                        {/* Dropdown Menu Toggle for Subjects 2, 3, and 4 */}
                        <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xs overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setIsSubjectSelectionMenuOpen((prev) => !prev)}
                            aria-expanded={isSubjectSelectionMenuOpen}
                            className="w-full p-3 flex items-center justify-between gap-3 text-left hover:bg-slate-50 dark:hover:bg-slate-800/70 transition-colors cursor-pointer"
                          >
                            <div className="min-w-0">
                              <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 block">
                                Subjects 2, 3 &amp; 4 (40 Questions Each)
                              </span>
                              <span className="text-xs font-bold text-slate-900 dark:text-white block truncate mt-0.5">
                                {selectedSubjects[1] || 'Mathematics'}, {selectedSubjects[2] || 'Physics'}, {selectedSubjects[3] || 'Chemistry'}
                              </span>
                            </div>
                            <div className="flex items-center gap-1.5 shrink-0 text-xs font-bold text-slate-600 dark:text-slate-300">
                              <span>{isSubjectSelectionMenuOpen ? 'Hide' : 'Select'}</span>
                              <ChevronDown
                                className={`w-4 h-4 transition-transform duration-200 ${
                                  isSubjectSelectionMenuOpen ? 'rotate-180' : ''
                                }`}
                              />
                            </div>
                          </button>

                          {isSubjectSelectionMenuOpen && (
                            <div className="p-3 pt-2.5 border-t border-slate-200 dark:border-slate-700 bg-slate-50/70 dark:bg-slate-800/40 grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                              {/* Slot 2: Dropdown */}
                              <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xs">
                                <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                                  Subject 2 (40 Questions)
                                </label>
                                <select
                                  value={selectedSubjects[1] || 'Mathematics'}
                                  onChange={(e) => handleSlotSubjectChange(1, e.target.value)}
                                  className="w-full p-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs cursor-pointer focus:ring-1 focus:ring-rose-500"
                                >
                                  {availableSubjects.filter((s) => s.name !== 'Use of English').map((sub) => (
                                    <option key={sub.name} value={sub.name}>
                                      {sub.name}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {/* Slot 3: Dropdown */}
                              <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xs">
                                <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                                  Subject 3 (40 Questions)
                                </label>
                                <select
                                  value={selectedSubjects[2] || 'Physics'}
                                  onChange={(e) => handleSlotSubjectChange(2, e.target.value)}
                                  className="w-full p-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs cursor-pointer focus:ring-1 focus:ring-rose-500"
                                >
                                  {availableSubjects.filter((s) => s.name !== 'Use of English').map((sub) => (
                                    <option key={sub.name} value={sub.name}>
                                      {sub.name}
                                    </option>
                                  ))}
                                </select>
                              </div>

                              {/* Slot 4: Dropdown */}
                              <div className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xs">
                                <label className="text-[10px] font-bold uppercase text-slate-500 dark:text-slate-400 block mb-1">
                                  Subject 4 (40 Questions)
                                </label>
                                <select
                                  value={selectedSubjects[3] || 'Chemistry'}
                                  onChange={(e) => handleSlotSubjectChange(3, e.target.value)}
                                  className="w-full p-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xs cursor-pointer focus:ring-1 focus:ring-rose-500"
                                >
                                  {availableSubjects.filter((s) => s.name !== 'Use of English').map((sub) => (
                                    <option key={sub.name} value={sub.name}>
                                      {sub.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          ) : (
            /* ========================================================
               3. ACTIVE CBT EXAM SIMULATION (WITH SUBJECT QUICK JUMP)
               ======================================================== */
            <div className="space-y-4">
              {/* Subject Tabs & Quick Jump Selector (hidden in UNIPORT Basic mode to maximize question space) */}
              {!isCurrentBasicTest && (
                <>
                  <div
                    className={`grid grid-cols-2 ${
                      subjectPartitions.length >= 5 ? 'sm:grid-cols-3 lg:grid-cols-5' : 'sm:grid-cols-4'
                    } gap-2`}
                  >
                    {isCurrentNovelTest ? (
                      <div className="col-span-2 sm:col-span-4 p-3 rounded-xl bg-emerald-600 text-white shadow-sm flex items-center justify-between">
                        <div>
                          <span className="text-[10px] font-black uppercase tracking-wider text-emerald-100 block">
                            Prescribed Literature Novel Exam
                          </span>
                          <h4 className="text-xs sm:text-sm font-black">{initialSubject || 'Prescribed Novel'}</h4>
                        </div>
                        <span className="text-xs font-black bg-white/20 px-2.5 py-1 rounded-lg">
                          {activeQuestions.length} Questions · 20 Mins
                        </span>
                      </div>
                    ) : (
                      subjectPartitions.map((part, pIdx) => {
                        const isCurrentSubject = activeQuestions[currentQuestionIndex]?.subject === part.subject;
                        return (
                          <button
                            key={part.subject}
                            type="button"
                            onClick={() => setCurrentQuestionIndex(part.startIndex)}
                            className={`p-2.5 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                              isCurrentSubject
                                ? 'bg-rose-600 text-white border-rose-700 shadow-md ring-2 ring-rose-400/50'
                                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-slate-300 dark:hover:border-slate-600'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span
                                className={`text-[10px] font-black uppercase tracking-wider ${
                                  isCurrentSubject ? 'text-rose-100' : 'text-slate-500 dark:text-slate-400'
                                }`}
                              >
                                Subject {pIdx + 1}
                              </span>
                              <span
                                className={`text-[10px] font-black px-1.5 py-0.5 rounded ${
                                  isCurrentSubject
                                    ? 'bg-white/25 text-white'
                                    : 'bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300'
                                }`}
                              >
                                {part.count} Qs
                              </span>
                            </div>
                            <div className="mt-1 font-bold text-xs truncate">
                              {part.subject}
                            </div>
                            <div
                              className={`mt-1 text-[10px] font-medium ${
                                isCurrentSubject ? 'text-rose-100' : 'text-emerald-600 dark:text-emerald-400'
                              }`}
                            >
                              {part.answeredCount} of {part.count} Answered
                            </div>
                          </button>
                        );
                      })
                    )}
                  </div>

                  {/* Subject Quick Jump Selector */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 p-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <label htmlFor="cbt-active-subject-select" className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center gap-1.5 shrink-0 cursor-pointer">
                        <BookOpen className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400" />
                        <span>Jump to Subject:</span>
                      </label>
                      <select
                        id="cbt-active-subject-select"
                        value={activeQuestions[currentQuestionIndex]?.subject || 'Use of English'}
                        onChange={(e) => {
                          if (isCurrentNovelTest) return;
                          const targetSub = e.target.value;
                          const part = subjectPartitions.find((p) => p.subject === targetSub);
                          if (part) {
                            setCurrentQuestionIndex(part.startIndex);
                          }
                        }}
                        className="w-full sm:max-w-xs px-3 py-1.5 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 text-slate-900 dark:text-white font-bold text-xs cursor-pointer shadow-2xs focus:ring-2 focus:ring-rose-500/30"
                      >
                        {isCurrentNovelTest ? (
                          <option value={initialSubject || 'Prescribed Novel'}>
                            {initialSubject || 'Prescribed Novel'} ({activeQuestions.filter((_, idx) => selectedAnswers[idx]).length}/{activeQuestions.length} Answered)
                          </option>
                        ) : (
                          subjectPartitions.map((part) => (
                            <option key={part.subject} value={part.subject}>
                              {part.subject} ({part.count} Questions · {part.answeredCount}/{part.count} Answered)
                            </option>
                          ))
                        )}
                      </select>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-400 shrink-0">
                      <span className="text-[11px] text-slate-500 dark:text-slate-400">Subject Progress:</span>
                      <span className="font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/60 px-2 py-0.5 rounded-md border border-emerald-200 dark:border-emerald-900/60 text-xs">
                        {isCurrentNovelTest
                          ? `${activeQuestions.filter((_, idx) => selectedAnswers[idx]).length} of ${activeQuestions.length} Answered`
                          : `${currentPartition?.answeredCount || 0} of ${currentPartition?.count || 0} Answered (${activeQuestions[currentQuestionIndex]?.subject || ''})`}
                      </span>
                    </div>
                  </div>
                </>
              )}

              {/* Question Metadata & Timer Bar - Clean and Uncluttered */}
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800 flex-wrap gap-2">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="px-2.5 py-1 bg-rose-600 text-white rounded-lg font-black text-xs shadow-2xs">
                    {activeQuestions[currentQuestionIndex]?.subject}
                  </span>
                  <span className="text-xs font-bold text-slate-900 dark:text-white bg-slate-100 dark:bg-slate-800 px-2.5 py-1 rounded-lg border border-slate-200 dark:border-slate-700">
                    Question {currentSubjectQNum} of {currentSubjectTotal}
                  </span>
                  <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">
                    (Overall CBT Q{currentQuestionIndex + 1} of {activeQuestions.length})
                  </span>
                  {(activeQuestions[currentQuestionIndex]?.imageSvg || activeQuestions[currentQuestionIndex]?.imageUrl) && (
                    <span className="px-2 py-0.5 bg-indigo-100 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 rounded font-black text-[10px] flex items-center gap-1">
                      <span>📊</span> Diagram
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsCalculatorOpen((prev) => !prev)}
                    className={`flex items-center gap-1.5 text-xs font-bold px-2.5 py-1 rounded-xl transition-all cursor-pointer border ${
                      isCalculatorOpen
                        ? 'bg-amber-500 text-slate-950 border-amber-600 font-black shadow-xs ring-2 ring-amber-400/50'
                        : 'bg-white dark:bg-slate-800 hover:bg-slate-100 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border-slate-200 dark:border-slate-700'
                    }`}
                    title={isCurrentBasicTest ? 'Toggle On-Screen Calculator' : 'JAMB CBT On-Screen Calculator'}
                  >
                    <Calculator className="w-3.5 h-3.5 text-amber-500" />
                    <span>Calculator</span>
                  </button>

                  <div
                    className="flex items-center gap-1.5 text-rose-600 dark:text-rose-400 font-mono font-black text-sm bg-rose-50 dark:bg-rose-950/40 px-3 py-1 rounded-xl border border-rose-200/60 dark:border-rose-900/60"
                    title={
                      isCurrentBasicTest
                        ? `UNIPORT Basic CBT Countdown: ${duration} Minutes`
                        : 'Authentic JAMB CBT Countdown: Exactly 120 Minutes'
                    }
                  >
                    <Clock className="w-4 h-4 animate-pulse" />
                    <span>{formattedTime}</span>
                    <span className="text-[10px] font-sans font-extrabold text-rose-500/80 uppercase">
                      Mins
                    </span>
                  </div>
                </div>
              </div>

              {/* Question Card - Clean, readable, with redundant tags stripped */}
              <div className="p-4 sm:p-5 bg-slate-50 dark:bg-slate-800/80 rounded-2xl border border-slate-200 dark:border-slate-700 space-y-3">
                <p className="text-sm sm:text-base font-semibold text-slate-900 dark:text-slate-100 leading-relaxed whitespace-pre-line">
                  {(activeQuestions[currentQuestionIndex]?.text || '').replace(/^\[JAMB UTME[^\]]+\]\s*/i, '')}
                </p>

                {/* Question Image/Diagram if present */}
                {(activeQuestions[currentQuestionIndex]?.imageSvg || activeQuestions[currentQuestionIndex]?.imageUrl) && (
                  <QuestionImageDisplay
                    imageSvg={activeQuestions[currentQuestionIndex]?.imageSvg}
                    imageUrl={activeQuestions[currentQuestionIndex]?.imageUrl}
                    caption={activeQuestions[currentQuestionIndex]?.imageCaption}
                    alt={activeQuestions[currentQuestionIndex]?.imageAlt}
                  />
                )}
              </div>

              {/* Options - Spacious, touch-friendly */}
              <div className="space-y-2.5">
                {activeQuestions[currentQuestionIndex] &&
                  Object.entries(activeQuestions[currentQuestionIndex].options).map(([key, val]) => {
                    const isChecked = selectedAnswers[currentQuestionIndex] === key;
                    return (
                      <button
                        key={key}
                        onClick={() =>
                          setSelectedAnswers({
                            ...selectedAnswers,
                            [currentQuestionIndex]: key,
                          })
                        }
                        className={`w-full p-3.5 rounded-xl border text-left text-xs sm:text-sm flex items-center gap-3 transition-all cursor-pointer ${
                          isChecked
                            ? 'bg-blue-50 dark:bg-blue-950/40 border-blue-500 text-blue-950 dark:text-blue-200 font-semibold shadow-2xs ring-2 ring-blue-500/40'
                            : 'bg-white dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700/60'
                        }`}
                      >
                        <span
                          className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                            isChecked
                              ? 'bg-blue-600 text-white shadow-xs'
                              : 'bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-600'
                          }`}
                        >
                          {key}
                        </span>
                        <span className="leading-snug">{val}</span>
                      </button>
                    );
                  })}
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between pt-3 border-t border-slate-200 dark:border-slate-800">
                <button
                  disabled={currentQuestionIndex === 0}
                  onClick={() => setCurrentQuestionIndex((prev) => prev - 1)}
                  className="px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer transition-colors flex items-center gap-1"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>Previous</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const newAns = { ...selectedAnswers };
                      delete newAns[currentQuestionIndex];
                      setSelectedAnswers(newAns);
                    }}
                    className="px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 dark:hover:text-white cursor-pointer transition-colors"
                  >
                    Clear
                  </button>

                  {currentQuestionIndex < activeQuestions.length - 1 ? (
                    <button
                      onClick={() => setCurrentQuestionIndex((prev) => prev + 1)}
                      className="px-5 py-2 bg-slate-900 hover:bg-slate-800 dark:bg-slate-700 dark:hover:bg-slate-600 text-white rounded-xl text-xs font-bold cursor-pointer transition-colors flex items-center gap-1"
                    >
                      <span>Next</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  ) : (
                    <button
                      onClick={submitExam}
                      className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold cursor-pointer flex items-center gap-1.5 shadow-xs transition-colors"
                    >
                      <Award className="w-4 h-4" />
                      <span>Submit Exam</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Question Number Palette */}
              <div className="mt-2 p-3 bg-slate-50 dark:bg-slate-800/60 rounded-xl border border-slate-200 dark:border-slate-700 space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs gap-1">
                  <span className="font-bold text-slate-800 dark:text-slate-200 flex items-center gap-1.5">
                    <span>
                      {isCurrentBasicTest
                        ? 'Question Palette'
                        : `${activeQuestions[currentQuestionIndex]?.subject} Question Palette`}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-rose-100 dark:bg-rose-950/60 text-rose-700 dark:text-rose-300 font-extrabold">
                      {isCurrentBasicTest ? activeQuestions.length : currentSubjectTotal} Questions
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-500">
                    Click any number to jump directly to that question
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-1">
                  {(isCurrentBasicTest
                    ? activeQuestions.map((_, i) => ({ globalIndex: i, subjectNumber: i + 1 }))
                    : currentPartitionQuestions
                  ).map(({ globalIndex, subjectNumber }) => {
                    const isCurrent = globalIndex === currentQuestionIndex;
                    const isAnswered = Boolean(selectedAnswers[globalIndex]);
                    return (
                      <button
                        key={globalIndex}
                        type="button"
                        onClick={() => setCurrentQuestionIndex(globalIndex)}
                        className={`w-7 h-7 rounded-lg text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                          isCurrent
                            ? 'bg-rose-600 text-white shadow-xs ring-2 ring-rose-400'
                            : isAnswered
                            ? 'bg-emerald-600 text-white shadow-2xs'
                            : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 dark:hover:bg-slate-600'
                        }`}
                        title={`Question ${subjectNumber} ${isAnswered ? '(Answered)' : '(Unanswered)'}`}
                      >
                        {subjectNumber}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer (Setup Mode) */}
        {!testStarted && !testCompleted && (
          <div className="px-5 py-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/90 flex items-center justify-end">
            <button
              onClick={handleStartExam}
              className="w-full sm:w-auto px-8 py-3 bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-black tracking-wide rounded-xl shadow-md flex items-center justify-center gap-2 transition-all cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>
                {examMode === 'basic_100'
                  ? 'START UNIPORT BASIC CBT EXAM (100 Qs · 45 MINS)'
                  : examMode === 'basic_50'
                  ? 'START UNIPORT BASIC CBT EXAM (50 Qs · 25 MINS)'
                  : examMode === 'topic_drill_100'
                  ? 'START JAMB CBT TOPIC DRILLS (100 Qs · 45 MINS)'
                  : examMode === 'topic_drill_50'
                  ? 'START JAMB CBT TOPIC DRILLS (50 Qs · 25 MINS)'
                  : examMode === 'novel'
                  ? 'START PRESCRIBED NOVEL CBT EXAM (30 Qs)'
                  : 'START EXAM NOW'}
              </span>
            </button>
          </div>
        )}
      </div>

      {/* Basic Tab In-Test Exit Confirmation Popup */}
      {isCurrentBasicTest && testStarted && !testCompleted && showBasicExitConfirm && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-xs animate-in fade-in"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="basic-exit-confirm-title"
        >
          <div className="w-full max-w-sm rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-2xl p-6 text-center space-y-5">
            <div className="space-y-2">
              <h4
                id="basic-exit-confirm-title"
                className="text-lg font-extrabold text-slate-900 dark:text-white"
              >
                Are you sure you want to exit?
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your current test progress will not be saved if you leave now.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowBasicExitConfirm(false);
                  setIsCalculatorOpen(false);
                  onClose();
                }}
                className="px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 active:bg-red-800 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                Exit
              </button>
              <button
                type="button"
                onClick={() => setShowBasicExitConfirm(false)}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-sm font-bold shadow-xs transition-colors cursor-pointer"
              >
                Stay
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Official Draggable JAMB CBT On-Screen Calculator */}
      <JambCalculator
        isOpen={isCalculatorOpen}
        onClose={() => setIsCalculatorOpen(false)}
      />
    </div>
  );
};
