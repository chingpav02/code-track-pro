export const PREDICT_OUTPUT_CHALLENGES = [
  {
    id: 'pred-1',
    titleKm: 'លំហាត់ ១៖ Reference Mutation ក្នុង Heap',
    pillar: 'logic',
    level: 'L1',
    code: `const cartA = ["Laptop", "Mouse"];
const cartB = cartA;
cartB.push("Keyboard");
console.log(cartA.length);
console.log(cartA[2]);`,
    options: [
      '2 និង undefined',
      '3 និង Keyboard',
      'Error ព្រោះ const កែមិនបាន',
      '2 និង Keyboard'
    ],
    correctIndex: 1,
    explanationKm: 'const ការពារមិនឱ្យប្ដូរ Reference (cartA = ...) ប៉ុន្តែ Array នៅក្នុង Heap អាច push បន្ថែមធាតុបាន។ ដោយសារ cartB ចង្អុលទៅ Array ដូចគ្នា នោះ cartA ក៏មាន 3 ធាតុដែរ!'
  },
  {
    id: 'pred-2',
    titleKm: 'លំហាត់ ២៖ Short-Circuit & Nullish Coalescing',
    pillar: 'logic',
    level: 'L1',
    code: `const itemsInStock = 0;
const a = itemsInStock || 10;
const b = itemsInStock ?? 10;
console.log(a, b);`,
    options: ['0 0', '10 10', '10 0', '0 10'],
    correctIndex: 2,
    explanationKm: '|| ចាត់ទុក 0 ជា falsy ទើបធ្លាក់ទៅ 10 (នេះជា Bug ញឹកញាប់ពេលស្តុកអស់សល់ 0!)។ ចំណែក ?? (Nullish Coalescing) ឆែកតែ null ឬ undefined ទើបរក្សា 0 បានត្រឹមត្រូវ។'
  },
  {
    id: 'pred-3',
    titleKm: 'លំហាត់ ៣៖ Closure & Loop Scope (let vs var)',
    pillar: 'logic',
    level: 'L1',
    code: `const funcs = [];
for (let i = 0; i < 3; i++) {
  funcs.push(() => i);
}
console.log(funcs[0](), funcs[2]());`,
    options: ['0 2', '3 3', '0 0', 'undefined undefined'],
    correctIndex: 0,
    explanationKm: 'let បង្កើត Block Scope ថ្មីរៀងរាល់ជុំ Loop ដូច្នេះ funcs[0] ចាំតម្លៃ 0 ហើយ funcs[2] ចាំតម្លៃ 2។ (ប្រសិនបើប្រើ var នឹងចេញ 3 3)។'
  },
  {
    id: 'pred-4',
    titleKm: 'លំហាត់ ៤៖ Array map + filter Chain',
    pillar: 'logic',
    level: 'L1',
    code: `const prices = [10, 25, 5, 40];
const result = prices
  .filter(p => p >= 20)
  .map(p => p * 0.9);
console.log(result);`,
    options: ['[9, 22.5, 4.5, 36]', '[22.5, 36]', '[25, 40]', '65'],
    correctIndex: 1,
    explanationKm: 'filter រើសយក [25, 40] (>= 20) រួច map បញ្ចុះតម្លៃ 10% (× 0.9) បាន [22.5, 36]។'
  },
  {
    id: 'pred-5',
    titleKm: 'លំហាត់ ៥៖ OOP Encapsulation Validation',
    pillar: 'oop',
    level: 'L2',
    code: `class Wallet {
  #balance = 100;
  withdraw(amt) {
    if (amt <= 0 || amt > this.#balance) return false;
    this.#balance -= amt;
    return true;
  }
  getBalance() { return this.#balance; }
}
const w = new Wallet();
console.log(w.withdraw(150), w.withdraw(40), w.getBalance());`,
    options: ['true true -90', 'false true 60', 'false false 100', 'Error'],
    correctIndex: 1,
    explanationKm: 'withdraw(150) លើសសមតុល្យ (100) ទើប return false និងមិនកាត់លុយ។ បន្ទាប់មក withdraw(40) ជោគជ័យ (true) នៅសល់ 60។'
  },
  {
    id: 'pred-6',
    titleKm: 'លំហាត់ ៦៖ OOP Inheritance & super()',
    pillar: 'oop',
    level: 'L2',
    code: `class User {
  constructor(name) { this.name = name; }
  role() { return "USER"; }
}
class Admin extends User {
  role() { return super.role() + "+ADMIN"; }
}
const u = new Admin("Sok");
console.log(u.name, u.role());`,
    options: ['undefined USER+ADMIN', 'Sok USER', 'Sok USER+ADMIN', 'Error'],
    correctIndex: 2,
    explanationKm: 'Admin មិនបានសរសេរ constructor ថ្មី ដូច្នេះវាហៅ constructor របស់ User ស្វ័យប្រវត្តិ (this.name = "Sok") ហើយ super.role() ហៅ method មេរួចបន្ថែម "+ADMIN"។'
  },
  {
    id: 'pred-7',
    titleKm: 'លំហាត់ ៧៖ OOP Polymorphism Dispatch',
    pillar: 'oop',
    level: 'L2',
    code: `class Notifier { send() { return "Base"; } }
class Email extends Notifier { send() { return "Email"; } }
class Telegram extends Notifier { send() { return "TG"; } }

const channels = [new Email(), new Telegram(), new Notifier()];
console.log(channels.map(c => c.send()).join("-"));`,
    options: ['Base-Base-Base', 'Email-TG-Base', 'Email-Email-Base', 'Error'],
    correctIndex: 1,
    explanationKm: 'Runtime Polymorphism៖ ទោះហៅ c.send() ដូចគ្នា តែរត់តាម Class ពិតនៃ Object នីមួយៗក្នុង Array -> "Email-TG-Base"។'
  },
  {
    id: 'pred-8',
    titleKm: 'លំហាត់ ៨៖ Stack (LIFO) Sequence',
    pillar: 'dsa',
    level: 'L3',
    code: `const stack = [];
stack.push("A");
stack.push("B");
stack.pop();
stack.push("C");
console.log(stack.pop(), stack[0]);`,
    options: ['B A', 'C A', 'A C', 'C B'],
    correctIndex: 1,
    explanationKm: 'push A -> [A]; push B -> [A, B]; pop -> [A] (B ចេញ); push C -> [A, C]; pop -> C ចេញ នៅសល់ stack[0] = "A"។'
  },
  {
    id: 'pred-9',
    titleKm: 'លំហាត់ ៩៖ HashMap Frequency Counter',
    pillar: 'dsa',
    level: 'L3',
    code: `const tags = ["js", "java", "js", "sql", "js"];
const map = new Map();
for (const t of tags) {
  map.set(t, (map.get(t) || 0) + 1);
}
console.log(map.get("js"), map.size);`,
    options: ['3 5', '3 3', '1 3', 'undefined 3'],
    correctIndex: 1,
    explanationKm: 'map រាប់ "js" បាន 3 ដង, "java": 1, "sql": 1 ដូច្នេះ map.size មាន 3 unique keys។'
  },
  {
    id: 'pred-10',
    titleKm: 'លំហាត់ ១០៖ Async Event Loop Order',
    pillar: 'webSql',
    level: 'L4',
    code: `console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");`,
    options: ['1, 2, 3, 4', '1, 4, 2, 3', '1, 4, 3, 2', '1, 3, 4, 2'],
    correctIndex: 2,
    explanationKm: 'កូដ Synchronous (1, 4) រត់មុន → បន្ទាប់មក Microtask Queue (Promise .then -> 3) រត់មុន Macrotask Queue (setTimeout -> 2)! លទ្ធផលគឺ 1, 4, 3, 2។'
  }
];

export const BUG_HUNTER_CHALLENGES = [
  {
    id: 'bug-1',
    titleKm: 'Bug #1៖ អាប់ដេតប្រាក់ក្នុង BankAccount តែអាចដាក់លុយអវិជ្ជមាន',
    pillar: 'oop',
    level: 'L2',
    symptomKm: 'អ្នកប្រើអាចហៅ account.deposit(-500) ធ្វើឱ្យលុយក្នុងគណនីថយចុះទៅវិញ!',
    codeLines: [
      'class BankAccount {',
      '  #balance = 100;',
      '  deposit(amount) {',
      '    if (amount = 0) return false;',
      '    this.#balance += amount;',
      '    return true;',
      '  }',
      '}'
    ],
    bugLineNumber: 4,
    options: [
      'កែ line 2 ទៅ let #balance = 100;',
      'កែ line 4 ទៅ if (typeof amount !== "number" || amount <= 0) return false;',
      'កែ line 5 ទៅ this.#balance = amount;',
      'លុប return true;'
    ],
    correctOptionIndex: 1,
    explanationKm: 'បន្ទាត់ទី 4 មានកំហុស ២៖ ប្រើ = (Assignment) ជំនួសឱ្យ === និងមិនបានទប់ស្កាត់លេខអវិជ្ជមាន (amount <= 0) ឡើយ។'
  },
  {
    id: 'bug-2',
    titleKm: 'Bug #2៖ Loop លើស ១ ជុំ (Off-by-One Error)',
    pillar: 'logic',
    level: 'L1',
    symptomKm: 'ផលបូកតម្លៃទំនិញចេញ NaN ព្រោះអានធាតុលើសពីប្រវែង Array!',
    codeLines: [
      'function sumPrices(prices) {',
      '  let total = 0;',
      '  for (let i = 0; i <= prices.length; i++) {',
      '    total += prices[i];',
      '  }',
      '  return total;',
      '}'
    ],
    bugLineNumber: 3,
    options: [
      'កែ line 2 ទៅ let total = 1;',
      'កែ line 3 ទៅ i < prices.length (មិនមែន <= ទេ)',
      'កែ line 4 ទៅ total = prices[i];',
      'កែ line 3 ទៅ let i = 1;'
    ],
    correctOptionIndex: 1,
    explanationKm: 'Index របស់ Array ចាប់ពី 0 ដល់ length - 1។ ការប្រើ i <= prices.length ធ្វើឱ្យជុំចុងក្រោយអាន prices[length] ដែលជា undefined → លេខ + undefined = NaN។'
  },
  {
    id: 'bug-3',
    titleKm: 'Bug #3៖ Async Function ភ្លេច await ធ្វើឱ្យបាន Promise ជំនួស JSON',
    pillar: 'webSql',
    level: 'L4',
    symptomKm: 'console.log(user.name) ចេញ undefined ព្រោះ user នៅជា Promise { <pending> }!',
    codeLines: [
      'async function getUserName(id) {',
      '  const res = await fetch("/api/users/" + id);',
      '  if (!res.ok) throw new Error("Failed");',
      '  const user = res.json();',
      '  return user.name;',
      '}'
    ],
    bugLineNumber: 4,
    options: [
      'លុប async ចេញពី line 1',
      'កែ line 4 ទៅ const user = await res.json();',
      'កែ line 2 ដោយលុប await ចោល',
      'កែ line 5 ទៅ return res.name;'
    ],
    correctOptionIndex: 1,
    explanationKm: 'res.json() ក៏ជា Asynchronous Promise ដែរ! បើភ្លេច await user នឹងក្លាយជា Promise មិនមែន Object ទិន្នន័យទេ។'
  },
  {
    id: 'bug-4',
    titleKm: 'Bug #4៖ Binary Search គាំង Infinite Loop',
    pillar: 'dsa',
    level: 'L3',
    symptomKm: 'ពេលរកលេខដែលគ្មានក្នុង Array កម្មវិធីគាំងដើររហូតមិនឈប់!',
    codeLines: [
      'function binarySearch(nums, target) {',
      '  let left = 0, right = nums.length - 1;',
      '  while (left <= right) {',
      '    const mid = Math.floor((left + right) / 2);',
      '    if (nums[mid] === target) return mid;',
      '    if (nums[mid] < target) left = mid;',
      '    else right = mid - 1;',
      '  }',
      '  return -1;',
      '}'
    ],
    bugLineNumber: 6,
    options: [
      'កែ line 3 ទៅ while (left < right)',
      'កែ line 6 ទៅ left = mid + 1;',
      'កែ line 4 ទៅ Math.ceil',
      'កែ line 2 ទៅ right = nums.length'
    ],
    correctOptionIndex: 1,
    explanationKm: 'ព្រោះ mid យើងបានឆែករួចហើយនៅ line 5 មិនស្មើ target ទេ។ បើសរសេរ left = mid ពេលនៅសល់ 2 ធាតុ mid អាចស្មើ left ដដែលធ្វើឱ្យ Loop វិលជារៀងរហូត!'
  },
  {
    id: 'bug-5',
    titleKm: 'Bug #5៖ State Mutation ក្នុង Array Sort (កែប៉ះ Data ដើម)',
    pillar: 'debugging',
    level: 'L1',
    symptomKm: 'គ្រាន់តែបង្ហាញតម្លៃថោកបំផុត ៣ មុខ ស្រាប់តែបញ្ជីដើមក្នុង Dashboard ប្ដូរលំដាប់ខ្ទេច!',
    codeLines: [
      'function getCheapestThree(products) {',
      '  const sorted = products.sort((a, b) => a.price - b.price);',
      '  return sorted.slice(0, 3);',
      '}'
    ],
    bugLineNumber: 2,
    options: [
      'កែ line 2 ទៅ const sorted = [...products].sort((a, b) => a.price - b.price);',
      'កែ line 3 ទៅ return sorted.splice(0, 3);',
      'កែ line 2 ទៅ a.price + b.price',
      'មិនបាច់ប្រើ sort ទេ'
    ],
    correctOptionIndex: 0,
    explanationKm: 'Array.prototype.sort() កែ Array ដើមដោយផ្ទាល់ (In-place mutation)! ត្រូវ Copy ដោយ [...products] ឬប្រើ .toSorted() មុនពេល sort។'
  },
  {
    id: 'bug-6',
    titleKm: 'Bug #6៖ OOP Subclass ភ្លេចហៅ super() មុនប្រើ this',
    pillar: 'oop',
    level: 'L2',
    symptomKm: 'ReferenceError: Must call super constructor in derived class before accessing "this"!',
    codeLines: [
      'class Employee { constructor(name) { this.name = name; } }',
      'class Developer extends Employee {',
      '  constructor(name, stack) {',
      '    this.stack = stack;',
      '    super(name);',
      '  }',
      '}'
    ],
    bugLineNumber: 4,
    options: [
      'លុប extends Employee ចោល',
      'ដាក់ super(name); នៅមុន this.stack = stack; (នៅដើម constructor)',
      'ប្ដូរ stack ទៅជា global variable',
      'លុប constructor របស់ Employee'
    ],
    correctOptionIndex: 1,
    explanationKm: 'ទាំងក្នុង Java និង JavaScript ពេល Class កូនមាន constructor ត្រូវតែហៅ super(...) ជាបន្ទាត់ដំបូងគេបង្អស់ មុនពេលកំណត់ this។'
  },
  {
    id: 'bug-7',
    titleKm: 'Bug #7៖ SQL Injection Vulnerability ក្នុង Login Query',
    pillar: 'webSql',
    level: 'L4',
    symptomKm: 'Security Audit រកឃើញថា Hacker អាច Login ចូល Admin ដោយវាយ `\' OR 1=1 --`!',
    codeLines: [
      'function findUserQuery(email) {',
      '  const sql = `SELECT id, role FROM users WHERE email = \'${email}\'`;',
      '  return db.query(sql);',
      '}'
    ],
    bugLineNumber: 2,
    options: [
      'ប្រើ Parameterized query: db.query("SELECT id, role FROM users WHERE email = ?", [email])',
      'បន្ថែម LIMIT 100 នៅចុង',
      'ប្ដូរ SELECT ទៅជា *',
      'ប្ដូរ email ទៅជា uppercase'
    ],
    correctOptionIndex: 0,
    explanationKm: 'ហាមត User input ផ្ទាល់ចូល SQL String! ប្រើ Placeholder ? (ឬ PreparedStatement ក្នុង Java) ដើម្បីឱ្យ Database ញែក Data ចេញពីកូដ SQL។'
  },
  {
    id: 'bug-8',
    titleKm: 'Bug #8៖ Two Sum HashMap — ច្រឡំប្រើធាតុដដែល ២ ដង',
    pillar: 'dsa',
    level: 'L3',
    symptomKm: 'Input nums = [3, 2, 4], target = 6 បែរជា return [0, 0] ជំនួស [1, 2]!',
    codeLines: [
      'function twoSum(nums, target) {',
      '  const seen = new Map();',
      '  for (let i = 0; i < nums.length; i++) {',
      '    seen.set(nums[i], i);',
      '    const need = target - nums[i];',
      '    if (seen.has(need)) return [seen.get(need), i];',
      '  }',
      '}'
    ],
    bugLineNumber: 4,
    options: [
      'ដាក់ seen.set(nums[i], i) នៅក្រោយ if (seen.has(need)) ... វិញ',
      'ចាប់ផ្ដើម Loop ពី i = 1',
      'ប្រើ Array ជំនួស Map',
      'បូក target + nums[i]'
    ],
    correctOptionIndex: 0,
    explanationKm: 'ដោយសារដាក់ 3 ចូល Map មុនពេលឆែក need (6 - 3 = 3) វាក៏ជួបខ្លួនឯងនៅ index 0! ត្រូវឆែក seen.has(need) មុនសិន សឹមដាក់ nums[i] ចូល Map។'
  }
];

export const PLAYGROUND_CHALLENGES = [
  {
    id: 'pg-1',
    titleKm: '1. ច្រោះផលិតផលក្នុងស្តុក & តម្លៃសមរម្យ (E-Commerce Filter)',
    level: 'L1',
    pillar: 'logic',
    fnName: 'filterAffordableInStock',
    descriptionKm: 'ទទួលបញ្ជីផលិតផល `products` (`[{ name, price, inStock }]`) និង `maxPrice`។ ត្រឡប់ Array នៃឈ្មោះផលិតផល (`name` string) ដែល `inStock === true` និង `price <= maxPrice` តាមលំដាប់ដើម។',
    workplaceContextKm: 'ប្រើរាល់ថ្ងៃក្នុង Frontend Ecommerce Filter & Backend API search response formatting។',
    hintsKm: 'ប្រើ products.filter(p => p.inStock && p.price <= maxPrice).map(p => p.name)',
    starterCode: `function filterAffordableInStock(products, maxPrice) {
  // សរសេរកូដត្រង់នេះ (Filter & Map)
  return [];
}`,
    solutionCode: `function filterAffordableInStock(products, maxPrice) {
  return products
    .filter((p) => p.inStock && p.price <= maxPrice)
    .map((p) => p.name);
}`,
    testCases: [
      {
        name: 'Basic filter & map',
        args: [
          [
            { name: 'Mouse', price: 15, inStock: true },
            { name: 'Monitor', price: 220, inStock: true },
            { name: 'Webcam', price: 45, inStock: false },
            { name: 'Keyboard', price: 35, inStock: true }
          ],
          50
        ],
        expected: ['Mouse', 'Keyboard']
      },
      {
        name: 'Include boundary price == maxPrice',
        args: [
          [{ name: 'USB Hub', price: 20, inStock: true }],
          20
        ],
        expected: ['USB Hub']
      },
      {
        name: 'Empty result when all out of stock',
        args: [
          [{ name: 'SSD', price: 40, inStock: false }],
          100
        ],
        expected: []
      }
    ]
  },
  {
    id: 'pg-2',
    titleKm: '2. រាប់ចំនួនដងលេចឡើង (Frequency Counter)',
    level: 'L1',
    pillar: 'logic',
    fnName: 'countFrequency',
    descriptionKm: 'ទទួល Array នៃ String `items` (ឧ. `["js", "java", "js"]`) រួចត្រឡប់ជា Object រាប់ចំនួនដងលេចឡើងនៃពាក្យនីមួយៗ (ឧ. `{ js: 2, java: 1 }`)។',
    workplaceContextKm: 'ប្រើសម្រាប់រាប់ចំនួន Tag, សង្ខេប Status ក្នុង Dashboard ឬវិភាគ Log។',
    hintsKm: 'បង្កើត const counts = {}; ដើរ Loop for (const item of items) { counts[item] = (counts[item] || 0) + 1; }',
    starterCode: `function countFrequency(items) {
  const counts = {};
  // រាប់ចំនួនធាតុនីមួយៗ
  return counts;
}`,
    solutionCode: `function countFrequency(items) {
  const counts = {};
  for (const item of items) {
    counts[item] = (counts[item] || 0) + 1;
  }
  return counts;
}`,
    testCases: [
      {
        name: 'Count tech tags',
        args: [['js', 'java', 'js', 'sql', 'js', 'java']],
        expected: { js: 3, java: 2, sql: 1 }
      },
      {
        name: 'Empty array',
        args: [[]],
        expected: {}
      },
      {
        name: 'Single repeated item',
        args: [['ERROR', 'ERROR']],
        expected: { ERROR: 2 }
      }
    ]
  },
  {
    id: 'pg-3',
    titleKm: '3. OOP Encapsulation: ប្រព័ន្ធដក-ដាក់ប្រាក់ BankAccount',
    level: 'L2',
    pillar: 'oop',
    fnName: 'testBankAccount',
    descriptionKm: 'សរសេរ Class `BankAccount` ដែលលាក់ `#balance` (Encapsulation) មាន Method `deposit(amt)` (ទទួលតែ `amt > 0`), `withdraw(amt)` (ដកបានតែពេល `amt > 0 && amt <= #balance`), និង `getBalance()`។ រួច `testBankAccount(ops)` ដំណើរការ List នៃប្រតិបត្តិការ `[{ type: "deposit"|"withdraw", amount }]` ពី `initialBalance` 100 ហើយត្រឡប់សមតុល្យចុងក្រោយ។',
    workplaceContextKm: 'ការពារ Business Rules ខាងក្នុង Model/Entity មិនឱ្យអ្នកណាកែ balance ក្លាយជាអវិជ្ជមាន។',
    hintsKm: 'ដាក់ if (amt <= 0) return; ក្នុង deposit និង if (amt <= 0 || amt > this.#balance) return; ក្នុង withdraw',
    starterCode: `class BankAccount {
  #balance;
  constructor(initialBalance) {
    this.#balance = initialBalance > 0 ? initialBalance : 0;
  }
  deposit(amount) {
    // ការពារមិនឱ្យដាក់ <= 0
  }
  withdraw(amount) {
    // ការពារមិនឱ្យដក <= 0 ឬលើស #balance
  }
  getBalance() {
    return this.#balance;
  }
}

function testBankAccount(ops) {
  const acc = new BankAccount(100);
  for (const op of ops) {
    if (op.type === "deposit") acc.deposit(op.amount);
    if (op.type === "withdraw") acc.withdraw(op.amount);
  }
  return acc.getBalance();
}`,
    solutionCode: `class BankAccount {
  #balance;
  constructor(initialBalance) {
    this.#balance = initialBalance > 0 ? initialBalance : 0;
  }
  deposit(amount) {
    if (typeof amount !== "number" || amount <= 0) return false;
    this.#balance += amount;
    return true;
  }
  withdraw(amount) {
    if (typeof amount !== "number" || amount <= 0 || amount > this.#balance) return false;
    this.#balance -= amount;
    return true;
  }
  getBalance() {
    return this.#balance;
  }
}

function testBankAccount(ops) {
  const acc = new BankAccount(100);
  for (const op of ops) {
    if (op.type === "deposit") acc.deposit(op.amount);
    if (op.type === "withdraw") acc.withdraw(op.amount);
  }
  return acc.getBalance();
}`,
    testCases: [
      {
        name: 'Valid deposit and withdraw',
        args: [[{ type: 'deposit', amount: 50 }, { type: 'withdraw', amount: 30 }]],
        expected: 120
      },
      {
        name: 'Reject negative deposit and overdraft',
        args: [[
          { type: 'deposit', amount: -500 },
          { type: 'withdraw', amount: 999 },
          { type: 'withdraw', amount: -20 },
          { type: 'withdraw', amount: 40 }
        ]],
        expected: 60
      },
      {
        name: 'Empty ops keeps initial 100',
        args: [[]],
        expected: 100
      }
    ]
  },
  {
    id: 'pg-4',
    titleKm: '4. OOP Polymorphism: គណនាថ្លៃសេវាទូទាត់ (Payment Fees)',
    level: 'L2',
    pillar: 'oop',
    fnName: 'calculatePaymentFees',
    descriptionKm: 'បង្កើត Polymorphic Classes ដែលមាន Method `fee(amount)`: `AbaPayment` (ថ្លៃសេវា 0), `CardPayment` (2.5% + 0.30, round 2 ខ្ទង់), `WingPayment` (1%)។ Function `calculatePaymentFees(payments)` ទទួល `[{ method: "ABA"|"CARD"|"WING", amount }]` រួចប្រើ Map/Factory + Polymorphism គណនាសរុបថ្លៃសេវា (round 2 decimal places)។',
    workplaceContextKm: 'លំនាំពិតនៅក្រុមហ៊ុន Fintech/E-commerce ដើម្បីកុំឱ្យសរសេរ if/else រាយប៉ាយគ្រប់ទីកន្លែង។',
    hintsKm: 'បង្កើត class AbaPay, CardPay, WingPay ដែលមាន method fee(amount) រួចដាក់ក្នុង registry object',
    starterCode: `class AbaPayment {
  fee(amount) { return 0; }
}
class CardPayment {
  fee(amount) { return Number((amount * 0.025 + 0.3).toFixed(2)); }
}
class WingPayment {
  fee(amount) { return Number((amount * 0.01).toFixed(2)); }
}

function calculatePaymentFees(payments) {
  const processors = {
    ABA: new AbaPayment(),
    CARD: new CardPayment(),
    WING: new WingPayment()
  };
  // ប្រើ processors[p.method].fee(p.amount) បូកសរុប
  return 0;
}`,
    solutionCode: `class AbaPayment {
  fee(amount) { return 0; }
}
class CardPayment {
  fee(amount) { return Number((amount * 0.025 + 0.3).toFixed(2)); }
}
class WingPayment {
  fee(amount) { return Number((amount * 0.01).toFixed(2)); }
}

function calculatePaymentFees(payments) {
  const processors = {
    ABA: new AbaPayment(),
    CARD: new CardPayment(),
    WING: new WingPayment()
  };
  let total = 0;
  for (const p of payments) {
    const handler = processors[p.method];
    if (handler) {
      total += handler.fee(p.amount);
    }
  }
  return Number(total.toFixed(2));
}`,
    testCases: [
      {
        name: 'Mixed ABA, CARD, WING',
        args: [[
          { method: 'ABA', amount: 100 },
          { method: 'CARD', amount: 100 },
          { method: 'WING', amount: 50 }
        ]],
        expected: 3.3
      },
      {
        name: 'Only ABA (0 fee)',
        args: [[{ method: 'ABA', amount: 500 }]],
        expected: 0
      },
      {
        name: 'Two Card payments',
        args: [[{ method: 'CARD', amount: 40 }, { method: 'CARD', amount: 20 }]],
        expected: 2.1
      }
    ]
  },
  {
    id: 'pg-5',
    titleKm: '5. DSA HashMap: Two Sum ក្នុង O(n)',
    level: 'L3',
    pillar: 'dsa',
    fnName: 'twoSum',
    descriptionKm: 'ទទួល Array លេខ `nums` និង `target`។ ស្វែងរក Index ២ ខុសគ្នា `[i, j]` ដែល `nums[i] + nums[j] === target` ដោយប្រើ HashMap ឱ្យរត់ក្នុងល្បឿន $O(n)$ (បើគ្មាន ត្រឡប់ `[]`)។',
    workplaceContextKm: 'សំណួរ Algorithm Classic បំផុតដើម្បីតេស្តថាអ្នកចេះប្ដូរពី Brute Force O(n²) មក HashMap O(n) ឬអត់។',
    hintsKm: 'const seen = new Map(); រក need = target - nums[i]; បើ seen.has(need) return [seen.get(need), i]; រួច seen.set(nums[i], i);',
    starterCode: `function twoSum(nums, target) {
  const seen = new Map();
  // សរសេរ Loop O(n) ត្រង់នេះ
  return [];
}`,
    solutionCode: `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) {
      return [seen.get(need), i];
    }
    seen.set(nums[i], i);
  }
  return [];
}`,
    testCases: [
      {
        name: 'Standard case [2, 7, 11, 15], target 9',
        args: [[2, 7, 11, 15], 9],
        expected: [0, 1]
      },
      {
        name: 'Avoid reusing same index [3, 2, 4], target 6',
        args: [[3, 2, 4], 6],
        expected: [1, 2]
      },
      {
        name: 'Duplicate values [3, 3], target 6',
        args: [[3, 3], 6],
        expected: [0, 1]
      }
    ]
  },
  {
    id: 'pg-6',
    titleKm: '6. DSA Stack: ពិនិត្យវង់ក្រចកត្រឹមត្រូវ (Valid Brackets)',
    level: 'L3',
    pillar: 'dsa',
    fnName: 'isValidBrackets',
    descriptionKm: 'ទទួល String ដែលមាន `()[]{}`។ ត្រឡប់ `true` បើគ្រប់វង់ក្រចកបើកត្រូវបានបិទតាមលំដាប់ Stack (LIFO) ត្រឹមត្រូវ បើមិនត្រឹមត្រូវត្រឡប់ `false`។',
    workplaceContextKm: 'របៀបដែល Code Editor (VS Code), Compiler និង JSON Parser ពិនិត្យ Syntax error។',
    hintsKm: 'បង្កើត pairs = { ")": "(", "]": "[", "}": "{" }។ បើជាតួបើក push ចូល stack; បើជាតួបិទ pop មកផ្ទៀងផ្ទាត់។ ចុងក្រោយ return stack.length === 0។',
    starterCode: `function isValidBrackets(str) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  // អនុវត្ត Stack LIFO ត្រង់នេះ
  return false;
}`,
    solutionCode: `function isValidBrackets(str) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const ch of str) {
    if (ch === '(' || ch === '[' || ch === '{') {
      stack.push(ch);
    } else if (pairs[ch]) {
      if (stack.pop() !== pairs[ch]) return false;
    }
  }
  return stack.length === 0;
}`,
    testCases: [
      { name: 'Nested valid ({[]})', args: ['({[]})'], expected: true },
      { name: 'Sequential valid ()[]{}', args: ['()[]{}'], expected: true },
      { name: 'Mismatched order ([)]', args: ['([)]'], expected: false },
      { name: 'Unclosed opening ((', args: ['(('], expected: false }
    ]
  },
  {
    id: 'pg-7',
    titleKm: '7. DSA Binary Search: ស្វែងរកក្នុង O(log n)',
    level: 'L3',
    pillar: 'dsa',
    fnName: 'binarySearch',
    descriptionKm: 'ទទួល Sorted Array `nums` និង `target`។ ប្រើ Binary Search ស្វែងរក Index របស់ `target` (ត្រឡប់ `-1` បើរកមិនឃើញ)។',
    workplaceContextKm: 'មូលដ្ឋាននៃការស្វែងរករហ័សក្នុងទិន្នន័យធំ និង Database Index។',
    hintsKm: 'let left = 0, right = nums.length - 1; while (left <= right) { const mid = Math.floor((left + right) / 2); ... }',
    starterCode: `function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  // កាត់ពាក់កណ្ដាលម្ដងមួយជំហាន
  return -1;
}`,
    solutionCode: `function binarySearch(nums, target) {
  let left = 0;
  let right = nums.length - 1;
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) left = mid + 1;
    else right = mid - 1;
  }
  return -1;
}`,
    testCases: [
      { name: 'Found in middle/right', args: [[2, 5, 8, 12, 16, 23, 38], 23], expected: 5 },
      { name: 'Found first element', args: [[1, 3, 5, 7], 1], expected: 0 },
      { name: 'Not found returns -1', args: [[1, 3, 5, 7], 4], expected: -1 },
      { name: 'Empty array returns -1', args: [[], 10], expected: -1 }
    ]
  },
  {
    id: 'pg-8',
    titleKm: '8. Full-Stack Data: សង្ខេបការកុម្ម៉ង់តាម Status (Dashboard API)',
    level: 'L4',
    pillar: 'webSql',
    fnName: 'groupOrdersByStatus',
    descriptionKm: 'ទទួលបញ្ជីការកុម្ម៉ង់ `orders` (`[{ id, status, total }]`)។ ត្រឡប់ Object សង្ខេបចំនួន និងទឹកប្រាក់សរុបតាម `status` នីមួយៗ៖ `{ PAID: { count: 2, amount: 150 }, ... }`។',
    workplaceContextKm: 'ភារកិច្ចពិត ១០០% ពេលរៀបចំ API Response សម្រាប់ Admin Dashboard ឬប្រព័ន្ធលក់ទំនិញ។',
    hintsKm: 'if (!summary[o.status]) summary[o.status] = { count: 0, amount: 0 }; រួចបូក count += 1 និង amount += o.total',
    starterCode: `function groupOrdersByStatus(orders) {
  const summary = {};
  // សង្ខេប count និង amount តាម status
  return summary;
}`,
    solutionCode: `function groupOrdersByStatus(orders) {
  const summary = {};
  for (const o of orders) {
    if (!summary[o.status]) {
      summary[o.status] = { count: 0, amount: 0 };
    }
    summary[o.status].count += 1;
    summary[o.status].amount += o.total;
  }
  return summary;
}`,
    testCases: [
      {
        name: 'Aggregate PAID and PENDING orders',
        args: [[
          { id: 1, status: 'PAID', total: 50 },
          { id: 2, status: 'PENDING', total: 30 },
          { id: 3, status: 'PAID', total: 100 }
        ]],
        expected: {
          PAID: { count: 2, amount: 150 },
          PENDING: { count: 1, amount: 30 }
        }
      },
      {
        name: 'Empty orders list',
        args: [[]],
        expected: {}
      }
    ]
  }
];

export const CODE_BLOCKS_PUZZLES = [
  {
    id: 'blk-1',
    titleKm: '1. Guard Clause Pattern (API Validation ស្អាត)',
    level: 'L1',
    pillar: 'logic',
    promptKm: 'តម្រៀបបន្ទាត់កូដខាងក្រោមឱ្យក្លាយជា Function ចុះឈ្មោះដែលប្រើ Guard Clause មុនបង្កើត User៖',
    orderedBlocks: [
      'function registerUser(email, password) {',
      '  if (!email || !email.includes("@")) return { error: "Invalid email" };',
      '  if (!password || password.length < 8) return { error: "Weak password" };',
      '  const newUser = { email: email.trim().toLowerCase(), createdAt: Date.now() };',
      '  return { ok: true, user: newUser };',
      '}'
    ]
  },
  {
    id: 'blk-2',
    titleKm: '2. OOP Encapsulation & Validation',
    level: 'L2',
    pillar: 'oop',
    promptKm: 'តម្រៀបលំដាប់ Class OrderItem ដែលការពារបរិមាណ (qty) មិនឱ្យតិចជាង 1៖',
    orderedBlocks: [
      'class OrderItem {',
      '  #qty = 1;',
      '  constructor(price, qty) { this.price = price; this.setQty(qty); }',
      '  setQty(val) { if (val >= 1) this.#qty = val; }',
      '  getSubtotal() { return this.price * this.#qty; }',
      '}'
    ]
  },
  {
    id: 'blk-3',
    titleKm: '3. OOP Polymorphism Checkout Loop',
    level: 'L2',
    pillar: 'oop',
    promptKm: 'តម្រៀប CheckoutService ដែលទទួល PaymentGateway Interface មកដំណើរការ៖',
    orderedBlocks: [
      'function processOrder(order, paymentGateway) {',
      '  if (order.total <= 0) throw new Error("Invalid order total");',
      '  const receipt = paymentGateway.pay(order.total);',
      '  order.status = receipt.success ? "PAID" : "FAILED";',
      '  return order;',
      '}'
    ]
  },
  {
    id: 'blk-4',
    titleKm: '4. DSA Two Sum ប្រើ HashMap',
    level: 'L3',
    pillar: 'dsa',
    promptKm: 'តម្រៀបជំហាន Algorithm Two Sum ក្នុង O(n) (ឆែក Map មុន រួចដាក់ចូល Map ក្រោយ)៖',
    orderedBlocks: [
      'const seen = new Map();',
      'for (let i = 0; i < nums.length; i++) {',
      '  const complement = target - nums[i];',
      '  if (seen.has(complement)) return [seen.get(complement), i];',
      '  seen.set(nums[i], i);',
      '}'
    ]
  },
  {
    id: 'blk-5',
    titleKm: '5. Safe Async API Fetch with Error Handling',
    level: 'L4',
    pillar: 'webSql',
    promptKm: 'តម្រៀបលំដាប់ Fetch API ត្រឹមត្រូវដែលពិនិត្យ res.ok និងចាប់ Error៖',
    orderedBlocks: [
      'async function loadProfile(userId) {',
      '  try {',
      '    const res = await fetch(`/api/users/${userId}`);',
      '    if (!res.ok) throw new Error(`HTTP ${res.status}`);',
      '    return await res.json();',
      '  } catch (err) { console.error(err); return null; }',
      '}'
    ]
  },
  {
    id: 'blk-6',
    titleKm: '6. Git Feature Branch Daily Workflow',
    level: 'L5',
    pillar: 'gitWork',
    promptKm: 'តម្រៀបជំហាន Git ប្រចាំថ្ងៃនៅក្រុមហ៊ុន ពីដើមដល់បើក Pull Request៖',
    orderedBlocks: [
      'git switch main && git pull origin main',
      'git switch -c feat/cart-discount',
      'npm test  # ផ្ទៀងផ្ទាត់កូដ និង Test ជាប់ 100%',
      'git add src/cart.js && git commit -m "feat(cart): apply member discount"',
      'git push -u origin feat/cart-discount'
    ]
  }
];

export const WORK_TICKETS = [
  {
    id: 'TICKET-101',
    priority: 'HIGH',
    pillar: 'logic',
    titleKm: 'បង្កើត Validation & Error Message លើ Form ចុះឈ្មោះអ្នកប្រើ',
    titleEn: 'Add Registration Form Validation & Guard Clauses',
    sprintLabel: 'Sprint 1 • Frontend / API',
    descriptionKm: 'បច្ចុប្បន្នអ្នកប្រើអាចចុច Submit ដោយទុក Email ទទេ ឬ Password មានតែ ២ តួអក្សរ ធ្វើឱ្យ Backend បោះ Error 500។ អ្នកត្រូវបន្ថែម Validation មុនផ្ញើ API Request។',
    acceptanceCriteria: [
      'Trim ដកដកឃ្លាមុខក្រោយលើ Email និងបម្លែងជាអក្សរតូច (lowercase)',
      'ពិនិត្យទម្រង់ Email ត្រឹមត្រូវ បើខុសបង្ហាញសារក្រហមក្រោមប្រអប់',
      'Password ត្រូវមានយ៉ាងតិច 8 តួអក្សរ និងបិទប៊ូតុង Submit ពេលកំពុង Loading (ការពារ Double Submit)',
      'ប្រើ Guard Clauses ដើម្បីកុំឱ្យកូដ if/else ត្រួតគ្នាលើស ២ ជាន់'
    ],
    commitHint: 'feat(auth): add email and password validation on register form',
    seniorNoteKm: 'Senior Review Tip៖ កុំភ្លេច trim() Email ព្រោះអ្នកប្រើលើទូរស័ព្ទតែងមានដកឃ្លានៅខាងក្រោយស្វ័យប្រវត្តិ! ហើយការពារ Double-click លើ Submit button ជារឿងសំខាន់ណាស់។'
  },
  {
    id: 'TICKET-102',
    priority: 'HIGH',
    pillar: 'oop',
    titleKm: 'Refactor ប្រព័ន្ធគណនាថ្លៃដឹកជញ្ជូនដោយប្រើ OOP Polymorphism',
    titleEn: 'Refactor Shipping Calculator from if/else to Polymorphism',
    sprintLabel: 'Sprint 2 • Backend OOP',
    descriptionKm: 'ក្នុង OrderService.java មាន if (type.equals("J&T")) ... else if (type.equals("GRAB")) ... ប្រវែង ១២០ បន្ទាត់។ ក្រុមហ៊ុនចង់បន្ថែម "VET Express" សប្ដាហ៍ក្រោយ។ ចូរ Refactor ឱ្យស្អាតតាម OOP។',
    acceptanceCriteria: [
      'បង្កើត Interface `ShippingProvider` ដែលមាន Method `calculateFee(weightKg, distanceKm)`',
      'បង្កើត Class `JntShipping`, `GrabShipping`, `VetShipping` implements Interface តែមួយ',
      'ប្រើ Map/Registry ឬ Spring DI ដើម្បីទាញយក Provider ជំនួសឱ្យ if/else វែងអន្លាយ',
      'សរសេរ Unit Test ផ្ទៀងផ្ទាត់ទម្ងន់ 0 ឬអវិជ្ជមានត្រូវ throw IllegalArgumentException'
    ],
    commitHint: 'refactor(shipping): replace if-else chain with ShippingProvider polymorphism',
    seniorNoteKm: 'Senior Review Tip៖ នេះជាឧទាហរណ៍ល្អបំផុតនៃ Open/Closed Principle — បើកឱ្យបន្ថែម Provider ថ្មីបានងាយ តែបិទមិនបាច់កែកូដចាស់ក្នុង OrderService!'
  },
  {
    id: 'TICKET-103',
    priority: 'CRITICAL',
    pillar: 'dsa',
    titleKm: 'កែបញ្ហាទំព័រ Export របាយការណ៍យឺត (ពី 8 វិនាទី មកក្រោម 100ms)',
    titleEn: 'Optimize Order-Customer Matching from O(n²) to O(n)',
    sprintLabel: 'Sprint 3 • Performance',
    descriptionKm: 'ទំព័រ Admin Report ដើរ Loop ផ្គូផ្គង 20,000 Orders ជាមួយ 5,000 Customers ដោយប្រើ orders.map(o => customers.find(c => c.id === o.customerId)) ធ្វើឱ្យ Browser គាំង ៨ វិនាទី។',
    acceptanceCriteria: [
      'រកឃើញថា .find() នៅខាងក្នុង .map() បង្កើត Time Complexity O(n × m)',
      'បង្កើត HashMap/Map (customerById) ទុកជាមុនក្នុង O(m)',
      'ភ្ជាប់ order.customerName ដោយប្រើ customerById.get(o.customerId) ក្នុង O(1)',
      'ការពារករណីរក Customer មិនឃើញដោយប្រើ Fallback "Unknown Customer"'
    ],
    commitHint: 'perf(report): index customers by id in Map to eliminate O(n^2) lookup',
    seniorNoteKm: 'Senior Review Tip៖ នេះជាការប្រើ HashMap ពិតប្រាកដបំផុតនៅកន្លែងការងារ! កាត់បន្ថយ 100,000,000 ប្រតិបត្តិការមកត្រឹម 25,000 ប្រតិបត្តិការ។'
  },
  {
    id: 'TICKET-104',
    priority: 'MEDIUM',
    pillar: 'gitWork',
    titleKm: 'ដោះស្រាយ Bug API 401 & Merge Conflict មុន Release',
    titleEn: 'Fix Missing Auth Header & Resolve Pull Request Conflict',
    sprintLabel: 'Sprint 4 • Workplace Ops',
    descriptionKm: 'អ្នកប្រើរាយការណ៍ថាទំព័រ My Orders បង្ហាញ Error 401 ពេល Refresh ទំព័រ ហើយ Branch របស់អ្នកកំពុងមាន Conflict ជាមួយ main លើ File apiClient.js។',
    acceptanceCriteria: [
      'បើក Network Tab ពិនិត្យឃើញថា Request ខ្វះ Header Authorization: Bearer <token>',
      'រត់ git pull origin main ហើយដោះស្រាយ <<<<<<< ======= >>>>>>> ក្នុង apiClient.js ដោយរក្សាទាំង BaseURL និង Auth Interceptor',
      'សាកល្បង Refresh ទំព័រម្ដងទៀត ផ្ទៀងផ្ទាត់ថា API ត្រឡប់ 200 OK',
      'Commit តាមទម្រង់ Conventional Commit និងសរសេរ PR Summary ច្បាស់លាស់'
    ],
    commitHint: 'fix(api): attach bearer token header and resolve main branch conflict',
    seniorNoteKm: 'Senior Review Tip៖ ពេលដោះ Conflict រួច កុំភ្លេច Run App និង Test ម្ដងទៀតមុន Push! កុំទុកចោលសញ្ញា <<<<<<< ក្នុងកូដឱ្យសោះ។'
  }
];
