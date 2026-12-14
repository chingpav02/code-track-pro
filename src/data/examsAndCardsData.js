export const EXAM_SETS = [
  {
    id: 'exam-logic',
    titleKm: 'ប្រឡង Level 1៖ Logic, Memory & Array',
    titleEn: 'Core Logic & Memory Trace',
    pillar: 'logic',
    durationSec: 480,
    questions: [
      {
        id: 'q-log-1',
        promptKm: 'តើលទ្ធផលនៃកូដ JavaScript ខាងក្រោមជាអ្វី?\nconst a = { score: 10 };\nconst b = a;\nb.score = 25;\nconsole.log(a.score);',
        options: ['10', '25', 'undefined', 'Error ព្រោះ const កែមិនបាន'],
        correctIndex: 1,
        explanationKm: 'a និង b ផ្ទុក Reference ចង្អុលទៅ Object តែមួយក្នុង Heap Memory។ ដូច្នេះពេល b.score ប្ដូរ a.score ក៏ឃើញ 25 ដែរ។'
      },
      {
        id: 'q-log-2',
        promptKm: 'ហេតុអ្វីបានជាការប្រើ Guard Clause (if (!user) return;) នៅដើម Function ល្អជាង if/else ត្រួតគ្នាជ្រៅ?',
        options: [
          'ព្រោះវាធ្វើឱ្យ CPU រត់លឿនជាង ១០ ដង',
          'កាត់បន្ថយការត្រួតគ្នា (nesting) ងាយអាន និងចាប់ Error ភ្លាមៗ',
          'ព្រោះ JavaScript ហាមប្រើ else',
          'ដើម្បីលាក់ Variable មិនឱ្យ Scope ខាងក្រៅឃើញ'
        ],
        correctIndex: 1,
        explanationKm: 'Guard Clause ដោះស្រាយករណីខុស ឬទទេជាមុនសិន រួច return ចេញភ្លាម ធ្វើឱ្យកូដស្នូលនៅរាបស្មើ និងងាយអាននៅក្រុមហ៊ុន។'
      },
      {
        id: 'q-log-3',
        promptKm: 'ក្នុង Array method តើ method ណាដែលប្រើសម្រាប់ "បង្កើត Array ថ្មីដែលមានប្រវែងស្មើដើម តែបំប្លែងទម្រង់ធាតុនីមួយៗ"?',
        options: ['filter()', 'find()', 'map()', 'forEach()'],
        correctIndex: 2,
        explanationKm: 'map() បំប្លែងធាតុនីមួយៗទៅជា Array ថ្មីដែលមានចំនួនធាតុដូចដើម។ filter() សម្រាប់ជ្រើសរើស find() រកតែ ១ ដំបូង។'
      },
      {
        id: 'q-log-4',
        promptKm: 'តើ typeof null ក្នុង JavaScript ត្រឡប់មកវិញជាអ្វី?',
        options: ['"null"', '"undefined"', '"object"', '"boolean"'],
        correctIndex: 2,
        explanationKm: 'នេះជា Bug ប្រវត្តិសាស្ត្រក្នុង JS: typeof null === "object"។ ដូច្នេះត្រូវពិនិត្យ value === null ដោយផ្ទាល់។'
      },
      {
        id: 'q-log-5',
        promptKm: 'បើចង់រកផលិតផលដំបូងបំផុតដែលមាន id === 5 ក្នុង Array 10,000 ធាតុ តើ method ណាសមស្របបំផុត?',
        options: ['filter()[0]', 'find()', 'map()', 'reduce()'],
        correctIndex: 1,
        explanationKm: 'find() ឈប់រត់ភ្លាមៗពេលរកឃើញធាតុទី ១ ដែលត្រូវលក្ខខណ្ឌ ចំណេញពេលវេលាជាង filter() ដែលរត់ដល់ចប់ Array។'
      },
      {
        id: 'q-log-6',
        promptKm: 'តើអ្វីជា "Pure Function" ដែលគេនិយមសរសេរក្នុង Frontend/Backend ស្អាត?',
        options: [
          'Function ដែលមិនទទួល Parameter',
          'Input ដូចគ្នា តែងឱ្យ Output ដូចគ្នា និងមិនកែប្រែទិន្នន័យខាងក្រៅ (No Side Effects)',
          'Function ដែលហៅ Database ដោយផ្ទាល់',
          'Function ដែលមានតែ ១ បន្ទាត់'
        ],
        correctIndex: 1,
        explanationKm: 'Pure Function ងាយ Test (Unit Test) និងមិនបង្ក Bug លួចលាក់ដោយការកែ Global variable ឬ Mutate input ឡើយ។'
      },
      {
        id: 'q-log-7',
        promptKm: 'ក្នុងការប្រៀបធៀប String នៅក្នុង Java តើត្រូវប្រើអ្វីទើបត្រឹមត្រូវ?',
        options: ['str1 == str2', 'str1.equals(str2)', 'str1 === str2', 'str1.compare(str2)'],
        correctIndex: 1,
        explanationKm: 'ក្នុង Java == ប្រៀបធៀបអាសយដ្ឋាន Memory (Reference) ចំពោះ Object/String។ ត្រូវប្រើ .equals() ដើម្បីប្រៀបធៀបតម្លៃអក្សរពិត។'
      },
      {
        id: 'q-log-8',
        promptKm: 'តើលទ្ធផលនៃ [1, 2, 3].reduce((acc, n) => acc + n, 10) គឺប៉ុន្មាន?',
        options: ['6', '10', '16', '13'],
        correctIndex: 2,
        explanationKm: 'reduce ចាប់ផ្ដើមដោយតម្លៃដំបូង acc = 10 រួចបូក 1 + 2 + 3 = 16។'
      }
    ]
  },
  {
    id: 'exam-oop',
    titleKm: 'ប្រឡង Level 2៖ OOP (4 Pillars & Architecture)',
    titleEn: 'OOP, Inheritance & Polymorphism',
    pillar: 'oop',
    durationSec: 540,
    questions: [
      {
        id: 'q-oop-1',
        promptKm: 'សសរស្ដម្ភ OOP មួយណាដែលលាក់ field (private balance) ហើយអនុញ្ញាតឱ្យកែតាម Method ដែលមាន Validation ប៉ុណ្ណោះ?',
        options: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Overloading'],
        correctIndex: 2,
        explanationKm: 'Encapsulation ការពារទិន្នន័យខាងក្នុង (State) កុំឱ្យកូដខាងក្រៅកែផ្ដេសផ្ដាស (ឧ. ដាក់ទឹកប្រាក់អវិជ្ជមាន)។'
      },
      {
        id: 'q-oop-2',
        promptKm: 'នៅក្រុមហ៊ុន ពេលមាន PaymentMethod.pay() ហើយ ABA, Wing, VisaCard អនុវត្ត pay() ផ្សេងៗគ្នា តើនេះជាអ្វី?',
        options: ['Encapsulation', 'Runtime Polymorphism (Overriding)', 'Compile-time Overloading', 'Recursion'],
        correctIndex: 1,
        explanationKm: 'CheckoutService ហៅ method.pay(amount) តែមួយ តែដំណើរការតាមប្រភេទ Object ពិតពេល Run — នេះជា Runtime Polymorphism។'
      },
      {
        id: 'q-oop-3',
        promptKm: 'តើ Composition ("has-a") ជារឿយៗប្រសើរជាង Inheritance ("is-a") នៅពេលណា?',
        options: [
          'គ្រប់ពេលដែលគ្រាន់តែចង់ខ្ចី Method ពី Class ផ្សេងមកប្រើ ដោយគ្មានទំនាក់ទំនងឪពុក-កូនពិត',
          'ពេល Class មាន Constructor ច្រើន',
          'ពេលប្រើ Interface មិនបាន',
          'ពេលសរសេរ Database SQL'
        ],
        correctIndex: 0,
        explanationKm: 'Inheritance បង្កើតភាពជាប់ស្អិត (Tight Coupling)។ បើ OrderService ត្រូវការ EmailSender គួរប្រើ Composition (inject EmailSender ចូល) មិនមែន extends EmailSender ទេ។'
      },
      {
        id: 'q-oop-4',
        promptKm: 'តើភាពខុសគ្នាសំខាន់រវាង Interface និង Abstract Class (ក្នុង Java) គឺជាអ្វី?',
        options: [
          'Interface អាច extends បានតែ ១, Abstract Class implements បានច្រើន',
          'Class អាច implements Interface បានច្រើន តែ extends Abstract Class បានតែ ១ (និង Abstract Class អាចមាន state/constructor)',
          'Interface ប្រើសម្រាប់ Loop ប៉ុណ្ណោះ',
          'គ្មានភាពខុសគ្នាទាល់តែសោះ'
        ],
        correctIndex: 1,
        explanationKm: 'Interface កំណត់ Contract/សមត្ថភាព (implements បានច្រើន); Abstract Class ផ្ដល់ប្លង់មេរួមមាន fields/constructor (extends បានតែ ១)។'
      },
      {
        id: 'q-oop-5',
        promptKm: 'ពាក្យគន្លឹះ super(...) ក្នុង Constructor របស់ Subclass ប្រើសម្រាប់ធ្វើអ្វី?',
        options: [
          'បង្កើត Global variable',
          'ហៅ Constructor របស់ Parent Class ដើម្បីកំណត់តម្លៃដំបូងឱ្យ fields មេ',
          'លុប Object ចេញពី Heap',
          'បញ្ឈប់ Polymorphism'
        ],
        correctIndex: 1,
        explanationKm: 'super(...) បញ្ជូនទិន្នន័យទៅ Constructor របស់ Parent Class (ឧ. BaseEntity ឬ User) មុនពេល Subclass បន្ថែម fields ផ្ទាល់ខ្លួន។'
      },
      {
        id: 'q-oop-6',
        promptKm: 'Method Overloading ខុសពី Method Overriding យ៉ាងដូចម្ដេច?',
        options: [
          'Overloading: ឈ្មោះដូចគ្នា តែខុស Parameters ក្នុង Class តែមួយ; Overriding: Subclass សរសេរឡើងវិញនូវ Method Parent ដែលមាន Signature ដូចគ្នា',
          'Overloading ប្រើតែក្នុង JavaScript',
          'Overriding ហាមប្រើជាមួយ Interface',
          'ទាំងពីរដូចគ្នា ១០០%'
        ],
        correctIndex: 0,
        explanationKm: 'Overloading = Compile-time polymorphism (ខុស parameters); Overriding = Runtime polymorphism (Subclass កែឥរិយាបថ Parent)។'
      },
      {
        id: 'q-oop-7',
        promptKm: 'គោលការណ៍ "Single Responsibility Principle (S ក្នុង SOLID)" មានន័យយ៉ាងណា?',
        options: [
          'កម្មវិធីទាំងមូលត្រូវសរសេរក្នុង File តែមួយ',
          'Class ឬ Module មួយគួរមានតួនាទី និងហេតុផលក្នុងការផ្លាស់ប្ដូរតែមួយប៉ុណ្ណោះ',
          'Class មួយអាចមាន Method តែ ១',
          'ត្រូវប្រើ Inheritance គ្រប់កន្លែង'
        ],
        correctIndex: 1,
        explanationKm: 'ឧ. UserValidator ឆែកទិន្នន័យ, UserRepository និយាយជាមួយ DB, EmailService ផ្ញើមែល — បំបែកដាច់គ្នាងាយកែ និងងាយ Test។'
      },
      {
        id: 'q-oop-8',
        promptKm: 'ហេតុអ្វីបានជា Backend ក្រុមហ៊ុននិយម Inject "UserRepository" (Interface) ចូល "UserService" ជំនួសឱ្យ new MySQLUserRepository() ដោយផ្ទាល់?',
        options: [
          'ដើម្បីអាចដោះដូរ Implementation (MySQL ↔ MockRepo ពេល Unit Test) ដោយមិនបាច់កែកូដ Service',
          'ដើម្បីឱ្យ File ធំជាងមុន',
          'ព្រោះពាក្យ new ប្រើមិនបានក្នុង Service',
          'ដើម្បីឱ្យ Database រត់ដោយមិនបាច់មាន Password'
        ],
        correctIndex: 0,
        explanationKm: 'នេះជា Dependency Inversion + Abstraction: Service ពឹងលើ Interface មិនពឹងលើ Database ជាក់លាក់ទេ។'
      }
    ]
  },
  {
    id: 'exam-dsa',
    titleKm: 'ប្រឡង Level 3៖ Data Structures & Algorithms',
    titleEn: 'Big-O, HashMap, Stack/Queue & Search',
    pillar: 'dsa',
    durationSec: 540,
    questions: [
      {
        id: 'q-dsa-1',
        promptKm: 'បើអ្នកមាន Array 100,000 ធាតុ ហើយប្រើ Loop ២ ជាន់ (Nested Loop) ដើម្បីរកគូស្ទួន តើ Time Complexity គឺប៉ុន្មាន?',
        options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
        correctIndex: 3,
        explanationKm: 'Loop ត្រួតគ្នាជាន់លើទិន្នន័យដដែលមាន Complexity O(n²) — 100,000² = 10 ពាន់លានប្រតិបត្តិការ (យឺតខ្លាំង)។ ប្រើ HashSet កាត់បន្ថយមក O(n)!'
      },
      {
        id: 'q-dsa-2',
        promptKm: 'តើ Data Structure ណាដែលល្អបំផុតសម្រាប់ទាញយកតម្លៃតាម Key (ឧ. userId → userObject) ក្នុងល្បឿនជាមធ្យម O(1)?',
        options: ['Linked List', 'HashMap / JS Map / Object', 'Stack', 'Unsorted Array'],
        correctIndex: 1,
        explanationKm: 'HashMap គណនា Hash ពី Key ដើម្បីរត់ត្រង់ទៅ Bucket ក្នុង O(1) មិនបាច់ដើររកពីដើមដល់ចប់ទេ។'
      },
      {
        id: 'q-dsa-3',
        promptKm: 'Stack ដើរតាមគោលការណ៍អ្វី ហើយប្រើនៅឯណាក្នុងប្រព័ន្ធពិត?',
        options: [
          'FIFO — ប្រើសម្រាប់ជួរកុម្ម៉ង់',
          'LIFO (ចូលក្រោយ ចេញមុន) — ប្រើសម្រាប់ Undo/Redo, Function Call Stack & ឆែកវង់ក្រចក',
          'Random Access — ប្រើសម្រាប់ Sorting',
          'Tree Traversal — ប្រើតែក្នុង SQL'
        ],
        correctIndex: 1,
        explanationKm: 'Stack ជា LIFO (Last-In, First-Out): ធាតុដាក់ចូលចុងក្រោយ (push) ត្រូវទាញចេញមុន (pop)។'
      },
      {
        id: 'q-dsa-4',
        promptKm: 'ដើម្បីអាចប្រើ Binary Search O(log n) បាន តើ Array ត្រូវតែមានលក្ខខណ្ឌអ្វីជាមុន?',
        options: [
          'ត្រូវមានចំនួនធាតុជាលេខគូ',
          'ត្រូវតម្រៀបលំដាប់រួចជាស្រេច (Sorted)',
          'ត្រូវមានតែលេខវិជ្ជមាន',
          'មិនចាំបាច់មានលក្ខខណ្ឌអ្វីទេ'
        ],
        correctIndex: 1,
        explanationKm: 'Binary Search កាត់ពាក់កណ្ដាលបាន លុះត្រាតែទិន្នន័យ Sorted ទើបដឹងថាគួរបោះចោលផ្នែកឆ្វេង ឬស្ដាំ។'
      },
      {
        id: 'q-dsa-5',
        promptKm: 'ប្រសិនបើ Array មាន 1,000,000 ធាតុ (Sorted) តើ Binary Search ត្រូវការជំហានប្រៀបធៀបអតិបរមាប្រហែលប៉ុន្មានដង?',
        options: ['500,000 ដង', '10,000 ដង', 'ប្រហែល 20 ដង', '1,000 ដង'],
        correctIndex: 2,
        explanationKm: 'ព្រោះ log₂(1,000,000) ≈ 20! កាត់ពាក់កណ្ដាលត្រឹម ២០ ដងគត់ បើធៀបនឹង Linear Search ១ លានដង។'
      },
      {
        id: 'q-dsa-6',
        promptKm: 'Queue (FIFO: First-In, First-Out) សមស្របបំផុតសម្រាប់ករណីមួយណា?',
        options: [
          'មុខងារ Undo Ctrl+Z',
          'រៀបចំជួរផ្ញើ Email / Print Job / Order Processing តាមលំដាប់មុនក្រោយ',
          'រក្សាទុក Key-Value Cache',
          'បញ្ច្រាស String'
        ],
        correctIndex: 1,
        explanationKm: 'អ្នកកុម្ម៉ង់មុន ឬ Job ចូលមុន ត្រូវបានដោះស្រាយមុន (FIFO)។'
      },
      {
        id: 'q-dsa-7',
        promptKm: 'ក្នុងបញ្ហា Two Sum (រក ២ លេខបូកគ្នាស្មើ target) ហេតុអ្វីយើងប្រើ HashMap?',
        options: [
          'ដើម្បីរក្សាទុកលេខដែលបានជួបរួច និងឆែក (target - current) ក្នុង O(1) ធ្វើឱ្យរត់ចប់ត្រឹម O(n)',
          'ព្រោះ Array រក្សាទុកលេខអវិជ្ជមានមិនបាន',
          'ដើម្បីតម្រៀប Array ឱ្យធំជាងមុន',
          'ដើម្បីបង្កើន Space Complexity ឱ្យស្មើ O(n²)'
        ],
        correctIndex: 0,
        explanationKm: 'ជំនួសឱ្យ Loop ២ ជាន់ O(n²) យើងចំណាំលេខដែលឆ្លងកាត់ក្នុង HashMap រួចសួរថា "តើមាន complement នៅក្នុង Map ហើយឬនៅ?" ក្នុង O(1)។'
      },
      {
        id: 'q-dsa-8',
        promptKm: 'Database Index (B-Tree) មានប្រយោជន៍ដូច Algorithm ណាក្នុងការស្វែងរកទិន្នន័យ?',
        options: [
          'អាចស្វែងរកលឿន O(log n) ជំនួសឱ្យការអានគ្រប់ Row ក្នុង Table (Full Table Scan O(n))',
          'លុបទិន្នន័យស្ទួនដោយស្វ័យប្រវត្តិគ្រប់ Column',
          'បង្កើត CSS ឱ្យ Frontend',
          'ជំនួស Primary Key ទាំងស្រុង'
        ],
        correctIndex: 0,
        explanationKm: 'B-Tree Index រក្សាទុក Key តាមលំដាប់ដើមឈើមានតុល្យភាព ជួយឱ្យ SELECT ... WHERE email = ? លឿនខ្លាំងទោះមានរាប់លាន Rows។'
      }
    ]
  },
  {
    id: 'exam-web-sql-git',
    titleKm: 'ប្រឡង Level 4–5៖ Web API, SQL & Git Workplace',
    titleEn: 'HTTP, SQL Joins & Git Workflow',
    pillar: 'webSql',
    durationSec: 540,
    questions: [
      {
        id: 'q-wsg-1',
        promptKm: 'ពេល Backend ទទួល Request ដែល Client មិនទាន់ Login ឬ Token ខុស តើ HTTP Status Code ណាត្រឹមត្រូវបំផុត?',
        options: ['200 OK', '401 Unauthorized', '404 Not Found', '500 Internal Server Error'],
        correctIndex: 1,
        explanationKm: '401 Unauthorized = មិនទាន់ផ្ទៀងផ្ទាត់អត្តសញ្ញាណ (Login/Token); 403 Forbidden = ស្គាល់អត្តសញ្ញាណតែគ្មានសិទ្ធិ; 404 = រកធនធានមិនឃើញ; 500 = កំហុសកូដ Server។'
      },
      {
        id: 'q-wsg-2',
        promptKm: 'ក្នុង REST API តើ HTTP Method ណាប្រើសម្រាប់ "បង្កើតទិន្នន័យថ្មី" និង "លុបទិន្នន័យ"?',
        options: ['GET & PUT', 'POST & DELETE', 'PUT & GET', 'PATCH & POST'],
        correctIndex: 1,
        explanationKm: 'POST = Create (201 Created), GET = Read, PUT/PATCH = Update, DELETE = Delete។'
      },
      {
        id: 'q-wsg-3',
        promptKm: 'ក្នុង SQL តើ INNER JOIN ខុសពី LEFT JOIN ដូចម្ដេច?',
        options: [
          'INNER JOIN យកតែ Row ដែលមានគូត្រូវគ្នាទាំងសងខាង; LEFT JOIN យកគ្រប់ Row ពីតារាងឆ្វេង ទោះតារាងស្ដាំគ្មានទិន្នន័យ (NULL) ក៏ដោយ',
          'LEFT JOIN លឿនជាង ១០០ ដងជានិច្ច',
          'INNER JOIN ប្រើបានតែជាមួយ DELETE',
          'ដូចគ្នាទាំងស្រុង'
        ],
        correctIndex: 0,
        explanationKm: 'ឧ. បើចង់បង្ហាញ "បញ្ជីអតិថិជនទាំងអស់ ទោះមិនទាន់ធ្លាប់កុម្ម៉ង់សោះ" ត្រូវប្រើ customers LEFT JOIN orders។'
      },
      {
        id: 'q-wsg-4',
        promptKm: 'ហេតុអ្វីបានជាត្រូវប្រើ Parameterized Query (PreparedStatement ? ក្នុង JDBC/SQL) ជំនួសឱ្យការត String (+ userInput)?',
        options: [
          'ដើម្បីការពារ SQL Injection Attack និងអនុញ្ញាតឱ្យ DB cache query plan',
          'ព្រោះ SQL មិនស្គាល់សញ្ញាបូក',
          'ដើម្បីឱ្យ Table ក្លាយជា NoSQL',
          'ដើម្បីមិនបាច់ប្រើ WHERE'
        ],
        correctIndex: 0,
        explanationKm: 'បើត String ផ្ទាល់ អ្នកវាយប្រហារអាចបញ្ចូល `\' OR 1=1 --` ដើម្បីចូលប្រព័ន្ធឬទាញទិន្នន័យទាំងអស់! PreparedStatement បំបែកកូដ SQL ចេញពីទិន្នន័យដាច់។'
      },
      {
        id: 'q-wsg-5',
        promptKm: 'ពេលចាប់ផ្ដើមធ្វើ Feature ថ្មីនៅក្រុមហ៊ុន តើជំហាន Git ណាត្រឹមត្រូវបំផុត?',
        options: [
          'សរសេរលើ main ផ្ទាល់ហើយ git push --force',
          'git checkout main → git pull → git checkout -b feat/login-validation → code → commit → push & open PR',
          'លុប folder .git ចោលរាល់ថ្ងៃ',
          'Copy folder ដាក់ USB ផ្ញើឱ្យ Senior'
        ],
        correctIndex: 1,
        explanationKm: 'ត្រូវ update main ឱ្យថ្មីសិន រួចបង្កើត feature branch ដាច់ដោយឡែក ហើយបើក Pull Request (PR) ឱ្យក្រុម Review មុន Merge។'
      },
      {
        id: 'q-wsg-6',
        promptKm: 'ក្នុង Git តើសញ្ញា <<<<<<< HEAD ... ======= ... >>>>>>> feature មានន័យយ៉ាងណា?',
        options: [
          'Server កំពុង Upgrade',
          'មាន Merge Conflict លើបន្ទាត់នោះ ដែលត្រូវបើករើស ឬផ្សំកូដដោយដៃ មុន git add & commit',
          'កូដត្រូវបាន Deploy រួចហើយ',
          'ជា Comment ស្វ័យប្រវត្តិរបស់ Prettier'
        ],
        correctIndex: 1,
        explanationKm: 'ខាងលើ ======= ជាកូដ branch បច្ចុប្បន្ន (HEAD) ខាងក្រោម ======= ជាកូដ branch ចូលមក។ ត្រូវលុបសញ្ញា marker ទាំង ៣ ចោលក្រោយរើសកូដត្រូវ។'
      },
      {
        id: 'q-wsg-7',
        promptKm: 'តើ async / await ក្នុង JavaScript ដោះស្រាយបញ្ហាអ្វី?',
        options: [
          'ធ្វើឱ្យកូដរត់ Parallel លើ 100 CPU',
          'សរសេរកូដរង់ចាំ Promise (ដូចជា fetch API) ឱ្យមើលទៅស្អាតតាមលំដាប់ ប៉ុន្តែមិន Freeze UI ហើយចាប់ Error ដោយ try/catch',
          'បំប្លែង JavaScript ទៅជា Java',
          'លុប JSON parse error'
        ],
        correctIndex: 1,
        explanationKm: 'async/await ជួយកុំឱ្យកើត Callback Hell និងអាចប្រើ try { const res = await fetch(...); } catch (err) {} បានស្អាត។'
      },
      {
        id: 'q-wsg-8',
        promptKm: 'ពេល Frontend ហៅ API ជោគជ័យតែទិន្នន័យមិនចេញលើអេក្រង់ តើជំហាន Debug ដំបូងបំផុតគួរធ្វើអ្វី?',
        options: [
          'Reinstall Windows',
          'បើក Browser DevTools (Console + Network Tab) មើល Status Code, Request Payload និង Response JSON ពិតប្រាកដ',
          'សរសេរ Component ថ្មីទាំងស្រុងដោយមិនមើល Error',
          'ប្ដូរឈ្មោះ Folder'
        ],
        correctIndex: 1,
        explanationKm: 'Network Tab ប្រាប់ភ្លាមថា Request ចេញត្រូវ URL/Method ឬអត់ និង Backend ឆ្លើយមកវិញ Status/JSON អ្វីពិតប្រាកដ។'
      }
    ]
  },
  {
    id: 'exam-interview-mix',
    titleKm: 'ប្រឡងត្រៀមសម្ភាសន៍ Junior Developer (ចម្រុះ)',
    titleEn: 'Junior Dev Technical Interview Mock',
    pillar: 'debugging',
    durationSec: 600,
    questions: [
      {
        id: 'q-int-1',
        promptKm: 'អ្នកសម្ភាសន៍សួរ៖ "តើ NullPointerException / TypeError: undefined ដោះស្រាយយ៉ាងដូចម្ដេចពេលអាន Stack Trace?"',
        options: [
          'អានពីបន្ទាត់ដំបូងនៃ Stack Trace រក File & Line number ដែលកូដខ្លួនឯងបង្ក ពិនិត្យតម្លៃ null/undefined មុនហៅ property/method',
          'បិទ Console log ចោល',
          'ដាក់ try/catch ទទេ (empty catch) គ្រប់ទីកន្លែង',
          'Restart កុំព្យូទ័រ'
        ],
        correctIndex: 0,
        explanationKm: 'Empty catch លាក់ Error ធ្វើឱ្យរក Bug មិនឃើញ។ ត្រូវអាន Stack Trace រក File+Line របស់យើង រួចការពារ Input ឬបង្ហាញ Error ឱ្យច្បាស់។'
      },
      {
        id: 'q-int-2',
        promptKm: 'អ្នកសម្ភាសន៍សួរ៖ "បើ API List Products យឺតខ្លាំង ៥ វិនាទី តើអ្នកពិនិត្យអ្វីខ្លះ?"',
        options: [
          'មើល Network latency, ពិនិត្យ SQL query (តើមាន N+1 query ឬខ្វះ Index លើ WHERE/JOIN ទេ?), បន្ថែម Pagination និងពិនិត្យ O(n²) loop',
          'បន្ថែម Spinner ឱ្យវិលលឿនជាងមុន',
          'បន្ថយទំហំ Font CSS',
          'ប្រើ var ជំនួស let'
        ],
        correctIndex: 0,
        explanationKm: 'Performance bottleneck ភាគច្រើនមកពី N+1 queries, ខ្វះ DB Index, គ្មាន Pagination (ទាញ ១០០,០០០ rows ម្ដង), ឬ O(n²) loop ក្នុង Backend/Frontend។'
      },
      {
        id: 'q-int-3',
        promptKm: 'តើ N+1 Query Problem ជាអ្វី?',
        options: [
          'Query ១ ទាញបញ្ជី 100 Orders រួច Loop 100 ដងទៀតដើម្បី Query ឈ្មោះ Customer ម្ដង ១ (សរុប 101 queries)',
          'ការបន្ថែម ១ Column ក្នុង SQL',
          'ការបូកលេខក្នុង Loop លើស ១',
          'Error ពេល Database ពេញ'
        ],
        correctIndex: 0,
        explanationKm: 'ដំណោះស្រាយ៖ ប្រើ SQL JOIN ឬ WHERE id IN (...) ដើម្បីទាញទិន្នន័យក្នុង ១–២ queries ប៉ុណ្ណោះ។'
      },
      {
        id: 'q-int-4',
        promptKm: 'ប្រសិនបើ Senior ផ្ញើ Comment លើ Pull Request របស់អ្នកថា "Please extract this logic and avoid mutating input", តើអ្នកគួរធ្វើដូចម្ដេច?',
        options: [
          'ខឹង ហើយបិទ Pull Request',
          'អរគុណ កែបំបែក Function ឱ្យតូចស្អាត កុំកែ input ផ្ទាល់ (ប្រើ copy) រួច push commit ថ្មីចូល PR ដដែល',
          'បង្កើត Repository ថ្មី',
          'ប្រាប់ថា "On my machine it works"'
        ],
        correctIndex: 1,
        explanationKm: 'Code Review ជារឿងធម្មតា និងជាឱកាសរៀនលឿនបំផុតនៅក្រុមហ៊ុន។ ការទទួល Feedback វិជ្ជមានសំខាន់ណាស់។'
      },
      {
        id: 'q-int-5',
        promptKm: 'តើភាពខុសគ្នារវាង Authentication (AuthN) និង Authorization (AuthZ) គឺជាអ្វី?',
        options: [
          'AuthN: អ្នកជានរណា? (Login/Password/JWT); AuthZ: អ្នកមានសិទ្ធិធ្វើអ្វីខ្លះ? (Admin vs User role)',
          'AuthN ប្រើក្នុង SQL, AuthZ ប្រើក្នុង CSS',
          'គ្មានភាពខុសគ្នាទេ',
          'AuthZ កើតមុន AuthN ជានិច្ច'
        ],
        correctIndex: 0,
        explanationKm: 'Login ជោគជ័យ (AuthN - 200) ប៉ុន្តែ User ធម្មតាចូលទំព័រ Delete Admin (AuthZ) ត្រូវបដិសេធដោយ 403 Forbidden។'
      },
      {
        id: 'q-int-6',
        promptKm: 'ក្នុង Git ហេតុអ្វីហាម Commit File `.env` (ដែលមាន Database Password / API Key) ចូល GitHub?',
        options: [
          'ព្រោះ File .env ធំពេក',
          'ព្រោះអ្នកដទៃ ឬ Hacker អាចឃើញ Secret Keys/Passwords ទោះលុបក្រោយក៏នៅក្នុង Git History ដែរ',
          'ព្រោះ Git មិនស្គាល់អក្សរតូច',
          'ព្រោះវាធ្វើឱ្យ CSS ខូច'
        ],
        correctIndex: 1,
        explanationKm: 'ត្រូវដាក់ .env ក្នុង .gitignore ជានិច្ច ហើយបង្កើតតែ .env.example (គ្មាន password ពិត) សម្រាប់ក្រុមការងារ។'
      },
      {
        id: 'q-int-7',
        promptKm: 'តើលក្ខណៈនៃ OOP ទាំង ៤ (4 Pillars) មានអ្វីខ្លះ?',
        options: [
          'HTML, CSS, JS, SQL',
          'Encapsulation, Abstraction, Inheritance, Polymorphism',
          'Stack, Queue, Tree, Graph',
          'Pull, Commit, Push, Merge'
        ],
        correctIndex: 1,
        explanationKm: 'សសរស្ដម្ភ OOP ទាំង ៤៖ Encapsulation (លាក់/ការពារ State), Abstraction (បង្ហាញតែ Contract), Inheritance (ស្នងពីមេ), Polymorphism (ទម្រង់ច្រើនតាម Object ពិត)។'
      },
      {
        id: 'q-int-8',
        promptKm: 'ពេលទទួល Work-Ticket ថ្មីដែលមិនទាន់ច្បាស់ Requirement តើ Developer ល្អគួរធ្វើអ្វី?',
        options: [
          'ទាយធ្វើតាមចិត្ត ៣ ថ្ងៃ',
          'អាន Acceptance Criteria ឱ្យអស់ រួចសួរសំណួរបញ្ជាក់ខ្លីៗជាមួយ PM/Senior មុនសរសេរកូដ',
          'រង់ចាំស្ងៀមៗរហូតដល់ Deadline',
          'សរសេរកូដលុប Database ចោល'
        ],
        correctIndex: 1,
        explanationKm: 'ការសួរសំណួរច្បាស់លាស់មុនសរសេរកូដ ចំណេញពេលវេលាកែឡើងវិញ និងបង្ហាញពីវិជ្ជាជីវៈខ្ពស់។'
      }
    ]
  }
];

export const FLASHCARDS_DATA = [
  // OOP (6)
  {
    id: 'fc-oop-1',
    category: 'OOP',
    front: 'Encapsulation',
    frontSub: 'សសរស្ដម្ភទី ១ នៃ OOP',
    backKm: 'ការលាក់ទិន្នន័យ (private fields) ខាងក្នុង Class មិនឱ្យកូដខាងក្រៅកែដោយផ្ទាល់ តែអនុញ្ញាតឱ្យឆ្លងកាត់ Method ដែលមានការផ្ទៀងផ្ទាត់ (Validation) ដូចជា BankAccount.deposit(amount)។',
    codeExample: 'private double balance;\npublic void deposit(double amt) { if (amt > 0) balance += amt; }'
  },
  {
    id: 'fc-oop-2',
    category: 'OOP',
    front: 'Inheritance (extends / super)',
    frontSub: 'សសរស្ដម្ភទី ២ នៃ OOP',
    backKm: 'ការស្នង Properties និង Methods ពី Parent Class មក Child Class ដើម្បីកុំសរសេរកូដស្ទួន (ឧ. BaseEntity មាន id, createdAt)។ ចំណាំ៖ ប្រើ Composition បើគ្រាន់តែ "មាន" (has-a)។',
    codeExample: 'class AdminUser extends User { super(name); }'
  },
  {
    id: 'fc-oop-3',
    category: 'OOP',
    front: 'Abstraction (Interface vs Abstract Class)',
    frontSub: 'សសរស្ដម្ភទី ៣ នៃ OOP',
    backKm: 'លាក់ភាពស្មុគស្មាញខាងក្នុង ហើយបង្ហាញតែ "កិច្ចសន្យា (Contract)" ថាអាចធ្វើអ្វីបាន។ Interface implements បានច្រើន; Abstract Class extends បានតែ ១ តែអាចមាន field state។',
    codeExample: 'interface PaymentGateway { boolean pay(double amount); }'
  },
  {
    id: 'fc-oop-4',
    category: 'OOP',
    front: 'Polymorphism (Runtime Overriding)',
    frontSub: 'សសរស្ដម្ភទី ៤ នៃ OOP',
    backKm: 'ហៅ Method ឈ្មោះដូចគ្នា (ឧ. payment.pay(50)) តាម Interface រួម តែវាដំណើរការខុសគ្នាតាម Object ពិត (ABA, Wing, Card) — ជួយលុប if/else វែងៗនៅកន្លែងការងារ។',
    codeExample: 'PaymentMethod p = new AbaPay();\np.pay(50); // Runs ABA logic'
  },
  {
    id: 'fc-oop-5',
    category: 'OOP',
    front: 'Overloading vs Overriding',
    frontSub: 'សំណួរ Interview OOP ញឹកញាប់',
    backKm: 'Overloading = ឈ្មោះ Method ដូចគ្នា តែខុស Parameters ក្នុង Class តែមួយ (Compile-time)។ Overriding = Subclass សរសេរឡើងវិញនូវ Method របស់ Parent ដែលមាន Signature ដូចគ្នា (Runtime)។',
    codeExample: 'sum(int a, int b) vs sum(double a, double b)'
  },
  {
    id: 'fc-oop-6',
    category: 'OOP',
    front: 'Composition over Inheritance',
    frontSub: 'គោលការណ៍ស្ថាបត្យកម្មក្រុមហ៊ុន',
    backKm: 'ជំនួសឱ្យការ extends ដើម្បីខ្ចី Method គួរទទួល Object ជា Dependency ចូល Constructor ("has-a") ដើម្បីងាយដោះដូរ និង Mock ពេលសរសេរ Unit Test។',
    codeExample: 'class OrderService { constructor(paymentGateway, repo) {} }'
  },

  // DSA & Big-O (8)
  {
    id: 'fc-dsa-1',
    category: 'DSA & Big-O',
    front: 'O(1) vs O(log n) vs O(n) vs O(n²)',
    frontSub: 'លំដាប់ល្បឿន Time Complexity',
    backKm: 'O(1) លឿនបំផុត (HashMap lookup / Array index) → O(log n) កាត់ពាក់កណ្ដាល (Binary Search) → O(n) ដើរ ១ ជុំ (Single Loop) → O(n²) យឺត (Nested Loop)។',
    codeExample: 'n=100,000 -> O(log n) ≈ 17 ops | O(n²) = 10,000,000,000 ops'
  },
  {
    id: 'fc-dsa-2',
    category: 'DSA & Big-O',
    front: 'HashMap / Map / Set',
    frontSub: 'Data Structure ប្រើច្រើនបំផុតលេខ ១',
    backKm: 'Map រក្សាទុក Key → Value សម្រាប់ទាញរកក្នុង O(1) (Caching, Counting, Two Sum)។ Set រក្សាទុកតម្លៃមិនស្ទួន (Unique) និងពិនិត្យ has(x) ក្នុង O(1)។',
    codeExample: 'const seen = new Map();\nif (seen.has(need)) return [seen.get(need), i];'
  },
  {
    id: 'fc-dsa-3',
    category: 'DSA & Big-O',
    front: 'Stack (LIFO)',
    frontSub: 'Last-In, First-Out',
    backKm: 'ចូលក្រោយ ចេញមុន (push / pop / peek ក្នុង O(1))។ ប្រើក្នុង Undo/Redo, Browser Back history, Call Stack ពេលហៅ Function និងពិនិត្យវង់ក្រចកត្រឹមត្រូវ។',
    codeExample: 'stack.push("("); const top = stack.pop();'
  },
  {
    id: 'fc-dsa-4',
    category: 'DSA & Big-O',
    front: 'Queue (FIFO)',
    frontSub: 'First-In, First-Out',
    backKm: 'ចូលមុន ចេញមុន។ ប្រើសម្រាប់ Order processing, Email/SMS background job queue, BFS traversal លើ Tree/Graph។',
    codeExample: 'queue.push(job); const nextJob = queue.shift();'
  },
  {
    id: 'fc-dsa-5',
    category: 'DSA & Big-O',
    front: 'Binary Search',
    frontSub: 'O(log n) លើ Sorted Array',
    backKm: 'ពិនិត្យតម្លៃកណ្ដាល mid៖ បើស្មើ ត្រឡប់លទ្ធផល; បើតូចជាង រំកិល left = mid + 1; បើធំជាង រំកិល right = mid - 1។ ចំណាំ៖ Array ត្រូវតែ Sorted ជាមុន!',
    codeExample: 'const mid = Math.floor((left + right) / 2);'
  },
  {
    id: 'fc-dsa-6',
    category: 'DSA & Big-O',
    front: 'Linked List vs Array',
    frontSub: 'ការផ្ទុកក្នុង Memory',
    backKm: 'Array ផ្ទុកជាប់គ្នា (អាន index O(1), លុបកណ្ដាល O(n))។ Linked List ជា Node មាន data + next pointer (បន្ថែម/លុបក្បាល O(1), ស្វែងរកតាម index O(n))។',
    codeExample: 'class Node { constructor(val) { this.val = val; this.next = null; } }'
  },
  {
    id: 'fc-dsa-7',
    category: 'DSA & Big-O',
    front: 'Two Pointers Pattern',
    frontSub: 'Algorithm Pattern ដោះស្រាយ Array/String',
    backKm: 'ប្រើ Pointer ២ (left & right ឬ slow & fast) រំកិលរកគូ, ពិនិត្យ Palindrome, ឬលុបធាតុស្ទួនក្នុង O(n) ដោយមិនបាច់ប្រើ Nested Loop O(n²)។',
    codeExample: 'let l = 0, r = arr.length - 1; while (l < r) { ... }'
  },
  {
    id: 'fc-dsa-8',
    category: 'DSA & Big-O',
    front: 'Tree / BST & B-Tree Index',
    frontSub: 'ហេតុអ្វី Database លឿន',
    backKm: 'Binary Search Tree ដាក់តម្លៃតូចនៅឆ្វេង ធំនៅស្ដាំ។ Database (MySQL/PostgreSQL) ប្រើ B-Tree ដើម្បីស្វែងរក Row ក្នុង O(log n) ពេលដាក់ INDEX។',
    codeExample: 'CREATE INDEX idx_users_email ON users(email);'
  },

  // Git (6)
  {
    id: 'fc-git-1',
    category: 'Git',
    front: 'git checkout -b feat/auth-login',
    frontSub: 'បង្កើត Branch ថ្មី',
    backKm: 'បង្កើត និងប្ដូរទៅ Branch ថ្មីសម្រាប់ធ្វើ Feature ឬ Fix Bug ដាច់ដោយឡែក ដោយមិនប៉ះកូដលើ branch main។',
    codeExample: 'git switch -c feat/auth-login'
  },
  {
    id: 'fc-git-2',
    category: 'Git',
    front: 'git status & git diff',
    frontSub: 'ពិនិត្យកូដមុន Commit',
    backKm: 'git status បង្ហាញ File ណាខ្លះបានកែ ឬ Untracked; git diff បង្ហាញបន្ទាត់កូដពិតប្រាកដដែលបានកែ ដើម្បីកុំឱ្យច្រឡំ Commit console.log ឬ .env។',
    codeExample: 'git status && git diff'
  },
  {
    id: 'fc-git-3',
    category: 'Git',
    front: 'Conventional Commits',
    frontSub: 'ទម្រង់ Commit ស្តង់ដារក្រុមហ៊ុន',
    backKm: 'សរសេរ Commit message ឱ្យអ្នករួមក្រុមអានដឹងភ្លាមថាធ្វើអ្វី៖ feat: (មុខងារថ្មី), fix: (កែ bug), refactor: (រៀបកូដស្អាត), docs: (ឯកសារ)។',
    codeExample: 'feat(cart): add quantity stock validation'
  },
  {
    id: 'fc-git-4',
    category: 'Git',
    front: 'git pull --rebase origin main',
    frontSub: 'ទាញកូដថ្មីពីក្រុមការងារ',
    backKm: 'ទាញ Commit ថ្មីៗពី Remote main មកដាក់ខាងក្រោម Commit របស់យើង ធ្វើឱ្យ Git History ស្អាតត្រង់ជួរ មុនពេលបើក Pull Request។',
    codeExample: 'git pull origin main'
  },
  {
    id: 'fc-git-5',
    category: 'Git',
    front: 'git stash',
    frontSub: 'រក្សាទុកកូដមិនទាន់រួចបណ្ដោះអាសន្ន',
    backKm: 'លាក់ការកែប្រែបច្ចុប្បន្នទុកមួយឡែកសិន ពេលត្រូវប្ដូរ Branch បន្ទាន់ទៅកែ Hotfix ហើយអាចទាញមកវិញដោយ git stash pop។',
    codeExample: 'git stash && git switch main'
  },
  {
    id: 'fc-git-6',
    category: 'Git',
    front: 'ដោះស្រាយ Merge Conflict',
    frontSub: 'ពេល ២ នាក់កែបន្ទាត់ដូចគ្នា',
    backKm: 'បើក File ដែលមាន <<<<<<< HEAD ... ======= ... >>>>>>> រើសកូដត្រឹមត្រូវ លុបសញ្ញា marker ចោល Test ឱ្យដើរ រួច git add . && git commit។',
    codeExample: 'git add src/App.jsx && git commit'
  },

  // HTTP & API (6)
  {
    id: 'fc-http-1',
    category: 'HTTP & API',
    front: '200 OK vs 201 Created vs 204 No Content',
    frontSub: 'HTTP Success Status Codes',
    backKm: '200: ជោគជ័យទូទៅ (GET/PUT); 201: បង្កើតទិន្នន័យថ្មីជោគជ័យ (POST); 204: ជោគជ័យតែមិនបាច់ផ្ញើ Body ត្រឡប់ (DELETE)។',
    codeExample: 'res.status(201).json({ id: newOrder.id });'
  },
  {
    id: 'fc-http-2',
    category: 'HTTP & API',
    front: '400 vs 401 vs 403 vs 404 vs 500',
    frontSub: 'HTTP Error Status Codes សំខាន់ៗ',
    backKm: '400 Bad Request (Input ខុស) | 401 Unauthorized (មិនទាន់ Login/Token ខុស) | 403 Forbidden (គ្មានសិទ្ធិ) | 404 Not Found | 500 Server Crash។',
    codeExample: 'if (!user) return res.status(404).json({ error: "User not found" });'
  },
  {
    id: 'fc-http-3',
    category: 'HTTP & API',
    front: 'GET vs POST vs PUT vs PATCH vs DELETE',
    frontSub: 'RESTful HTTP Methods',
    backKm: 'GET (អាន), POST (បង្កើតថ្មី), PUT (កែទាំងមូល), PATCH (កែតែ field ខ្លះ), DELETE (លុប)។ ចំណាំ៖ GET មិនគួរកែទិន្នន័យក្នុង DB ទេ។',
    codeExample: 'PATCH /api/orders/42  { "status": "SHIPPED" }'
  },
  {
    id: 'fc-http-4',
    category: 'HTTP & API',
    front: 'Async / Await + try/catch',
    frontSub: 'ការហៅ API ដោយសុវត្ថិភាព',
    backKm: 'ប្រើ await ដើម្បីរង់ចាំ Promise ពី fetch() ហើយដាក់ក្នុង try/catch ព្រមទាំងពិនិត្យ if (!res.ok) throw Error ព្រោះ fetch មិន throw លើ 404/500 ដោយស្វ័យប្រវត្តិទេ!',
    codeExample: 'const res = await fetch(url);\nif (!res.ok) throw new Error(res.status);'
  },
  {
    id: 'fc-http-5',
    category: 'HTTP & API',
    front: 'CORS Error (Cross-Origin)',
    frontSub: 'Error ជួបញឹកញាប់ពេលភ្ជាប់ Frontend-Backend',
    backKm: 'Browser រារាំង Frontend (:5176) មិនឱ្យហៅ Backend (:8080) បើ Backend មិនផ្ញើ Header Access-Control-Allow-Origin។ ដំណោះស្រាយ៖ កំណត់ CORS នៅលើ Backend Server។',
    codeExample: 'Access-Control-Allow-Origin: http://localhost:5176'
  },
  {
    id: 'fc-http-6',
    category: 'HTTP & API',
    front: 'JSON.stringify() vs JSON.parse()',
    frontSub: 'បំប្លែងទិន្នន័យបញ្ជូនតាម Network',
    backKm: 'HTTP បញ្ជូនតែអក្សរ (Text)។ JSON.stringify(obj) បំប្លែង JS Object → String ពេលផ្ញើ POST ឬរក្សាទុក localStorage; JSON.parse(str) បំប្លែងវិញជា Object។',
    codeExample: 'body: JSON.stringify({ email, password })'
  },

  // SQL (3)
  {
    id: 'fc-sql-1',
    category: 'SQL',
    front: 'Primary Key vs Foreign Key',
    frontSub: 'ទំនាក់ទំនងរវាង Tables',
    backKm: 'Primary Key (PK) កំណត់អត្តសញ្ញាណ Row តែមួយគត់មិនស្ទួន (users.id)។ Foreign Key (FK) ជា Column តភ្ជាប់ទៅ PK នៃតារាងផ្សេង (orders.user_id → users.id)។',
    codeExample: 'FOREIGN KEY (user_id) REFERENCES users(id)'
  },
  {
    id: 'fc-sql-2',
    category: 'SQL',
    front: 'INNER JOIN vs LEFT JOIN',
    frontSub: 'ការទាញទិន្នន័យភ្ជាប់តារាង',
    backKm: 'INNER JOIN យកតែ Row ដែលមានទំនាក់ទំនងទាំង ២ តារាង។ LEFT JOIN រក្សាគ្រប់ Row នៃតារាងឆ្វេង ទោះតារាងស្ដាំគ្មានទិន្នន័យក៏បង្ហាញ NULL។',
    codeExample: 'SELECT u.name, COUNT(o.id) FROM users u LEFT JOIN orders o ON u.id = o.user_id GROUP BY u.id;'
  },
  {
    id: 'fc-sql-3',
    category: 'SQL',
    front: 'WHERE vs HAVING',
    frontSub: 'លក្ខខណ្ឌច្រោះក្នុង SQL',
    backKm: 'WHERE ច្រោះ Row នីមួយៗ "មុន" ពេល GROUP BY។ HAVING ច្រោះក្រុម "ក្រោយ" ពេល GROUP BY (ឧ. HAVING COUNT(*) > 5)។',
    codeExample: 'SELECT user_id, SUM(total) FROM orders WHERE status="PAID" GROUP BY user_id HAVING SUM(total) > 100;'
  },

  // Interview (3)
  {
    id: 'fc-int-1',
    category: 'Interview',
    front: 'Stack vs Heap Memory',
    frontSub: 'មូលដ្ឋាន Memory Management',
    backKm: 'Stack ផ្ទុក Primitive (number, boolean) និង Reference pointer + Function call frames (លឿន, លំដាប់ LIFO)។ Heap ផ្ទុក Object, Array, Class instances។',
    codeExample: 'let x = 10; // Stack | const obj = { a: 1 }; // Ref in Stack -> Object in Heap'
  },
  {
    id: 'fc-int-2',
    category: 'Interview',
    front: 'Controller → Service → Repository',
    frontSub: 'Layered Architecture ក្នុង Backend',
    backKm: 'Controller ទទួល HTTP Request/Response → Service ដោះស្រាយ Business Logic & Validation → Repository/DAO សរសេរ Query ទាក់ទង Database។',
    codeExample: 'OrderController -> OrderService -> OrderRepository'
  },
  {
    id: 'fc-int-3',
    category: 'Interview',
    front: 'វិធីឆ្លើយពេលមិនដឹងចម្លើយក្នុង Interview',
    frontSub: 'Soft Skill សម្រាប់ Junior',
    backKm: 'កុំទាយផ្ដេសផ្ដាស! ប្រាប់ពីអ្វីដែលអ្នកដឹងពាក់ព័ន្ធ (Thought process) រួចនិយាយដោយត្រង់ថាអ្នកនឹងពិនិត្យ Documentation ឬសាកល្បង Debug តាមវិធីណា។',
    codeExample: '"I haven\'t used X in production yet, but based on Y, I would approach it by..."'
  }
];
