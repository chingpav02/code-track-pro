import React from 'react';
import { ArrowRight, ArrowDown, ShieldCheck, Layers, Database, GitBranch, Bug, Search } from 'lucide-react';

function DiagramCard({ title, subtitle, children }) {
  return (
    <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50/60 via-white to-emerald-50/60 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-extrabold text-teal-800 uppercase tracking-wider">
          🗺️ រូបភាពបង្ហាញគំនិត (Visual Diagram) — {title}
        </span>
        {subtitle && <span className="text-[11px] font-semibold text-slate-500">{subtitle}</span>}
      </div>
      {children}
    </div>
  );
}

export default function ConceptDiagram({ type }) {
  switch (type) {
    case 'stack-heap':
      return (
        <DiagramCard title="Stack vs Heap Memory" subtitle="មូលហេតុដែលកែ Object មួយ ប៉ះមួយទៀត">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
              <div className="font-extrabold text-slate-800">1. STACK (ផ្ទុកលេខ &amp; អាសយដ្ឋាន)</div>
              <div className="rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 font-mono-code">
                price = <strong>25</strong> (ដាច់ដោយឡែក)
              </div>
              <div className="rounded-lg bg-indigo-50 border border-indigo-200 px-2.5 py-1.5 font-mono-code">
                cartA → <strong>#H101</strong>
              </div>
              <div className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1.5 font-mono-code">
                cartB → <strong>#H101</strong> (ចង្អុលកន្លែងដដែល!)
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-3 space-y-2">
              <div className="font-extrabold text-slate-800">2. HEAP (ផ្ទះផ្ទុក Object ពិត)</div>
              <div className="rounded-lg bg-rose-50 border border-rose-300 p-3 font-mono-code text-rose-900">
                <div className="font-extrabold">#H101 (ផ្ទះតែមួយ)</div>
                <div>{'{ total: 999 }'}</div>
                <div className="text-[11px] font-sans mt-1 text-rose-700">
                  ទាំង cartA និង cartB មើលឃើញ 999 ដូចគ្នា!
                </div>
              </div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'guard-clause':
      return (
        <DiagramCard title="Guard Clauses vs Pyramid if/else" subtitle="ឆែកករណីខុសមុន ឱ្យកូដរាបស្មើ">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 text-xs">
            <div className="flex-1 rounded-xl bg-rose-50 border border-rose-200 p-3 text-center">
              <div className="font-extrabold text-rose-800">Guard 1: !user?</div>
              <div className="text-rose-700 mt-0.5">ចេញភ្លាម (return)</div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 self-center rotate-90 sm:rotate-0 shrink-0" />
            <div className="flex-1 rounded-xl bg-amber-50 border border-amber-200 p-3 text-center">
              <div className="font-extrabold text-amber-800">Guard 2: total ≤ 0?</div>
              <div className="text-amber-700 mt-0.5">ចេញភ្លាម (return)</div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 self-center rotate-90 sm:rotate-0 shrink-0" />
            <div className="flex-1 rounded-xl bg-emerald-50 border border-emerald-300 p-3 text-center">
              <div className="font-extrabold text-emerald-800">✅ Happy Path</div>
              <div className="text-emerald-700 mt-0.5">គណនា &amp; ជោគជ័យ!</div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'array-pipeline':
      return (
        <DiagramCard title="ខ្សែចង្វាក់ Array Pipeline" subtitle="មិនកែ Array ដើម (Immutable)">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 text-xs">
            <div className="flex-1 rounded-xl bg-white border border-slate-200 p-2.5 text-center font-mono-code">
              <div className="font-bold text-slate-500 text-[10px]">INPUT</div>
              [Order1✅, Order2❌]
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 self-center rotate-90 sm:rotate-0 shrink-0" />
            <div className="flex-1 rounded-xl bg-sky-50 border border-sky-200 p-2.5 text-center">
              <div className="font-extrabold text-sky-800">.filter()</div>
              <div className="text-sky-700">រើសយកតែ ✅</div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 self-center rotate-90 sm:rotate-0 shrink-0" />
            <div className="flex-1 rounded-xl bg-indigo-50 border border-indigo-200 p-2.5 text-center">
              <div className="font-extrabold text-indigo-800">.map()</div>
              <div className="text-indigo-700">បំប្លែងទម្រង់ស្អាត</div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 self-center rotate-90 sm:rotate-0 shrink-0" />
            <div className="flex-1 rounded-xl bg-emerald-50 border border-emerald-300 p-2.5 text-center">
              <div className="font-extrabold text-emerald-800">.reduce()</div>
              <div className="text-emerald-700">បូកសរុបជាលទ្ធផល ១</div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'pure-function':
      return (
        <DiagramCard title="Pure Function (ងាយ Test ១០០%)" subtitle="គ្មានការលួចកែ Variable ខាងក្រៅ">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs">
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-2.5 font-mono-code font-bold">
              Input: (100, 0.1)
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-emerald-600 text-white px-4 py-2.5 font-extrabold text-center">
              calculateTax()
              <div className="text-[10px] font-normal text-emerald-100">No Global Side Effects</div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2.5 font-mono-code font-extrabold text-emerald-900">
              Output: 10 (ដដែលគ្រប់ពេល!)
            </div>
          </div>
        </DiagramCard>
      );

    case 'class-object':
      return (
        <DiagramCard title="Class (ពុម្ព) → Objects (វត្ថុពិត)" subtitle="ប្រើ new ដើម្បីបង្កើត Object ច្រើន">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs items-center">
            <div className="rounded-xl bg-slate-900 text-white p-3 font-mono-code">
              <div className="text-emerald-300 font-extrabold">class Product</div>
              <div className="text-slate-300 mt-1">• id, name, price</div>
              <div className="text-slate-300">• discountedPrice()</div>
            </div>
            <div className="text-center font-bold text-emerald-700 flex flex-col items-center">
              <span>new Product(...)</span>
              <ArrowRight className="w-5 h-5 rotate-90 sm:rotate-0 mt-1" />
            </div>
            <div className="space-y-2">
              <div className="rounded-xl bg-white border border-emerald-200 p-2 font-mono-code">
                p1: {'{ name: "Mouse", price: 15 }'}
              </div>
              <div className="rounded-xl bg-white border border-indigo-200 p-2 font-mono-code">
                p2: {'{ name: "Laptop", price: 800 }'}
              </div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'encapsulation':
      return (
        <DiagramCard title="Encapsulation (ប្រអប់ការពារ ATM)" subtitle="ហាមកែ #balance ផ្ទាល់">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs">
            <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-rose-800 font-bold text-center">
              ❌ acc.#balance = -500
              <div className="text-[11px] font-normal">ត្រូវបានបិទខ្ទប់!</div>
            </div>
            <div className="rounded-2xl border-2 border-emerald-500 bg-white p-3.5 text-center space-y-1">
              <div className="inline-flex items-center gap-1 font-extrabold text-emerald-800">
                <ShieldCheck className="w-4 h-4" /> BankAccount
              </div>
              <div className="text-[11px] font-mono-code bg-slate-100 rounded px-2 py-1">
                #balance = 100 (Private)
              </div>
              <div className="text-[11px] text-emerald-700 font-bold">
                ✅ deposit(amt) / withdraw(amt) ឆែក amt &gt; 0 មុន!
              </div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'inheritance-vs-comp':
      return (
        <DiagramCard title="Inheritance (IS-A) vs Composition (HAS-A)" subtitle="ច្បាប់មាសស្ថាបត្យកម្មក្រុមហ៊ុន">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white border border-emerald-200 p-3 space-y-1.5">
              <div className="font-extrabold text-emerald-800">✅ Inheritance (IS-A / extends)</div>
              <div className="font-mono-code bg-emerald-50 rounded p-2">
                BaseUser (id, email)
                <br />↳ AdminUser extends BaseUser
              </div>
              <div className="text-slate-600">ប្រើពេល Child ពិតជាប្រភេទនៃ Parent (Admin គឺជា User)។</div>
            </div>
            <div className="rounded-xl bg-white border border-indigo-200 p-3 space-y-1.5">
              <div className="font-extrabold text-indigo-800">✅ Composition (HAS-A / Inject)</div>
              <div className="font-mono-code bg-indigo-50 rounded p-2">
                OrderService
                <br />↳ ប្រើ emailSender.send()
              </div>
              <div className="text-slate-600">Order មិនមែនជា EmailSender ទេ — គ្រាន់តែបញ្ជូនចូលប្រើ!</div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'abstraction':
      return (
        <DiagramCard title="Abstraction: Repository Pattern" subtitle="ប្ដូរ Database ឬ Test ដោយមិនប៉ះ Service">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs">
            <div className="rounded-xl bg-slate-900 text-white px-3.5 py-2.5 font-bold text-center">
              UserService
              <div className="text-[10px] text-slate-400">Business Logic</div>
            </div>
            <ArrowRight className="w-4 h-4 text-teal-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-teal-600 text-white px-3.5 py-2.5 font-extrabold text-center">
              «interface» UserRepository
              <div className="text-[10px] text-teal-100">findById(id)</div>
            </div>
            <ArrowRight className="w-4 h-4 text-teal-600 rotate-90 sm:rotate-0" />
            <div className="space-y-1.5">
              <div className="rounded-lg bg-white border border-slate-200 px-3 py-1 font-bold text-slate-800">
                🐬 MySqlUserRepo (Production)
              </div>
              <div className="rounded-lg bg-emerald-50 border border-emerald-300 px-3 py-1 font-bold text-emerald-800">
                🧪 InMemoryUserRepo (Fast Test)
              </div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'polymorphism':
      return (
        <DiagramCard title="Polymorphism: One Call, Many Forms" subtitle="លុប if/else វែងៗពេលបន្ថែមធនាគារថ្មី">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 text-xs">
            <div className="rounded-xl bg-slate-900 text-emerald-300 px-4 py-3 font-mono-code font-extrabold text-center">
              gateway.pay(100)
              <div className="text-[10px] text-slate-400 font-sans mt-0.5">ហៅតែ ១ បន្ទាត់ដូចគ្នា!</div>
            </div>
            <ArrowRight className="w-5 h-5 text-emerald-600 rotate-90 sm:rotate-0" />
            <div className="grid grid-cols-3 gap-2">
              <div className="rounded-xl bg-sky-50 border border-sky-200 p-2 text-center">
                <div className="font-extrabold text-sky-900">AbaPay</div>
                <div className="text-[11px] text-sky-700">Fee: $0</div>
              </div>
              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-2 text-center">
                <div className="font-extrabold text-emerald-900">WingPay</div>
                <div className="text-[11px] text-emerald-700">Fee: 1%</div>
              </div>
              <div className="rounded-xl bg-indigo-50 border border-indigo-200 p-2 text-center">
                <div className="font-extrabold text-indigo-900">CardPay</div>
                <div className="text-[11px] text-indigo-700">Fee: 2.5%</div>
              </div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'bigo-ladder':
      return (
        <DiagramCard title="ជណ្ដើរល្បឿន Big-O" subtitle="n = 10,000 ធាតុ">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-2.5">
              <div className="font-extrabold text-emerald-800">O(1)</div>
              <div className="font-mono-num text-[11px]">1 step</div>
              <div className="text-[10px] text-emerald-700 mt-0.5">HashMap</div>
            </div>
            <div className="rounded-xl bg-teal-50 border border-teal-200 p-2.5">
              <div className="font-extrabold text-teal-800">O(log n)</div>
              <div className="font-mono-num text-[11px]">~14 steps</div>
              <div className="text-[10px] text-teal-700 mt-0.5">Binary Search</div>
            </div>
            <div className="rounded-xl bg-amber-50 border border-amber-200 p-2.5">
              <div className="font-extrabold text-amber-800">O(n)</div>
              <div className="font-mono-num text-[11px]">10,000 steps</div>
              <div className="text-[10px] text-amber-700 mt-0.5">1 Loop</div>
            </div>
            <div className="rounded-xl bg-rose-50 border border-rose-300 p-2.5">
              <div className="font-extrabold text-rose-800">O(n²)</div>
              <div className="font-mono-num text-[11px]">100,000,000!</div>
              <div className="text-[10px] text-rose-700 mt-0.5">គាំង Server!</div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'hashmap-flow':
      return (
        <DiagramCard title="របៀប HashMap រកទិន្នន័យក្នុង O(1)" subtitle="មិនបាច់ដើររកពីដើមដល់ចប់">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs">
            <div className="rounded-xl bg-white border border-slate-200 px-3 py-2 font-mono-code font-bold">
              Key: "user_42"
            </div>
            <ArrowRight className="w-4 h-4 text-indigo-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-indigo-600 text-white px-3 py-2 font-bold">
              Hash Function → Bucket #2
            </div>
            <ArrowRight className="w-4 h-4 text-indigo-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-3 py-2 font-bold text-emerald-900">
              ទាញបានភ្លាម ១ ជំហាន!
            </div>
          </div>
        </DiagramCard>
      );

    case 'stack-vs-queue':
      return (
        <DiagramCard title="ប្រៀបធៀប Stack (LIFO) vs Queue (FIFO)" subtitle="ទិសដៅចូល និងចេញ">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white border border-indigo-200 p-3 space-y-1.5">
              <div className="font-extrabold text-indigo-800">📚 Stack (LIFO — ចូលក្រោយ ចេញមុន)</div>
              <div className="font-mono-code bg-indigo-50 rounded p-2">push(A) → push(B) → pop() = <strong>B</strong></div>
              <div className="text-slate-600">ប្រើក្នុង៖ Ctrl+Z Undo, Call Stack, វង់ក្រចក</div>
            </div>
            <div className="rounded-xl bg-white border border-amber-200 p-3 space-y-1.5">
              <div className="font-extrabold text-amber-800">🚶‍♂️ Queue (FIFO — ចូលមុន ចេញមុន)</div>
              <div className="font-mono-code bg-amber-50 rounded p-2">add(A) → add(B) → poll() = <strong>A</strong></div>
              <div className="text-slate-600">ប្រើក្នុង៖ Order Queue, Email Background Jobs</div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'linkedlist-tree':
      return (
        <DiagramCard title="Linked List & Binary Search Tree" subtitle="រចនាសម្ព័ន្ធ Nodes និង Database Index">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white border border-slate-200 p-3">
              <div className="font-extrabold text-slate-800 mb-1.5">Linked List (ព្រួញតភ្ជាប់)</div>
              <div className="flex items-center gap-1.5 font-mono-code">
                <span className="px-2 py-1 rounded bg-emerald-100 font-bold">1</span>
                <span>→</span>
                <span className="px-2 py-1 rounded bg-emerald-100 font-bold">2</span>
                <span>→</span>
                <span className="px-2 py-1 rounded bg-emerald-100 font-bold">3</span>
                <span>→ null</span>
              </div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-3">
              <div className="font-extrabold text-slate-800 mb-1.5">BST / DB Index (តូចឆ្វេង • ធំស្ដាំ)</div>
              <div className="font-mono-code text-center">
                <span className="px-2 py-0.5 rounded bg-indigo-100 font-bold">Root: 20</span>
                <div className="text-slate-400">↙ &nbsp;&nbsp;&nbsp;&nbsp; ↘</div>
                <span className="px-2 py-0.5 rounded bg-slate-100 mr-4">10 (&lt;20)</span>
                <span className="px-2 py-0.5 rounded bg-slate-100">35 (&gt;20)</span>
              </div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'binary-search-cut':
      return (
        <DiagramCard title="Binary Search: កាត់ពាក់កណ្ដាលរាល់ជំហាន" subtitle="Array ត្រូវតែ Sorted ជាមុន">
          <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
            <span className="px-3 py-1.5 rounded-xl bg-white border border-slate-200 font-mono-code">
              [2, 5, 8, <strong className="text-amber-600">12(MID)</strong>, 16, 23, 38]
            </span>
            <ArrowRight className="w-4 h-4 text-indigo-600" />
            <span className="px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-900 font-bold">
              រក 23 &gt; 12 → បោះចោលឆ្វេងទាំងអស់!
            </span>
          </div>
        </DiagramCard>
      );

    case 'http-api-flow':
      return (
        <DiagramCard title="លំហូរ Request ↔ Response រវាង Frontend & Backend" subtitle="HTTP + JSON + Status Code">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs">
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-3 py-2 text-center">
              <div className="font-extrabold text-sky-900">Frontend (React/Vue)</div>
              <div className="font-mono-code text-[11px]">POST /api/orders + JWT</div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-slate-900 text-white px-3 py-2 text-center">
              <div className="font-extrabold text-emerald-300">Backend API + DB</div>
              <div className="text-[11px] text-slate-300">Validate → Save → Return</div>
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-3 py-2 text-center">
              <div className="font-extrabold text-emerald-900">201 Created / 401 / 404</div>
              <div className="font-mono-code text-[11px]">{'{ id: 42 }'}</div>
            </div>
          </div>
        </DiagramCard>
      );

    case 'sql-joins':
      return (
        <DiagramCard title="INNER JOIN vs LEFT JOIN" subtitle="ទាញទិន្នន័យភ្ជាប់ ២ តារាង">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl bg-white border border-sky-200 p-3">
              <div className="font-extrabold text-sky-900 inline-flex items-center gap-1">
                <Database className="w-3.5 h-3.5" /> INNER JOIN
              </div>
              <p className="text-slate-700 mt-1">យកតែ User ដែលមាន Order យ៉ាងតិច ១ (អ្នកមិនធ្លាប់ទិញ ត្រូវដកចេញ)។</p>
            </div>
            <div className="rounded-xl bg-white border border-emerald-200 p-3">
              <div className="font-extrabold text-emerald-900 inline-flex items-center gap-1">
                <Database className="w-3.5 h-3.5" /> LEFT JOIN
              </div>
              <p className="text-slate-700 mt-1">យក User ទាំងអស់ ទោះមិនទាន់ធ្លាប់ទិញសោះ (Order = NULL / 0)។</p>
            </div>
          </div>
        </DiagramCard>
      );

    case 'git-branch-flow':
      return (
        <DiagramCard title="Git Branch & Pull Request Flow" subtitle="ហាមសរសេរផ្ទាល់លើ main">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs">
            <div className="rounded-xl bg-slate-900 text-white px-3 py-2 font-mono-code font-bold">main (Production)</div>
            <ArrowRight className="w-4 h-4 text-emerald-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-3 py-2 font-mono-code font-bold text-emerald-900">
              <GitBranch className="w-3.5 h-3.5 inline mr-1" />
              feat/search
            </div>
            <ArrowRight className="w-4 h-4 text-emerald-600 rotate-90 sm:rotate-0" />
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-3 py-2 font-bold text-indigo-900">
              npm test → Pull Request → Merge ✅
            </div>
          </div>
        </DiagramCard>
      );

    case 'debug-loop':
    default:
      return (
        <DiagramCard title="ជំហាន Debug ៤ ដំណាក់កាល" subtitle="កុំបិទភ្នែកទាយកែ">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-center">
            {[
              ['1. Reproduce', 'ធ្វើឱ្យ Error ចេញម្ដងទៀត'],
              ['2. Locate', 'អាន Stack Trace រក File & Line'],
              ['3. Inspect', 'មើល Network Tab / Log តម្លៃពិត'],
              ['4. Fix & Test', 'កែរួចផ្ទៀងផ្ទាត់ឡើងវិញ']
            ].map((s, idx) => (
              <div key={s[0]} className="rounded-xl bg-white border border-slate-200 p-2.5">
                <div className="font-extrabold text-rose-700 inline-flex items-center gap-1">
                  <Bug className="w-3.5 h-3.5" /> {s[0]}
                </div>
                <div className="text-[11px] text-slate-600 mt-0.5">{s[1]}</div>
              </div>
            ))}
          </div>
        </DiagramCard>
      );
  }
}
