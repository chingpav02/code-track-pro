import React, { useState, useRef } from 'react';
import {
  Printer,
  Settings,
  Download,
  Upload,
  RotateCcw,
  CheckCircle2
} from 'lucide-react';
import { createInitialState } from '../data/defaultData';
import { CODE_SYMBOLS } from '../data/symbolsData';
import { SYNTAX_BRIDGE_TOPICS } from '../data/jsStudioData';
import { VUE_REACT_SYMBOL_MAP } from '../data/frontendBridgeData';

const SHEETS = [
  { id: 'oop', label: '1. OOP 4 Pillars & SOLID' },
  { id: 'dsa', label: '2. Big-O & DSA Matrix' },
  { id: 'git', label: '3. Git Daily Workflow' },
  { id: 'sql', label: '4. SQL Joins & HTTP Codes' },
  { id: 'bugs', label: '5. My Bug Journal' },
  { id: 'symbols', label: '6. សញ្ញាកូដសំខាន់ៗ (..., `, $, =>)' },
  { id: 'jsbridge', label: '7. ប្រៀបធៀប JS ↔ Java ↔ C# ↔ Python' },
  { id: 'frontend', label: '8. JS+HTML ↔ Vue 3 ↔ React' }
];

export default function PrintDocsView({
  state,
  onUpdateProfile,
  onImportState,
  onResetAll
}) {
  const [tab, setTab] = useState('print'); // 'print' | 'settings'
  const [sheetId, setSheetId] = useState('oop');
  const [inkSaver, setInkSaver] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');
  const [profileForm, setProfileForm] = useState({
    name: state.profile?.name || 'Developer',
    targetRole: state.profile?.targetRole || 'Full Stack Junior Developer',
    dailyTargetMinutes: state.profile?.dailyTargetMinutes || 45
  });
  const fileRef = useRef(null);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    onUpdateProfile({
      name: profileForm.name.trim() || 'Developer',
      targetRole: profileForm.targetRole.trim() || 'Full Stack Junior Developer',
      dailyTargetMinutes: Math.max(15, Number(profileForm.dailyTargetMinutes) || 45)
    });
    setSavedNotice('បានរក្សាទុកការកំណត់រួចរាល់!');
    setTimeout(() => setSavedNotice(''), 2500);
  };

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `codetrack-pro-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (parsed && parsed.profile) {
          onImportState(parsed);
          setSavedNotice('បានស្ដារទិន្នន័យ Backup ជោគជ័យ!');
          setTimeout(() => setSavedNotice(''), 3000);
        }
      } catch {
        setSavedNotice('File JSON មិនត្រឹមត្រូវទេ!');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-4">
      {/* Top Switcher (hidden on print) */}
      <div className="no-print rounded-3xl bg-white border border-slate-200/90 p-3 shadow-xs flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTab('print')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer ${
              tab === 'print' ? 'bg-emerald-600 text-white' : 'bg-slate-50 text-slate-700'
            }`}
          >
            <Printer className="w-4 h-4" /> ឯកសារ Print A4 Cheat Sheets
          </button>
          <button
            onClick={() => setTab('settings')}
            className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-extrabold inline-flex items-center gap-2 cursor-pointer ${
              tab === 'settings' ? 'bg-slate-900 text-white' : 'bg-slate-50 text-slate-700'
            }`}
          >
            <Settings className="w-4 h-4" /> ការកំណត់ &amp; Backup
          </button>
        </div>

        {tab === 'print' && (
          <div className="flex items-center gap-2">
            <label className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 cursor-pointer px-2">
              <input
                type="checkbox"
                checked={inkSaver}
                onChange={(e) => setInkSaver(e.target.checked)}
                className="accent-emerald-600"
              />
              Ink-Saver (ស-ខ្មៅ)
            </label>
            <button
              onClick={() => window.print()}
              className="px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-extrabold hover:bg-slate-800 inline-flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-4 h-4" /> Print A4 / Save PDF
            </button>
          </div>
        )}
      </div>

      {/* PRINT TAB */}
      {tab === 'print' && (
        <div className="space-y-4">
          <div className="no-print flex items-center gap-2 overflow-x-auto no-scrollbar">
            {SHEETS.map((s) => (
              <button
                key={s.id}
                onClick={() => setSheetId(s.id)}
                className={`shrink-0 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                  sheetId === s.id
                    ? 'bg-emerald-600 text-white border-emerald-600'
                    : 'bg-white text-slate-700 border-slate-200'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div
            className={`print-sheet-wrapper rounded-3xl bg-white border border-slate-200 p-6 sm:p-8 shadow-xs space-y-5 ${
              inkSaver ? 'ink-saver' : ''
            }`}
          >
            <div className="flex items-center justify-between border-b-2 border-slate-800 pb-3">
              <div>
                <h2 className="text-lg font-extrabold text-slate-900">
                  CodeTrack Pro — A4 Reference Sheet ({SHEETS.find((s) => s.id === sheetId)?.label})
                </h2>
                <p className="text-xs text-slate-600">
                  {state.profile?.name} • {state.profile?.targetRole}
                </p>
              </div>
              <span className="text-xs font-mono-num font-bold text-slate-500">localhost:5176</span>
            </div>

            {sheetId === 'oop' && (
              <div className="space-y-4 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    {
                      title: '1. Encapsulation (ការពារ State)',
                      desc: 'លាក់ field ដោយ private / #field ហើយផ្ដល់តែ Method ដែលមាន Validation (ដូច BankAccount.withdraw)។',
                      code: 'private double balance;\npublic void deposit(double a) { if(a>0) balance += a; }'
                    },
                    {
                      title: '2. Inheritance (extends / super)',
                      desc: 'ស្នងលក្ខណៈរួមពី Parent Class (IS-A) ដូច BaseEntity(id, createdAt)។ ប្រើ Composition សម្រាប់ HAS-A។',
                      code: 'class Admin extends BaseUser { super(id, email); }'
                    },
                    {
                      title: '3. Abstraction (Interface vs Abstract)',
                      desc: 'បង្ហាញតែ Contract លាក់ភាពស្មុគស្មាញខាងក្នុង (Repository Pattern ជួយងាយ Mock Test)។',
                      code: 'interface UserRepo { Optional<User> findById(Long id); }'
                    },
                    {
                      title: '4. Polymorphism (Dynamic Dispatch)',
                      desc: 'ហៅ Method ឈ្មោះដូចគ្នា (pay/send) តែ Object នីមួយៗដំណើរការខុសគ្នា លុប if/else វែងៗ។',
                      code: 'PaymentMethod p = new AbaPay(); p.pay(50);'
                    }
                  ].map((item) => (
                    <div key={item.title} className="print-avoid-break rounded-xl border border-slate-300 p-3 space-y-1.5">
                      <div className="font-extrabold text-sm text-slate-900">{item.title}</div>
                      <p className="text-slate-700 leading-relaxed">{item.desc}</p>
                      <pre className="bg-slate-100 rounded-lg p-2 font-mono-code text-[11px] overflow-x-auto">{item.code}</pre>
                    </div>
                  ))}
                </div>
                <div className="print-avoid-break rounded-xl border border-slate-300 p-3">
                  <div className="font-extrabold text-sm mb-1">SOLID Principles (សង្ខេបសម្រាប់ក្រុមហ៊ុន)</div>
                  <ul className="space-y-1 text-slate-700">
                    <li><strong>S — Single Responsibility:</strong> ១ Class = ១ តួនាទី (Validator, Service, Repository ដាច់គ្នា)។</li>
                    <li><strong>O — Open/Closed:</strong> បន្ថែម PaymentMethod ថ្មីបានដោយមិនកែ CheckoutService ចាស់។</li>
                    <li><strong>L — Liskov Substitution:</strong> Subclass ត្រូវជំនួស Parent Class បានដោយមិនខូច Logic។</li>
                    <li><strong>I — Interface Segregation:</strong> បំបែក Interface ធំៗទៅជា Interface តូចៗច្បាស់លាស់។</li>
                    <li><strong>D — Dependency Inversion:</strong> ពឹងលើ Interface/Abstraction មិនពឹងលើ Concrete DB/Class ផ្ទាល់។</li>
                  </ul>
                </div>
              </div>
            )}

            {sheetId === 'dsa' && (
              <div className="space-y-4 text-xs">
                <table className="w-full border-collapse border border-slate-300">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-300 p-2 text-left">Structure / Algo</th>
                      <th className="border border-slate-300 p-2 text-left">Time Avg</th>
                      <th className="border border-slate-300 p-2 text-left">កន្លែងប្រើពិត &amp; Interview</th>
                    </tr>
                  </thead>
                  <tbody>
                    {[
                      ['Array Access', 'O(1)', 'ទាញតាម index, Iteration'],
                      ['HashMap / HashSet', 'O(1)', 'Cache, Frequency count, Two Sum, Join in memory'],
                      ['Stack (LIFO)', 'O(1) push/pop', 'Undo/Redo, Call Stack, Valid Brackets'],
                      ['Queue (FIFO)', 'O(1) enq/deq', 'Order/Email Job Queue, BFS Tree/Graph'],
                      ['Binary Search', 'O(log n)', 'ស្វែងរកក្នុង Sorted Array, Git Bisect, DB B-Tree Index'],
                      ['Merge / Quick Sort', 'O(n log n)', 'JS .sort((a,b)=>a-b), Java Arrays.sort()'],
                      ['Nested Loop', 'O(n²)', '⚠️ ជៀសវាង! (.find() ក្នុង .map()) ពេល n > 5,000']
                    ].map((row) => (
                      <tr key={row[0]}>
                        <td className="border border-slate-300 p-2 font-bold">{row[0]}</td>
                        <td className="border border-slate-300 p-2 font-mono-code font-bold">{row[1]}</td>
                        <td className="border border-slate-300 p-2">{row[2]}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sheetId === 'git' && (
              <div className="space-y-3 text-xs">
                <div className="print-avoid-break rounded-xl border border-slate-300 p-3 space-y-1.5">
                  <div className="font-extrabold text-sm">ជំហាន Git ប្រចាំថ្ងៃនៅក្រុមហ៊ុន</div>
                  <pre className="bg-slate-100 rounded-lg p-2.5 font-mono-code">
{`1. git switch main && git pull origin main
2. git switch -c feat/my-ticket-name
3. # សរសេរកូដ + រត់ npm test / mvn test
4. git status && git diff
5. git add <files> && git commit -m "feat(scope): clear description"
6. git push -u origin feat/my-ticket-name -> Open Pull Request`}
                  </pre>
                </div>
                <div className="print-avoid-break rounded-xl border border-slate-300 p-3">
                  <div className="font-extrabold text-sm mb-1">Conventional Commit Types</div>
                  <p><code>feat:</code> មុខងារថ្មី | <code>fix:</code> កែ Bug | <code>refactor:</code> កែកូដស្អាត | <code>perf:</code> លឿនជាងមុន | <code>test:</code> បន្ថែម Test | <code>docs:</code> ឯកសារ</p>
                </div>
              </div>
            )}

            {sheetId === 'sql' && (
              <div className="space-y-3 text-xs">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="rounded-xl border border-slate-300 p-3 space-y-1">
                    <div className="font-extrabold text-sm">HTTP Status Codes ស្នូល</div>
                    <p><strong>200 OK</strong>: ជោគជ័យទូទៅ | <strong>201 Created</strong>: បង្កើតថ្មី (POST)</p>
                    <p><strong>400 Bad Request</strong>: Validation ខុស</p>
                    <p><strong>401 Unauthorized</strong>: មិនទាន់ Login / Token ខុស</p>
                    <p><strong>403 Forbidden</strong>: គ្មានសិទ្ធិ Role</p>
                    <p><strong>404 Not Found</strong>: រកមិនឃើញ | <strong>500</strong>: Server Crash</p>
                  </div>
                  <div className="rounded-xl border border-slate-300 p-3 space-y-1">
                    <div className="font-extrabold text-sm">SQL Safety &amp; Joins</div>
                    <p><strong>INNER JOIN</strong>: យកតែគូត្រូវគ្នាទាំង ២ តារាង</p>
                    <p><strong>LEFT JOIN</strong>: យកតារាងឆ្វេងទាំងអស់ (ស្ដាំគ្មាន = NULL)</p>
                    <p><strong>WHERE vs HAVING</strong>: WHERE មុន GROUP BY; HAVING ក្រោយ GROUP BY</p>
                    <p><strong>Security</strong>: ប្រើ Parameterized Query (?) ជានិច្ច!</p>
                  </div>
                </div>
              </div>
            )}

            {sheetId === 'bugs' && (
              <div className="space-y-2.5 text-xs">
                {(state.bugJournal || []).map((b, i) => (
                  <div key={b.id} className="print-avoid-break rounded-xl border border-slate-300 p-3 space-y-1">
                    <div className="font-extrabold">{i + 1}. [{b.category}] {b.title}</div>
                    <div><strong>Root Cause:</strong> {b.rootCauseKm}</div>
                    <div><strong>Solution:</strong> {b.solutionKm}</div>
                  </div>
                ))}
              </div>
            )}

            {sheetId === 'symbols' && (
              <div className="space-y-3 text-xs">
                <table className="w-full border-collapse border border-slate-300">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-300 p-2 text-left w-24">សញ្ញា</th>
                      <th className="border border-slate-300 p-2 text-left w-40">ឈ្មោះ &amp; ភាសា</th>
                      <th className="border border-slate-300 p-2 text-left">អត្ថន័យងាយយល់</th>
                      <th className="border border-slate-300 p-2 text-left">ប្រយ័ត្ន</th>
                    </tr>
                  </thead>
                  <tbody>
                    {CODE_SYMBOLS.map((sym) => (
                      <tr key={sym.id} className="print-avoid-break">
                        <td className="border border-slate-300 p-2 font-mono-code font-extrabold text-sm">
                          {sym.symbol}
                        </td>
                        <td className="border border-slate-300 p-2">
                          <div className="font-bold">{sym.nameEn}</div>
                          <div className="text-[10px] text-slate-500">{sym.lang}</div>
                        </td>
                        <td className="border border-slate-300 p-2">{sym.simpleMeaningKm}</td>
                        <td className="border border-slate-300 p-2">{sym.watchOutKm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sheetId === 'jsbridge' && (
              <div className="space-y-3 text-xs">
                <table className="w-full border-collapse border border-slate-300">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-300 p-2 text-left w-36">ប្រធានបទ</th>
                      <th className="border border-slate-300 p-2 text-left">JavaScript</th>
                      <th className="border border-slate-300 p-2 text-left">Java</th>
                      <th className="border border-slate-300 p-2 text-left">C# / Python</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SYNTAX_BRIDGE_TOPICS.map((tp) => (
                      <tr key={tp.id} className="print-avoid-break align-top">
                        <td className="border border-slate-300 p-2 font-bold">
                          {tp.topicKm}
                          <div className="text-[10px] font-normal text-slate-600 mt-1">{tp.diffNoteKm}</div>
                        </td>
                        <td className="border border-slate-300 p-2">
                          <pre className="font-mono-code text-[10px] whitespace-pre-wrap">{tp.snippets.js}</pre>
                        </td>
                        <td className="border border-slate-300 p-2">
                          <pre className="font-mono-code text-[10px] whitespace-pre-wrap">{tp.snippets.java}</pre>
                        </td>
                        <td className="border border-slate-300 p-2">
                          <pre className="font-mono-code text-[10px] whitespace-pre-wrap">{tp.snippets.csharp}</pre>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {sheetId === 'frontend' && (
              <div className="space-y-3 text-xs">
                <table className="w-full border-collapse border border-slate-300">
                  <thead>
                    <tr className="bg-slate-100">
                      <th className="border border-slate-300 p-2 text-left">មុខងារ</th>
                      <th className="border border-slate-300 p-2 text-left">JS + HTML</th>
                      <th className="border border-slate-300 p-2 text-left">Vue 3</th>
                      <th className="border border-slate-300 p-2 text-left">React</th>
                    </tr>
                  </thead>
                  <tbody>
                    {VUE_REACT_SYMBOL_MAP.map((row) => (
                      <tr key={row.concept} className="print-avoid-break">
                        <td className="border border-slate-300 p-2 font-bold">{row.concept}</td>
                        <td className="border border-slate-300 p-2 font-mono-code text-[10px]">{row.html}</td>
                        <td className="border border-slate-300 p-2 font-mono-code text-[10px] font-bold">{row.vue}</td>
                        <td className="border border-slate-300 p-2 font-mono-code text-[10px] font-bold">{row.react}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}

      {/* SETTINGS & BACKUP TAB */}
      {tab === 'settings' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <form
            onSubmit={handleSaveProfile}
            className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4"
          >
            <h3 className="text-base font-extrabold text-slate-900">ព័ត៌មានផ្ទាល់ខ្លួន &amp; គោលដៅ</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">ឈ្មោះអ្នកប្រើ</label>
                <input
                  type="text"
                  value={profileForm.name}
                  onChange={(e) => setProfileForm((f) => ({ ...f, name: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">គោលដៅការងារ (Target Role)</label>
                <input
                  type="text"
                  value={profileForm.targetRole}
                  onChange={(e) => setProfileForm((f) => ({ ...f, targetRole: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">គោលដៅរៀនប្រចាំថ្ងៃ (នាទី)</label>
                <input
                  type="number"
                  min={15}
                  max={300}
                  value={profileForm.dailyTargetMinutes}
                  onChange={(e) => setProfileForm((f) => ({ ...f, dailyTargetMinutes: e.target.value }))}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm font-mono-num"
                />
              </div>
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-xs font-extrabold hover:bg-emerald-700 cursor-pointer"
            >
              រក្សាទុក Profile
            </button>
            {savedNotice && (
              <div className="text-xs font-bold text-emerald-700 inline-flex items-center gap-1 ml-3">
                <CheckCircle2 className="w-4 h-4" /> {savedNotice}
              </div>
            )}
          </form>

          <div className="rounded-3xl bg-white border border-slate-200/90 p-5 shadow-xs space-y-4">
            <h3 className="text-base font-extrabold text-slate-900">Backup &amp; Restore JSON (ទិន្នន័យលើ localhost:5176)</h3>
            <p className="text-xs text-slate-600 leading-relaxed">
              ទិន្នន័យ CodeTrack Pro រក្សាទុកដាច់ដោយឡែកនៅក្នុង Browser localStorage នៃ Port 5176 (មិនប៉ះទង្គិចជាមួយ EnglishTrack on 5175)។
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                onClick={handleExportJson}
                className="px-4 py-2.5 rounded-xl bg-slate-900 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Export JSON Backup
              </button>
              <button
                onClick={() => fileRef.current?.click()}
                className="px-4 py-2.5 rounded-xl border border-slate-300 bg-white text-slate-800 text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Upload className="w-4 h-4" /> Import JSON Backup
              </button>
              <input ref={fileRef} type="file" accept="application/json" onChange={handleImportJson} className="hidden" />
            </div>

            <div className="pt-3 border-t border-slate-100">
              <button
                onClick={() => {
                  if (window.confirm('តើអ្នកពិតជាចង់ Reset ទិន្នន័យ CodeTrack Pro ទាំងអស់ឬ?')) {
                    onResetAll(createInitialState());
                  }
                }}
                className="px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold inline-flex items-center gap-1.5 hover:bg-rose-100 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reset ទិន្នន័យទាំងអស់
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
