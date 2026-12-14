export const LESSON_EXTRAS = {
  'l1-variables-memory': {
    tldrKm: 'លេខ និងអក្សរខ្លីចម្លងតម្លៃដាច់ពីគ្នា — តែ Object/Array ចម្លងតែ "អាសយដ្ឋាន" ប៉ុណ្ណោះ បើកែមួយ ប៉ះមួយទៀត!',
    diagramType: 'stack-heap',
    glossary: [
      { term: 'Primitive', meaningKm: 'តម្លៃសាមញ្ញ (លេខ, boolean) ផ្ទុកផ្ទាល់ក្នុង Stack' },
      { term: 'Reference', meaningKm: 'អាសយដ្ឋានចង្អុលទៅ Object នៅក្នុង Heap' },
      { term: 'Mutation', meaningKm: 'ការកែប្រែទិន្នន័យដើមដោយផ្ទាល់ (ងាយបង្ក Bug)' }
    ],
    outputPreview: {
      js: 'cartA.total === 999  // ព្រោះ cartB ចង្អុលទៅ #H101 ដូចគ្នា\nsafeCart.total === 999 (ដាច់ដោយឡែក មិនប៉ះ cartA ពេលកែក្រោយ)',
      java: 'cartA.total == 999\na == b -> false (អាសយដ្ឋានខុសគ្នា)\na.equals(b) -> true (តម្លៃអក្សរដូចគ្នា!)'
    }
  },
  'l1-control-flow': {
    tldrKm: 'ពិនិត្យករណីខុស ឬទទេឱ្យចេញមុននៅខាងលើ (Guard Clause) ដើម្បីកុំឱ្យកូដ if/else ត្រួតគ្នារញ៉េរញ៉ៃ។',
    diagramType: 'guard-clause',
    glossary: [
      { term: 'Guard Clause', meaningKm: 'លក្ខខណ្ឌឆែក Error នៅដើម Function រួច return ចេញភ្លាម' },
      { term: '?? (Nullish)', meaningKm: 'យកតម្លៃ Default តែពេលជា null/undefined (រក្សា 0 បាន!)' },
      { term: 'Happy Path', meaningKm: 'លំហូរកូដពេលទិន្នន័យត្រឹមត្រូវទាំងអស់' }
    ],
    outputPreview: {
      js: 'checkout(null, 50) -> { ok: false, error: "Please login" }\ncheckout({ discount: 0 }, 50) -> { ok: true, finalTotal: 50 }',
      java: 'checkout(null, 50) -> Result.fail("Please login")\ncheckout(user, 50) -> Result.success(50.0)'
    }
  },
  'l1-loops-arrays': {
    tldrKm: 'ជំនួសឱ្យ Loop ស្មុគស្មាញ ប្រើ filter() រើស → map() បំប្លែង → reduce() បូកសរុប ដូចខ្សែចង្វាក់រោងចក្រ។',
    diagramType: 'array-pipeline',
    glossary: [
      { term: 'filter()', meaningKm: 'រើសយកតែធាតុត្រូវលក្ខខណ្ឌ' },
      { term: 'map()', meaningKm: 'បំប្លែងធាតុនីមួយៗទៅទម្រង់ថ្មី (ចំនួនដូចដើម)' },
      { term: 'Off-by-One', meaningKm: 'Bug ដើរ Loop លើស ១ ជុំ (i <= length ជំនួស i < length)' }
    ],
    outputPreview: {
      js: 'paidOrders: [{ id: 1, paid: true, total: 20 }]\nlabels: ["#1: $20"]\nrevenue: 20',
      java: 'paidOrders.size() == 1\nrevenue == 20.0'
    }
  },
  'l1-functions-scope': {
    tldrKm: 'Function ល្អត្រូវខ្លី ធ្វើការ ១ មុខច្បាស់ មិនលួចកែ Variable ខាងក្រៅ (Pure Function) ទើបងាយ Test។',
    diagramType: 'pure-function',
    glossary: [
      { term: 'Pure Function', meaningKm: 'Input ដូចគ្នា តែងឱ្យ Output ដូចគ្នា គ្មាន Side Effects' },
      { term: 'Scope', meaningKm: 'ដែនកំណត់ដែល Variable អាចមើលឃើញ និងប្រើបាន' },
      { term: 'Closure', meaningKm: 'Function ខាងក្នុងចងចាំ Variable របស់ Function មេ' }
    ],
    outputPreview: {
      js: 'calculateTax(100) -> 10\nconst next = createCounter(0);\nnext() -> 1, next() -> 2',
      java: 'calculateTax(100.0, 0.1) -> 10.0\ncalculateTax(-5.0, 0.1) -> IllegalArgumentException'
    }
  },
  'l2-oop-class-object': {
    tldrKm: 'Class គឺជា "ពុម្ព/ប្លង់មេ" ចំណែក Object គឺជា "វត្ថុពិត" ដែលបង្កើតចេញពីពុម្ពនោះដោយពាក្យ new។',
    diagramType: 'class-object',
    glossary: [
      { term: 'Class', meaningKm: 'ប្លង់មេកំណត់ Fields (ទិន្នន័យ) + Methods (សកម្មភាព)' },
      { term: 'Object / Instance', meaningKm: 'វត្ថុពិតក្នុង Memory បង្កើតដោយ new' },
      { term: 'Constructor', meaningKm: 'Function ពិសេសរត់ស្វ័យប្រវត្តិពេលបង្កើត Object' }
    ],
    outputPreview: {
      js: 'const p = new Product(1, "Laptop", 800);\np.discountedPrice(10) -> 720',
      java: 'Product p = new Product(1, "Laptop", 800.0);\np.discountedPrice(10) -> 720.0'
    }
  },
  'l2-oop-encapsulation': {
    tldrKm: 'លាក់ទិន្នន័យសំខាន់ (private / #) ក្នុងប្រអប់ការពារ — ចង់ដកឬដាក់លុយ ត្រូវឆ្លងកាត់ Method ពិនិត្យលក្ខខណ្ឌជាមុន។',
    diagramType: 'encapsulation',
    glossary: [
      { term: 'private / #', meaningKm: 'បិទមិនឱ្យកូដខាងក្រៅកែ Field ដោយផ្ទាល់' },
      { term: 'Validation', meaningKm: 'ការផ្ទៀងផ្ទាត់តម្លៃ (ឧ. amount > 0) មុនកែ State' },
      { term: 'Data Integrity', meaningKm: 'ធានាថាទិន្នន័យខាងក្នុងមិនអាចខូចច្បាប់ធនាគារ' }
    ],
    outputPreview: {
      js: 'const acc = new BankAccount(100);\nacc.withdraw(500) -> false (ទប់ស្កាត់បាន!)\nacc.withdraw(40)  -> true (សល់ 60)',
      java: 'BankAccount acc = new BankAccount(100);\nacc.withdraw(500) -> false\nacc.withdraw(40) -> true'
    }
  },
  'l2-oop-inheritance': {
    tldrKm: 'Child Class អាចស្នងលក្ខណៈរួមពី Parent Class (IS-A) ដើម្បីកុំសរសេរស្ទួន — តែបើគ្រាន់តែខ្ចីប្រើ (HAS-A) ប្រើ Composition វិញ!',
    diagramType: 'inheritance-vs-comp',
    glossary: [
      { term: 'extends', meaningKm: 'ស្នង Properties និង Methods ពី Class មេ' },
      { term: 'super()', meaningKm: 'ហៅ Constructor របស់ Class មេនៅដើម Constructor កូន' },
      { term: 'Composition', meaningKm: 'ទំនាក់ទំនង "HAS-A" (បញ្ជូន Object ចូល Constructor)' }
    ],
    outputPreview: {
      js: 'const admin = new AdminUser(1, "a@b.com", 9);\nadmin.canDeleteAnyPost() -> true (Override មេ)',
      java: 'Order o = new Order(101L, 45.0);\n// o មាន id=101, createdAt ស្វ័យប្រវត្តិពី BaseEntity!'
    }
  },
  'l2-oop-abstraction': {
    tldrKm: 'បង្ហាញតែ "កិច្ចសន្យា Interface" ថាតើធ្វើអ្វីបាន (WHAT) ដោយលាក់ "របៀបធ្វើខាងក្នុង" (HOW) ដើម្បីងាយដូរ DB ឬ Test។',
    diagramType: 'abstraction',
    glossary: [
      { term: 'Interface', meaningKm: 'កិច្ចសន្យា Method ដែល Class ត្រូវ implements' },
      { term: 'Abstract Class', meaningKm: 'ប្លង់មេពាក់កណ្ដាលសម្រេច អាចមាន Fields រួម' },
      { term: 'Mock / DI', meaningKm: 'បញ្ជូន Repo ក្លែងក្លាយចូល Service ពេល Run Unit Test' }
    ],
    outputPreview: {
      js: 'const service = new UserService(new InMemoryUserRepo());\nawait service.getUser(1) -> { id: 1, name: "Sok" }',
      java: 'UserService s = new UserService(mockUserRepo);\ns.getUser(1L) // ដំណើរការដោយមិនបាច់បើក MySQL ពិត!'
    }
  },
  'l2-oop-polymorphism': {
    tldrKm: 'ហៅ Method ឈ្មោះដូចគ្នា (.pay()) តាម Interface រួម តែ ABA, Wing, Card ដំណើរការខុសគ្នា — លុប if/else វែងៗ!',
    diagramType: 'polymorphism',
    glossary: [
      { term: 'Polymorphism', meaningKm: 'Interface ដូចគ្នា តែទម្រង់ដំណើរការច្រើនតាម Object ពិត' },
      { term: 'Overriding', meaningKm: 'Subclass កែឥរិយាបថ Method របស់ Parent/Interface' },
      { term: 'Dynamic Dispatch', meaningKm: 'រើស Method របស់ Object ពិតដោយស្វ័យប្រវត្តិពេល Run' }
    ],
    outputPreview: {
      js: 'checkout(new AbaPay(), 100)  -> { provider: "ABA", fee: 0, total: 100 }\ncheckout(new CardPay(), 100) -> { provider: "CARD", fee: 2.5, total: 102.5 }',
      java: 'checkout(new AbaPay(), 100)  -> Receipt(fee=0.0)\ncheckout(new CardPay(), 100) -> Receipt(fee=2.5)'
    }
  },
  'l3-dsa-bigo': {
    tldrKm: 'Big-O ប្រាប់ថាពេលទិន្នន័យកើនធំ (n = 100,000) កូដយើងយឺតឬលឿន៖ ប្រើ Map O(n) ជំនួស Loop ២ ជាន់ O(n²)!',
    diagramType: 'bigo-ladder',
    glossary: [
      { term: 'O(1)', meaningKm: 'លឿនថេរ ទោះទិន្នន័យ ១ លានក៏ដោយ (HashMap / Index)' },
      { term: 'O(n)', meaningKm: 'ដើរ ១ ជុំតាមទំហំទិន្នន័យ — ល្អប្រើទូទៅ' },
      { term: 'O(n²)', meaningKm: 'Loop ត្រួតគ្នា ២ ជាន់ — ធ្វើឱ្យ Server គាំងពេល Data ច្រើន' }
    ],
    outputPreview: {
      js: 'n=10,000 orders & 5,000 users:\nslow (.find in .map): ~50,000,000 steps\nfast (Map.get): ~15,000 steps (លឿនជាង > 3,000 ដង!)',
      java: 'Nested Loop: ~50,000,000 ops\nHashMap lookup: ~15,000 ops (< 5ms)'
    }
  },
  'l3-dsa-hashmap': {
    tldrKm: 'HashMap ចងចាំ Key → Value ដើម្បីរកទិន្នន័យក្នុង ១ ជំហាន O(1) — ជាអាវុធលេខ ១ ទាំងនៅក្រុមហ៊ុន និងពេល Interview។',
    diagramType: 'hashmap-flow',
    glossary: [
      { term: 'HashMap / Map', meaningKm: 'ផ្ទុក Key → Value ស្វែងរកក្នុង O(1)' },
      { term: 'HashSet / Set', meaningKm: 'ផ្ទុកតម្លៃមិនស្ទួន (Unique) សម្រាប់ឆែក has(x)' },
      { term: 'Complement', meaningKm: 'តម្លៃខ្វះ (target - current) ក្នុងលំហាត់ Two Sum' }
    ],
    outputPreview: {
      js: 'twoSum([2, 7, 11, 15], 9) -> [0, 1]  // ព្រោះ 2 + 7 === 9\ntwoSum([3, 2, 4], 6)      -> [1, 2]',
      java: 'twoSum(new int[]{2, 7, 11, 15}, 9) -> [0, 1]'
    }
  },
  'l3-dsa-stack-queue': {
    tldrKm: 'Stack (LIFO) ដាក់ចូលក្រោយ យកចេញមុន (Undo, Call Stack) — Queue (FIFO) ចូលមុន ចេញមុន (ជួរ Order/Email)។',
    diagramType: 'stack-vs-queue',
    glossary: [
      { term: 'LIFO (Stack)', meaningKm: 'Last-In, First-Out (push លើកំពូល, pop ពីកំពូល)' },
      { term: 'FIFO (Queue)', meaningKm: 'First-In, First-Out (ចូលខាងក្រោយ ចេញខាងមុខ)' },
      { term: 'StackOverflow', meaningKm: 'Error ពេល Function ហៅខ្លួនឯងគ្មានទីបញ្ចប់ (ភ្លេច Base Case)' }
    ],
    outputPreview: {
      js: 'isValidBrackets("({[]})") -> true\nisValidBrackets("([)]")   -> false',
      java: 'stack.push(\'(\'); stack.pop() -> \'(\'\njobQueue.poll() -> "SendEmail#1" (មកមុន ចេញមុន)'
    }
  },
  'l3-dsa-linkedlist-tree': {
    tldrKm: 'Linked List ភ្ជាប់ Node ដោយព្រួញ next — ចំណែក Tree (និង B-Tree Index ក្នុង SQL) រៀបចំទិន្នន័យជាជាន់ដើម្បីរកលឿន O(log n)។',
    diagramType: 'linkedlist-tree',
    glossary: [
      { term: 'Node & Pointer', meaningKm: 'ប្រអប់ទិន្នន័យដែលមានតំណភ្ជាប់ទៅប្រអប់បន្ទាប់' },
      { term: 'DFS / BFS', meaningKm: 'DFS ចុះជ្រៅសិន (Recursion); BFS ដើរតាមជាន់ (Queue)' },
      { term: 'B-Tree Index', meaningKm: 'រចនាសម្ព័ន្ធដើមឈើដែលធ្វើឱ្យ SQL WHERE លឿនខ្លាំង' }
    ],
    outputPreview: {
      js: 'reverseList(1 -> 2 -> 3) -> 3 -> 2 -> 1 -> null',
      java: 'searchBST(root, 44) -> true (ដើរតែប៉ុន្មានជំហានតាមមែកតូច/ធំ!)'
    }
  },
  'l3-dsa-search-sort': {
    tldrKm: 'លើទិន្នន័យតម្រៀបរួច (Sorted) Binary Search កាត់ពាក់កណ្ដាលរាល់ជំហាន — រកក្នុង ១ លានធាតុត្រូវការតែ ២០ ដង!',
    diagramType: 'binary-search-cut',
    glossary: [
      { term: 'Binary Search', meaningKm: 'កាត់ Array Sorted ពាក់កណ្ដាលរាល់ជំហាន O(log n)' },
      { term: 'Comparator', meaningKm: 'Function ប្រាប់ .sort() ឱ្យតម្រៀបលេខ (a, b) => a - b' },
      { term: 'Two Pointers', meaningKm: 'ប្រើ Index ឆ្វេង-ស្ដាំរំកិលរកចម្លើយក្នុង O(n)' }
    ],
    outputPreview: {
      js: 'binarySearch([2, 5, 8, 12, 16, 23], 16) -> 4 (Index)\nbinarySearch([2, 5, 8, 12, 16, 23], 99) -> -1',
      java: 'binarySearch(nums, 16) -> 4'
    }
  },
  'l4-http-async': {
    tldrKm: 'Frontend & Backend និយាយគ្នាតាម HTTP (GET/POST + JSON + Status Code) ហើយត្រូវឆែក if (!res.ok) និង try/catch ជានិច្ច។',
    diagramType: 'http-api-flow',
    glossary: [
      { term: '200 / 201', meaningKm: 'ជោគជ័យ / បង្កើតទិន្នន័យថ្មីជោគជ័យ' },
      { term: '401 vs 403', meaningKm: '401 មិនទាន់ Login; 403 Login ហើយតែគ្មានសិទ្ធិ' },
      { term: 'await res.json()', meaningKm: 'រង់ចាំបំប្លែងទិន្នន័យ Response មកជា Object' }
    ],
    outputPreview: {
      js: 'POST /api/orders (201 Created) -> { id: 42, status: "PENDING" }\nStatus 404 -> throws Error("HTTP 404") ចូល catch!',
      java: 'ResponseEntity 201 Created -> JSON OrderDto'
    }
  },
  'l4-sql-database': {
    tldrKm: 'JOIN ភ្ជាប់តារាងដោយ Primary/Foreign Key, ពិនិត្យ WHERE មុន UPDATE/DELETE, និងប្រើ ? Parameterized Query ការពារ Hacker។',
    diagramType: 'sql-joins',
    glossary: [
      { term: 'INNER JOIN', meaningKm: 'យកតែ Row ដែលមានគូត្រូវគ្នាទាំង ២ តារាង' },
      { term: 'LEFT JOIN', meaningKm: 'យកតារាងឆ្វេងទាំងអស់ ទោះស្ដាំគ្មានទិន្នន័យ (NULL)' },
      { term: 'SQL Injection', meaningKm: 'ការវាយប្រហារដោយត String ចូល SQL — ការពារដោយ ?' }
    ],
    outputPreview: {
      js: 'rows: [\n  { id: 1, name: "Dara", total_orders: 3, spent: 120 },\n  { id: 2, name: "Maly", total_orders: 0, spent: 0 }\n]',
      java: 'PreparedStatement ? -> SQL មានសុវត្ថិភាព និង auto-close connection!'
    }
  },
  'l5-git-workflow': {
    tldrKm: 'កុំសរសេរលើ main ផ្ទាល់ — បង្កើត Branch ថ្មី, Commit ឱ្យច្បាស់ (feat:/fix:), Test ឱ្យដើរ រួចបើក Pull Request ឱ្យក្រុម Review។',
    diagramType: 'git-branch-flow',
    glossary: [
      { term: 'Feature Branch', meaningKm: 'សាខាដាច់ដោយឡែកសម្រាប់ធ្វើ Task នីមួយៗ' },
      { term: 'Pull Request (PR)', meaningKm: 'ស្នើសុំក្រុម Review កូដមុន Merge ចូល main' },
      { term: 'Merge Conflict', meaningKm: 'កើតឡើងពេល ២ នាក់កែបន្ទាត់ដូចគ្នា — ត្រូវរើសកូដត្រូវដោយដៃ' }
    ],
    outputPreview: {
      js: 'Switched to a new branch "feat/product-search"\n[feat/product-search 9a21f] feat(search): add debounce on product filter',
      java: 'mvn test -> Tests run: 12, Failures: 0\nBranch pushed -> Ready for Pull Request'
    }
  },
  'l5-debugging-tickets': {
    tldrKm: 'កុំទាយពេលឃើញ Error! អាន Stack Trace រក File & Line របស់យើង → បើក DevTools Network → រកមូលហេតុពិតសឹមកែ។',
    diagramType: 'debug-loop',
    glossary: [
      { term: 'Stack Trace', meaningKm: 'ផែនទីប្រាប់ថា Error កើតនៅ File ណា និងបន្ទាត់ណា' },
      { term: 'Network Tab', meaningKm: 'កន្លែងមើល Request/Response & Status Code ពិតក្នុង Browser' },
      { term: 'Acceptance Criteria', meaningKm: 'លក្ខខណ្ឌតម្រូវទាំងអស់ដែល Ticket ត្រូវសម្រេចបាន' }
    ],
    outputPreview: {
      js: 'TypeError at src/utils/cart.js:14 -> រកឃើញបន្ទាត់ 14 ភ្លាម!',
      java: 'NullPointerException at OrderService.java:47 -> កែចំគោលដៅ!'
    }
  }
};
