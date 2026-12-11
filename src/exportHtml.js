import { EMBEDDED_FONTS_CSS } from './fonts.js';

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
 *
 * @param {object} ast - Parsed Weft story AST
 * @param {{ theme?: 'light' | 'dark', lang?: 'en' | 'es' }} [options]
 */
export function exportToHtml(ast, options = {}) {
  const initialTheme = options.theme === 'dark' ? 'dark' : 'light';
  const initialLang = options.lang === 'es' ? 'es' : 'en';
  const initialThemeColor = initialTheme === 'dark' ? '#151413' : '#FAF8F5';
  const title = escapeHtml(ast.name || 'Weft Story');
  const serializedAst = JSON.stringify(ast).replace(/</g, '\\u003c');

  return `<!doctype html>
<html lang="${initialLang}" data-theme="${initialTheme}">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="theme-color" content="${initialThemeColor}" />
  <title>${title} — Weft Interactive Story</title>
  <link rel="icon" type="image/svg+xml" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 256 256'%3E%3Cpath fill='%23171615' d='M62 30A10 10 0 0 1 72 20H86A10 10 0 0 1 96 30V61H62ZM62 125H96V226A10 10 0 0 1 86 236H72A10 10 0 0 1 62 226ZM160 30A10 10 0 0 1 170 20H184A10 10 0 0 1 194 30V131H160ZM160 195H194V226A10 10 0 0 1 184 236H170A10 10 0 0 1 160 226Z'/%3E%3Cpath fill='%23D94E28' d='M35 76H135A10 10 0 0 1 145 86V146H221A17 17 0 0 1 221 180H121A10 10 0 0 1 111 170V110H35A17 17 0 0 1 35 76Z'/%3E%3Ccircle cx='222' cy='93' r='16' fill='%23D94E28'/%3E%3C/svg%3E" />
  <style>
${EMBEDDED_FONTS_CSS}

    :root,
    [data-theme="light"] {
      --bg: #faf8f5;
      --surface: #ffffff;
      --surface-subtle: #f5f1ea;
      --surface-elevated: #ede7dd;
      --border: #ddd5c9;
      --border-subtle: #eae3d8;

      --text: #171615;
      --text-secondary: #4d4640;
      --muted: #6b635b;

      --brand-vermilion: #d94e28;
      --accent: #c94420;
      --accent-hover: #b33817;
      --accent-ink: #ffffff;
      --accent-soft: #fdf0eb;
      --accent-border: #f0bfb0;

      --err: #b31d37;
      --selection-bg: rgba(217, 78, 40, 0.18);
      --scrollbar-thumb: #cfc6b9;
      --scrollbar-thumb-hover: #b3a898;

      --sans: 'Public Sans', system-ui, -apple-system, 'Segoe UI', sans-serif;
      --mono: 'JetBrains Mono', ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

      --radius-sm: 4px;
      --radius-md: 6px;
      --radius-lg: 10px;
    }

    [data-theme="dark"] {
      --bg: #151413;
      --surface: #1c1a18;
      --surface-subtle: #181615;
      --surface-elevated: #262320;
      --border: #332e29;
      --border-subtle: #27231f;

      --text: #f5f2ec;
      --text-secondary: #c2bab0;
      --muted: #968e83;

      --brand-vermilion: #f0643c;
      --accent: #f0643c;
      --accent-hover: #f57d59;
      --accent-ink: #151413;
      --accent-soft: rgba(240, 100, 60, 0.15);
      --accent-border: rgba(240, 100, 60, 0.42);

      --err: #f57689;
      --selection-bg: rgba(240, 100, 60, 0.28);
      --scrollbar-thumb: #3b352f;
      --scrollbar-thumb-hover: #524a42;
    }

    *, *::before, *::after { box-sizing: border-box; }

    html, body {
      margin: 0;
      height: 100%;
      background: var(--bg);
      color: var(--text);
      font-family: var(--sans);
      font-size: 14px;
      line-height: 1.5;
      -webkit-font-smoothing: antialiased;
    }

    ::selection { background: var(--selection-bg); }
    :focus-visible { outline: 2px solid var(--accent); outline-offset: 2px; }

    * {
      scrollbar-width: thin;
      scrollbar-color: var(--scrollbar-thumb) transparent;
    }

    ::-webkit-scrollbar { width: 8px; height: 8px; }
    ::-webkit-scrollbar-track { background: transparent; }
    ::-webkit-scrollbar-thumb { background: var(--scrollbar-thumb); border-radius: 999px; }
    ::-webkit-scrollbar-thumb:hover { background: var(--scrollbar-thumb-hover); }

    body {
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 20px 16px 14px;
      min-height: 100dvh;
    }

    .shell {
      width: 100%;
      max-width: 820px;
      flex: 1;
      min-height: 0;
      display: flex;
      flex-direction: column;
      background: var(--surface);
      border: 1px solid var(--border);
      border-radius: var(--radius-lg);
      overflow: hidden;
    }

    /* Top Bar */
    .topbar {
      height: 54px;
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      padding: 0 16px;
      background: var(--surface);
      border-bottom: 1px solid var(--border);
    }

    .topbar-left,
    .topbar-right {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .brand-link {
      display: inline-flex;
      align-items: center;
      border-radius: var(--radius-sm);
      flex-shrink: 0;
    }

    .brand-icon { display: block; flex-shrink: 0; }
    .brand-icon .brand-ink { fill: var(--text); }
    .brand-icon .brand-vermilion { fill: var(--brand-vermilion); }

    .topbar-divider {
      width: 1px;
      height: 20px;
      background: var(--border);
      flex-shrink: 0;
      margin: 0 2px;
    }

    .story-title {
      margin: 0;
      font-size: 0.9375rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: var(--text);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .topbar-utility-group {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-left: 2px;
    }

    /* Buttons */
    .btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 6px;
      font-family: var(--sans);
      font-size: 13px;
      font-weight: 600;
      line-height: 1;
      padding: 7px 12px;
      border-radius: var(--radius-md);
      border: 1px solid transparent;
      cursor: pointer;
      white-space: nowrap;
      transition: background 0.15s ease, border-color 0.15s ease, color 0.15s ease, transform 0.1s ease;
    }

    .btn:active:not(:disabled) { transform: translateY(1px); }
    .btn:disabled { opacity: 0.45; cursor: not-allowed; }

    .btn-primary {
      background: var(--accent);
      color: var(--accent-ink);
    }
    .btn-primary:hover:not(:disabled) {
      background: var(--accent-hover);
    }

    .btn-secondary {
      background: var(--surface);
      color: var(--text);
      border-color: var(--border);
    }
    .btn-secondary:hover:not(:disabled) {
      background: var(--surface-elevated);
      border-color: var(--muted);
    }

    .btn-primary-subtle {
      background: var(--text);
      color: var(--surface);
    }
    .btn-primary-subtle:hover:not(:disabled) { opacity: 0.9; }

    .btn-icon {
      padding: 7px;
      background: var(--surface);
      color: var(--text-secondary);
      border-color: var(--border);
    }
    .btn-icon:hover:not(:disabled) {
      background: var(--surface-elevated);
      color: var(--text);
    }

    .btn-lang {
      width: 34px;
      height: 32px;
      padding: 0;
      font-family: var(--sans);
      font-size: 11.5px;
      font-weight: 700;
      line-height: 1;
      background: var(--surface);
      color: var(--text-secondary);
      border-color: var(--border);
    }
    .btn-lang:hover:not(:disabled) {
      background: var(--surface-elevated);
      color: var(--text);
    }

    [data-theme="light"] .icon-sun { display: none; }
    [data-theme="dark"] .icon-moon { display: none; }

    /* Runtime HUD Bar */
    .runner-hud {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      padding: 8px 16px;
      background: var(--surface-subtle);
      border-bottom: 1px solid var(--border);
      flex-wrap: wrap;
    }

    .runtime-state {
      display: flex;
      align-items: center;
      gap: 12px;
      flex-wrap: wrap;
      min-width: 0;
    }

    .scene-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      font-size: 12px;
    }

    .scene-label {
      color: var(--muted);
      font-weight: 500;
    }

    .scene-value {
      font-family: var(--mono);
      font-size: 11.5px;
      font-weight: 600;
      color: var(--text);
      background: var(--surface-elevated);
      padding: 2px 7px;
      border-radius: var(--radius-sm);
    }

    .vars-bar {
      display: flex;
      align-items: center;
      gap: 4px;
      flex-wrap: wrap;
    }

    .muted {
      color: var(--muted);
      font-size: 12px;
    }

    .var-chip {
      font-family: var(--mono);
      font-size: 11px;
      font-variant-numeric: tabular-nums;
      padding: 2px 6px;
      border-radius: var(--radius-sm);
      background: transparent;
      border: 1px solid transparent;
      color: var(--muted);
      transition: background 0.25s ease, color 0.25s ease, border-color 0.25s ease;
    }

    .var-chip + .var-chip::before {
      content: '·';
      margin-right: 6px;
      color: var(--border);
    }

    .var-chip.is-updated {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
      font-weight: 600;
      animation: varFlash 0.65s cubic-bezier(0.16, 1, 0.3, 1);
    }

    .var-chip.is-updated::before { display: none; }

    @keyframes varFlash {
      0% { background: var(--accent); border-color: var(--accent); color: var(--accent-ink); }
      100% { background: var(--accent-soft); border-color: var(--accent-border); color: var(--accent); }
    }

    @media (prefers-reduced-motion: reduce) {
      .var-chip.is-updated { animation: none; }
    }

    /* Story Stage */
    .story-stage {
      flex: 1;
      position: relative;
      padding: 20px 24px 24px;
      overflow-y: auto;
      display: flex;
      flex-direction: column;
      gap: 2px;
      background: var(--surface);
      font-family: var(--mono);
      font-size: 13px;
      line-height: 1.68;
      font-variant-ligatures: none;
      font-feature-settings: "liga" 0, "calt" 0;
    }

    .cli-turn {
      flex-shrink: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
      max-width: 78ch;
      width: 100%;
      transition: opacity 0.18s ease;
    }

    .cli-turn.is-history { opacity: 0.54; }
    .cli-turn.is-history:hover { opacity: 0.92; }

    .cli-turn.is-latest:not(:first-child) {
      margin-top: 14px;
      min-height: 100%;
    }
    .cli-turn.is-latest:not(:first-child)::before {
      content: attr(data-latest);
      display: flex;
      align-items: center;
      gap: 10px;
      margin-bottom: 10px;
      font-size: 10px;
      font-weight: 700;
      letter-spacing: 0.08em;
      color: var(--accent);
      background: linear-gradient(var(--accent-border), var(--accent-border)) right center / calc(100% - 58px) 1px no-repeat;
    }

    .cli-line {
      max-width: 78ch;
      color: var(--text);
      white-space: pre-wrap;
      word-break: break-word;
    }

    .cli-line.is-blank { height: 8px; }

    .cli-line.is-scene {
      margin-top: 10px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.03em;
      color: var(--muted);
    }

    .cli-turn.is-latest .cli-line.is-scene { color: var(--accent); }
    .cli-turn:first-child .cli-line.is-scene:first-child { margin-top: 0; }
    .cli-line.is-heading { font-weight: 700; color: var(--text); margin-top: 6px; }
    .cli-line.is-prompt { color: var(--text); font-weight: 600; margin-top: 4px; }
    .cli-line.is-input { color: var(--accent); font-weight: 600; margin-bottom: 4px; }
    .cli-line.is-input::before { content: '› '; opacity: 0.75; }
    .cli-line.is-system { color: var(--muted); margin-top: 10px; }
    .cli-line.is-error { color: var(--err); margin-top: 4px; }

    .cli-choices {
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      gap: 2px;
      margin: 4px 0 6px;
      max-width: 78ch;
      width: 100%;
    }

    .cli-choice-btn {
      display: inline-flex;
      align-items: baseline;
      gap: 8px;
      width: 100%;
      text-align: left;
      padding: 6px 10px;
      border: 1px solid transparent;
      border-radius: var(--radius-sm);
      background: transparent;
      color: var(--text);
      font-family: var(--mono);
      font-size: 13px;
      line-height: 1.5;
      cursor: pointer;
      transition: background 0.12s ease, border-color 0.12s ease, color 0.12s ease;
    }

    .cli-choice-btn:hover:not(:disabled),
    .cli-choice-btn:focus-visible:not(:disabled) {
      background: var(--accent-soft);
      border-color: var(--accent-border);
      color: var(--accent);
      outline: none;
    }

    .cli-choice-btn:disabled { opacity: 0.45; cursor: not-allowed; }

    .cli-choice-num {
      color: var(--accent);
      font-weight: 700;
      font-variant-numeric: tabular-nums;
      flex-shrink: 0;
    }

    /* Docked Input Bar */
    .input-bar {
      flex-shrink: 0;
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      background: var(--bg);
      border-top: 1px solid var(--border);
    }

    .prompt-label {
      color: var(--accent);
      display: inline-flex;
      align-items: center;
    }

    .input-bar input {
      flex: 1;
      background: var(--surface);
      color: var(--text);
      border: 1px solid var(--border);
      border-radius: var(--radius-md);
      padding: 8px 12px;
      font-family: var(--mono);
      font-size: 13px;
      outline: none;
      transition: border-color 0.15s ease;
    }

    .input-bar input::placeholder { color: var(--muted); }
    .input-bar input:focus { border-color: var(--accent); }
    .input-bar input:disabled { opacity: 0.6; cursor: not-allowed; }

    /* Colophon Footer */
    .colophon {
      margin-top: 10px;
      font-size: 12px;
      color: var(--muted);
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: wrap;
      gap: 8px;
    }

    .colophon a {
      color: var(--text-secondary);
      text-decoration: none;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      font-weight: 500;
      transition: color 0.15s ease;
    }

    .colophon a:hover {
      color: var(--accent);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .colophon-sep {
      color: var(--border);
      user-select: none;
    }

    @media (max-width: 640px) {
      body { padding: 0; }
      .shell { border: 0; border-radius: 0; }
      .topbar { padding: 0 12px; }
      .btn-label-hide-sm { display: none; }
      .btn-primary .btn-label-hide-sm { display: inline; }
      .story-stage { padding: 16px 16px 20px; }
      .colophon {
        margin-top: 0;
        width: 100%;
        padding: 8px 12px;
        background: var(--bg);
        border-top: 1px solid var(--border-subtle);
        font-size: 11.5px;
      }
    }
  </style>
</head>
<body>
  <div class="shell">
    <header class="topbar">
      <div class="topbar-left">
        <a class="brand-link" href="https://m4tiasnt.github.io/weft/" target="_blank" rel="noopener noreferrer" title="Weft Playground">
          <svg class="brand-icon" viewBox="0 0 256 256" width="24" height="24" role="img" aria-label="Weft">
            <path class="brand-ink" d="M 69 40 A 10 10 0 0 1 79 30 H 89 A 10 10 0 0 1 99 40 V 67 H 69 Z M 69 125 H 99 V 216 A 10 10 0 0 1 89 226 H 79 A 10 10 0 0 1 69 216 Z M 157 40 A 10 10 0 0 1 167 30 H 177 A 10 10 0 0 1 187 40 V 131 H 157 Z M 157 189 H 187 V 216 A 10 10 0 0 1 177 226 H 167 A 10 10 0 0 1 157 216 Z"/>
            <path class="brand-vermilion" d="M 40 81 H 133 A 10 10 0 0 1 143 91 V 145 H 216 A 15 15 0 0 1 216 175 H 123 A 10 10 0 0 1 113 165 V 111 H 40 A 15 15 0 0 1 40 81 Z"/>
            <circle class="brand-vermilion" cx="216" cy="96" r="15"/>
          </svg>
        </a>
        <div class="topbar-divider" aria-hidden="true"></div>
        <h1 class="story-title">${title}</h1>
      </div>

      <div class="topbar-right">
        <button id="rewindBtn" type="button" class="btn btn-secondary" disabled>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M3 7v6h6" />
            <path d="M21 17a9 9 0 0 0-9-9 9 9 0 0 0-6 2.3L3 13" />
          </svg>
          <span id="undoLabel" class="btn-label-hide-sm">Undo</span>
        </button>
        <button id="restartBtn" type="button" class="btn btn-secondary">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
          <span id="restartLabel" class="btn-label-hide-sm">Restart</span>
        </button>

        <div class="topbar-utility-group">
          <button id="langToggle" type="button" class="btn btn-lang" aria-label="Switch language">
            <span id="langToggleText">${initialLang.toUpperCase()}</span>
          </button>
          <button id="themeToggle" type="button" class="btn btn-icon" aria-label="Toggle light or dark theme">
            <svg class="icon-sun" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
            </svg>
            <svg class="icon-moon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
            </svg>
          </button>
        </div>
      </div>
    </header>

    <div class="runner-hud">
      <div class="runtime-state">
        <div class="scene-pill">
          <span id="sceneLabel" class="scene-label">Scene</span>
          <strong id="scenePill" class="scene-value">—</strong>
        </div>
        <div id="varsHost" class="vars-bar" aria-label="Live story variables"></div>
      </div>
    </div>

    <main id="log" class="story-stage" aria-live="polite"></main>

    <form id="inputForm" class="input-bar" autocomplete="off">
      <span class="prompt-label" aria-hidden="true">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="9 18 15 12 9 6" />
        </svg>
      </span>
      <input id="textInput" type="text" placeholder="Waiting for story..." disabled />
      <button id="sendBtn" type="submit" class="btn btn-primary-subtle" disabled>Send</button>
    </form>
  </div>

  <footer class="colophon">
    <span><span id="builtWithLabel">Built with</span> <a href="https://m4tiasnt.github.io/weft/" target="_blank" rel="noopener noreferrer">Weft</a></span>
    <span class="colophon-sep" aria-hidden="true">·</span>
    <a id="playgroundLink" href="https://m4tiasnt.github.io/weft/" target="_blank" rel="noopener noreferrer">Playground</a>
    <span class="colophon-sep" aria-hidden="true">·</span>
    <a href="https://github.com/m4tiasnt/weft" target="_blank" rel="noopener noreferrer">
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
        <path d="M9 18c-4.51 2-5-2-7-2" />
      </svg>
      <span>GitHub</span>
    </a>
  </footer>

  <script>
  const AST = ${serializedAst};
  const INTERP_RE = /\\{([a-zA-Z_][a-zA-Z0-9_]*)\\}/g;
  const I18N = {
    en: {
      undo: 'Undo',
      undoTitle: 'Rewind to previous scene',
      restart: 'Restart',
      restartTitle: 'Restart story',
      scene: 'Scene',
      noVars: 'No variables',
      send: 'Send',
      latest: 'LATEST',
      idle: 'Waiting for story…',
      ask: 'Type your answer and press Enter…',
      done: 'Click Restart to play again…',
      choice: (n) => 'Click a choice or type 1–' + n + '…',
      invalidChoice: (n) => 'Choose a number between 1 and ' + n + '.',
      ended: '-- Story ended --',
      rewound: (s) => '-- Rewound to ' + s + ' --',
      runtimeErr: (m) => 'Runtime error: ' + m,
      enterVar: (v) => 'Enter ' + v + ':',
      emptyVal: '(empty)',
      builtWith: 'Built with',
      playground: 'Playground',
      langLabel: 'EN',
      langTitle: 'Switch to Spanish (ES)',
      themeTitle: 'Toggle light / dark theme',
    },
    es: {
      undo: 'Deshacer',
      undoTitle: 'Volver a la escena anterior',
      restart: 'Reiniciar',
      restartTitle: 'Reiniciar historia',
      scene: 'Escena',
      noVars: 'Sin variables',
      send: 'Enviar',
      latest: 'ACTUAL',
      idle: 'Esperando la historia…',
      ask: 'Escribe tu respuesta y presiona Enter…',
      done: 'Haz clic en Reiniciar para jugar de nuevo…',
      choice: (n) => 'Haz clic en una opción o escribe 1–' + n + '…',
      invalidChoice: (n) => 'Elige un número entre 1 y ' + n + '.',
      ended: '-- Fin de la historia --',
      rewound: (s) => '-- Volviendo a ' + s + ' --',
      runtimeErr: (m) => 'Error en ejecución: ' + m,
      enterVar: (v) => 'Ingresa ' + v + ':',
      emptyVal: '(vacío)',
      builtWith: 'Creado con',
      playground: 'Playground',
      langLabel: 'ES',
      langTitle: 'Cambiar a inglés (EN)',
      themeTitle: 'Cambiar tema claro / oscuro',
    },
  };

  const logEl = document.getElementById('log');
  const inputForm = document.getElementById('inputForm');
  const textInput = document.getElementById('textInput');
  const sendBtn = document.getElementById('sendBtn');
  const scenePill = document.getElementById('scenePill');
  const varsHost = document.getElementById('varsHost');
  const restartBtn = document.getElementById('restartBtn');
  const rewindBtn = document.getElementById('rewindBtn');
  const themeToggle = document.getElementById('themeToggle');
  const langToggle = document.getElementById('langToggle');
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');

  let currentLang = document.documentElement.lang === 'es' ? 'es' : 'en';
  let currentTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  let inputState = { mode: 'idle', count: 0 };
  let controller = null;
  let pendingInputHandler = null;
  let currentTurn = null;
  let history = [];
  let prevVarSnapshot = new Map();
  let recentUpdatedVars = new Set();
  let lastEnv = new Map();

  function safeStorageGet(k) {
    try { return localStorage.getItem(k); } catch { return null; }
  }
  function safeStorageSet(k, v) {
    try { localStorage.setItem(k, v); } catch {}
  }

  function t(key, ...args) {
    const val = I18N[currentLang][key];
    return typeof val === 'function' ? val(...args) : val;
  }

  function applyTheme(theme) {
    currentTheme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', currentTheme);
    if (themeColorMeta) themeColorMeta.setAttribute('content', currentTheme === 'dark' ? '#151413' : '#FAF8F5');
    safeStorageSet('weft-export-theme', currentTheme);
  }

  function updateInputPlaceholder() {
    if (inputState.mode === 'ask') textInput.placeholder = t('ask');
    else if (inputState.mode === 'choice') textInput.placeholder = t('choice', inputState.count);
    else if (inputState.mode === 'done') textInput.placeholder = t('done');
    else textInput.placeholder = t('idle');
  }

  function applyLang(lang) {
    currentLang = lang === 'es' ? 'es' : 'en';
    document.documentElement.lang = currentLang;
    document.getElementById('undoLabel').textContent = t('undo');
    rewindBtn.title = t('undoTitle');
    document.getElementById('restartLabel').textContent = t('restart');
    restartBtn.title = t('restartTitle');
    document.getElementById('sceneLabel').textContent = t('scene');
    sendBtn.textContent = t('send');
    document.getElementById('builtWithLabel').textContent = t('builtWith');
    document.getElementById('playgroundLink').textContent = t('playground');
    document.getElementById('langToggleText').textContent = t('langLabel');
    langToggle.title = t('langTitle');
    langToggle.setAttribute('aria-label', t('langTitle'));
    themeToggle.title = t('themeTitle');
    themeToggle.setAttribute('aria-label', t('themeTitle'));
    logEl.querySelectorAll('.cli-turn.is-latest').forEach(el => el.setAttribute('data-latest', t('latest')));
    updateInputPlaceholder();
    if (lastEnv.size === 0) renderVars(lastEnv);
    safeStorageSet('weft-export-lang', currentLang);
  }

  const savedTheme = safeStorageGet('weft-export-theme');
  if (savedTheme === 'light' || savedTheme === 'dark') applyTheme(savedTheme);
  const savedLang = safeStorageGet('weft-export-lang');
  applyLang(savedLang === 'en' || savedLang === 'es' ? savedLang : currentLang);

  themeToggle.addEventListener('click', () => applyTheme(currentTheme === 'dark' ? 'light' : 'dark'));
  langToggle.addEventListener('click', () => applyLang(currentLang === 'en' ? 'es' : 'en'));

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
    const tv = String(raw).trim();
    if (tv === 'true') return true;
    if (tv === 'false') return false;
    if (tv !== '' && !Number.isNaN(Number(tv))) return Number(tv);
    return tv;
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

  let scrollRaf = 0;
  function scrollToBottom() {
    if (scrollRaf) cancelAnimationFrame(scrollRaf);
    scrollRaf = requestAnimationFrame(() => {
      scrollRaf = 0;
      if (currentTurn && logEl.children.length > 1) {
        const padTop = parseFloat(getComputedStyle(logEl).paddingTop) || 0;
        logEl.scrollTop = Math.max(0, currentTurn.offsetTop - padTop);
        return;
      }
      logEl.scrollTop = logEl.scrollHeight;
    });
  }

  function startTurn() {
    logEl.querySelectorAll('.cli-turn.is-latest').forEach(el => {
      el.classList.remove('is-latest');
      el.classList.add('is-history');
    });
    const turn = document.createElement('div');
    turn.className = 'cli-turn is-latest';
    turn.setAttribute('data-latest', t('latest'));
    logEl.appendChild(turn);
    currentTurn = turn;
    return turn;
  }

  function addLine(text, kind = '') {
    const host = currentTurn || (kind === 'is-system' ? logEl : startTurn());
    const d = document.createElement('div');
    if (!kind && text === '') {
      const prev = host.lastElementChild;
      if (!prev || prev.classList.contains('is-scene') || prev.classList.contains('is-blank')) return null;
      d.className = 'cli-line is-blank';
      host.appendChild(d);
      scrollToBottom();
      return d;
    }
    let cls = 'cli-line';
    if (kind) cls += ' ' + kind;
    else if (/^(?:={2,}|-{2,})\\s*.+?\\s*(?:={2,}|-{2,})$/.test(text.trim())) cls += ' is-heading';
    d.className = cls;
    d.textContent = text;
    host.appendChild(d);
    scrollToBottom();
    return d;
  }

  function renderVars(env, updatedKeys = null) {
    lastEnv = env;
    varsHost.innerHTML = '';
    if (!env || env.size === 0) {
      const empty = document.createElement('span');
      empty.className = 'muted';
      empty.textContent = t('noVars');
      varsHost.appendChild(empty);
      prevVarSnapshot = new Map();
      return;
    }
    const nextSnapshot = new Map();
    for (const [k, v] of env.entries()) {
      const serialized = JSON.stringify(v);
      nextSnapshot.set(k, serialized);
      const prev = prevVarSnapshot.get(k);
      const changed = updatedKeys ? updatedKeys.has(k) : (prev !== undefined && prev !== serialized);
      const s = document.createElement('span');
      s.className = 'var-chip' + (changed ? ' is-updated' : '');
      s.textContent = k + ' = ' + serialized;
      varsHost.appendChild(s);
    }
    prevVarSnapshot = nextSnapshot;
  }

  function recordVarChange(name, value, env) {
    const prev = prevVarSnapshot.get(name);
    const next = JSON.stringify(value);
    if (prev !== undefined && prev !== next) recentUpdatedVars.add(name);
    renderVars(env, recentUpdatedVars);
  }

  function clearUpdatedHighlights() {
    recentUpdatedVars.clear();
    varsHost.querySelectorAll('.var-chip.is-updated').forEach(el => el.classList.remove('is-updated'));
  }

  function setInputEnabled(enabled, mode = 'idle', count = 0) {
    inputState = { mode, count };
    textInput.disabled = !enabled;
    sendBtn.disabled = !enabled;
    if (!enabled) textInput.value = '';
    updateInputPlaceholder();
  }

  function setEndedUI(ended) {
    restartBtn.classList.toggle('btn-primary', ended);
    restartBtn.classList.toggle('btn-secondary', !ended);
    if (ended) restartBtn.focus({ preventScroll: true });
  }

  function stop() {
    if (controller) controller.abort();
    controller = null;
    pendingInputHandler = null;
    logEl.querySelectorAll('.cli-choice-btn').forEach(b => { b.disabled = true; });
    setInputEnabled(false, 'idle');
  }

  async function run(initialScene = null, initialVars = null, preserveHistory = false) {
    stop();
    setEndedUI(false);
    controller = new AbortController();
    const { signal } = controller;
    if (!preserveHistory) {
      history = [];
      logEl.innerHTML = '';
      currentTurn = null;
      prevVarSnapshot = new Map();
      recentUpdatedVars = new Set();
    }
    startTurn();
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
        else if (st.type === 'Set') {
          const val = evalExpr(st.expr, env);
          env.set(st.variable, val);
          recordVarChange(st.variable, val, env);
        }
        else if (st.type === 'Add') {
          const l = env.get(st.variable);
          l.push(evalExpr(st.expr, env));
          recordVarChange(st.variable, l, env);
        }
        else if (st.type === 'Remove') {
          const l = env.get(st.variable), item = evalExpr(st.expr, env);
          const idx = l.findIndex(x => looseEq(x, item));
          if (idx !== -1) l.splice(idx, 1);
          recordVarChange(st.variable, l, env);
        }
        else if (st.type === 'Ask') {
          const prompt = st.prompt ? interp(st.prompt, env) : t('enterVar', st.variable);
          addLine(prompt, 'is-prompt');
          const raw = await new Promise(res => {
            if (signal.aborted) { res(''); return; }
            const onAbort = () => res('');
            signal.addEventListener('abort', onAbort, { once: true });
            setInputEnabled(true, 'ask');
            textInput.focus();
            pendingInputHandler = (val) => {
              signal.removeEventListener('abort', onAbort);
              pendingInputHandler = null;
              clearUpdatedHighlights();
              setInputEnabled(false, 'idle');
              addLine(val || t('emptyVal'), 'is-input');
              startTurn();
              res(val);
            };
          });
          if (signal.aborted) return { action: 'abort' };
          const coerced = coerce(raw);
          env.set(st.variable, coerced);
          recordVarChange(st.variable, coerced, env);
        }
        else if (st.type === 'Choice') {
          const avail = st.options
            .filter(o => !o.condition || evalCond(o.condition, env))
            .map(o => ({ label: fmt(evalExpr(o.label, env)), opt: o }));
          if (!avail.length) continue;
          if (st.prompt) addLine(interp(st.prompt, env), 'is-prompt');
          const idx = await new Promise(res => {
            if (signal.aborted) { res(null); return; }
            const list = document.createElement('div');
            list.className = 'cli-choices';
            let settled = false;
            const onAbort = () => { if (!settled) { settled = true; res(null); } };
            signal.addEventListener('abort', onAbort, { once: true });

            const selectIndex = (i) => {
              if (settled || signal.aborted) return;
              settled = true;
              signal.removeEventListener('abort', onAbort);
              pendingInputHandler = null;
              clearUpdatedHighlights();
              setInputEnabled(false, 'idle');
              const echo = document.createElement('div');
              echo.className = 'cli-line is-input';
              echo.textContent = avail[i].label;
              list.replaceWith(echo);
              startTurn();
              scrollToBottom();
              res(i);
            };

            avail.forEach((a, i) => {
              const b = document.createElement('button');
              b.type = 'button';
              b.className = 'cli-choice-btn';
              const num = document.createElement('span');
              num.className = 'cli-choice-num';
              num.textContent = '[' + (i + 1) + ']';
              const lbl = document.createElement('span');
              lbl.textContent = a.label;
              b.appendChild(num);
              b.appendChild(lbl);
              b.onclick = () => selectIndex(i);
              list.appendChild(b);
            });

            (currentTurn || startTurn()).appendChild(list);
            scrollToBottom();
            setInputEnabled(true, 'choice', avail.length);

            pendingInputHandler = (raw) => {
              const trimmed = raw.trim();
              const num = Number(trimmed);
              if (Number.isInteger(num) && num >= 1 && num <= avail.length) {
                selectIndex(num - 1);
                return;
              }
              const byLabel = avail.findIndex(a => a.label.toLowerCase() === trimmed.toLowerCase());
              if (byLabel !== -1) {
                selectIndex(byLabel);
                return;
              }
              addLine(t('invalidChoice', avail.length), 'is-error');
              setInputEnabled(true, 'choice', avail.length);
              textInput.focus();
            };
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
        addLine('[' + cur + ']', 'is-scene');
        renderVars(env, recentUpdatedVars);
        history.push({ scene: cur, vars: cloneEnvObj(env) });
        rewindBtn.disabled = history.length < 2;
        const r = await exec(sc.body);
        if (r.action === 'end' || r.action === 'abort') break;
        if (r.action === 'goto') { cur = r.target; continue; }
        const idx = order.indexOf(cur);
        cur = idx < order.length - 1 ? order[idx + 1] : null;
      }
      if (!signal.aborted) {
        addLine(t('ended'), 'is-system');
        setInputEnabled(false, 'done');
        setEndedUI(true);
      }
    } catch (e) {
      if (!signal.aborted) {
        addLine(t('runtimeErr', e.message), 'is-error');
        setInputEnabled(false, 'done');
        setEndedUI(true);
      }
    }
  }

  inputForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!pendingInputHandler) return;
    const v = textInput.value;
    const handler = pendingInputHandler;
    textInput.value = '';
    handler(v);
  });
  restartBtn.onclick = () => run();
  rewindBtn.onclick = () => {
    if (history.length < 2) return;
    history.pop();
    const prev = history.pop();
    addLine(t('rewound', prev.scene), 'is-system');
    run(prev.scene, prev.vars, true);
  };
  run();
  </script>
</body>
</html>`;
}
