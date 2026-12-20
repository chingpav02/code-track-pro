import React, { useState, useMemo, useEffect } from 'react';
import {
  Zap,
  ArrowLeftRight,
  Link2,
  Play,
  RotateCcw,
  Terminal,
  AlertTriangle,
  CheckCircle2,
  ShoppingCart,
  Sun,
  Moon,
  Send,
  Layers
} from 'lucide-react';
import {
  JS_QUICK_LESSONS,
  COMPARE_LANGUAGES,
  SYNTAX_BRIDGE_TOPICS,
  JS_CONNECTIONS
} from '../data/jsStudioData';
import { detectSymbolsInCode } from '../data/symbolsData';
import { runJsSnippet } from '../utils/codeRunner';
import CodeBlock from './CodeBlock';
import FrontendBridgePanel from './FrontendBridgePanel';

const STUDIO_TABS = [
  {
    id: 'quick',
    labelKm: '១. រៀន JS + Run ផ្ទាល់',
    sub: '៨ មេរៀនខ្លីៗ កែ & Run ភ្លាម',
    icon: Zap
  },
  {
    id: 'frontend',
    labelKm: '២. JS+HTML ↔ Vue ↔ React',
    sub: 'ប្រៀបធៀប ១០ មុខងារ + Live Demo',
    icon: Layers
  },
  {
    id: 'compare',
    labelKm: '៣. ប្រៀបធៀបភាសាផ្សេង',
    sub: 'JS ↔ Java ↔ C# ↔ C ↔ Python',
    icon: ArrowLeftRight
  },
  {
    id: 'connect',
    labelKm: '៤. ភ្ជាប់ HTML / API / SQL',
    sub: 'លំហូរ JSON + Backend Demo',
    icon: Link2
  }
];

export default function JsStudioView({ onOpenSymbol, onLogActivity, initialSubTab = 'quick' }) {
  const [subTab, setSubTab] = useState(initialSubTab);

  useEffect(() => {
    if (initialSubTab && STUDIO_TABS.some((t) => t.id === initialSubTab)) {
      setSubTab(initialSubTab);
    }
  }, [initialSubTab]);

  // Tab 1: Quick JS Lessons + Live Snippet Runner
  const [activeJsId, setActiveJsId] = useState(JS_QUICK_LESSONS[0].id);
  const activeJs = useMemo(
    () => JS_QUICK_LESSONS.find((l) => l.id === activeJsId) || JS_QUICK_LESSONS[0],
    [activeJsId]
  );
  const [snippetCodes, setSnippetCodes] = useState({});
  const [runResult, setRunResult] = useState(null);
  const [running, setRunning] = useState(false);

  const currentCode = snippetCodes[activeJs.id] ?? activeJs.runnableCode;

  useEffect(() => {
    setRunResult(null);
  }, [activeJsId]);

  const handleRunCode = async () => {
    setRunning(true);
    const res = await runJsSnippet(currentCode, 1500);
    setRunResult(res);
    setRunning(false);
    if (res.ok) {
      onLogActivity?.(2, `JS Studio: ${activeJs.titleEn}`);
    }
  };

  // Tab 2: Cross-Language Syntax Comparator
  const [compareLang, setCompareLang] = useState('java'); // 'java' | 'csharp' | 'c' | 'python' | 'ALL'
  const [activeTopicId, setActiveTopicId] = useState(SYNTAX_BRIDGE_TOPICS[0].id);
  const activeTopic = useMemo(
    () => SYNTAX_BRIDGE_TOPICS.find((t) => t.id === activeTopicId) || SYNTAX_BRIDGE_TOPICS[0],
    [activeTopicId]
  );

  // Tab 3: Interactive JS <-> HTML/CSS/JSON Live Bridge Simulator
  const [demoCart, setDemoCart] = useState([
    { name: 'Mouse', price: 15 },
    { name: 'USB Hub', price: 10 }
  ]);
  const [demoInputName, setDemoInputName] = useState('Keyboard');
  const [demoInputPrice, setDemoInputPrice] = useState(35);
  const [demoDarkTheme, setDemoDarkTheme] = useState(false);
  const [demoApiLog, setDemoApiLog] = useState('ចុចប៊ូតុងណាមួយដើម្បីមើល JS ប្ដូរ HTML/CSS & JSON!');

  const demoTotal = demoCart.reduce((s, item) => s + item.price, 0);

  return (
    <div className="space-y-4">
      {/* Header + 3-Tab Switcher */}
      <div className="rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-3">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 inline-flex items-center gap-2">
            <Zap className="w-5 h-5 text-amber-500" />
            JS Learning Studio &amp; Cross-Language Syntax Bridge
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            រៀន JavaScript ពី ០, ប្រៀបធៀប <strong>JS+HTML ↔ Vue 3 ↔ React</strong>, ភាសាផ្សេង (Java/C#/C/Python) និងលំហូរភ្ជាប់ API &amp; SQL។
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2">
          {STUDIO_TABS.map((t) => {
            const Icon = t.icon;
            const active = subTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setSubTab(t.id)}
                className={`rounded-2xl px-3.5 py-2.5 text-left border transition cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-emerald-300 border-slate-900 shadow-sm'
                    : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                }`}
              >
                <div className="flex items-center gap-1.5 text-xs sm:text-sm font-extrabold">
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="truncate">{t.labelKm}</span>
                </div>
                <div className={`text-[11px] mt-0.5 truncate ${active ? 'text-slate-300' : 'text-slate-500'}`}>
                  {t.sub}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: QUICK JS LESSONS + LIVE RUNNER */}
      {subTab === 'quick' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div className="lg:col-span-4 rounded-3xl bg-white border border-slate-200/90 p-4 shadow-xs space-y-2">
            <div className="text-xs font-extrabold text-slate-700 uppercase tracking-wider mb-2">
              មេរៀន JS តាមលំដាប់ (១ → ៨)
            </div>
            {JS_QUICK_LESSONS.map((item) => {
              const active = item.id === activeJs.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveJsId(item.id)}
                  className={`w-full text-left rounded-2xl border px-3 py-2.5 transition cursor-pointer ${
                    active
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-slate-50/70 border-slate-200 text-slate-700 hover:bg-white'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-extrabold text-emerald-700">{item.badge}</span>
                    <span className="text-[10px] font-semibold text-slate-400">{item.titleEn}</span>
                  </div>
                  <div className="text-xs sm:text-sm font-extrabold mt-0.5">{item.titleKm}</div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-8 rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div>
              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {activeJs.badge} • {activeJs.titleEn}
              </span>
              <h3 className="text-lg font-extrabold text-slate-900 mt-1">{activeJs.titleKm}</h3>
            </div>

            <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 text-sm text-emerald-950 khmer-prose font-medium">
              {activeJs.summaryKm}
            </div>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {activeJs.keyPointsKm.map((pt, i) => (
                <li
                  key={i}
                  className="rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2.5 text-xs sm:text-sm text-slate-800 khmer-prose flex items-start gap-2"
                >
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>

            {/* Interactive Runnable Editor */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-slate-800 inline-flex items-center gap-1.5">
                  <Terminal className="w-4 h-4 text-emerald-600" />
                  សាកល្បងកែតម្លៃ ហើយចុច Run ដើម្បីមើលលទ្ធផលផ្ទាល់៖
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setSnippetCodes((prev) => ({ ...prev, [activeJs.id]: activeJs.runnableCode }));
                      setRunResult(null);
                    }}
                    className="px-2.5 py-1.5 rounded-xl border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <button
                    onClick={handleRunCode}
                    disabled={running}
                    className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    {running ? 'កំពុង Run...' : 'Run កូដឥឡូវនេះ'}
                  </button>
                </div>
              </div>

              <textarea
                value={currentCode}
                onChange={(e) => setSnippetCodes((prev) => ({ ...prev, [activeJs.id]: e.target.value }))}
                rows={9}
                spellCheck={false}
                className="code-editor w-full rounded-2xl border border-slate-800 bg-[#0F172A] text-emerald-200 p-3.5 text-xs sm:text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-emerald-500 resize-y"
              />

              {runResult && (
                <div className="rounded-2xl bg-slate-950 border border-slate-800 p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className={`font-extrabold ${runResult.ok ? 'text-emerald-400' : 'text-rose-400'}`}>
                      {runResult.ok ? '▶ CONSOLE OUTPUT (ជោគជ័យ)' : '❌ ERROR'}
                    </span>
                    <span className="font-mono-num text-slate-400">⏱ {runResult.elapsedMs}ms</span>
                  </div>
                  {runResult.compileError ? (
                    <pre className="text-xs font-mono-code text-rose-300 whitespace-pre-wrap">
                      {runResult.compileError}
                    </pre>
                  ) : runResult.logs.length === 0 ? (
                    <div className="text-xs text-slate-400 italic">
                      កូដរត់ជោគជ័យ តែមិនមាន console.log(...) បង្ហាញទេ។
                    </div>
                  ) : (
                    <pre className="text-xs sm:text-[13px] font-mono-code text-emerald-200 whitespace-pre-wrap leading-relaxed">
                      {runResult.logs.join('\n')}
                    </pre>
                  )}
                </div>
              )}
            </div>

            {/* Detected Symbols */}
            {(() => {
              const detected = detectSymbolsInCode(currentCode);
              if (detected.length === 0) return null;
              return (
                <div className="rounded-2xl border border-indigo-200 bg-indigo-50/60 p-3 space-y-1.5">
                  <div className="text-xs font-extrabold text-indigo-900">
                    🔎 សញ្ញាដែលប្រើក្នុងកូដនេះ (ចុចដើម្បីមើលអត្ថន័យ)៖
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {detected.map((sym) => (
                      <button
                        key={sym.id}
                        type="button"
                        onClick={() => onOpenSymbol?.(sym.id)}
                        className="px-2.5 py-1 rounded-xl bg-white border border-indigo-200 hover:border-emerald-400 text-xs font-mono-code font-bold text-slate-800 cursor-pointer"
                      >
                        {sym.symbol} <span className="font-sans text-[11px] text-indigo-700">({sym.nameEn})</span>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })()}

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950 khmer-prose flex items-start gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <span>
                <strong>កំហុសញឹកញាប់៖ </strong>
                {activeJs.commonMistakeKm}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: JS + HTML <-> VUE 3 <-> REACT */}
      {subTab === 'frontend' && (
        <FrontendBridgePanel onOpenSymbol={onOpenSymbol} />
      )}

      {/* TAB 3: CROSS-LANGUAGE SYNTAX COMPARATOR */}
      {subTab === 'compare' && (
        <div className="space-y-4">
          <div className="rounded-3xl bg-white border border-slate-200/90 p-4 sm:p-5 shadow-xs space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-xs font-extrabold text-slate-700">
                រើសភាសាដើម្បីប្រៀបធៀបជាមួយ <strong className="text-emerald-700">JavaScript</strong>៖
              </span>
              <div className="flex flex-wrap gap-1.5">
                {COMPARE_LANGUAGES.map((lang) => (
                  <button
                    key={lang.id}
                    onClick={() => setCompareLang(lang.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                      compareLang === lang.id
                        ? 'bg-emerald-600 text-white border-emerald-600'
                        : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                    }`}
                  >
                    JS ↔ {lang.label}
                  </button>
                ))}
                <button
                  onClick={() => setCompareLang('ALL')}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                    compareLang === 'ALL'
                      ? 'bg-slate-900 text-emerald-300 border-slate-900'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  មើលទាំង ៥ ភាសា
                </button>
              </div>
            </div>

            {/* Topic Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
              {SYNTAX_BRIDGE_TOPICS.map((tp) => (
                <button
                  key={tp.id}
                  onClick={() => setActiveTopicId(tp.id)}
                  className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                    tp.id === activeTopic.id
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                  }`}
                >
                  {tp.topicKm}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900">{activeTopic.topicKm}</h3>
              <p className="text-xs sm:text-sm text-slate-600 mt-1 khmer-prose">{activeTopic.meaningKm}</p>
            </div>

            {compareLang === 'ALL' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50/40 p-3 space-y-2 md:col-span-2">
                  <div className="text-xs font-extrabold text-emerald-800">⚡ JavaScript (ភាសាគោល)</div>
                  <CodeBlock code={activeTopic.snippets.js} title="JavaScript" compact />
                </div>
                {COMPARE_LANGUAGES.map((lang) => (
                  <div key={lang.id} className="rounded-2xl border border-slate-200 bg-slate-50/60 p-3 space-y-2">
                    <span className={`inline-block text-xs font-extrabold px-2.5 py-0.5 rounded-full border ${lang.badgeClass}`}>
                      {lang.label}
                    </span>
                    <CodeBlock code={activeTopic.snippets[lang.id]} title={lang.label} compact />
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="rounded-2xl border-2 border-emerald-400 bg-emerald-50/40 p-3.5 space-y-2">
                  <div className="text-xs font-extrabold text-emerald-800">⚡ JavaScript</div>
                  <CodeBlock code={activeTopic.snippets.js} title="JavaScript" />
                </div>
                <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-3.5 space-y-2">
                  <div className="text-xs font-extrabold text-slate-800">
                    🔄 {COMPARE_LANGUAGES.find((l) => l.id === compareLang)?.label}
                  </div>
                  <CodeBlock
                    code={activeTopic.snippets[compareLang]}
                    title={COMPARE_LANGUAGES.find((l) => l.id === compareLang)?.label}
                  />
                </div>
              </div>
            )}

            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-3.5 text-xs sm:text-sm text-amber-950 khmer-prose">
              💡 <strong>ចំណុចខុសគ្នាសំខាន់ត្រូវចាំ៖ </strong>
              {activeTopic.diffNoteKm}
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: HOW JS CONNECTS TO HTML / CSS / API / SQL + INTERACTIVE BRIDGE */}
      {subTab === 'connect' && (
        <div className="space-y-4">
          {/* Interactive Live Bridge Simulator */}
          <section className="rounded-3xl bg-white border border-emerald-200 p-5 shadow-xs space-y-4">
            <div>
              <span className="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                Interactive Live Bridge Demo
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 mt-1">
                សាកល្បងមើលផ្ទាល់៖ របៀប JS បញ្ជា HTML + CSS និងបំប្លែងទិន្នន័យជា JSON
              </h3>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {/* Left: Simulated HTML/CSS UI */}
              <div
                className={`rounded-2xl border p-4 space-y-3 transition ${
                  demoDarkTheme
                    ? 'bg-slate-900 border-slate-700 text-white'
                    : 'bg-slate-50 border-slate-200 text-slate-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold inline-flex items-center gap-1.5">
                    <ShoppingCart className="w-4 h-4 text-emerald-500" />
                    HTML + CSS Preview (DOM)
                  </span>
                  <button
                    onClick={() => {
                      setDemoDarkTheme((d) => !d);
                      setDemoApiLog(`JS executed: card.classList.toggle("dark-mode") -> ${!demoDarkTheme}`);
                    }}
                    className="px-2.5 py-1 rounded-xl border border-emerald-400/50 text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
                  >
                    {demoDarkTheme ? <Sun className="w-3.5 h-3.5 text-amber-300" /> : <Moon className="w-3.5 h-3.5" />}
                    Toggle CSS Theme
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <input
                    type="text"
                    value={demoInputName}
                    onChange={(e) => setDemoInputName(e.target.value)}
                    placeholder="ឈ្មោះទំនិញ"
                    className="flex-1 min-w-[120px] px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs"
                  />
                  <input
                    type="number"
                    min={1}
                    value={demoInputPrice}
                    onChange={(e) => setDemoInputPrice(Math.max(1, Number(e.target.value) || 0))}
                    className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-slate-900 text-xs font-mono-num"
                  />
                  <button
                    onClick={() => {
                      if (!demoInputName.trim()) return;
                      const next = [...demoCart, { name: demoInputName.trim(), price: demoInputPrice }];
                      setDemoCart(next);
                      setDemoApiLog(`JS Event click: cart = [...cart, { name: "${demoInputName.trim()}", price: ${demoInputPrice} }]`);
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 cursor-pointer"
                  >
                    + Add (JS Event)
                  </button>
                </div>

                <div className="space-y-1.5 text-xs">
                  {demoCart.map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex justify-between px-3 py-1.5 rounded-xl ${
                        demoDarkTheme ? 'bg-slate-800' : 'bg-white border border-slate-200'
                      }`}
                    >
                      <span>{item.name}</span>
                      <span className="font-mono-num font-bold">${item.price}</span>
                    </div>
                  ))}
                  <div className="flex justify-between pt-1.5 font-extrabold text-sm">
                    <span>សរុប (reduce):</span>
                    <span className="font-mono-num text-emerald-500">${demoTotal}</span>
                  </div>
                </div>

                <button
                  onClick={() =>
                    setDemoApiLog(
                      `fetch("/api/orders", { method: "POST", body: JSON.stringify(${JSON.stringify({
                        items: demoCart,
                        total: demoTotal
                      })}) }) -> Backend SQL INSERT!`
                    )
                  }
                  className="w-full py-2 rounded-xl bg-indigo-600 text-white text-xs font-extrabold hover:bg-indigo-700 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> ផ្ញើទៅ Backend API (JSON.stringify)
                </button>
              </div>

              {/* Right: Live JS / JSON Output */}
              <div className="rounded-2xl bg-slate-950 border border-slate-800 p-4 flex flex-col justify-between gap-3 text-xs font-mono-code">
                <div className="space-y-2">
                  <div className="text-emerald-400 font-extrabold">// អ្វីដែល JS កំពុងធ្វើនៅខាងក្រោយ៖</div>
                  <div className="rounded-xl bg-slate-900 p-2.5 text-amber-200 whitespace-pre-wrap break-all">
                    {demoApiLog}
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-slate-400 text-[11px]">JSON Payload ដែលផ្ញើទៅ Java/Node/C# Backend:</div>
                  <pre className="rounded-xl bg-slate-900 p-2.5 text-emerald-300 overflow-x-auto">
                    {JSON.stringify({ darkMode: demoDarkTheme, count: demoCart.length, total: demoTotal, items: demoCart }, null, 2)}
                  </pre>
                </div>
              </div>
            </div>
          </section>

          {/* 3 Connection Cards */}
          {JS_CONNECTIONS.map((conn) => (
            <section
              key={conn.id}
              className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3"
            >
              <div>
                <h3 className="text-base font-extrabold text-slate-900">{conn.titleKm}</h3>
                <div className="text-xs font-bold text-emerald-700 mt-0.5">{conn.subtitle}</div>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 khmer-prose">{conn.howItWorksKm}</p>
              <CodeBlock code={conn.code} title={conn.subtitle} />
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
