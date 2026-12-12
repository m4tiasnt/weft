import { tokenize, parse, analyze, runStory, buildStoryGraph, toMermaid, exportToHtml } from '@weft';
import { initLang, getLang, setLang, t, applyStaticTranslations } from './i18n.js';
import bakeryEnSrc from '../examples/en/midnight_bakery.weft?raw';
import bakeryEsSrc from '../examples/es/panaderia_medianoche.weft?raw';
import orbitalEnSrc from '../examples/en/orbital_drift.weft?raw';
import orbitalEsSrc from '../examples/es/deriva_orbital.weft?raw';
import arenaEnSrc from '../examples/en/ashen_arena.weft?raw';
import arenaEsSrc from '../examples/es/arena_ceniza.weft?raw';
import noirEnSrc from '../examples/en/rain_on_elm.weft?raw';
import noirEsSrc from '../examples/es/lluvia_en_el_muelle.weft?raw';
import abyssalEnSrc from '../examples/en/abyssal_rig.weft?raw';
import abyssalEsSrc from '../examples/es/estacion_abisal.weft?raw';
import courtEnSrc from '../examples/en/velvet_court.weft?raw';
import courtEsSrc from '../examples/es/corte_terciopelo.weft?raw';
import loopEnSrc from '../examples/en/clockwork_loop.weft?raw';
import loopEsSrc from '../examples/es/bucle_del_reloj.weft?raw';
import brokenSrc from '../examples/invalid_demo.weft?raw';

const normalizeNewlines = (s) => String(s).replace(/\r\n/g, '\n');

const EXAMPLES = {
  bakery: {
    en: { file: 'midnight_bakery.weft', code: normalizeNewlines(bakeryEnSrc) },
    es: { file: 'panaderia_medianoche.weft', code: normalizeNewlines(bakeryEsSrc) },
  },
  orbital: {
    en: { file: 'orbital_drift.weft', code: normalizeNewlines(orbitalEnSrc) },
    es: { file: 'deriva_orbital.weft', code: normalizeNewlines(orbitalEsSrc) },
  },
  arena: {
    en: { file: 'ashen_arena.weft', code: normalizeNewlines(arenaEnSrc) },
    es: { file: 'arena_ceniza.weft', code: normalizeNewlines(arenaEsSrc) },
  },
  noir: {
    en: { file: 'rain_on_elm.weft', code: normalizeNewlines(noirEnSrc) },
    es: { file: 'lluvia_en_el_muelle.weft', code: normalizeNewlines(noirEsSrc) },
  },
  abyssal: {
    en: { file: 'abyssal_rig.weft', code: normalizeNewlines(abyssalEnSrc) },
    es: { file: 'estacion_abisal.weft', code: normalizeNewlines(abyssalEsSrc) },
  },
  court: {
    en: { file: 'velvet_court.weft', code: normalizeNewlines(courtEnSrc) },
    es: { file: 'corte_terciopelo.weft', code: normalizeNewlines(courtEsSrc) },
  },
  loop: {
    en: { file: 'clockwork_loop.weft', code: normalizeNewlines(loopEnSrc) },
    es: { file: 'bucle_del_reloj.weft', code: normalizeNewlines(loopEsSrc) },
  },
  broken: {
    en: { file: 'invalid_demo.weft', code: normalizeNewlines(brokenSrc) },
    es: { file: 'invalid_demo.weft', code: normalizeNewlines(brokenSrc) },
  },
};

function getExampleVariant(key, lang = getLang()) {
  const entry = EXAMPLES[key];
  if (!entry) return null;
  return entry[lang] || entry.en;
}

function getEditorLineHeight() {
  return parseFloat(getComputedStyle(editor).lineHeight) || 22;
}

const KEYWORDS = new Set([
  'story', 'scene', 'set', 'show', 'ask', 'choice', 'if', 'else',
  'goto', 'end', 'add', 'remove', 'to', 'from', 'has', 'and', 'or', 'not',
]);

const BOOLEANS = new Set(['true', 'false']);

// DOM references
const workspace = document.getElementById('workspace');
const paneSplitter = document.getElementById('paneSplitter');
const langToggle = document.getElementById('langToggle');
const themeToggle = document.getElementById('themeToggle');
const statusBadge = document.getElementById('statusBadge');
const statusText = document.getElementById('statusText');
const exportHtmlBtn = document.getElementById('exportHtmlBtn');

const fileMenuWrap = document.getElementById('fileMenuWrap');
const fileMenuBtn = document.getElementById('fileMenuBtn');
const fileMenu = document.getElementById('fileMenu');
const examplesMenuWrap = document.getElementById('examplesMenuWrap');
const examplesMenuBtn = document.getElementById('examplesMenuBtn');
const examplesMenu = document.getElementById('examplesMenu');
const newFileBtn = document.getElementById('newFileBtn');
const openFileBtn = document.getElementById('openFileBtn');
const saveFileBtn = document.getElementById('saveFileBtn');
const renameFileBtn = document.getElementById('renameFileBtn');
const resetMenuSep = document.getElementById('resetMenuSep');
const resetExampleBtn = document.getElementById('resetExampleBtn');
const resetExampleLabel = document.getElementById('resetExampleLabel');
const fileLabelBtn = document.getElementById('fileLabelBtn');
const fileLabel = document.getElementById('fileLabel');
const dirtyDot = document.getElementById('dirtyDot');
const dirtySrText = document.getElementById('dirtySrText');
const fileRenameInput = document.getElementById('fileRenameInput');
const openFileInput = document.getElementById('openFileInput');

const editorPane = document.querySelector('.pane-editor');
const tabModeBadge = document.getElementById('tabModeBadge');
const findCodeBtn = document.getElementById('findCodeBtn');
const formatCodeBtn = document.getElementById('formatCodeBtn');
const confirmDialog = document.getElementById('confirmDialog');
const confirmDialogTitle = document.getElementById('confirmDialogTitle');
const confirmDialogBody = document.getElementById('confirmDialogBody');
const confirmCancelBtn = document.getElementById('confirmCancelBtn');
const confirmSaveBtn = document.getElementById('confirmSaveBtn');
const confirmProceedBtn = document.getElementById('confirmProceedBtn');
const srAnnounce = document.getElementById('srAnnounce');
const editorFindBar = document.getElementById('editorFindBar');
const editorFindInput = document.getElementById('editorFindInput');
const editorFindCount = document.getElementById('editorFindCount');
const editorFindPrev = document.getElementById('editorFindPrev');
const editorFindNext = document.getElementById('editorFindNext');
const editorFindClose = document.getElementById('editorFindClose');
const statsLabel = document.getElementById('statsLabel');
const lineNumbers = document.getElementById('lineNumbers');
const activeLineHighlight = document.getElementById('activeLineHighlight');
const codeHighlight = document.getElementById('codeHighlight');
const codeHighlightInner = document.getElementById('codeHighlightInner');
const editor = document.getElementById('codeEditor');
const diagSummary = document.getElementById('diagSummary');
const cursorPos = document.getElementById('cursorPos');
const diagnosticsPanel = document.getElementById('diagnosticsPanel');
const diagnosticsDrawer = document.getElementById('diagnosticsDrawer');
const diagToggleBtn = document.getElementById('diagToggleBtn');
const diagLineHighlights = document.getElementById('diagLineHighlights');
const editorResetBtn = document.getElementById('editorResetBtn');
const mobilePaneSwitcher = document.getElementById('mobilePaneSwitcher');
const mobileDiagBadge = document.getElementById('mobileDiagBadge');

const runBtn = document.getElementById('runBtn');
const runBtnLabel = document.getElementById('runBtnLabel');
const stopBtn = document.getElementById('stopBtn');
const activeSceneEl = document.getElementById('activeScene');
const varsBar = document.getElementById('varsBar');
const terminalOutput = document.getElementById('terminalOutput');
const inputForm = document.getElementById('inputForm');
const userInput = document.getElementById('userInput');
const sendBtn = document.getElementById('sendBtn');

const graphCountBadge = document.getElementById('graphCountBadge');
const tokenCountBadge = document.getElementById('tokenCountBadge');
const graphLiveBadge = document.getElementById('graphLiveBadge');
const graphLiveScene = document.getElementById('graphLiveScene');
const graphPinBar = document.getElementById('graphPinBar');
const graphPinLabel = document.getElementById('graphPinLabel');
const graphPinJumpBtn = document.getElementById('graphPinJumpBtn');
const graphPinClearBtn = document.getElementById('graphPinClearBtn');
const graphHint = document.getElementById('graphHint');
const graphViewport = document.getElementById('graphViewport');
const graphContainer = document.getElementById('graphContainer');
const graphTooltip = document.getElementById('graphTooltip');
const mermaidSource = document.getElementById('mermaidSource');
const graphDirBtn = document.getElementById('graphDirBtn');
const toggleMermaidBtn = document.getElementById('toggleMermaidBtn');
const copyMermaidBtn = document.getElementById('copyMermaidBtn');
const zoomOutBtn = document.getElementById('zoomOutBtn');
const zoomInBtn = document.getElementById('zoomInBtn');
const zoomResetBtn = document.getElementById('zoomResetBtn');
const zoomLabel = document.getElementById('zoomLabel');

const astSearch = document.getElementById('astSearch');
const astExpandBtn = document.getElementById('astExpandBtn');
const astCollapseBtn = document.getElementById('astCollapseBtn');
const copyAstBtn = document.getElementById('copyAstBtn');
const astTreeContainer = document.getElementById('astTreeContainer');

const tokenSearch = document.getElementById('tokenSearch');
const tokenFilters = document.getElementById('tokenFilters');
const tokensBody = document.getElementById('tokensBody');
const toastEl = document.getElementById('toast');
const uiTooltipEl = document.getElementById('uiTooltip');

// Application state
let currentAst = null;
let currentGraph = null;
let currentMermaid = '';
let currentTokens = [];
let currentDiagnostics = [];
let currentActiveScene = null;
let currentCliTurn = null;
let findMatches = [];
let findIndex = -1;
let isRunning = false;
let activeController = null;
let pendingInputHandler = null;
let prevVarSnapshot = new Map();
let recentUpdatedVars = new Set();
let graphDirection = 'TD'; // 'TD' | 'LR'
let graphZoom = 1;
let activeExampleKey = 'bakery';
let currentFileName = 'midnight_bakery.weft';
let savedSourceSnapshot = '';
let isCustomFile = false;
let tabMovesFocus = false;
let draftSaveTimer = null;
const DRAFT_STORAGE_KEY = 'weft-playground-draft-v1';
const IS_MAC = /Mac|iPhone|iPad|iPod/i.test(navigator.userAgentData?.platform || navigator.platform || '');
let graphPanX = 0;
let graphPanY = 0;
let graphBounds = { width: 600, height: 400 };
let pinnedScene = null;
let currentSceneLines = new Map();
let activeTokenCategory = 'all';
let toastTimer = null;
let scrollRaf = null;

// ============================================================================
// Utilities
// ============================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.add('is-visible');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 2200);
}

// ============================================================================
// Custom Floating Tooltip (replaces native browser title tooltips)
// ============================================================================
let activeTooltipTarget = null;
let tooltipShowTimer = null;

function positionTooltip(target) {
  const rect = target.getBoundingClientRect();
  const pad = 10;
  const gap = 9;
  const tipRect = uiTooltipEl.getBoundingClientRect();

  // Prefer below for top-half elements (topbar/tabs), above if near bottom
  const spaceBelow = window.innerHeight - rect.bottom;
  const spaceAbove = rect.top;
  const placement =
    spaceBelow >= tipRect.height + gap + pad || spaceBelow >= spaceAbove ? 'bottom' : 'top';
  uiTooltipEl.dataset.placement = placement;

  const targetCenterX = rect.left + rect.width / 2;
  let left = targetCenterX - tipRect.width / 2;
  left = Math.max(pad, Math.min(window.innerWidth - tipRect.width - pad, left));

  const top =
    placement === 'bottom'
      ? rect.bottom + gap
      : Math.max(pad, rect.top - tipRect.height - gap);

  const arrowX = Math.max(12, Math.min(tipRect.width - 12, targetCenterX - left));
  uiTooltipEl.style.left = `${Math.round(left)}px`;
  uiTooltipEl.style.top = `${Math.round(top)}px`;
  uiTooltipEl.style.setProperty('--arrow-x', `${Math.round(arrowX)}px`);
}

function showTooltipFor(target, immediate = false) {
  const text = target?.dataset?.tooltip;
  if (!text) return;
  clearTimeout(tooltipShowTimer);
  activeTooltipTarget = target;
  const reveal = () => {
    if (activeTooltipTarget !== target) return;
    uiTooltipEl.textContent = target.dataset.tooltip || '';
    if (!uiTooltipEl.textContent) return;
    uiTooltipEl.setAttribute('aria-hidden', 'false');
    target.setAttribute('aria-describedby', 'uiTooltip');
    positionTooltip(target);
    uiTooltipEl.classList.add('is-visible');
  };
  if (immediate) {
    reveal();
  } else {
    tooltipShowTimer = setTimeout(reveal, 160);
  }
}

function hideTooltip() {
  clearTimeout(tooltipShowTimer);
  if (activeTooltipTarget) {
    activeTooltipTarget.removeAttribute('aria-describedby');
  }
  activeTooltipTarget = null;
  uiTooltipEl.classList.remove('is-visible');
  uiTooltipEl.setAttribute('aria-hidden', 'true');
}

document.addEventListener('pointerover', (e) => {
  const target = e.target.closest?.('[data-tooltip]');
  if (!target) return;
  if (target === activeTooltipTarget) return;
  showTooltipFor(target, uiTooltipEl.classList.contains('is-visible'));
});

document.addEventListener('pointerout', (e) => {
  if (!activeTooltipTarget) return;
  const related = e.relatedTarget?.closest?.('[data-tooltip]');
  if (related === activeTooltipTarget) return;
  if (!e.target.closest?.('[data-tooltip]')) return;
  hideTooltip();
});

document.addEventListener('focusin', (e) => {
  const target = e.target.closest?.('[data-tooltip]');
  if (target && target.matches(':focus-visible')) {
    showTooltipFor(target, true);
  }
});

document.addEventListener('focusout', () => {
  if (activeTooltipTarget) hideTooltip();
});

document.addEventListener('pointerdown', hideTooltip);
window.addEventListener('scroll', hideTooltip, true);
window.addEventListener('resize', hideTooltip);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') hideTooltip();
});

// ============================================================================
// Theme Management (Light Paper / Dark Obsidian — Vermilion Loom)
// ============================================================================
const systemThemeQuery =
  typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-color-scheme: dark)')
    : null;

function getSavedTheme() {
  try {
    const saved = localStorage.getItem('weft-theme');
    return saved === 'light' || saved === 'dark' ? saved : null;
  } catch {
    return null;
  }
}

function getSystemTheme() {
  return systemThemeQuery && systemThemeQuery.matches ? 'dark' : 'light';
}

function applyTheme(theme, { persist = false } = {}) {
  document.documentElement.dataset.theme = theme;
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  if (themeMeta) {
    themeMeta.setAttribute('content', theme === 'dark' ? '#121315' : '#FAF8F5');
  }
  themeToggle.setAttribute(
    'aria-label',
    theme === 'dark' ? t('themeToLight') : t('themeToDark')
  );
  if (persist) {
    try {
      localStorage.setItem('weft-theme', theme);
    } catch {
      // Ignore storage errors in restricted environments
    }
  }
}

themeToggle.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(next, { persist: true });
});

if (systemThemeQuery) {
  const handleSystemThemeChange = (e) => {
    if (getSavedTheme() !== null) return;
    applyTheme(e.matches ? 'dark' : 'light', { persist: false });
  };
  if (typeof systemThemeQuery.addEventListener === 'function') {
    systemThemeQuery.addEventListener('change', handleSystemThemeChange);
  } else if (typeof systemThemeQuery.addListener === 'function') {
    systemThemeQuery.addListener(handleSystemThemeChange);
  }
}

// ============================================================================
// Language Management (EN / ES)
// ============================================================================
function applyLanguage(lang, refreshDynamic = true) {
  const prevLang = getLang();
  const activeKey = activeExampleKey;
  const prevVariant = activeKey ? getExampleVariant(activeKey, prevLang) : null;
  const wasUnmodified =
    !isCustomFile &&
    prevVariant &&
    normalizeNewlines(editor.value).trimEnd() === normalizeNewlines(prevVariant.code).trimEnd();

  setLang(lang);
  applyStaticTranslations(document);
  applyOsShortcuts();
  const currentTheme = document.documentElement.dataset.theme || 'light';
  themeToggle.setAttribute(
    'aria-label',
    currentTheme === 'dark' ? t('themeToLight') : t('themeToDark')
  );
  runBtnLabel.textContent = isRunning ? t('restartStory') : t('runStory');
  graphDirBtn.textContent =
    graphDirection === 'TD' ? t('graphDirVertical') : t('graphDirHorizontal');
  if (!isRunning) {
    userInput.placeholder = t('inputPlaceholderIdle');
  }
  updateActiveLineUI(false);
  if (currentActiveScene) {
    graphLiveScene.textContent = t('graphActiveScene', currentActiveScene);
  }
  if (pinnedScene) {
    setPinnedScene(pinnedScene);
  }
  if (refreshDynamic) {
    const nextVariant = activeKey ? getExampleVariant(activeKey, lang) : null;
    if (wasUnmodified && nextVariant && nextVariant.code !== prevVariant.code) {
      loadExample(activeKey);
      return;
    }
    if (prevVarSnapshot.size === 0) {
      varsBar.innerHTML = `<span class="muted">${escapeHtml(t('noVars'))}</span>`;
    }
    updateResetVisibility();
    compileSource();
  }
}

function applyOsShortcuts() {
  if (!IS_MAC) return;
  document.querySelectorAll('[data-shortcut]').forEach((el) => {
    const spec = el.dataset.shortcut;
    el.textContent = spec.replace(/mod\+/g, '⌘').replace(/Alt\+/g, '⌥').replace(/Shift\+/g, '⇧');
  });
  document.querySelectorAll('[data-shortcut-html]').forEach((el) => {
    const parts = el.dataset.shortcutHtml
      .split('+')
      .map((p) => (p === 'mod' ? '⌘' : p === 'Alt' ? '⌥' : p === 'Shift' ? '⇧' : p));
    el.innerHTML = parts.map((p) => `<kbd>${p}</kbd>`).join(' + ');
  });
}

langToggle.addEventListener('click', () => {
  applyLanguage(getLang() === 'en' ? 'es' : 'en', true);
});

// Initialize language & theme on load
initLang();
applyStaticTranslations(document);
applyOsShortcuts();
applyTheme(getSavedTheme() ?? getSystemTheme(), { persist: false });

// ============================================================================
// Resizable Split Panes
// ============================================================================
function setSplitPercent(pct) {
  const clamped = Math.max(22, Math.min(78, pct));
  workspace.style.setProperty('--split-left', `${clamped}%`);
}

let draggingSplitter = false;

function endSplitterDrag(e) {
  if (!draggingSplitter) return;
  draggingSplitter = false;
  workspace.classList.remove('is-resizing');
  try {
    paneSplitter.releasePointerCapture(e.pointerId);
  } catch {
    // Ignore if pointer capture was already released
  }
}

paneSplitter.addEventListener('pointerdown', (e) => {
  draggingSplitter = true;
  workspace.classList.add('is-resizing');
  paneSplitter.setPointerCapture(e.pointerId);
});

paneSplitter.addEventListener('pointermove', (e) => {
  if (!draggingSplitter) return;
  const rect = workspace.getBoundingClientRect();
  const pct = ((e.clientX - rect.left) / rect.width) * 100;
  setSplitPercent(pct);
});

paneSplitter.addEventListener('pointerup', endSplitterDrag);
paneSplitter.addEventListener('pointercancel', endSplitterDrag);

paneSplitter.addEventListener('dblclick', () => setSplitPercent(50));

paneSplitter.addEventListener('keydown', (e) => {
  const current = parseFloat(getComputedStyle(workspace).getPropertyValue('--split-left')) || 50;
  if (e.key === 'ArrowLeft') {
    e.preventDefault();
    setSplitPercent(current - 2);
  } else if (e.key === 'ArrowRight') {
    e.preventDefault();
    setSplitPercent(current + 2);
  } else if (e.key === 'Home') {
    e.preventDefault();
    setSplitPercent(50);
  }
});

// ============================================================================
// Syntax Highlighting & Editor Ergonomics
// ============================================================================
function highlightStringLiteral(raw) {
  const escaped = escapeHtml(raw);
  return escaped.replace(/\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g, '<span class="tok-interp">{$1}</span>');
}

function highlightWeft(code) {
  const tokenRegex =
    /(\/\/[^\n]*)|("(?:\\.|[^"\\])*")|(\b\d+(?:\.\d+)?\b)|(->|==|!=|>=|<=|[=<>+\-*/%])|(\b[a-zA-Z_][a-zA-Z0-9_]*\b)/g;

  let out = '';
  let lastIndex = 0;
  let prevKeyword = '';
  let prevOp = '';
  let match;

  while ((match = tokenRegex.exec(code)) !== null) {
    if (match.index > lastIndex) {
      out += escapeHtml(code.slice(lastIndex, match.index));
    }
    const [full, comment, str, num, op, word] = match;
    if (comment) {
      out += `<span class="tok-cm">${escapeHtml(comment)}</span>`;
      prevKeyword = '';
      prevOp = '';
    } else if (str) {
      out += `<span class="tok-str">${highlightStringLiteral(str)}</span>`;
      prevKeyword = '';
      prevOp = '';
    } else if (num) {
      out += `<span class="tok-num">${num}</span>`;
      prevKeyword = '';
      prevOp = '';
    } else if (op) {
      out += `<span class="tok-op">${escapeHtml(op)}</span>`;
      prevKeyword = '';
      prevOp = op;
    } else if (word) {
      if (KEYWORDS.has(word)) {
        out += `<span class="tok-kw">${word}</span>`;
        prevKeyword = word;
        prevOp = '';
      } else if (BOOLEANS.has(word)) {
        out += `<span class="tok-bool">${word}</span>`;
        prevKeyword = '';
        prevOp = '';
      } else if (prevKeyword === 'story' || prevKeyword === 'scene' || prevKeyword === 'goto' || prevOp === '->') {
        out += `<span class="tok-scene">${escapeHtml(word)}</span>`;
        prevKeyword = '';
        prevOp = '';
      } else {
        out += escapeHtml(word);
        prevKeyword = '';
        prevOp = '';
      }
    }
    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < code.length) {
    out += escapeHtml(code.slice(lastIndex));
  }
  // Trailing newline keeps pre height aligned with textarea
  return out + (code.endsWith('\n') ? ' ' : '');
}

function getCursorLineCol() {
  const pos = editor.selectionStart || 0;
  const before = editor.value.slice(0, pos);
  const lines = before.split('\n');
  return { line: lines.length, col: lines[lines.length - 1].length + 1 };
}

function updateActiveLineUI(flash = false) {
  const { line, col } = getCursorLineCol();
  cursorPos.textContent = t('cursorPos', line, col);

  const lineHeight = getEditorLineHeight();
  const topOffset = 14 + (line - 1) * lineHeight - editor.scrollTop;
  activeLineHighlight.style.top = `${topOffset}px`;

  if (flash) {
    activeLineHighlight.classList.remove('is-flash');
    void activeLineHighlight.offsetWidth;
    activeLineHighlight.classList.add('is-flash');
    setTimeout(() => activeLineHighlight.classList.remove('is-flash'), 700);
  }

  const prev = lineNumbers.querySelector('.is-active');
  if (prev) prev.classList.remove('is-active');
  const currentNum = lineNumbers.children[line - 1];
  if (currentNum) currentNum.classList.add('is-active');
}

function renderGutter() {
  const count = editor.value.split('\n').length;
  const lineSeverity = new Map();
  for (const d of currentDiagnostics) {
    const existing = lineSeverity.get(d.line);
    if (d.severity === 'error' || !existing) {
      lineSeverity.set(d.line, d.severity);
    }
  }
  const { line: activeLine } = getCursorLineCol();
  const lineHeight = getEditorLineHeight();
  const html = [];
  const bandHtml = [];
  for (let i = 1; i <= count; i++) {
    const sev = lineSeverity.get(i);
    const cls = [
      'line-num',
      i === activeLine ? 'is-active' : '',
      sev === 'error' ? 'has-error' : sev === 'warning' ? 'has-warning' : '',
    ]
      .filter(Boolean)
      .join(' ');
    html.push(`<span class="${cls}">${i}</span>`);
    if (sev === 'error' || sev === 'warning') {
      const top = 14 + (i - 1) * lineHeight - editor.scrollTop;
      bandHtml.push(
        `<div class="diag-line-band is-${sev}" data-line="${i}" style="top:${top}px"></div>`
      );
    }
  }
  lineNumbers.innerHTML = html.join('');
  if (diagLineHighlights) {
    diagLineHighlights.innerHTML = bandHtml.join('');
  }
}

function syncEditorScroll() {
  codeHighlight.scrollTop = editor.scrollTop;
  codeHighlight.scrollLeft = editor.scrollLeft;
  lineNumbers.scrollTop = editor.scrollTop;
  if (diagLineHighlights) {
    const lineHeight = getEditorLineHeight();
    diagLineHighlights.querySelectorAll('.diag-line-band').forEach((band) => {
      const lineNum = Number(band.dataset.line);
      band.style.top = `${14 + (lineNum - 1) * lineHeight - editor.scrollTop}px`;
    });
  }
  updateActiveLineUI(false);
}

function setMobilePane(paneName) {
  workspace.dataset.mobileView = paneName;
  if (mobilePaneSwitcher) {
    mobilePaneSwitcher.querySelectorAll('.mobile-pane-btn').forEach((btn) => {
      const active = btn.dataset.mobilePane === paneName;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });
  }
  if (paneName === 'output' && document.getElementById('tab-graph')?.classList.contains('active') && currentGraph) {
    requestAnimationFrame(() => fitGraphToViewport());
  }
}

if (mobilePaneSwitcher) {
  mobilePaneSwitcher.addEventListener('click', (e) => {
    const btn = e.target.closest('.mobile-pane-btn');
    if (!btn) return;
    setMobilePane(btn.dataset.mobilePane);
  });
}

function jumpToLocation(line, col = 1) {
  if (window.matchMedia('(max-width: 960px)').matches) {
    setMobilePane('editor');
  }
  const lines = editor.value.split('\n');
  const clampedLine = Math.max(1, Math.min(lines.length, line));
  let offset = 0;
  for (let i = 0; i < clampedLine - 1; i++) {
    offset += lines[i].length + 1;
  }
  offset += Math.max(0, Math.min(lines[clampedLine - 1].length, col - 1));

  editor.focus();
  editor.setSelectionRange(offset, offset);

  const targetScroll = Math.max(0, (clampedLine - 4) * getEditorLineHeight());
  editor.scrollTop = targetScroll;
  syncEditorScroll();
  updateActiveLineUI(true);
}

function replaceEditorTextPreservingUndo(text, start, end) {
  editor.focus();
  editor.setSelectionRange(start, end);
  if (typeof document.execCommand === 'function') {
    const ok = document.execCommand('insertText', false, text);
    if (ok) return;
  }
  editor.setRangeText(text, start, end, 'end');
}

editor.addEventListener('scroll', syncEditorScroll);
editor.addEventListener('click', () => updateActiveLineUI(false));
editor.addEventListener('keyup', () => updateActiveLineUI(false));

function announceSr(message) {
  if (!srAnnounce) return;
  srAnnounce.textContent = '';
  requestAnimationFrame(() => {
    srAnnounce.textContent = message;
  });
}

function setTabFocusMode(enabled) {
  tabMovesFocus = enabled;
  tabModeBadge.classList.toggle('hidden', !enabled);
  announceSr(enabled ? t('srTabFocusOn') : t('srTabFocusOff'));
}

editor.addEventListener('keydown', (e) => {
  if (e.key === 'Tab') {
    if (tabMovesFocus) return;
    e.preventDefault();
    replaceEditorTextPreservingUndo('    ', editor.selectionStart, editor.selectionEnd);
    scheduleCompile();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'm') {
    e.preventDefault();
    setTabFocusMode(!tabMovesFocus);
    showToast(tabMovesFocus ? t('srTabFocusOn') : t('srTabFocusOff'));
  } else if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
    e.preventDefault();
    if (!runBtn.disabled) startStory();
  } else if (e.shiftKey && e.altKey && e.key.toLowerCase() === 'f') {
    e.preventDefault();
    applyCodeFormat();
  }
});

function formatWeftSource(code) {
  const lines = code.replace(/\r\n/g, '\n').split('\n');
  const out = [];
  let indent = 0;
  let prevBlank = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      if (out.length > 0 && !prevBlank) {
        out.push('');
        prevBlank = true;
      }
      continue;
    }
    prevBlank = false;

    const startsWithClose = trimmed.startsWith('}');
    const effectiveIndent = Math.max(0, indent - (startsWithClose ? 1 : 0));
    out.push(`${'    '.repeat(effectiveIndent)}${trimmed}`);

    // Count net braces outside strings and comments
    let inString = false;
    let escaped = false;
    let opens = 0;
    let closes = 0;
    for (let i = 0; i < trimmed.length; i++) {
      const ch = trimmed[i];
      if (inString) {
        if (escaped) {
          escaped = false;
        } else if (ch === '\\') {
          escaped = true;
        } else if (ch === '"') {
          inString = false;
        }
        continue;
      }
      if (ch === '/' && trimmed[i + 1] === '/') break;
      if (ch === '"') {
        inString = true;
      } else if (ch === '{') {
        opens += 1;
      } else if (ch === '}') {
        closes += 1;
      }
    }
    indent = Math.max(0, indent + opens - closes);
  }

  while (out.length > 0 && out[out.length - 1] === '') out.pop();
  return out.join('\n');
}

function applyCodeFormat() {
  const current = normalizeNewlines(editor.value);
  const formatted = formatWeftSource(current);
  if (formatted.trimEnd() === current.trimEnd()) {
    showToast(t('toastAlreadyFormatted'));
    return;
  }
  const pos = editor.selectionStart;
  const prevScrollTop = editor.scrollTop;
  replaceEditorTextPreservingUndo(formatted, 0, editor.value.length);
  editor.setSelectionRange(Math.min(pos, formatted.length), Math.min(pos, formatted.length));
  editor.scrollTop = prevScrollTop;
  compileSource();
  syncEditorScroll();
  showToast(t('toastFormatted'));
}

function renderCodeHighlight() {
  const code = editor.value;
  codeHighlightInner.innerHTML = highlightWeft(code);

  if (editorFindBar.classList.contains('hidden')) return;
  const query = editorFindInput.value;
  if (!query || findMatches.length === 0) return;

  // Overlay <mark> highlights by walking text nodes so syntax spans stay intact
  const walker = document.createTreeWalker(codeHighlightInner, NodeFilter.SHOW_TEXT);
  const textNodes = [];
  let offset = 0;
  let node;
  while ((node = walker.nextNode())) {
    const len = node.nodeValue.length;
    textNodes.push({ node, start: offset, end: offset + len });
    offset += len;
  }

  // Apply in reverse order so DOM splits don't invalidate earlier offsets
  for (let mIdx = findMatches.length - 1; mIdx >= 0; mIdx--) {
    const m = findMatches[mIdx];
    const isCurrent = mIdx === findIndex;
    for (let tIdx = textNodes.length - 1; tIdx >= 0; tIdx--) {
      const tn = textNodes[tIdx];
      if (tn.end <= m.start || tn.start >= m.end) continue;
      const localStart = Math.max(0, m.start - tn.start);
      const localEnd = Math.min(tn.node.nodeValue.length, m.end - tn.start);
      if (localStart >= localEnd) continue;

      const textVal = tn.node.nodeValue;
      const before = textVal.slice(0, localStart);
      const hit = textVal.slice(localStart, localEnd);
      const after = textVal.slice(localEnd);

      const frag = document.createDocumentFragment();
      if (before) frag.appendChild(document.createTextNode(before));
      const mark = document.createElement('mark');
      mark.className = isCurrent ? 'find-match is-current' : 'find-match';
      mark.textContent = hit;
      frag.appendChild(mark);
      if (after) frag.appendChild(document.createTextNode(after));

      tn.node.parentNode.replaceChild(frag, tn.node);
    }
  }
}

function computeFindMatches(preserveIndex = false) {
  const query = editorFindInput.value;
  findMatches = [];
  if (!query) {
    findIndex = -1;
    editorFindCount.textContent = '';
    editorFindCount.classList.remove('is-empty');
    renderCodeHighlight();
    return;
  }

  const haystack = editor.value.toLowerCase();
  const needle = query.toLowerCase();
  let pos = 0;
  while ((pos = haystack.indexOf(needle, pos)) !== -1) {
    findMatches.push({ start: pos, end: pos + needle.length });
    pos += Math.max(1, needle.length);
  }

  if (findMatches.length === 0) {
    findIndex = -1;
    editorFindCount.textContent = '0 / 0';
    editorFindCount.classList.add('is-empty');
  } else {
    if (!preserveIndex || findIndex < 0 || findIndex >= findMatches.length) {
      const cursor = editor.selectionStart || 0;
      const nextIdx = findMatches.findIndex((m) => m.start >= cursor);
      findIndex = nextIdx === -1 ? 0 : nextIdx;
    }
    editorFindCount.textContent = `${findIndex + 1} / ${findMatches.length}`;
    editorFindCount.classList.remove('is-empty');
  }
  renderCodeHighlight();
}

function scrollToFindMatch(focusEditor = false) {
  if (findIndex < 0 || findIndex >= findMatches.length) return;
  const m = findMatches[findIndex];
  const line = editor.value.slice(0, m.start).split('\n').length;
  const targetScroll = Math.max(0, (line - 4) * getEditorLineHeight());
  editor.scrollTop = targetScroll;
  if (focusEditor) {
    editor.focus();
    editor.setSelectionRange(m.start, m.end);
  }
  syncEditorScroll();
  renderCodeHighlight();
}

function openEditorFind() {
  editorFindBar.classList.remove('hidden');
  const selStart = editor.selectionStart;
  const selEnd = editor.selectionEnd;
  if (selEnd > selStart && selEnd - selStart <= 80) {
    const selected = editor.value.slice(selStart, selEnd);
    if (!selected.includes('\n')) {
      editorFindInput.value = selected;
    }
  }
  computeFindMatches(false);
  if (findMatches.length > 0) scrollToFindMatch(false);
  editorFindInput.focus();
  editorFindInput.select();
}

function closeEditorFind() {
  if (editorFindBar.classList.contains('hidden')) return;
  const activeMatch = findIndex >= 0 ? findMatches[findIndex] : null;
  editorFindBar.classList.add('hidden');
  findMatches = [];
  findIndex = -1;
  renderCodeHighlight();
  editor.focus();
  if (activeMatch) {
    editor.setSelectionRange(activeMatch.start, activeMatch.end);
    updateActiveLineUI(false);
  }
}

function stepFindMatch(delta) {
  if (findMatches.length === 0) return;
  findIndex = (findIndex + delta + findMatches.length) % findMatches.length;
  editorFindCount.textContent = `${findIndex + 1} / ${findMatches.length}`;
  scrollToFindMatch(false);
}

findCodeBtn.addEventListener('click', () => {
  closeAllMenus();
  openEditorFind();
});
editorFindClose.addEventListener('click', closeEditorFind);
editorFindPrev.addEventListener('click', () => stepFindMatch(-1));
editorFindNext.addEventListener('click', () => stepFindMatch(1));
editorFindInput.addEventListener('input', () => {
  computeFindMatches(false);
  if (findMatches.length > 0) scrollToFindMatch(false);
});
editorFindInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    stepFindMatch(e.shiftKey ? -1 : 1);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    closeEditorFind();
  }
});

document.addEventListener('keydown', (e) => {
  const key = e.key.toLowerCase();
  if ((e.ctrlKey || e.metaKey) && key === 'f') {
    e.preventDefault();
    closeAllMenus();
    openEditorFind();
  } else if ((e.ctrlKey || e.metaKey) && key === 'o') {
    e.preventDefault();
    closeAllMenus();
    openFileInput.click();
  } else if ((e.ctrlKey || e.metaKey) && key === 's') {
    e.preventDefault();
    closeAllMenus();
    saveCurrentWeftFile();
  } else if (e.key === 'F2' && !confirmDialog.open) {
    e.preventDefault();
    closeAllMenus();
    startInlineRename();
  } else if (e.key === 'Escape') {
    if (!fileMenu.classList.contains('hidden')) {
      e.preventDefault();
      closeAllMenus(fileMenuBtn);
    } else if (!examplesMenu.classList.contains('hidden')) {
      e.preventDefault();
      closeAllMenus(examplesMenuBtn);
    } else if (!editorFindBar.classList.contains('hidden')) {
      e.preventDefault();
      closeEditorFind();
    }
  }
});

formatCodeBtn.addEventListener('click', () => {
  closeAllMenus();
  applyCodeFormat();
});

// ============================================================================
// Tabs
// ============================================================================
function switchTab(tabName) {
  document.querySelectorAll('.tab').forEach((t) => {
    const active = t.dataset.tab === tabName;
    t.classList.toggle('active', active);
    t.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.tab-panel').forEach((p) => {
    p.classList.toggle('active', p.id === `tab-${tabName}`);
  });
  if (tabName === 'graph' && currentGraph) {
    requestAnimationFrame(() => fitGraphToViewport());
  }
}

document.querySelectorAll('.tab').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.tab));
});

document.querySelectorAll('[data-jump-tab]').forEach((btn) => {
  btn.addEventListener('click', () => switchTab(btn.dataset.jumpTab));
});

document.querySelectorAll('[data-jump-focus="editor"]').forEach((btn) => {
  btn.addEventListener('click', () => editor.focus());
});

// ============================================================================
// Diagnostics Rendering
// ============================================================================
function renderDiagnostics(list) {
  currentDiagnostics = list;
  renderGutter();
  diagnosticsPanel.innerHTML = '';

  const errors = list.filter((d) => d.severity === 'error').length;
  const warnings = list.filter((d) => d.severity === 'warning').length;
  const total = list.length;

  diagnosticsDrawer.classList.toggle('is-empty', total === 0);
  if (total === 0) {
    diagnosticsDrawer.classList.remove('is-collapsed');
    diagToggleBtn.setAttribute('aria-expanded', 'false');
  } else {
    diagToggleBtn.setAttribute('aria-expanded', String(!diagnosticsDrawer.classList.contains('is-collapsed')));
  }

  if (mobileDiagBadge) {
    if (total > 0) {
      mobileDiagBadge.textContent = String(total);
      mobileDiagBadge.classList.remove('hidden');
      mobileDiagBadge.classList.toggle('is-warn', errors === 0 && warnings > 0);
    } else {
      mobileDiagBadge.classList.add('hidden');
    }
  }

  diagSummary.className = 'diag-summary';
  if (errors > 0) {
    diagSummary.classList.add('has-err');
    diagSummary.textContent = t('diagProblemsCount', total);
  } else if (warnings > 0) {
    diagSummary.classList.add('has-warn');
    diagSummary.textContent = t('diagProblemsCount', total);
  } else {
    diagSummary.textContent = t('diagSummaryPassed');
  }

  for (const d of list) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `diag-item diag-${d.severity}`;
    const code = d.code ? `[${d.code}]` : d.severity.toUpperCase();
    btn.innerHTML = `
      <span class="diag-item-main">
        <span class="diag-code">${escapeHtml(code)}</span>
        <span class="diag-msg">${escapeHtml(d.message)}</span>
      </span>
      <span class="diag-loc">${escapeHtml(t('locShort', d.line, d.column))}</span>
    `;
    btn.addEventListener('click', () => jumpToLocation(d.line, d.column + 1));
    diagnosticsPanel.appendChild(btn);
  }
}

diagToggleBtn.addEventListener('click', () => {
  if (currentDiagnostics.length === 0) return;
  const collapsed = diagnosticsDrawer.classList.toggle('is-collapsed');
  diagToggleBtn.setAttribute('aria-expanded', String(!collapsed));
});

statusBadge.addEventListener('click', () => {
  if (currentDiagnostics.length > 0) {
    diagnosticsDrawer.classList.remove('is-collapsed');
    diagToggleBtn.setAttribute('aria-expanded', 'true');
    const first = currentDiagnostics[0];
    jumpToLocation(first.line, first.column + 1);
  } else {
    showToast(t('toastAllPassed'));
  }
});

// ============================================================================
// Filterable Token Inspector
// ============================================================================
function classifyToken(type) {
  if (!type) return 'op';
  const upper = type.toUpperCase();
  if (
    KEYWORDS.has(type.toLowerCase()) ||
    ['STORY', 'SCENE', 'SET', 'SHOW', 'ASK', 'CHOICE', 'IF', 'ELSE', 'GOTO', 'END', 'ADD', 'REMOVE', 'TO', 'FROM', 'HAS', 'AND', 'OR', 'NOT'].includes(upper)
  ) {
    return 'keyword';
  }
  if (upper === 'IDENT' || upper === 'ID') return 'ident';
  if (['STRING', 'NUMBER', 'BOOL', 'TRUE', 'FALSE'].includes(upper)) return 'literal';
  return 'op';
}

function renderTokensTable() {
  const query = tokenSearch.value.trim().toLowerCase();
  const filtered = currentTokens.filter((t) => {
    const cat = classifyToken(t.type);
    if (activeTokenCategory !== 'all' && cat !== activeTokenCategory) return false;
    if (!query) return true;
    return (
      String(t.type).toLowerCase().includes(query) ||
      String(t.text).toLowerCase().includes(query)
    );
  });

  if (filtered.length === 0) {
    tokensBody.innerHTML = `<tr><td colspan="3" class="muted">${escapeHtml(t('noMatchingTokens'))}</td></tr>`;
    return;
  }

  tokensBody.innerHTML = filtered
    .map((t) => {
      const cat = classifyToken(t.type);
      const badgeCls =
        cat === 'keyword'
          ? 'tok-badge-keyword'
          : cat === 'literal'
            ? 'tok-badge-literal'
            : cat === 'op'
              ? 'tok-badge-op'
              : '';
      return `<tr data-line="${t.line}" data-col="${t.column}" tabindex="0">
        <td>${t.line}:${t.column}</td>
        <td><span class="tok-badge ${badgeCls}">${escapeHtml(t.type)}</span></td>
        <td>${escapeHtml(t.text)}</td>
      </tr>`;
    })
    .join('');
}

tokensBody.addEventListener('click', (e) => {
  const row = e.target.closest('tr[data-line]');
  if (!row) return;
  jumpToLocation(Number(row.dataset.line), Number(row.dataset.col) + 1);
});

tokensBody.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const row = e.target.closest('tr[data-line]');
  if (!row) return;
  e.preventDefault();
  jumpToLocation(Number(row.dataset.line), Number(row.dataset.col) + 1);
});

tokenSearch.addEventListener('input', renderTokensTable);

tokenFilters.addEventListener('click', (e) => {
  const pill = e.target.closest('.filter-pill');
  if (!pill) return;
  activeTokenCategory = pill.dataset.filter;
  tokenFilters.querySelectorAll('.filter-pill').forEach((p) => {
    p.classList.toggle('active', p === pill);
  });
  renderTokensTable();
});

// ============================================================================
// Collapsible, Searchable AST Explorer
// ============================================================================
function nodeMatchesQuery(val, query) {
  if (!query) return false;
  if (val === null || val === undefined) return false;
  if (typeof val !== 'object') {
    return String(val).toLowerCase().includes(query);
  }
  if (Array.isArray(val)) {
    return val.some((item) => nodeMatchesQuery(item, query));
  }
  return Object.entries(val).some(
    ([k, v]) => k !== 'loc' && (k.toLowerCase().includes(query) || nodeMatchesQuery(v, query))
  );
}

function buildAstDom(value, key, depth, query) {
  const isObj = value !== null && typeof value === 'object';

  if (!isObj) {
    const row = document.createElement('div');
    row.className = 'ast-leaf';
    const valStr = typeof value === 'string' ? `"${value}"` : String(value);
    const valCls =
      typeof value === 'string'
        ? 'ast-val-str'
        : typeof value === 'number'
          ? 'ast-val-num'
          : typeof value === 'boolean'
            ? 'ast-val-bool'
            : 'ast-val-null';
    const hit = query && (`${key ?? ''} ${valStr}`).toLowerCase().includes(query);
    row.innerHTML = `${key !== null ? `<span class="ast-key">${escapeHtml(key)}:</span>` : ''}<span class="${valCls}${hit ? ' ast-match' : ''}">${escapeHtml(valStr)}</span>`;
    return row;
  }

  const isArray = Array.isArray(value);
  const details = document.createElement('details');
  details.className = 'ast-node';
  const hasQueryMatch = query ? nodeMatchesQuery(value, query) : false;
  details.open = query ? hasQueryMatch : depth < 2;

  const summary = document.createElement('summary');
  summary.className = 'ast-summary';

  const caret = document.createElement('span');
  caret.className = 'ast-caret';
  caret.setAttribute('aria-hidden', 'true');
  caret.innerHTML =
    '<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6" /></svg>';
  summary.appendChild(caret);

  if (key !== null) {
    const keySpan = document.createElement('span');
    keySpan.className = 'ast-key';
    keySpan.textContent = `${key}:`;
    summary.appendChild(keySpan);
  }

  let locBtn = null;
  if (isArray) {
    const preview = document.createElement('span');
    preview.className = 'ast-preview';
    preview.textContent = t('astItemsCount', value.length);
    summary.appendChild(preview);
  } else {
    if (value.type) {
      const typeSpan = document.createElement('span');
      typeSpan.className = 'ast-type';
      if (query && String(value.type).toLowerCase().includes(query)) {
        typeSpan.classList.add('ast-match');
      }
      typeSpan.textContent = value.type;
      summary.appendChild(typeSpan);
    }
    const labelHint = value.name || value.target || value.variable || value.op;
    if (labelHint) {
      const preview = document.createElement('span');
      preview.className = 'ast-preview';
      if (query && String(labelHint).toLowerCase().includes(query)) {
        preview.classList.add('ast-match');
      }
      preview.textContent = String(labelHint);
      summary.appendChild(preview);
    }
    if (value.loc && typeof value.loc.line === 'number') {
      summary.classList.add('has-loc');
      locBtn = document.createElement('button');
      locBtn.type = 'button';
      locBtn.className = 'ast-loc-btn';
      locBtn.textContent = t('locShort', value.loc.line, value.loc.column);
      locBtn.title = t('astJumpLineTitle');
      locBtn.setAttribute('aria-label', `${t('astJumpLineTitle')} (${t('locShort', value.loc.line, value.loc.column)})`);
      locBtn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        jumpToLocation(value.loc.line, (value.loc.column || 0) + 1);
      });
    }
  }

  details.appendChild(summary);

  if (isArray) {
    value.forEach((item, idx) => {
      details.appendChild(buildAstDom(item, String(idx), depth + 1, query));
    });
  } else {
    for (const [k, v] of Object.entries(value)) {
      if (k === 'loc' || k === 'type') continue;
      details.appendChild(buildAstDom(v, k, depth + 1, query));
    }
  }

  if (locBtn) {
    const wrap = document.createElement('div');
    wrap.className = 'ast-node-wrap';
    wrap.appendChild(details);
    wrap.appendChild(locBtn);
    return wrap;
  }
  return details;
}

function renderAstTree() {
  astTreeContainer.innerHTML = '';
  if (!currentAst) {
    astTreeContainer.innerHTML = `<p class="muted">${escapeHtml(t('astFixErrors'))}</p>`;
    return;
  }
  const query = astSearch.value.trim().toLowerCase();
  const root = document.createElement('div');
  root.className = 'ast-root';
  root.appendChild(buildAstDom(currentAst, null, 0, query));
  astTreeContainer.appendChild(root);
}

astSearch.addEventListener('input', renderAstTree);

astExpandBtn.addEventListener('click', () => {
  astTreeContainer.querySelectorAll('details').forEach((d) => (d.open = true));
});

astCollapseBtn.addEventListener('click', () => {
  astTreeContainer.querySelectorAll('details').forEach((d, i) => (d.open = i === 0));
});

copyAstBtn.addEventListener('click', async () => {
  if (!currentAst) return;
  await navigator.clipboard.writeText(JSON.stringify(currentAst, null, 2));
  showToast(t('toastAstCopied'));
});

// ============================================================================
// Custom Interactive Story Graph (Enamel Ledger SVG Canvas + Pan/Zoom/Hover)
// ============================================================================
const SVG_NS = 'http://www.w3.org/2000/svg';

function svgEl(tag, attrs = {}) {
  const el = document.createElementNS(SVG_NS, tag);
  for (const [k, v] of Object.entries(attrs)) {
    el.setAttribute(k, String(v));
  }
  return el;
}

function layoutStoryGraph(graph, dir = 'TD') {
  const validEdges = graph.edges.filter((e) => e.valid);
  const hasEnd = validEdges.some((e) => e.to === '__END__');
  const allNodes = graph.nodes.map((n) => ({ ...n, isEndNode: false }));
  if (hasEnd) {
    allNodes.push({ id: '__END__', isEntry: false, isTerminal: true, isEndNode: true });
  }

  const adj = new Map();
  const outCount = new Map();
  for (const n of allNodes) {
    adj.set(n.id, []);
    outCount.set(n.id, 0);
  }
  for (const e of validEdges) {
    if (adj.has(e.from) && adj.has(e.to)) {
      adj.get(e.from).push(e.to);
      outCount.set(e.from, (outCount.get(e.from) || 0) + 1);
    }
  }

  // BFS depth assignment from entry node
  const depth = new Map();
  const entry = allNodes.find((n) => n.isEntry) || allNodes[0];
  if (entry) {
    const queue = [entry.id];
    depth.set(entry.id, 0);
    while (queue.length > 0) {
      const cur = queue.shift();
      const d = depth.get(cur);
      for (const next of adj.get(cur) || []) {
        if (!depth.has(next)) {
          depth.set(next, d + 1);
          queue.push(next);
        }
      }
    }
  }

  let maxDepth = 0;
  for (const d of depth.values()) maxDepth = Math.max(maxDepth, d);

  // Place unreachable scenes cleanly at the bottom
  for (const n of allNodes) {
    if (!depth.has(n.id)) {
      depth.set(n.id, maxDepth + 1);
    }
  }
  // Keep __END__ on the final layer
  if (hasEnd) {
    let highestNonEnd = 0;
    for (const n of allNodes) {
      if (!n.isEndNode) highestNonEnd = Math.max(highestNonEnd, depth.get(n.id) || 0);
    }
    depth.set('__END__', highestNonEnd + 1);
  }

  // Group nodes by layer
  const layers = new Map();
  for (const n of allNodes) {
    const d = depth.get(n.id);
    if (!layers.has(d)) layers.set(d, []);
    layers.get(d).push(n);
  }
  const sortedLayerKeys = Array.from(layers.keys()).sort((a, b) => a - b);

  const nodeW = 158;
  const nodeH = 58;
  const pad = 48;
  const isTD = dir === 'TD';
  const gapCross = isTD ? 36 : 34;
  const gapMain = isTD ? 74 : 96;

  const positions = new Map();
  let maxCrossSpan = 0;

  for (const key of sortedLayerKeys) {
    const row = layers.get(key);
    const span = row.length * (isTD ? nodeW : nodeH) + (row.length - 1) * gapCross;
    maxCrossSpan = Math.max(maxCrossSpan, span);
  }

  sortedLayerKeys.forEach((key, layerIdx) => {
    const row = layers.get(key);
    const itemSize = isTD ? nodeW : nodeH;
    const span = row.length * itemSize + (row.length - 1) * gapCross;
    const startCross = pad + (maxCrossSpan - span) / 2;
    const mainCoord = pad + layerIdx * ((isTD ? nodeH : nodeW) + gapMain);

    row.forEach((n, idx) => {
      const crossCoord = startCross + idx * (itemSize + gapCross);
      const x = isTD ? crossCoord : mainCoord;
      const y = isTD ? mainCoord : crossCoord;
      positions.set(n.id, {
        ...n,
        x,
        y,
        w: n.isEndNode ? 112 : nodeW,
        h: n.isEndNode ? 40 : nodeH,
        cx: x + (n.isEndNode ? 56 : nodeW / 2),
        cy: y + (n.isEndNode ? 20 : nodeH / 2),
        layer: layerIdx,
        outCount: outCount.get(n.id) || 0,
      });
    });
  });

  // Center narrower __END__ node nicely
  if (hasEnd && positions.has('__END__')) {
    const endPos = positions.get('__END__');
    const offset = (nodeW - endPos.w) / 2;
    if (isTD) {
      endPos.x += offset;
      endPos.cx = endPos.x + endPos.w / 2;
    } else {
      endPos.y += (nodeH - endPos.h) / 2;
      endPos.cy = endPos.y + endPos.h / 2;
    }
  }

  // Bundle parallel edges sharing the same (from, to) pair into one clean route
  const bundledMap = new Map();
  for (const e of validEdges) {
    const pairKey = `${e.from}-->${e.to}`;
    if (!bundledMap.has(pairKey)) {
      bundledMap.set(pairKey, {
        from: e.from,
        to: e.to,
        kind: e.kind,
        labels: e.label ? [e.label] : [],
        count: 1,
      });
    } else {
      const existing = bundledMap.get(pairKey);
      existing.count += 1;
      if (e.label && !existing.labels.includes(e.label)) {
        existing.labels.push(e.label);
      }
      if (e.kind === 'choice') existing.kind = 'choice';
    }
  }
  const bundledEdges = Array.from(bundledMap.values());

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;
  for (const p of positions.values()) {
    minX = Math.min(minX, p.x);
    minY = Math.min(minY, p.y);
    maxX = Math.max(maxX, p.x + p.w);
    maxY = Math.max(maxY, p.y + p.h);
  }

  return {
    positions,
    edges: bundledEdges,
    width: Math.max(300, maxX + pad),
    height: Math.max(240, maxY + pad),
  };
}

function applyGraphTransform() {
  const stage = document.getElementById('graphStage');
  if (stage) {
    stage.setAttribute('transform', `translate(${graphPanX.toFixed(1)}, ${graphPanY.toFixed(1)}) scale(${graphZoom.toFixed(3)})`);
  }
  zoomLabel.textContent = `${Math.round(graphZoom * 100)}%`;
}

function fitGraphToViewport() {
  const rect = graphViewport.getBoundingClientRect();
  if (rect.width < 20 || rect.height < 20) return;
  const scaleX = (rect.width - 36) / Math.max(graphBounds.width, 1);
  const scaleY = (rect.height - 44) / Math.max(graphBounds.height, 1);
  const fitScale = Math.min(scaleX, scaleY);
  graphZoom = Math.max(0.72, Math.min(1.15, fitScale));
  const scaledW = graphBounds.width * graphZoom;
  const scaledH = graphBounds.height * graphZoom;
  graphPanX = (rect.width - scaledW) / 2;
  graphPanY = scaledH > rect.height - 32 ? 16 : (rect.height - scaledH) / 2;
  applyGraphTransform();
}

function zoomGraphBy(factor, pivotX = null, pivotY = null) {
  const rect = graphViewport.getBoundingClientRect();
  const px = pivotX ?? rect.width / 2;
  const py = pivotY ?? rect.height / 2;
  const nextZoom = Math.max(0.3, Math.min(2.2, graphZoom * factor));
  const ratio = nextZoom / graphZoom;
  graphPanX = px - (px - graphPanX) * ratio;
  graphPanY = py - (py - graphPanY) * ratio;
  graphZoom = nextZoom;
  applyGraphTransform();
}

function syncActiveNodeInGraph() {
  const svg = graphContainer.querySelector('.graph-svg');
  if (!svg) return;
  svg.querySelectorAll('.g-node').forEach((nodeEl) => {
    const isNowActive = Boolean(currentActiveScene && nodeEl.dataset.scene === currentActiveScene);
    nodeEl.classList.toggle('is-active', isNowActive);
    const badgeText = nodeEl.querySelector('.g-node-badge-text');
    if (badgeText) {
      if (isNowActive) {
        badgeText.textContent = t('graphBadgeActive');
      } else if (nodeEl.classList.contains('is-entry')) {
        badgeText.textContent = t('graphBadgeEntry');
      } else if (nodeEl.dataset.terminal === 'true') {
        badgeText.textContent = t('graphBadgeEnd');
      } else {
        badgeText.textContent = t('graphBadgeScene');
      }
    }
  });
}

function applyGraphSpotlight(svg, sceneId, modeClass) {
  svg.classList.remove('has-hover', 'has-pin');
  svg.querySelectorAll('.is-highlighted, .is-pinned').forEach((el) => {
    el.classList.remove('is-highlighted', 'is-pinned');
  });
  if (!sceneId) return;

  svg.classList.add(modeClass);
  const connected = new Set([sceneId]);
  svg.querySelectorAll('.g-edge-group').forEach((edgeEl) => {
    const hit = edgeEl.dataset.from === sceneId || edgeEl.dataset.to === sceneId;
    edgeEl.classList.toggle('is-highlighted', hit);
    if (hit) {
      connected.add(edgeEl.dataset.from);
      connected.add(edgeEl.dataset.to);
    }
  });
  svg.querySelectorAll('.g-node').forEach((nEl) => {
    const isConnected = connected.has(nEl.dataset.scene);
    nEl.classList.toggle('is-highlighted', isConnected);
    if (modeClass === 'has-pin' && nEl.dataset.scene === sceneId) {
      nEl.classList.add('is-pinned');
    }
  });
}

function setPinnedScene(sceneId) {
  pinnedScene = sceneId && sceneId !== '__END__' ? sceneId : null;
  const svg = graphContainer.querySelector('.graph-svg');
  if (svg) {
    applyGraphSpotlight(svg, pinnedScene, 'has-pin');
  }
  if (pinnedScene) {
    const line = currentSceneLines.get(pinnedScene);
    graphPinLabel.textContent = t('graphPinned', pinnedScene, line);
    graphPinJumpBtn.classList.toggle('hidden', !line);
    graphPinBar.classList.remove('hidden');
    graphHint.classList.add('hidden');
  } else {
    graphPinBar.classList.add('hidden');
    graphHint.classList.remove('hidden');
  }
}

function positionGraphTooltip(ev) {
  const vpRect = graphViewport.getBoundingClientRect();
  const ttWidth = graphTooltip.offsetWidth || 220;
  const ttHeight = graphTooltip.offsetHeight || 36;
  const rawX = ev.clientX - vpRect.left + 14;
  const rawY = ev.clientY - vpRect.top - ttHeight - 12;
  const x = Math.max(8, Math.min(vpRect.width - ttWidth - 8, rawX));
  const y = rawY < 8 ? Math.min(vpRect.height - ttHeight - 8, ev.clientY - vpRect.top + 16) : rawY;
  graphTooltip.style.left = `${x}px`;
  graphTooltip.style.top = `${y}px`;
}

function renderStoryGraph(ast) {
  mermaidSource.textContent = currentMermaid;
  graphTooltip.classList.add('hidden');

  if (!ast) {
    currentGraph = null;
    currentSceneLines = new Map();
    setPinnedScene(null);
    graphContainer.innerHTML = `<p class="muted">${escapeHtml(t('graphFixErrors'))}</p>`;
    return;
  }

  currentGraph = buildStoryGraph(ast);
  const { positions, edges, width, height } = layoutStoryGraph(currentGraph, graphDirection);
  graphBounds = { width, height };
  const isTD = graphDirection === 'TD';

  const svg = svgEl('svg', { class: 'graph-svg', role: 'img', 'aria-label': t('graphSvgAria', ast.name) });

  // Arrowhead markers
  const defs = svgEl('defs');
  const makeMarker = (id, colorVar) => {
    const marker = svgEl('marker', {
      id,
      viewBox: '0 0 10 10',
      refX: '9',
      refY: '5',
      markerWidth: '6',
      markerHeight: '6',
      orient: 'auto-start-reverse',
    });
    const path = svgEl('path', { d: 'M 0 1.5 L 9 5 L 0 8.5 z', fill: colorVar });
    marker.appendChild(path);
    return marker;
  };
  defs.appendChild(makeMarker('arrow-default', 'var(--muted)'));
  defs.appendChild(makeMarker('arrow-accent', 'var(--accent)'));
  svg.appendChild(defs);

  const stage = svgEl('g', { id: 'graphStage' });
  const edgesLayer = svgEl('g');
  const nodesLayer = svgEl('g');
  stage.appendChild(edgesLayer);
  stage.appendChild(nodesLayer);
  svg.appendChild(stage);

  // Count outgoing index per source to fan ports cleanly
  const outIndexMap = new Map();
  const outTotalMap = new Map();
  for (const e of edges) {
    outTotalMap.set(e.from, (outTotalMap.get(e.from) || 0) + 1);
  }

  // Render bundled edges cleanly with wide invisible hit areas
  const pairSet = new Set(edges.map((e) => `${e.from}-->${e.to}`));

  edges.forEach((e) => {
    const from = positions.get(e.from);
    const to = positions.get(e.to);
    if (!from || !to) return;

    const k = outIndexMap.get(e.from) || 0;
    outIndexMap.set(e.from, k + 1);
    const total = outTotalMap.get(e.from) || 1;
    const spread = total > 1 ? ((k / (total - 1)) - 0.5) * 0.52 : 0;

    const isBackEdge = to.layer <= from.layer && e.from !== e.to;
    const isBidirectional = pairSet.has(`${e.to}-->${e.from}`);
    let d = '';
    let labelX = 0;
    let labelY = 0;

    if (e.from === e.to) {
      const sx = from.x + from.w;
      const sy = from.cy - 10;
      const ex = from.x + from.w;
      const ey = from.cy + 10;
      d = `M ${sx} ${sy} C ${sx + 52} ${sy - 26}, ${ex + 52} ${ey + 26}, ${ex} ${ey}`;
      labelX = sx + 44;
      labelY = from.cy;
    } else if (isBackEdge) {
      if (isTD) {
        const offsetSign = from.cx <= to.cx ? -1 : 1;
        const sx = from.cx + offsetSign * 22;
        const sy = from.y;
        const ex = to.cx + offsetSign * (to.w * 0.36);
        const ey = to.y + to.h;
        const midX = (sx + ex) / 2 + offsetSign * 34;
        const midY = (sy + ey) / 2;
        d = `M ${sx} ${sy} Q ${midX} ${midY}, ${ex} ${ey}`;
        labelX = 0.25 * sx + 0.5 * midX + 0.25 * ex;
        labelY = 0.25 * sy + 0.5 * midY + 0.25 * ey;
      } else {
        const offsetSign = from.cy <= to.cy ? -1 : 1;
        const sx = from.x;
        const sy = from.cy + offsetSign * 14;
        const ex = to.x + to.w;
        const ey = to.cy + offsetSign * (to.h * 0.34);
        const midX = (sx + ex) / 2;
        const midY = (sy + ey) / 2 + offsetSign * 28;
        d = `M ${sx} ${sy} Q ${midX} ${midY}, ${ex} ${ey}`;
        labelX = 0.25 * sx + 0.5 * midX + 0.25 * ex;
        labelY = 0.25 * sy + 0.5 * midY + 0.25 * ey;
      }
    } else if (isTD) {
      const shift = isBidirectional ? (from.cx <= to.cx ? 14 : -14) : 0;
      const sx = from.cx + spread * from.w;
      const sy = from.y + from.h;
      const ex = to.cx + shift;
      const ey = to.y;
      const midY = sy + (ey - sy) * 0.5;
      d = `M ${sx} ${sy} C ${sx} ${midY}, ${ex} ${midY}, ${ex} ${ey}`;
      labelX = sx * 0.42 + ex * 0.58;
      labelY = sy + (ey - sy) * 0.56;
    } else {
      const shift = isBidirectional ? (from.cy <= to.cy ? 10 : -10) : 0;
      const sx = from.x + from.w;
      const sy = from.cy + spread * from.h;
      const ex = to.x;
      const ey = to.cy + shift;
      const midX = sx + (ex - sx) * 0.5;
      d = `M ${sx} ${sy} C ${midX} ${sy}, ${midX} ${ey}, ${ex} ${ey}`;
      labelX = sx + (ex - sx) * 0.56;
      labelY = sy * 0.42 + ey * 0.58;
    }

    const g = svgEl('g', {
      class: `g-edge-group${isBackEdge ? ' is-back' : ''}`,
      'data-from': e.from,
      'data-to': e.to,
    });

    const hitPath = svgEl('path', { d, class: 'g-edge-hit' });
    g.appendChild(hitPath);

    const path = svgEl('path', {
      d,
      class: `g-edge-path kind-${e.kind}`,
      'marker-end': e.kind === 'conditional' ? 'url(#arrow-accent)' : 'url(#arrow-default)',
    });
    g.appendChild(path);

    const hasReadableLabels = e.labels.length > 0 && !(e.labels.length === 1 && e.labels[0] === 'end');
    const targetName = e.to === '__END__' ? t('graphEndNode') : e.to;
    const fullTooltip = hasReadableLabels
      ? e.count > 1
        ? `${e.from} → ${targetName}:\n• ${e.labels.join('\n• ')}`
        : `${e.from} → ${targetName}: ${e.labels[0]}`
      : `${e.from} → ${targetName}`;

    if (hasReadableLabels) {
      const displayLabel =
        e.count > 1
          ? t('graphRoutes', e.count)
          : e.labels[0].length > 16
            ? `${e.labels[0].slice(0, 14)}…`
            : e.labels[0];
      const pillW = Math.max(42, displayLabel.length * 6.3 + 12);
      const pillH = 19;
      const bg = svgEl('rect', {
        x: labelX - pillW / 2,
        y: labelY - pillH / 2,
        width: pillW,
        height: pillH,
        rx: 4,
        class: 'g-edge-label-bg',
      });
      const txt = svgEl('text', {
        x: labelX,
        y: labelY + 3.5,
        'text-anchor': 'middle',
        class: 'g-edge-label-text',
      });
      txt.textContent = displayLabel;
      g.appendChild(bg);
      g.appendChild(txt);
    }

    g.addEventListener('mouseenter', (ev) => {
      if (panningGraph) return;
      graphTooltip.textContent = fullTooltip;
      graphTooltip.style.whiteSpace = 'pre-line';
      graphTooltip.classList.remove('hidden');
      positionGraphTooltip(ev);
    });
    g.addEventListener('mousemove', (ev) => {
      if (panningGraph || graphTooltip.classList.contains('hidden')) return;
      positionGraphTooltip(ev);
    });
    g.addEventListener('mouseleave', () => {
      graphTooltip.classList.add('hidden');
    });

    edgesLayer.appendChild(g);
  });

  // Render scene nodes
  const sceneLineMap = new Map();
  for (const s of ast.scenes) {
    if (s.loc && !sceneLineMap.has(s.name)) sceneLineMap.set(s.name, s.loc.line);
  }
  currentSceneLines = sceneLineMap;

  for (const pos of positions.values()) {
    const isNowActive = Boolean(currentActiveScene && pos.id === currentActiveScene);
    const cls = [
      'g-node',
      pos.isEntry ? 'is-entry' : '',
      pos.isEndNode ? 'is-end' : '',
      isNowActive ? 'is-active' : '',
    ]
      .filter(Boolean)
      .join(' ');

    const g = svgEl('g', {
      class: cls,
      'data-scene': pos.id,
      'data-terminal': String(Boolean(pos.isTerminal)),
    });

    const box = svgEl('rect', {
      x: pos.x,
      y: pos.y,
      width: pos.w,
      height: pos.h,
      rx: pos.isEndNode ? 22 : 8,
      class: 'g-node-box',
    });
    g.appendChild(box);

    if (pos.isEndNode) {
      const title = svgEl('text', {
        x: pos.cx,
        y: pos.cy + 4.5,
        'text-anchor': 'middle',
        class: 'g-node-title',
      });
      title.textContent = t('graphEndNode');
      g.appendChild(title);
    } else {
      const badgeLabel = isNowActive
        ? t('graphBadgeActive')
        : pos.isEntry
          ? t('graphBadgeEntry')
          : pos.isTerminal
            ? t('graphBadgeEnd')
            : t('graphBadgeScene');
      const badgeW = badgeLabel.length * 6.4 + 12;
      const badgeBg = svgEl('rect', {
        x: pos.x + 12,
        y: pos.y + 10,
        width: badgeW,
        height: 17,
        rx: 4,
        class: 'g-node-badge-bg',
      });
      const badgeTxt = svgEl('text', {
        x: pos.x + 12 + badgeW / 2,
        y: pos.y + 22,
        'text-anchor': 'middle',
        class: 'g-node-badge-text',
      });
      badgeTxt.textContent = badgeLabel;

      const routeCount = svgEl('text', {
        x: pos.x + pos.w - 12,
        y: pos.y + 22,
        'text-anchor': 'end',
        class: 'g-node-sub',
      });
      routeCount.textContent = t('graphRoutes', pos.outCount);

      const title = svgEl('text', {
        x: pos.x + 12,
        y: pos.y + 46,
        class: 'g-node-title',
      });
      title.textContent = pos.id.length > 20 ? `${pos.id.slice(0, 18)}…` : pos.id;

      g.appendChild(badgeBg);
      g.appendChild(badgeTxt);
      g.appendChild(routeCount);
      g.appendChild(title);

      g.setAttribute('tabindex', '0');
      g.setAttribute('role', 'button');
      g.setAttribute('aria-label', t('graphNodeAria', pos.id, badgeLabel, pos.outCount));

      // Single-click pins spotlight; double-click jumps straight to scene in editor
      g.addEventListener('click', (ev) => {
        if (didDragGraph) return;
        ev.stopPropagation();
        setPinnedScene(pinnedScene === pos.id ? null : pos.id);
      });

      g.addEventListener('dblclick', (ev) => {
        ev.stopPropagation();
        const line = sceneLineMap.get(pos.id);
        if (line) {
          jumpToLocation(line, 1);
          showToast(t('toastJumpedScene', pos.id, line));
        }
      });

      g.addEventListener('keydown', (ev) => {
        if (ev.key === 'Enter' && ev.shiftKey) {
          ev.preventDefault();
          ev.stopPropagation();
          const line = sceneLineMap.get(pos.id);
          if (line) {
            jumpToLocation(line, 1);
            showToast(t('toastJumpedScene', pos.id, line));
          }
        } else if (ev.key === 'Enter' || ev.key === ' ') {
          ev.preventDefault();
          ev.stopPropagation();
          setPinnedScene(pinnedScene === pos.id ? null : pos.id);
        } else if (ev.key === 'Escape' && pinnedScene) {
          ev.preventDefault();
          ev.stopPropagation();
          setPinnedScene(null);
        }
      });
    }

    // Hover spotlighting (paused while a scene is pinned so you can freely inspect edges)
    g.addEventListener('mouseenter', () => {
      if (pinnedScene || panningGraph) return;
      applyGraphSpotlight(svg, pos.id, 'has-hover');
    });

    g.addEventListener('mouseleave', () => {
      if (pinnedScene) return;
      applyGraphSpotlight(svg, null, 'has-hover');
    });

    nodesLayer.appendChild(g);
  }

  graphContainer.innerHTML = '';
  graphContainer.appendChild(svg);
  if (pinnedScene && positions.has(pinnedScene)) {
    setPinnedScene(pinnedScene);
  } else {
    setPinnedScene(null);
  }
  requestAnimationFrame(() => fitGraphToViewport());
}

// Pan-from-anywhere & wheel zoom on graph viewport
let panningGraph = false;
let didDragGraph = false;
let panStartX = 0;
let panStartY = 0;
let panOriginX = 0;
let panOriginY = 0;

function endGraphPan(e) {
  if (!panningGraph) return;
  panningGraph = false;
  graphViewport.classList.remove('is-panning');
  try {
    graphViewport.releasePointerCapture(e.pointerId);
  } catch {
    // Ignore if already released
  }
  setTimeout(() => {
    didDragGraph = false;
  }, 0);
}

graphViewport.addEventListener('pointerdown', (e) => {
  if (e.button !== 0) return;
  panningGraph = true;
  didDragGraph = false;
  panStartX = e.clientX;
  panStartY = e.clientY;
  panOriginX = graphPanX;
  panOriginY = graphPanY;
});

graphViewport.addEventListener('pointermove', (e) => {
  if (!panningGraph) return;
  const dx = e.clientX - panStartX;
  const dy = e.clientY - panStartY;
  if (!didDragGraph && Math.hypot(dx, dy) > 4) {
    didDragGraph = true;
    graphViewport.classList.add('is-panning');
    graphTooltip.classList.add('hidden');
    try {
      graphViewport.setPointerCapture(e.pointerId);
    } catch {
      // Ignore capture errors
    }
  }
  if (!didDragGraph) return;
  graphPanX = panOriginX + dx;
  graphPanY = panOriginY + dy;
  applyGraphTransform();
});

graphViewport.addEventListener('pointerup', endGraphPan);
graphViewport.addEventListener('pointercancel', endGraphPan);

graphViewport.addEventListener('click', (e) => {
  if (didDragGraph) return;
  if (!e.target.closest('.g-node') && pinnedScene) {
    setPinnedScene(null);
  }
});

graphPinJumpBtn.addEventListener('click', () => {
  if (!pinnedScene) return;
  const line = currentSceneLines.get(pinnedScene);
  if (line) {
    jumpToLocation(line, 1);
    showToast(t('toastJumpedScene', pinnedScene, line));
  }
});

graphPinClearBtn.addEventListener('click', () => setPinnedScene(null));

if (typeof ResizeObserver !== 'undefined') {
  let graphResizeTimer = null;
  const graphResizeObserver = new ResizeObserver(() => {
    if (!currentGraph) return;
    clearTimeout(graphResizeTimer);
    graphResizeTimer = setTimeout(() => {
      if (document.getElementById('tab-graph')?.classList.contains('active')) {
        fitGraphToViewport();
      }
    }, 80);
  });
  graphResizeObserver.observe(graphViewport);
}

graphViewport.addEventListener(
  'wheel',
  (e) => {
    if (!currentGraph) return;
    e.preventDefault();
    const rect = graphViewport.getBoundingClientRect();
    const factor = e.deltaY < 0 ? 1.12 : 0.89;
    zoomGraphBy(factor, e.clientX - rect.left, e.clientY - rect.top);
  },
  { passive: false }
);

zoomInBtn.addEventListener('click', () => zoomGraphBy(1.18));
zoomOutBtn.addEventListener('click', () => zoomGraphBy(0.84));
zoomResetBtn.addEventListener('click', fitGraphToViewport);

graphDirBtn.addEventListener('click', () => {
  graphDirection = graphDirection === 'TD' ? 'LR' : 'TD';
  graphDirBtn.textContent =
    graphDirection === 'TD' ? t('graphDirVertical') : t('graphDirHorizontal');
  if (currentAst) renderStoryGraph(currentAst);
});

toggleMermaidBtn.addEventListener('click', () => {
  const hidden = mermaidSource.classList.toggle('hidden');
  toggleMermaidBtn.classList.toggle('active', !hidden);
});

copyMermaidBtn.addEventListener('click', async () => {
  if (!currentMermaid) return;
  await navigator.clipboard.writeText(currentMermaid);
  showToast(t('toastMermaidCopied'));
});

// ============================================================================
// Compilation Pipeline
// ============================================================================
function isBufferDirty() {
  return (
    normalizeNewlines(editor.value).trimEnd() !== normalizeNewlines(savedSourceSnapshot).trimEnd()
  );
}

function scheduleDraftSave() {
  clearTimeout(draftSaveTimer);
  draftSaveTimer = setTimeout(() => {
    try {
      const payload = {
        fileName: currentFileName,
        code: normalizeNewlines(editor.value),
        activeExampleKey,
        isCustomFile,
        savedSourceSnapshot,
      };
      localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private-mode errors
    }
  }, 300);
}

function updateResetVisibility() {
  const dirty = isBufferDirty();
  dirtyDot.classList.toggle('hidden', !dirty);
  dirtySrText.textContent = dirty ? ` (${t('unsavedChangesSr')})` : '';
  fileLabelBtn.dataset.tooltip = dirty ? t('renameTitleTipDirty') : t('renameTitleTip');

  const ex = !isCustomFile && activeExampleKey ? getExampleVariant(activeExampleKey) : null;
  const canResetToExample =
    Boolean(ex) && normalizeNewlines(editor.value).trimEnd() !== normalizeNewlines(ex.code).trimEnd();

  resetExampleBtn.classList.toggle('hidden', !canResetToExample);
  resetMenuSep.classList.toggle('hidden', !canResetToExample);
  if (editorResetBtn) {
    editorResetBtn.classList.toggle('hidden', !canResetToExample);
  }
  if (canResetToExample) {
    resetExampleLabel.textContent = t('resetMenuBtnNamed', currentFileName);
  }
  scheduleDraftSave();
}

function renderWelcomeStage() {
  if (isRunning) return;
  const storyName = currentAst ? currentAst.name : t('yourStory');
  const canRun = !runBtn.disabled;
  terminalOutput.innerHTML = `
    <div class="story-welcome">
      <h2>${canRun ? escapeHtml(t('welcomeTitleReady', storyName)) : escapeHtml(t('welcomeTitleError'))}</h2>
      <p>${canRun ? t('welcomeBodyReady', IS_MAC ? '⌘' : 'Ctrl') : t('welcomeBodyError')}</p>
    </div>
  `;
}

function compileSource() {
  const source = editor.value;
  if (!editorFindBar.classList.contains('hidden')) {
    computeFindMatches(true);
  } else {
    renderCodeHighlight();
  }
  updateResetVisibility();

  const { tokens } = tokenize(source);
  currentTokens = tokens;
  tokenCountBadge.textContent = String(tokens.length);
  renderTokensTable();

  const parsed = parse(source);
  if (parsed.errors.length > 0) {
    currentAst = null;
    currentMermaid = '';
    statusBadge.className = 'status-pill status-err';
    statusText.textContent = t('statusSyntaxErrors', parsed.errors.length);
    statsLabel.textContent = t('statsTokensOnly', tokens.length);
    statsLabel.title = statsLabel.textContent;
    graphCountBadge.textContent = '0';
    runBtn.disabled = true;
    exportHtmlBtn.disabled = true;
    renderDiagnostics(parsed.errors);
    renderAstTree();
    renderStoryGraph(null);
    if (!isRunning) renderWelcomeStage();
    return;
  }

  currentAst = parsed.ast;
  renderAstTree();

  const report = analyze(parsed.ast);
  renderDiagnostics(report.diagnostics);
  graphCountBadge.textContent = String(report.stats.scenes);
  statsLabel.textContent = t('statsFull', report.stats.scenes, report.stats.reachableScenes, tokens.length);
  statsLabel.title = statsLabel.textContent;

  currentMermaid = toMermaid(parsed.ast);
  renderStoryGraph(parsed.ast);

  if (report.errors.length > 0) {
    statusBadge.className = 'status-pill status-err';
    statusText.textContent = t('statusErrorsWarnings', report.errors.length, report.warnings.length);
    runBtn.disabled = true;
    exportHtmlBtn.disabled = true;
  } else if (report.warnings.length > 0) {
    statusBadge.className = 'status-pill status-warn';
    statusText.textContent = t('statusWarningsOnly', report.warnings.length);
    runBtn.disabled = false;
    exportHtmlBtn.disabled = false;
  } else {
    statusBadge.className = 'status-pill status-ok';
    statusText.textContent = t('statusClean');
    runBtn.disabled = false;
    exportHtmlBtn.disabled = false;
  }

  if (!isRunning && terminalOutput.querySelector('.story-welcome')) {
    renderWelcomeStage();
  }
}

let debounceTimer = null;
function scheduleCompile() {
  if (!editorFindBar.classList.contains('hidden')) {
    computeFindMatches(true);
  } else {
    renderCodeHighlight();
  }
  syncEditorScroll();
  clearTimeout(debounceTimer);
  debounceTimer = setTimeout(compileSource, 150);
}

editor.addEventListener('input', scheduleCompile);

// ============================================================================
// Interactive Runner (Play Tab — Scene-Grouped Turn Cards)
// ============================================================================
function scrollStageToBottom(smooth = false) {
  if (scrollRaf) cancelAnimationFrame(scrollRaf);
  scrollRaf = requestAnimationFrame(() => {
    scrollRaf = null;
    if (currentCliTurn && terminalOutput.children.length > 1) {
      const padTop = parseFloat(getComputedStyle(terminalOutput).paddingTop) || 0;
      const targetTop = Math.max(0, currentCliTurn.offsetTop - padTop);
      terminalOutput.scrollTo({
        top: targetTop,
        behavior: smooth ? 'smooth' : 'auto',
      });
      return;
    }
    terminalOutput.scrollTo({
      top: terminalOutput.scrollHeight,
      behavior: smooth ? 'smooth' : 'auto',
    });
  });
}

function startCliTurn() {
  terminalOutput.querySelectorAll('.cli-turn.is-latest').forEach((el) => {
    el.classList.remove('is-latest');
    el.classList.add('is-history');
  });
  const turn = document.createElement('div');
  turn.className = 'cli-turn is-latest';
  terminalOutput.appendChild(turn);
  currentCliTurn = turn;
  return turn;
}

function appendCliLine(text, kind = '') {
  const host = currentCliTurn || (kind === 'is-system' ? terminalOutput : startCliTurn());
  const div = document.createElement('div');
  if (!kind && text === '') {
    // Avoid double blank lines right after a scene tag
    const prev = host.lastElementChild;
    if (!prev || prev.classList.contains('is-scene') || prev.classList.contains('is-blank')) {
      return null;
    }
    div.className = 'cli-line is-blank';
    host.appendChild(div);
    scrollStageToBottom();
    return div;
  }

  let cls = 'cli-line';
  if (kind) {
    cls += ` ${kind}`;
  } else if (/^(?:={2,}|-{2,})\s*.+?\s*(?:={2,}|-{2,})$/.test(text.trim())) {
    cls += ' is-heading';
  }
  div.className = cls;
  div.textContent = text;
  host.appendChild(div);
  scrollStageToBottom();
  return div;
}

function renderVars(env, updatedKeys = null) {
  if (!env || env.size === 0) {
    varsBar.innerHTML = `<span class="muted">${escapeHtml(t('noVars'))}</span>`;
    prevVarSnapshot = new Map();
    return;
  }
  const nextSnapshot = new Map();
  const chips = [];
  for (const [k, v] of env.entries()) {
    const serialized = JSON.stringify(v);
    nextSnapshot.set(k, serialized);
    const prev = prevVarSnapshot.get(k);
    const changed = updatedKeys
      ? updatedKeys.has(k)
      : prev !== undefined && prev !== serialized;
    chips.push(
      `<span class="var-chip${changed ? ' is-updated' : ''}">${escapeHtml(k)} = ${escapeHtml(serialized)}</span>`
    );
  }
  prevVarSnapshot = nextSnapshot;
  varsBar.innerHTML = chips.join('');
}

function updateActiveScene(sceneName) {
  currentActiveScene = sceneName;
  activeSceneEl.textContent = sceneName || '—';
  if (sceneName) {
    graphLiveBadge.classList.remove('hidden');
    graphLiveScene.textContent = t('graphActiveScene', sceneName);
  } else {
    graphLiveBadge.classList.add('hidden');
  }
  syncActiveNodeInGraph();
}

function setRunningUI(running) {
  isRunning = running;
  runBtnLabel.textContent = running ? t('restartStory') : t('runStory');
  runBtn.classList.toggle('btn-primary', !running);
  runBtn.classList.toggle('btn-secondary', running);
  stopBtn.classList.toggle('hidden', !running);
}

function stopCurrentRun(showStoppedMsg = false) {
  if (activeController) {
    activeController.abort();
    activeController = null;
  }
  if (pendingInputHandler) {
    pendingInputHandler = null;
  }
  terminalOutput.querySelectorAll('.cli-choice-btn').forEach((btn) => {
    btn.disabled = true;
  });
  userInput.value = '';
  userInput.disabled = true;
  sendBtn.disabled = true;
  userInput.placeholder = t('inputPlaceholderIdle');
  setRunningUI(false);
  updateActiveScene(null);
  currentCliTurn = null;
  recentUpdatedVars = new Set();
  if (showStoppedMsg) {
    appendCliLine(t('cliStoryStopped'), 'is-system');
  }
}

async function startStory() {
  compileSource();
  if (!currentAst || runBtn.disabled) return;

  stopCurrentRun(false);
  activeController = new AbortController();
  const { signal } = activeController;
  setRunningUI(true);
  switchTab('play');
  if (window.matchMedia('(max-width: 960px)').matches) {
    setMobilePane('output');
  }

  terminalOutput.innerHTML = '';
  currentCliTurn = null;
  prevVarSnapshot = new Map();
  recentUpdatedVars = new Set();
  renderVars(new Map());
  startCliTurn();

  try {
    const result = await runStory(
      currentAst,
      {
        show: (text) => appendCliLine(text),

        ask: (prompt) =>
          new Promise((resolve) => {
            if (signal.aborted) {
              resolve('');
              return;
            }
            appendCliLine(prompt, 'is-prompt');

            userInput.placeholder = t('inputPlaceholderAsk');
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.value = '';
            userInput.focus();

            const onAbort = () => resolve('');
            signal.addEventListener('abort', onAbort, { once: true });

            pendingInputHandler = (val) => {
              signal.removeEventListener('abort', onAbort);
              pendingInputHandler = null;
              recentUpdatedVars.clear();
              varsBar.querySelectorAll('.var-chip.is-updated').forEach((el) => el.classList.remove('is-updated'));
              appendCliLine(val || t('cliEmptyInput'), 'is-input');
              startCliTurn();
              resolve(val);
            };
          }),

        choose: (prompt, options) =>
          new Promise((resolve) => {
            if (signal.aborted) {
              resolve(0);
              return;
            }
            appendCliLine(prompt, 'is-prompt');

            const list = document.createElement('div');
            list.className = 'cli-choices';

            let settled = false;

            const onAbort = () => {
              if (settled) return;
              settled = true;
              resolve(0);
            };
            signal.addEventListener('abort', onAbort, { once: true });

            const selectIndex = (idx) => {
              if (settled || signal.aborted) return;
              settled = true;
              signal.removeEventListener('abort', onAbort);
              pendingInputHandler = null;
              recentUpdatedVars.clear();
              varsBar.querySelectorAll('.var-chip.is-updated').forEach((el) => el.classList.remove('is-updated'));
              userInput.disabled = true;
              sendBtn.disabled = true;
              userInput.value = '';

              const echo = document.createElement('div');
              echo.className = 'cli-line is-input';
              echo.textContent = options[idx];
              list.replaceWith(echo);
              startCliTurn();
              scrollStageToBottom();
              resolve(idx);
            };

            options.forEach((optText, i) => {
              const btn = document.createElement('button');
              btn.type = 'button';
              btn.className = 'cli-choice-btn';
              btn.innerHTML = `<span class="cli-choice-num">[${i + 1}]</span><span>${escapeHtml(optText)}</span>`;
              btn.addEventListener('click', () => selectIndex(i));
              list.appendChild(btn);
            });

            (currentCliTurn || startCliTurn()).appendChild(list);
            scrollStageToBottom();

            userInput.placeholder = t('inputPlaceholderChoice', options.length);
            userInput.disabled = false;
            sendBtn.disabled = false;
            userInput.value = '';

            pendingInputHandler = (raw) => {
              const trimmed = raw.trim();
              const num = Number(trimmed);
              if (Number.isInteger(num) && num >= 1 && num <= options.length) {
                selectIndex(num - 1);
                return;
              }
              const byLabel = options.findIndex((o) => o.toLowerCase() === trimmed.toLowerCase());
              if (byLabel !== -1) {
                selectIndex(byLabel);
                return;
              }
              appendCliLine(t('cliChooseNumber', options.length), 'is-error');
              userInput.disabled = false;
              sendBtn.disabled = false;
              userInput.focus();
            };
          }),

        onScene: (name) => {
          updateActiveScene(name);
          appendCliLine(`[${name}]`, 'is-scene');
        },

        onVarChange: (name, value, env) => {
          const prevSerialized = prevVarSnapshot.get(name);
          const nextSerialized = JSON.stringify(value);
          if (prevSerialized !== undefined && prevSerialized !== nextSerialized) {
            recentUpdatedVars.add(name);
          }
          renderVars(env, recentUpdatedVars);
        },
      },
      { signal }
    );

    if (!signal.aborted) {
      renderVars(new Map(Object.entries(result.variables)), recentUpdatedVars);
      appendCliLine(t('cliStoryEnded', result.steps), 'is-system');
    }
  } catch (err) {
    if (!signal.aborted) {
      appendCliLine(t('cliRuntimeError', err.message), 'is-error');
    }
  } finally {
    if (activeController?.signal === signal) {
      userInput.disabled = true;
      sendBtn.disabled = true;
      userInput.placeholder = t('inputPlaceholderDone');
      setRunningUI(false);
    }
  }
}

inputForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!pendingInputHandler) return;
  const val = userInput.value;
  const handler = pendingInputHandler;
  userInput.value = '';
  userInput.disabled = true;
  sendBtn.disabled = true;
  handler(val);
});

runBtn.addEventListener('click', startStory);
stopBtn.addEventListener('click', () => stopCurrentRun(true));

// ============================================================================
// Export Playable HTML (Browser-side matching CLI `weft build`)
// ============================================================================
exportHtmlBtn.addEventListener('click', () => {
  if (!currentAst) return;
  try {
    const activeTheme = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const html = exportToHtml(currentAst, { theme: activeTheme, lang: getLang() });
    const fileName = `${getFileBaseName()}.html`;
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = fileName;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
    showToast(t('toastExported', fileName));
  } catch (err) {
    showToast(t('toastExportFailed', err.message));
  }
});

// ============================================================================
// Topbar File & Examples Menus, Inline Rename, Draft Safety & Local .weft I/O
// ============================================================================
const NEW_STORY_TEMPLATES = {
  en: {
    file: 'untitled.weft',
    code: `story Untitled {\n    scene Start {\n        show "Your story begins here.";\n        choice "What do you do?" {\n            "Explore further" -> Explore;\n            "Call it a day" -> End;\n        }\n    }\n\n    scene Explore {\n        show "You step into the unknown.";\n        end;\n    }\n\n    scene End {\n        show "Some adventures can wait for tomorrow.";\n        end;\n    }\n}\n`,
  },
  es: {
    file: 'sin_titulo.weft',
    code: `story SinTitulo {\n    scene Inicio {\n        show "Tu historia comienza aquí.";\n        choice "¿Qué haces?" {\n            "Explorar más allá" -> Explorar;\n            "Dejarlo por hoy" -> Fin;\n        }\n    }\n\n    scene Explorar {\n        show "Das un paso hacia lo desconocido.";\n        end;\n    }\n\n    scene Fin {\n        show "Algunas aventuras pueden esperar hasta mañana.";\n        end;\n    }\n}\n`,
  },
};

function getVisibleMenuItems(menuEl) {
  return Array.from(menuEl.querySelectorAll('.popover-menu-item:not(.hidden)'));
}

function closeAllMenus(returnFocusTo = null) {
  [
    [fileMenuBtn, fileMenu],
    [examplesMenuBtn, examplesMenu],
  ].forEach(([btn, menu]) => {
    if (!menu.classList.contains('hidden')) {
      menu.classList.add('hidden');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
  if (returnFocusTo) returnFocusTo.focus();
}

function togglePopoverMenu(btn, menu, focusFirst = false) {
  const willOpen = menu.classList.contains('hidden');
  closeAllMenus();
  if (!willOpen) return;
  menu.classList.remove('hidden');
  btn.setAttribute('aria-expanded', 'true');
  if (focusFirst) {
    const items = getVisibleMenuItems(menu);
    if (items.length > 0) items[0].focus();
  }
}

function wirePopoverMenu(btn, menu) {
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    togglePopoverMenu(btn, menu, false);
  });

  btn.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown' || e.key === 'Enter' || e.key === ' ') {
      if (menu.classList.contains('hidden')) {
        e.preventDefault();
        togglePopoverMenu(btn, menu, true);
      }
    }
  });

  menu.addEventListener('keydown', (e) => {
    const items = getVisibleMenuItems(menu);
    if (items.length === 0) return;
    const idx = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(idx + 1) % items.length].focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(idx - 1 + items.length) % items.length].focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      items[0].focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      items[items.length - 1].focus();
    } else if (e.key === 'Tab') {
      closeAllMenus();
    }
  });
}

wirePopoverMenu(fileMenuBtn, fileMenu);
wirePopoverMenu(examplesMenuBtn, examplesMenu);

document.addEventListener('pointerdown', (e) => {
  if (
    !fileMenu.classList.contains('hidden') &&
    !fileMenuWrap.contains(e.target)
  ) {
    closeAllMenus();
  } else if (
    !examplesMenu.classList.contains('hidden') &&
    !examplesMenuWrap.contains(e.target)
  ) {
    closeAllMenus();
  }
});

// Unified filename helpers (.weft & .html always stay in sync)
function sanitizeFileName(raw) {
  const cleaned = String(raw || '')
    .trim()
    .replace(/[<>:"/\\|?*\x00-\x1f]/g, '')
    .replace(/\s+/g, '_');
  if (!cleaned) return null;
  const stem = cleaned.replace(/\.weft$/i, '');
  if (!stem) return null;
  return `${stem}.weft`;
}

function getFileBaseName() {
  const base =
    (currentFileName && currentFileName.trim().replace(/\.weft$/i, '')) ||
    (currentAst?.name ? currentAst.name.toLowerCase() : 'story');
  return base || 'story';
}

function getSaveFileName() {
  return `${getFileBaseName()}.weft`;
}

// Inline Rename (click filename, F2, or File -> Rename…)
let renameActive = false;

function startInlineRename() {
  if (renameActive) return;
  renameActive = true;
  hideTooltip();
  fileLabelBtn.classList.add('hidden');
  fileRenameInput.classList.remove('hidden');
  fileRenameInput.value = currentFileName;
  fileRenameInput.focus();
  const dotIdx = currentFileName.toLowerCase().lastIndexOf('.weft');
  fileRenameInput.setSelectionRange(0, dotIdx > 0 ? dotIdx : currentFileName.length);
}

function finishInlineRename(commit) {
  if (!renameActive) return;
  renameActive = false;
  if (commit) {
    const next = sanitizeFileName(fileRenameInput.value);
    if (next && next !== currentFileName) {
      currentFileName = next;
      fileLabel.textContent = currentFileName;
      updateResetVisibility();
      showToast(t('toastRenamed', currentFileName));
    }
  }
  fileRenameInput.classList.add('hidden');
  fileLabelBtn.classList.remove('hidden');
  fileLabelBtn.focus();
}

fileLabelBtn.addEventListener('click', startInlineRename);
renameFileBtn.addEventListener('click', () => {
  closeAllMenus();
  startInlineRename();
});

fileRenameInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    finishInlineRename(true);
  } else if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation();
    finishInlineRename(false);
  }
});

fileRenameInput.addEventListener('blur', () => finishInlineRename(true));

// Unsaved Changes Confirmation Dialog
function confirmDiscardIfDirty() {
  if (!isBufferDirty()) return Promise.resolve(true);
  if (typeof confirmDialog.showModal !== 'function') {
    return Promise.resolve(window.confirm(t('confirmDiscardBody', currentFileName)));
  }

  confirmDialogTitle.textContent = t('confirmDiscardTitle');
  confirmDialogBody.textContent = t('confirmDiscardBody', currentFileName);

  return new Promise((resolve) => {
    let settled = false;
    const finish = (result) => {
      if (settled) return;
      settled = true;
      confirmCancelBtn.removeEventListener('click', onCancel);
      confirmSaveBtn.removeEventListener('click', onSave);
      confirmProceedBtn.removeEventListener('click', onDiscard);
      confirmDialog.removeEventListener('cancel', onCancel);
      if (confirmDialog.open) confirmDialog.close();
      resolve(result);
    };

    const onCancel = (e) => {
      if (e) e.preventDefault();
      finish(false);
    };
    const onSave = () => {
      saveCurrentWeftFile();
      finish(true);
    };
    const onDiscard = () => finish(true);

    confirmCancelBtn.addEventListener('click', onCancel);
    confirmSaveBtn.addEventListener('click', onSave);
    confirmProceedBtn.addEventListener('click', onDiscard);
    confirmDialog.addEventListener('cancel', onCancel);
    confirmDialog.showModal();
    confirmCancelBtn.focus();
  });
}

window.addEventListener('beforeunload', (e) => {
  if (isCustomFile && isBufferDirty()) {
    e.preventDefault();
    e.returnValue = '';
  }
});

function updateExamplesActiveState() {
  examplesMenu.querySelectorAll('.example-menu-item').forEach((item) => {
    const isActive = !isCustomFile && item.dataset.example === activeExampleKey;
    item.classList.toggle('is-active', isActive);
    item.setAttribute('aria-checked', String(isActive));
  });
}

function loadEditorBuffer(
  fileName,
  code,
  { custom = false, exampleKey = null, snapshot = null } = {}
) {
  const normalized = normalizeNewlines(code);
  stopCurrentRun(false);
  prevVarSnapshot = new Map();
  recentUpdatedVars = new Set();
  renderVars(new Map());
  setPinnedScene(null);
  astSearch.value = '';
  tokenSearch.value = '';
  currentFileName = fileName;
  savedSourceSnapshot = snapshot !== null ? normalizeNewlines(snapshot) : normalized;
  isCustomFile = custom;
  activeExampleKey = custom ? null : exampleKey;
  fileLabel.textContent = fileName;
  editor.value = normalized;
  editor.setSelectionRange(0, 0);
  editor.scrollTop = 0;
  editor.scrollLeft = 0;
  updateExamplesActiveState();
  compileSource();
  syncEditorScroll();
  renderWelcomeStage();
}

function saveCurrentWeftFile() {
  const fileName = getSaveFileName();
  const content = normalizeNewlines(editor.value);
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = fileName;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
  savedSourceSnapshot = content;
  updateResetVisibility();
  showToast(t('toastSaved', fileName));
}

async function openWeftFileObject(file) {
  if (!file) return;
  const ok = await confirmDiscardIfDirty();
  if (!ok) return;
  try {
    const text = await file.text();
    const safeName = sanitizeFileName(file.name) || 'story.weft';
    loadEditorBuffer(safeName, text, { custom: true });
    showToast(t('toastOpened', safeName));
    editor.focus();
  } catch (err) {
    showToast(t('toastOpenFailed', err.message));
  }
}

newFileBtn.addEventListener('click', async () => {
  closeAllMenus();
  const ok = await confirmDiscardIfDirty();
  if (!ok) return;
  const tpl = NEW_STORY_TEMPLATES[getLang()] || NEW_STORY_TEMPLATES.en;
  loadEditorBuffer(tpl.file, tpl.code, { custom: true });
  showToast(t('toastNewStory'));
  editor.focus();
});

openFileBtn.addEventListener('click', () => {
  closeAllMenus();
  openFileInput.click();
});

openFileInput.addEventListener('change', async () => {
  const file = openFileInput.files?.[0];
  openFileInput.value = '';
  if (file) await openWeftFileObject(file);
});

saveFileBtn.addEventListener('click', () => {
  closeAllMenus();
  saveCurrentWeftFile();
});

// Drag-and-drop a .weft file directly onto the editor pane
let dropDepth = 0;
editorPane.addEventListener('dragenter', (e) => {
  if (!e.dataTransfer?.types?.includes('Files')) return;
  e.preventDefault();
  dropDepth += 1;
  editorPane.classList.add('is-drop-target');
});

editorPane.addEventListener('dragover', (e) => {
  if (!e.dataTransfer?.types?.includes('Files')) return;
  e.preventDefault();
  e.dataTransfer.dropEffect = 'copy';
});

editorPane.addEventListener('dragleave', () => {
  if (dropDepth > 0) dropDepth -= 1;
  if (dropDepth === 0) editorPane.classList.remove('is-drop-target');
});

editorPane.addEventListener('drop', async (e) => {
  dropDepth = 0;
  editorPane.classList.remove('is-drop-target');
  const file = e.dataTransfer?.files?.[0];
  if (!file) return;
  e.preventDefault();
  await openWeftFileObject(file);
});

// ============================================================================
// Example Switcher, Reset & Draft Boot Restoration
// ============================================================================
function loadExample(key) {
  const ex = getExampleVariant(key);
  if (!ex) return;
  loadEditorBuffer(ex.file, ex.code, { custom: false, exampleKey: key });
}

examplesMenu.addEventListener('click', async (e) => {
  const item = e.target.closest('.example-menu-item');
  if (!item) return;
  const key = item.dataset.example;
  closeAllMenus();
  const ok = await confirmDiscardIfDirty();
  if (!ok) return;
  loadExample(key);
});

async function handleResetExample() {
  closeAllMenus();
  if (!activeExampleKey || isCustomFile) return;
  const ok = await confirmDiscardIfDirty();
  if (!ok) return;
  loadExample(activeExampleKey);
  showToast(t('toastRestored'));
}

resetExampleBtn.addEventListener('click', handleResetExample);
if (editorResetBtn) {
  editorResetBtn.addEventListener('click', handleResetExample);
}

function bootPlayground() {
  try {
    const raw = localStorage.getItem(DRAFT_STORAGE_KEY);
    if (raw) {
      const draft = JSON.parse(raw);
      if (draft && typeof draft.code === 'string' && typeof draft.fileName === 'string') {
        const isCleanExample =
          !draft.isCustomFile &&
          draft.activeExampleKey &&
          getExampleVariant(draft.activeExampleKey) &&
          normalizeNewlines(draft.code).trimEnd() ===
            normalizeNewlines(draft.savedSourceSnapshot || '').trimEnd();
        if (isCleanExample) {
          loadExample(draft.activeExampleKey);
          return;
        }
        loadEditorBuffer(draft.fileName, draft.code, {
          custom: Boolean(draft.isCustomFile),
          exampleKey: draft.activeExampleKey || null,
          snapshot: typeof draft.savedSourceSnapshot === 'string' ? draft.savedSourceSnapshot : draft.code,
        });
        return;
      }
    }
  } catch {
    // Ignore corrupt or inaccessible storage
  }
  loadExample('bakery');
}

bootPlayground();
