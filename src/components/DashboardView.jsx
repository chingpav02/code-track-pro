import React, { useMemo } from 'react';
import {
  Flame,
  Clock,
  Play,
  BookOpen,
  Code2,
  Bug,
  Printer,
  ChevronRight,
  CheckCircle2,
  Circle,
  Cpu,
  Target,
  Sparkles,
  BarChart3,
  Zap
} from 'lucide-react';
import { PILLARS_META, DAY_LABELS_KM } from '../data/defaultData';
import { LESSONS_DATA } from '../data/lessonsData';

export default function DashboardView({
  state,
  stats,
  codeLang,
  timerRunning,
  onToggleTimer,
  onNavigate,
  onOpenLevel,
  onResumeLesson
}) {
  const now = new Date();
  const dayLabel = DAY_LABELS_KM[now.getDay()];
  const weakestMeta = PILLARS_META[stats.weakestPillar[0]];
  const dailyPct = Math.min(100, Math.round((stats.todayMinutes / Math.max(1, stats.dailyTarget)) * 100));

  const greetingText = useMemo(() => {
    const h = now.getHours();
    if (h < 12) return 'អរុណសួស្ដី';
    if (h < 18) return 'ទិវាសួស្ដី';
    return 'សាយ័ណ្ហសួស្ដី';
  }, [now]);

  const nextRecommendedLesson = useMemo(() => {
    return LESSONS_DATA.find((l) => !state.completedLessons?.[l.id]) || LESSONS_DATA[0];
  }, [state.completedLessons]);

  const activeBugsCount = (state.bugJournal || []).filter((b) => !b.mastered).length;

  return (
    <div className="space-y-5">
      {/* Hero Card */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-600 via-teal-600 to-slate-900 p-5 sm:p-7 text-white shadow-lg shadow-emerald-600/20">
        <div className="pointer-events-none absolute -top-12 -right-12 w-48 h-48 rounded-full bg-white/10 blur-2xl" />
        <div className="pointer-events-none absolute -bottom-16 -left-12 w-44 h-44 rounded-full bg-black/20 blur-2xl" />

        <div className="relative flex flex-col gap-4">
          <div className="flex items-start justify-between gap-3">
            <div className="min-w-0">
              <div className="text-xs font-semibold text-emerald-100">
                {greetingText}, {state.profile.name} • ថ្ងៃ{dayLabel.full} • {state.profile.targetRole}
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight mt-1 leading-snug">
                រៀនមូលដ្ឋានកូដ OOP &amp; DSA ឱ្យច្បាស់ដើម្បីឈានជើងចូលការងារ!
              </h2>
            </div>
            <div className="shrink-0 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-white/15 backdrop-blur-md border border-white/20 text-xs font-extrabold font-mono-num">
              <Flame className="w-4 h-4 text-amber-300" />
              {stats.streak} ថ្ងៃ
            </div>
          </div>

          {/* Daily 45m progress */}
          <div className="rounded-2xl bg-black/20 border border-white/10 p-3.5">
            <div className="flex items-center justify-between text-xs mb-1.5">
              <span className="font-bold text-emerald-100 inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                គោលដៅហ្វឹកហាត់ថ្ងៃនេះ ({stats.todayMinutes} / {stats.dailyTarget} នាទី)
              </span>
              <span className="font-mono-num font-extrabold text-white">{dailyPct}%</span>
            </div>
            <div className="h-2 rounded-full bg-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-300 to-teal-200 transition-all duration-300"
                style={{ width: `${dailyPct}%` }}
              />
            </div>
          </div>

          {/* Primary Buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => onResumeLesson(state.lastStudy?.lessonId || nextRecommendedLesson.id)}
              className="py-2.5 px-4 rounded-2xl bg-white text-emerald-800 font-extrabold text-xs sm:text-sm shadow-sm hover:bg-emerald-50 active:scale-[0.98] transition inline-flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" />
              {state.lastStudy?.lessonId ? 'បន្តមេរៀនចុងក្រោយ' : 'ចាប់ផ្ដើមមេរៀនដំបូង'}
            </button>
            <button
              onClick={() => onNavigate('jsstudio', 'frontend')}
              className="py-2.5 px-4 rounded-2xl bg-amber-400 text-slate-950 font-extrabold text-xs sm:text-sm shadow-sm hover:bg-amber-300 transition inline-flex items-center gap-2 cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              JS+HTML ↔ Vue ↔ React
            </button>
            <button
              onClick={() => onNavigate('labs')}
              className="py-2.5 px-4 rounded-2xl bg-emerald-500/30 border border-white/25 text-white font-bold text-xs sm:text-sm hover:bg-emerald-500/45 transition inline-flex items-center gap-2 cursor-pointer"
            >
              <Code2 className="w-4 h-4" />
              ចូលបន្ទប់អនុវត្តកូដ
            </button>
            <button
              onClick={onToggleTimer}
              className="py-2.5 px-3.5 rounded-2xl bg-slate-900/60 border border-white/20 text-emerald-200 font-bold text-xs hover:bg-slate-900/80 transition inline-flex items-center gap-1.5 cursor-pointer ml-auto"
            >
              <Clock className="w-3.5 h-3.5" />
              {timerRunning ? 'Timer កំពុងរត់...' : 'ចាប់ផ្ដើមម៉ោងរៀន'}
            </button>
          </div>
        </div>
      </section>

      {/* Beginner 3-Step Guide Strip */}
      <section className="rounded-3xl bg-white border border-emerald-200/80 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-emerald-600" />
          របៀបប្រើ App នេះឱ្យឆាប់ចេះ (៣ ជំហានងាយៗ)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs sm:text-sm">
          <button
            onClick={() => onOpenLevel('L1')}
            className="text-left rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5 hover:bg-emerald-50 transition cursor-pointer"
          >
            <div className="font-extrabold text-emerald-800">១. រៀនមេរៀន &amp; មើលរូបភាព</div>
            <p className="text-xs text-slate-700 khmer-prose mt-1">
              អានសង្ខេប ១ ប្រយោគ មើលដ្យាក្រាម និងចុចលើកូដម្ដង ១ បន្ទាត់ឱ្យយល់សាច់រឿងសិន។
            </p>
          </button>
          <button
            onClick={() => onNavigate('labs')}
            className="text-left rounded-2xl border border-indigo-200 bg-indigo-50/60 p-3.5 hover:bg-indigo-50 transition cursor-pointer"
          >
            <div className="font-extrabold text-indigo-800">២. អនុវត្ត Labs (ទាយលទ្ធផល &amp; កូដ)</div>
            <p className="text-xs text-slate-700 khmer-prose mt-1">
              ហ្វឹកហាត់ទាយ Output, រកបន្ទាត់ Bug និងសរសេរ JS ឱ្យជាប់ Test Cases ផ្ទាល់។
            </p>
          </button>
          <button
            onClick={() => onNavigate('exams')}
            className="text-left rounded-2xl border border-rose-200 bg-rose-50/60 p-3.5 hover:bg-rose-50 transition cursor-pointer"
          >
            <div className="font-extrabold text-rose-800">៣. ប្រឡង &amp; កត់ត្រា Bug</div>
            <p className="text-xs text-slate-700 khmer-prose mt-1">
              ធ្វើ Mock Exam ត្រៀមសម្ភាសន៍ និងកត់ត្រា Error ដែលធ្លាប់ជួបទុករំលឹក។
            </p>
          </button>
        </div>
      </section>

      {/* Quick KPI Strip */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
          <div className="text-xs font-bold text-slate-500">មេរៀនដែលបានរៀនចប់</div>
          <div className="text-2xl font-extrabold font-mono-num text-slate-900 mt-1">
            {stats.completedLessonsCount}
            <span className="text-sm font-semibold text-slate-400">/{stats.totalLessonsCount}</span>
          </div>
          <div className="text-[11px] text-emerald-700 font-semibold mt-1">
            ភាសាកំពុងបង្ហាញ៖ {codeLang === 'js' ? 'JavaScript' : 'Java'}
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
          <div className="text-xs font-bold text-slate-500">លំហាត់អនុវត្ត Coding Labs</div>
          <div className="text-2xl font-extrabold font-mono-num text-slate-900 mt-1">
            {stats.labsSolvedCount}
            <span className="text-sm font-semibold text-slate-400">/{stats.totalLabsCount}</span>
          </div>
          <div className="text-[11px] text-indigo-700 font-semibold mt-1">
            JS Runner: {stats.solvedBreakdown.playground}/8 • Bugs: {stats.solvedBreakdown.bugs}/8
          </div>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
          <div className="text-xs font-bold text-slate-500">កាតរំលឹក (Flashcards) ថ្ងៃនេះ</div>
          <div className="text-2xl font-extrabold font-mono-num text-slate-900 mt-1">
            {stats.dueFlashcardsCount}
            <span className="text-sm font-semibold text-slate-400">/{stats.totalFlashcardsCount}</span>
          </div>
          <button
            onClick={() => onNavigate('flashcards')}
            className="text-[11px] text-teal-700 font-bold mt-1 hover:underline cursor-pointer"
          >
            ចុចរំលឹកឥឡូវនេះ →
          </button>
        </div>

        <div className="rounded-2xl bg-white border border-slate-200/80 p-4 shadow-xs">
          <div className="text-xs font-bold text-slate-500">កំណត់ត្រា Bug ផ្ទាល់ខ្លួន</div>
          <div className="text-2xl font-extrabold font-mono-num text-slate-900 mt-1">
            {activeBugsCount}
            <span className="text-sm font-semibold text-slate-400"> មិនទាន់ចេះច្បាស់</span>
          </div>
          <button
            onClick={() => onNavigate('exams')}
            className="text-[11px] text-rose-600 font-bold mt-1 hover:underline cursor-pointer"
          >
            បើកមើល Bug Journal →
          </button>
        </div>
      </section>

      {/* Daily Mission + Smart Diagnosis */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <section className="lg:col-span-2 rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
              <Target className="w-5 h-5 text-emerald-600" />
              ភារកិច្ចប្រចាំថ្ងៃ ៤៥ នាទី (រៀនតិចតែទៀងទាត់)
            </h3>
            <span className="text-xs font-bold text-slate-500">ធ្វើឱ្យជាប់ជាប្រចាំ</span>
          </div>

          <div className="space-y-2.5">
            {[
              {
                done: stats.completedLessonsCount > 0,
                title: `១. មើលរូបភាព & កូដមេរៀន "${nextRecommendedLesson.titleKm}"`,
                sub: 'ផ្ដោតលើសង្ខេប ១ ប្រយោគ + កូដ JS/Java ម្ដង ១ បន្ទាត់ (១៥ នាទី)',
                actionLabel: 'បើកមេរៀន',
                onClick: () => onResumeLesson(nextRecommendedLesson.id)
              },
              {
                done: stats.labsSolvedCount > 0,
                title: '២. ដោះស្រាយ ១ លំហាត់ទាយលទ្ធផល / Bug Hunter និង ១ Live JS Runner',
                sub: 'ហ្វឹកហាត់អានកូដ រកកំហុស និងសរសេរកូដឱ្យជាប់ Test Cases (២០ នាទី)',
                actionLabel: 'ចូល Labs',
                onClick: () => onNavigate('labs')
              },
              {
                done: stats.dueFlashcardsCount < stats.totalFlashcardsCount,
                title: '៣. រំលឹក ៥ Flashcards (OOP / Big-O / Git / SQL)',
                sub: 'ចាំ Concept ស្នូលសម្រាប់ឆ្លើយ Interview និងប្រើរហ័សនៅក្រុមហ៊ុន (១០ នាទី)',
                actionLabel: 'បើក Cards',
                onClick: () => onNavigate('flashcards')
              }
            ].map((item, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-slate-50/70 px-3.5 py-3"
              >
                <div className="flex items-start gap-3 min-w-0">
                  {item.done ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">{item.title}</div>
                    <div className="text-xs text-slate-600">{item.sub}</div>
                  </div>
                </div>
                <button
                  onClick={item.onClick}
                  className="shrink-0 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-bold text-emerald-700 hover:bg-emerald-50 cursor-pointer"
                >
                  {item.actionLabel}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-extrabold">
              <Sparkles className="w-3.5 h-3.5" />
              ការណែនាំចំណុចគួរពង្រឹង
            </div>
            <div>
              <div className="text-xs font-semibold text-slate-500">ផ្នែកគួរបន្ថែមបច្ចុប្បន្ន</div>
              <div className="text-lg font-extrabold text-slate-900 mt-0.5">
                {weakestMeta.labelKm}{' '}
                <span className="font-mono-num text-emerald-700">({stats.weakestPillar[1]}%)</span>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 khmer-prose bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70">
              {stats.diagnosisKm}
            </p>
          </div>

          <button
            onClick={() => onNavigate('analytics')}
            className="w-full py-2.5 px-4 rounded-2xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            <BarChart3 className="w-4 h-4" />
            មើលក្រាហ្វ Skill Radar ទាំង ៦ មុំ
          </button>
        </section>
      </div>

      {/* 5-Level Roadmap */}
      <section className="rounded-3xl bg-white border border-slate-200/80 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="text-base font-extrabold text-slate-900">
              ផ្លូវដើរ ៥ កម្រិត (ពីគ្រឹះ L1 រហូតដល់ចូលធ្វើការ L5)
            </h3>
            <p className="text-xs text-slate-500">
              ចុចលើកម្រិតណាមួយដើម្បីចូលរៀនមេរៀន និងរូបភាពរបស់កម្រិតនោះ
            </p>
          </div>
          <button
            onClick={() => onOpenLevel('ALL')}
            className="text-xs font-bold text-emerald-700 hover:underline inline-flex items-center gap-1 cursor-pointer"
          >
            មើលមេរៀនទាំង {stats.totalLessonsCount} <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
          {stats.levelProgress.map((lv) => (
            <button
              key={lv.id}
              onClick={() => onOpenLevel(lv.id)}
              className="text-left rounded-2xl border border-slate-200 bg-slate-50/70 hover:bg-white hover:border-emerald-300 hover:shadow-md transition p-4 flex flex-col justify-between gap-3 cursor-pointer"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${lv.badgeClass}`}>
                    {lv.id} • {lv.code}
                  </span>
                  <span className="text-xs font-mono-num font-extrabold text-slate-700">
                    {lv.done}/{lv.total}
                  </span>
                </div>
                <div className="text-sm font-extrabold text-slate-900 leading-snug">{lv.titleKm}</div>
                <p className="text-xs text-slate-600 mt-1 leading-relaxed">{lv.descKm}</p>
              </div>
              <div className="h-1.5 rounded-full bg-slate-200 overflow-hidden">
                <div
                  className={`h-full rounded-full bg-gradient-to-r ${lv.accentGradient}`}
                  style={{ width: `${lv.pct}%` }}
                />
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Jump Tiles */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          {
            icon: Zap,
            title: 'JS+HTML • Vue • React',
            sub: 'ប្រៀបធៀប ១០ មុខងារ + Live Demo',
            color: 'text-amber-800 bg-amber-50 border-amber-200',
            onClick: () => onNavigate('jsstudio', 'frontend')
          },
          {
            icon: Cpu,
            title: 'Visual OOP & DSA',
            sub: 'មើល Memory, Poly & Binary Search',
            color: 'text-emerald-700 bg-emerald-50 border-emerald-200',
            onClick: () => onResumeLesson('l2-oop-polymorphism')
          },
          {
            icon: Code2,
            title: 'Live JS Playground',
            sub: 'សរសេរកូដ + Test Cases ភ្លាម',
            color: 'text-indigo-700 bg-indigo-50 border-indigo-200',
            onClick: () => onNavigate('labs')
          },
          {
            icon: Bug,
            title: 'Bug Journal & Exam',
            sub: 'កត់ត្រា Error & Mock Test',
            color: 'text-rose-700 bg-rose-50 border-rose-200',
            onClick: () => onNavigate('exams')
          }
        ].map((tile) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.title}
              onClick={tile.onClick}
              className={`text-left rounded-2xl border p-3.5 hover:shadow-sm transition cursor-pointer ${tile.color}`}
            >
              <Icon className="w-5 h-5 mb-2" />
              <div className="text-xs sm:text-sm font-extrabold">{tile.title}</div>
              <div className="text-[11px] opacity-80 mt-0.5">{tile.sub}</div>
            </button>
          );
        })}
      </section>
    </div>
  );
}
