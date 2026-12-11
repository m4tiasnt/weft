function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/**
 * Compiles a Weft AST into a self-contained, playable HTML5 document.
 * Browser-safe (no Node built-ins) so it works in both CLI and web playground.
 */
export function exportToHtml(ast) {
  const title = escapeHtml(ast.name || 'Weft Story');
  const serializedAst = JSON.stringify(ast).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="#151413" />
  <title>${title} — Weft Interactive Story</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'%3E%3Cpath fill='%23171615' d='M62 30A10 10 0 0 1 72 20H86A10 10 0 0 1 96 30V61H62ZM62 125H96V226A10 10 0 0 1 86 236H72A10 10 0 0 1 62 226ZM160 30A10 10 0 0 1 170 20H184A10 10 0 0 1 194 30V131H160ZM160 195H194V226A10 10 0 0 1 184 236H170A10 10 0 0 1 160 226Z'/%3E%3Cpath fill='%23D94E28' d='M35 76H135A10 10 0 0 1 145 86V146H221A17 17 0 0 1 221 180H121A10 10 0 0 1 111 170V110H35A17 17 0 0 1 35 76Z'/%3E%3Ccircle cx='222' cy='93' r='16' fill='%23D94E28'/%3E%3C/svg%3E" />
  <style>
    :root {
      --bg: #151413;
      --surface: #1c1a18;
      --surface-2: #262320;
      --border: #332e29;
      --text: #f5f2ec;
      --muted: #968e83;
      --accent: #f0643c;
      --accent-hover: #f57d59;
      --accent-soft: rgba(240, 100, 60, 0.15);
      --accent-border: rgba(240, 100, 60, 0.42);
      --danger: #f57689;
    }
    * { box-sizing: border-box; }
    body {
      margin: 0;
      min-height: 100vh;
      background: var(--bg);
      color: var(--text);
      font-family: 'Public Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
      display: flex;
      justify-content: center;
      padding: 24px 16px;
    }
    .app {
      width: 100%;
      max-width: 760px;
      display: flex;
      flex-direction: column;
      gap: 14px;
    }
    header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 14px 18px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
    }
    header h1 {
      margin: 0;
      display: inline-flex;
      align-items: center;
      gap: 10px;
      font-size: 1.05rem;
      letter-spacing: -0.01em;
    }
    .brand-icon {
      flex-shrink: 0;
      display: block;
    }
    .header-actions { display: flex; gap: 8px; }
    button {
      font: inherit;
      cursor: pointer;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface-2);
      color: var(--text);
      padding: 7px 12px;
      transition: background 0.15s, border-color 0.15s;
    }
    button:hover:not(:disabled) {
      border-color: var(--accent);
      background: #2f2b27;
    }
    button:disabled { opacity: 0.45; cursor: not-allowed; }
    .hud {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px;
      padding: 10px 14px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      font-size: 0.85rem;
    }
    .pill {
      background: var(--accent-soft);
      color: var(--accent);
      border: 1px solid var(--accent-border);
      padding: 3px 10px;
      border-radius: 999px;
      font-weight: 600;
    }
    .chip {
      background: var(--surface-2);
      border: 1px solid var(--border);
      padding: 3px 8px;
      border-radius: 6px;
      font-family: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, monospace;
      font-size: 0.8rem;
      color: var(--muted);
    }
    .log {
      flex: 1;
      min-height: 360px;
      max-height: 60vh;
      overflow-y: auto;
      padding: 20px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 10px;
      display: flex;
      flex-direction: column;
      gap: 8px;
      line-height: 1.6;
    }
    .line { white-space: pre-wrap; }
    .line.prompt { color: var(--accent); font-weight: 600; margin-top: 6px; }
    .line.user { color: var(--muted); font-style: italic; }
    .line.sys { color: var(--muted); font-size: 0.88rem; margin-top: 8px; }
    .line.err { color: var(--danger); }
    .choices {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }
    .choice-btn {
      text-align: left;
      padding: 11px 15px;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: 8px;
      font-size: 0.95rem;
    }
    .choice-btn:hover { border-color: var(--accent); background: var(--surface-2); }
    .input-row {
      display: none;
      gap: 8px;
    }
    .input-row.active { display: flex; }
    .input-row input {
      flex: 1;
      padding: 10px 14px;
      border-radius: 6px;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--text);
      font: inherit;
    }
    .input-row input:focus { outline: none; border-color: var(--accent); }
    footer {
      text-align: center;
      font-size: 0.78rem;
      color: var(--muted);
    }
  </style>
</head>
<body>
  <div class="app">
    <header>
      <h1>
        <svg class="brand-icon" viewBox="0 0 256 256" width="24" height="24" aria-hidden="true">
          <path fill="#F5F2EC" d="M 69 40 A 10 10 0 0 1 79 30 H 89 A 10 10 0 0 1 99 40 V 67 H 69 Z M 69 125 H 99 V 216 A 10 10 0 0 1 89 226 H 79 A 10 10 0 0 1 69 216 Z M 157 40 A 10 10 0 0 1 167 30 H 177 A 10 10 0 0 1 187 40 V 131 H 157 Z M 157 189 H 187 V 216 A 10 10 0 0 1 177 226 H 167 A 10 10 0 0 1 157 216 Z"/>
          <path fill="#F0643C" d="M 40 81 H 133 A 10 10 0 0 1 143 91 V 145 H 216 A 15 15 0 0 1 216 175 H 123 A 10 10 0 0 1 113 165 V 111 H 40 A 15 15 0 0 1 40 81 Z"/>
          <circle cx="216" cy="96" r="15" fill="#F0643C"/>
        </svg>
        <span>${title}</span>
      </h1>
      <div class="header-actions">
        <button id="rewindBtn" disabled>Undo</button>
        <button id="restartBtn">Restart</button>
      </div>
    </header>
    <div class="hud">
      <span class="pill" id="scenePill">—</span>
      <div id="varsHost" style="display:flex;flex-wrap:wrap;gap:6px;"></div>
    </div>
    <div id="log" class="log"></div>
    <div id="choices" class="choices"></div>
    <form id="inputForm" class="input-row" autocomplete="off">
      <input id="textInput" type="text" placeholder="Type your answer..." />
      <button type="submit">Send</button>
    </form>
    <footer>Built with Weft Narrative DSL</footer>
  </div>

  <script>
  const AST = ${serializedAst};
  const INTERP_RE = /\\{([a-zA-Z_][a-zA-Z0-9_]*)\\}/g;
  const logEl = document.getElementById('log');
  const choicesEl = document.getElementById('choices');
  const inputForm = document.getElementById('inputForm');
  const textInput = document.getElementById('textInput');
  const scenePill = document.getElementById('scenePill');
  const varsHost = document.getElementById('varsHost');
  const restartBtn = document.getElementById('restartBtn');
  const rewindBtn = document.getElementById('rewindBtn');

  let controller = null;
  let pendingResolve = null;
  let history = [];

  function cloneVal(v) { return Array.isArray(v) ? v.map(cloneVal) : v; }
  function cloneEnvObj(env) {
    const o = {};
    for (const [k, v] of env.entries()) o[k] = cloneVal(v);
    return o;
  }
  function fmt(v) {
    if (v === null || v === undefined) return '';
    if (Array.isArray(v)) return v.length === 0 ? 'empty' : v.map(fmt).join(', ');
    return String(v);
  }
  function interp(s, env) {
    return s.replace(INTERP_RE, (m, k) => env.has(k) ? fmt(env.get(k)) : m);
  }
  function coerce(raw) {
    const t = String(raw).trim();
    if (t === 'true') return true;
    if (t === 'false') return false;
    if (t !== '' && !Number.isNaN(Number(t))) return Number(t);
    return t;
  }
  function looseEq(a, b) {
    if (a === b) return true;
    if (a == null || b == null) return false;
    if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((x, i) => looseEq(x, b[i]));
    if (typeof a === 'string' && typeof b === 'string') return a.toLowerCase() === b.toLowerCase();
    return String(a) === String(b);
  }
  function toNum(v, op) {
    if (typeof v === 'number' && !Number.isNaN(v)) return v;
    if (typeof v === 'string' && v.trim() !== '' && !Number.isNaN(Number(v))) return Number(v);
    throw new Error('Expected a number for "' + op + '", got ' + JSON.stringify(v));
  }
  function evalExpr(n, env) {
    switch (n.type) {
      case 'Number': case 'Boolean': return n.value;
      case 'String': return interp(n.value, env);
      case 'Var': return env.has(n.name) ? env.get(n.name) : undefined;
      case 'List': return n.elements.map(e => evalExpr(e, env));
      case 'Call': {
        const a = n.args.map(x => evalExpr(x, env));
        if (n.callee === 'random') {
          const mn = Math.ceil(toNum(a[0], 'random')), mx = Math.floor(toNum(a[1], 'random'));
          return Math.floor(Math.random() * (mx - mn + 1)) + mn;
        }
        if (n.callee === 'len') return a[0].length;
        if (n.callee === 'lower') return fmt(a[0]).toLowerCase();
        if (n.callee === 'upper') return fmt(a[0]).toUpperCase();
        throw new Error('Unknown function: ' + n.callee);
      }
      case 'Unary': return n.op === '-' ? -toNum(evalExpr(n.operand, env), '-') : evalExpr(n.operand, env);
      case 'Binary': {
        const l = evalExpr(n.left, env), r = evalExpr(n.right, env);
        if (n.op === '+') return (typeof l === 'string' || typeof r === 'string') ? fmt(l) + fmt(r) : toNum(l, '+') + toNum(r, '+');
        if (n.op === '-') return toNum(l, '-') - toNum(r, '-');
        if (n.op === '*') return toNum(l, '*') * toNum(r, '*');
        if (n.op === '/') { const d = toNum(r, '/'); if (d === 0) throw new Error('Division by zero.'); return toNum(l, '/') / d; }
        if (n.op === '%') { const d = toNum(r, '%'); if (d === 0) throw new Error('Modulo by zero.'); return toNum(l, '%') % d; }
      }
    }
  }
  function evalCond(n, env) {
    switch (n.type) {
      case 'Logical': return n.op === 'and' ? evalCond(n.left, env) && evalCond(n.right, env) : evalCond(n.left, env) || evalCond(n.right, env);
      case 'Not': return !evalCond(n.operand, env);
      case 'Truthy': { const v = evalExpr(n.expr, env); return Array.isArray(v) ? v.length > 0 : Boolean(v); }
      case 'Compare': {
        const l = evalExpr(n.left, env), r = evalExpr(n.right, env);
        if (n.op === '==') return looseEq(l, r);
        if (n.op === '!=') return !looseEq(l, r);
        if (n.op === 'has') return Array.isArray(l) ? l.some(x => looseEq(x, r)) : fmt(l).toLowerCase().includes(fmt(r).toLowerCase());
        if (n.op === '<') return toNum(l, '<') < toNum(r, '<');
        if (n.op === '<=') return toNum(l, '<=') <= toNum(r, '<=');
        if (n.op === '>') return toNum(l, '>') > toNum(r, '>');
        if (n.op === '>=') return toNum(l, '>=') >= toNum(r, '>=');
      }
    }
  }

  function addLine(text, cls = '') {
    const d = document.createElement('div');
    d.className = 'line ' + cls;
    d.textContent = text;
    logEl.appendChild(d);
    logEl.scrollTop = logEl.scrollHeight;
  }
  function renderVars(env) {
    varsHost.innerHTML = '';
    for (const [k, v] of env.entries()) {
      const s = document.createElement('span');
      s.className = 'chip';
      s.textContent = k + ' = ' + (Array.isArray(v) ? '[' + v.join(', ') + ']' : JSON.stringify(v));
      varsHost.appendChild(s);
    }
  }
  function stop() {
    if (controller) controller.abort();
    controller = null;
    if (pendingResolve) { pendingResolve(null); pendingResolve = null; }
    choicesEl.innerHTML = '';
    inputForm.classList.remove('active');
  }

  async function run(initialScene = null, initialVars = null, preserveHistory = false) {
    stop();
    controller = new AbortController();
    const { signal } = controller;
    if (!preserveHistory) {
      history = [];
      logEl.innerHTML = '';
    }
    rewindBtn.disabled = history.length < 2;

    const sceneMap = new Map();
    const order = [];
    for (const sc of AST.scenes) {
      if (!sceneMap.has(sc.name)) { sceneMap.set(sc.name, sc); order.push(sc.name); }
    }
    const env = new Map();
    if (initialVars) for (const [k, v] of Object.entries(initialVars)) env.set(k, cloneVal(v));
    let cur = initialScene || order[0];
    let steps = 0;

    async function exec(stmts) {
      for (const st of stmts) {
        if (signal.aborted) return { action: 'abort' };
        if (++steps > 5000) throw new Error('Infinite loop detected.');
        if (st.type === 'Show') addLine(fmt(evalExpr(st.expr, env)));
        else if (st.type === 'Set') { env.set(st.variable, evalExpr(st.expr, env)); renderVars(env); }
        else if (st.type === 'Add') { const l = env.get(st.variable); l.push(evalExpr(st.expr, env)); renderVars(env); }
        else if (st.type === 'Remove') {
          const l = env.get(st.variable), item = evalExpr(st.expr, env);
          const idx = l.findIndex(x => looseEq(x, item));
          if (idx !== -1) l.splice(idx, 1);
          renderVars(env);
        }
        else if (st.type === 'Ask') {
          const prompt = st.prompt ? interp(st.prompt, env) : ('Enter ' + st.variable + ':');
          addLine(prompt, 'prompt');
          const raw = await new Promise(res => {
            pendingResolve = res;
            inputForm.classList.add('active');
            textInput.value = '';
            textInput.focus();
          });
          if (signal.aborted) return { action: 'abort' };
          env.set(st.variable, coerce(raw));
          renderVars(env);
        }
        else if (st.type === 'Choice') {
          const avail = st.options
            .filter(o => !o.condition || evalCond(o.condition, env))
            .map(o => ({ label: fmt(evalExpr(o.label, env)), opt: o }));
          if (!avail.length) continue;
          if (st.prompt) addLine(interp(st.prompt, env), 'prompt');
          const idx = await new Promise(res => {
            pendingResolve = res;
            choicesEl.innerHTML = '';
            avail.forEach((a, i) => {
              const b = document.createElement('button');
              b.className = 'choice-btn';
              b.textContent = a.label;
              b.onclick = () => {
                choicesEl.innerHTML = '';
                addLine('› ' + a.label, 'user');
                pendingResolve = null;
                res(i);
              };
              choicesEl.appendChild(b);
            });
          });
          if (signal.aborted || idx == null) return { action: 'abort' };
          const chosen = avail[idx].opt;
          if (chosen.target) return { action: 'goto', target: chosen.target };
          if (chosen.body) { const r = await exec(chosen.body); if (r.action !== 'continue') return r; }
        }
        else if (st.type === 'Goto') return { action: 'goto', target: st.target };
        else if (st.type === 'End') return { action: 'end' };
        else if (st.type === 'IfGoto') { if (evalCond(st.condition, env)) return { action: 'goto', target: st.target }; }
        else if (st.type === 'IfBlock') {
          if (evalCond(st.condition, env)) { const r = await exec(st.consequent); if (r.action !== 'continue') return r; }
          else if (st.alternate) { const r = await exec(st.alternate); if (r.action !== 'continue') return r; }
        }
      }
      return { action: 'continue' };
    }

    try {
      while (cur && !signal.aborted) {
        const sc = sceneMap.get(cur);
        scenePill.textContent = cur;
        renderVars(env);
        history.push({ scene: cur, vars: cloneEnvObj(env) });
        rewindBtn.disabled = history.length < 2;
        const r = await exec(sc.body);
        if (r.action === 'end' || r.action === 'abort') break;
        if (r.action === 'goto') { cur = r.target; continue; }
        const idx = order.indexOf(cur);
        cur = idx < order.length - 1 ? order[idx + 1] : null;
      }
      if (!signal.aborted) addLine('■ Story ended.', 'sys');
    } catch (e) {
      if (!signal.aborted) addLine('Runtime error: ' + e.message, 'err');
    }
  }

  inputForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!pendingResolve) return;
    const v = textInput.value;
    addLine('› ' + v, 'user');
    inputForm.classList.remove('active');
    const r = pendingResolve;
    pendingResolve = null;
    r(v);
  });
  restartBtn.onclick = () => run();
  rewindBtn.onclick = () => {
    if (history.length < 2) return;
    history.pop(); // drop current
    const prev = history.pop(); // pop target so run() re-pushes it
    addLine('↶ Rewound to ' + prev.scene, 'sys');
    run(prev.scene, prev.vars, true);
  };
  run();
  </script>
</body>
</html>`;
}
