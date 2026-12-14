import React from 'react';
import { BarChart3, Flame, Sparkles, GraduationCap } from 'lucide-react';
import { PILLARS_META } from '../data/defaultData';

const PILLAR_KEYS = ['logic', 'oop', 'dsa', 'webSql', 'debugging', 'gitWork'];

export default function AnalyticsView({ state, stats }) {
  // SVG 6-pillar radar math
  const cx = 150;
  const cy = 140;
  const maxR = 92;

  const pointFor = (idx, pct) => {
    const angle = (Math.PI * 2 * idx) / PILLAR_KEYS.length - Math.PI / 2;
    const r = (Math.max(8, pct) / 100) * maxR;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const labelPointFor = (idx) => {
    const angle = (Math.PI * 2 * idx) / PILLAR_KEYS.length - Math.PI / 2;
    const r = maxR + 24;
    return [cx + r * Math.cos(angle), cy + r * Math.sin(angle)];
  };

  const dataPolygon = PILLAR_KEYS.map((k, idx) => pointFor(idx, stats.pillarScores[k] || 0).join(',')).join(' ');

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* 6-Pillar Skill Radar */}
        <section className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-emerald-600" />
              ក្រាហ្វជំនាញ ៦ មុំ (6-Pillar Engineering Radar)
            </h2>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4">
            <svg viewBox="0 0 300 280" className="w-full max-w-[290px] shrink-0">
              {[25, 50, 75, 100].map((ring) => (
                <polygon
                  key={ring}
                  points={PILLAR_KEYS.map((_, idx) => pointFor(idx, ring).join(',')).join(' ')}
                  fill="none"
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
              ))}
              {PILLAR_KEYS.map((_, idx) => {
                const [x, y] = pointFor(idx, 100);
                return <line key={idx} x1={cx} y1={cy} x2={x} y2={y} stroke="#E2E8F0" strokeWidth="1" />;
              })}
              <polygon
                points={dataPolygon}
                fill="rgba(16, 185, 129, 0.25)"
                stroke="#059669"
                strokeWidth="2.5"
              />
              {PILLAR_KEYS.map((k, idx) => {
                const [x, y] = pointFor(idx, stats.pillarScores[k] || 0);
                const [lx, ly] = labelPointFor(idx);
                return (
                  <g key={k}>
                    <circle cx={x} cy={y} r="4" fill="#059669" />
                    <text
                      x={lx}
                      y={ly}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fontSize="10"
                      fontWeight="700"
                      fill="#334155"
                    >
                      {PILLARS_META[k].labelEn}
                    </text>
                  </g>
                );
              })}
            </svg>

            <div className="flex-1 w-full space-y-2">
              {PILLAR_KEYS.map((k) => {
                const meta = PILLARS_META[k];
                const score = stats.pillarScores[k] || 0;
                return (
                  <div key={k} className="space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="font-bold text-slate-700">{meta.labelKm}</span>
                      <span className="font-mono-num font-extrabold text-slate-900">{score}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${score}%`, backgroundColor: meta.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 28-Day Heatmap & Diagnosis */}
        <section className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-500" />
                សកម្មភាពរៀន ២៨ ថ្ងៃចុងក្រោយ (Consistency)
              </h3>
              <span className="text-xs font-mono-num font-bold text-slate-500">
                សរុប {stats.totalMinutes} នាទី
              </span>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {stats.heatmap28.map((cell) => {
                const bg =
                  cell.level === 4
                    ? 'bg-emerald-600 text-white'
                    : cell.level === 3
                    ? 'bg-emerald-400 text-white'
                    : cell.level === 2
                    ? 'bg-emerald-200 text-emerald-900'
                    : cell.level === 1
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-100 text-slate-400';
                return (
                  <div
                    key={cell.iso}
                    title={`${cell.iso}: ${cell.mins} នាទី (${cell.acts} សកម្មភាព)`}
                    className={`h-9 rounded-xl flex flex-col items-center justify-center text-[10px] font-mono-num font-bold ${bg}`}
                  >
                    <span>{cell.iso.slice(8)}</span>
                    {cell.mins > 0 && <span className="text-[9px] opacity-85">{cell.mins}m</span>}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs text-emerald-950 space-y-1">
            <div className="font-extrabold inline-flex items-center gap-1.5 text-emerald-800">
              <Sparkles className="w-4 h-4" /> ការណែនាំផ្ទាល់ខ្លួន
            </div>
            <p className="leading-relaxed">{stats.diagnosisKm}</p>
          </div>
        </section>
      </div>

      {/* Level Progress + Exam History */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
          <h3 className="text-base font-extrabold text-slate-900">វឌ្ឍនភាពតាមកម្រិត L1 → L5</h3>
          <div className="space-y-3">
            {stats.levelProgress.map((lv) => (
              <div key={lv.id} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-800">
                    {lv.id} • {lv.titleKm}
                  </span>
                  <span className="font-mono-num font-extrabold text-emerald-700">
                    {lv.done}/{lv.total} ({lv.pct}%)
                  </span>
                </div>
                <div className="h-2.5 rounded-full bg-slate-100 overflow-hidden">
                  <div
                    className={`h-full rounded-full bg-gradient-to-r ${lv.accentGradient}`}
                    style={{ width: `${lv.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-3">
          <h3 className="text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
            <GraduationCap className="w-5 h-5 text-indigo-600" />
            ប្រវត្តិពិន្ទុប្រឡង (Mock Exams History)
          </h3>
          {(state.examHistory || []).length === 0 ? (
            <div className="rounded-2xl bg-slate-50 border border-slate-200 p-6 text-center text-xs text-slate-500">
              មិនទាន់មានប្រវត្តិប្រឡងនៅឡើយទេ — ចូលផ្ទាំង "ប្រឡង &amp; Bug Journal" ដើម្បីសាកល្បង!
            </div>
          ) : (
            <div className="space-y-2 max-h-64 overflow-y-auto">
              {state.examHistory.map((ex) => (
                <div
                  key={ex.id}
                  className="flex items-center justify-between rounded-2xl border border-slate-200 bg-slate-50/70 px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <div className="font-bold text-slate-900">{ex.titleKm}</div>
                    <div className="text-[11px] text-slate-500 font-mono-num">{ex.date}</div>
                  </div>
                  <span
                    className={`font-mono-num font-extrabold px-2.5 py-1 rounded-xl ${
                      ex.scorePct >= 75 ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                    }`}
                  >
                    {ex.correct}/{ex.total} ({ex.scorePct}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
