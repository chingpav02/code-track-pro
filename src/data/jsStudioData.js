export const JS_QUICK_LESSONS = [
  {
    id: 'js-vars',
    stepNo: 1,
    badge: 'គ្រឹះ #1',
    titleKm: 'ប្រអប់ផ្ទុកទិន្នន័យ (const & let) និងប្រភេទទិន្នន័យ',
    titleEn: 'Variables & Data Types',
    summaryKm: 'ក្នុង JS យើងមិនបាច់ប្រកាស int ឬ String មុខឈ្មោះ Variable ទេ! ប្រើ const (តម្លៃថេរ/មិនប្ដូរ) ជាគោល ហើយប្រើ let តែពេលត្រូវប្ដូរតម្លៃថ្មី។',
    keyPointsKm: [
      'const: ប្រើ 90% នៃពេលវេលា (ការពារកុំឱ្យច្រឡំប្ដូរតម្លៃដោយអចេតនា)។',
      'let: ប្រើពេលតម្លៃត្រូវកើន/ថយ ដូចជា score, count ឬ i ក្នុង Loop។',
      'កុំប្រើ var (ជា Syntax ចាស់ដែលបង្ក Bug Scope)។',
      'Data Types ស្នូល៖ "អក្សរ" (String), 100 (Number), true/false (Boolean), null/undefined, [Array], {Object}។'
    ],
    runnableCode: `const appName = "CodeTrack";
let score = 80;
score += 15; // កែបានព្រោះប្រើ let

const isPassed = score >= 50;
console.log("App:", appName);
console.log("Score:", score, "| Passed:", isPassed);
console.log("Type of score:", typeof score);`,
    commonMistakeKm: 'បើប្រកាស const score = 80; ហើយសរសេរ score = 95; នឹងចេញ Error "Assignment to constant variable" ភ្លាម!'
  },
  {
    id: 'js-strings',
    stepNo: 2,
    badge: 'គ្រឹះ #2',
    titleKm: 'អក្សរ & Backticks (`...`) ដាក់ Variable ដោយ ${...}',
    titleEn: 'Strings & Template Literals',
    summaryKm: 'ជំនួសឱ្យការតអក្សរដោយសញ្ញា + ច្រើនដង ប្រើ Backticks (`...`) ហើយបញ្ចូល Variable តាម ${...} បានស្អាត និងងាយអានបំផុត។',
    keyPointsKm: [
      'ប្រើ `...` (ក្រោមប៊ូតុង Esc) រួចដាក់ ${variable} នៅខាងក្នុង។',
      '.trim() លុបដកឃ្លាមុខក្រោយ (សំខាន់សម្រាប់ Email/Search input)។',
      '.toLowerCase() / .toUpperCase() ប្ដូរអក្សរតូច/ធំ។',
      '.includes("ពាក្យ") ពិនិត្យថាមានពាក្យនោះក្នុងប្រយោគឬអត់ (return true/false)។'
    ],
    runnableCode: `const rawEmail = "  Sokha@Gmail.com ";
const cleanEmail = rawEmail.trim().toLowerCase();
const price = 12;
const qty = 3;

console.log(\`អ៊ីមែលស្អាត: \${cleanEmail}\`);
console.log(\`ទិញ \${qty} មុខ = $\${price * qty}\`);
console.log("ជា Gmail មែនទេ?", cleanEmail.includes("@gmail.com"));`,
    commonMistakeKm: 'ភ្លេច .trim() ពេល User វាយ Email លើទូរស័ព្ទ (តែងជាប់ Space នៅចុង) ធ្វើឱ្យ Login ឬ Validation បរាជ័យ!'
  },
  {
    id: 'js-arrays',
    stepNo: 3,
    badge: 'គ្រឹះ #3',
    titleKm: 'បញ្ជីទិន្នន័យ Array & Methods (filter, map, find)',
    titleEn: 'Arrays & Modern Methods',
    summaryKm: 'Array ផ្ទុកទិន្នន័យច្រើនតាមលំដាប់ (ចាប់ពី Index 0)។ នៅកន្លែងការងារ គេប្រើ .filter() .map() .find() ជំនួស for-loop រាល់ថ្ងៃ។',
    keyPointsKm: [
      'arr[0] = ធាតុទី ១, arr[arr.length - 1] = ធាតុចុងក្រោយ។',
      '.filter(x => លក្ខខណ្ឌ): ច្រោះយកតែធាតុដែលត្រូវលក្ខខណ្ឌ។',
      '.map(x => ទម្រង់ថ្មី): បំប្លែងធាតុនីមួយៗទៅទម្រង់ថ្មី (សម្រាប់ Render UI)។',
      '.find(x => លក្ខខណ្ឌ): រកធាតុទី ១ ដែលត្រូវ ហើយឈប់ភ្លាម។'
    ],
    runnableCode: `const products = [
  { id: 1, name: "Mouse", price: 15, stock: 5 },
  { id: 2, name: "Monitor", price: 220, stock: 0 },
  { id: 3, name: "Keyboard", price: 35, stock: 3 }
];

const availableNames = products
  .filter(p => p.stock > 0 && p.price <= 50)
  .map(p => \`\${p.name} ($\${p.price})\`);

console.log("ទំនិញអាចទិញបាន:", availableNames);
console.log("រក id=3:", products.find(p => p.id === 3));`,
    commonMistakeKm: 'កុំប្រើ products.sort(...) ដោយផ្ទាល់ព្រោះវាកែ Array ដើម! ត្រូវសរសេរ [...products].sort(...) ជានិច្ច។'
  },
  {
    id: 'js-objects',
    stepNo: 4,
    badge: 'គ្រឹះ #4',
    titleKm: 'Object { key: value }, Destructuring & Optional Chaining (?.)',
    titleEn: 'Objects, Spread & Safe Access',
    summaryKm: 'Object តំណាងឱ្យទិន្នន័យ ១ (ដូច JSON ពី API)។ ចេះ Destructuring ({ name }) និង Optional Chaining (?.) ជួយកាត់បន្ថយ Bug Crash ៩០%។',
    keyPointsKm: [
      'Destructuring: const { name, role } = user; ទាញយក field លឿនខ្លី។',
      'Spread Copy: const updated = { ...user, role: "ADMIN" }; មិនកែ Object ដើម។',
      'Optional Chaining: user?.address?.city ការពារ Error ពេល field ជា null/undefined។',
      'Nullish Default: stock ?? 0 រក្សាលេខ 0 បានត្រឹមត្រូវ។'
    ],
    runnableCode: `const user = { id: 10, name: "Dara", profile: { city: "Phnom Penh" } };
const { name } = user; // Destructuring
const updatedUser = { ...user, role: "DEV" };

const ghostUser = null;
console.log("ឈ្មោះ:", name, "| ទីក្រុង:", user?.profile?.city);
console.log("Ghost:", ghostUser?.profile?.city ?? "គ្មានទីក្រុង");
console.log("Updated:", updatedUser);`,
    commonMistakeKm: 'សរសេរ const copy = user; មិនមែនជាការ Copy ថ្មីទេ (កែ copy នឹងប៉ះ user ដើម) — ត្រូវប្រើ { ...user }!'
  },
  {
    id: 'js-functions',
    stepNo: 5,
    badge: 'គ្រឹះ #5',
    titleKm: 'Function, Arrow Function (=>) & Guard Clauses',
    titleEn: 'Functions & Clean Logic',
    summaryKm: 'Function ជាម៉ាស៊ីនទទួល Input ហើយ return Output។ ប្រើ Arrow Function (=>) សម្រាប់កូដខ្លី និង Guard Clause ដើម្បីកុំឱ្យ if ត្រួតគ្នា។',
    keyPointsKm: [
      'function calc(a, b = 10) { ... }: អាចដាក់ Default value (= 10) បាន។',
      'Arrow Function: const add = (a, b) => a + b; (return ស្វ័យប្រវត្តិបើគ្មាន { })។',
      'Guard Clause: ពិនិត្យករណីខុសមុននៅដើម Function (if (!x) return ...)។'
    ],
    runnableCode: `function calcDiscount(price, pct = 10) {
  if (typeof price !== "number" || price <= 0) return 0; // Guard
  return Number((price * (1 - pct / 100)).toFixed(2));
}

const formatUsd = (amount) => \`$\${amount.toFixed(2)}\`;

const net = calcDiscount(120, 15);
console.log("តម្លៃក្រោយបញ្ចុះ:", formatUsd(net));`,
    commonMistakeKm: 'ពេលសរសេរ Arrow Function x => { a: 1 } JS ស្មានថា { } ជា Code Block! ត្រូវព័ទ្ធ ()៖ x => ({ a: 1 })។'
  },
  {
    id: 'js-conditions-loops',
    stepNo: 6,
    badge: 'គ្រឹះ #6',
    titleKm: 'លក្ខខណ្ឌ (===, ? :) & ការដើរ Loop (for...of)',
    titleEn: 'Conditions & Clean Loops',
    summaryKm: 'ប្រើ === (មិនមែន ==) ពេលប្រៀបធៀប, ប្រើ ? : សម្រាប់លក្ខខណ្ឌ ១ បន្ទាត់ និងប្រើ for (const item of list) ដើម្បីកុំឱ្យភ្លាត់ Index។',
    keyPointsKm: [
      '=== ឆែកទាំងតម្លៃ និងប្រភេទ (5 === "5" គឺ false ត្រឹមត្រូវ)។',
      'Ternary (? :): const status = paid ? "បង់រួច" : "មិនទាន់បង់";',
      'for (const item of items): អានងាយជាង for (let i=0...) ពេលមិនត្រូវការ Index។'
    ],
    runnableCode: `const orders = [
  { id: 1, total: 25, paid: true },
  { id: 2, total: 40, paid: false },
  { id: 3, total: 15, paid: true }
];

let paidSum = 0;
for (const o of orders) {
  const label = o.paid ? "✅ បង់រួច" : "⏳ រង់ចាំ";
  console.log(\`Order #\${o.id}: $\${o.total} -> \${label}\`);
  if (o.paid) paidSum += o.total;
}
console.log("ចំណូលសរុប:", paidSum);`,
    commonMistakeKm: 'ភ្លាត់ប្រើ = (Assignment) ក្នុង if (paid = true) ជំនួស === ធ្វើឱ្យតម្លៃប្ដូររហូត!'
  },
  {
    id: 'js-json-async',
    stepNo: 7,
    badge: 'គ្រឹះ #7',
    titleKm: 'JSON & Async / Await (របៀប JS និយាយជាមួយ Backend API)',
    titleEn: 'JSON & Async/Await',
    summaryKm: 'ទិន្នន័យឆ្លងកាត់ Network/Storage សុទ្ធតែជា Text JSON។ ប្រើ JSON.stringify / JSON.parse និង async/await + try/catch ពេលហៅ API។',
    keyPointsKm: [
      'JSON.stringify(obj): បំប្លែង JS Object → JSON String (ដើម្បីផ្ញើ POST ឬរក្សាទុក)។',
      'JSON.parse(str): បំប្លែង JSON String ត្រឡប់មកជា JS Object។',
      'async / await: រង់ចាំ Promise (fetch API) ដោយមិនឱ្យអេក្រង់គាំង និងចាប់ Error ដោយ try/catch។'
    ],
    runnableCode: `// 1. បំប្លែង Object <-> JSON String (ដូចពេលផ្ញើទៅ Java/Node Backend)
const payload = { userId: 7, items: ["Mouse", "USB"], total: 25 };
const jsonText = JSON.stringify(payload);
console.log("JSON ផ្ញើតាម Network:", jsonText);

const parsedBack = JSON.parse(jsonText);
console.log("ទាញ total ក្រោយ parse:", parsedBack.total);

// 2. គំរូ Async Error Handling
async function safeParse(raw) {
  try {
    return JSON.parse(raw);
  } catch (err) {
    return { error: "JSON ខូចទម្រង់: " + err.message };
  }
}
safeParse("{bad json}").then(res => console.log("Safe catch:", res));`,
    commonMistakeKm: 'ហៅ fetch() ហើយភ្លេច await ឬភ្លេចឆែក if (!res.ok) throw new Error(...) ធ្វើឱ្យ Error 404/500 លួចឆ្លងផុត!'
  },
  {
    id: 'js-dom-bridge',
    stepNo: 8,
    badge: 'គ្រឹះ #8',
    titleKm: 'JS គ្រប់គ្រង HTML & CSS (DOM & Events)',
    titleEn: 'DOM Manipulation & Events',
    summaryKm: 'HTML ជាឆ្អឹង, CSS ជាសំលៀកបំពាក់, ហើយ JS ជាខួរក្បាលដែលស្ដាប់ការចុចរបស់អ្នកប្រើ (addEventListener) រួចប្ដូរអក្សរ និងពណ៌លើ HTML/CSS!',
    keyPointsKm: [
      'document.querySelector("#btn"): ចាប់យក Element ពី HTML មកកាន់ក្នុង JS។',
      'btn.addEventListener("click", () => {...}): ចាំស្ដាប់ពេលអ្នកប្រើចុចប៊ូតុង។',
      'el.textContent = "...": ប្ដូរអក្សរដោយសុវត្ថិភាព (ការពារ XSS ជាង innerHTML)។',
      'el.classList.toggle("active"): បើក/បិទ CSS Class ភ្លាមៗ (ឧ. Dark mode, Modal)។'
    ],
    runnableCode: `// គំរូ Logic ដែល JS គ្រប់គ្រង HTML DOM & CSS Class
let isOpen = false;
function toggleModalState() {
  isOpen = !isOpen;
  const cssClass = isOpen ? "modal-open" : "modal-hidden";
  const buttonText = isOpen ? "បិទផ្ទាំង ✕" : "បើកផ្ទាំង ☰";
  console.log({ isOpen, cssClass, buttonText });
}

toggleModalState();
toggleModalState();`,
    commonMistakeKm: 'ដាក់ <script> នៅ <head> ដោយគ្មាន defer ធ្វើឱ្យ JS រត់មុន HTML បង្កើតរួច → querySelector បាន null!'
  }
];

export const COMPARE_LANGUAGES = [
  { id: 'java', label: 'Java', badgeClass: 'bg-amber-100 text-amber-800 border-amber-200' },
  { id: 'csharp', label: 'C#', badgeClass: 'bg-violet-100 text-violet-800 border-violet-200' },
  { id: 'c', label: 'C', badgeClass: 'bg-slate-200 text-slate-800 border-slate-300' },
  { id: 'python', label: 'Python', badgeClass: 'bg-sky-100 text-sky-800 border-sky-200' }
];

export const SYNTAX_BRIDGE_TOPICS = [
  {
    id: 'variables',
    topicKm: '១. បង្កើត Variables (តម្លៃថេរ & កែបាន)',
    topicEn: 'Variables & Constants',
    meaningKm: 'JS និង Python មិនបាច់សរសេរ Type (int, String) នៅខាងមុខទេ (Dynamic Type)។ ចំណែក Java, C#, C ត្រូវបញ្ជាក់ Type ច្បាស់ (Static Type)។',
    snippets: {
      js: `const name = "Sok"; // ថេរ (មិនប្ដូរ)
let age = 21;       // កែបាន
age = 22;`,
      java: `final String name = "Sok"; // ថេរ
int age = 21;              // កែបាន
age = 22;`,
      csharp: `const string Name = "Sok"; // ថេរ
int age = 21;              // ឬ var age = 21;
age = 22;`,
      c: `const char name[] = "Sok"; // String ជា char array
int age = 21;
age = 22;`,
      python: `NAME = "Sok"  # Python សន្មតអក្សរធំជា Constant
age = 21      # គ្មាន let/const/int ទេ
age = 22`
    },
    diffNoteKm: 'ចំណុចចាំ៖ JS ប្រើ const / let សម្រាប់គ្រប់ Type; Java & C# ប្រើ int / double / String / boolean។'
  },
  {
    id: 'print',
    topicKm: '២. បង្ហាញលទ្ធផល & ដាក់ Variable ក្នុងអក្សរ',
    topicEn: 'Printing & String Interpolation',
    meaningKm: 'JS ប្រើ Backticks (`...`) និង ${} ដើម្បីដាក់ Variable ចូលអក្សរ — ស្រដៀង C# ($"{}") និង Python (f"{}")!',
    snippets: {
      js: `const user = "Dara", score = 95;
console.log(\`Hi \${user}, score: \${score}\`);`,
      java: `String user = "Dara"; int score = 95;
System.out.printf("Hi %s, score: %d%n", user, score);`,
      csharp: `string user = "Dara"; int score = 95;
Console.WriteLine($"Hi {user}, score: {score}");`,
      c: `char user[] = "Dara"; int score = 95;
printf("Hi %s, score: %d\\n", user, score);`,
      python: `user, score = "Dara", 95
print(f"Hi {user}, score: {score}")`
    },
    diffNoteKm: 'JS ដាក់ ${x} ក្នុង `...` | C# ដាក់ {x} ក្នុង $"..." | Python ដាក់ {x} ក្នុង f"..." | Java/C ប្រើ %s %d។'
  },
  {
    id: 'conditions',
    topicKm: '៣. លក្ខខណ្ឌ If / Else & ការប្រៀបធៀប',
    topicEn: 'Conditions & Equality',
    meaningKm: 'JS ត្រូវប្រើ === (៣ សញ្ញា) ដើម្បីប្រៀបធៀបតម្លៃ និងប្រភេទ; Java ប្រើ .equals() សម្រាប់ String!',
    snippets: {
      js: `if (role === "ADMIN" && active) {
  console.log("Allow");
} else {
  console.log("Deny");
}`,
      java: `if ("ADMIN".equals(role) && active) {
  System.out.println("Allow");
} else {
  System.out.println("Deny");
}`,
      csharp: `if (role == "ADMIN" && active) {
  Console.WriteLine("Allow");
} else {
  Console.WriteLine("Deny");
}`,
      c: `if (strcmp(role, "ADMIN") == 0 && active) {
  printf("Allow\\n");
} else {
  printf("Deny\\n");
}`,
      python: `if role == "ADMIN" and active:
  print("Allow")
else:
  print("Deny")`
    },
    diffNoteKm: 'ប្រយ័ត្ន String comparison: JS ប្រើ === | C#/Python ប្រើ == | Java ប្រើ .equals() | C ប្រើ strcmp() == 0។'
  },
  {
    id: 'loops',
    topicKm: '៤. ដើរ Loop លើបញ្ជីទិន្នន័យ (For-Each)',
    topicEn: 'Iterating Over Lists',
    meaningKm: 'ទោះភាសាណាក៏មានទម្រង់ដើរម្ដង ១ ធាតុដោយមិនបាច់ខ្វល់ Index ដែរ (for...of ក្នុង JS, foreach ក្នុង C#, : ក្នុង Java)។',
    snippets: {
      js: `const items = ["JS", "Java", "SQL"];
for (const item of items) {
  console.log(item);
}`,
      java: `List<String> items = List.of("JS", "Java", "SQL");
for (String item : items) {
  System.out.println(item);
}`,
      csharp: `var items = new List<string> { "JS", "Java", "SQL" };
foreach (var item in items) {
  Console.WriteLine(item);
}`,
      c: `const char* items[] = {"JS", "Java", "SQL"};
for (int i = 0; i < 3; i++) {
  printf("%s\\n", items[i]);
}`,
      python: `items = ["JS", "Java", "SQL"]
for item in items:
  print(item)`
    },
    diffNoteKm: 'ចំណាំក្នុង JS៖ ប្រើ for...of សម្រាប់ Array (យកតម្លៃ) — កុំច្រឡំជាមួយ for...in (យក Key/Index)!'
  },
  {
    id: 'arrays',
    topicKm: '៥. ច្រោះ & បំប្លែង Array / List (Filter & Map)',
    topicEn: 'Filter & Transform Lists',
    meaningKm: 'JS មាន .filter().map() ផ្ទាល់លើ Array។ Java ប្រើ .stream() ហើយ C# ប្រើ LINQ (.Where().Select())។',
    snippets: {
      js: `const nums = [1, 2, 3, 4];
const doubledEvens = nums
  .filter(n => n % 2 === 0)
  .map(n => n * 2); // [4, 8]`,
      java: `List<Integer> nums = List.of(1, 2, 3, 4);
List<Integer> doubledEvens = nums.stream()
  .filter(n -> n % 2 == 0)
  .map(n -> n * 2)
  .toList();`,
      csharp: `var nums = new[] { 1, 2, 3, 4 };
var doubledEvens = nums
  .Where(n => n % 2 == 0)
  .Select(n => n * 2)
  .ToList();`,
      c: `int nums[] = {1, 2, 3, 4};
for (int i = 0; i < 4; i++) {
  if (nums[i] % 2 == 0) printf("%d ", nums[i] * 2);
}`,
      python: `nums = [1, 2, 3, 4]
doubled_evens = [n * 2 for n in nums if n % 2 == 0]`
    },
    diffNoteKm: 'JS (.filter/.map) ↔ Java Stream (.filter/.map) ↔ C# LINQ (.Where/.Select) គឺគំនិតតែមួយបេះបិទ!'
  },
  {
    id: 'maps',
    topicKm: '៦. Object / HashMap / Dictionary (Key → Value)',
    topicEn: 'Objects, Maps & Dictionaries',
    meaningKm: 'JS ប្រើ Object { } ឬ new Map() ដែលងាយបំផុត (ប្រហាក់ប្រហែល JSON) — ចំណែក Java/C# ប្រើ HashMap/Dictionary។',
    snippets: {
      js: `const prices = { mouse: 15, kb: 35 }; // Object
prices.usb = 10;
console.log(prices.mouse ?? 0);`,
      java: `Map<String, Integer> prices = new HashMap<>();
prices.put("mouse", 15);
System.out.println(prices.getOrDefault("mouse", 0));`,
      csharp: `var prices = new Dictionary<string, int> { ["mouse"] = 15 };
prices["usb"] = 10;
Console.WriteLine(prices.GetValueOrDefault("mouse", 0));`,
      c: `// C មិនមាន HashMap ស្រាប់ទេ -> ប្រើ struct array ឬ library
typedef struct { char key[20]; int price; } Item;
Item p = {"mouse", 15};`,
      python: `prices = {"mouse": 15, "kb": 35}
prices["usb"] = 10
print(prices.get("mouse", 0))`
    },
    diffNoteKm: 'JS Object { key: val } គឺជាមូលដ្ឋាននៃ JSON ដែលគ្រប់ Backend (Java, C#, Python) ផ្ញើមក Frontend!'
  },
  {
    id: 'functions',
    topicKm: '៧. បង្កើត Function / Method & Default Parameter',
    topicEn: 'Functions & Lambdas',
    meaningKm: 'JS អាចសរសេរ function name() ឬ Arrow Function const name = () => ... និងដាក់ Default parameter បានភ្លាម។',
    snippets: {
      js: `function addTax(price, rate = 0.1) {
  return price * (1 + rate);
}
const double = (x) => x * 2;`,
      java: `public double addTax(double price, double rate) {
  return price * (1 + rate);
}
Function<Integer, Integer> dbl = x -> x * 2;`,
      csharp: `double AddTax(double price, double rate = 0.1) {
  return price * (1 + rate);
}
Func<int, int> dbl = x => x * 2;`,
      c: `double addTax(double price, double rate) {
  return price * (1.0 + rate);
}`,
      python: `def add_tax(price, rate=0.1):
  return price * (1 + rate)
double = lambda x: x * 2`
    },
    diffNoteKm: 'JS & C# ប្រើ => សម្រាប់ Lambda/Arrow | Java ប្រើ -> | Python ប្រើ lambda x: ...'
  },
  {
    id: 'oop',
    topicKm: '៨. OOP Class, Constructor & Private Field',
    topicEn: 'Classes & Encapsulation',
    meaningKm: 'JS Class ប្រើ constructor(...) និង #field សម្រាប់ Private — គំនិត OOP ដូច Java និង C# ទាំងស្រុង!',
    snippets: {
      js: `class User {
  #pin;
  constructor(name, pin) { this.name = name; this.#pin = pin; }
  greet() { return \`Hi \${this.name}\`; }
}`,
      java: `public class User {
  private String name, pin;
  public User(String name, String pin) { this.name = name; this.pin = pin; }
  public String greet() { return "Hi " + name; }
}`,
      csharp: `public class User {
  private string _pin;
  public string Name { get; }
  public User(string name, string pin) { Name = name; _pin = pin; }
  public string Greet() => $"Hi {Name}";
}`,
      c: `// C មិនមាន Class ទេ -> ប្រើ struct + functions ដាច់ដោយឡែក
typedef struct { char name[50]; } User;`,
      python: `class User:
  def __init__(self, name, pin):
    self.name = name
    self.__pin = pin  # Private name mangling`
    },
    diffNoteKm: 'JS Class ប្រើ "constructor(...)" និង "this." | Java/C# ប្រើឈ្មោះ Class ជា Constructor | Python ប្រើ "__init__(self, ...)"។'
  },
  {
    id: 'async',
    topicKm: '៩. Async / Await & ហៅ API (HTTP)',
    topicEn: 'Async API Calls',
    meaningKm: 'JS ប្រើ async/await + fetch() ជាមួយ try/catch — ស្រដៀង C# async Task / await និង Java HttpClient!',
    snippets: {
      js: `async function loadUser(id) {
  const res = await fetch(\`/api/users/\${id}\`);
  if (!res.ok) throw new Error(res.status);
  return await res.json();
}`,
      java: `HttpRequest req = HttpRequest.newBuilder(URI.create(url)).GET().build();
HttpResponse<String> res = client.send(req, BodyHandlers.ofString());`,
      csharp: `public async Task<string> LoadUserAsync(int id) {
  var res = await httpClient.GetAsync($"/api/users/{id}");
  res.EnsureSuccessStatusCode();
  return await res.Content.ReadAsStringAsync();
}`,
      c: `// C ប្រើ libcurl (blocking network socket)`,
      python: `import requests
res = requests.get(f"https://api.example.com/users/{id}")
data = res.json()`
    },
    diffNoteKm: 'JS & C# ប្រើ Keyword "async / await" ដូចគ្នាបេះបិទ ដើម្បីកុំឱ្យ UI ឬ Thread គាំងពេលរង់ចាំ Network!'
  }
];

export const JS_CONNECTIONS = [
  {
    id: 'conn-html-css',
    titleKm: '១. JS ភ្ជាប់ជាមួយ HTML & CSS (នៅ Frontend Browser)',
    subtitle: 'HTML = គ្រោងឆ្អឹង • CSS = សម្រស់/ពណ៌ • JS = ចលនា & Logic',
    howItWorksKm: 'Browser បង្កើត DOM Tree ពី HTML។ JS ចាប់ Element ដោយ querySelector() ស្ដាប់ Event (click/input) រួចប្ដូរអក្សរ (.textContent) ឬប្ដូរ CSS Class (.classList.toggle)។',
    code: `<!-- HTML -->
<button id="buyBtn" class="btn">ទិញឥឡូវ</button>
<span id="countText">0</span>

<script>
  // JS ភ្ជាប់ HTML & CSS
  let count = 0;
  const btn = document.querySelector("#buyBtn");
  const countEl = document.querySelector("#countText");

  btn.addEventListener("click", () => {
    count++;
    countEl.textContent = count;          // ប្ដូរ HTML
    btn.classList.toggle("btn-active");   // ប្ដូរ CSS Class
  });
</script>`
  },
  {
    id: 'conn-react-vue',
    titleKm: '២. JS ក្នុង React / Vue (State → UI ស្វ័យប្រវត្តិ)',
    subtitle: 'មិនបាច់ហៅ querySelector ដោយដៃទៀតទេ — ប្ដូរ Data នោះ HTML ប្ដូរតាម!',
    howItWorksKm: 'ក្នុង React (JSX) ឬ Vue (Template) អ្នកសរសេរ HTML ជាមួយ JS ផ្ទាល់ដោយប្រើ { } (React) ឬ {{ }} (Vue)។ ពេល State ប្ដូរ UI Re-render ដោយស្វ័យប្រវត្តិ។',
    code: `// React JSX (JS + HTML ក្នុង File តែមួយ)
function CartButton() {
  const [count, setCount] = useState(0);
  return (
    <button
      onClick={() => setCount(count + 1)}
      className={count > 0 ? "bg-emerald-600 text-white" : "bg-slate-200"}
    >
      កន្ត្រកទំនិញ ({count})
    </button>
  );
}`
  },
  {
    id: 'conn-backend-sql',
    titleKm: '៣. JS ភ្ជាប់ជាមួយ Backend (Java Spring / Node / C#) & SQL Database',
    subtitle: 'JS (Browser) ◀── JSON + HTTP ──▶ Backend API ◀── SQL ──▶ MySQL',
    howItWorksKm: 'JS ក្នុង Browser មិនអាចតភ្ជាប់ MySQL ផ្ទាល់បានទេ (ដើម្បីសុវត្ថិភាព Password)។ JS ផ្ញើ HTTP fetch() ជា JSON ទៅ Backend (Java/C#/Node) ហើយ Backend រត់ SQL Query រួចផ្ញើ JSON ត្រឡប់មកឱ្យ JS បង្ហាញលើ HTML!',
    code: `// 1. JS (Frontend) ហៅ API ទៅ Java Spring Boot / Node.js
const res = await fetch("http://localhost:8080/api/products?inStock=true");
const products = await res.json(); // បាន Array ពី Backend JSON!

// 2. Java Backend ទទួល Request រួចទាញពី MySQL
// @GetMapping("/api/products")
// SELECT id, name, price FROM products WHERE stock > 0;`
  }
];
