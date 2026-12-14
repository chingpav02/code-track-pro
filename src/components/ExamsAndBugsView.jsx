import React, { useState, useEffect, useMemo } from 'react';
import {
  GraduationCap,
  Bug,
  Clock,
  CheckCircle2,
  XCircle,
  Plus,
  Trash2,
  Search,
  RotateCcw,
  ArrowRight,
  AlertTriangle
} from 'lucide-react';
import { EXAM_SETS } from '../data/examsAndCardsData';
import { formatDateISO } from '../data/defaultData';

const BUG_CATEGORIES = ['Logic & JS', 'OOP & Memory', 'DSA', 'SQL & API', 'Git & Workplace'];

export default function ExamsAndBugsView({
  state,
  onSaveExamResult,
  onAddBug,
  onToggleBugMastered,
  onDeleteBug
}) {
  const [subTab, setSubTab] = useState('exams'); // 'exams' | 'bugs'

  // Mock Exam state
  const [activeExamId, setActiveExamId] = useState(null);
  const [qIdx, setQIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [submittedExam, setSubmittedExam] = useState(null);

  const activeExam = useMemo(
    () => EXAM_SETS.find((e) => e.id === activeExamId) || null,
    [activeExamId]
  );

  useEffect(() => {
    if (!activeExam || submittedExam) return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [activeExam, submittedExam]);

  const startExam = (exam) => {
    setActiveExamId(exam.id);
    setQIdx(0);
    setAnswers({});
    setSecondsLeft(exam.durationSec);
    setSubmittedExam(null);
  };

  const handleSubmitExam = () => {
    if (!activeExam) return;
    let correct = 0;
    const wrongItems = [];
    activeExam.questions.forEach((q, idx) => {
      const picked = answers[idx];
      if (picked === q.correctIndex) {
        correct += 1;
      } else {
        wrongItems.push({
          question: q.promptKm,
          correctAnswer: q.options[q.correctIndex],
          explanationKm: q.explanationKm
        });
      }
    });
    const scorePct = Math.round((correct / activeExam.questions.length) * 100);
    const result = {
      id: `res-${Date.now()}`,
      examId: activeExam.id,
      titleKm: activeExam.titleKm,
      pillar: activeExam.pillar,
      correct,
      total: activeExam.questions.length,
      scorePct,
      date: formatDateISO(new Date()),
      wrongItems
    };
    setSubmittedExam(result);
    onSaveExamResult(result);
  };

  // Bug Journal state
  const [bugSearch, setBugSearch] = useState('');
  const [bugCatFilter, setBugCatFilter] = useState('ALL');
  const [showAddBug, setShowAddBug] = useState(false);
  const [bugForm, setBugForm] = useState({
    title: '',
    category: 'Logic & JS',
    errorMessage: '',
    rootCauseKm: '',
    solutionKm: ''
  });

  const filteredBugs = useMemo(() => {
    const q = bugSearch.trim().toLowerCase();
    return (state.bugJournal || []).filter((b) => {
      if (bugCatFilter !== 'ALL' && b.category !== bugCatFilter) return false;
      if (!q) return true;
      return (
        b.title.toLowerCase().includes(q) ||
        b.errorMessage.toLowerCase().includes(q) ||
        b.rootCauseKm.toLowerCase().includes(q) ||
        b.solutionKm.toLowerCase().includes(q)
      );
    });
  }, [state.bugJournal, bugSearch, bugCatFilter]);

  const handleCreateBug = (e) => {
    e.preventDefault();
    if (!bugForm.title.trim() || !bugForm.solutionKm.trim()) return;
    onAddBug({
      id: `bug-${Date.now()}`,
      title: bugForm.title.trim(),
      category: bugForm.category,
      errorMessage: bugForm.errorMessage.trim() || 'N/A',
      rootCauseKm: bugForm.rootCauseKm.trim() || 'កំពុងវិភាគ',
      solutionKm: bugForm.solutionKm.trim(),
      mastered: false,
      createdAt: formatDateISO(new Date())
    });
    setBugForm({ title: '', category: 'Logic & JS', errorMessage: '', rootCauseKm: '', solutionKm: '' });
    setShowAddBug(false);
  };

  const formatTimer = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="space-y-4">
      {/* Sub-tab switcher */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-3 shadow-xs flex flex-wrap items-center gap-2">
        <button
          onClick={() => setSubTab('exams')}
          className={`flex-1 sm:flex-none px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
            subTab === 'exams'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <GraduationCap className="w-4 h-4" />
          ប្រឡងសាកល្បង (Mock Exams)
        </button>
        <button
          onClick={() => setSubTab('bugs')}
          className={`flex-1 sm:flex-none px-4 py-2.5 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center justify-center gap-2 transition cursor-pointer ${
            subTab === 'bugs'
              ? 'bg-rose-600 text-white shadow-sm'
              : 'bg-slate-50 text-slate-700 hover:bg-slate-100'
          }`}
        >
          <Bug className="w-4 h-4" />
          ឃ្លាំង Bug ផ្ទាល់ខ្លួន ({(state.bugJournal || []).length})
        </button>
      </div>

      {/* SUBTAB 1: EXAMS */}
      {subTab === 'exams' && !activeExam && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {EXAM_SETS.map((ex) => {
              const latest = (state.examHistory || []).find((h) => h.examId === ex.id);
              return (
                <div
                  key={ex.id}
                  className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                        {ex.questions.length} សំណួរ • {Math.round(ex.durationSec / 60)} នាទី
                      </span>
                      {latest && (
                        <span className="text-xs font-mono-num font-extrabold text-indigo-700">
                          ពិន្ទុចុងក្រោយ៖ {latest.scorePct}%
                        </span>
                      )}
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900">{ex.titleKm}</h3>
                    <p className="text-xs text-slate-500 mt-0.5">{ex.titleEn}</p>
                  </div>
                  <button
                    onClick={() => startExam(ex)}
                    className="w-full py-2.5 px-4 rounded-2xl bg-slate-900 text-white text-xs font-extrabold hover:bg-slate-800 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    ចាប់ផ្ដើមប្រឡង <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {subTab === 'exams' && activeExam && !submittedExam && (
        <div className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
            <div>
              <div className="text-xs font-bold text-slate-500">{activeExam.titleKm}</div>
              <div className="text-sm font-extrabold text-slate-900">
                សំណួរទី {qIdx + 1} / {activeExam.questions.length}
              </div>
            </div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono-num font-extrabold">
                <Clock className="w-4 h-4" /> {formatTimer(secondsLeft)}
              </span>
              <button
                onClick={() => setActiveExamId(null)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
              >
                បោះបង់
              </button>
            </div>
          </div>

          {/* Question Navigator Pills */}
          <div className="flex flex-wrap gap-1.5">
            {activeExam.questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setQIdx(i)}
                className={`w-8 h-8 rounded-xl text-xs font-mono-num font-extrabold border cursor-pointer ${
                  i === qIdx
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : answers[i] !== undefined
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                    : 'bg-slate-50 text-slate-600 border-slate-200'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          {/* Question Body */}
          {(() => {
            const q = activeExam.questions[qIdx];
            return (
              <div className="space-y-3">
                <pre className="whitespace-pre-wrap font-sans text-sm sm:text-base font-bold text-slate-900 bg-slate-50 rounded-2xl p-4 border border-slate-200">
                  {q.promptKm}
                </pre>
                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const picked = answers[qIdx] === oIdx;
                    return (
                      <button
                        key={oIdx}
                        onClick={() => setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }))}
                        className={`w-full text-left px-4 py-3 rounded-2xl border text-xs sm:text-sm transition cursor-pointer ${
                          picked
                            ? 'bg-emerald-50 border-emerald-500 text-emerald-950 font-bold ring-2 ring-emerald-200'
                            : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          <div className="flex items-center justify-between pt-3 border-t border-slate-100">
            <button
              onClick={() => setQIdx((i) => Math.max(0, i - 1))}
              disabled={qIdx === 0}
              className="px-3.5 py-2 rounded-xl border border-slate-200 text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              ← សំណួរមុន
            </button>
            {qIdx < activeExam.questions.length - 1 ? (
              <button
                onClick={() => setQIdx((i) => i + 1)}
                className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold cursor-pointer"
              >
                សំណួរបន្ទាប់ →
              </button>
            ) : (
              <button
                onClick={handleSubmitExam}
                className="px-5 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 cursor-pointer"
              >
                បញ្ជូនចម្លើយ &amp; មើលពិន្ទុ
              </button>
            )}
          </div>
        </div>
      )}

      {subTab === 'exams' && activeExam && submittedExam && (
        <div className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white p-5">
            <div>
              <div className="text-xs font-bold text-emerald-100">{submittedExam.titleKm}</div>
              <div className="text-2xl font-extrabold font-mono-num mt-0.5">
                ពិន្ទុ៖ {submittedExam.correct} / {submittedExam.total} ({submittedExam.scorePct}%)
              </div>
              {submittedExam.wrongItems.length > 0 && (
                <div className="text-xs text-emerald-100 mt-1">
                  ចម្លើយខុស {submittedExam.wrongItems.length} ត្រូវបានកត់ត្រាទុកសម្រាប់រំលឹកក្នុង Bug Journal!
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => startExam(activeExam)}
                className="px-3.5 py-2 rounded-xl bg-white/15 border border-white/25 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> ប្រឡងម្ដងទៀត
              </button>
              <button
                onClick={() => setActiveExamId(null)}
                className="px-3.5 py-2 rounded-xl bg-white text-emerald-800 text-xs font-extrabold cursor-pointer"
              >
                ត្រឡប់ក្រោយ
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {activeExam.questions.map((q, i) => {
              const picked = answers[i];
              const isOk = picked === q.correctIndex;
              return (
                <div
                  key={q.id}
                  className={`rounded-2xl border p-4 space-y-2 ${
                    isOk ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/50 border-rose-200'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="text-xs sm:text-sm font-bold text-slate-900 whitespace-pre-wrap">
                      {i + 1}. {q.promptKm}
                    </div>
                    {isOk ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    ) : (
                      <XCircle className="w-5 h-5 text-rose-600 shrink-0" />
                    )}
                  </div>
                  <div className="text-xs text-slate-700">
                    ចម្លើយត្រឹមត្រូវ៖ <strong className="text-emerald-800">{q.options[q.correctIndex]}</strong>
                  </div>
                  <div className="text-xs bg-white rounded-xl border border-slate-200 px-3 py-2 text-slate-700">
                    💡 {q.explanationKm}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* SUBTAB 2: PERSONAL BUG JOURNAL */}
      {subTab === 'bugs' && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-slate-900">
                  ឃ្លាំងកំហុស &amp; Error ផ្ទាល់ខ្លួន (Personal Bug Journal)
                </h3>
                <p className="text-xs text-slate-500">
                  រាល់ពេលជួប Error ពេលសរសេរ Project កត់ទុកជាទម្រង់ Error → មូលហេតុ → ដំណោះស្រាយ
                </p>
              </div>
              <button
                onClick={() => setShowAddBug((v) => !v)}
                className="px-3.5 py-2 rounded-xl bg-rose-600 text-white text-xs font-extrabold hover:bg-rose-700 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Plus className="w-4 h-4" /> កត់ត្រា Bug ថ្មី
              </button>
            </div>

            {showAddBug && (
              <form
                onSubmit={handleCreateBug}
                className="rounded-2xl border border-rose-200 bg-rose-50/40 p-4 space-y-3"
              >
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                  <input
                    type="text"
                    required
                    value={bugForm.title}
                    onChange={(e) => setBugForm((f) => ({ ...f, title: e.target.value }))}
                    placeholder="ចំណងជើង Bug (ឧ. CORS blocked on /api/login)"
                    className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  />
                  <select
                    value={bugForm.category}
                    onChange={(e) => setBugForm((f) => ({ ...f, category: e.target.value }))}
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
                  >
                    {BUG_CATEGORIES.map((c) => (
                      <option key={c} value={c}>{c}</option>
                    ))}
                  </select>
                </div>
                <input
                  type="text"
                  value={bugForm.errorMessage}
                  onChange={(e) => setBugForm((f) => ({ ...f, errorMessage: e.target.value }))}
                  placeholder="Error Message / Stack Trace ខ្លី..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono-code text-xs"
                />
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <textarea
                    rows={2}
                    value={bugForm.rootCauseKm}
                    onChange={(e) => setBugForm((f) => ({ ...f, rootCauseKm: e.target.value }))}
                    placeholder="មូលហេតុពិត (Root Cause)..."
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  />
                  <textarea
                    rows={2}
                    required
                    value={bugForm.solutionKm}
                    onChange={(e) => setBugForm((f) => ({ ...f, solutionKm: e.target.value }))}
                    placeholder="វិធីដោះស្រាយ (How I fixed it)..."
                    className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
                  />
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAddBug(false)}
                    className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold cursor-pointer"
                  >
                    បោះបង់
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-extrabold cursor-pointer"
                  >
                    រក្សាទុកក្នុង Journal
                  </button>
                </div>
              </form>
            )}

            <div className="flex flex-wrap items-center gap-2">
              <div className="relative flex-1 min-w-[200px]">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={bugSearch}
                  onChange={(e) => setBugSearch(e.target.value)}
                  placeholder="ស្វែងរក Error message ឬដំណោះស្រាយ..."
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs"
                />
              </div>
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {['ALL', ...BUG_CATEGORIES].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setBugCatFilter(cat)}
                    className={`shrink-0 px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                      bugCatFilter === cat
                        ? 'bg-slate-900 text-white border-slate-900'
                        : 'bg-slate-50 text-slate-700 border-slate-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {filteredBugs.map((bug) => (
              <div
                key={bug.id}
                className={`rounded-3xl border p-4 sm:p-5 shadow-xs space-y-2.5 ${
                  bug.mastered ? 'bg-emerald-50/40 border-emerald-200' : 'bg-white border-slate-200'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                        {bug.category}
                      </span>
                      <span className="text-[11px] font-mono-num text-slate-400">{bug.createdAt}</span>
                    </div>
                    <h4 className="text-sm sm:text-base font-extrabold text-slate-900 mt-1">{bug.title}</h4>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => onToggleBugMastered(bug.id)}
                      className={`px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer ${
                        bug.mastered
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-300'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-emerald-50'
                      }`}
                    >
                      {bug.mastered ? '✅ ចេះច្បាស់ហើយ' : 'សម្គាល់ថាចេះ'}
                    </button>
                    <button
                      onClick={() => onDeleteBug(bug.id)}
                      className="p-1.5 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer"
                      title="Delete"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {bug.errorMessage && bug.errorMessage !== 'N/A' && (
                  <div className="rounded-xl bg-slate-900 text-rose-300 px-3 py-2 font-mono-code text-[11px] overflow-x-auto">
                    <AlertTriangle className="w-3.5 h-3.5 inline mr-1.5 text-rose-400" />
                    {bug.errorMessage}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                  <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-3">
                    <strong className="text-amber-900 block mb-0.5">🔍 មូលហេតុ (Root Cause):</strong>
                    <span className="text-amber-950">{bug.rootCauseKm}</span>
                  </div>
                  <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 p-3">
                    <strong className="text-emerald-900 block mb-0.5">🛠️ វិធីដោះស្រាយ (Fix):</strong>
                    <span className="text-emerald-950">{bug.solutionKm}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
