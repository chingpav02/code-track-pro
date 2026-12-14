import React, { useState, useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Cpu,
  Layers,
  GitBranch,
  Search,
  Hash,
  Gauge,
  Play,
  Plus,
  Minus
} from 'lucide-react';

export const VISUAL_DEMO_LIST = [
  { id: 'memory-ref', labelKm: 'Stack vs Heap Memory', level: 'L1' },
  { id: 'oop-poly', labelKm: 'OOP Polymorphism', level: 'L2' },
  { id: 'dsa-bigo', labelKm: 'Big-O Speed Scale', level: 'L3' },
  { id: 'dsa-hashmap', labelKm: 'HashMap O(1) Buckets', level: 'L3' },
  { id: 'dsa-stack-queue', labelKm: 'Stack (LIFO) vs Queue (FIFO)', level: 'L3' },
  { id: 'dsa-binary-search', labelKm: 'Binary Search Trace', level: 'L3' }
];

const MEMORY_STEPS = [
  {
    line: 'let price = 25;',
    stack: [{ name: 'price', val: '25 (Primitive)', color: 'emerald' }],
    heap: [],
    noteKm: 'Primitive (number) ផ្ទុកតម្លៃ 25 ដោយផ្ទាល់នៅក្នុង Stack Memory។'
  },
  {
    line: 'const cartA = { total: 100 };',
    stack: [
      { name: 'price', val: '25', color: 'emerald' },
      { name: 'cartA', val: 'Ref -> #H101', color: 'indigo' }
    ],
    heap: [{ addr: '#H101', label: '{ total: 100 }', highlight: true }],
    noteKm: 'Object បង្កើតនៅក្នុង Heap (#H101)។ ចំណែក cartA ក្នុង Stack កាន់តែអាសយដ្ឋានប៉ុណ្ណោះ!'
  },
  {
    line: 'const cartB = cartA;',
    stack: [
      { name: 'price', val: '25', color: 'emerald' },
      { name: 'cartA', val: 'Ref -> #H101', color: 'indigo' },
      { name: 'cartB', val: 'Ref -> #H101', color: 'amber' }
    ],
    heap: [{ addr: '#H101', label: '{ total: 100 }', highlight: true }],
    noteKm: 'cartB ចម្លងតែអាសយដ្ឋាន #H101 ពី cartA — ទាំងពីរចង្អុលទៅ Object តែមួយ!'
  },
  {
    line: 'cartB.total = 999;',
    stack: [
      { name: 'price', val: '25', color: 'emerald' },
      { name: 'cartA', val: 'Ref -> #H101', color: 'rose' },
      { name: 'cartB', val: 'Ref -> #H101', color: 'amber' }
    ],
    heap: [{ addr: '#H101', label: '{ total: 999 }', highlight: true, mutated: true }],
    noteKm: 'ពេលកែតាម cartB ទិន្នន័យក្នុង #H101 ប្ដូរទៅ 999 -> cartA.total ក៏ឃើញ 999 ដែរ!'
  },
  {
    line: 'const safeCart = { ...cartA };',
    stack: [
      { name: 'cartA', val: 'Ref -> #H101', color: 'indigo' },
      { name: 'safeCart', val: 'Ref -> #H202', color: 'emerald' }
    ],
    heap: [
      { addr: '#H101', label: '{ total: 999 }', highlight: false },
      { addr: '#H202', label: '{ total: 999 } (New!)', highlight: true }
    ],
    noteKm: 'Spread {...cartA} ឬ structuredClone() បង្កើត Object ថ្មី #H202 ក្នុង Heap ដោយសុវត្ថិភាព!'
  }
];

const POLY_PROVIDERS = {
  ABA: {
    className: 'AbaPay',
    feeRate: 0,
    flat: 0,
    color: 'sky',
    code: 'pay(amt) { return { fee: 0, net: amt }; }',
    descKm: 'ABA PayWave/KHQR៖ គិតថ្លៃសេវា $0.00 (Free) និងផ្ទៀងផ្ទាត់ភ្លាមៗ។'
  },
  WING: {
    className: 'WingPay',
    feeRate: 0.01,
    flat: 0,
    color: 'emerald',
    code: 'pay(amt) { return { fee: amt * 0.01, net: amt * 1.01 }; }',
    descKm: 'Wing Transfer៖ គិតថ្លៃសេវា 1% ដោយស្វ័យប្រវត្តិ។'
  },
  CARD: {
    className: 'CardPay',
    feeRate: 0.025,
    flat: 0.3,
    color: 'indigo',
    code: 'pay(amt) { return { fee: amt * 0.025 + 0.30, ... }; }',
    descKm: 'Visa/MasterCard៖ គិតថ្លៃសេវា 2.5% + $0.30 សម្រាប់ Payment Gateway។'
  }
};

const BINARY_DATA = [4, 9, 15, 22, 29, 36, 44, 58, 71, 88];

export default function VisualSimulator({ demoId = 'memory-ref' }) {
  // 1. Memory Ref step
  const [memStep, setMemStep] = useState(0);

  // 2. OOP Polymorphism state
  const [polyMethod, setPolyMethod] = useState('ABA');
  const [polyAmount, setPolyAmount] = useState(100);

  // 3. Big-O state
  const [nVal, setNVal] = useState(1000);

  // 4. HashMap state
  const [hashInput, setHashInput] = useState('aba');
  const [hashBuckets, setHashBuckets] = useState([
    [{ k: 'aba', v: '$0' }],
    [{ k: 'wing', v: '1%' }],
    [],
    [{ k: 'card', v: '2.5%' }],
    []
  ]);

  // 5. Stack & Queue state
  const [sqItems, setSqItems] = useState(['Task-1', 'Task-2']);
  const [sqCounter, setSqCounter] = useState(3);
  const [sqLastOp, setSqLastOp] = useState('ដាក់ Task-1, Task-2 ចូលរួចរាល់');

  // 6. Binary Search state
  const [bsTarget, setBsTarget] = useState(44);
  const [bsStepIdx, setBsStepIdx] = useState(0);

  useEffect(() => {
    setMemStep(0);
    setBsStepIdx(0);
  }, [demoId]);

  const hashFn = (key) => {
    let sum = 0;
    for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
    return sum % 5;
  };

  const handleHashAdd = () => {
    const clean = hashInput.trim().toLowerCase();
    if (!clean) return;
    const idx = hashFn(clean);
    setHashBuckets((prev) =>
      prev.map((bucket, bIdx) => {
        if (bIdx !== idx) return bucket;
        const filtered = bucket.filter((entry) => entry.k !== clean);
        return [...filtered, { k: clean, v: `len=${clean.length}` }];
      })
    );
  };

  // Compute Binary Search trace steps
  const bsSteps = (() => {
    const steps = [];
    let l = 0;
    let r = BINARY_DATA.length - 1;
    while (l <= r) {
      const m = Math.floor((l + r) / 2);
      const val = BINARY_DATA[m];
      let msgKm = '';
      if (val === bsTarget) {
        msgKm = `ជួបហើយ! nums[${m}] === ${bsTarget} -> ត្រឡប់ Index ${m}`;
      } else if (val < bsTarget) {
        msgKm = `nums[${m}] (${val}) < ${bsTarget} -> បោះចោលឆ្វេង រំកិល left = ${m + 1}`;
      } else {
        msgKm = `nums[${m}] (${val}) > ${bsTarget} -> បោះចោលស្ដាំ រំកិល right = ${m - 1}`;
      }
      steps.push({ l, r, m, found: val === bsTarget, msgKm });
      if (val === bsTarget) break;
      if (val < bsTarget) l = m + 1;
      else r = m - 1;
    }
    if (steps.length === 0 || !steps[steps.length - 1].found) {
      steps.push({
        l,
        r,
        m: -1,
        found: false,
        notFound: true,
        msgKm: `left (${l}) > right (${r}) -> រកមិនឃើញ ${bsTarget} ត្រឡប់ -1`
      });
    }
    return steps;
  })();

  const activeBs = bsSteps[Math.min(bsStepIdx, bsSteps.length - 1)];

  return (
    <div className="rounded-2xl border border-emerald-200 bg-gradient-to-br from-emerald-50/70 via-white to-teal-50/70 p-4 sm:p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-emerald-700 bg-emerald-100 px-2.5 py-1 rounded-full">
          <Cpu className="w-3.5 h-3.5" />
          Interactive Visual Simulator
        </div>
        <span className="text-[11px] font-semibold text-slate-500">
          ចុចសាកល្បងផ្ទាល់ដើម្បីមើលដំណើរការខាងក្នុង Memory
        </span>
      </div>

      {demoId === 'memory-ref' && (
        <div className="space-y-3">
          <div className="rounded-xl bg-slate-900 text-emerald-300 px-3.5 py-2.5 font-mono-code text-xs sm:text-sm flex items-center justify-between gap-2">
            <span>
              <span className="text-slate-500 mr-2">Step {memStep + 1}/{MEMORY_STEPS.length}:</span>
              {MEMORY_STEPS[memStep].line}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <div className="text-xs font-extrabold text-slate-700 mb-2">STACK MEMORY (Variables &amp; Refs)</div>
              <div className="space-y-1.5">
                {MEMORY_STEPS[memStep].stack.map((item) => (
                  <div
                    key={item.name}
                    className="flex items-center justify-between rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-mono-code"
                  >
                    <span className="font-bold text-slate-800">{item.name}</span>
                    <span className="px-2 py-0.5 rounded bg-indigo-100 text-indigo-700 font-semibold">
                      {item.val}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-3">
              <div className="text-xs font-extrabold text-slate-700 mb-2">HEAP MEMORY (Objects)</div>
              {MEMORY_STEPS[memStep].heap.length === 0 ? (
                <div className="text-xs text-slate-400 italic py-4 text-center">មិនទាន់មាន Object ក្នុង Heap ទេ</div>
              ) : (
                <div className="space-y-1.5">
                  {MEMORY_STEPS[memStep].heap.map((obj) => (
                    <div
                      key={obj.addr}
                      className={`rounded-lg border px-2.5 py-2 text-xs font-mono-code transition ${
                        obj.mutated
                          ? 'border-rose-300 bg-rose-50 text-rose-800'
                          : obj.highlight
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'border-slate-200 bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="font-extrabold mr-2">{obj.addr}:</span>
                      <span>{obj.label}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-900 font-medium">
            {MEMORY_STEPS[memStep].noteKm}
          </div>

          <div className="flex items-center justify-between gap-2">
            <button
              onClick={() => setMemStep((s) => Math.max(0, s - 1))}
              disabled={memStep === 0}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-700 disabled:opacity-40 hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
            >
              <ChevronLeft className="w-3.5 h-3.5" /> ថយក្រោយ
            </button>
            <button
              onClick={() => setMemStep(0)}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold text-slate-600 hover:bg-slate-50 inline-flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> ចាប់ផ្ដើមឡើងវិញ
            </button>
            <button
              onClick={() => setMemStep((s) => Math.min(MEMORY_STEPS.length - 1, s + 1))}
              disabled={memStep === MEMORY_STEPS.length - 1}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-emerald-700 inline-flex items-center gap-1 cursor-pointer"
            >
              ជំហានបន្ទាប់ <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {demoId === 'oop-poly' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            {Object.keys(POLY_PROVIDERS).map((key) => (
              <button
                key={key}
                onClick={() => setPolyMethod(key)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border transition cursor-pointer ${
                  polyMethod === key
                    ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                new {POLY_PROVIDERS[key].className}()
              </button>
            ))}
            <div className="flex items-center gap-1.5 ml-auto">
              <span className="text-xs font-bold text-slate-600">Amount ($):</span>
              <input
                type="number"
                min={1}
                max={10000}
                value={polyAmount}
                onChange={(e) => setPolyAmount(Math.max(1, Number(e.target.value) || 0))}
                className="w-20 px-2.5 py-1 rounded-lg border border-slate-300 bg-white text-xs font-mono-num font-bold"
              />
            </div>
          </div>

          {(() => {
            const p = POLY_PROVIDERS[polyMethod];
            const fee = Number((polyAmount * p.feeRate + p.flat).toFixed(2));
            const total = Number((polyAmount + fee).toFixed(2));
            return (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="rounded-xl bg-slate-900 text-slate-100 p-3 font-mono-code text-xs space-y-1.5">
                  <div className="text-slate-400">// Caller ហៅ Method តែមួយគត់៖</div>
                  <div className="text-emerald-300 font-bold">paymentMethod.pay({polyAmount});</div>
                  <div className="text-slate-400 pt-1">// Runtime Dispatch ចូល Class៖</div>
                  <div className="text-amber-300">{p.className}.{p.code}</div>
                </div>
                <div className="rounded-xl bg-white border border-slate-200 p-3 flex flex-col justify-between">
                  <div className="text-xs text-slate-700 font-medium">{p.descKm}</div>
                  <div className="mt-2 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-mono-num">
                    <span className="text-slate-500">Fee: <strong className="text-rose-600">${fee}</strong></span>
                    <span className="text-slate-800">Total Paid: <strong className="text-emerald-700">${total}</strong></span>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {demoId === 'dsa-bigo' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-700 inline-flex items-center gap-1">
              <Gauge className="w-4 h-4 text-emerald-600" /> ទំហំទិន្នន័យ (n):
            </span>
            {[10, 100, 1000, 10000, 100000].map((val) => (
              <button
                key={val}
                onClick={() => setNVal(val)}
                className={`px-2.5 py-1 rounded-lg text-xs font-mono-num font-bold border cursor-pointer ${
                  nVal === val
                    ? 'bg-indigo-600 text-white border-indigo-600'
                    : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                }`}
              >
                {val.toLocaleString()}
              </button>
            ))}
          </div>

          <div className="space-y-2 bg-white rounded-xl border border-slate-200 p-3">
            {[
              { label: 'O(1) HashMap Lookup', ops: 1, pct: 3, color: 'bg-emerald-500', badge: 'លឿនបំផុត' },
              {
                label: 'O(log n) Binary Search',
                ops: Math.max(1, Math.round(Math.log2(nVal))),
                pct: Math.min(18, Math.max(5, Math.round(Math.log2(nVal)))),
                color: 'bg-teal-500',
                badge: 'លឿនខ្លាំង'
              },
              {
                label: 'O(n) Single Loop',
                ops: nVal,
                pct: Math.min(55, Math.max(12, Math.round(Math.log10(nVal) * 11))),
                color: 'bg-amber-500',
                badge: 'ល្អប្រើទូទៅ'
              },
              {
                label: 'O(n²) Nested Loop',
                ops: nVal * nVal,
                pct: 100,
                color: 'bg-rose-500',
                badge: nVal >= 10000 ? 'គាំង Server!' : 'យឺត'
              }
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-slate-800">{row.label}</span>
                  <span className="font-mono-num text-slate-600">
                    {row.ops.toLocaleString()} ops <span className="text-[11px] font-bold">({row.badge})</span>
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div className={`h-full rounded-full ${row.color} transition-all duration-300`} style={{ width: `${row.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {demoId === 'dsa-hashmap' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700">
              <Hash className="w-4 h-4 text-indigo-600" /> Key:
            </div>
            <input
              type="text"
              value={hashInput}
              onChange={(e) => setHashInput(e.target.value)}
              placeholder="ឧ. khqr"
              className="px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white text-xs font-mono-code w-32"
            />
            <button
              onClick={handleHashAdd}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 cursor-pointer"
            >
              Hash &amp; Put O(1)
            </button>
            <span className="text-xs font-mono-code text-indigo-700 font-bold">
              hash("{hashInput.trim().toLowerCase() || '?'}") → Bucket #{hashFn(hashInput.trim().toLowerCase() || 'a')}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
            {hashBuckets.map((bucket, idx) => {
              const isTarget = hashFn(hashInput.trim().toLowerCase() || 'a') === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-xl border p-2.5 transition ${
                    isTarget ? 'border-indigo-400 bg-indigo-50/80 ring-2 ring-indigo-200' : 'border-slate-200 bg-white'
                  }`}
                >
                  <div className="text-[11px] font-extrabold text-slate-500 font-mono-num mb-1.5">
                    Bucket #{idx}
                  </div>
                  {bucket.length === 0 ? (
                    <div className="text-[11px] text-slate-400 italic">empty</div>
                  ) : (
                    <div className="space-y-1">
                      {bucket.map((entry) => (
                        <div
                          key={entry.k}
                          className="text-[11px] font-mono-code bg-slate-900 text-emerald-300 px-2 py-1 rounded-md truncate"
                        >
                          {entry.k}: {entry.v}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {demoId === 'dsa-stack-queue' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => {
                const name = `Task-${sqCounter}`;
                setSqItems((prev) => [...prev, name]);
                setSqCounter((c) => c + 1);
                setSqLastOp(`Push / Enqueue "${name}" ទៅខាងចុង`);
              }}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold hover:bg-emerald-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> Add Task-{sqCounter}
            </button>
            <button
              onClick={() => {
                if (sqItems.length === 0) return;
                const removed = sqItems[sqItems.length - 1];
                setSqItems((prev) => prev.slice(0, -1));
                setSqLastOp(`Stack POP (LIFO): ទាញ "${removed}" (ចូលក្រោយគេ ចេញមុនគេ!)`);
              }}
              disabled={sqItems.length === 0}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-indigo-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" /> Stack Pop (LIFO)
            </button>
            <button
              onClick={() => {
                if (sqItems.length === 0) return;
                const removed = sqItems[0];
                setSqItems((prev) => prev.slice(1));
                setSqLastOp(`Queue DEQUEUE (FIFO): ទាញ "${removed}" (ចូលមុនគេ ចេញមុនគេ!)`);
              }}
              disabled={sqItems.length === 0}
              className="px-3 py-1.5 rounded-xl bg-amber-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-amber-700 inline-flex items-center gap-1 cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" /> Queue Dequeue (FIFO)
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-3">
            <div className="text-[11px] font-bold text-slate-500 mb-2">
              FRONT / BOTTOM (ឆ្វេង) ←─── លំដាប់ទិន្នន័យ ───→ TOP / BACK (ស្ដាំ)
            </div>
            {sqItems.length === 0 ? (
              <div className="text-xs text-slate-400 italic py-3 text-center">ទទេ — ចុច Add ដើម្បីបញ្ចូល Task</div>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                {sqItems.map((it, idx) => (
                  <div
                    key={it}
                    className={`px-3 py-1.5 rounded-xl font-mono-code text-xs font-bold border ${
                      idx === 0
                        ? 'bg-amber-50 border-amber-300 text-amber-800'
                        : idx === sqItems.length - 1
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-800'
                        : 'bg-slate-50 border-slate-200 text-slate-700'
                    }`}
                  >
                    {it}
                    {idx === 0 && <span className="ml-1 text-[10px]">(FIFO)</span>}
                    {idx === sqItems.length - 1 && <span className="ml-1 text-[10px]">(LIFO)</span>}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div className="text-xs font-semibold text-slate-700 bg-slate-100 rounded-xl px-3 py-2">{sqLastOp}</div>
        </div>
      )}

      {demoId === 'dsa-binary-search' && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700">
              <Search className="w-4 h-4 text-indigo-600" />
              ស្វែងរក Target:
              {[4, 22, 44, 71, 50].map((t) => (
                <button
                  key={t}
                  onClick={() => {
                    setBsTarget(t);
                    setBsStepIdx(0);
                  }}
                  className={`px-2.5 py-1 rounded-lg font-mono-num border cursor-pointer ${
                    bsTarget === t
                      ? 'bg-indigo-600 text-white border-indigo-600'
                      : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>
            <span className="text-xs font-mono-num font-bold text-slate-500">
              Step {bsStepIdx + 1}/{bsSteps.length}
            </span>
          </div>

          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            {BINARY_DATA.map((val, idx) => {
              const inRange = !activeBs.notFound && idx >= activeBs.l && idx <= activeBs.r;
              const isMid = idx === activeBs.m;
              return (
                <div
                  key={idx}
                  className={`rounded-xl border p-2 text-center transition ${
                    isMid && activeBs.found
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm scale-105'
                      : isMid
                      ? 'bg-amber-500 text-white border-amber-500 shadow-sm'
                      : inRange
                      ? 'bg-white border-indigo-300 text-slate-800'
                      : 'bg-slate-100 border-slate-200 text-slate-400 opacity-50'
                  }`}
                >
                  <div className="text-[10px] font-mono-num opacity-75">[{idx}]</div>
                  <div className="text-sm font-extrabold font-mono-num">{val}</div>
                  <div className="text-[9px] font-bold h-3">
                    {isMid ? 'MID' : idx === activeBs.l && inRange ? 'L' : idx === activeBs.r && inRange ? 'R' : ''}
                  </div>
                </div>
              );
            })}
          </div>

          <div
            className={`rounded-xl px-3 py-2 text-xs font-semibold border ${
              activeBs.found
                ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
                : activeBs.notFound
                ? 'bg-rose-50 border-rose-200 text-rose-800'
                : 'bg-indigo-50 border-indigo-200 text-indigo-800'
            }`}
          >
            {activeBs.msgKm}
          </div>

          <div className="flex items-center justify-between">
            <button
              onClick={() => setBsStepIdx((s) => Math.max(0, s - 1))}
              disabled={bsStepIdx === 0}
              className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold disabled:opacity-40 cursor-pointer"
            >
              ថយក្រោយ
            </button>
            <button
              onClick={() => setBsStepIdx((s) => Math.min(bsSteps.length - 1, s + 1))}
              disabled={bsStepIdx === bsSteps.length - 1}
              className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold disabled:opacity-40 hover:bg-indigo-700 cursor-pointer"
            >
              កាត់ពាក់កណ្ដាលបន្ទាប់ →
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
