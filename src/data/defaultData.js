export const LEVELS_META = [
  {
    id: 'L1',
    code: 'Level 1',
    titleKm: 'មូលដ្ឋានគ្រឹះ Logic & Memory',
    titleEn: 'Core Programming Logic',
    descKm: 'Variables, Stack vs Heap, Control Flow, Loops, Array Methods & Scope',
    color: 'emerald',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    accentGradient: 'from-emerald-500 to-teal-600'
  },
  {
    id: 'L2',
    code: 'Level 2',
    titleKm: 'OOP & ស្ថាបត្យកម្មកូដស្អាត',
    titleEn: 'OOP & Clean Architecture',
    descKm: 'Class/Object, Encapsulation, Inheritance, Abstraction, Polymorphism & SOLID',
    color: 'teal',
    badgeClass: 'bg-teal-100 text-teal-800 border-teal-200',
    accentGradient: 'from-teal-500 to-cyan-600'
  },
  {
    id: 'L3',
    code: 'Level 3',
    titleKm: 'រចនាសម្ព័ន្ធទិន្នន័យ & Algorithms',
    titleEn: 'Data Structures & Algorithms',
    descKm: 'Big-O, HashMap/Set, Stack/Queue, Linked List, Tree, Binary Search & Patterns',
    color: 'indigo',
    badgeClass: 'bg-indigo-100 text-indigo-800 border-indigo-200',
    accentGradient: 'from-indigo-500 to-blue-600'
  },
  {
    id: 'L4',
    code: 'Level 4',
    titleKm: 'លំហូរប្រព័ន្ធ Web, API & SQL',
    titleEn: 'Full-Stack System Flow',
    descKm: 'HTTP/REST, Status Codes, JSON, Async/Await, SQL CRUD, JOIN & Index',
    color: 'amber',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    accentGradient: 'from-amber-500 to-orange-600'
  },
  {
    id: 'L5',
    code: 'Level 5',
    titleKm: 'ជំនាញកន្លែងការងារ & Interview',
    titleEn: 'Workplace & Interview Ready',
    descKm: 'Git Flow, Merge Conflicts, Reading Stack Traces, Work-Tickets & Teamwork',
    color: 'rose',
    badgeClass: 'bg-rose-100 text-rose-800 border-rose-200',
    accentGradient: 'from-rose-500 to-pink-600'
  }
];

export const PILLARS_META = {
  logic: {
    key: 'logic',
    labelKm: 'Logic & កូដគ្រឹះ',
    labelEn: 'Core Logic',
    color: '#10B981'
  },
  oop: {
    key: 'oop',
    labelKm: 'OOP & ស្ថាបត្យកម្ម',
    labelEn: 'OOP Design',
    color: '#0D9488'
  },
  dsa: {
    key: 'dsa',
    labelKm: 'DSA & Big-O',
    labelEn: 'DSA & Complexity',
    color: '#6366F1'
  },
  webSql: {
    key: 'webSql',
    labelKm: 'API & SQL DB',
    labelEn: 'API & SQL',
    color: '#F59E0B'
  },
  debugging: {
    key: 'debugging',
    labelKm: 'រក Bug & Trace',
    labelEn: 'Debugging',
    color: '#EF4444'
  },
  gitWork: {
    key: 'gitWork',
    labelKm: 'Git & ការងារពិត',
    labelEn: 'Git & Workflow',
    color: '#0EA5E9'
  }
};

export const DAY_LABELS_KM = [
  { short: 'អា', full: 'អាទិត្យ' },
  { short: 'ច', full: 'ច័ន្ទ' },
  { short: 'អ', full: 'អង្គារ' },
  { short: 'ពុ', full: 'ពុធ' },
  { short: 'ព្រ', full: 'ព្រហស្បតិ៍' },
  { short: 'សុ', full: 'សុក្រ' },
  { short: 'ស', full: 'សៅរ៍' }
];

export function formatDateISO(date = new Date()) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getOffsetDateISO(daysOffset = 0, baseDate = new Date()) {
  const d = new Date(baseDate);
  d.setDate(d.getDate() + daysOffset);
  return formatDateISO(d);
}

export const STARTER_BUG_JOURNAL = [
  {
    id: 'bug-seed-1',
    title: 'TypeError: Cannot read properties of undefined (reading "name")',
    category: 'Logic & JS',
    errorMessage: 'Uncaught TypeError: Cannot read properties of undefined (reading "name") at UserCard.jsx:18',
    rootCauseKm: 'ទិន្នន័យ user ពី API មិនទាន់មកដល់ (undefined) ឬរកមិនឃើញ id នោះ តែកូដហៅ user.name ដោយផ្ទាល់។',
    solutionKm: 'ប្រើ Optional Chaining (user?.name ?? "Guest") និងដាក់ Guard Clause: if (!user) return null; មុនពេលអាន property។',
    mastered: false,
    createdAt: getOffsetDateISO(-3)
  },
  {
    id: 'bug-seed-2',
    title: 'NullPointerException / កែ Array ដើមដោយអចេតនា (Reference Mutation)',
    category: 'OOP & Memory',
    errorMessage: 'java.lang.NullPointerException: Cannot invoke "Account.getBalance()" because "acc" is null / Or cart items mutated unexpectedly',
    rootCauseKm: 'Object និង Array ផ្ទុក Reference (អាសយដ្ឋានក្នុង Heap)។ ការសរសេរ const copy = original មិនមែនជាការចម្លងថ្មីទេ គឺចង្អុលទៅកន្លែងតែមួយ។',
    solutionKm: 'ក្នុង JS ប្រើ [...arr] ឬ structuredClone(obj) មុនកែតម្លៃ។ ក្នុង Java ពិនិត្យ null ឬប្រើ Optional និង Copy constructor។',
    mastered: false,
    createdAt: getOffsetDateISO(-2)
  },
  {
    id: 'bug-seed-3',
    title: 'SQL UPDATE ភ្លេច WHERE ឬ JOIN ធ្វើឱ្យទិន្នន័យចេញស្ទួន',
    category: 'SQL & API',
    errorMessage: 'Updated 1,240 rows instead of 1 row! / Order total doubled after LEFT JOIN order_items',
    rootCauseKm: 'សរសេរ UPDATE users SET status="inactive" ភ្លេចដាក់ WHERE id = ? ឬ JOIN តារាង 1-to-Many ដោយមិន GROUP BY ឬ Aggregate មុន។',
    solutionKm: 'សាកល្បង SELECT * FROM ... WHERE ... មុនជានិច្ចមុនរត់ UPDATE/DELETE ហើយប្រើ Transaction ពេលកែទិន្នន័យសំខាន់។',
    mastered: false,
    createdAt: getOffsetDateISO(-1)
  },
  {
    id: 'bug-seed-4',
    title: 'Git Merge Conflict & HTTP 401 Unauthorized ពេលហៅ API',
    category: 'Git & Workplace',
    errorMessage: 'CONFLICT (content): Merge conflict in src/services/payment.js | Response 401 Unauthorized',
    rootCauseKm: '១) មិត្តរួមក្រុម និងអ្នកកែបន្ទាត់ដូចគ្នាលើ File តែមួយ។ ២) Frontend ភ្លេចផ្ញើ Header "Authorization: Bearer <token>" ឬ Token ផុតកំណត់។',
    solutionKm: '១) ទាញ git pull origin main បើកពិនិត្យ <<<< ==== >>>> រើសកូដត្រឹមត្រូវ រួច git add & commit។ ២) បើក DevTools -> Network -> Headers ឆែក Authorization token។',
    mastered: true,
    createdAt: getOffsetDateISO(-4)
  }
];

export function createInitialState() {
  return {
    profile: {
      name: 'Developer',
      targetRole: 'Full Stack Junior Developer',
      dailyTargetMinutes: 45
    },
    completedLessons: {},
    solvedPredict: {},
    solvedBugs: {},
    solvedPlayground: {},
    solvedBlocks: {},
    completedTickets: {},
    examHistory: [],
    bugJournal: STARTER_BUG_JOURNAL,
    srsProgress: {},
    customFlashcards: [],
    studyLogs: {},
    lastStudy: null
  };
}
