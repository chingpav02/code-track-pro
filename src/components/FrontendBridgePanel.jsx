import React, { useState, useMemo } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Plus,
  ShieldCheck,
  Trash2,
  Layers
} from 'lucide-react';
import {
  FRONTEND_FRAMEWORKS,
  FRONTEND_TOPICS,
  VUE_REACT_SYMBOL_MAP,
  JS_IN_HTML_CHECKLIST,
  LIVE_WIDGET_CODE
} from '../data/frontendBridgeData';
import { detectSymbolsInCode } from '../data/symbolsData';
import CodeBlock from './CodeBlock';

const COMPARE_MODES = [
  { id: 'all', label: 'ទាំង ៣ (HTML ↔ Vue ↔ React)', cols: ['html', 'vue', 'react'] },
  { id: 'vue-react', label: 'Vue ↔ React', cols: ['vue', 'react'] },
  { id: 'html-vue', label: 'JS+HTML ↔ Vue', cols: ['html', 'vue'] },
  { id: 'html-react', label: 'JS+HTML ↔ React', cols: ['html', 'react'] }
];

export default function FrontendBridgePanel({ onOpenSymbol }) {
  const [compareMode, setCompareMode] = useState('all');
  const [activeTopicId, setActiveTopicId] = useState(FRONTEND_TOPICS[0].id);
  const [widgetCodeLang, setWidgetCodeLang] = useState('vue');

  // Live Interactive Mini Task App state
  const [tasks, setTasks] = useState([
    { id: 1, text: 'រៀន JS + HTML (DOM & Events)', done: true },
    { id: 2, text: 'យល់ Vue v-model / v-for / ref()', done: true },
    { id: 3, text: 'រៀន React useState / .map() / props', done: false }
  ]);
  const [taskInput, setTaskInput] = useState('');
  const [taskFilter, setTaskFilter] = useState('all'); // 'all' | 'active' | 'done'

  const activeTopicIdx = Math.max(
    0,
    FRONTEND_TOPICS.findIndex((t) => t.id === activeTopicId)
  );
  const activeTopic = FRONTEND_TOPICS[activeTopicIdx] || FRONTEND_TOPICS[0];
  const activeModeObj = COMPARE_MODES.find((m) => m.id === compareMode) || COMPARE_MODES[0];

  const remainingCount = useMemo(() => tasks.filter((t) => !t.done).length, [tasks]);
  const visibleTasks = useMemo(() => {
    if (taskFilter === 'active') return tasks.filter((t) => !t.done);
    if (taskFilter === 'done') return tasks.filter((t) => t.done);
    return tasks;
  }, [tasks, taskFilter]);

  const handleAddTask = (e) => {
    e.preventDefault();
    const clean = taskInput.trim();
    if (!clean) return;
    setTasks((prev) => [...prev, { id: Date.now(), text: clean, done: false }]);
    setTaskInput('');
  };

  const detectedSymbols = useMemo(() => {
    const combined = activeModeObj.cols
      .map((col) => activeTopic.snippets[col] || '')
      .join('\n');
    return detectSymbolsInCode(combined);
  }, [activeModeObj, activeTopic]);

  return (
    <div className="space-y-4">
      {/* 1. 3 Framework Intro Strip */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {FRONTEND_FRAMEWORKS.map((fw) => (
          <div
            key={fw.id}
            className={`rounded-2xl border p-4 space-y-1.5 shadow-xs ${fw.panelClass}`}
          >
            <div className="flex items-center justify-between gap-2">
              <span className={`text-sm font-extrabold ${fw.titleClass}`}>{fw.label}</span>
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${fw.badgeClass}`}>
                {fw.sub}
              </span>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-700 khmer-prose">{fw.summaryKm}</p>
          </div>
        ))}
      </section>

      {/* 2. Side-by-Side 10-Topic Syntax Comparator */}
      <section className="rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs sm:text-sm font-extrabold text-slate-800 inline-flex items-center gap-1.5">
            <Layers className="w-4 h-4 text-emerald-600" />
            ប្រៀបធៀបកូដទន្ទឹមគ្នា ({FRONTEND_TOPICS.length} ប្រធានបទប្រចាំថ្ងៃ)
          </span>
          <div className="flex flex-wrap gap-1.5">
            {COMPARE_MODES.map((m) => (
              <button
                key={m.id}
                onClick={() => setCompareMode(m.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  compareMode === m.id
                    ? 'bg-slate-900 text-emerald-300 border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
        </div>

        {/* Topic Pills */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {FRONTEND_TOPICS.map((tp) => (
            <button
              key={tp.id}
              onClick={() => setActiveTopicId(tp.id)}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                tp.id === activeTopic.id
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {tp.topicKm}
            </button>
          ))}
        </div>

        {/* Active Topic Title + Meaning */}
        <div className="space-y-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900">
              {activeTopic.topicKm}
            </h3>
            <span className="text-[11px] font-bold text-slate-500">
              {activeTopicIdx + 1} / {FRONTEND_TOPICS.length} • {activeTopic.topicEn}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 khmer-prose">{activeTopic.meaningKm}</p>
        </div>

        {/* Code Panels Grid */}
        <div
          className={`grid grid-cols-1 gap-3 ${
            activeModeObj.cols.length === 3 ? 'xl:grid-cols-3' : 'md:grid-cols-2'
          }`}
        >
          {activeModeObj.cols.map((colId) => {
            const fw = FRONTEND_FRAMEWORKS.find((f) => f.id === colId);
            return (
              <div
                key={colId}
                className={`rounded-2xl border p-3 space-y-2 flex flex-col min-w-0 ${fw.panelClass}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-extrabold ${fw.titleClass}`}>{fw.label}</span>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${fw.badgeClass}`}>
                    {fw.sub}
                  </span>
                </div>
                <CodeBlock code={activeTopic.snippets[colId]} title={fw.label} compact />
              </div>
            );
          })}
        </div>

        {/* Auto-detected Symbols */}
        {detectedSymbols.length > 0 && (
          <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-1.5">
            <div className="text-xs font-extrabold text-indigo-900">
              🔎 សញ្ញាដែលប្រើក្នុងកូដខាងលើ (ចុចដើម្បីអានពន្យល់មុខងារ)៖
            </div>
            <div className="flex flex-wrap gap-1.5">
              {detectedSymbols.map((sym) => (
                <button
                  key={sym.id}
                  type="button"
                  onClick={() => onOpenSymbol?.(sym.id)}
                  className="px-2.5 py-1 rounded-xl bg-white border border-indigo-200 hover:border-emerald-400 text-xs font-mono-code font-bold text-slate-800 cursor-pointer"
                >
                  {sym.symbol}{' '}
                  <span className="font-sans text-[11px] text-indigo-700">({sym.nameEn})</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Diff Note & Common Trap */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          <div className="rounded-2xl bg-emerald-50/80 border border-emerald-200 p-3.5 text-xs sm:text-sm text-emerald-950 khmer-prose">
            💡 <strong>ចំណុចខុសគ្នាសំខាន់ត្រូវចាំ៖ </strong>
            {activeTopic.diffNoteKm}
          </div>
          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950 khmer-prose flex items-start gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
            <span>
              <strong>អន្ទាក់ញឹកញាប់៖ </strong>
              {activeTopic.commonTrapKm}
            </span>
          </div>
        </div>

        {/* Prev / Next Topic Buttons */}
        <div className="flex items-center justify-between pt-2 border-t border-slate-100">
          <button
            onClick={() =>
              setActiveTopicId(
                FRONTEND_TOPICS[Math.max(0, activeTopicIdx - 1)].id
              )
            }
            disabled={activeTopicIdx === 0}
            className="px-3.5 py-2 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50 inline-flex items-center gap-1.5 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> ប្រធានបទមុន
          </button>
          <button
            onClick={() =>
              setActiveTopicId(
                FRONTEND_TOPICS[Math.min(FRONTEND_TOPICS.length - 1, activeTopicIdx + 1)].id
              )
            }
            disabled={activeTopicIdx >= FRONTEND_TOPICS.length - 1}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold disabled:opacity-40 hover:bg-emerald-700 inline-flex items-center gap-1.5 cursor-pointer"
          >
            ប្រធានបទបន្ទាប់ <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* 3. Live Interactive Mini Task App + Equivalent Code */}
      <section className="rounded-3xl bg-white border border-emerald-200 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
              Live Demo • App តែ ១ សរសេរបាន ៣ របៀប
            </span>
            <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
              សាកល្បងចុចផ្ទាល់ រួចប្ដូរមើលកូដពិតជា JS+HTML / Vue 3 / React
            </h3>
          </div>
          <div className="flex gap-1.5">
            {FRONTEND_FRAMEWORKS.map((fw) => (
              <button
                key={fw.id}
                onClick={() => setWidgetCodeLang(fw.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  widgetCodeLang === fw.id
                    ? 'bg-slate-900 text-emerald-300 border-slate-900'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                {fw.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
          {/* Interactive Preview */}
          <div className="lg:col-span-5 rounded-2xl border border-slate-200 bg-slate-50 p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-slate-800">Live UI Preview</span>
              <span className="text-xs font-bold text-emerald-700 bg-emerald-100 px-2.5 py-0.5 rounded-full">
                នៅសល់ {remainingCount} Task
              </span>
            </div>

            <form onSubmit={handleAddTask} className="flex gap-2">
              <input
                type="text"
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                placeholder="វាយ Task ថ្មី..."
                className="flex-1 min-w-0 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
              />
              <button
                type="submit"
                className="px-3 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 inline-flex items-center gap-1 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" /> Add
              </button>
            </form>

            <div className="flex gap-1.5 text-[11px]">
              {[
                { id: 'all', label: `ទាំងអស់ (${tasks.length})` },
                { id: 'active', label: `នៅសល់ (${remainingCount})` },
                { id: 'done', label: `រួចរាល់ (${tasks.length - remainingCount})` }
              ].map((f) => (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setTaskFilter(f.id)}
                  className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${
                    taskFilter === f.id
                      ? 'bg-slate-900 text-white border-slate-900'
                      : 'bg-white text-slate-600 border-slate-200'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <div className="space-y-1.5 max-h-56 overflow-y-auto">
              {visibleTasks.length === 0 ? (
                <div className="text-xs text-slate-400 text-center py-4 italic">
                  គ្មាន Task ក្នុងក្រុមនេះទេ
                </div>
              ) : (
                visibleTasks.map((t) => (
                  <div
                    key={t.id}
                    className="flex items-center justify-between gap-2 rounded-xl bg-white border border-slate-200 px-3 py-2 text-xs"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setTasks((prev) =>
                          prev.map((item) =>
                            item.id === t.id ? { ...item, done: !item.done } : item
                          )
                        )
                      }
                      className="flex items-center gap-2 text-left min-w-0 flex-1 cursor-pointer"
                    >
                      {t.done ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-300 shrink-0" />
                      )}
                      <span className={t.done ? 'line-through text-slate-400 truncate' : 'text-slate-800 font-semibold truncate'}>
                        {t.text}
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setTasks((prev) => prev.filter((item) => item.id !== t.id))}
                      className="text-slate-400 hover:text-rose-600 p-1 cursor-pointer"
                      aria-label="Delete task"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Code Mirror */}
          <div className="lg:col-span-7 min-w-0">
            <CodeBlock
              code={LIVE_WIDGET_CODE[widgetCodeLang]}
              title={`កូដរបស់ Mini Task App ជា ${
                FRONTEND_FRAMEWORKS.find((f) => f.id === widgetCodeLang)?.label
              }`}
              showLineNumbers
            />
          </div>
        </div>
      </section>

      {/* 4. Quick Translation Table: JS+HTML vs Vue vs React */}
      <section className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
        <div>
          <h3 className="text-base font-extrabold text-slate-900">
            តារាងបកប្រែរហ័ស៖ JS+HTML ↔ Vue 3 ↔ React
          </h3>
          <p className="text-xs text-slate-500">
            ចេះ Vue ហើយចង់ប្ដូរមក React? មើលតែតារាង ១២ ជួរនេះ ដឹងភ្លាម!
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] border-collapse text-xs">
            <thead>
              <tr className="bg-slate-100 text-slate-700">
                <th className="border border-slate-200 px-3 py-2 text-left font-extrabold">មុខងារ</th>
                <th className="border border-slate-200 px-3 py-2 text-left font-extrabold text-amber-800">JS + HTML</th>
                <th className="border border-slate-200 px-3 py-2 text-left font-extrabold text-emerald-800">Vue 3</th>
                <th className="border border-slate-200 px-3 py-2 text-left font-extrabold text-sky-800">React</th>
              </tr>
            </thead>
            <tbody>
              {VUE_REACT_SYMBOL_MAP.map((row) => (
                <tr key={row.concept} className="hover:bg-slate-50">
                  <td className="border border-slate-200 px-3 py-2 font-bold text-slate-900">{row.concept}</td>
                  <td className="border border-slate-200 px-3 py-2 font-mono-code text-amber-900">{row.html}</td>
                  <td className="border border-slate-200 px-3 py-2 font-mono-code text-emerald-900 font-semibold">{row.vue}</td>
                  <td className="border border-slate-200 px-3 py-2 font-mono-code text-sky-900 font-semibold">{row.react}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 5. HTML + JS Safety Checklist */}
      <section className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
        <h3 className="text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
          <ShieldCheck className="w-5 h-5 text-emerald-600" />
          ច្បាប់មាស ៤ យ៉ាងពេលសរសេរ JS ភ្ជាប់ជាមួយ HTML
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {JS_IN_HTML_CHECKLIST.map((item) => (
            <div key={item.titleKm} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
              <div className="text-xs sm:text-sm font-extrabold text-slate-900">{item.titleKm}</div>
              <CodeBlock code={item.code} compact />
              <p className="text-xs text-slate-600 khmer-prose">{item.noteKm}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
