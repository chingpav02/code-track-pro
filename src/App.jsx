import React, { useState, useEffect, useMemo } from 'react';
import {
  Home,
  BookOpen,
  Code2,
  GraduationCap,
  Layers,
  BarChart3,
  Printer,
  Flame,
  Clock,
  Play,
  Pause,
  Save,
  Terminal,
  CheckCircle2,
  LayoutGrid,
  X,
  Braces,
  Zap
} from 'lucide-react';
import { createInitialState, formatDateISO } from './data/defaultData';
import { computeCodeStats } from './utils/analytics';
import DashboardView from './components/DashboardView';
import LearnView from './components/LearnView';
import JsStudioView from './components/JsStudioView';
import LabsView from './components/LabsView';
import ExamsAndBugsView from './components/ExamsAndBugsView';
import FlashcardsView from './components/FlashcardsView';
import AnalyticsView from './components/AnalyticsView';
import PrintDocsView from './components/PrintDocsView';
import { SymbolsDrawer } from './components/SymbolsGuide';

const STORAGE_KEY = 'codetrack_pro_state_v1';
const SESSION_STORAGE_KEY = 'codetrack_pro_session_v1';
const TAB_STORAGE_KEY = 'codetrack_pro_tab_v1';
const LANG_STORAGE_KEY = 'codetrack_pro_lang_v1';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'ទំព័រដើម', mobileLabel: 'ដើម', sub: 'Roadmap & Daily', icon: Home },
  { id: 'learn', label: 'បន្ទប់រៀន L1–L5', mobileLabel: 'រៀន', sub: 'OOP, DSA & Visual', icon: BookOpen },
  { id: 'jsstudio', label: 'JS • HTML • Vue • React', mobileLabel: 'JS/Web', sub: 'Syntax & Frameworks', icon: Zap },
  { id: 'labs', label: 'Coding Labs', mobileLabel: 'Labs', sub: 'JS Runner & Bugs', icon: Code2 },
  { id: 'exams', label: 'ប្រឡង & Bug Log', mobileLabel: 'ប្រឡង', sub: 'Mocks & Journal', icon: GraduationCap },
  { id: 'flashcards', label: 'Flashcards SRS', mobileLabel: 'Cards', sub: 'Interview Recall', icon: Layers },
  { id: 'analytics', label: 'វិភាគជំនាញ', mobileLabel: 'វិភាគ', sub: '6-Pillar Radar', icon: BarChart3 },
  { id: 'print', label: 'Print A4 & កំណត់', mobileLabel: 'Print', sub: 'Cheat Sheets', icon: Printer }
];

const MOBILE_PRIMARY_IDS = ['dashboard', 'learn', 'jsstudio', 'labs'];

export default function App() {
  const [state, setState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && parsed.profile) return parsed;
      }
    } catch {
      // fallback
    }
    return createInitialState();
  });

  const [activeTab, setActiveTab] = useState(() => {
    try {
      const saved = localStorage.getItem(TAB_STORAGE_KEY);
      if (saved && NAV_ITEMS.some((n) => n.id === saved)) return saved;
    } catch {
      // ignore
    }
    return 'dashboard';
  });

  const [codeLang, setCodeLang] = useState(() => {
    try {
      return localStorage.getItem(LANG_STORAGE_KEY) === 'java' ? 'java' : 'js';
    } catch {
      return 'js';
    }
  });

  const [selectedLevelFilter, setSelectedLevelFilter] = useState('ALL');
  const [activeLessonId, setActiveLessonId] = useState(null);
  const [moreOpen, setMoreOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState('');
  const [symbolsModalOpen, setSymbolsModalOpen] = useState(false);
  const [focusedSymbolId, setFocusedSymbolId] = useState(null);
  const [jsStudioSubTab, setJsStudioSubTab] = useState('quick');

  // Persistent Study Timer
  const [studySession, setStudySession] = useState(() => {
    try {
      const saved = localStorage.getItem(SESSION_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed.accumulatedSec === 'number') return parsed;
      }
    } catch {
      // ignore
    }
    return { running: false, startedAtMs: null, accumulatedSec: 0 };
  });
  const [nowMs, setNowMs] = useState(() => Date.now());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state]);

  useEffect(() => {
    try {
      localStorage.setItem(TAB_STORAGE_KEY, activeTab);
    } catch {
      // ignore
    }
  }, [activeTab]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_STORAGE_KEY, codeLang);
    } catch {
      // ignore
    }
  }, [codeLang]);

  useEffect(() => {
    try {
      localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(studySession));
    } catch {
      // ignore
    }
  }, [studySession]);

  useEffect(() => {
    if (!studySession.running) return;
    const id = setInterval(() => setNowMs(Date.now()), 1000);
    return () => clearInterval(id);
  }, [studySession.running]);

  const elapsedSec = useMemo(() => {
    const extra =
      studySession.running && studySession.startedAtMs
        ? Math.max(0, Math.floor((nowMs - studySession.startedAtMs) / 1000))
        : 0;
    return studySession.accumulatedSec + extra;
  }, [studySession, nowMs]);

  const stats = useMemo(() => computeCodeStats(state), [state]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 2800);
  };

  const logActivity = (minutesToAdd, activityLabel) => {
    const todayIso = formatDateISO(new Date());
    setState((prev) => {
      const prevLogs = prev.studyLogs || {};
      const dayRec = prevLogs[todayIso] || { minutes: 0, sessions: 0, activities: [] };
      const activities = activityLabel
        ? Array.from(new Set([...(dayRec.activities || []), activityLabel]))
        : dayRec.activities || [];
      return {
        ...prev,
        studyLogs: {
          ...prevLogs,
          [todayIso]: {
            minutes: (dayRec.minutes || 0) + minutesToAdd,
            sessions: (dayRec.sessions || 0) + (minutesToAdd > 0 ? 1 : 0),
            activities
          }
        }
      };
    });
  };

  const handleToggleTimer = () => {
    if (studySession.running) {
      const extra = studySession.startedAtMs
        ? Math.max(0, Math.floor((Date.now() - studySession.startedAtMs) / 1000))
        : 0;
      setStudySession({
        running: false,
        startedAtMs: null,
        accumulatedSec: studySession.accumulatedSec + extra
      });
    } else {
      setNowMs(Date.now());
      setStudySession((prev) => ({
        ...prev,
        running: true,
        startedAtMs: Date.now()
      }));
    }
  };

  const handleSaveTimerSession = () => {
    const mins = Math.max(1, Math.round(elapsedSec / 60));
    logActivity(mins, `Study Session (${mins}m)`);
    setStudySession({ running: false, startedAtMs: null, accumulatedSec: 0 });
    showToast(`បានកត់ត្រាការរៀន ${mins} នាទីចូលថ្ងៃនេះ!`);
  };

  const handleSelectLesson = (lessonId) => {
    setActiveLessonId(lessonId);
    if (lessonId) {
      setState((prev) => ({
        ...prev,
        lastStudy: { lessonId, updatedAt: formatDateISO(new Date()) }
      }));
    }
  };

  const handleCompleteLesson = (lessonId) => {
    setState((prev) => ({
      ...prev,
      completedLessons: {
        ...(prev.completedLessons || {}),
        [lessonId]: !prev.completedLessons?.[lessonId]
      }
    }));
    logActivity(10, `Lesson: ${lessonId}`);
    showToast('បានអាប់ដេតវឌ្ឍនភាពមេរៀន!');
  };

  const handleMarkSolved = (bucketKey, itemId, label) => {
    setState((prev) => ({
      ...prev,
      [bucketKey]: {
        ...(prev[bucketKey] || {}),
        [itemId]: true
      }
    }));
    logActivity(5, label);
    showToast('អស្ចារ្យ! បានកត់ត្រាលទ្ធផលជោគជ័យ!');
  };

  const handleSaveExamResult = (result) => {
    setState((prev) => {
      const newBugs = (result.wrongItems || []).slice(0, 3).map((w, idx) => ({
        id: `bug-ex-${Date.now()}-${idx}`,
        title: `Exam Review: ${w.question.slice(0, 60)}...`,
        category: 'Logic & JS',
        errorMessage: `Correct answer: ${w.correctAnswer}`,
        rootCauseKm: 'ចម្លើយខុសក្នុងការប្រឡងសាកល្បង',
        solutionKm: w.explanationKm,
        mastered: false,
        createdAt: result.date
      }));
      return {
        ...prev,
        examHistory: [result, ...(prev.examHistory || [])],
        bugJournal: [...newBugs, ...(prev.bugJournal || [])]
      };
    });
    logActivity(10, `Mock Exam: ${result.scorePct}%`);
    showToast(`រក្សាទុកពិន្ទុ ${result.scorePct}% រួចរាល់!`);
  };

  const formatHMS = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const currentNav = NAV_ITEMS.find((n) => n.id === activeTab) || NAV_ITEMS[0];

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[#F5F7FB] text-slate-900">
      {/* Desktop Sidebar */}
      <aside className="no-print hidden lg:flex lg:w-64 lg:flex-col lg:fixed lg:inset-y-0 bg-white border-r border-slate-200/80 z-30">
        <div className="h-16 px-5 flex items-center gap-2.5 border-b border-slate-100">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-600 to-teal-600 text-white flex items-center justify-center shadow-sm">
            <Terminal className="w-5 h-5" />
          </div>
          <div>
            <div className="text-sm font-extrabold tracking-tight text-slate-900">CodeTrack Pro</div>
            <div className="text-[10px] font-bold text-emerald-700">OOP • DSA • Workplace (:5176)</div>
          </div>
        </div>

        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (item.id !== 'learn') setActiveLessonId(null);
                }}
                className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl text-left transition cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-600/20'
                    : 'text-slate-700 hover:bg-slate-100'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">{item.label}</div>
                  <div className={`text-[10px] truncate ${active ? 'text-emerald-100' : 'text-slate-400'}`}>
                    {item.sub}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>

        <div className="p-3.5 border-t border-slate-100 space-y-2">
          <div className="rounded-2xl bg-slate-900 text-white p-3 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-emerald-300 inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> Study Timer
              </span>
              <span className="font-mono-num font-extrabold">{formatHMS(elapsedSec)}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <button
                onClick={handleToggleTimer}
                className="flex-1 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold inline-flex items-center justify-center gap-1 cursor-pointer"
              >
                {studySession.running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                {studySession.running ? 'Pause' : 'Start'}
              </button>
              {elapsedSec >= 10 && (
                <button
                  onClick={handleSaveTimerSession}
                  className="px-2.5 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  title="Save study time"
                >
                  <Save className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 lg:pl-64 flex flex-col min-w-0">
        {/* Top App Bar */}
        <header className="no-print sticky top-0 z-20 h-14 lg:h-16 bg-white/90 backdrop-blur-md border-b border-slate-200/80 px-4 sm:px-6 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="lg:hidden w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Terminal className="w-4 h-4" />
            </div>
            <div className="min-w-0">
              <h1 className="text-sm sm:text-base font-extrabold text-slate-900 truncate">{currentNav.label}</h1>
              <div className="text-[10px] text-slate-500 hidden sm:block">
                CodeTrack Pro • មូលដ្ឋានគ្រឹះកូដ OOP, DSA &amp; ត្រៀមចូលធ្វើការ
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Quick Code Symbols Guide Button */}
            <button
              onClick={() => {
                setFocusedSymbolId(null);
                setSymbolsModalOpen(true);
              }}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 hover:bg-emerald-100 text-xs font-extrabold transition cursor-pointer"
              title="វចនានុក្រមសញ្ញាកូដ (..., `, $, =>, ?.)"
            >
              <Braces className="w-3.5 h-3.5" />
              <span>សញ្ញាកូដ</span>
            </button>

            {/* Global Dual Language Switch JS <-> Java */}
            <div className="inline-flex rounded-xl bg-slate-100 p-0.5 border border-slate-200">
              {[
                { id: 'js', label: 'JS' },
                { id: 'java', label: 'Java' }
              ].map((l) => (
                <button
                  key={l.id}
                  onClick={() => setCodeLang(l.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                    codeLang === l.id ? 'bg-slate-900 text-emerald-300' : 'text-slate-600'
                  }`}
                >
                  {l.label}
                </button>
              ))}
            </div>

            <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono-num font-extrabold">
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              {stats.streak}
            </div>
          </div>
        </header>

        {/* Active View */}
        <main className="flex-1 px-3.5 sm:px-6 py-4 sm:py-6 pb-24 lg:pb-8 max-w-6xl w-full mx-auto">
          {activeTab === 'dashboard' && (
            <DashboardView
              state={state}
              stats={stats}
              codeLang={codeLang}
              timerRunning={studySession.running}
              onToggleTimer={handleToggleTimer}
              onNavigate={(tabId, subTab) => {
                if (tabId === 'jsstudio' && subTab) setJsStudioSubTab(subTab);
                setActiveTab(tabId);
              }}
              onOpenLevel={(lvl) => {
                setSelectedLevelFilter(lvl);
                setActiveLessonId(null);
                setActiveTab('learn');
              }}
              onResumeLesson={(lessonId) => {
                handleSelectLesson(lessonId);
                setActiveTab('learn');
              }}
            />
          )}

          {activeTab === 'learn' && (
            <LearnView
              state={state}
              codeLang={codeLang}
              onChangeCodeLang={setCodeLang}
              selectedLevelFilter={selectedLevelFilter}
              onChangeLevelFilter={setSelectedLevelFilter}
              activeLessonId={activeLessonId}
              onSelectLesson={handleSelectLesson}
              onCompleteLesson={handleCompleteLesson}
              onNavigateLabs={() => setActiveTab('labs')}
              onOpenJsStudio={(subTab = 'frontend') => {
                setJsStudioSubTab(subTab);
                setActiveTab('jsstudio');
              }}
              onOpenSymbol={(symId) => {
                setFocusedSymbolId(symId);
                setSymbolsModalOpen(true);
              }}
            />
          )}

          {activeTab === 'jsstudio' && (
            <JsStudioView
              initialSubTab={jsStudioSubTab}
              onLogActivity={logActivity}
              onOpenSymbol={(symId) => {
                setFocusedSymbolId(symId);
                setSymbolsModalOpen(true);
              }}
            />
          )}

          {activeTab === 'labs' && (
            <LabsView
              state={state}
              onMarkSolved={handleMarkSolved}
              onOpenSymbol={(symId) => {
                setFocusedSymbolId(symId);
                setSymbolsModalOpen(true);
              }}
            />
          )}

          {activeTab === 'exams' && (
            <ExamsAndBugsView
              state={state}
              onSaveExamResult={handleSaveExamResult}
              onAddBug={(bug) => {
                setState((prev) => ({
                  ...prev,
                  bugJournal: [bug, ...(prev.bugJournal || [])]
                }));
                showToast('បានបន្ថែម Bug ថ្មីចូល Journal!');
              }}
              onToggleBugMastered={(bugId) => {
                setState((prev) => ({
                  ...prev,
                  bugJournal: (prev.bugJournal || []).map((b) =>
                    b.id === bugId ? { ...b, mastered: !b.mastered } : b
                  )
                }));
              }}
              onDeleteBug={(bugId) => {
                setState((prev) => ({
                  ...prev,
                  bugJournal: (prev.bugJournal || []).filter((b) => b.id !== bugId)
                }));
              }}
            />
          )}

          {activeTab === 'flashcards' && (
            <FlashcardsView
              state={state}
              onRateCard={(cardId, rec) => {
                setState((prev) => ({
                  ...prev,
                  srsProgress: { ...(prev.srsProgress || {}), [cardId]: rec }
                }));
                logActivity(1, 'Flashcard Review');
              }}
              onAddCustomCard={(card) => {
                setState((prev) => ({
                  ...prev,
                  customFlashcards: [card, ...(prev.customFlashcards || [])]
                }));
                showToast('បានបន្ថែម Flashcard ថ្មី!');
              }}
            />
          )}

          {activeTab === 'analytics' && <AnalyticsView state={state} stats={stats} />}

          {activeTab === 'print' && (
            <PrintDocsView
              state={state}
              onUpdateProfile={(profile) => {
                setState((prev) => ({ ...prev, profile }));
                showToast('បានរក្សាទុក Profile!');
              }}
              onImportState={(imported) => setState(imported)}
              onResetAll={(fresh) => {
                setState(fresh);
                showToast('បាន Reset ទិន្នន័យរួចរាល់');
              }}
            />
          )}
        </main>
      </div>

      {/* Mobile Bottom Nav */}
      <nav className="no-print lg:hidden fixed bottom-0 inset-x-0 bg-white/95 backdrop-blur-md border-t border-slate-200 z-30 safe-bottom">
        <div className="grid grid-cols-5">
          {MOBILE_PRIMARY_IDS.map((id) => {
            const item = NAV_ITEMS.find((n) => n.id === id);
            const Icon = item.icon;
            const active = activeTab === id;
            return (
              <button
                key={id}
                onClick={() => {
                  setActiveTab(id);
                  setMoreOpen(false);
                }}
                className={`py-2 flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold cursor-pointer ${
                  active ? 'text-emerald-600' : 'text-slate-500'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.mobileLabel}</span>
              </button>
            );
          })}
          <button
            onClick={() => setMoreOpen((v) => !v)}
            className={`py-2 flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold cursor-pointer ${
              ['exams', 'flashcards', 'analytics', 'print'].includes(activeTab) ? 'text-emerald-600' : 'text-slate-500'
            }`}
          >
            <LayoutGrid className="w-5 h-5" />
            <span>បន្ថែម</span>
          </button>
        </div>
      </nav>

      {/* Mobile More Sheet */}
      {moreOpen && (
        <div
          className="no-print lg:hidden fixed inset-0 bg-black/40 z-40 flex items-end"
          onClick={() => setMoreOpen(false)}
        >
          <div
            className="animate-sheet-up w-full bg-white rounded-t-3xl p-5 space-y-3"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-extrabold text-slate-900">មុខងារបន្ថែម</span>
              <button onClick={() => setMoreOpen(false)} className="p-1 text-slate-500 cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['exams', 'flashcards', 'analytics', 'print'].map((id) => {
                const item = NAV_ITEMS.find((n) => n.id === id);
                const Icon = item.icon;
                return (
                  <button
                    key={id}
                    onClick={() => {
                      setActiveTab(id);
                      setMoreOpen(false);
                    }}
                    className="rounded-2xl border border-slate-200 bg-slate-50 p-3 flex flex-col items-center gap-1.5 text-xs font-bold text-slate-800 cursor-pointer"
                  >
                    <Icon className="w-5 h-5 text-emerald-600" />
                    <span>{item.mobileLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Symbols Dictionary Modal / Drawer */}
      <SymbolsDrawer
        open={symbolsModalOpen}
        focusSymbolId={focusedSymbolId}
        onClose={() => setSymbolsModalOpen(false)}
      />

      {/* Toast */}
      {toastMsg && (
        <div className="no-print fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 rounded-2xl bg-slate-900 text-white px-4 py-2.5 shadow-lg text-xs font-bold inline-flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          {toastMsg}
        </div>
      )}
    </div>
  );
}
