export const FRONTEND_FRAMEWORKS = [
  {
    id: 'html',
    label: 'JS + HTML',
    sub: 'Vanilla DOM (គ្រឹះដើម)',
    badgeClass: 'bg-amber-100 text-amber-800 border-amber-200',
    panelClass: 'border-amber-300 bg-amber-50/40',
    titleClass: 'text-amber-800',
    summaryKm: 'ប្រើ querySelector ចាប់ Element ពី HTML រួចប្ដូរអក្សរ/Class ដោយដៃ — ជួយយល់ថា Vue និង React ធ្វើអ្វីនៅខាងក្រោយ។'
  },
  {
    id: 'vue',
    label: 'Vue 3',
    sub: '<script setup> + Template',
    badgeClass: 'bg-emerald-100 text-emerald-800 border-emerald-200',
    panelClass: 'border-emerald-300 bg-emerald-50/40',
    titleClass: 'text-emerald-800',
    summaryKm: 'សរសេរ HTML ក្នុង <template> មាន Directives ស្រាប់ (v-model, v-if, v-for, @click) — អានងាយដូច HTML ធម្មតា!'
  },
  {
    id: 'react',
    label: 'React',
    sub: 'Hooks + JSX (JS ផ្ទាល់)',
    badgeClass: 'bg-sky-100 text-sky-800 border-sky-200',
    panelClass: 'border-sky-300 bg-sky-50/40',
    titleClass: 'text-sky-800',
    summaryKm: 'សរសេរ UI ជា JavaScript Function ប្រើ JSX — គ្មាន v-if / v-for ទេ គឺប្រើ JS ពិត ({cond && ...}, .map(), onClick)។'
  }
];

export const FRONTEND_TOPICS = [
  {
    id: 'render-text',
    topicKm: '១. បង្ហាញអក្សរ & តម្លៃ (Text Binding)',
    topicEn: 'Rendering Data in UI',
    meaningKm: 'បង្ហាញតម្លៃ Variable ទៅលើអេក្រង់ HTML៖ Vanilla JS ចាប់ Element ដោយដៃ; Vue ប្រើ {{ }}; React ប្រើ { } តែមួយជាន់!',
    snippets: {
      html: `<!-- HTML -->
<h2 id="title"></h2>

<script defer>
  const userName = "Sokha";
  const el = document.querySelector("#title");
  el.textContent = \`សួស្ដី \${userName}!\`;
</script>`,
      vue: `<script setup>
const userName = "Sokha";
</script>

<template>
  <!-- Mustache {{ }} ២ ជាន់ -->
  <h2>សួស្ដី {{ userName }}!</h2>
</template>`,
      react: `export default function Greeting() {
  const userName = "Sokha";

  // JSX { } ១ ជាន់
  return (
    <h2>សួស្ដី {userName}!</h2>
  );
}`
    },
    diffNoteKm: 'Vue ប្រើ {{ userName }} (វង់ក្រចក ២ ជាន់) | React ប្រើ {userName} (វង់ក្រចក ១ ជាន់) | JS+HTML ប្រើ textContent។',
    commonTrapKm: 'ក្នុង React បើសរសេរ {{ userName }} នឹងចេញ Error ព្រោះ { { ... } } មានន័យថាបង្កើត Object មិនមែន Text Binding ទេ!'
  },
  {
    id: 'state-counter',
    topicKm: '២. State & រាប់ចំនួន (Reactive State)',
    topicEn: 'Updating UI When Data Changes',
    meaningKm: 'State គឺជាទិន្នន័យដែលពេលប្ដូរ អេក្រង់ HTML ត្រូវអាប់ដេតភ្លាម។ Vue ប្រើ ref() ហើយ React ប្រើ useState()។',
    snippets: {
      html: `<!-- HTML -->
<p>ចំនួន៖ <strong id="num">0</strong></p>
<button id="addBtn">+1</button>

<script defer>
  let count = 0;
  const numEl = document.querySelector("#num");
  document.querySelector("#addBtn").addEventListener("click", () => {
    count++;
    numEl.textContent = count; // ត្រូវ update HTML ដោយដៃ!
  });
</script>`,
      vue: `<script setup>
import { ref } from "vue";
const count = ref(0); // Reactive state
function add() {
  count.value++; // ក្នុង script ត្រូវដាក់ .value
}
</script>

<template>
  <p>ចំនួន៖ <strong>{{ count }}</strong></p>
  <button @click="add">+1</button>
</template>`,
      react: `import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <p>ចំនួន៖ <strong>{count}</strong></p>
      <button onClick={() => setCount(count + 1)}>+1</button>
    </>
  );
}`
    },
    diffNoteKm: 'Vue: count.value++ (ក្នុង <script>) តែក្នុង <template> សរសេរ {{ count }} | React: ហាម count++ ផ្ទាល់ ត្រូវហៅ setCount(count + 1)!',
    commonTrapKm: 'កំហុសធំបំផុតពេលប្ដូរពី Vue ទៅ React៖ កែ count = count + 1 ផ្ទាល់ នោះ React មិន Re-render UI ទេ! និងក្នុង Vue កុំភ្លេច .value ក្នុង <script>។'
  },
  {
    id: 'click-events',
    topicKm: '៣. ចុចប៊ូតុង & បញ្ជូន Parameter (Events)',
    topicEn: 'Click & Event Handling',
    meaningKm: 'ចាំស្ដាប់ពេលអ្នកប្រើចុចប៊ូតុង ឬ Submit Form៖ ទាំង Vue និង React អាចបញ្ជូន Argument ទៅ Function បានងាយ។',
    snippets: {
      html: `<!-- HTML -->
<button id="delBtn" data-id="5">លុប</button>

<script defer>
  function removeItem(id) {
    console.log("Delete ID:", id);
  }
  const btn = document.querySelector("#delBtn");
  btn.addEventListener("click", () => {
    removeItem(Number(btn.dataset.id));
  });
</script>`,
      vue: `<script setup>
function removeItem(id) {
  console.log("Delete ID:", id);
}
</script>

<template>
  <!-- @click ជាអក្សរកាត់របស់ v-on:click -->
  <button @click="removeItem(5)">លុប</button>
  <!-- ការពារ Reload Page លើ Form -->
  <form @submit.prevent="removeItem(5)" />
</template>`,
      react: `export default function ItemRow({ id = 5 }) {
  function removeItem(targetId) {
    console.log("Delete ID:", targetId);
  }

  return (
    // ត្រូវរុំ () => បើមានបញ្ជូន parameter!
    <button onClick={() => removeItem(id)}>លុប</button>
  );
}`
    },
    diffNoteKm: 'Vue: @click="fn(id)" & @submit.prevent | React: onClick={() => fn(id)} (CamelCase) & e.preventDefault() ក្នុង handler។',
    commonTrapKm: 'ក្នុង React បើសរសេរ onClick={removeItem(5)} (គ្មាន () =>) នោះវានឹងលុបភ្លាមៗពេលទំព័រ Render ដោយមិនចាំអ្នកប្រើចុចទេ!'
  },
  {
    id: 'two-way-input',
    topicKm: '៤. Form Input & ចាប់តម្លៃអ្នកប្រើ (Binding)',
    topicEn: 'Forms & Two-Way vs Controlled',
    meaningKm: 'Vue មាន v-model ដែលតភ្ជាប់ទាំង ២ ទិសដោយស្វ័យប្រវត្តិ។ React ប្រើ Controlled Input (value + onChange) ដើម្បីគ្រប់គ្រងច្បាស់ ១ ទិស។',
    snippets: {
      html: `<!-- HTML -->
<input id="searchInput" placeholder="ស្វែងរក..." />
<p id="preview"></p>

<script defer>
  const input = document.querySelector("#searchInput");
  const preview = document.querySelector("#preview");
  input.addEventListener("input", (e) => {
    preview.textContent = "អ្នកវាយ៖ " + e.target.value;
  });
</script>`,
      vue: `<script setup>
import { ref } from "vue";
const keyword = ref("");
</script>

<template>
  <!-- v-model ភ្ជាប់ value + input ដោយស្វ័យប្រវត្តិ -->
  <input v-model="keyword" placeholder="ស្វែងរក..." />
  <p>អ្នកវាយ៖ {{ keyword }}</p>
</template>`,
      react: `import { useState } from "react";

export default function SearchBox() {
  const [keyword, setKeyword] = useState("");

  return (
    <>
      <input
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        placeholder="ស្វែងរក..."
      />
      <p>អ្នកវាយ៖ {keyword}</p>
    </>
  );
}`
    },
    diffNoteKm: 'Vue: v-model="keyword" (១ ពាក្យចប់) | React: value={keyword} + onChange={e => setKeyword(e.target.value)} (២ attributes)។',
    commonTrapKm: 'ក្នុង React បើដាក់ value={keyword} តែភ្លេច onChange នោះប្រអប់ Input នឹងកក រឹង វាយអក្សរមិនចូលឡើយ!'
  },
  {
    id: 'conditional',
    topicKm: '៥. បង្ហាញ / លាក់តាមលក្ខខណ្ឌ (Conditional UI)',
    topicEn: 'Showing & Hiding Elements',
    meaningKm: 'ដូច Loading spinner, សារ Error ឬ Empty state៖ Vue ប្រើ v-if / v-else; React ប្រើ JS ពិត (? : ឬ &&)។',
    snippets: {
      html: `<!-- HTML -->
<div id="statusBox"></div>

<script defer>
  const isLoggedIn = true;
  const box = document.querySelector("#statusBox");
  box.textContent = isLoggedIn ? "សូមស្វាគមន៍!" : "សូម Login";
</script>`,
      vue: `<script setup>
import { ref } from "vue";
const isLoggedIn = ref(true);
</script>

<template>
  <p v-if="isLoggedIn">សូមស្វាគមន៍!</p>
  <p v-else>សូម Login</p>
  <!-- ប្រើ v-show បើគ្រាន់តែលាក់ដោយ CSS display:none -->
</template>`,
      react: `export default function Status({ isLoggedIn, hasError }) {
  return (
    <div>
      {isLoggedIn ? <p>សូមស្វាគមន៍!</p> : <p>សូម Login</p>}
      {hasError && <p className="text-red-600">មានកំហុស!</p>}
    </div>
  );
}`
    },
    diffNoteKm: 'Vue: v-if / v-else-if / v-else | React: {cond ? <A /> : <B />} ឬ {cond && <A />} (កុំប្រើ if (...) ផ្ទាល់ក្នុង JSX)។',
    commonTrapKm: 'ប្រយ័ត្នក្នុង React៖ កុំសរសេរ {items.length && <List />} ព្រោះបើ length === 0 វានឹងបង្ហាញលេខ "0" លើអេក្រង់! ត្រូវសរសេរ {items.length > 0 && <List />}។'
  },
  {
    id: 'list-loop',
    topicKm: '៦. បង្ហាញបញ្ជី Array / Loop (Lists & Keys)',
    topicEn: 'Rendering Arrays with Keys',
    meaningKm: 'ទាំង Vue និង React តម្រូវឱ្យដាក់ key (ជា ID មិនស្ទួន) ដើម្បីឱ្យ Framework ដឹងថាជួរណាបានប្ដូរ ឬលុប ហើយ Update លឿន។',
    snippets: {
      html: `<!-- HTML -->
<ul id="productList"></ul>

<script defer>
  const products = [
    { id: 1, name: "Mouse", price: 15 },
    { id: 2, name: "Keyboard", price: 35 }
  ];
  const ul = document.querySelector("#productList");
  products.forEach((p) => {
    const li = document.createElement("li");
    li.textContent = \`\${p.name} - $\${p.price}\`;
    ul.appendChild(li);
  });
</script>`,
      vue: `<script setup>
const products = [
  { id: 1, name: "Mouse", price: 15 },
  { id: 2, name: "Keyboard", price: 35 }
];
</script>

<template>
  <ul>
    <li v-for="p in products" :key="p.id">
      {{ p.name }} - {{ p.price }}$
    </li>
  </ul>
</template>`,
      react: `export default function ProductList() {
  const products = [
    { id: 1, name: "Mouse", price: 15 },
    { id: 2, name: "Keyboard", price: 35 }
  ];

  return (
    <ul>
      {products.map((p) => (
        <li key={p.id}>
          {p.name} - \${p.price}
        </li>
      ))}
    </ul>
  );
}`
    },
    diffNoteKm: 'Vue: v-for="p in products" :key="p.id" | React: {products.map(p => <li key={p.id}>...</li>)} | ទាំងពីរប្រើ key={id} ដូចគ្នា!',
    commonTrapKm: 'កុំប្រើ innerHTML += ... ក្នុង loop (បាត់ Event listener & គ្រោះថ្នាក់ XSS) ហើយកុំប្រើ index ជា key បើបញ្ជីមានការលុប/តម្រៀប!'
  },
  {
    id: 'dynamic-class',
    topicKm: '៧. ប្ដូរ CSS Class & Tailwind តាម State',
    topicEn: 'Dynamic Classes & Attributes',
    meaningKm: 'ពេលប្ដូរពណ៌ប៊ូតុង Active/Dark mode៖ HTML/Vue ប្រើ class; React ត្រូវប្រើ className ព្រោះ class ជា Keyword របស់ JS។',
    snippets: {
      html: `<!-- HTML -->
<button id="favBtn" class="btn">Like</button>

<script defer>
  const btn = document.querySelector("#favBtn");
  btn.addEventListener("click", () => {
    btn.classList.toggle("bg-rose-500");
    btn.classList.toggle("text-white");
  });
</script>`,
      vue: `<script setup>
import { ref } from "vue";
const isLiked = ref(false);
</script>

<template>
  <!-- :class ជាអក្សរកាត់របស់ v-bind:class -->
  <button
    @click="isLiked = !isLiked"
    :class="isLiked ? 'bg-rose-500 text-white' : 'bg-slate-200'"
  >
    {{ isLiked ? "Liked" : "Like" }}
  </button>
</template>`,
      react: `import { useState } from "react";

export default function LikeButton() {
  const [isLiked, setIsLiked] = useState(false);

  return (
    <button
      onClick={() => setIsLiked(!isLiked)}
      className={isLiked ? "bg-rose-500 text-white" : "bg-slate-200"}
    >
      {isLiked ? "Liked" : "Like"}
    </button>
  );
}`
    },
    diffNoteKm: 'Vue: :class="..." និង :src="url" | React: className={...} និង src={url} (គ្មានសញ្ញា : មុខ attribute ទេ)។',
    commonTrapKm: 'ភ្លាត់សរសេរ class="..." ក្នុង React ឬ for="..." លើ <label> (React ប្រើ className និង htmlFor)!'
  },
  {
    id: 'computed-derived',
    topicKm: '៨. គណនាតម្លៃសរុបស្វ័យប្រវត្តិ (Derived State)',
    topicEn: 'Computed Totals & Filtering',
    meaningKm: 'កុំបង្កើត State ស្ទួនសម្រាប់ total ដែលអាចគណនាពី cart បាន! Vue ប្រើ computed(); React គណនាដោយ JS ផ្ទាល់។',
    snippets: {
      html: `<!-- HTML + JS -->
<script defer>
  const cart = [{ price: 15, qty: 2 }, { price: 10, qty: 1 }];
  function getTotal(items) {
    return items.reduce((sum, x) => sum + x.price * x.qty, 0);
  }
  document.querySelector("#total").textContent = "$" + getTotal(cart);
</script>`,
      vue: `<script setup>
import { ref, computed } from "vue";
const cart = ref([
  { price: 15, qty: 2 },
  { price: 10, qty: 1 }
]);
// Cache ស្វ័យប្រវត្តិ អាប់ដេតតែពេល cart ប្ដូរ!
const total = computed(() =>
  cart.value.reduce((s, x) => s + x.price * x.qty, 0)
);
</script>

<template>
  <strong>សរុប៖ \${{ total }}</strong>
</template>`,
      react: `import { useState } from "react";

export default function CartSummary() {
  const [cart] = useState([
    { price: 15, qty: 2 },
    { price: 10, qty: 1 }
  ]);
  // គណនាផ្ទាល់រាល់ពេល Render (បើធ្ងន់ទើបប្រើ useMemo)
  const total = cart.reduce((s, x) => s + x.price * x.qty, 0);

  return <strong>សរុប៖ \${total}</strong>;
}`
    },
    diffNoteKm: 'Vue: computed(() => ...) | React: const total = cart.reduce(...) (មិនបាច់ useState ឬ useEffect ដាច់ដោយឡែកទេ)។',
    commonTrapKm: 'កំហុសញឹកញាប់ក្នុង React៖ ប្រើ useEffect ដើម្បីកំណត់ setTotal(...) ពេល cart ប្ដូរ — វាធ្វើឱ្យ Render ២ ជុំឥតប្រយោជន៍!'
  },
  {
    id: 'props-components',
    topicKm: '៩. Component & បញ្ជូនទិន្នន័យ (Props & Emit)',
    topicEn: 'Reusable Components',
    meaningKm: 'បំបែក UI ជាបំណែកតូចៗ (ProductCard) ដើម្បីប្រើឡើងវិញបាន៖ Vue បញ្ជូនតាម defineProps + defineEmits; React បញ្ជូនទាំង data និង callback function ជា props។',
    snippets: {
      html: `<!-- HTML + JS Function Component Pattern -->
<div id="app"></div>
<script defer>
  function createProductCard(title, onBuy) {
    const btn = document.createElement("button");
    btn.textContent = \`ទិញ \${title}\`;
    btn.addEventListener("click", () => onBuy(title));
    return btn;
  }
  document.querySelector("#app").append(
    createProductCard("Mouse", (name) => console.log("Bought", name))
  );
</script>`,
      vue: `<!-- ProductCard.vue -->
<script setup>
const props = defineProps({ title: String });
const emit = defineEmits(["buy"]);
</script>

<template>
  <button @click="emit('buy', props.title)">
    ទិញ {{ props.title }}
  </button>
</template>
<!-- Parent: <ProductCard title="Mouse" @buy="handleBuy" /> -->`,
      react: `// ProductCard.jsx
export default function ProductCard({ title, onBuy }) {
  return (
    <button onClick={() => onBuy(title)}>
      ទិញ {title}
    </button>
  );
}
// Parent: <ProductCard title="Mouse" onBuy={handleBuy} />`
    },
    diffNoteKm: 'Vue: emit("buy", val) & Parent ស្ដាប់ @buy | React: គ្មាន emit ទេ — Parent បញ្ជូន Function onBuy={handleBuy} ជា Prop ផ្ទាល់!',
    commonTrapKm: 'ហាមកែ Props ដោយផ្ទាល់នៅក្នុង Child Component (props.title = "New") — Props ជា Read-only ទាំង Vue និង React!'
  },
  {
    id: 'lifecycle-api',
    topicKm: '១០. ហៅ API ពេលបើកទំព័រ (Mount + Fetch)',
    topicEn: 'Lifecycle & Data Fetching',
    meaningKm: 'ពេល Component បើកលើអេក្រង់ដំបូង ទាញទិន្នន័យពី Backend API៖ HTML ប្រើ DOMContentLoaded; Vue ប្រើ onMounted(); React ប្រើ useEffect(..., [])។',
    snippets: {
      html: `<!-- HTML + JS -->
<script defer>
  document.addEventListener("DOMContentLoaded", async () => {
    const res = await fetch("/api/products");
    if (!res.ok) throw new Error(res.status);
    const data = await res.json();
    console.log("Loaded:", data);
  });
</script>`,
      vue: `<script setup>
import { ref, onMounted } from "vue";
const items = ref([]);

onMounted(async () => {
  const res = await fetch("/api/products");
  if (!res.ok) return;
  items.value = await res.json();
});
</script>

<template>
  <p>ទំនិញសរុប៖ {{ items.length }}</p>
</template>`,
      react: `import { useState, useEffect } from "react";

export default function ProductsPage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    // [] = រត់តែ ១ ដងពេលបើកទំព័រដំបូង
    fetch("/api/products")
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => setItems(data));
  }, []);

  return <p>ទំនិញសរុប៖ {items.length}</p>;
}`
    },
    diffNoteKm: 'Vue: onMounted(async () => ...) | React: useEffect(() => { ... }, []) — ភ្លេច [] នោះ fetch នឹងរត់ Infinite Loop!',
    commonTrapKm: 'ក្នុង React ហាមសរសេរ useEffect(async () => ...) ផ្ទាល់ — ត្រូវបង្កើត async function ខាងក្នុង useEffect ឬប្រើ .then()។'
  }
];

export const VUE_REACT_SYMBOL_MAP = [
  { concept: 'បង្ហាញអក្សរ (Text)', html: 'el.textContent = name', vue: '{{ name }}', react: '{name}' },
  { concept: 'ភ្ជាប់ Attribute', html: 'img.src = url', vue: ':src="url"', react: 'src={url}' },
  { concept: 'CSS Class', html: 'el.classList.add()', vue: 'class / :class', react: 'className={...}' },
  { concept: 'ចុចប៊ូតុង (Click)', html: 'addEventListener("click")', vue: '@click="fn"', react: 'onClick={fn}' },
  { concept: 'Form Input', html: 'input + "input" event', vue: 'v-model="val"', react: 'value={val} onChange={...}' },
  { concept: 'លក្ខខណ្ឌ If/Else', html: 'if / style.display', vue: 'v-if / v-else', react: '{ok ? <A/> : <B/>}' },
  { concept: 'ដើរ Loop Array', html: 'forEach + createElement', vue: 'v-for="x in list" :key', react: '{list.map(x => <Li key />)}' },
  { concept: 'Reactive State', html: 'let x + update DOM', vue: 'const x = ref(0)', react: 'const [x, setX] = useState(0)' },
  { concept: 'Derived Total', html: 'calcTotal(cart)', vue: 'computed(() => ...)', react: 'const total = ... (or useMemo)' },
  { concept: 'ទទួល Content កូន', html: 'appendChild()', vue: '<slot />', react: '{children}' },
  { concept: 'បើកទំព័រដំបូង (API)', html: 'DOMContentLoaded', vue: 'onMounted(() => ...)', react: 'useEffect(() => ..., [])' },
  { concept: 'បញ្ជូន Event ឡើងលើ', html: 'callback() / CustomEvent', vue: 'defineEmits + emit()', react: 'onAction={fn} prop' }
];

export const JS_IN_HTML_CHECKLIST = [
  {
    titleKm: '១. ដាក់ defer លើ <script> ជានិច្ច',
    code: '<script src="app.js" defer></script>',
    noteKm: 'ការពារកុំឱ្យ JS រត់មុន HTML បង្កើតរួច (បើភ្លេច querySelector នឹងបាន null!)។'
  },
  {
    titleKm: '២. ប្រើ textContent ជំនួស innerHTML',
    code: 'el.textContent = userInput; // សុវត្ថិភាព XSS',
    noteKm: 'កុំដាក់ទិន្នន័យ User ចូល innerHTML ដោយផ្ទាល់ ព្រោះ Hacker អាចបង្កប់ <script> បាន (XSS)។'
  },
  {
    titleKm: '៣. ដាក់ e.preventDefault() លើ Form Submit',
    code: 'form.addEventListener("submit", (e) => { e.preventDefault(); });',
    noteKm: 'ការពារ Browser កុំឱ្យ Refresh ទំព័រទាំងមូលពេលចុច Submit ផ្ញើ API (ក្នុង Vue ប្រើ @submit.prevent)។'
  },
  {
    titleKm: '៤. បែងចែកតួនាទី ៣ ឱ្យច្បាស់',
    code: 'HTML (គ្រោង) + CSS (រូបរាង) + JS (Logic/Data/API)',
    noteKm: 'បើអ្នកយល់ JS+HTML ច្បាស់ នោះរៀន Vue ឬ React ឬ Angular ក៏ឆាប់យល់ដូចគ្នា ១០០%!'
  }
];

export const LIVE_WIDGET_CODE = {
  html: `<!-- Mini Todo/Task Filter (JS + HTML) -->
<input id="taskInput" placeholder="បន្ថែម Task..." />
<button id="addBtn">Add</button>
<ul id="list"></ul>
<strong id="summary"></strong>

<script defer>
  let tasks = [{ id: 1, text: "រៀន JS", done: true }];
  const list = document.querySelector("#list");
  const summary = document.querySelector("#summary");

  function render() {
    list.innerHTML = "";
    tasks.forEach((t) => {
      const li = document.createElement("li");
      li.textContent = (t.done ? "✅ " : "⏳ ") + t.text;
      li.addEventListener("click", () => {
        t.done = !t.done;
        render(); // ត្រូវហៅ render() ដោយដៃ!
      });
      list.appendChild(li);
    });
    const left = tasks.filter(t => !t.done).length;
    summary.textContent = \`នៅសល់ \${left} Task\`;
  }
  render();
</script>`,
  vue: `<script setup>
import { ref, computed } from "vue";
const input = ref("");
const tasks = ref([
  { id: 1, text: "រៀន JS", done: true }
]);

const remaining = computed(() =>
  tasks.value.filter(t => !t.done).length
);

function addTask() {
  if (!input.value.trim()) return;
  tasks.value.push({ id: Date.now(), text: input.value, done: false });
  input.value = "";
}
</script>

<template>
  <input v-model="input" placeholder="បន្ថែម Task..." />
  <button @click="addTask">Add</button>
  <ul>
    <li v-for="t in tasks" :key="t.id" @click="t.done = !t.done">
      {{ t.done ? "✅" : "⏳" }} {{ t.text }}
    </li>
  </ul>
  <strong>នៅសល់ {{ remaining }} Task</strong>
</template>`,
  react: `import { useState } from "react";

export default function MiniTaskApp() {
  const [input, setInput] = useState("");
  const [tasks, setTasks] = useState([
    { id: 1, text: "រៀន JS", done: true }
  ]);

  const remaining = tasks.filter(t => !t.done).length;

  function addTask() {
    if (!input.trim()) return;
    setTasks([...tasks, { id: Date.now(), text: input, done: false }]);
    setInput("");
  }

  function toggle(id) {
    setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  }

  return (
    <>
      <input value={input} onChange={e => setInput(e.target.value)} />
      <button onClick={addTask}>Add</button>
      <ul>
        {tasks.map(t => (
          <li key={t.id} onClick={() => toggle(t.id)}>
            {t.done ? "✅" : "⏳"} {t.text}
          </li>
        ))}
      </ul>
      <strong>នៅសល់ {remaining} Task</strong>
    </>
  );
}`
};
