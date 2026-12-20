import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Search,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Copy,
  Check,
  AlertTriangle,
  Lightbulb,
  Briefcase,
  Cpu,
  Code2,
  HelpCircle,
  XCircle,
  Terminal,
  Sparkles,
  Eye,
  Braces,
  Zap
} from 'lucide-react';
import { LESSONS_DATA } from '../data/lessonsData';
import { LESSON_EXTRAS } from '../data/lessonExtras';
import { LEVELS_META, PILLARS_META } from '../data/defaultData';
import { detectSymbolsInCode } from '../data/symbolsData';
import VisualSimulator, { VISUAL_DEMO_LIST } from './VisualSimulator';
import ConceptDiagram from './ConceptDiagram';
import CodeBlock, { renderHighlightedLine } from './CodeBlock';
import { SymbolsCatalog } from './SymbolsGuide';

const LESSON_STEPS = [
  { id: 1, label: '១. យល់គំនិត & រូបភាព' },
  { id: 2, label: '២. កូដ + Output' },
  { id: 3, label: '៣. ខុស ❌ vs ត្រូវ ✅' },
  { id: 4, label: '៤. តេស្តខ្លី' }
];

export default function LearnView({
  state,
  codeLang,
  onChangeCodeLang,
  selectedLevelFilter,
  onChangeLevelFilter,
  activeLessonId,
  onSelectLesson,
  onCompleteLesson,
  onNavigateLabs,
  onOpenJsStudio,
  onOpenSymbol
}) {
  const [catalogMode, setCatalogMode] = useState('lessons'); // 'lessons' | 'symbols'
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLineIdx, setSelectedLineIdx] = useState(0);
  const [copiedKey, setCopiedKey] = useState('');
  const [quizAnswers, setQuizAnswers] = useState({});
  const [standaloneVisualId, setStandaloneVisualId] = useState(null);
  const [activeStep, setActiveStep] = useState(1); // 1..4
  const [showAllSteps, setShowAllSteps] = useState(false);

  const activeLesson = useMemo(
    () => LESSONS_DATA.find((l) => l.id === activeLessonId) || null,
    [activeLessonId]
  );

  useEffect(() => {
    setSelectedLineIdx(0);
    setQuizAnswers({});
    setActiveStep(1);
    setShowAllSteps(false);
  }, [activeLessonId]);

  useEffect(() => {
    setSelectedLineIdx(0);
  }, [codeLang]);

  const filteredLessons = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return LESSONS_DATA.filter((l) => {
      if (selectedLevelFilter !== 'ALL' && l.level !== selectedLevelFilter) return false;
      if (!q) return true;
      const extra = LESSON_EXTRAS[l.id];
      return (
        l.titleKm.toLowerCase().includes(q) ||
        l.titleEn.toLowerCase().includes(q) ||
        l.painKm.toLowerCase().includes(q) ||
        (extra?.tldrKm || '').toLowerCase().includes(q)
      );
    });
  }, [selectedLevelFilter, searchQuery]);

  const handleCopy = (text, key) => {
    navigator.clipboard?.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(''), 1500);
  };

  if (activeLesson) {
    const lessonIdx = LESSONS_DATA.findIndex((l) => l.id === activeLesson.id);
    const prevLesson = lessonIdx > 0 ? LESSONS_DATA[lessonIdx - 1] : null;
    const nextLesson = lessonIdx < LESSONS_DATA.length - 1 ? LESSONS_DATA[lessonIdx + 1] : null;
    const isCompleted = Boolean(state.completedLessons?.[activeLesson.id]);
    const langCode = activeLesson.code[codeLang] || activeLesson.code.js;
    const safeLineIdx = Math.min(selectedLineIdx, langCode.lines.length - 1);
    const levelMeta = LEVELS_META.find((m) => m.id === activeLesson.level);
    const pillarMeta = PILLARS_META[activeLesson.pillar];
    const extras = LESSON_EXTRAS[activeLesson.id];

    const showStep = (stepNum) => showAllSteps || activeStep === stepNum;

    return (
      <div className="space-y-4">
        {/* Sticky Subbar */}
        <div className="sticky-subbar rounded-2xl bg-white/95 backdrop-blur-md border border-slate-200 px-3.5 py-2.5 shadow-sm flex flex-wrap items-center justify-between gap-2">
          <button
            onClick={() => onSelectLesson(null)}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-700 hover:text-emerald-700 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> បញ្ជីមេរៀន
          </button>

          <div className="flex flex-wrap items-center gap-2">
            {/* JS <-> Java Switch */}
            <div className="inline-flex rounded-xl bg-slate-100 p-0.5 border border-slate-200">
              {[
                { id: 'js', label: 'JavaScript' },
                { id: 'java', label: 'Java' }
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => onChangeCodeLang(item.id)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-extrabold transition cursor-pointer ${
                    codeLang === item.id
                      ? 'bg-slate-900 text-emerald-300 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => onCompleteLesson(activeLesson.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold inline-flex items-center gap-1.5 transition cursor-pointer ${
                isCompleted
                  ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                  : 'bg-emerald-600 text-white hover:bg-emerald-700'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isCompleted ? 'រៀនចប់រួចរាល់' : 'សម្គាល់ថាចប់'}
            </button>
          </div>
        </div>

        {/* Lesson Header + Plain-Khmer TL;DR */}
        <div className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 shadow-xs space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className={`text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${levelMeta?.badgeClass}`}>
              {activeLesson.level} • {levelMeta?.titleEn}
            </span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
              {pillarMeta?.labelKm}
            </span>
            <span className="text-xs font-semibold text-slate-500 ml-auto">
              ⏱ {activeLesson.durationMin} នាទី • {activeLesson.difficulty}
            </span>
          </div>
          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug">{activeLesson.titleKm}</h2>
            <p className="text-xs font-semibold text-slate-500 mt-0.5">{activeLesson.titleEn}</p>
          </div>

          {extras?.tldrKm && (
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm sm:text-[15px] text-emerald-950 font-bold khmer-prose flex items-start gap-2.5">
              <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <div>
                <span className="text-xs font-extrabold uppercase text-emerald-700 block">
                  សង្ខេបខ្លីងាយយល់បំផុត (១ ប្រយោគ)៖
                </span>
                {extras.tldrKm}
              </div>
            </div>
          )}

          {/* Guided 4-Step Stepper */}
          <div className="pt-2 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              {LESSON_STEPS.map((st) => {
                const active = !showAllSteps && activeStep === st.id;
                return (
                  <button
                    key={st.id}
                    onClick={() => {
                      setShowAllSteps(false);
                      setActiveStep(st.id);
                    }}
                    className={`px-3 py-2 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                      active
                        ? 'bg-emerald-600 text-white border-emerald-600 shadow-xs'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    {st.label}
                  </button>
                );
              })}
            </div>
            <button
              onClick={() => setShowAllSteps((v) => !v)}
              className={`px-3 py-2 rounded-xl text-xs font-bold border inline-flex items-center gap-1.5 cursor-pointer ${
                showAllSteps
                  ? 'bg-slate-900 text-white border-slate-900'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              {showAllSteps ? 'កំពុងមើលទាំង ៤ ជំហាន' : 'មើលទាំងអស់'}
            </button>
          </div>
        </div>

        {/* STEP 1: Visual Diagram + Glossary + Pain + Analogy + Key Rules */}
        {showStep(1) && (
          <section className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-4 shadow-xs">
            {extras?.diagramType && <ConceptDiagram type={extras.diagramType} />}

            {extras?.glossary?.length > 0 && (
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wider">
                  📖 ពាក្យបច្ចេកទេសត្រូវស្គាល់ (Glossary)
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                  {extras.glossary.map((g) => (
                    <div
                      key={g.term}
                      className="rounded-2xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs khmer-prose"
                    >
                      <span className="font-mono-code font-extrabold text-emerald-700 block">{g.term}</span>
                      <span className="text-slate-700">{g.meaningKm}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4">
              <div className="text-xs font-extrabold text-amber-800 inline-flex items-center gap-1.5 mb-1">
                <Lightbulb className="w-4 h-4" /> ឧទាហរណ៍ជីវិតពិត (Mental Model)
              </div>
              <p className="text-sm sm:text-[15px] text-amber-950 khmer-prose">{activeLesson.mentalModelKm}</p>
            </div>

            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4">
              <div className="text-xs font-extrabold text-rose-800 inline-flex items-center gap-1.5 mb-1">
                <AlertTriangle className="w-4 h-4" /> ហេតុអ្វីត្រូវចេះនៅកន្លែងការងារ?
              </div>
              <p className="text-sm sm:text-[15px] text-rose-950 khmer-prose">{activeLesson.painKm}</p>
            </div>

            <div>
              <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
                ច្បាប់ស្នូលងាយចាំ ({activeLesson.keyRulesKm.length} ចំណុច)
              </div>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeLesson.keyRulesKm.map((rule, i) => (
                  <li
                    key={i}
                    className="rounded-2xl bg-slate-50 border border-slate-200/80 px-3.5 py-3 text-xs sm:text-sm text-slate-800 khmer-prose flex items-start gap-2.5"
                  >
                    <span className="shrink-0 w-5 h-5 rounded-full bg-emerald-600 text-white text-[11px] font-bold flex items-center justify-center mt-0.5">
                      {i + 1}
                    </span>
                    <span>{rule}</span>
                  </li>
                ))}
              </ul>
            </div>

            {!showAllSteps && (
              <div className="flex justify-end pt-2 border-t border-slate-100">
                <button
                  onClick={() => setActiveStep(2)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-extrabold hover:bg-emerald-700 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  ជំហានទី ២៖ មើលកូដ &amp; Output <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        )}

        {/* STEP 2: Highlighted Line-by-Line Code + Output Preview + Visual Simulator */}
        {showStep(2) && (
          <section className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
                  <Code2 className="w-5 h-5 text-emerald-600" />
                  ២. កូដគំរូ ({codeLang === 'js' ? 'JavaScript' : 'Java'}) — ចុចលើបន្ទាត់ដើម្បីអានពន្យល់
                </h3>
              </div>
              <button
                onClick={() => handleCopy(langCode.lines.map((l) => l.code).join('\n'), 'main-code')}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 text-xs font-bold text-slate-700 hover:bg-slate-100 inline-flex items-center gap-1.5 cursor-pointer"
              >
                {copiedKey === 'main-code' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'main-code' ? 'បានចម្លង!' : 'Copy Code'}
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-5 gap-3">
              <div className="lg:col-span-3 rounded-2xl bg-[#0F172A] p-3.5 overflow-x-auto border border-slate-800">
                <div className="space-y-1">
                  {langCode.lines.map((line, idx) => {
                    const active = idx === safeLineIdx;
                    return (
                      <button
                        key={idx}
                        onClick={() => setSelectedLineIdx(idx)}
                        className={`w-full text-left flex items-start gap-2.5 px-2.5 py-1.5 rounded-lg font-mono-code text-xs sm:text-[13px] transition cursor-pointer ${
                          active
                            ? 'bg-emerald-500/20 ring-1 ring-emerald-400/60'
                            : 'hover:bg-slate-800/80'
                        }`}
                      >
                        <span className="shrink-0 w-5 text-right text-slate-500 select-none font-mono-num">
                          {idx + 1}
                        </span>
                        <span className="whitespace-pre">{renderHighlightedLine(line.code)}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="lg:col-span-2 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4 flex flex-col justify-between">
                <div>
                  <div className="text-[11px] font-extrabold text-emerald-700 uppercase">
                    ពន្យល់បន្ទាត់ទី {safeLineIdx + 1} / {langCode.lines.length}
                  </div>
                  <div className="mt-1.5 font-mono-code text-xs bg-slate-900 rounded-xl p-2.5 overflow-x-auto">
                    {renderHighlightedLine(langCode.lines[safeLineIdx]?.code)}
                  </div>
                  <p className="mt-3 text-sm sm:text-[15px] text-slate-800 khmer-prose font-medium">
                    {langCode.lines[safeLineIdx]?.noteKm}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 mt-3 border-t border-emerald-200/70">
                  <button
                    onClick={() => setSelectedLineIdx((i) => Math.max(0, i - 1))}
                    disabled={safeLineIdx === 0}
                    className="px-3 py-1.5 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-emerald-800 disabled:opacity-40 cursor-pointer"
                  >
                    ← បន្ទាត់មុន
                  </button>
                  <button
                    onClick={() => setSelectedLineIdx((i) => Math.min(langCode.lines.length - 1, i + 1))}
                    disabled={safeLineIdx >= langCode.lines.length - 1}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
                  >
                    បន្ទាត់បន្ទាប់ →
                  </button>
                </div>
              </div>
            </div>

            {/* Detected Symbols in Current Lesson Code */}
            {(() => {
              const combined = langCode.lines.map((l) => l.code).join('\n');
              const detected = detectSymbolsInCode(combined);
              if (detected.length === 0) return null;
              return (
                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-3.5 space-y-2">
                  <div className="text-xs font-extrabold text-indigo-900">
                    🔎 សញ្ញាដែលប្រើក្នុងកូដនេះ (ចុចលើសញ្ញាណាមួយដើម្បីអានពន្យល់មុខងារ)៖
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detected.map((sym) => (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => onOpenSymbol?.(sym.id)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-white border border-indigo-200 hover:border-emerald-400 hover:bg-emerald-50 text-xs transition cursor-pointer"
                      >
                        <span className="font-mono-code font-extrabold text-slate-900">{sym.symbol}</span>
                        <span className="text-[11px] font-semibold text-indigo-700">{sym.nameEn}</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

            {/* Output Preview Box */}
            {extras?.outputPreview?.[codeLang] && (
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 space-y-1.5">
                <div className="text-xs font-extrabold text-emerald-400 inline-flex items-center gap-1.5">
                  <Terminal className="w-4 h-4" /> ▶ លទ្ធផលពេល Run (Expected Output)
                </div>
                <pre className="text-xs sm:text-[13px] font-mono-code text-emerald-200 whitespace-pre-wrap leading-relaxed">
                  {extras.outputPreview[codeLang]}
                </pre>
              </div>
            )}

            {activeLesson.visualDemoId && <VisualSimulator demoId={activeLesson.visualDemoId} />}

            {!showAllSteps && (
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  onClick={() => setActiveStep(1)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  ← ជំហានទី ១
                </button>
                <button
                  onClick={() => setActiveStep(3)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-extrabold hover:bg-emerald-700 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  ជំហានទី ៣៖ ខុស vs ត្រូវ <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        )}

        {/* STEP 3: Beginner vs Clean Code + Workplace Use Case */}
        {showStep(3) && (
          <section className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-4 shadow-xs">
            <h3 className="text-base font-extrabold text-slate-900">
              ៣. ប្រៀបធៀប៖ {activeLesson.badVsClean.titleKm}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              <div className="rounded-2xl border border-rose-200 bg-rose-50/50 p-3.5 space-y-2.5">
                <div className="text-xs font-extrabold text-rose-700">❌ កូដអ្នកថ្មី (ងាយបង្ក Bug)</div>
                <CodeBlock
                  code={activeLesson.badVsClean.bad[codeLang]}
                  title="Avoid This"
                  compact
                />
                <p className="text-xs sm:text-sm text-rose-900 khmer-prose">{activeLesson.badVsClean.bad.whyBadKm}</p>
              </div>

              <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3.5 space-y-2.5">
                <div className="text-xs font-extrabold text-emerald-700">✅ កូដកន្លែងការងារ (Clean Production)</div>
                <CodeBlock
                  code={activeLesson.badVsClean.clean[codeLang]}
                  title="Use This at Work"
                  compact
                />
                <p className="text-xs sm:text-sm text-emerald-950 khmer-prose">{activeLesson.badVsClean.clean.whyCleanKm}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-1">
              <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 space-y-1.5">
                <div className="text-xs font-extrabold text-slate-700 inline-flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4 text-teal-600" /> កន្លែងប្រើប្រាស់ពិតនៅក្រុមហ៊ុន
                </div>
                <p className="text-xs sm:text-sm text-slate-700 khmer-prose">{activeLesson.workplaceUseCase.scenarioKm}</p>
                <div className="text-[11px] font-bold text-teal-700 pt-1">
                  Tags: {activeLesson.workplaceUseCase.whereUsedKm}
                </div>
              </div>
              <div className="rounded-2xl bg-indigo-50/70 border border-indigo-200 p-4 space-y-1.5">
                <div className="text-xs font-extrabold text-indigo-800">🎤 គន្លឹះពេលសម្ភាសន៍ (Interview Tip)</div>
                <p className="text-xs sm:text-sm text-indigo-950 khmer-prose">{activeLesson.workplaceUseCase.interviewTipKm}</p>
              </div>
            </div>

            {!showAllSteps && (
              <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  onClick={() => setActiveStep(2)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 cursor-pointer"
                >
                  ← ជំហានទី ២
                </button>
                <button
                  onClick={() => setActiveStep(4)}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-extrabold hover:bg-emerald-700 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  ជំហានទី ៤៖ តេស្តខ្លី <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </section>
        )}

        {/* STEP 4: Mini Check Quiz + Complete & Next */}
        {showStep(4) && (
          <section className="rounded-3xl bg-white border border-slate-200/90 p-5 sm:p-6 space-y-4 shadow-xs">
            <div className="text-sm font-extrabold text-slate-900 inline-flex items-center gap-2">
              <HelpCircle className="w-5 h-5 text-emerald-600" />
              ៤. សំណួរផ្ទៀងផ្ទាត់ការយល់ដឹង (Mini Check)
            </div>

            {activeLesson.miniQuiz.map((qItem, qIdx) => {
              const picked = quizAnswers[qIdx];
              const answered = typeof picked === 'number';
              return (
                <div key={qIdx} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-4 space-y-2.5">
                  <div className="text-sm font-bold text-slate-900 khmer-prose">
                    {qIdx + 1}. {qItem.q}
                  </div>
                  <div className="space-y-1.5">
                    {qItem.options.map((opt, oIdx) => {
                      const isCorrect = oIdx === qItem.correctIndex;
                      const isPicked = picked === oIdx;
                      let cls = 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50';
                      if (answered) {
                        if (isCorrect) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                        else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                      }
                      return (
                        <button
                          key={oIdx}
                          onClick={() => setQuizAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                          className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition flex items-center justify-between gap-2 cursor-pointer ${cls}`}
                        >
                          <span>{opt}</span>
                          {answered && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                          {answered && isPicked && !isCorrect && <XCircle className="w-4 h-4 text-rose-600 shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                  {answered && (
                    <div className="text-xs sm:text-sm text-slate-700 bg-white rounded-xl border border-slate-200 px-3.5 py-2.5 khmer-prose">
                      💡 {qItem.explanationKm}
                    </div>
                  )}
                </div>
              );
            })}

            <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100">
              {prevLesson ? (
                <button
                  onClick={() => onSelectLesson(prevLesson.id)}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-700 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> មេរៀនមុន
                </button>
              ) : (
                <div />
              )}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={onNavigateLabs}
                  className="px-3.5 py-2 rounded-xl bg-indigo-50 border border-indigo-200 text-xs font-bold text-indigo-700 hover:bg-indigo-100 cursor-pointer"
                >
                  ទៅអនុវត្តក្នុង Coding Labs
                </button>
                <button
                  onClick={() => {
                    if (!isCompleted) onCompleteLesson(activeLesson.id);
                    if (nextLesson) onSelectLesson(nextLesson.id);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-extrabold hover:bg-emerald-700 inline-flex items-center gap-1.5 cursor-pointer"
                >
                  {nextLesson ? 'បញ្ចប់ & បន្តមេរៀនបន្ទាប់ →' : 'បញ្ចប់មេរៀន ✅'}
                </button>
              </div>
            </div>
          </section>
        )}
      </div>
    );
  }

  // Lesson Catalog View
  return (
    <div className="space-y-5">
      {/* Top Mode Switcher: Lessons vs Code Symbols Dictionary */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-2.5 shadow-xs flex flex-wrap gap-2">
        <button
          onClick={() => setCatalogMode('lessons')}
          className={`flex-1 sm:flex-none px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
            catalogMode === 'lessons'
              ? 'bg-emerald-600 text-white shadow-xs'
              : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          📚 មេរៀន L1–L5 ({LESSONS_DATA.length})
        </button>
        <button
          onClick={() => setCatalogMode('symbols')}
          className={`flex-1 sm:flex-none px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
            catalogMode === 'symbols'
              ? 'bg-slate-900 text-emerald-300 shadow-xs'
              : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Braces className="w-4 h-4" />
          🔤 វចនានុក្រមសញ្ញាកូដ (..., `, $, =&gt;, ?.)
        </button>
        <button
          onClick={() => onOpenJsStudio?.('frontend')}
          className="flex-1 sm:flex-none px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition bg-amber-50 border border-amber-200 text-amber-900 hover:bg-amber-100 cursor-pointer"
        >
          <Zap className="w-4 h-4 text-amber-600" />
          ⚡ JS+HTML ↔ Vue ↔ React
        </button>
      </div>

      {catalogMode === 'symbols' ? (
        <div className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs">
          <div className="mb-4">
            <h2 className="text-lg font-extrabold text-slate-900">
              វចនានុក្រមសញ្ញាសម្គាល់ក្នុងកូដ (Code Symbols &amp; Operators)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              មិនដឹងថា ..., `, {'${}'}, =&gt;, ?., ??, #, :: មានន័យយ៉ាងម៉េចមែនទេ? ស្វែងរក និងមើលឧទាហរណ៍ត្រង់នេះបានភ្លាម!
            </p>
          </div>
          <SymbolsCatalog />
        </div>
      ) : (
        <>
      {/* Header + Filter Bar */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 inline-flex items-center gap-2">
              <BookOpen className="w-5 h-5 text-emerald-600" />
              បន្ទប់រៀនមូលដ្ឋានគ្រឹះកូដ (១៨ មេរៀន L1–L5)
            </h2>
            <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
              មេរៀននីមួយៗបំបែកជា ៤ ជំហានងាយស្រួល៖ រូបភាពដ្យាក្រាម → កូដ JS/Java + Output → ខុស vs ត្រូវ → តេស្តខ្លី
            </p>
          </div>
          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ស្វែងរក OOP, HashMap, SQL..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
        </div>

        {/* Level Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            onClick={() => onChangeLevelFilter('ALL')}
            className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
              selectedLevelFilter === 'ALL'
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
            }`}
          >
            ទាំងអស់ ({LESSONS_DATA.length})
          </button>
          {LEVELS_META.map((lv) => {
            const count = LESSONS_DATA.filter((l) => l.level === lv.id).length;
            return (
              <button
                key={lv.id}
                onClick={() => onChangeLevelFilter(lv.id)}
                className={`shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  selectedLevelFilter === lv.id
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {lv.id}: {lv.titleEn} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Visual Demo Quick Gallery */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5">
            <Cpu className="w-4 h-4 text-emerald-600" />
            Visual Simulator Gallery (ចុចសាកល្បង OOP / Memory / DSA ផ្ទាល់)
          </div>
          {standaloneVisualId && (
            <button
              onClick={() => setStandaloneVisualId(null)}
              className="text-xs font-bold text-slate-500 hover:text-slate-800 cursor-pointer"
            >
              បិទ ✕
            </button>
          )}
        </div>
        <div className="flex flex-wrap gap-2">
          {VISUAL_DEMO_LIST.map((d) => (
            <button
              key={d.id}
              onClick={() => setStandaloneVisualId(standaloneVisualId === d.id ? null : d.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                standaloneVisualId === d.id
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-emerald-50/70 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              }`}
            >
              {d.level} • {d.labelKm}
            </button>
          ))}
        </div>
        {standaloneVisualId && <VisualSimulator demoId={standaloneVisualId} />}
      </div>

      {/* Lesson Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredLessons.map((lesson) => {
          const done = Boolean(state.completedLessons?.[lesson.id]);
          const lvMeta = LEVELS_META.find((m) => m.id === lesson.level);
          const extra = LESSON_EXTRAS[lesson.id];
          return (
            <button
              key={lesson.id}
              onClick={() => onSelectLesson(lesson.id)}
              className={`text-left rounded-2xl border p-4 sm:p-5 transition hover:shadow-md cursor-pointer flex flex-col justify-between gap-3 ${
                done ? 'bg-emerald-50/40 border-emerald-200' : 'bg-white border-slate-200 hover:border-emerald-300'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full border ${lvMeta?.badgeClass}`}>
                    {lesson.level} • {lesson.difficulty}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-teal-50 text-teal-800 border border-teal-200">
                      Diagram
                    </span>
                    {lesson.visualDemoId && (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-700">
                        Visual Sim
                      </span>
                    )}
                    {done && <CheckCircle2 className="w-4 h-4 text-emerald-600" />}
                  </div>
                </div>
                <h3 className="text-base font-extrabold text-slate-900 leading-snug">
                  {lesson.titleKm}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 mt-1.5 khmer-prose line-clamp-2">
                  {extra?.tldrKm || lesson.painKm}
                </p>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-100">
                <span className="text-slate-500 font-semibold">⏱ {lesson.durationMin} នាទី • JS &amp; Java</span>
                <span className="font-extrabold text-emerald-700 inline-flex items-center gap-1">
                  ចូលរៀន ៤ ជំហាន <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </button>
          );
        })}
      </div>
        </>
      )}
    </div>
  );
}
