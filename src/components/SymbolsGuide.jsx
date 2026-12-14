import React, { useState, useMemo, useEffect } from 'react';
import { Search, X, AlertTriangle, Sparkles } from 'lucide-react';
import { CODE_SYMBOLS, SYMBOL_CATEGORIES } from '../data/symbolsData';
import CodeBlock from './CodeBlock';

export function SymbolsCatalog({ initialFocusId = null, compact = false }) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('ទាំងអស់');
  const [focusedId, setFocusedId] = useState(initialFocusId);

  useEffect(() => {
    setFocusedId(initialFocusId);
    if (initialFocusId) {
      setCategory('ទាំងអស់');
      setSearch('');
    }
  }, [initialFocusId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = CODE_SYMBOLS.filter((s) => {
      if (category !== 'ទាំងអស់' && s.category !== category) return false;
      if (!q) return true;
      return (
        s.symbol.toLowerCase().includes(q) ||
        s.nameKm.toLowerCase().includes(q) ||
        s.nameEn.toLowerCase().includes(q) ||
        s.simpleMeaningKm.toLowerCase().includes(q)
      );
    });
    if (focusedId) {
      const idx = list.findIndex((item) => item.id === focusedId);
      if (idx > 0) {
        const picked = list[idx];
        return [picked, ...list.slice(0, idx), ...list.slice(idx + 1)];
      }
    }
    return list;
  }, [search, category, focusedId]);

  return (
    <div className="space-y-4">
      {/* Search + Category Filter */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setFocusedId(null);
              }}
              placeholder="ស្វែងរកសញ្ញា ឧ. ..., `, $, =>, ?., ??, #, ::"
              className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
          </div>
          {focusedId && (
            <button
              onClick={() => setFocusedId(null)}
              className="px-3 py-2 rounded-xl border border-emerald-200 bg-emerald-50 text-xs font-bold text-emerald-800 cursor-pointer"
            >
              បង្ហាញសញ្ញាទាំង {CODE_SYMBOLS.length}
            </button>
          )}
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          {SYMBOL_CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => {
                setCategory(cat);
                setFocusedId(null);
              }}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                category === cat
                  ? 'bg-emerald-600 text-white border-emerald-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Symbol Cards */}
      <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-3.5`}>
        {filtered.map((sym) => {
          const isFocused = sym.id === focusedId;
          return (
            <div
              key={sym.id}
              className={`rounded-2xl border p-4 sm:p-5 space-y-3 transition ${
                isFocused
                  ? 'border-emerald-500 bg-emerald-50/40 ring-2 ring-emerald-200 shadow-sm'
                  : 'border-slate-200 bg-white shadow-xs'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="shrink-0 min-w-[54px] px-3 py-2 rounded-2xl bg-slate-900 text-emerald-300 font-mono-code text-base sm:text-lg font-extrabold text-center shadow-xs">
                    {sym.symbol}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm sm:text-base font-extrabold text-slate-900 leading-snug">
                      {sym.nameKm}
                    </h3>
                    <div className="text-[11px] font-semibold text-slate-500">{sym.nameEn}</div>
                  </div>
                </div>
                <span className="shrink-0 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {sym.lang}
                </span>
              </div>

              <div className="rounded-xl bg-emerald-50/70 border border-emerald-200 px-3.5 py-2.5 text-xs sm:text-sm text-emerald-950 khmer-prose">
                <strong className="text-emerald-800">អត្ថន័យងាយយល់៖ </strong>
                {sym.simpleMeaningKm}
              </div>

              <div className="text-xs sm:text-sm text-slate-700 khmer-prose">
                <strong className="text-slate-900">ពេលណាត្រូវប្រើ៖ </strong>
                {sym.whenToUseKm}
              </div>

              <CodeBlock
                code={sym.exampleCode}
                output={sym.exampleOutput}
                title={`ឧទាហរណ៍ (${sym.lang})`}
                compact
              />

              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-xs text-amber-950 khmer-prose flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <span>
                  <strong>ប្រយ័ត្ន៖ </strong>
                  {sym.watchOutKm}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function SymbolsDrawer({ open, focusSymbolId, onClose }) {
  if (!open) return null;

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-3xl max-h-[90vh] bg-[#F5F7FB] rounded-3xl border border-slate-200 shadow-2xl flex flex-col overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-5 py-4 bg-white border-b border-slate-200 flex items-center justify-between gap-3">
          <div>
            <div className="text-base font-extrabold text-slate-900 inline-flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              វចនានុក្រមសញ្ញាកូដ ({CODE_SYMBOLS.length} សញ្ញាសំខាន់ៗ)
            </div>
            <p className="text-xs text-slate-500">
              ពន្យល់មុខងាររបស់ ..., `, $, {'${}'}, =&gt;, ?., ??, #, @, :: និងសញ្ញាផ្សេងៗ
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 cursor-pointer"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 sm:p-5 overflow-y-auto flex-1">
          <SymbolsCatalog initialFocusId={focusSymbolId} compact />
        </div>
      </div>
    </div>
  );
}
