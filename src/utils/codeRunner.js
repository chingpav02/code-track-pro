export function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') {
    return false;
  }
  if (Array.isArray(a) !== Array.isArray(b)) return false;

  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }

  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }
  return true;
}

const WORKER_SCRIPT = `
function deepEqual(a, b) {
  if (Object.is(a, b)) return true;
  if (a === null || b === null || typeof a !== 'object' || typeof b !== 'object') return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  const keysA = Object.keys(a);
  const keysB = Object.keys(b);
  if (keysA.length !== keysB.length) return false;
  for (const key of keysA) {
    if (!Object.prototype.hasOwnProperty.call(b, key)) return false;
    if (!deepEqual(a[key], b[key])) return false;
  }
  return true;
}

function formatLogArg(v) {
  if (typeof v === 'string') return v;
  try { return JSON.stringify(v); } catch { return String(v); }
}

self.onmessage = function(e) {
  const { mode = 'tests', userCode, fnName, testCases = [] } = e.data;
  const logs = [];
  const console = {
    log: (...args) => logs.push(args.map(formatLogArg).join(' ')),
    warn: (...args) => logs.push('[WARN] ' + args.map(formatLogArg).join(' ')),
    error: (...args) => logs.push('[ERR] ' + args.map(formatLogArg).join(' '))
  };

  const t0 = performance.now();

  if (mode === 'snippet') {
    try {
      const fn = new Function('console', '"use strict";\\n' + userCode);
      fn(console);
      self.postMessage({
        ok: true,
        compileError: null,
        timedOut: false,
        logs,
        elapsedMs: Math.max(1, Math.round(performance.now() - t0)),
        results: []
      });
    } catch (err) {
      self.postMessage({
        ok: false,
        compileError: err && err.message ? err.message : String(err),
        timedOut: false,
        logs,
        elapsedMs: Math.round(performance.now() - t0),
        results: []
      });
    }
    return;
  }

  let targetFn = null;
  try {
    const factory = new Function('console', '"use strict";\\n' + userCode + '\\n; return typeof ' + fnName + ' === "function" ? ' + fnName + ' : null;');
    targetFn = factory(console);
  } catch (err) {
    self.postMessage({
      ok: false,
      compileError: err && err.message ? err.message : String(err),
      timedOut: false,
      logs,
      elapsedMs: Math.round(performance.now() - t0),
      results: []
    });
    return;
  }

  if (typeof targetFn !== 'function') {
    self.postMessage({
      ok: false,
      compileError: 'រកមិនឃើញ Function ឈ្មោះ "' + fnName + '" ទេ។ សូមកុំប្ដូរឈ្មោះ Function គោល!',
      timedOut: false,
      logs,
      elapsedMs: Math.round(performance.now() - t0),
      results: []
    });
    return;
  }

  const results = [];
  for (const tc of testCases) {
    try {
      const clonedArgs = JSON.parse(JSON.stringify(tc.args));
      const actual = targetFn(...clonedArgs);
      const passed = deepEqual(actual, tc.expected);
      results.push({
        name: tc.name,
        passed,
        args: tc.args,
        expected: tc.expected,
        actual: actual === undefined ? 'undefined' : actual,
        error: null
      });
    } catch (err) {
      results.push({
        name: tc.name,
        passed: false,
        args: tc.args,
        expected: tc.expected,
        actual: null,
        error: err && err.message ? err.message : String(err)
      });
    }
  }

  const allPassed = results.length > 0 && results.every((r) => r.passed);
  self.postMessage({
    ok: allPassed,
    compileError: null,
    timedOut: false,
    logs,
    elapsedMs: Math.max(1, Math.round(performance.now() - t0)),
    results
  });
};
`;

function executeInWorker(payload, timeoutMs = 2000) {
  return new Promise((resolve) => {
    if (typeof Worker === 'undefined') {
      resolve({
        ok: false,
        compileError: 'Browser នេះមិនគាំទ្រ Web Worker ទេ។',
        timedOut: false,
        logs: [],
        elapsedMs: 0,
        results: []
      });
      return;
    }

    const blob = new Blob([WORKER_SCRIPT], { type: 'application/javascript' });
    const url = URL.createObjectURL(blob);
    const worker = new Worker(url);
    let settled = false;

    const cleanup = () => {
      worker.terminate();
      URL.revokeObjectURL(url);
    };

    const timer = setTimeout(() => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve({
        ok: false,
        compileError: `Timeout (${timeoutMs}ms): កូដរបស់អ្នករត់លើសកំណត់ (អាចជាប់ Infinite Loop!)`,
        timedOut: true,
        logs: [],
        elapsedMs: timeoutMs,
        results: []
      });
    }, timeoutMs);

    worker.onmessage = (e) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      resolve(e.data);
    };

    worker.onerror = (err) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      cleanup();
      resolve({
        ok: false,
        compileError: err && err.message ? err.message : 'Runtime Worker Error',
        timedOut: false,
        logs: [],
        elapsedMs: 0,
        results: []
      });
    };

    worker.postMessage(payload);
  });
}

export function runJsPlayground(userCode, fnName, testCases, timeoutMs = 2000) {
  return executeInWorker({ mode: 'tests', userCode, fnName, testCases }, timeoutMs);
}

export function runJsSnippet(userCode, timeoutMs = 1500) {
  return executeInWorker({ mode: 'snippet', userCode }, timeoutMs);
}
