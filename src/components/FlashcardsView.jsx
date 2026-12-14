import React, { useState, useMemo } from 'react';
import { Layers, RotateCw, Plus, CheckCircle2, Sparkles } from 'lucide-react';
import { FLASHCARDS_DATA } from '../data/examsAndCardsData';
import { formatDateISO, getOffsetDateISO } from '../data/defaultData';

const CATEGORIES = ['ALL', 'OOP', 'DSA & Big-O', 'Git', 'HTTP & API', 'SQL', 'Interview'];

export default function FlashcardsView({
  state,
  onRateCard,
  onAddCustomCard
}) {
  const [cat, setCat] = useState('ALL');
  const [onlyDue, setOnlyDue] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [cardIdx, setCardIdx] = useState(0);
  const [showAdd, setShowAdd] = useState(false);
  const [form, setForm] = useState({
    category: 'Interview',
    front: '',
    frontSub: '',
    backKm: '',
    codeExample: ''
  });

  const todayIso = formatDateISO(new Date());
  const allCards = useMemo(
    () => [...FLASHCARDS_DATA, ...(state.customFlashcards || [])],
    [state.customFlashcards]
  );

  const visibleCards = useMemo(() => {
    return allCards.filter((c) => {
      if (cat !== 'ALL' && c.category !== cat) return false;
      if (!onlyDue) return true;
      const rec = state.srsProgress?.[c.id];
      return !rec || !rec.nextReviewDate || rec.nextReviewDate <= todayIso;
    });
  }, [allCards, cat, onlyDue, state.srsProgress, todayIso]);

  const safeIdx = visibleCards.length > 0 ? cardIdx % visibleCards.length : 0;
  const activeCard = visibleCards[safeIdx] || null;

  const handleRate = (quality) => {
    if (!activeCard) return;
    // SRS interval calculation
    const prev = state.srsProgress?.[activeCard.id] || { interval: 0, reps: 0 };
    let nextInterval = 1;
    if (quality === 'again') nextInterval = 0;
    else if (quality === 'hard') nextInterval = Math.max(1, Math.round((prev.interval || 1) * 1.2));
    else if (quality === 'good') nextInterval = prev.reps === 0 ? 1 : prev.reps === 1 ? 3 : Math.round((prev.interval || 2) * 2);
    else if (quality === 'easy') nextInterval = Math.max(4, Math.round((prev.interval || 2) * 2.5));

    onRateCard(activeCard.id, {
      reps: quality === 'again' ? 0 : (prev.reps || 0) + 1,
      interval: nextInterval,
      nextReviewDate: getOffsetDateISO(nextInterval),
      lastRatedAt: todayIso
    });
    setFlipped(false);
    setCardIdx((i) => i + 1);
  };

  const handleCreate = (e) => {
    e.preventDefault();
    if (!form.front.trim() || !form.backKm.trim()) return;
    onAddCustomCard({
      id: `fc-custom-${Date.now()}`,
      category: form.category,
      front: form.front.trim(),
      frontSub: form.frontSub.trim() || 'Custom Flashcard',
      backKm: form.backKm.trim(),
      codeExample: form.codeExample.trim()
    });
    setForm({ category: 'Interview', front: '', frontSub: '', backKm: '', codeExample: '' });
    setShowAdd(false);
  };

  return (
    <div className="space-y-4">
      <div className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-lg font-extrabold text-slate-900 inline-flex items-center gap-2">
              <Layers className="w-5 h-5 text-teal-600" />
              SRS Flashcards (រំលឹក OOP, Big-O, Git, HTTP &amp; Interview)
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              ប្រើ Spaced Repetition ដើម្បីចាំ Concept ស្នូល និងឆ្លើយ Interview ដោយស្វ័យប្រវត្តិ
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setOnlyDue((v) => !v);
                setCardIdx(0);
                setFlipped(false);
              }}
              className={`px-3 py-1.5 rounded-xl text-xs font-extrabold border cursor-pointer ${
                onlyDue
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              {onlyDue ? 'បង្ហាញតែ Due Today' : 'បង្ហាញទាំងអស់'} ({visibleCards.length})
            </button>
            <button
              onClick={() => setShowAdd((v) => !v)}
              className="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" /> បន្ថែម Card
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {CATEGORIES.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCat(c);
                setCardIdx(0);
                setFlipped(false);
              }}
              className={`shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                cat === c
                  ? 'bg-teal-600 text-white border-teal-600'
                  : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        {showAdd && (
          <form onSubmit={handleCreate} className="rounded-2xl border border-teal-200 bg-teal-50/40 p-4 space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <input
                type="text"
                required
                value={form.front}
                onChange={(e) => setForm((f) => ({ ...f, front: e.target.value }))}
                placeholder="ពាក្យ/សំណួរ (មុខ Card)..."
                className="sm:col-span-2 px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
              />
              <select
                value={form.category}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs font-bold"
              >
                {CATEGORIES.filter((c) => c !== 'ALL').map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <textarea
              rows={2}
              required
              value={form.backKm}
              onChange={(e) => setForm((f) => ({ ...f, backKm: e.target.value }))}
              placeholder="ចម្លើយពន្យល់ជាភាសាខ្មែរ (ខ្នង Card)..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white text-xs"
            />
            <input
              type="text"
              value={form.codeExample}
              onChange={(e) => setForm((f) => ({ ...f, codeExample: e.target.value }))}
              placeholder="Code ឧទាហរណ៍ខ្លី (Optional)..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white font-mono-code text-xs"
            />
            <div className="flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setShowAdd(false)}
                className="px-3 py-1.5 rounded-xl border border-slate-200 bg-white text-xs font-bold cursor-pointer"
              >
                បិទ
              </button>
              <button type="submit" className="px-4 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-extrabold cursor-pointer">
                រក្សាទុក Card
              </button>
            </div>
          </form>
        )}
      </div>

      {/* Active Flashcard */}
      {!activeCard ? (
        <div className="rounded-3xl bg-white border border-emerald-200 p-8 text-center space-y-3 shadow-xs">
          <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
          <h3 className="text-lg font-extrabold text-slate-900">អស្ចារ្យ! អ្នកបានរំលឹក Cards ថ្ងៃនេះអស់ហើយ!</h3>
          <p className="text-xs text-slate-500">អ្នកអាចបិទ "Due Today" ដើម្បីមើល Cards ទាំងអស់ឡើងវិញបាន។</p>
          <button
            onClick={() => setOnlyDue(false)}
            className="px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold cursor-pointer"
          >
            មើល Cards ទាំង {allCards.length}
          </button>
        </div>
      ) : (
        <div className="max-w-2xl mx-auto space-y-4">
          <div
            onClick={() => setFlipped((f) => !f)}
            className="rounded-3xl bg-white border-2 border-slate-200 hover:border-teal-400 transition p-6 sm:p-8 min-h-[260px] flex flex-col justify-between shadow-sm cursor-pointer"
          >
            <div className="flex items-center justify-between text-xs">
              <span className="font-extrabold px-2.5 py-0.5 rounded-full bg-teal-100 text-teal-800">
                {activeCard.category}
              </span>
              <span className="font-mono-num font-bold text-slate-400">
                {safeIdx + 1} / {visibleCards.length}
              </span>
            </div>

            {!flipped ? (
              <div className="text-center py-6 space-y-2">
                <div className="text-xl sm:text-2xl font-extrabold text-slate-900">{activeCard.front}</div>
                <div className="text-xs font-semibold text-slate-500">{activeCard.frontSub}</div>
              </div>
            ) : (
              <div className="py-4 space-y-3">
                <div className="text-xs font-extrabold text-teal-700 inline-flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> ចម្លើយពន្យល់៖
                </div>
                <p className="text-sm sm:text-base text-slate-800 leading-relaxed font-medium">
                  {activeCard.backKm}
                </p>
                {activeCard.codeExample && (
                  <pre className="rounded-2xl bg-slate-900 text-emerald-300 p-3 text-xs font-mono-code overflow-x-auto">
                    {activeCard.codeExample}
                  </pre>
                )}
              </div>
            )}

            <div className="text-center text-[11px] font-bold text-slate-400 inline-flex items-center justify-center gap-1.5">
              <RotateCw className="w-3.5 h-3.5" /> ចុចលើ Card ដើម្បីត្រឡប់មើល{flipped ? 'សំណួរ' : 'ចម្លើយ'}
            </div>
          </div>

          {flipped && (
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'again', label: 'ម្ដងទៀត', sub: 'ថ្ងៃនេះ', cls: 'bg-rose-50 border-rose-200 text-rose-800 hover:bg-rose-100' },
                { id: 'hard', label: 'ពិបាក', sub: '១ ថ្ងៃ', cls: 'bg-amber-50 border-amber-200 text-amber-800 hover:bg-amber-100' },
                { id: 'good', label: 'ល្អ', sub: '២–៣ ថ្ងៃ', cls: 'bg-emerald-50 border-emerald-200 text-emerald-800 hover:bg-emerald-100' },
                { id: 'easy', label: 'ងាយស្រួល', sub: '៤+ ថ្ងៃ', cls: 'bg-sky-50 border-sky-200 text-sky-800 hover:bg-sky-100' }
              ].map((btn) => (
                <button
                  key={btn.id}
                  onClick={() => handleRate(btn.id)}
                  className={`rounded-2xl border py-2.5 px-2 text-center transition cursor-pointer ${btn.cls}`}
                >
                  <div className="text-xs font-extrabold">{btn.label}</div>
                  <div className="text-[10px] opacity-80">{btn.sub}</div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
