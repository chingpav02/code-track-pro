export const LESSONS_DATA = [
  // ================= LEVEL 1: CORE LOGIC & MEMORY =================
  {
    id: 'l1-variables-memory',
    level: 'L1',
    pillar: 'logic',
    titleKm: 'Variables, Data Types & Stack vs Heap Memory',
    titleEn: 'Memory Model & Reference Bug',
    durationMin: 12,
    difficulty: 'គ្រឹះ',
    visualDemoId: 'memory-ref',
    painKm:
      'អ្នកថ្មីតែងជួប Bug ដ៏គួរឱ្យឆ្ងល់៖ "ខ្ញុំគ្រាន់តែ Copy userA ទៅ userB ហើយកែ userB.name ម៉េចក៏ userA.name ប្ដូរតាមដែរ?" — នេះមកពីមិនយល់ Stack vs Heap Memory!',
    mentalModelKm:
      'គិតថា Stack ដូចជាកាបូបដៃផ្ទុកលេខសម្ងាត់ខ្លីៗ (Primitive: លេខ, boolean) ឬ "ក្រដាសអាសយដ្ឋានផ្ទះ"។ ចំណែក Heap ដូចជា "ផ្ទះ" (Object/Array)។ បើអ្នកថតចម្លងក្រដាសអាសយដ្ឋានទៅឱ្យមិត្តភក្តិ ពេលមិត្តភក្តិលាបពណ៌ផ្ទះនោះ ផ្ទះរបស់អ្នកក៏ប្ដូរពណ៌ដែរ!',
    keyRulesKm: [
      'Primitive (number, boolean, int) ចម្លងតម្លៃពិតដាច់ដោយឡែក។',
      'Object / Array / Class Instance ចម្លងតែអាសយដ្ឋាន (Reference) ទៅ Heap ដូចគ្នា។',
      'ក្នុង JavaScript ប្រើ const ជាគោល (ប្ដូរទៅ let តែពេលត្រូវ reassign) និង Copy Object/Array ដោយ { ...obj } ឬ [...arr]។',
      'ក្នុង Java ប្រៀបធៀប String/Object ត្រូវប្រើ .equals() ជំនួស == (ព្រោះ == ឆែកអាសយដ្ឋាន)។'
    ],
    code: {
      js: {
        lines: [
          { code: 'const price = 25; // Primitive ក្នុង Stack', noteKm: 'Primitive (number) ផ្ទុកតម្លៃ 25 ផ្ទាល់ក្នុង Stack។' },
          { code: 'const cartA = { total: 100, items: ["Mouse"] };', noteKm: 'cartA ផ្ទុកអាសយដ្ឋាន (#H101) ចង្អុលទៅ Object ក្នុង Heap។' },
          { code: 'const cartB = cartA; // ប្រយ័ត្ន! ចង្អុលទៅ #H101 ដូចគ្នា', noteKm: 'cartB មិនបានបង្កើត Object ថ្មីទេ គឺប្រើអាសយដ្ឋាន #H101 រួមគ្នា។' },
          { code: 'cartB.total = 999; // cartA.total ក៏ក្លាយជា 999!', noteKm: 'កែតាម cartB ប៉ះពាល់ cartA ភ្លាម — នេះជា Reference Mutation Bug!' },
          { code: 'const safeCart = structuredClone(cartA); // Copy ផ្ទះថ្មីពិត', noteKm: 'structuredClone (ឬ { ...obj } សម្រាប់ 1 ជាន់) បង្កើត Object ថ្មីដាច់ដោយឡែក។' }
        ]
      },
      java: {
        lines: [
          { code: 'int price = 25; // Primitive ក្នុង Stack', noteKm: 'int, double, boolean ផ្ទុកតម្លៃផ្ទាល់ក្នុង Stack (លឿន, គ្មាន null)។' },
          { code: 'Cart cartA = new Cart(100); // Object ក្នុង Heap', noteKm: 'ពាក្យ new បង្កើត Object ក្នុង Heap ហើយ cartA កាន់ Reference ចង្អុលទៅវា។' },
          { code: 'Cart cartB = cartA; // Reference ដូចគ្នា!', noteKm: 'cartA និង cartB ចង្អុលទៅ Cart តែមួយក្នុង Heap។' },
          { code: 'String a = new String("ABA"); String b = new String("ABA");', noteKm: 'Object ២ ផ្សេងគ្នាក្នុង Heap ទោះអក្សរដូចគ្នាក៏ដោយ។' },
          { code: 'boolean same = a.equals(b); // true (ខុសពី a == b ដែល false)', noteKm: 'ក្នុង Java ត្រូវប្រើ .equals() ដើម្បីប្រៀបធៀបតម្លៃខាងក្នុង Object!' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'ការការពារ State មិនឱ្យ Mutate ទិន្នន័យដើម',
      bad: {
        js: `function applyDiscount(cart) {
  cart.total = cart.total * 0.9; // កែ Object ដើមដោយផ្ទាល់!
  return cart;
}`,
        java: `if (userRole == "ADMIN") { // == លើ String អាចបរាជ័យ!
  allowAccess();
}`,
        whyBadKm: 'ប៉ះពាល់ Object ដើមធ្វើឱ្យ UI/State ផ្សេងទៀតខូចស្ងាត់ៗ (JS) ឬប្រៀបធៀបអាសយដ្ឋានខុស (Java)។'
      },
      clean: {
        js: `function applyDiscount(cart) {
  return { ...cart, total: Number((cart.total * 0.9).toFixed(2)) };
}`,
        java: `if ("ADMIN".equals(userRole)) { // ការពារ NullPointerException ផង!
  allowAccess();
}`,
        whyCleanKm: 'បង្កើត Object ថ្មីស្អាត (Immutable) និងដាក់ Constant string មុខ .equals() ដើម្បីការពារ null crash។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'នៅក្នុង React/Vue ពេលអ្នក sort() ឬ push() ចូល State Array ដោយផ្ទាល់ UI នឹងមិន Re-render ឬបង្ក Bug ពិបាករក។',
      whereUsedKm: 'React State updates, Redux/Pinia, Backend DTO mapping, Java String comparison',
      interviewTipKm: 'សំណួរញឹកញាប់៖ "Stack និង Heap ខុសគ្នាដូចម្ដេច? ហេតុអ្វី Java ប្រើ .equals() ជំនួស ==?"'
    },
    miniQuiz: [
      {
        q: 'តើ const user = { name: "Dara" }; user.name = "Sok"; ដើរឬ Error?',
        options: ['Error ភ្លាមព្រោះប្រើ const', 'ដើរធម្មតា ព្រោះ const ការពារតែ Reference មិនឱ្យ reassign', 'user ក្លាយជា undefined'],
        correctIndex: 1,
        explanationKm: 'const ហាម user = {...} ថ្មី ប៉ុន្តែអាចកែ property ខាងក្នុង Object នៅ Heap បាន។'
      },
      {
        q: 'ហេតុអ្វី "ADMIN".equals(role) ល្អជាង role.equals("ADMIN") ក្នុង Java?',
        options: ['លឿនជាង ១០ ដង', 'បើ role ជា null វា return false ដោយសុវត្ថិភាព មិនបោះ NullPointerException', 'ប្រើ Memory តិចជាង'],
        correctIndex: 1,
        explanationKm: 'ការដាក់ Literal string មុនជួយការពារ NullPointerException ពេល role ជា null។'
      }
    ]
  },
  {
    id: 'l1-control-flow',
    level: 'L1',
    pillar: 'logic',
    titleKm: 'Control Flow, Guard Clauses & Truthy/Falsy Traps',
    titleEn: 'Clean Branching & Guard Clauses',
    durationMin: 10,
    difficulty: 'គ្រឹះ',
    painKm:
      'កូដអ្នកថ្មីតែងមាន if { if { if { ... } } } ជាន់គ្នា ៥ ជាន់ ដូចជណ្ដើរ — អាន ១០ នាទីមិនដឹងថាករណីជោគជ័យនៅឯណា ហើយតែងភ្លាត់កំហុសពេលតម្លៃជា 0 ឬ ""។',
    mentalModelKm:
      'Guard Clause ដូចជាសន្តិសុខមាត់ទ្វារក្លឹប៖ ឆែកលក្ខខណ្ឌខុសភ្លាមៗ (គ្មានសំបុត្រ? → ឈប់ត្រង់នេះ; អាយុមិនគ្រប់? → ឈប់ត្រង់នេះ)។ អ្នកដែលឆ្លងផុតសន្តិសុខហើយ អាចដើរត្រង់ចូលក្នុងដោយស្រួល!',
    keyRulesKm: [
      'ប្រើ Early Return (Guard Clause) ចាត់ការករណីខុស/ទទេនៅខាងលើគេ។',
      'ប្រើ === (Strict Equality) ជំនួស == ក្នុង JavaScript ជានិច្ច។',
      'ប្រយ័ត្ន 0 || 10 បាន 10! ប្រើ Nullish Coalescing (??) ពេល 0 ឬ "" ជាតម្លៃត្រឹមត្រូវ។',
      'ប្រើ Object Lookup / Map ជំនួស switch/if-else ច្រើនជួរ។'
    ],
    code: {
      js: {
        lines: [
          { code: 'function checkout(user, cartTotal) {', noteKm: 'ទទួល User និងសរុបទឹកប្រាក់។' },
          { code: '  if (!user) return { ok: false, error: "Please login" };', noteKm: 'Guard 1: បើគ្មាន User ចេញភ្លាម (មិនបាច់ else)។' },
          { code: '  if (cartTotal <= 0) return { ok: false, error: "Empty cart" };', noteKm: 'Guard 2: ទប់ស្កាត់ចំនួន <= 0។' },
          { code: '  const discount = user.discount ?? 0; // រក្សា 0 បានត្រឹមត្រូវ', noteKm: 'ប្រើ ?? ដើម្បីកុំឱ្យ 0 ធ្លាក់ទៅតម្លៃ Default ផ្សេង។' },
          { code: '  return { ok: true, finalTotal: cartTotal - discount };', noteKm: 'Happy path នៅរាបស្មើស្អាត ងាយអានបំផុត។' }
        ]
      },
      java: {
        lines: [
          { code: 'public Result checkout(User user, double cartTotal) {', noteKm: 'Method មាន Return type ច្បាស់លាស់។' },
          { code: '  if (user == null) return Result.fail("Please login");', noteKm: 'Guard 1: ពិនិត្យ null ជាមុនការពារ NullPointerException។' },
          { code: '  if (cartTotal <= 0) return Result.fail("Empty cart");', noteKm: 'Guard 2: ផ្ទៀងផ្ទាត់តម្លៃវិជ្ជមាន។' },
          { code: '  double finalTotal = Math.max(0, cartTotal - user.getDiscount());', noteKm: 'ការពារមិនឱ្យតម្លៃទូទាត់ធ្លាក់ក្រោម 0។' },
          { code: '  return Result.success(finalTotal);', noteKm: 'Happy path ស្អាតគ្មាន nested else។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'លុប Nested If-Else ជ្រៅៗ',
      bad: {
        js: `if (user) {
  if (user.isActive) {
    if (order.total > 0) {
      return process(order);
    } else { return "Invalid total"; }
  } else { return "Inactive"; }
}`,
        java: `if (user != null) {
  if (user.isActive()) {
    if (order.getTotal() > 0) {
      return process(order);
    }
  }
}
return null;`,
        whyBadKm: 'Pyramid of Doom — ពិបាកអាន ពិបាកបន្ថែមលក្ខខណ្ឌថ្មី និងងាយភ្លេច else។'
      },
      clean: {
        js: `if (!user) return "No user";
if (!user.isActive) return "Inactive";
if (order.total <= 0) return "Invalid total";
return process(order);`,
        java: `if (user == null) throw new IllegalArgumentException("No user");
if (!user.isActive()) throw new IllegalStateException("Inactive");
if (order.getTotal() <= 0) throw new IllegalArgumentException("Invalid total");
return process(order);`,
        whyCleanKm: 'Flatten ១០០% អានពីលើចុះក្រោមដូច Checklist របស់ក្រុមហ៊ុន។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'គ្រប់ API Endpoint និង Form Submit Handler ត្រូវការ Validation មុនដំណើរការ Business Logic។',
      whereUsedKm: 'Backend Controllers/Services, Form Validation, Auth Middleware',
      interviewTipKm: 'ពេលសរសេរកូដលើ Whiteboard ឬ Live Coding បើអ្នកសរសេរ Guard Clauses មុន អ្នកសម្ភាសន៍ដឹងភ្លាមថាអ្នកធ្លាប់សរសេរកូដ Production។'
    },
    miniQuiz: [
      {
        q: 'បើ stock = 0 តើ const qty = stock || 5; និង const qty2 = stock ?? 5; ខុសគ្នាយ៉ាងណា?',
        options: ['ដូចគ្នាទាំងពីរបាន 5', 'qty បាន 5 តែ qty2 បាន 0 (ត្រឹមត្រូវ)', 'qty បាន 0 តែ qty2 បាន 5'],
        correctIndex: 1,
        explanationKm: '|| មើល 0 ជា false តែ ?? មើលតែ null/undefined ប៉ុណ្ណោះ។'
      },
      {
        q: 'តើ Guard Clause ជួយអ្វីខ្លះក្នុង Code Review?',
        options: ['កាត់បន្ថយ Nesting និងបញ្ជាក់ Edge cases ច្បាស់នៅដើម Function', 'លុប Variable global', 'បង្កើនល្បឿន Network'],
        correctIndex: 0,
        explanationKm: 'Senior Developer ចូលចិត្ត Guard Clauses ព្រោះងាយ Review និងកាត់បន្ថយ Bug។'
      }
    ]
  },
  {
    id: 'l1-loops-arrays',
    level: 'L1',
    pillar: 'logic',
    titleKm: 'Loops & Array Methods (map, filter, find, reduce)',
    titleEn: 'Data Transformation Pipelines',
    durationMin: 12,
    difficulty: 'គ្រឹះ',
    painKm:
      'ការងារ Frontend និង Backend ៨០% គឺទទួល Array ពី Database ហើយច្រោះ បំប្លែង ឬគណនាផលបូក។ អ្នកថ្មីតែងសរសេរ for loop ច្រើនជាន់លាយឡំគ្នា និងជ្រុល Off-by-One Error (i <= arr.length)។',
    mentalModelKm:
      'គិតថា Array pipeline ដូចជាខ្សែចង្វាក់រោងចក្រ៖ filter() ដូចជាអ្នកត្រួតពិនិត្យយកតែផ្លែឈើល្អ → map() ដូចជាម៉ាស៊ីនលាងនិងបិទស្លាកតម្លៃ → reduce() ដូចជាជញ្ជីងថ្លឹងសរុបទម្ងន់។',
    keyRulesKm: [
      'filter() -> ជ្រើសយកធាតុត្រូវលក្ខខណ្ឌ (បង្កើត Array ថ្មី)។',
      'map() -> បំប្លែងធាតុនីមួយៗទៅទម្រង់ថ្មី (ប្រវែងស្មើដើម)។',
      'find() -> រកធាតុទី ១ ដែលត្រូវលក្ខខណ្ឌ ហើយឈប់ភ្លាម (លឿនជាង filter()[0])។',
      'sort() កែ Array ដើម! ត្រូវ Copy [...arr].sort(...) មុនជានិច្ច។'
    ],
    code: {
      js: {
        lines: [
          { code: 'const orders = [{ id: 1, paid: true, total: 20 }, { id: 2, paid: false, total: 50 }];', noteKm: 'ទិន្នន័យ List ពី API។' },
          { code: 'const paidOrders = orders.filter(o => o.paid);', noteKm: 'ច្រោះយកតែការកុម្ម៉ង់ដែលបានបង់ប្រាក់រួច (មិនកែ orders ដើម)។' },
          { code: 'const labels = paidOrders.map(o => `#${o.id}: $${o.total}`);', noteKm: 'បំប្លែង Object ទៅជា String សម្រាប់បង្ហាញលើ UI។' },
          { code: 'const revenue = paidOrders.reduce((sum, o) => sum + o.total, 0);', noteKm: 'បូកសរុបទឹកប្រាក់ដោយចាប់ផ្ដើមពី 0។' }
        ]
      },
      java: {
        lines: [
          { code: 'List<Order> paidOrders = orders.stream()', noteKm: 'Java Stream API មានគំនិតដូច JS Array pipeline ដែរ!' },
          { code: '  .filter(Order::isPaid)', noteKm: 'ច្រោះយកតែ Order ដែល paid == true។' },
          { code: '  .toList();', noteKm: 'ប្រមូលលទ្ធផលជា Immutable List។' },
          { code: 'double revenue = paidOrders.stream().mapToDouble(Order::getTotal).sum();', noteKm: 'គណនាផលបូកចំណូលសរុបស្អាតគ្មាន for-loop រញ៉េរញ៉ៃ។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'ប្រើ Declarative Pipeline ជំនួស Loop លាយឡំ',
      bad: {
        js: `let names = [];
for (let i = 0; i <= users.length; i++) { // Bug: <= ធ្វើឱ្យ undefined!
  if (users[i].active) names.push(users[i].name);
}`,
        java: `List<String> names = new ArrayList<>();
for (int i = 0; i <= users.size(); i++) { // IndexOutOfBoundsException!
  if (users.get(i).isActive()) names.add(users.get(i).getName());
}`,
        whyBadKm: 'i <= length ជា Bug Off-by-One ដែលធ្វើឱ្យកម្មវិធី Crash ញឹកញាប់បំផុត។'
      },
      clean: {
        js: `const names = users.filter((u) => u.active).map((u) => u.name);`,
        java: `List<String> names = users.stream().filter(User::isActive).map(User::getName).toList();`,
        whyCleanKm: 'គ្មាន Index ឱ្យភ្លាត់ មិន Mutate ទិន្នន័យដើម និងអានដឹងភ្លាមថាធ្វើអ្វី។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'បង្ហាញតារាង Dashboard ផលិតផលកំពុងមានស្តុក គណនាសរុបវិក្កយបត្រ និងច្រោះទិន្នន័យតាម Search input។',
      whereUsedKm: 'React/Vue Components, Node.js/Java Stream Services, Reporting',
      interviewTipKm: 'ត្រូវដឹងភាពខុសគ្នារវាង map() vs forEach() និងពេលណាគួរប្រើ find() ជំនួស filter()។'
    },
    miniQuiz: [
      {
        q: 'ហេតុអ្វីមិនគួរសរសេរ const sorted = arr.sort(...) ដោយគ្មាន [...arr]?',
        options: ['sort() កែលំដាប់ Array ដើមដោយផ្ទាល់', 'sort() ដំណើរការយឺត', 'sort() return undefined'],
        correctIndex: 0,
        explanationKm: 'sort() mutates in-place ធ្វើឱ្យ State ដើមផ្លាស់ប្ដូរ។ Copy ដោយ [...arr] ឬប្រើ .toSorted() ជាមុន។'
      },
      {
        q: 'បើចង់រក Object User តែ ១ ដែលមាន id = 42 តើ Method ណាល្អបំផុត?',
        options: ['users.map(...)', 'users.find(u => u.id === 42)', 'users.reduce(...)'],
        correctIndex: 1,
        explanationKm: 'find() ឈប់ភ្លាមពេលជួបធាតុដំបូង និងត្រឡប់ Object ឬ undefined ដោយផ្ទាល់។'
      }
    ]
  },
  {
    id: 'l1-functions-scope',
    level: 'L1',
    pillar: 'logic',
    titleKm: 'Functions, Scope, Closures & Pure Functions',
    titleEn: 'Modular & Testable Functions',
    durationMin: 11,
    difficulty: 'គ្រឹះ',
    painKm:
      'កូដនៅសាលាច្រើនសរសេរ ២០០ បន្ទាត់ក្នុង Function តែមួយ ហើយប្រើ Global Variables។ នៅក្រុមហ៊ុន កូដបែបនេះមិនអាចសរសេរ Unit Test បានទេ ហើយកែ ១ កន្លែង ខូច ៣ កន្លែង!',
    mentalModelKm:
      'Pure Function ដូចជាម៉ាស៊ីនគិតលេខ៖ ដាក់ 2 + 3 ចូលពេលណាក៏ចេញ 5 ដូចគ្នា មិនអាស្រ័យលើម៉ោង ឬកែលេខលើកញ្ចក់ផ្សេងឡើយ។',
    keyRulesKm: [
      'Function មួយគួរធ្វើការងារច្បាស់តែ ១ មុខ (15–30 បន្ទាត់)។',
      'ជៀសវាង Global Variable; បញ្ជូនអ្វីដែលត្រូវការតាម Parameters។',
      'Pure Function៖ គ្មាន Side Effects (មិនកែ Input parameter, មិនពឹង External state)។',
      'Closure៖ Function ខាងក្នុងអាចចាំ Variable របស់ Function មេ ទោះ Function មេរត់ចប់ហើយក៏ដោយ។'
    ],
    code: {
      js: {
        lines: [
          { code: 'function calculateTax(amount, rate = 0.1) {', noteKm: 'Default parameter rate = 0.1 ការពារករណីមិនបានបញ្ជូន rate។' },
          { code: '  return Number((amount * rate).toFixed(2));', noteKm: 'Pure calculation: Input ដូចគ្នា តែងឱ្យ Output ដូចគ្នា។' },
          { code: '}', noteKm: 'បញ្ចប់ Function ខ្លី ច្បាស់ ងាយ Test។' },
          { code: 'function createCounter(start = 0) { let count = start; return () => ++count; }', noteKm: 'Closure: Function ខាងក្នុងនៅតែចាំ variable count ទោះ createCounter ចប់ហើយ។' }
        ]
      },
      java: {
        lines: [
          { code: 'public static double calculateTax(double amount, double rate) {', noteKm: 'Method សម្រាប់គណនាដោយគ្មាន Side Effects។' },
          { code: '  if (amount < 0) throw new IllegalArgumentException("Negative amount");', noteKm: 'Validate input មុនគណនា។' },
          { code: '  return Math.round(amount * rate * 100.0) / 100.0;', noteKm: 'Round ត្រឹម ២ ខ្ទង់ក្រោយក្បៀស។' },
          { code: '}', noteKm: 'Static pure utility method ងាយសរសេរ JUnit Test។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'បំបែក Side Effects ចេញពី Business Calculation',
      bad: {
        js: `let globalTotal = 0;
function addToTotal(price) {
  globalTotal += price * 1.1; // ពឹង Global state ពិបាក Test!
}`,
        java: `static double globalTotal = 0;
void addToTotal(double price) {
  globalTotal += price * 1.1;
}`,
        whyBadKm: 'បើហៅ ២ ដងក្នុងលំដាប់ខុសគ្នា លទ្ធផលប្ដូរ — Unit Test រត់ Parallel ប៉ះទង្គិចគ្នា។'
      },
      clean: {
        js: `function calculateWithVat(price, vatRate = 0.1) {
  return Number((price * (1 + vatRate)).toFixed(2));
}`,
        java: `public double calculateWithVat(double price, double vatRate) {
  return Math.round(price * (1 + vatRate) * 100.0) / 100.0;
}`,
        whyCleanKm: '100% Predictable, Reusable និង Test បានដោយគ្រាន់តែ assert(calculateWithVat(100, 0.1) === 110)។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'បំបែក Function គណនាវិក្កយបត្រ (Utility) ចេញពី React Component ឬ Spring Controller ដើម្បីប្រើរួមគ្នាបាន។',
      whereUsedKm: 'Utils/Helpers, React Custom Hooks, Unit Testing (Jest / JUnit)',
      interviewTipKm: 'សំណួរពេញនិយម៖ "តើ Closure ជាអ្វី? ហើយ Pure Function មានប្រយោជន៍អ្វី?"'
    },
    miniQuiz: [
      {
        q: 'តើ Function ណាជា Pure Function?',
        options: ['const add = (a, b) => a + b;', 'let x = 1; const addX = (a) => a + x;', 'const saveDb = (u) => db.insert(u);'],
        correctIndex: 0,
        explanationKm: 'add(a, b) ពឹងតែលើ Parameters ហើយគ្មាន Side Effects ឡើយ។'
      },
      {
        q: 'Closure កើតឡើងនៅពេលណា?',
        options: ['ពេលប្រើ for loop', 'ពេល Function ខាងក្នុងចាប់យក និងចងចាំ Lexical Scope របស់ Function មេ', 'ពេល Program crash'],
        correctIndex: 1,
        explanationKm: 'Closure ត្រូវបានប្រើច្រើនក្នុង Event Handlers, Debounce និង Private state factories។'
      }
    ]
  },

  // ================= LEVEL 2: FULL OOP & CLEAN ARCHITECTURE =================
  {
    id: 'l2-oop-class-object',
    level: 'L2',
    pillar: 'oop',
    titleKm: 'OOP 1/5៖ Class, Object, Constructor & `this`',
    titleEn: 'Blueprints & Domain Modeling',
    durationMin: 12,
    difficulty: 'មធ្យម',
    painKm:
      'បើប្រើតែ Object ទទេៗរាយប៉ាយ ({ nm: "Sok", prce: 10 }) អ្នកសរសេរខុសឈ្មោះ field ក៏មិនដឹង ហើយ Business logic (ដូចជាគណនាសរុប) រាយប៉ាយគ្រប់ File។',
    mentalModelKm:
      'Class ដូចជា "ប្លង់មេសាងសង់ផ្ទះ" ឬ "ពុម្ពធ្វើនំ"។ Object (Instance) គឺជា "ផ្ទះពិត" ដែលសាងសង់ចេញពីប្លង់នោះដោយពាក្យ `new` — ផ្ទះនីមួយៗមានទិន្នន័យផ្ទាល់ខ្លួន (`this`)។',
    keyRulesKm: [
      'Class = Blueprint (Properties/Fields + Methods/Behavior)។',
      'Constructor រត់ស្វ័យប្រវត្តិពេល `new` ដើម្បីកំណត់តម្លៃដំបូងឱ្យត្រឹមត្រូវ។',
      '`this` សំដៅលើ Object បច្ចុប្បន្នដែលកំពុងត្រូវបានហៅ Method នោះ។',
      'ដាក់ Behavior នៅជាមួយ Data របស់វា (ឧ. product.applyDiscount() មិនមែននៅខាងក្រៅរាយប៉ាយ)។'
    ],
    code: {
      js: {
        lines: [
          { code: 'class Product {', noteKm: 'បង្កើត Blueprint ឈ្មោះ Product (PascalCase)។' },
          { code: '  constructor(id, name, price) {', noteKm: 'Constructor តម្រូវឱ្យបញ្ចូល id, name, price ពេលបង្កើត។' },
          { code: '    this.id = id; this.name = name; this.price = price;', noteKm: 'this ចង្អុលទៅ Instance ថ្មីដែលកំពុងបង្កើត។' },
          { code: '  }', noteKm: 'បិទ constructor។' },
          { code: '  discountedPrice(percent) { return this.price * (1 - percent / 100); }', noteKm: 'Method ប្រើ this.price របស់ Object នីមួយៗ។' },
          { code: '}', noteKm: 'បង្កើត Instance៖ const p = new Product(1, "Laptop", 800);' }
        ]
      },
      java: {
        lines: [
          { code: 'public class Product {', noteKm: 'Java គឺ Object-Oriented ពេញលេញ — គ្រប់យ៉ាងរស់ក្នុង Class។' },
          { code: '  private final int id; private String name; private double price;', noteKm: 'កំណត់ Type ច្បាស់លាស់ឱ្យ Field នីមួយៗ។' },
          { code: '  public Product(int id, String name, double price) {', noteKm: 'Constructor មានឈ្មោះដូច Class ហើយគ្មាន Return type។' },
          { code: '    this.id = id; this.name = name; this.price = price;', noteKm: 'this.name ជា Field របស់ Object, name ជា Parameter។' },
          { code: '  }', noteKm: 'បិទ constructor។' },
          { code: '  public double discountedPrice(double pct) { return this.price * (1 - pct / 100); }', noteKm: 'Behavior ភ្ជាប់ជាមួយ Model Product។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'បង្រួម Data + Behavior ចូល Domain Class',
      bad: {
        js: `const p1 = { name: "Mouse", prce: 15 }; // សរសេរខុស prce គ្មានអ្នកដឹង!
const p2 = { title: "Keyboard", price: 35 }; // ទម្រង់ខុសគ្នា`,
        java: `// ប្រើ Array ឬ Map សម្រាប់តំណាង Product គ្មាន Type safety
Map<String, Object> p1 = Map.of("name", "Mouse", "prce", 15);`,
        whyBadKm: 'គ្មានរចនាសម្ព័ន្ធស្ដង់ដារ ងាយខុសឈ្មោះ Key និងគ្មាន Validation ពេលបង្កើត។'
      },
      clean: {
        js: `const p1 = new Product(1, "Mouse", 15);
const p2 = new Product(2, "Keyboard", 35);`,
        java: `Product p1 = new Product(1, "Mouse", 15.0);
Product p2 = new Product(2, "Keyboard", 35.0);`,
        whyCleanKm: 'គ្រប់ Product មានទម្រង់ដូចគ្នា ១០០% មាន Autocomplete ក្នុង IDE និងមាន Methods ភ្ជាប់មកជាមួយ។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'នៅក្នុង Backend (Spring Boot / Express) គេបង្កើត Entity/Model Class ដូចជា User, Product, Order ដើម្បីតំណាង Table ក្នុង Database។',
      whereUsedKm: 'Domain Models, Entities, DTOs, Frontend Services',
      interviewTipKm: 'ត្រូវពន្យល់ឱ្យច្បាស់ពីភាពខុសគ្នារវាង Class (Blueprint) និង Object (Instance in Heap Memory)។'
    },
    miniQuiz: [
      {
        q: 'តើ Constructor រត់នៅពេលណា?',
        options: ['ពេលលុប Object', 'ភ្លាមៗនៅពេលប្រើពាក្យ new ClassName(...) បង្កើត Object', 'ពេល Save file'],
        correctIndex: 1,
        explanationKm: 'Constructor រៀបចំតម្លៃដំបូងឱ្យ Object ពេលវាត្រូវបានបង្កើតដោយ new។'
      },
      {
        q: 'ក្នុង Class Product តើពាក្យ this.price សំដៅលើអ្វី?',
        options: ['Parameter price ក្នុង Constructor', 'Field price របស់ Object Instance ជាក់លាក់នោះ', 'Global variable'],
        correctIndex: 1,
        explanationKm: 'this ជួយញែក field របស់ Object ចេញពី parameter ដែលមានឈ្មោះដូចគ្នា។'
      }
    ]
  },
  {
    id: 'l2-oop-encapsulation',
    level: 'L2',
    pillar: 'oop',
    titleKm: 'OOP 2/5៖ Encapsulation (ការពារទិន្នន័យ & Validation)',
    titleEn: 'Data Hiding & Invariants',
    durationMin: 12,
    difficulty: 'មធ្យម',
    painKm:
      'បើទុក account.balance ជា Public កូដកន្លែងណាមួយអាចសរសេរ account.balance = -5000 ឬកាត់លុយលើសសមតុល្យ ធ្វើឱ្យក្រុមហ៊ុនខាតលុយធ្ងន់ធ្ងរ!',
    mentalModelKm:
      'Encapsulation ដូចជា "ម៉ាស៊ីន ATM"៖ លុយនៅខាងក្នុងប្រអប់ដែក (`private`) អ្នកមិនអាចលូកដៃយកផ្ទាល់បានទេ។ អ្នកត្រូវចុចប៊ូតុង (`deposit()`, `withdraw()`) ដែលម៉ាស៊ីននឹងឆែក PIN និងសមតុល្យមុនជានិច្ច!',
    keyRulesKm: [
      'លាក់ Fields ខាងក្នុងដោយ `private` (Java) ឬ `#field` (JS)។',
      'បើកផ្លូវកែតាម Public Methods ដែលមាន Business Validation។',
      'កុំបង្កើត Setter ដោយគ្មានលក្ខខណ្ឌគ្រប់ Field — បើ Field មិនគួរកែ កុំឱ្យមាន Setter (Read-only Getter)។',
      'អាចផ្លាស់ប្ដូរវិធីផ្ទុកខាងក្នុងបានដោយមិនប៉ះពាល់កូដខាងក្រៅដែលហៅប្រើ។'
    ],
    code: {
      js: {
        lines: [
          { code: 'class BankAccount {', noteKm: 'Model គណនីធនាគារដែលការពារសុវត្ថិភាព។' },
          { code: '  #balance = 0; // Private field (#)', noteKm: 'សញ្ញា # ការពារមិនឱ្យខាងក្រៅសរសេរ acc.#balance = -999 បានទេ!' },
          { code: '  constructor(initial) { if (initial > 0) this.#balance = initial; }', noteKm: 'ធានាថាចាប់ផ្ដើមដោយសមតុល្យ >= 0 ជានិច្ច។' },
          { code: '  withdraw(amount) {', noteKm: 'វិធីផ្លូវការតែមួយគត់ដើម្បីដកប្រាក់។' },
          { code: '    if (amount <= 0 || amount > this.#balance) return false;', noteKm: 'Business Rule: ហាមដកលុយអវិជ្ជមាន ឬលើសសមតុល្យ!' },
          { code: '    this.#balance -= amount; return true;', noteKm: 'កាត់លុយបានតែពេលឆ្លងកាត់ Guard ខាងលើប៉ុណ្ណោះ។' },
          { code: '  }', noteKm: 'មាន getBalance() សម្រាប់មើលតែប៉ុណ្ណោះ។' }
        ]
      },
      java: {
        lines: [
          { code: 'public class BankAccount {', noteKm: 'Java BankAccount Domain Entity។' },
          { code: '  private double balance; // លាក់ដោយ private', noteKm: 'Class ផ្សេងមិនអាចប៉ះ acc.balance ផ្ទាល់បានឡើយ។' },
          { code: '  public BankAccount(double initial) {', noteKm: 'Constructor ផ្ទៀងផ្ទាត់តម្លៃដំបូង។' },
          { code: '    if (initial < 0) throw new IllegalArgumentException("Invalid balance");', noteKm: 'Fail fast ពេលបង្កើតគណនីខុសច្បាប់។' },
          { code: '    this.balance = initial;', noteKm: 'កំណត់តម្លៃសុវត្ថិភាព។' },
          { code: '  }', noteKm: 'មាន withdraw() និង getBalance() ដោយគ្មាន setBalance() ផ្ដេសផ្ដាស។' },
          { code: '  public boolean withdraw(double amount) { if (amount <= 0 || amount > balance) return false; balance -= amount; return true; }', noteKm: 'Encapsulate ច្បាប់ធនាគារនៅកន្លែងតែមួយ។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'Public Field ងាយខូចទិន្នន័យ vs Private + Method Validation',
      bad: {
        js: `class Account { constructor(bal) { this.balance = bal; } }
const acc = new Account(100);
acc.balance = -5000; // គ្មានអ្វីឃាត់បាន!`,
        java: `public class Account { public double balance; }
acc.balance = -5000; // ខូចច្បាប់ធនាគារភ្លាម!`,
        whyBadKm: 'Business Rules រាយប៉ាយគ្រប់កន្លែងដែលកែ balance បើភ្លេចឆែក ១ កន្លែង គឺមាន Bug សុវត្ថិភាព។'
      },
      clean: {
        js: `class Account {
  #balance;
  constructor(bal) { this.#balance = Math.max(0, bal); }
  withdraw(amt) { if (amt > 0 && amt <= this.#balance) this.#balance -= amt; }
  get balance() { return this.#balance; }
}`,
        java: `public class Account {
  private double balance;
  public void withdraw(double amt) {
    if (amt <= 0 || amt > balance) throw new IllegalStateException("Insufficient funds");
    this.balance -= amt;
  }
}`,
        whyCleanKm: 'State #balance មិនអាចក្លាយជាតម្លៃខុសច្បាប់បានឡើយ ទោះអ្នកណាហៅប្រើក៏ដោយ។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'ប្រព័ន្ធ E-Wallet, Stock Inventory (កុំឱ្យស្តុកធ្លាក់ក្រោម 0), និង Order State Machine (PENDING -> PAID -> SHIPPED)។',
      whereUsedKm: 'Fintech, E-commerce Entities, State Management, Security',
      interviewTipKm: 'សំណួរ Interview៖ "ហេតុអ្វីបានជាយើងធ្វើ fields ជា private ហើយសរសេរ getter/setter ជំនួសឱ្យ public fields?"'
    },
    miniQuiz: [
      {
        q: 'តើ Encapsulation ដោះស្រាយបញ្ហាអ្វីជាចម្បង?',
        options: ['ធ្វើឱ្យ Loop រត់លឿនជាងមុន', 'ការពារ State ខាងក្នុងកុំឱ្យកែខុសច្បាប់ និងបង្រួម Validation នៅកន្លែងតែមួយ', 'ជួយភ្ជាប់ Database'],
        correctIndex: 1,
        explanationKm: 'Encapsulation ធានាភាពត្រឹមត្រូវនៃទិន្នន័យ (Data Integrity) ខាងក្នុង Object។'
      },
      {
        q: 'ក្នុង JavaScript តើសញ្ញាអ្វីប្រើសម្រាប់បង្កើត True Private Field ក្នុង Class?',
        options: ['_balance', '#balance', '$balance'],
        correctIndex: 1,
        explanationKm: '#field ជា Syntax Private Class Field ផ្លូវការក្នុង JS (ចំណែក _field គ្រាន់តែជាសន្មតឈ្មោះប៉ុណ្ណោះ)។'
      }
    ]
  },
  {
    id: 'l2-oop-inheritance',
    level: 'L2',
    pillar: 'oop',
    titleKm: 'OOP 3/5៖ Inheritance (`extends`, `super`) vs Composition',
    titleEn: 'Code Reuse Without Tight Coupling',
    durationMin: 13,
    difficulty: 'មធ្យម',
    painKm:
      'គ្រប់ Table/Model ក្នុង Database សុទ្ធតែមាន `id, createdAt, updatedAt` ឬ User មាន `Admin, Seller, Customer`។ បើ Copy-Paste code ដដែលៗគ្រប់ Class ពេលកែ ១ កន្លែងត្រូវកែ ១០ File!',
    mentalModelKm:
      'Inheritance គឺទំនាក់ទំនង "IS-A" (Admin IS-A User)៖ កូនទទួលមរតកពីមេ (`extends`) ហើយអាចបន្ថែម ឬកែឥរិយាបថខ្លះ (Override)។ ប៉ុន្តែប្រយ័ត្ន៖ បើគ្រាន់តែ "HAS-A" (Order HAS-A PaymentService) គួរប្រើ **Composition** (បញ្ជូន Object ចូល) វិញ!',
    keyRulesKm: [
      'ប្រើ `extends` ដើម្បីស្នង Fields & Methods ពី Parent Class។',
      'ប្រើ `super(...)` ជាបន្ទាត់ដំបូងក្នុង Subclass Constructor ជានិច្ច។',
      'Method Overriding៖ Child សរសេរ Method ដូចឈ្មោះ Parent ដើម្បីកែឥរិយាបថ (អាចហៅ `super.method()` ជួយ)។',
      'ក្រុមហ៊ុននិយម "Composition over Inheritance" — កុំប្រើ extends ជ្រៅលើស ២–៣ ជាន់!'
    ],
    code: {
      js: {
        lines: [
          { code: 'class BaseUser {', noteKm: 'Parent Class ផ្ទុកអ្វីដែល User គ្រប់ប្រភេទមានដូចគ្នា។' },
          { code: '  constructor(id, email) { this.id = id; this.email = email; }', noteKm: 'Fields រួម៖ id និង email។' },
          { code: '  canDeleteAnyPost() { return false; }', noteKm: 'ឥរិយាបថលំនាំដើម (User ធម្មតាមិនអាចលុប Post គេទេ)។' },
          { code: '}', noteKm: 'បិទ Parent Class។' },
          { code: 'class AdminUser extends BaseUser {', noteKm: 'AdminUser "IS-A" BaseUser ដូច្នេះស្នង id, email មកដោយស្វ័យប្រវត្តិ។' },
          { code: '  constructor(id, email, level) { super(id, email); this.level = level; }', noteKm: 'ហៅ super(id, email) មុនប្រើ this.level ជានិច្ច!' },
          { code: '  canDeleteAnyPost() { return true; } // Override', noteKm: 'កែ Method មេឱ្យ Admin មានសិទ្ធិលុបបាន។' }
        ]
      },
      java: {
        lines: [
          { code: 'public class BaseEntity {', noteKm: 'BaseEntity ជាលំនាំពិតក្នុង Spring Boot / JPA Backend។' },
          { code: '  protected Long id; protected LocalDateTime createdAt;', noteKm: 'protected អនុញ្ញាតឱ្យ Subclass ប្រើបាន។' },
          { code: '  public BaseEntity(Long id) { this.id = id; this.createdAt = LocalDateTime.now(); }', noteKm: 'កំណត់ id និងម៉ោងបង្កើតស្វ័យប្រវត្តិ។' },
          { code: '}', noteKm: 'បិទ Parent Class។' },
          { code: 'public class Order extends BaseEntity {', noteKm: 'Order ស្នង id & createdAt ពី BaseEntity (មិនសរសេរស្ទួន)។' },
          { code: '  private double total;', noteKm: 'Field ផ្ទាល់របស់ Order។' },
          { code: '  public Order(Long id, double total) { super(id); this.total = total; }', noteKm: 'super(id) ហៅ Constructor របស់ BaseEntity។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'ប្រើ Inheritance តែពេល "IS-A" — ប្រើ Composition ពេល "HAS-A"',
      bad: {
        js: `// ខុសគំនិត! Order មិនមែនជា EmailSender ទេ (ហាម extends ដើម្បីខ្ចី method!)
class OrderService extends EmailSender {
  placeOrder() { this.sendEmail(); }
}`,
        java: `// Bad: Inheritance overuse
class OrderService extends MySqlDatabaseConnection { ... }`,
        whyBadKm: 'បើថ្ងៃក្រោយ OrderService ត្រូវការទាំង EmailSender និង SmsSender តើ extends ទាំងពីរម៉េចបាន? (Java ហាម Multiple Class Inheritance)។'
      },
      clean: {
        js: `class OrderService {
  constructor(emailSender) { this.emailSender = emailSender; } // Composition!
  placeOrder() { this.emailSender.send(); }
}`,
        java: `public class OrderService {
  private final EmailSender emailSender; // Composition (HAS-A)
  public OrderService(EmailSender emailSender) { this.emailSender = emailSender; }
}`,
        whyCleanKm: 'Composition បត់បែនខ្ពស់ អាចបញ្ជូន MockEmailSender ពេល Test ហើយគោរពស្ថាបត្យកម្មក្រុមហ៊ុន។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'BaseEntity (`id, createdAt, updatedAt`) សម្រាប់ Database Models ទាំងអស់ និង Custom Exception classes (`AppException -> NotFoundException`)។',
      whereUsedKm: 'Spring Boot JPA Entities, Custom Exceptions, UI Base Components',
      interviewTipKm: 'ប្រសិនបើអ្នកសម្ភាសន៍សួរ "Composition vs Inheritance ខុសគ្នាដូចម្ដេច?" ចម្លើយគឺ IS-A vs HAS-A និង Flexibility។'
    },
    miniQuiz: [
      {
        q: 'ក្នុង Subclass Constructor តើ super(...) ត្រូវដាក់នៅត្រង់ណា?',
        options: ['នៅចុងក្រោយគេ', 'មុនពេលប្រើពាក្យ this ក្នុង Constructor', 'មិនបាច់ហៅក៏បាន'],
        correctIndex: 1,
        explanationKm: 'Parent state ត្រូវតែ Initialize ជាមុនទើប Child អាចប្រើ this បាន។'
      },
      {
        q: 'ករណីណាគួរប្រើ Composition ជំនួស Inheritance?',
        options: ['ពេល Car ជា Vehicle', 'ពេល CheckoutService ត្រូវការប្រើ PaymentGateway ដើម្បីទូទាត់', 'ពេល Admin ជា User'],
        correctIndex: 1,
        explanationKm: 'CheckoutService "HAS-A" PaymentGateway មិនមែន "IS-A" PaymentGateway ទេ។'
      }
    ]
  },
  {
    id: 'l2-oop-abstraction',
    level: 'L2',
    pillar: 'oop',
    titleKm: 'OOP 4/5៖ Abstraction (`interface` vs `abstract class`)',
    titleEn: 'Contracts & Decoupling Systems',
    durationMin: 12,
    difficulty: 'មធ្យម',
    painKm:
      'បើ OrderService របស់អ្នកសរសេរជាប់ជាមួយ MySQL ផ្ទាល់ (`new MySqlConnection()`) ពេលចង់ប្ដូរទៅ PostgreSQL ឬចង់សរសេរ Unit Test ដោយគ្មាន Database ពិត កម្មវិធីមិនអាចដំណើរការបានទេ!',
    mentalModelKm:
      'Abstraction ដូចជា "រន្ធដោតភ្លើងលើជញ្ជាំង"៖ អ្នកប្រើ (ទូរទស្សន៍, ឆ្នាំងសាក) គ្រាន់តែស្គាល់ Contract (រន្ធជើង ២/៣)។ អ្នកមិនបាច់ខ្វល់ថាអគ្គិសនីខាងក្រោយមកពីវារីអគ្គិសនី ឬសូឡាទេ!',
    keyRulesKm: [
      'Abstraction បង្ហាញតែ "អ្វីដែលវាធ្វើបាន (WHAT)" និងលាក់ "របៀបធ្វើខាងក្នុង (HOW)"។',
      'Interface (Java/TS)៖ កំណត់ Contract សុទ្ធ (Class អាច `implements` បានច្រើន Interfaces)។',
      'Abstract Class៖ ប្លង់មេពាក់កណ្ដាលសម្រេច អាចមាន Fields/Constructor រួម (`extends` បានតែ ១)។',
      'Repository Pattern (Service → Repository Interface ← MySQLRepo/MockRepo) ជាបេះដូងនៃ Backend ក្រុមហ៊ុន។'
    ],
    code: {
      js: {
        lines: [
          { code: '// ក្នុង JS ប្រើ Contract តាមរយៈ JSDoc ឬ Base Class throw Error', noteKm: 'JS មិនមាន keyword interface ទេ (TypeScript មាន) តែអនុវត្ត Contract ដូចគ្នា។' },
          { code: 'class UserRepository {', noteKm: 'Abstract Contract: កំណត់ថា Repository ត្រូវតែមាន findById(id)។' },
          { code: '  async findById(id) { throw new Error("Not implemented"); }', noteKm: 'បង្ខំឱ្យ Subclass សរសេរ Implementation ពិត។' },
          { code: '}', noteKm: 'បិទ Base contract។' },
          { code: 'class InMemoryUserRepo extends UserRepository {', noteKm: 'អាចដូរដាក់ MySqlUserRepo ឬ InMemoryUserRepo ពេល Test បានភ្លាម!' },
          { code: '  async findById(id) { return this.users.find(u => u.id === id); }', noteKm: 'អនុវត្ត Method តាម Contract។' }
        ]
      },
      java: {
        lines: [
          { code: 'public interface UserRepository {', noteKm: 'Interface កំណត់ Contract ស្អាត ១០០% (Spring Data JPA ប្រើរបៀបនេះ)។' },
          { code: '  Optional<User> findById(Long id);', noteKm: 'ប្រកាសតែ Signature មិនប្រាប់ថាទាញពី MySQL ឬ Redis ទេ។' },
          { code: '}', noteKm: 'បិទ Interface។' },
          { code: 'public class UserService {', noteKm: 'Service ពឹងលើ Interface មិនពឹងលើ MySQL ផ្ទាល់។' },
          { code: '  private final UserRepository repo;', noteKm: 'Dependency Injection (DI) ទទួល Interface ចូល Constructor។' },
          { code: '  public UserService(UserRepository repo) { this.repo = repo; }', noteKm: 'ពេល Unit Test អាចបោះ MockUserRepo ចូលបានងាយស្រួល!' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'Service ពឹងលើ Interface (Testable) vs ពឹងលើ DB ផ្ទាល់',
      bad: {
        js: `class UserService {
  getUser(id) {
    return mysql.query("SELECT * FROM users WHERE id = ?", [id]); // ជាប់ស្អិតនឹង MySQL!
  }
}`,
        java: `public class UserService {
  private MySqlUserRepository repo = new MySqlUserRepository(); // Test គ្មាន DB មិនបាន!
}`,
        whyBadKm: 'មិនអាច Test Business logic ដាច់ដោយឡែកពី Database ពិតបាន ហើយពិបាកដូរ Implementation។'
      },
      clean: {
        js: `class UserService {
  constructor(userRepo) { this.userRepo = userRepo; } // Contract Injection
  getUser(id) { return this.userRepo.findById(id); }
}`,
        java: `public class UserService {
  private final UserRepository userRepo; // Interface!
  public UserService(UserRepository userRepo) { this.userRepo = userRepo; }
}`,
        whyCleanKm: 'Production បោះ MySqlRepo ចូល; Automated Test បោះ Fake/InMemoryRepo ចូល — លឿន ១០០០ ដង!'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'Spring Boot Controller → Service → Repository Interface; ឬ Frontend `StorageAdapter` (LocalStorage vs Cloud API)។',
      whereUsedKm: 'Backend Service Layer, Dependency Injection, Unit Testing, Payment/Email Adapters',
      interviewTipKm: 'សំណួរ Interview ចំណាត់ថ្នាក់លេខ ១៖ "Interface និង Abstract Class ខុសគ្នាដូចម្ដេច? ប្រើមួយណានៅពេលណា?"'
    },
    miniQuiz: [
      {
        q: 'ក្នុង Java Class មួយអាច extends Abstract Class និង implements Interface បានប៉ុន្មាន?',
        options: ['extends បានច្រើន, implements បានតែ ១', 'extends បានតែ ១, implements Interface បានច្រើន', 'ទាំងពីរបានតែ ១'],
        correctIndex: 1,
        explanationKm: 'Java អនុញ្ញាតឱ្យ extends Class តែ ១ ប៉ុន្តែ implements Interfaces បានច្រើន (Multiple capabilities)។'
      },
      {
        q: 'តើ Abstraction ជួយអ្វីដល់ការសរសេរ Unit Test?',
        options: ['អាចបោះ Mock/Fake implementation ជំនួស Database ឬ Payment Gateway ពិតបាន', 'លុប Error 500 ស្វ័យប្រវត្តិ', 'មិនបាច់សរសេរ Constructor'],
        correctIndex: 0,
        explanationKm: 'ព្រោះ Service ហៅតាម Interface ដូច្នេះយើង Test Logic ដោយមិនបាច់កាត់លុយពិត ឬបើក DB ទេ។'
      }
    ]
  },
  {
    id: 'l2-oop-polymorphism',
    level: 'L2',
    pillar: 'oop',
    titleKm: 'OOP 5/5៖ Polymorphism (លុប if/else វែងៗនៅកន្លែងការងារ)',
    titleEn: 'Many Forms, One Interface',
    durationMin: 14,
    difficulty: 'មធ្យម',
    visualDemoId: 'oop-poly',
    painKm:
      'សាលាបង្រៀន `Dog.sound()` / `Cat.sound()`។ តែនៅកន្លែងការងារពិត បញ្ហាគឺមាន `if (method === "ABA") ... else if (method === "WING") ... else if (method === "VISA")` រាប់រយបន្ទាត់គ្រប់ File! រាល់ពេលបន្ថែមធនាគារថ្មី ត្រូវបើកកែ ៥ កន្លែង។',
    mentalModelKm:
      'Polymorphism មានន័យថា "ទម្រង់ច្រើន"៖ ដូចជាប៊ូតុង "Play ▶" តែមួយលើទូរស័ព្ទ — បើអ្នកចុចលើ App ចម្រៀង វាចាក់សំឡេង; បើចុចលើ App វីដេអូ វាចាក់រូបភាព។ អ្នកហៅប្រើ Interface ដូចគ្នា តែ Object នីមួយៗដឹងពីរបៀបធ្វើការរបស់ខ្លួន!',
    keyRulesKm: [
      'Compile-time Polymorphism (Overloading)៖ ឈ្មោះ Method ដូចគ្នា ខុស Parameters។',
      'Runtime Polymorphism (Overriding)៖ ហៅ `payment.pay(amount)` តាម Parent/Interface តែវារត់កូដរបស់ Subclass ពិត (Dynamic Dispatch)។',
      'Open/Closed Principle (SOLID)៖ បើកឱ្យបន្ថែម Class ថ្មី (KHQRPayment) ដោយមិនប៉ះកូដ CheckoutService ចាស់។'
    ],
    code: {
      js: {
        lines: [
          { code: 'class AbaPay { pay(amt) { return { provider: "ABA", fee: 0, total: amt }; } }', noteKm: 'ABA គ្មានថ្លៃសេវា។' },
          { code: 'class CardPay { pay(amt) { return { provider: "CARD", fee: amt * 0.025, total: amt * 1.025 }; } }', noteKm: 'Card គិតថ្លៃសេវា 2.5% — ឈ្មោះ Method pay(amt) ដូចគ្នា!' },
          { code: 'class WingPay { pay(amt) { return { provider: "WING", fee: amt * 0.01, total: amt * 1.01 }; } }', noteKm: 'Wing គិត 1% — បន្ថែមថ្មីពេលណាក៏បាន។' },
          { code: 'function checkout(paymentMethod, amount) {', noteKm: 'CheckoutService មិនខ្វល់ថាជា ABA, Card ឬ Wing ទេ!' },
          { code: '  return paymentMethod.pay(amount); // ១ បន្ទាត់ស្អាត គ្មាន if/else!', noteKm: 'Polymorphism Dispatch៖ រត់តាម Object ពិតដែលបានបញ្ជូនចូល។' },
          { code: '}' }
        ]
      },
      java: {
        lines: [
          { code: 'public interface PaymentMethod { Receipt pay(double amount); }', noteKm: 'Interface រួមតែមួយ។' },
          { code: 'public class AbaPay implements PaymentMethod { ... }', noteKm: 'Implementation ទី ១។' },
          { code: 'public class CardPay implements PaymentMethod { ... }', noteKm: 'Implementation ទី ២។' },
          { code: 'public Receipt checkout(PaymentMethod method, double amount) {', noteKm: 'Parameter ជា Interface Type PaymentMethod។' },
          { code: '  return method.pay(amount); // Dynamic Dispatch ពេល Runtime!', noteKm: 'Java ស្គាល់ដោយស្វ័យប្រវត្តិថា method ជា AbaPay ឬ CardPay ពេល Run។' },
          { code: '}' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'លុប if/else វែងអន្លាយដោយ Polymorphism',
      bad: {
        js: `function checkout(type, amt) {
  if (type === "ABA") return amt;
  else if (type === "CARD") return amt * 1.025;
  else if (type === "WING") return amt * 1.01;
  // បន្ថែម KHQR ត្រូវមកកែ Function នេះរាល់លើក!
}`,
        java: `if (type.equals("ABA")) { ... }
else if (type.equals("CARD")) { ... }
else if (type.equals("WING")) { ... }`,
        whyBadKm: 'បំពាន Open/Closed Principle — កូដកាន់តែធំ ងាយបាក់បែកពេលបន្ថែមមុខងារថ្មី។'
      },
      clean: {
        js: `const gateways = { ABA: new AbaPay(), CARD: new CardPay(), WING: new WingPay() };
function checkout(type, amt) {
  const gateway = gateways[type];
  if (!gateway) throw new Error("Unsupported payment");
  return gateway.pay(amt);
}`,
        java: `// Spring Boot injects Map<String, PaymentMethod> ដោយស្វ័យប្រវត្តិ!
public Receipt checkout(String type, double amt) {
  return gateways.get(type).pay(amt);
}`,
        whyCleanKm: 'ចង់បន្ថែម KHQR? គ្រាន់តែបង្កើត Class KhqrPay ថ្មីមួយ មិនប៉ះកូដ checkout() មួយតួអក្សរឡើយ!'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'ប្រព័ន្ធទូទាត់ (ABA/Wing/Card), ផ្ញើសារជូនដំណឹង (Email/SMS/Telegram), គណនាថ្លៃដឹកជញ្ជូន, និង Export ឯកសារ (PDF/Excel/CSV)។',
      whereUsedKm: 'Strategy Pattern, Spring Boot Bean Maps, Plugin Architectures',
      interviewTipKm: 'បើអ្នកលើកឧទាហរណ៍ Payment Gateway ឬ Notification Sender ពេលពន្យល់ Polymorphism ក្នុង Interview គេនឹងឱ្យពិន្ទុខ្ពស់ភ្លាម!'
    },
    miniQuiz: [
      {
        q: 'Runtime Polymorphism កើតឡើងតាមរយៈអ្វី?',
        options: ['Method Overriding តាម Parent/Interface reference', 'Variable renaming', 'For loop'],
        correctIndex: 0,
        explanationKm: 'Parent/Interface type ចង្អុលទៅ Subclass instance ហើយ JVM/JS រើស Method របស់ Subclass ពិតពេល Run។'
      },
      {
        q: 'តើ Polymorphism ជួយអ្វីដល់ Codebase ធំៗនៅក្រុមហ៊ុន?',
        options: ['កាត់បន្ថយ if/else ច្រើនកន្លែង និងងាយបន្ថែមប្រភេទថ្មីដោយមិនប៉ះកូដចាស់', 'បង្កើនទំហំ File', 'ជំនួស SQL JOIN'],
        correctIndex: 0,
        explanationKm: 'វាជាមូលដ្ឋាននៃ Strategy Pattern និង Open/Closed Principle។'
      }
    ]
  },

  // ================= LEVEL 3: 80/20 DSA =================
  {
    id: 'l3-dsa-bigo',
    level: 'L3',
    pillar: 'dsa',
    titleKm: 'DSA 1/5៖ Big-O Complexity (ហេតុអ្វីកូដយឺតពេល Data ច្រើន?)',
    titleEn: 'Time & Space Complexity Analysis',
    durationMin: 12,
    difficulty: 'មធ្យម',
    visualDemoId: 'dsa-bigo',
    painKm:
      'កូដអ្នក Test លើកុំព្យូទ័រជាមួយទិន្នន័យ ១០ ជួររត់ភ្លាម ០.១ms។ តែពេលដាក់ឱ្យភ្ញៀវប្រើពិតមាន ៥០,០០០ ជួរ ស្រាប់តែ Server គាំង ១០ វិនាទី! — ព្រោះអ្នកមិនបានគិតពី Big-O។',
    mentalModelKm:
      'Big-O មិនមែនវាស់ជាវិនាទីទេ តែវាស់ "តើចំនួនជំហានកើនឡើងលឿនប៉ុណ្ណា ពេលទិន្នន័យ ($n$) កើនធំ?"៖ $O(1)$ ដូចបើកទំព័រដឹងលេខស្រាប់; $O(\\log n)$ ដូចបើកវចនានុក្រមពាក់កណ្ដាល; $O(n)$ ដូចរកឈ្មោះម្ដងមួយជួរ; $O(n^2)$ ដូចឱ្យមនុស្ស $n$ នាក់ចាប់ដៃគ្នាគ្រប់គូ!',
    keyRulesKm: [
      'O(1) Constant៖ ចូលតាម Index ឬ HashMap lookup — ទោះមាន 1 លានធាតុក៏លឿនដដែល។',
      'O(log n) Logarithmic៖ កាត់បញ្ហាពាក់កណ្ដាលរាល់ជំហាន (Binary Search, B-Tree Index)។',
      'O(n) Linear៖ ដើរ Loop ១ ជុំ — ល្អ និងប្រើច្រើនបំផុត។',
      'O(n²) Quadratic៖ Loop ២ ជាន់ត្រួតលើគ្នា (ឬ .find() ក្នុង .map()) — គ្រោះថ្នាក់ពេល n > 5,000!'
    ],
    code: {
      js: {
        lines: [
          { code: '// ❌ O(n²): 10,000 orders × 5,000 users = 50,000,000 steps!', noteKm: '.find() ខាងក្នុង .map() គឺ Nested Loop លួចលាក់!' },
          { code: 'const slow = orders.map(o => ({ ...o, user: users.find(u => u.id === o.userId) }));', noteKm: 'បង្កឱ្យ API Timeout ឬ Browser Freeze។' },
          { code: '// ✅ O(n + m): បង្កើត Map ទុកជាមុន រួចទាញក្នុង O(1)', noteKm: 'ប្ដូរពី 50 លានជំហាន មកត្រឹម 15,000 ជំហាន!' },
          { code: 'const userMap = new Map(users.map(u => [u.id, u]));', noteKm: 'ចំណាយ O(m) ដើម្បីរៀបចំ HashMap ម្ដងគត់។' },
          { code: 'const fast = orders.map(o => ({ ...o, user: userMap.get(o.userId) }));', noteKm: 'userMap.get() ប្រើពេល O(1) — រត់លឿនរាប់ពាន់ដង!' }
        ]
      },
      java: {
        lines: [
          { code: '// ❌ O(n²): Nested loop ផ្គូផ្គង Order និង User', noteKm: 'គ្រោះថ្នាក់ពេល Production មានទិន្នន័យធំ។' },
          { code: 'for (Order o : orders) { for (User u : users) { if (u.id == o.userId) ... } }', noteKm: 'រត់យឺតខ្លាំង។' },
          { code: '// ✅ O(n): ប្រើ HashMap<Long, User>', noteKm: 'Standard optimization ក្នុង Backend Java។' },
          { code: 'Map<Long, User> userMap = users.stream().collect(Collectors.toMap(User::getId, u -> u));', noteKm: 'បង្កើត HashMap ម្ដងគត់។' },
          { code: 'for (Order o : orders) { User u = userMap.get(o.getUserId()); }', noteKm: 'Lookup O(1) រត់រួចក្នុងប៉ុន្មាន milliseconds!' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'លុប Nested Loop O(n²) មក O(n)',
      bad: {
        js: `// រកធាតុស្ទួនដោយ Loop ២ ជាន់ O(n²)
for (let i = 0; i < arr.length; i++)
  for (let j = i + 1; j < arr.length; j++)
    if (arr[i] === arr[j]) return true;`,
        java: `for (int i = 0; i < arr.length; i++)
  for (int j = i + 1; j < arr.length; j++)
    if (arr[i] == arr[j]) return true;`,
        whyBadKm: 'ពេល arr មាន 100,000 ធាតុ វាប្រៀបធៀបជិត ៥ ពាន់លានដង!'
      },
      clean: {
        js: `// ប្រើ Set ក្នុង O(n)
const hasDuplicate = new Set(arr).size !== arr.length;`,
        java: `Set<Integer> seen = new HashSet<>();
for (int x : arr) if (!seen.add(x)) return true;`,
        whyCleanKm: 'រត់ត្រឹម ១ ជុំ O(n) — លឿនអស្ចារ្យ និងកូដខ្លីស្អាត។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'កែ API Report ដែលយឺត ៨ វិនាទី មកត្រឹម ៥០ms ដោយគ្រាន់តែដូរ `.find()` ក្នុង Loop មកប្រើ `Map`។',
      whereUsedKm: 'Backend Data Merging, Frontend Table Rendering, SQL Query Optimization',
      interviewTipKm: 'គ្រប់ពេលសរសេរដំណោះស្រាយ Coding Interview ត្រូវប្រាប់ Time & Space Complexity (ឧ. "O(n) time, O(n) space") ដោយមិនបាច់ចាំគេសួរ!'
    },
    miniQuiz: [
      {
        q: 'ប្រសិនបើ n = 10,000 តើ O(n²) ត្រូវការប្រតិបត្តិការប្រហែលប៉ុន្មាន?',
        options: ['10,000', '100,000,000 (១០០ លាន)', '14'],
        correctIndex: 1,
        explanationKm: '10,000 × 10,000 = 100 លានប្រតិបត្តិការ។'
      },
      {
        q: 'តើ .find() នៅខាងក្នុង .map() មាន Time Complexity ប៉ុន្មាន?',
        options: ['O(1)', 'O(n)', 'O(n²)'],
        correctIndex: 2,
        explanationKm: 'find() ខ្លួនឯងជា O(n) ពេលដាក់ក្នុង map() ក្លាយជា O(n²)។'
      }
    ]
  },
  {
    id: 'l3-dsa-hashmap',
    level: 'L3',
    pillar: 'dsa',
    titleKm: 'DSA 2/5៖ HashMap & HashSet ($O(1)$ Lookup លេខ ១ នៅក្រុមហ៊ុន)',
    titleEn: 'Key-Value Indexing & Two Sum',
    durationMin: 13,
    difficulty: 'មធ្យម',
    visualDemoId: 'dsa-hashmap',
    painKm:
      'ចង់ឆែកថា User ចុច Like រួចឬនៅ, រាប់ចំនួនទំនិញ, ឬរកគូលេខបូកគ្នាស្មើ target — បើដើររកក្នុង Array ម្ដង ១ រាល់លើក ប្រព័ន្ធនឹងយឺតខ្លាំង។',
    mentalModelKm:
      'HashMap ដូចជា "ទូដាក់ស្បែកជើងមានលេខកូដ"៖ Hash Function បំប្លែងឈ្មោះ (ឧ. `"aba"`) ទៅជាលេខថតទូភ្លាមៗ (ឧ. Bucket #3) ដូច្នេះអ្នកបើកចំថតនោះយកបានក្នុង ១ ជំហាន $O(1)$ មិនបាច់រកពីថតទី ១ ទេ!',
    keyRulesKm: [
      'Map/HashMap ផ្ទុក Key → Value ស្វែងរក បន្ថែម លុប ជាមធ្យម O(1)។',
      'Set/HashSet ផ្ទុកតម្លៃមិនស្ទួន (Unique) — ល្អបំផុតសម្រាប់ Deduplicate និងឆែក has(x)។',
      'Pattern សំខាន់ ៣៖ (1) Frequency Counter, (2) Fast Lookup Index, (3) Complement Search (Two Sum)។'
    ],
    code: {
      js: {
        lines: [
          { code: 'function twoSum(nums, target) {', noteKm: 'រក Index ២ ដែលបូកគ្នាស្មើ target ក្នុង O(n)។' },
          { code: '  const seen = new Map(); // រក្សាទុក តម្លៃ -> index', noteKm: 'Key = លេខដែលធ្លាប់ជួប, Value = index របស់វា។' },
          { code: '  for (let i = 0; i < nums.length; i++) {', noteKm: 'ដើរតែ ១ ជុំគត់!' },
          { code: '    const need = target - nums[i];', noteKm: 'គណនាតម្លៃដែលយើងត្រូវការបន្ថែម។' },
          { code: '    if (seen.has(need)) return [seen.get(need), i];', noteKm: 'ឆែក Map ក្នុង O(1)៖ បើធ្លាប់ឃើញ need ហើយ ត្រឡប់ចម្លើយភ្លាម!' },
          { code: '    seen.set(nums[i], i); // ដាក់ចូលក្រោយពេលឆែករួច', noteKm: 'ចងចាំលេខបច្ចុប្បន្នទុកឱ្យជុំក្រោយៗរក។' },
          { code: '  } return []; }', noteKm: 'O(n) time, O(n) space — គ្មាន Nested loop!' }
        ]
      },
      java: {
        lines: [
          { code: 'public int[] twoSum(int[] nums, int target) {', noteKm: 'Java Interview Classic #1។' },
          { code: '  Map<Integer, Integer> seen = new HashMap<>();', noteKm: 'ប្រើ HashMap<តម្លៃ, index>។' },
          { code: '  for (int i = 0; i < nums.length; i++) {', noteKm: 'Loop ១ ជុំ O(n)។' },
          { code: '    int need = target - nums[i];', noteKm: 'រក Complement។' },
          { code: '    if (seen.containsKey(need)) return new int[]{ seen.get(need), i };', noteKm: 'Lookup O(1)។' },
          { code: '    seen.put(nums[i], i);', noteKm: 'ដាក់ចូល Map ក្រោយឆែករួច។' },
          { code: '  } return new int[]{}; }', noteKm: 'ប្រើប្រចាំក្នុង Interview និង Backend indexing។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'Brute Force O(n²) vs HashMap O(n)',
      bad: {
        js: `for (let i = 0; i < nums.length; i++)
  for (let j = i + 1; j < nums.length; j++)
    if (nums[i] + nums[j] === target) return [i, j];`,
        java: `for (int i = 0; i < nums.length; i++)
  for (int j = i + 1; j < nums.length; j++)
    if (nums[i] + nums[j] == target) return new int[]{i, j};`,
        whyBadKm: 'Time O(n²) — បរាជ័យលើទិន្នន័យធំ ឬ Coding Test។'
      },
      clean: {
        js: `const seen = new Map();
for (let i = 0; i < nums.length; i++) {
  if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
  seen.set(nums[i], i);
}`,
        java: `Map<Integer, Integer> seen = new HashMap<>();
for (int i = 0; i < nums.length; i++) {
  if (seen.containsKey(target - nums[i])) return new int[]{seen.get(target - nums[i]), i};
  seen.put(nums[i], i);
}`,
        whyCleanKm: 'លឿន O(n) ដោយប្ដូរ Memory បន្តិច (Space O(n)) ដើម្បីទិញល្បឿន!'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'In-memory Caching, Grouping records by category, Checking permissions Set, Rate limiting per IP address។',
      whereUsedKm: 'API Caching, Data Aggregation, Deduplication, Interview Two-Sum/Group-Anagrams',
      interviewTipKm: 'ពេលជាប់បញ្ហា O(n²) ក្នុង Interview សួរខ្លួនឯងមុនគេថា៖ "តើខ្ញុំអាចប្រើ HashMap ឬ HashSet ចងចាំអ្វីទុកបានទេ?"'
    },
    miniQuiz: [
      {
        q: 'ហេតុអ្វី Two Sum ត្រូវឆែក seen.has(need) មុនពេល seen.set(nums[i], i)?',
        options: ['ដើម្បីកុំឱ្យប្រើធាតុដដែល ២ ដង (ឧ. 3 + 3 = 6 លើ index 0 តែមួយ)', 'ដើម្បីឱ្យ Map ទទេ', 'ព្រោះ JS តម្រូវ'],
        correctIndex: 0,
        explanationKm: 'បើដាក់មុន ហើយ target = 6, nums[0] = 3 វានឹងរកឃើញខ្លួនឯងនៅ index 0។'
      },
      {
        q: 'ពេលចង់លុបលេខស្ទួនចេញពី Array តើ Structure ណាលឿន និងខ្លីបំផុត?',
        options: ['Set / HashSet', 'Stack', 'Linked List'],
        correctIndex: 0,
        explanationKm: 'Set រក្សាទុកតែតម្លៃ Unique ក្នុង O(n) សរុប។'
      }
    ]
  },
  {
    id: 'l3-dsa-stack-queue',
    level: 'L3',
    pillar: 'dsa',
    titleKm: 'DSA 3/5៖ Stack (LIFO) & Queue (FIFO)',
    titleEn: 'Order-Controlled Structures & Call Stack',
    durationMin: 12,
    difficulty: 'មធ្យម',
    visualDemoId: 'dsa-stack-queue',
    painKm:
      'ហេតុអ្វីមាន Error `StackOverflowError`? មុខងារ Undo (`Ctrl+Z`) ធ្វើម៉េច? ហើយប្រព័ន្ធដំណើរការការកុម្ម៉ង់តាមលំដាប់មុនក្រោយយ៉ាងដូចម្ដេច?',
    mentalModelKm:
      '**Stack (LIFO)** ដូចគំនរចានលាងរួច៖ ចានដាក់លើគេចុងក្រោយ ត្រូវយកប្រើមុនគេ (`push/pop`)។ **Queue (FIFO)** ដូចជួរទិញកាហ្វេ៖ អ្នកមកដល់មុន ទទួលកាហ្វេមុន (`enqueue/dequeue`)។',
    keyRulesKm: [
      'Stack = LIFO (Last-In, First-Out): push, pop, peek ក្នុង O(1)។',
      'Call Stack៖ រាល់ពេលហៅ Function វា push ចូល Stack; ពេល return វា pop ចេញ (Recursion គ្មាន Base Case បង្ក StackOverflow!)។',
      'Queue = FIFO (First-In, First-Out): ប្រើសម្រាប់ Job Queue, Order Processing, BFS។',
      'ក្នុង JS array.shift() ជា O(n) — បើ Queue ធំប្រើ Index pointer ឬ Linked Queue។'
    ],
    code: {
      js: {
        lines: [
          { code: 'function isValidBrackets(s) {', noteKm: 'លំហាត់ Stack ល្បីបំផុត៖ ឆែក ({[]}) ត្រឹមត្រូវ។' },
          { code: '  const stack = []; const pairs = { ")": "(", "]": "[", "}": "{" };', noteKm: 'បង្កើត Stack និងតារាងគូវង់ក្រចក។' },
          { code: '  for (const ch of s) {', noteKm: 'អានម្ដង ១ តួអក្សរ។' },
          { code: '    if ("([{".includes(ch)) stack.push(ch);', noteKm: 'បើជាតួបើក ដាក់ចូលលើកំពូល Stack។' },
          { code: '    else if (stack.pop() !== pairs[ch]) return false;', noteKm: 'បើជាតួបិទ ទាញកំពូល Stack មកផ្ទៀង — បើខុសគូគឺខូច!' },
          { code: '  } return stack.length === 0; }', noteKm: 'ចប់ Loop Stack ត្រូវតែទទេ (គ្មានតួបើកសល់)។' }
        ]
      },
      java: {
        lines: [
          { code: 'Deque<Character> stack = new ArrayDeque<>();', noteKm: 'ក្នុង Java ប្រើ ArrayDeque លឿន និងទំនើបជាង Stack class ចាស់។' },
          { code: 'stack.push(\'(\'); char top = stack.pop();', noteKm: 'push/pop ក្នុង O(1)។' },
          { code: 'Queue<String> jobQueue = new ArrayDeque<>();', noteKm: 'ArrayDeque ក៏ប្រើជា Queue (FIFO) បានល្អបំផុតដែរ។' },
          { code: 'jobQueue.offer("SendEmail#1"); String next = jobQueue.poll();', noteKm: 'offer = ចូលជួរ, poll = ទាញអ្នកមុនគេចេញ។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'Recursion គ្មាន Base Case (Stack Overflow) vs មាន Base Case',
      bad: {
        js: `function countdown(n) {
  console.log(n);
  countdown(n - 1); // ភ្លេចឈប់ -> Maximum call stack size exceeded!
}`,
        java: `void countdown(int n) {
  countdown(n - 1); // StackOverflowError!
}`,
        whyBadKm: 'Function ហៅខ្លួនឯងគ្មានទីបញ្ចប់ ធ្វើឱ្យ Call Stack ពេញភ្លាម។'
      },
      clean: {
        js: `function countdown(n) {
  if (n <= 0) return; // Base Case ឈប់!
  console.log(n);
  countdown(n - 1);
}`,
        java: `void countdown(int n) {
  if (n <= 0) return; // Base Case!
  countdown(n - 1);
}`,
        whyCleanKm: 'មាន Base Case ច្បាស់លាស់ ធ្វើឱ្យ Stack pop ត្រឡប់មកវិញដោយសុវត្ថិភាព។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'Undo/Redo history ក្នុង Editor, Browser Back/Forward, Email/Notification Background Queue (RabbitMQ/BullMQ/Redis Queue)។',
      whereUsedKm: 'Editors, Async Job Queues, Parsers, Call Stack Debugging',
      interviewTipKm: 'ក្នុង Java Interview ប្រាប់ថាគួរប្រើ `ArrayDeque` ជំនួស `java.util.Stack` ព្រោះមិនជាប់ synchronized overhead។'
    },
    miniQuiz: [
      {
        q: 'ប្រសិនបើដាក់ 1, 2, 3 ចូល Stack តាមលំដាប់ ហើយ pop() ម្ដង តើបានលេខប៉ុន្មាន?',
        options: ['1', '2', '3'],
        correctIndex: 2,
        explanationKm: 'Stack ជា LIFO៖ 3 ចូលក្រោយគេ ទើប pop() ចេញមុនគេ។'
      },
      {
        q: 'ម៉ាស៊ីនព្រីនឯកសារ ឬប្រព័ន្ធដំណើរការការកុម្ម៉ង់តាមលំដាប់មុនក្រោយ គួរប្រើ Structure ណា?',
        options: ['Stack', 'Queue (FIFO)', 'HashSet'],
        correctIndex: 1,
        explanationKm: 'Queue (FIFO) ធានាថាអ្នកផ្ញើមុន ត្រូវបានព្រីន ឬដោះស្រាយមុន។'
      }
    ]
  },
  {
    id: 'l3-dsa-linkedlist-tree',
    level: 'L3',
    pillar: 'dsa',
    titleKm: 'DSA 4/5៖ Linked List & Trees (ហេតុអ្វី Database មាន Index?)',
    titleEn: 'Node Pointers, Trees & B-Tree Index',
    durationMin: 13,
    difficulty: 'មធ្យម',
    painKm:
      'ពេលរៀន Linked List និង Tree នៅសាលា ច្រើនឆ្ងល់ថា "មាន Array ហើយ យក Node -> next និង Root -> left/right ទៅធ្វើអី?" — ការពិត DOM HTML, Category Menu និង Database Index សុទ្ធតែជា Tree!',
    mentalModelKm:
      '**Linked List** ដូចរទេះភ្លើងតភ្ជាប់គ្នាដោយទំពក់ (`next`)។ **Tree** ដូចមែកឈើ ឬ Folder កុំព្យូទ័រ (`Root → Subfolders`)។ **Binary Search Tree (BST)** ដាក់លេខតូចខាងឆ្វេង ធំខាងស្ដាំ ធ្វើឱ្យរកឃើញលឿន!',
    keyRulesKm: [
      'Linked List: Node = { value, next }។ Insert/Delete នៅក្បាល O(1) តែរកតាម Index O(n)។',
      'Two Pointers (Slow & Fast): វិធីដ៏ឆ្លាតវៃសម្រាប់រកចំណុចកណ្ដាល ឬរកវដ្ដ (Cycle) ក្នុង Linked List។',
      'Tree Traversal: DFS (ចុះឱ្យជ្រៅសិន — Recursion/Stack) vs BFS (ដើរតាមជាន់ — Queue)។',
      'Database B-Tree Index ប្រើគំនិត Balanced Tree ដើម្បីស្វែងរកក្នុង O(log n) ជំនួសឱ្យ Full Table Scan O(n)។'
    ],
    code: {
      js: {
        lines: [
          { code: 'class ListNode { constructor(val, next = null) { this.val = val; this.next = next; } }', noteKm: 'Node នីមួយៗផ្ទុកតម្លៃ និង Pointer ទៅ Node បន្ទាប់។' },
          { code: 'function reverseList(head) {', noteKm: 'សំណួរ Interview ល្បី៖ ត្រឡប់ទិស Linked List ដោយប្រើ 3 Pointers។' },
          { code: '  let prev = null, curr = head;', noteKm: 'prev ចង្អុលទៅក្រោយ, curr កំពុងឈរ។' },
          { code: '  while (curr) {', noteKm: 'ដើររហូតដល់ចុង List (null)។' },
          { code: '    const next = curr.next; curr.next = prev; prev = curr; curr = next;', noteKm: 'រក្សាទុក next សិន បង្វែរព្រួញទៅ prev រួចរំកិលទៅមុខ។' },
          { code: '  } return prev; }', noteKm: 'prev ក្លាយជាក្បាលថ្មី (Head) ក្នុង O(n) time, O(1) space!' }
        ]
      },
      java: {
        lines: [
          { code: 'class TreeNode { int val; TreeNode left, right; }', noteKm: 'Binary Tree Node មានកូនឆ្វេង (តូចជាង) និងស្ដាំ (ធំជាង)។' },
          { code: 'boolean searchBST(TreeNode root, int target) {', noteKm: 'ស្វែងរកក្នុង Binary Search Tree។' },
          { code: '  if (root == null) return false;', noteKm: 'Base case: អស់ផ្លូវ រកមិនឃើញ។' },
          { code: '  if (root.val == target) return true;', noteKm: 'ជួបតម្លៃត្រូវ!។' },
          { code: '  return target < root.val ? searchBST(root.left, target) : searchBST(root.right, target);', noteKm: 'បោះចោលពាក់កណ្ដាល Tree រៀងរាល់ជំហាន — O(log n)!' },
          { code: '}' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'Database Query គ្មាន Index O(n) vs មាន B-Tree Index O(log n)',
      bad: {
        js: `// រក Category ជាន់ជ្រៅដោយ Hardcode loop ៣ ជាន់
for (const c1 of cats) for (const c2 of c1.children) ...`,
        java: `-- SQL គ្មាន Index លើ email: ត្រូវអានគ្រប់ 1,000,000 Rows!
SELECT * FROM users WHERE email = 'sok@mail.com';`,
        whyBadKm: 'Hardcode loop ប្រើមិនបានបើ Tree មានជម្រៅមិនទៀង; SQL គ្មាន Index ធ្វើឱ្យ DB យឺតខ្លាំង។'
      },
      clean: {
        js: `// DFS Recursion ដើរបានគ្រប់ជម្រៅនៃ Category Tree!
function findCategory(node, id) {
  if (node.id === id) return node;
  for (const child of node.children || []) {
    const found = findCategory(child, id);
    if (found) return found;
  }
  return null;
}`,
        java: `-- ដាក់ B-Tree Index លើ email ធ្វើឱ្យស្វែងរក O(log n)!
CREATE INDEX idx_users_email ON users(email);`,
        whyCleanKm: 'DFS ដោះស្រាយ Nested Category/Menu គ្រប់ជម្រៅ; B-Tree Index ជាមូលដ្ឋាននៃ Database រហ័ស។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'HTML DOM Tree, Nested E-Commerce Category Tree, Comment Reply Threads, និង Database B-Tree Indexes។',
      whereUsedKm: 'DOM Manipulation, Category Menus, SQL Indexing, Interview LinkedList/Tree',
      interviewTipKm: 'ត្រូវដឹងថា BFS (ប្រើ Queue) រកផ្លូវខ្លីបំផុតតាមជាន់, DFS (ប្រើ Recursion/Stack) ដើរចុះជ្រៅ។'
    },
    miniQuiz: [
      {
        q: 'ក្នុង Linked List ហេតុអ្វីត្រូវរក្សា const next = curr.next មុនពេលកែ curr.next = prev?',
        options: ['ដើម្បីកុំឱ្យបាត់ផ្លូវទៅ Node បន្ទាប់ក្នុង Memory', 'ដើម្បីឱ្យ Node ធំជាងមុន', 'មិនចាំបាច់ទេ'],
        correctIndex: 0,
        explanationKm: 'បើប្ដូរ curr.next មុន អ្នកនឹងបាត់ Reference ទៅ Node បន្ទាប់ភ្លាម!'
      },
      {
        q: 'តើ Tree Traversal បែបណាដែលប្រើ Queue ដើម្បីដើរម្ដង ១ ជាន់ (Level-order)?',
        options: ['DFS', 'BFS (Breadth-First Search)', 'Binary Search'],
        correctIndex: 1,
        explanationKm: 'BFS ប្រើ Queue (FIFO) ដើម្បីពិនិត្យជាន់លើឱ្យអស់មុនចុះជាន់ក្រោម។'
      }
    ]
  },
  {
    id: 'l3-dsa-search-sort',
    level: 'L3',
    pillar: 'dsa',
    titleKm: 'DSA 5/5៖ Binary Search, Sorting & 5 Interview Patterns',
    titleEn: 'Fast Searching & Coding Patterns',
    durationMin: 14,
    difficulty: 'មធ្យម',
    visualDemoId: 'dsa-binary-search',
    painKm:
      'បើមានឈ្មោះ ១ លាននាក់ដែលតម្រៀបរួចហើយ ការរកម្ដង ១ ពីដើមដល់ចប់ត្រូវការ ១ លានជំហាន។ តែបើចេះ Binary Search ត្រូវការតែ ២០ ជំហានគត់!',
    mentalModelKm:
      'ដូចលេងហ្គេមទាយលេខពី 1 ដល់ 100៖ បើអ្នកទាយ 50 ហើយគេប្រាប់ថា "ធំជាងនេះ" អ្នកបោះចោលលេខ 1–50 ភ្លាម! រាល់ ១ ជំហាន កាត់ជម្រើសចោលពាក់កណ្ដាល ($O(\\log n)$)។',
    keyRulesKm: [
      'Binary Search ប្រើបានលុះត្រាតែទិន្នន័យតម្រៀបរួច (Sorted) — Time O(log n)។',
      'ប្រយ័ត្ន Infinite Loop៖ ត្រូវប្រើ left = mid + 1 និង right = mid - 1។',
      'Built-in Sort (JS `.sort((a,b) => a - b)` / Java `Arrays.sort`) ប្រើ Timsort/Quicksort $O(n \\log n)$ — ចំណាំ JS `.sort()` ទទេតម្រៀបតាមអក្សរ (`[10, 2]` -> `[10, 2]`)!',
      '5 Patterns ស្នូល៖ HashMap Lookup, Two Pointers, Sliding Window, Stack LIFO, Binary Search។'
    ],
    code: {
      js: {
        lines: [
          { code: 'function binarySearch(nums, target) {', noteKm: 'nums ត្រូវតែ Sorted ជាមុន!' },
          { code: '  let left = 0, right = nums.length - 1;', noteKm: 'កំណត់ព្រំដែនឆ្វេង និងស្ដាំ។' },
          { code: '  while (left <= right) {', noteKm: 'រត់ដរាបណាព្រំដែននៅមានធាតុ (>= 1 ធាតុ)។' },
          { code: '    const mid = left + Math.floor((right - left) / 2);', noteKm: 'រក Index កណ្ដាល (ការពារ Integer Overflow ផង)។' },
          { code: '    if (nums[mid] === target) return mid;', noteKm: 'រកឃើញហើយ! ត្រឡប់ Index។' },
          { code: '    if (nums[mid] < target) left = mid + 1; else right = mid - 1;', noteKm: 'បោះចោលពាក់កណ្ដាលឆ្វេង ឬពាក់កណ្ដាលស្ដាំ។' },
          { code: '  } return -1; }', noteKm: 'រកមិនឃើញត្រឡប់ -1។' }
        ]
      },
      java: {
        lines: [
          { code: 'public int binarySearch(int[] nums, int target) {', noteKm: 'Java Binary Search O(log n)។' },
          { code: '  int left = 0, right = nums.length - 1;', noteKm: 'ព្រំដែនស្វែងរក។' },
          { code: '  while (left <= right) {', noteKm: 'បន្តស្វែងរកដល់ left ឆ្លងផុត right។' },
          { code: '    int mid = left + (right - left) / 2;', noteKm: 'រូបមន្តសុវត្ថិភាព (avoid int overflow លើ 2 ពាន់លាន)។' },
          { code: '    if (nums[mid] == target) return mid;', noteKm: 'ឃើញ target។' },
          { code: '    if (nums[mid] < target) left = mid + 1; else right = mid - 1;', noteKm: 'រំកិលព្រំដែន +1 ឬ -1។' },
          { code: '  } return -1; }', noteKm: 'Java មាន Arrays.binarySearch() ស្រាប់ផងដែរ។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'អន្ទាក់ JS Array.sort() លើលេខ!',
      bad: {
        js: `[10, 2, 30, 5].sort(); // ចេញ [10, 2, 30, 5] ព្រោះ sort តាម Alphabet ("10" < "2")!`,
        java: `// Linear scan លើ Sorted array 1M ធាតុ
for (int i = 0; i < nums.length; i++) if (nums[i] == target) return i;`,
        whyBadKm: 'JS .sort() ដោយគ្មាន Comparator បំប្លែងលេខទៅជា String ហើយតម្រៀបខុសអស់!'
      },
      clean: {
        js: `[...[10, 2, 30, 5]].sort((a, b) => a - b); // [2, 5, 10, 30] ត្រឹមត្រូវ & មិន mutate!`,
        java: `int idx = Arrays.binarySearch(sortedNums, target); // O(log n)`,
        whyCleanKm: 'ផ្ដល់ Comparator (a, b) => a - b ក្នុង JS និងប្រើ Binary Search O(log n) លើទិន្នន័យតម្រៀប។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'តម្រៀបផលិតផលតាមតម្លៃទាប→ខ្ពស់, ស្វែងរកក្នុង Log timestamps, និង `git bisect` (ប្រើ Binary Search រក Commit ដែលបង្ក Bug!)។',
      whereUsedKm: 'Product Sorting, Pagination/Seek, Git Bisect, Coding Interviews',
      interviewTipKm: 'ក្នុង JS Interview កុំភ្លេច `(a, b) => a - b` ពេលតម្រៀបលេខ ហើយក្នុង Binary Search ប្រើ `left + Math.floor((right - left) / 2)`។'
    },
    miniQuiz: [
      {
        q: 'តើ [10, 2, 5].sort() ក្នុង JavaScript ត្រឡប់លទ្ធផលអ្វី?',
        options: ['[2, 5, 10]', '[10, 2, 5]', '[5, 2, 10]'],
        correctIndex: 1,
        explanationKm: 'ព្រោះ "10" ផ្ដើមដោយ "1" ដែលតូចជាង "2" តាម ASCII! ត្រូវដាក់ (a, b) => a - b។'
      },
      {
        q: 'ហេតុអ្វី Binary Search មិនអាចប្រើលើ Array [9, 2, 7, 1] ដោយផ្ទាល់បាន?',
        options: ['ព្រោះមានលេខសេស', 'ព្រោះ Array មិនទាន់ Sorted', 'ព្រោះប្រវែងខ្លីពេក'],
        correctIndex: 1,
        explanationKm: 'ទាល់តែ Array តម្រៀបតាមលំដាប់រួច ទើបការកាត់ពាក់កណ្ដាលត្រឹមត្រូវ។'
      }
    ]
  },

  // ================= LEVEL 4: WEB, API & SQL =================
  {
    id: 'l4-http-async',
    level: 'L4',
    pillar: 'webSql',
    titleKm: 'HTTP/REST API, Status Codes, JSON & Async/Await',
    titleEn: 'Frontend ↔ Backend Communication',
    durationMin: 13,
    difficulty: 'មធ្យម',
    painKm:
      'ពេលភ្ជាប់ Frontend ទៅ Backend ស្រាប់តែជាប់ Error 401, 404, CORS, ឬ `fetch()` មិនចូល `catch` ពេល Server ឆ្លើយ 500 — បើមិនយល់ HTTP & Async ទេ នឹងពិបាកធ្វើការជាមួយក្រុម API ខ្លាំង។',
    mentalModelKm:
      'HTTP ដូចជាការផ្ញើប័ណ្ណកុម្ម៉ង់នៅភោជនីយដ្ឋាន៖ **Method** (GET មើលមុខម្ហូប, POST កុម្ម៉ង់ថ្មី, PATCH កែមុខម្ហូប, DELETE លុប) + **Headers** (ប័ណ្ណសមាជិក/Token) + **Body** (JSON ទិន្នន័យ) → ផ្ទះបាយឆ្លើយ **Status Code** (200 OK, 400 កុម្ម៉ង់ខុស, 401 គ្មានប័ណ្ណ, 500 ភ្លើងដាច់ក្នុងផ្ទះបាយ)។',
    keyRulesKm: [
      '2xx = ជោគជ័យ (200 OK, 201 Created), 4xx = កំហុសខាង Client (400/401/403/404), 5xx = Server Crash (500)។',
      'fetch() មិន throw error លើ 404/500 ទេ! ត្រូវពិនិត្យ `if (!res.ok) throw new Error(...)` ជានិច្ច។',
      'ដាក់ Header `Content-Type: application/json` និង `Authorization: Bearer <token>` ពេលផ្ញើ JSON/Auth។',
      'ប្រើ `try / catch / finally` ដើម្បីបិទ Loading spinner ជានិច្ចទោះជោគជ័យឬបរាជ័យ។'
    ],
    code: {
      js: {
        lines: [
          { code: 'async function createOrder(payload, token) {', noteKm: 'Async function សម្រាប់ហៅ POST API។' },
          { code: '  try {', noteKm: 'ចាប់ Network error និង HTTP error។' },
          { code: '    const res = await fetch("/api/orders", {', noteKm: 'រង់ចាំ Response ដោយមិនឱ្យ Browser គាំង។' },
          { code: '      method: "POST",', noteKm: 'POST ប្រើសម្រាប់បង្កើត Resource ថ្មី (201 Created)។' },
          { code: '      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },', noteKm: 'ប្រាប់ Server ថា Body ជា JSON និងភ្ជាប់ JWT Token។' },
          { code: '      body: JSON.stringify(payload)', noteKm: 'បំប្លែង JS Object ទៅជា JSON String។' },
          { code: '    });', noteKm: 'ចប់ការកំណត់ Request។' },
          { code: '    if (!res.ok) throw new Error(`HTTP ${res.status}`);', noteKm: 'សំខាន់! ពិនិត្យ 4xx / 5xx ព្រោះ fetch មិន throw ខ្លួនឯងទេ។' },
          { code: '    return await res.json();', noteKm: 'ភ្លេច await ត្រង់នេះ នឹងបាន Promise ជំនួស JSON!' },
          { code: '  } catch (err) { console.error("Order failed:", err); throw err; }', noteKm: 'Log error ច្បាស់លាស់សម្រាប់ Debug។' }
        ]
      },
      java: {
        lines: [
          { code: '@PostMapping("/api/orders")', noteKm: 'Spring Boot REST Controller ទទួល POST Request។' },
          { code: 'public ResponseEntity<OrderDto> createOrder(@Valid @RequestBody CreateOrderReq req) {', noteKm: '@Valid ផ្ទៀងផ្ទាត់ Input ស្វ័យប្រវត្តិ (ឆ្លើយ 400 បើខុស)។' },
          { code: '  OrderDto created = orderService.create(req);', noteKm: 'បញ្ជូនទៅ Service Layer ដោះស្រាយ Business Logic។' },
          { code: '  return ResponseEntity.status(HttpStatus.CREATED).body(created);', noteKm: 'ត្រឡប់ 201 Created ជាមួយ JSON body ស្អាតតាមស្តង់ដារ REST។' },
          { code: '}', noteKm: 'បើរកមិនឃើញគួរប្រើ @ControllerAdvice បោះ 404 Not Found មិនមែន 500 ទេ!' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'ហៅ fetch() មិនឆែក res.ok vs ការគ្រប់គ្រង Error ពេញលេញ',
      bad: {
        js: `const res = await fetch("/api/user/999"); // Server ឆ្លើយ 404!
const data = await res.json(); // ស្មានថាជោគជ័យ ហើយ UI crash ពេលអាន data.name!`,
        java: `// ត្រឡប់ 200 OK ទោះពេលមាន Error: { "status": 200, "error": "Not found" }`,
        whyBadKm: 'Frontend ស្មានថាជោគជ័យ ធ្វើឱ្យ Error រីករាលដាលទៅកន្លែងផ្សេងទៀតពិបាក Debug។'
      },
      clean: {
        js: `const res = await fetch("/api/user/999");
if (!res.ok) throw new Error(\`Request failed: \${res.status}\`);
const data = await res.json();`,
        java: `return ResponseEntity.status(HttpStatus.NOT_FOUND).body(Map.of("message", "User not found"));`,
        whyCleanKm: 'Status Code ត្រូវតាមស្តង់ដារ HTTP ធ្វើឱ្យ Frontend និង DevTools Network Tab ដឹងភ្លាមថាខុសអ្វី។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'គ្រប់ Feature Frontend-Backend៖ Login, ទាញបញ្ជីផលិតផល, បង្កើតការកុម្ម៉ង់, Upload រូបភាព និងដោះស្រាយ CORS។',
      whereUsedKm: 'REST APIs, Axios/Fetch, Spring Boot Controllers, Postman Testing',
      interviewTipKm: 'ត្រូវចាំ Status Codes ស្នូលទាំង ៧៖ 200, 201, 400, 401, 403, 404, 500 និងភាពខុសគ្នារវាង 401 vs 403។'
    },
    miniQuiz: [
      {
        q: 'តើ HTTP 401 និង 403 ខុសគ្នាដូចម្ដេច?',
        options: ['401 = មិនទាន់ Login/Token ខុស; 403 = Login ហើយតែគ្មានសិទ្ធិ (Role)', 'ដូចគ្នា ១០០%', '401 = Server Crash'],
        correctIndex: 0,
        explanationKm: '401 Unauthorized (Authentication fail), 403 Forbidden (Authorization fail)។'
      },
      {
        q: 'បើ Server ឆ្លើយ 500 Internal Server Error តើ fetch() ចូល catch() ដោយស្វ័យប្រវត្តិទេ?',
        options: ['ចូលភ្លាម', 'មិនចូលទេ ទាល់តែយើងពិនិត្យ if (!res.ok) throw new Error(...) ដោយខ្លួនឯង', 'ចូលតែពេល POST'],
        correctIndex: 1,
        explanationKm: 'fetch() reject promise តែពេលដាច់ Network ប៉ុណ្ណោះ មិន reject លើ 4xx/5xx ទេ។'
      }
    ]
  },
  {
    id: 'l4-sql-database',
    level: 'L4',
    pillar: 'webSql',
    titleKm: 'SQL & Relational Database (CRUD, JOIN, GROUP BY & Security)',
    titleEn: 'Practical Database Queries',
    durationMin: 14,
    difficulty: 'មធ្យម',
    painKm:
      'កំហុសធំបំផុតរបស់ Junior៖ UPDATE/DELETE ភ្លេច `WHERE` លុបទិន្នន័យភ្ញៀវខ្ទេច, ត String ចូល SQL បង្ក SQL Injection, ឬសរសេរ N+1 Queries ធ្វើឱ្យ Database គាំង!',
    mentalModelKm:
      'Database ដូចជាសៀវភៅបញ្ជី Excel ដែលភ្ជាប់គ្នាដោយលេខកូដ (`Primary Key → Foreign Key`)។ `INNER JOIN` យកតែអ្នកមានគូ; `LEFT JOIN` យកតារាងឆ្វេងទាំងអស់; `INDEX` ដូចមាតិកាដើមសៀវភៅជួយបើករកទំព័រភ្លាម!',
    keyRulesKm: [
      'មុនរត់ UPDATE ឬ DELETE ត្រូវរត់ SELECT ជាមួយ WHERE ដូចគ្នាផ្ទៀងផ្ទាត់សិនជានិច្ច។',
      'ហាមត String User Input ចូល SQL! ប្រើ Parameterized Query (`?` / PreparedStatement) ការពារ SQL Injection។',
      'ប្រើ `LEFT JOIN` + `GROUP BY` ដើម្បីរាប់ចំនួន ឬបូកសរុប (ឧ. អតិថិជនម្នាក់កុម្ម៉ង់ប៉ុន្មានដង)។',
      'ដាក់ `INDEX` លើ Foreign Keys និង Columns ដែលប្រើក្នុង `WHERE` ញឹកញាប់។'
    ],
    code: {
      js: {
        lines: [
          { code: '// 1. Safe Parameterized Query (Node/MySQL2) — ការពារ SQL Injection', noteKm: 'សញ្ញា ? ញែកទិន្នន័យចេញពីកូដ SQL ដាច់។' },
          { code: 'const [rows] = await db.execute("SELECT id, name, email FROM users WHERE id = ?", [userId]);', noteKm: 'កុំប្រើ SELECT * ពេលមិនត្រូវការ password_hash!' },
          { code: '// 2. JOIN + GROUP BY សម្រាប់ Dashboard Report', noteKm: 'បង្ហាញអតិថិជនទាំងអស់ រួមទាំងចំនួន Order និងទឹកប្រាក់សរុប។' },
          { code: 'const sql = `SELECT u.id, u.name, COUNT(o.id) AS total_orders, COALESCE(SUM(o.total), 0) AS spent', noteKm: 'COALESCE(..., 0) ប្ដូរ NULL ទៅ 0 សម្រាប់អ្នកមិនទាន់ធ្លាប់ទិញ។' },
          { code: '  FROM users u LEFT JOIN orders o ON u.id = o.user_id GROUP BY u.id, u.name`;', noteKm: 'LEFT JOIN រក្សា User ទាំងអស់ ទោះគ្មាន Order សោះក៏ដោយ។' }
        ]
      },
      java: {
        lines: [
          { code: 'String sql = "SELECT id, name, email FROM users WHERE email = ?";', noteKm: 'Java JDBC PreparedStatement ការពារ SQL Injection ១០០%។' },
          { code: 'try (PreparedStatement ps = conn.prepareStatement(sql)) {', noteKm: 'try-with-resources បិទ Connection/Statement ស្វ័យប្រវត្តិ (ការពារ Memory Leak)!' },
          { code: '  ps.setString(1, email);', noteKm: 'Bind parameter ទី ១ ដោយសុវត្ថិភាព។' },
          { code: '  ResultSet rs = ps.executeQuery();', noteKm: 'ដំណើរការ Query។' },
          { code: '} // Auto-closed even if exception occurs!', noteKm: 'កុំភ្លេចបិទ Connection/Statement ពេលប្រើ JDBC!' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'SQL Injection & N+1 Query vs Safe JOIN + PreparedStatement',
      bad: {
        js: `// ❌ គ្រោះថ្នាក់ SQL Injection!
const sql = "SELECT * FROM users WHERE email = '" + email + "'";
// ❌ N+1 Query: ទាញ 100 orders រួច loop query user 100 ដង!`,
        java: `Statement st = conn.createStatement();
st.executeQuery("SELECT * FROM users WHERE email = '" + email + "'");`,
        whyBadKm: 'Hacker អាចចូល Admin ដោយ `\' OR 1=1 --` ហើយ N+1 Query ធ្វើឱ្យ DB ជាប់គាំង។'
      },
      clean: {
        js: `const [orders] = await db.execute(
  "SELECT o.id, o.total, u.name FROM orders o INNER JOIN users u ON o.user_id = u.id WHERE o.status = ?",
  ["PAID"]
);`,
        java: `PreparedStatement ps = conn.prepareStatement(
  "SELECT o.id, o.total, u.name FROM orders o INNER JOIN users u ON o.user_id = u.id WHERE o.status = ?"
);
ps.setString(1, "PAID");`,
        whyCleanKm: 'Query តែ ១ ដងទាញបានទាំង Order និង User Name ហើយមានសុវត្ថិភាព ១០០%។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'ទាញទិន្នន័យ Orders + Customer info, Dashboard Statistics, Pagination (`LIMIT/OFFSET` ឬ Keyset), និង Migration scripts។',
      whereUsedKm: 'MySQL/PostgreSQL, JDBC, Spring Data JPA, Node.js Backends',
      interviewTipKm: 'សំណួរ Interview៖ "តើ SQL Injection ការពារយ៉ាងណា? `INNER JOIN` vs `LEFT JOIN` ខុសគ្នាដូចម្ដេច? `WHERE` vs `HAVING`?"'
    },
    miniQuiz: [
      {
        q: 'ប្រសិនបើចង់បង្ហាញ "ឈ្មោះនិស្សិតទាំងអស់ និងចំនួនវិញ្ញាបនបត្រដែលគេមាន (អ្នកគ្មានសោះចេញ 0)" តើប្រើ JOIN ប្រភេទណា?',
        options: ['INNER JOIN', 'LEFT JOIN', 'CROSS JOIN'],
        correctIndex: 1,
        explanationKm: 'LEFT JOIN រក្សានិស្សិតនៅតារាងឆ្វេងទាំងអស់ ទោះមិនទាន់មាន Row ក្នុងតារាង certificates ក៏ដោយ។'
      },
      {
        q: 'ហេតុអ្វី JDBC ត្រូវប្រើ PreparedStatement ជាមួយ try-with-resources?',
        options: ['ការពារ SQL Injection និងបិទ Connection ស្វ័យប្រវត្តិមិនឱ្យ DB ពេញ', 'ប្ដូរ MySQL ទៅ MongoDB', 'កាត់បន្ថយទំហំ String'],
        correctIndex: 0,
        explanationKm: 'ការភ្លេចបិទ Connection ធ្វើឱ្យ Database Connection Pool អស់ (Too many connections error)។'
      }
    ]
  },

  // ================= LEVEL 5: WORKPLACE & INTERVIEW =================
  {
    id: 'l5-git-workflow',
    level: 'L5',
    pillar: 'gitWork',
    titleKm: 'Git & GitHub Flow (Branch, PR, Conventional Commit & Conflicts)',
    titleEn: 'Real Team Collaboration Workflow',
    durationMin: 12,
    difficulty: 'កន្លែងការងារ',
    painKm:
      'នៅសាលាធ្វើ Project ម្នាក់ឯង Push ត្រង់ចូល `main` ឬផ្ញើ Zip ឱ្យមិត្តភក្តិ។ ពេលចូលក្រុមហ៊ុន គេឱ្យបង្កើត Branch, បើក Pull Request (PR), ហើយពេលជួប `Merge Conflict` ភ័យឡើងញ័រដៃ!',
    mentalModelKm:
      'គិតថា `main` ដូចជា "សាខាហាងកំពុងលក់ឱ្យភ្ញៀវ" (ហាមប៉ះផ្ដេសផ្ដាស!)។ `Feature Branch` ដូចជា "ផ្ទះបាយសាកល្បង"។ ពេលធ្វើម្ហូបថ្មីរួច និងភ្លក្សឆ្ងាញ់ហើយ (`npm test`), សុំ Senior មកពិនិត្យ (**Pull Request / Code Review**) មុនដាក់លក់លើ `main`!',
    keyRulesKm: [
      'ហាមសរសេរកូដផ្ទាល់លើ `main` នៅក្រុមហ៊ុន — ត្រូវបង្កើត Branch ថ្មីរាល់ Feature/Bug។',
      'Run `git status` និង `git diff` មុន `git commit` ជានិច្ច (កុំឱ្យជាប់ console.log ឬ .env)។',
      'សរសេរ Conventional Commit៖ `feat:`, `fix:`, `refactor:`, `docs:`, `test:`។',
      'ដោះស្រាយ Merge Conflict៖ បើកមើល `<<<< HEAD` vs `>>>> branch`, រើសកូដត្រូវ, លុប markers, Test ម្ដងទៀត, រួច Commit។'
    ],
    code: {
      js: {
        lines: [
          { code: 'git switch main && git pull origin main', noteKm: 'ជំហាន ១៖ ទាញកូដថ្មីបំផុតពីក្រុមការងារជាមុន។' },
          { code: 'git switch -c feat/product-search', noteKm: 'ជំហាន ២៖ បង្កើត Branch ថ្មីសម្រាប់ Task របស់អ្នក។' },
          { code: 'git status && git diff', noteKm: 'ជំហាន ៣៖ ពិនិត្យកូដដែលបានកែ កុំឱ្យភ្លេច Debug logs ឬ Secret keys។' },
          { code: 'git add src/components/SearchBar.jsx', noteKm: 'ជំហាន ៤៖ Stage តែ File ដែលពាក់ព័ន្ធ (ស្អាតជាង git add . ដោយមិនមើល)។' },
          { code: 'git commit -m "feat(search): add debounce on product filter"', noteKm: 'ជំហាន ៥៖ Commit message ប្រាប់ច្បាស់ថាធ្វើអ្វី។' },
          { code: 'git push -u origin feat/product-search', noteKm: 'ជំហាន ៦៖ Push ឡើង GitHub ហើយបើក Pull Request ឱ្យក្រុម Review។' }
        ]
      },
      java: {
        lines: [
          { code: 'git switch main && git pull origin main', noteKm: 'អាប់ដេត main មុនចាប់ផ្ដើម Branch ថ្មី។' },
          { code: 'git switch -c fix/order-null-pointer', noteKm: 'ដាក់ឈ្មោះ Branch ឱ្យត្រូវប្រភេទ (feat/, fix/, refactor/)។' },
          { code: 'mvn test  # Run JUnit tests មុន Commit!', noteKm: 'ផ្ទៀងផ្ទាត់ Tests ជាប់ ១០០% កុំឱ្យធ្វើឱ្យ Pipeline ក្រុមបាក់!' },
          { code: 'git add src/main/java/com/app/OrderService.java', noteKm: 'Stage file ដែលបានកែ។' },
          { code: 'git commit -m "fix(order): guard null customer before calculating fee"', noteKm: 'Conventional Commit ស្អាតតាមស្តង់ដារ។' },
          { code: 'git push -u origin fix/order-null-pointer', noteKm: 'Push & Open Pull Request។' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'Git Habits អ្នកថ្មី vs ក្រុមហ៊ុនវិជ្ជាជីវៈ',
      bad: {
        js: `git add .
git commit -m "update"
git push origin main --force   # គ្រោះថ្នាក់បំផុត! អាចលុបកូដមិត្តរួមក្រុមអស់!`,
        java: `git commit -m "fix bug final final 2"
# ហើយ Push ទាំង .env និង target/ ឬ node_modules/ ចូល GitHub!`,
        whyBadKm: 'commit message "update" មើលមិនដឹងធ្វើអ្វី; --force លើ main អាចបំផ្លាញការងារក្រុមទាំងមូល!'
      },
      clean: {
        js: `git switch -c feat/cart-validation
git commit -m "feat(cart): prevent checkout when stock is 0"
git push -u origin feat/cart-validation`,
        java: `git switch -c fix/user-auth-401
git commit -m "fix(auth): include expiry check on JWT filter"
git push -u origin fix/user-auth-401`,
        whyCleanKm: 'History ស្អាត ងាយ Revert បើមានបញ្ហា ហើយ Code Review លើ PR ដំណើរការរលូន។'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'ធ្វើការងារជាមួយក្រុម ៣–២០ នាក់, បើក Pull Request ប្រចាំថ្ងៃ, ដោះស្រាយ Merge Conflicts និងធ្វើ Code Review។',
      whereUsedKm: 'Every Software Company (GitHub, GitLab, Bitbucket)',
      interviewTipKm: 'សំណួរពេញនិយម៖ "បើអ្នក និងមិត្តរួមក្រុមបង្កើត Merge Conflict លើ File ដូចគ្នា តើអ្នកដោះស្រាយយ៉ាងដូចម្ដេច?"'
    },
    miniQuiz: [
      {
        q: 'ហេតុអ្វីហាម Commit File `.env` ចូល GitHub?',
        options: ['ព្រោះជាប់ Secret Keys / DB Passwords ក្នុង Git History', 'ព្រោះ Git មិនស្គាល់សញ្ញា =', 'ព្រោះវាធ្វើឱ្យ App យឺត'],
        correctIndex: 0,
        explanationKm: 'Credentials ត្រូវដាក់ក្នុង .gitignore ជានិច្ច ហើយផ្ដល់តែ .env.example ប៉ុណ្ណោះ។'
      },
      {
        q: 'តើ Commit message ណាត្រឹមត្រូវតាម Conventional Commits?',
        options: ['"fixed"', '"fix(login): handle expired refresh token"', '"asdfasdf"'],
        correctIndex: 1,
        explanationKm: 'ទម្រង់ type(scope): description ជួយឱ្យក្រុមដឹងភ្លាមៗ និងបង្កើត Changelog ស្វ័យប្រវត្តិបាន។'
      }
    ]
  },
  {
    id: 'l5-debugging-tickets',
    level: 'L5',
    pillar: 'debugging',
    titleKm: 'ការអាន Error Stack Trace, DevTools & បំបែក Work-Ticket',
    titleEn: 'Systematic Debugging & Junior Workflow',
    durationMin: 13,
    difficulty: 'កន្លែងការងារ',
    painKm:
      'ពេលឃើញ Error ក្រហម ២០ បន្ទាត់ អ្នកថ្មីតែងបិទភ្នែកទាយកែ ឬ Copy ទាំងអស់ទៅសួរភ្លាម។ នៅកន្លែងការងារ Senior ចង់ឃើញអ្នកចេះ "អាន Stack Trace + ពិនិត្យ Network + កំណត់មូលហេតុពិត" មុន!',
    mentalModelKm:
      'Debugging ដូចជាគ្រូពេទ្យពិនិត្យជំងឺ៖ កុំទាយថ្នាំលេបមុនពិនិត្យ! ① **Reproduce** (ធ្វើឱ្យ Error កើតឡើងម្ដងទៀតបាន) → ② **Locate** (អាន Stack Trace រក File & Line របស់យើង) → ③ **Inspect** (មើលតម្លៃ Input/State ពិត) → ④ **Fix & Verify** (កែរួច Test ឡើងវិញ)។',
    keyRulesKm: [
      'Stack Trace អានពីលើចុះក្រោម (JS) ឬមើល "Caused by" (Java) ហើយរកបន្ទាត់ដំបូងដែលជាឈ្មោះ File កូដរបស់យើង (មិនមែន node_modules)។',
      'សម្រាប់ Frontend/API Bug៖ បើក F12 → Console Tab និង Network Tab មើល Status, Payload និង Response ជានិច្ច។',
      'ពេលទទួល Work-Ticket (Jira/Linear)៖ អាន Acceptance Criteria → ចុច Test ឱ្យយល់ Flow → បំបែកជា Sub-tasks តូចៗ → សរសេរកូដ + Test → បើក PR។'
    ],
    code: {
      js: {
        lines: [
          { code: 'TypeError: Cannot read properties of undefined (reading "price")', noteKm: 'ជំហាន ១៖ អានប្រភេទ Error (ខាងឆ្វេង .price គឺ undefined)។' },
          { code: '    at calculateTotal (src/utils/cart.js:14:28)', noteKm: 'ជំហាន ២៖ រកឃើញទីតាំងពិតប្រាកដ! File cart.js បន្ទាត់ទី 14។' },
          { code: '    at onClickCheckout (src/components/CartPage.jsx:82:19)', noteKm: 'ជំហាន ៣៖ ដឹងថា CartPage.jsx បន្ទាត់ 82 ជាអ្នកហៅ calculateTotal។' },
          { code: '// វិធី Debug: ដាក់ Breakpoint ឬ console.log({ items }) នៅ cart.js:13', noteKm: 'ជំហាន ៤៖ ពិនិត្យតម្លៃពិតមុនបន្ទាត់ 14 ដើម្បីដឹងហេតុអ្វី item ក្លាយជា undefined។' }
        ]
      },
      java: {
        lines: [
          { code: 'java.lang.NullPointerException: Cannot invoke "User.getEmail()" because "user" is null', noteKm: 'Java 17+ ប្រាប់ច្បាស់ណាស់ថា Variable "user" គឺ null!' },
          { code: '    at com.app.service.OrderService.notifyUser(OrderService.java:47)', noteKm: 'ចុចចូល OrderService.java បន្ទាត់ទី 47 ភ្លាម!' },
          { code: '    at com.app.controller.OrderController.create(OrderController.java:29)', noteKm: 'តាមដានត្រឡប់ទៅ Controller បន្ទាត់ 29 ថាតើហេតុអ្វីបោះ user=null មក។' },
          { code: '// ដំណោះស្រាយ៖ ប្រើ Optional<User> ឬ throw ResourceNotFoundException (404)', noteKm: 'កុំលាក់ក្នុង empty catch block ឱ្យសោះ!' }
        ]
      }
    },
    badVsClean: {
      titleKm: 'របៀបសួរ Senior ពេលជាប់គាំង > ៣០ នាទី',
      bad: {
        js: `"បង App ខ្ញុំ Error ហើយ ជួយមើលតិច!" (គ្មាន Error message, គ្មាន Screenshot Network tab, មិនទាន់សាកអ្វីសោះ)`,
        java: `try {
  riskyOperation();
} catch (Exception e) {
  // ទទេ! លាក់ Error ធ្វើឱ្យរក Bug ៣ ថ្ងៃមិនឃើញ!
}`,
        whyBadKm: 'ការលាក់ Error ក្នុង catch ទទេ ឬសួរដោយគ្មានបរិបទ ធ្វើឱ្យខាតពេលទាំងអ្នក និង Senior។'
      },
      clean: {
        js: `"បង ខ្ញុំជាប់ 401 លើ POST /api/orders នៅ OrderPage.jsx:54។
ខ្ញុំបានឆែក Network Tab ឃើញ Header Authorization ទទេ ទោះ localStorage មាន token។
តើ AuthInterceptor ត្រូវ Attach នៅត្រង់ណាបន្ថែម?"`,
        java: `try {
  riskyOperation();
} catch (DomainException e) {
  log.error("Failed to process orderId={}", orderId, e);
  throw e; // ឬបម្លែងទៅ HTTP Error ត្រឹមត្រូវ
}`,
        whyCleanKm: 'បង្ហាញថាអ្នកបាន Debug ដោយខ្លួនឯង (Stack Trace + Network + Hypothesis) — Senior នឹងចូលចិត្តជួយអ្នកភ្លាម!'
      }
    },
    workplaceUseCase: {
      scenarioKm: 'ថ្ងៃដំបូងពេលចូល Internship/Junior Dev៖ អាន Jira Ticket, រត់ Codebase ចាស់, Debug API ភ្ជាប់ Frontend-Backend, និងទំនាក់ទំនងជាមួយក្រុម។',
      whereUsedKm: 'Daily Standups, Bug Fixing, Jira/Linear Tickets, Production Logs',
      interviewTipKm: 'សំណួរអាកប្បកិរិយា៖ "ពេលកូដ Error ឬជាប់គាំង តើអ្នកមានវិធីសាស្ត្រ Debug ជំហានអ្វីខ្លះ?"'
    },
    miniQuiz: [
      {
        q: 'ពេលឃើញ Stack Trace ២៥ បន្ទាត់ តើគួរចាប់អារម្មណ៍បន្ទាត់ណាមុនគេ?',
        options: ['បន្ទាត់ចុងក្រោយក្នុង node_modules', 'បន្ទាត់ Error message ខាងលើ និងបន្ទាត់ដំបូងដែលជា File កូដរបស់យើង', 'លុប Console ចោល'],
        correctIndex: 1,
        explanationKm: 'Error ប្រាប់ "អ្វីខុស" ហើយ File កូដយើងប្រាប់ "ខុសនៅបន្ទាត់ណា"។'
      },
      {
        q: 'ហេតុអ្វីហាមសរសេរ catch (err) {} ទទេស្អាតដោយមិន Log ឬ Handle?',
        options: ['ព្រោះវាលាក់ Bug ស្ងាត់ៗ ធ្វើឱ្យរកមូលហេតុពេល Production ខូចមិនឃើញ', 'ព្រោះ JS មិនអនុញ្ញាត', 'ព្រោះវាស៊ី RAM'],
        correctIndex: 0,
        explanationKm: 'Silent failure គឺជាសត្រូវធំបំផុតក្នុងការ Maintain ប្រព័ន្ធក្រុមហ៊ុន។'
      }
    ]
  }
];
