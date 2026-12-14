import React, { useState, useMemo, useEffect } from 'react';
import {
  Terminal,
  Bug,
  Play,
  RotateCcw,
  CheckCircle2,
  XCircle,
  Lightbulb,
  Eye,
  Blocks,
  Briefcase,
  ArrowUp,
  ArrowDown,
  GitCommitHorizontal,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import {
  PREDICT_OUTPUT_CHALLENGES,
  BUG_HUNTER_CHALLENGES,
  PLAYGROUND_CHALLENGES,
  CODE_BLOCKS_PUZZLES,
  WORK_TICKETS
} from '../data/labsData';
import { runJsPlayground } from '../utils/codeRunner';
import { validateConventionalCommit } from '../utils/analytics';
import { detectSymbolsInCode } from '../data/symbolsData';
import CodeBlock, { renderHighlightedLine } from './CodeBlock';

const LAB_TABS = [
  { id: 'playground', labelKm: 'Live JS Runner', sub: 'សរសេរកូដ + Test', icon: Terminal },
  { id: 'predict', labelKm: 'ទាយលទ្ធផល', sub: 'Predict Output', icon: Eye },
  { id: 'bughunter', labelKm: 'Bug Hunter', sub: 'រកបន្ទាត់ខុស', icon: Bug },
  { id: 'blocks', labelKm: 'តម្រៀបកូដ', sub: 'Code Blocks', icon: Blocks },
  { id: 'tickets', labelKm: 'Work-Tickets', sub: 'ភារកិច្ចក្រុមហ៊ុន', icon: Briefcase }
];

function deterministicShuffle(arr, seedStr) {
  const copy = [...arr];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) seed = (seed * 31 + seedStr.charCodeAt(i)) % 9973;
  for (let i = copy.length - 1; i > 0; i--) {
    seed = (seed * 16807) % 2147483647;
    const j = seed % (i + 1);
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  if (copy.every((v, i) => v === arr[i]) && copy.length > 1) {
    [copy[0], copy[1]] = [copy[1], copy[0]];
  }
  return copy;
}

export default function LabsView({
  state,
  onMarkSolved,
  onOpenSymbol
}) {
  const [labTab, setLabTab] = useState('playground');

  // 1. Live JS Playground State
  const [activePgId, setActivePgId] = useState(PLAYGROUND_CHALLENGES[0].id);
  const activePg = useMemo(
    () => PLAYGROUND_CHALLENGES.find((c) => c.id === activePgId) || PLAYGROUND_CHALLENGES[0],
    [activePgId]
  );
  const [pgCodes, setPgCodes] = useState({});
  const [pgResult, setPgResult] = useState(null);
  const [pgRunning, setPgRunning] = useState(false);
  const [showHint, setShowHint] = useState(false);

  const currentCode = pgCodes[activePg.id] ?? activePg.starterCode;

  useEffect(() => {
    setPgResult(null);
    setShowHint(false);
  }, [activePgId]);

  const handleRunPlayground = async () => {
    setPgRunning(true);
    const res = await runJsPlayground(currentCode, activePg.fnName, activePg.testCases, 2000);
    setPgResult(res);
    setPgRunning(false);
    if (res.ok) {
      onMarkSolved('solvedPlayground', activePg.id, activePg.titleKm);
    }
  };

  const handleEditorKeyDown = (e) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = e.target.selectionStart;
      const end = e.target.selectionEnd;
      const updated = currentCode.slice(0, start) + '  ' + currentCode.slice(end);
      setPgCodes((prev) => ({ ...prev, [activePg.id]: updated }));
      requestAnimationFrame(() => {
        e.target.selectionStart = e.target.selectionEnd = start + 2;
      });
    }
  };

  // 2. Predict Output State
  const [predictPicks, setPredictPicks] = useState({});

  // 3. Bug Hunter State
  const [activeBugId, setActiveBugId] = useState(BUG_HUNTER_CHALLENGES[0].id);
  const activeBug = useMemo(
    () => BUG_HUNTER_CHALLENGES.find((b) => b.id === activeBugId) || BUG_HUNTER_CHALLENGES[0],
    [activeBugId]
  );
  const [clickedLine, setClickedLine] = useState(null);
  const [pickedBugOpt, setPickedBugOpt] = useState(null);

  useEffect(() => {
    setClickedLine(null);
    setPickedBugOpt(null);
  }, [activeBugId]);

  // 4. Code Blocks State
  const [activeBlockId, setActiveBlockId] = useState(CODE_BLOCKS_PUZZLES[0].id);
  const activePuzzle = useMemo(
    () => CODE_BLOCKS_PUZZLES.find((p) => p.id === activeBlockId) || CODE_BLOCKS_PUZZLES[0],
    [activeBlockId]
  );
  const [blockOrder, setBlockOrder] = useState(() =>
    deterministicShuffle(CODE_BLOCKS_PUZZLES[0].orderedBlocks, CODE_BLOCKS_PUZZLES[0].id)
  );
  const [blockChecked, setBlockChecked] = useState(null);

  useEffect(() => {
    setBlockOrder(deterministicShuffle(activePuzzle.orderedBlocks, activePuzzle.id));
    setBlockChecked(null);
  }, [activePuzzle]);

  const moveBlock = (idx, dir) => {
    const target = idx + dir;
    if (target < 0 || target >= blockOrder.length) return;
    const copy = [...blockOrder];
    [copy[idx], copy[target]] = [copy[target], copy[idx]];
    setBlockOrder(copy);
    setBlockChecked(null);
  };

  // 5. Work-Ticket Simulator State
  const [ticketChecks, setTicketChecks] = useState({});
  const [commitInputs, setCommitInputs] = useState({});
  const [commitCheckRes, setCommitCheckRes] = useState({});

  const firstTest = activePg.testCases[0];

  return (
    <div className="space-y-4">
      {/* Lab Switcher */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-3 sm:p-4 shadow-xs">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {LAB_TABS.map((t) => {
            const Icon = t.icon;
            const active = labTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setLabTab(t.id)}
                className={`rounded-2xl px-3 py-2.5 text-left border transition cursor-pointer ${
                  active
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs font-extrabold">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.labelKm}</span>
                </div>
                <div className={`text-[10px] mt-0.5 truncate ${active ? 'text-emerald-100' : 'text-slate-500'}`}>
                  {t.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: LIVE JS PLAYGROUND */}
      {labTab === 'playground' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          {/* Challenge list */}
          <div className="lg:col-span-4 rounded-3xl bg-white border border-slate-200/90 p-4 shadow-xs space-y-2">
            <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              ជ្រើសរើសលំហាត់ (Auto Test Cases)
            </div>
            {PLAYGROUND_CHALLENGES.map((ch) => {
              const solved = Boolean(state.solvedPlayground?.[ch.id]);
              const active = ch.id === activePg.id;
              return (
                <button
                  key={ch.id}
                  onClick={() => setActivePgId(ch.id)}
                  className={`w-full text-left rounded-2xl border px-3 py-2.5 transition flex items-center justify-between gap-2 cursor-pointer ${
                    active
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold truncate">{ch.titleKm}</div>
                    <div className="text-[11px] text-slate-500">
                      {ch.level} • {ch.testCases.length} Tests
                    </div>
                  </div>
                  {solved && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          {/* Editor & Runner */}
          <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-indigo-100 text-indigo-800">
                  {activePg.level} • {activePg.fnName}()
                </span>
                <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">{activePg.titleKm}</h3>
              </div>
              {state.solvedPlayground?.[activePg.id] && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                  <CheckCircle2 className="w-3.5 h-3.5" /> ជាប់រួចរាល់
                </span>
              )}
            </div>

            <p className="text-sm text-slate-700 khmer-prose">{activePg.descriptionKm}</p>

            {/* Clear Input -> Expected Output Example Card */}
            {firstTest && (
              <div className="rounded-2xl border border-teal-200 bg-teal-50/60 p-3.5 space-y-2">
                <div className="text-xs font-extrabold text-teal-800">
                  👀 ឧទាហរណ៍ Input → Output (មើលឱ្យយល់សិនមុនសរសេរកូដ)៖
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center text-xs font-mono-code">
                  <div className="sm:col-span-5 rounded-xl bg-white border border-teal-200 p-2.5 overflow-x-auto">
                    <span className="text-[10px] font-sans font-extrabold text-slate-500 block mb-0.5">INPUT:</span>
                    <pre className="whitespace-pre-wrap text-slate-800">
                      {firstTest.args.map((a) => JSON.stringify(a)).join(', ')}
                    </pre>
                  </div>
                  <div className="sm:col-span-1 flex justify-center">
                    <ArrowRight className="w-4 h-4 text-teal-600 rotate-90 sm:rotate-0" />
                  </div>
                  <div className="sm:col-span-5 rounded-xl bg-slate-900 text-emerald-300 p-2.5 overflow-x-auto">
                    <span className="text-[10px] font-sans font-extrabold text-emerald-400 block mb-0.5">
                      EXPECTED OUTPUT:
                    </span>
                    <pre className="whitespace-pre-wrap">{JSON.stringify(firstTest.expected)}</pre>
                  </div>
                </div>
              </div>
            )}

            <div className="rounded-xl bg-amber-50 border border-amber-200 px-3.5 py-2.5 text-xs sm:text-sm text-amber-900 khmer-prose">
              💼 <strong>ប្រើនៅក្រុមហ៊ុន៖</strong> {activePg.workplaceContextKm}
            </div>

            {(() => {
              const detected = detectSymbolsInCode(activePg.solutionCode);
              if (detected.length === 0) return null;
              return (
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  <span className="font-bold text-slate-600">🔎 សញ្ញាប្រើក្នុងលំហាត់នេះ៖</span>
                  {detected.map((sym) => (
                    <button
                      key={sym.id}
                      type="button"
                      onClick={() => onOpenSymbol?.(sym.id)}
                      className="px-2 py-0.5 rounded-lg bg-slate-100 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 font-mono-code font-bold text-slate-800 cursor-pointer"
                      title={sym.nameKm}
                    >
                      {sym.symbol}
                    </button>
                  ))}
                </div>
              );
            })()}

            {/* Code Editor */}
            <div className="rounded-2xl overflow-hidden border border-slate-800 bg-slate-950">
              <div className="flex items-center justify-between px-3.5 py-2 bg-slate-900 border-b border-slate-800 text-xs text-slate-400">
                <span className="font-mono-code font-bold text-emerald-400">solution.js (Safe Web Worker)</span>
                <span>ចុច Tab ដើម្បី Indent 2 spaces</span>
              </div>
              <textarea
                value={currentCode}
                onChange={(e) => setPgCodes((prev) => ({ ...prev, [activePg.id]: e.target.value }))}
                onKeyDown={handleEditorKeyDown}
                rows={12}
                spellCheck={false}
                className="code-editor w-full bg-slate-950 text-emerald-200 p-3.5 text-xs sm:text-sm leading-relaxed focus:outline-none resize-y"
              />
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={handleRunPlayground}
                disabled={pgRunning}
                className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs sm:text-sm font-extrabold hover:bg-emerald-700 disabled:opacity-50 inline-flex items-center gap-2 cursor-pointer"
              >
                <Play className="w-4 h-4 fill-current" />
                {pgRunning ? 'កំពុង Run...' : 'Run Tests'}
              </button>
              <button
                onClick={() => setShowHint((h) => !h)}
                className="px-3 py-2 rounded-xl border border-amber-200 bg-amber-50 text-amber-800 text-xs font-bold hover:bg-amber-100 inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Lightbulb className="w-4 h-4" /> មើលគន្លឹះ (Hint)
              </button>
              <button
                onClick={() =>
                  setPgCodes((prev) => ({ ...prev, [activePg.id]: activePg.solutionCode }))
                }
                className="px-3 py-2 rounded-xl border border-slate-200 bg-slate-50 text-slate-700 text-xs font-bold hover:bg-slate-100 cursor-pointer"
              >
                មើលដំណោះស្រាយគំរូ
              </button>
              <button
                onClick={() => {
                  setPgCodes((prev) => ({ ...prev, [activePg.id]: activePg.starterCode }));
                  setPgResult(null);
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer ml-auto"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset
              </button>
            </div>

            {showHint && (
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-3.5 py-2.5 text-xs sm:text-sm text-indigo-900 khmer-prose">
                💡 <strong>គន្លឹះ៖</strong> {activePg.hintsKm}
              </div>
            )}

            {/* Test Results */}
            {pgResult && (
              <div className="space-y-2.5 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <span
                    className={`text-xs font-extrabold px-3 py-1 rounded-full ${
                      pgResult.ok ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                    }`}
                  >
                    {pgResult.ok ? '🎉 ALL TESTS PASSED!' : '❌ SOME TESTS FAILED'}
                  </span>
                  <span className="text-xs font-mono-num text-slate-500">⏱ {pgResult.elapsedMs}ms</span>
                </div>

                {pgResult.compileError && (
                  <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-mono-code text-rose-800">
                    {pgResult.compileError}
                  </div>
                )}

                {pgResult.logs?.length > 0 && (
                  <div className="rounded-xl bg-slate-900 text-slate-200 p-3 text-xs font-mono-code">
                    <div className="text-slate-400 text-[10px] mb-1">CONSOLE OUTPUT:</div>
                    {pgResult.logs.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                )}

                <div className="space-y-2">
                  {pgResult.results.map((r, i) => (
                    <div
                      key={i}
                      className={`rounded-xl border p-3 text-xs ${
                        r.passed ? 'bg-emerald-50/70 border-emerald-200' : 'bg-rose-50/70 border-rose-200'
                      }`}
                    >
                      <div className="flex items-center justify-between font-bold">
                        <span className={r.passed ? 'text-emerald-900' : 'text-rose-900'}>
                          {r.passed ? 'PASS' : 'FAIL'} — {r.name}
                        </span>
                        {r.passed ? (
                          <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                        ) : (
                          <XCircle className="w-4 h-4 text-rose-600" />
                        )}
                      </div>
                      {!r.passed && (
                        <div className="mt-1.5 font-mono-code text-[11px] space-y-0.5 text-rose-900">
                          <div>Expected: {JSON.stringify(r.expected)}</div>
                          <div>Got: {r.error ? `Error: ${r.error}` : JSON.stringify(r.actual)}</div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 2: PREDICT OUTPUT */}
      {labTab === 'predict' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PREDICT_OUTPUT_CHALLENGES.map((item) => {
            const picked = predictPicks[item.id];
            const answered = typeof picked === 'number';
            return (
              <div
                key={item.id}
                className="rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                    {item.level}
                  </span>
                  {state.solvedPredict?.[item.id] && (
                    <span className="text-[11px] font-bold text-emerald-700 inline-flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> ត្រូវរួច
                    </span>
                  )}
                </div>
                <h3 className="text-sm sm:text-base font-extrabold text-slate-900">{item.titleKm}</h3>
                <CodeBlock code={item.code} title="តើកូដនេះបង្ហាញលទ្ធផលអ្វី?" showLineNumbers />
                <div className="grid grid-cols-1 gap-1.5">
                  {item.options.map((opt, idx) => {
                    const isCorrect = idx === item.correctIndex;
                    const isPicked = picked === idx;
                    let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                    if (answered) {
                      if (isCorrect) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                      else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                    }
                    return (
                      <button
                        key={idx}
                        onClick={() => {
                          setPredictPicks((prev) => ({ ...prev, [item.id]: idx }));
                          if (idx === item.correctIndex) {
                            onMarkSolved('solvedPredict', item.id, item.titleKm);
                          }
                        }}
                        className={`text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-mono-code transition cursor-pointer ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-xs sm:text-sm text-amber-950 khmer-prose">
                    💡 {item.explanationKm}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* TAB 3: BUG HUNTER */}
      {labTab === 'bughunter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4 rounded-3xl bg-white border border-slate-200/90 p-4 shadow-xs space-y-2">
            <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              បញ្ជី Bug Cases ({BUG_HUNTER_CHALLENGES.length})
            </div>
            {BUG_HUNTER_CHALLENGES.map((b) => {
              const solved = Boolean(state.solvedBugs?.[b.id]);
              return (
                <button
                  key={b.id}
                  onClick={() => setActiveBugId(b.id)}
                  className={`w-full text-left rounded-2xl border px-3 py-2.5 transition flex items-center justify-between gap-2 cursor-pointer ${
                    b.id === activeBug.id
                      ? 'bg-rose-50 border-rose-300 text-rose-950'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="text-xs font-extrabold truncate">{b.titleKm}</div>
                    <div className="text-[11px] text-slate-500">{b.level}</div>
                  </div>
                  {solved && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div>
              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-rose-100 text-rose-800">
                {activeBug.level} • Bug Investigation
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">{activeBug.titleKm}</h3>
              <p className="text-xs sm:text-sm text-rose-700 font-semibold mt-1">
                🚨 រោគសញ្ញា៖ {activeBug.symptomKm}
              </p>
            </div>

            <div>
              <div className="text-xs font-bold text-slate-600 mb-1.5">
                ជំហាន ១៖ ចុចលើបន្ទាត់កូដដែលអ្នកគិតថាមាន Bug
              </div>
              <div className="rounded-2xl bg-[#0F172A] border border-slate-800 p-3 space-y-1 overflow-x-auto">
                {activeBug.codeLines.map((line, idx) => {
                  const lineNo = idx + 1;
                  const isPicked = clickedLine === lineNo;
                  const isRealBug = lineNo === activeBug.bugLineNumber;
                  let rowCls = 'hover:bg-slate-800';
                  if (isPicked && isRealBug) rowCls = 'bg-emerald-500/25 ring-1 ring-emerald-400';
                  else if (isPicked && !isRealBug) rowCls = 'bg-rose-500/25 ring-1 ring-rose-400';
                  return (
                    <button
                      key={lineNo}
                      onClick={() => setClickedLine(lineNo)}
                      className={`w-full text-left flex items-start gap-3 px-2.5 py-1 rounded-lg font-mono-code text-xs sm:text-[13px] cursor-pointer transition ${rowCls}`}
                    >
                      <span className="w-5 text-right text-slate-500 font-mono-num shrink-0">{lineNo}</span>
                      <span className="whitespace-pre">{renderHighlightedLine(line)}</span>
                    </button>
                  );
                })}
              </div>
              {clickedLine !== null && (
                <div
                  className={`mt-2 text-xs sm:text-sm font-bold px-3 py-2 rounded-xl ${
                    clickedLine === activeBug.bugLineNumber
                      ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                      : 'bg-rose-50 text-rose-800 border border-rose-200'
                  }`}
                >
                  {clickedLine === activeBug.bugLineNumber
                    ? `✅ ត្រឹមត្រូវ! Bug នៅបន្ទាត់ទី ${activeBug.bugLineNumber} ពិតមែន! ឥឡូវរើសវិធីជួសជុលខាងក្រោម។`
                    : `❌ បន្ទាត់ទី ${clickedLine} មិនមែនជា Bug ចម្បងទេ — សាកពិនិត្យបន្ទាត់ផ្សេងទៀត!`}
                </div>
              )}
            </div>

            <div className="space-y-2">
              <div className="text-xs font-bold text-slate-600">ជំហាន ២៖ ជ្រើសរើសវិធីជួសជុលត្រឹមត្រូវ</div>
              {activeBug.options.map((opt, idx) => {
                const answered = pickedBugOpt !== null;
                const isCorrect = idx === activeBug.correctOptionIndex;
                const isPicked = pickedBugOpt === idx;
                let cls = 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100';
                if (answered) {
                  if (isCorrect) cls = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                  else if (isPicked) cls = 'bg-rose-50 border-rose-400 text-rose-900';
                }
                return (
                  <button
                    key={idx}
                    onClick={() => {
                      setPickedBugOpt(idx);
                      if (idx === activeBug.correctOptionIndex) {
                        onMarkSolved('solvedBugs', activeBug.id, activeBug.titleKm);
                      }
                    }}
                    className={`w-full text-left px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm transition cursor-pointer ${cls}`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {pickedBugOpt !== null && (
              <div className="rounded-xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950 khmer-prose">
                💡 {activeBug.explanationKm}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CODE BLOCKS BUILDER */}
      {labTab === 'blocks' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4 rounded-3xl bg-white border border-slate-200/90 p-4 shadow-xs space-y-2">
            <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              លំហាត់តម្រៀប Logic ({CODE_BLOCKS_PUZZLES.length})
            </div>
            {CODE_BLOCKS_PUZZLES.map((p) => (
              <button
                key={p.id}
                onClick={() => setActiveBlockId(p.id)}
                className={`w-full text-left rounded-2xl border px-3 py-2.5 transition flex items-center justify-between gap-2 cursor-pointer ${
                  p.id === activePuzzle.id
                    ? 'bg-indigo-50 border-indigo-300 text-indigo-950'
                    : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-white'
                }`}
              >
                <div className="min-w-0">
                  <div className="text-xs font-extrabold truncate">{p.titleKm}</div>
                  <div className="text-[11px] text-slate-500">{p.level}</div>
                </div>
                {state.solvedBlocks?.[p.id] && <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />}
              </button>
            ))}
          </div>

          <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div>
              <h3 className="text-base font-extrabold text-slate-900">{activePuzzle.titleKm}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1">{activePuzzle.promptKm}</p>
            </div>

            <div className="space-y-2">
              {blockOrder.map((line, idx) => (
                <div
                  key={`${idx}-${line}`}
                  className="flex items-center justify-between gap-2 rounded-xl bg-slate-900 px-3 py-2 border border-slate-800"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <span className="text-[11px] font-mono-num text-slate-500">{idx + 1}.</span>
                    <span className="font-mono-code text-xs truncate">{renderHighlightedLine(line)}</span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={() => moveBlock(idx, -1)}
                      disabled={idx === 0}
                      className="p-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowUp className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => moveBlock(idx, 1)}
                      disabled={idx === blockOrder.length - 1}
                      className="p-1 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 disabled:opacity-30 cursor-pointer"
                    >
                      <ArrowDown className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => {
                  const ok = blockOrder.every((line, i) => line === activePuzzle.orderedBlocks[i]);
                  setBlockChecked(ok);
                  if (ok) onMarkSolved('solvedBlocks', activePuzzle.id, activePuzzle.titleKm);
                }}
                className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 cursor-pointer"
              >
                ផ្ទៀងផ្ទាត់លំដាប់កូដ
              </button>
              <button
                onClick={() => {
                  setBlockOrder(deterministicShuffle(activePuzzle.orderedBlocks, activePuzzle.id));
                  setBlockChecked(null);
                }}
                className="px-3 py-2 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                ច្របល់ឡើងវិញ
              </button>
            </div>

            {blockChecked !== null && (
              <div
                className={`rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-bold border ${
                  blockChecked
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                    : 'bg-rose-50 border-rose-200 text-rose-800'
                }`}
              >
                {blockChecked
                  ? '🎉 ត្រឹមត្រូវ ១០០%! លំដាប់ Logic ស្អាតដូច Senior សរសេរ!'
                  : '❌ លំដាប់មិនទាន់ត្រូវទេ — ពិនិត្យ Guard/Initialization នៅខាងលើ និង Return នៅខាងក្រោម។'}
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: WORK-TICKET SIMULATOR */}
      {labTab === 'tickets' && (
        <div className="space-y-4">
          {WORK_TICKETS.map((tk) => {
            const checks = ticketChecks[tk.id] || {};
            const allChecked = tk.acceptanceCriteria.every((_, i) => checks[i]);
            const commitMsg = commitInputs[tk.id] || '';
            const commitStatus = commitCheckRes[tk.id];
            const isCompleted = Boolean(state.completedTickets?.[tk.id]);

            return (
              <div
                key={tk.id}
                className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-mono-code text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-slate-900 text-emerald-300">
                        {tk.id}
                      </span>
                      <span
                        className={`text-[11px] font-extrabold px-2 py-0.5 rounded-full ${
                          tk.priority === 'CRITICAL'
                            ? 'bg-rose-100 text-rose-800'
                            : tk.priority === 'HIGH'
                            ? 'bg-amber-100 text-amber-800'
                            : 'bg-sky-100 text-sky-800'
                        }`}
                      >
                        {tk.priority}
                      </span>
                      <span className="text-xs text-slate-500 font-semibold">{tk.sprintLabel}</span>
                    </div>
                    <h3 className="text-base font-extrabold text-slate-900 mt-1.5">{tk.titleKm}</h3>
                    <div className="text-xs text-slate-500">{tk.titleEn}</div>
                  </div>
                  {isCompleted && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">
                      <CheckCircle2 className="w-4 h-4" /> PR Merged
                    </span>
                  )}
                </div>

                <p className="text-xs sm:text-sm text-slate-700 bg-slate-50 rounded-2xl p-3.5 border border-slate-200/70 khmer-prose">
                  {tk.descriptionKm}
                </p>

                <div className="space-y-1.5">
                  <div className="text-xs font-extrabold text-slate-800">Acceptance Criteria Checklist:</div>
                  {tk.acceptanceCriteria.map((ac, idx) => (
                    <label
                      key={idx}
                      className="flex items-start gap-2.5 rounded-xl border border-slate-200/80 px-3 py-2 text-xs sm:text-sm text-slate-800 cursor-pointer hover:bg-slate-50"
                    >
                      <input
                        type="checkbox"
                        checked={Boolean(checks[idx])}
                        onChange={(e) =>
                          setTicketChecks((prev) => ({
                            ...prev,
                            [tk.id]: { ...(prev[tk.id] || {}), [idx]: e.target.checked }
                          }))
                        }
                        className="mt-1 accent-emerald-600"
                      />
                      <span>{ac}</span>
                    </label>
                  ))}
                </div>

                {/* Conventional Commit Practice */}
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                  <div className="text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5">
                    <GitCommitHorizontal className="w-4 h-4 text-emerald-600" />
                    សរសេរ Git Commit Message ឱ្យត្រូវស្តង់ដារក្រុមហ៊ុន
                  </div>
                  <div className="text-[11px] text-slate-500 font-mono-code">
                    គំរូ៖ {tk.commitHint}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={commitMsg}
                      onChange={(e) =>
                        setCommitInputs((prev) => ({ ...prev, [tk.id]: e.target.value }))
                      }
                      placeholder="feat(scope): short clear description..."
                      className="flex-1 px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono-code text-xs"
                    />
                    <button
                      onClick={() => {
                        const res = validateConventionalCommit(commitMsg);
                        setCommitCheckRes((prev) => ({ ...prev, [tk.id]: res }));
                        if (res.valid && allChecked) {
                          onMarkSolved('completedTickets', tk.id, `${tk.id}: ${tk.titleKm}`);
                        }
                      }}
                      className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                    >
                      ពិនិត្យ Commit &amp; Complete Ticket
                    </button>
                  </div>
                  {commitStatus && (
                    <div
                      className={`text-xs font-semibold px-3 py-2 rounded-xl ${
                        commitStatus.valid
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {commitStatus.valid ? '✅ ' : '⚠️ '}
                      {commitStatus.reasonKm}
                      {commitStatus.valid && !allChecked && ' (កុំភ្លេចធីក Acceptance Criteria ខាងលើឱ្យអស់ផង!)'}
                    </div>
                  )}
                </div>

                <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-3.5 py-2.5 text-xs sm:text-sm text-indigo-950 inline-flex items-start gap-2 w-full khmer-prose">
                  <Sparkles className="w-4 h-4 text-indigo-600 shrink-0 mt-0.5" />
                  <span>{tk.seniorNoteKm}</span>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
