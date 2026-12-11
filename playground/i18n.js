// ============================================================================
// Weft Playground — Internationalization (EN / ES)
// Translates UI chrome, tooltips, hints, status telemetry, Docs, and selects
// the matching English or Spanish showcase story.
// ============================================================================

const STORAGE_KEY = 'weft-lang';

export const TRANSLATIONS = {
  en: {
    pageTitle: 'Weft Playground — Branching Narrative DSL',
    // Topbar
    fileMenuBtn: 'File',
    fileMenuAria: 'File actions',
    examplesMenuBtn: 'Examples',
    examplesMenuAria: 'Load built-in example stories',
    examplesGroupStories: 'Featured Stories',
    examplesGroupMore: 'More Stories',
    examplesGroupDiag: 'Compiler Diagnostics',
    exBakeryTitle: 'The Midnight Bakery',
    exBakeryDesc: 'Choices & variables',
    exOrbitalTitle: 'Orbital Drift',
    exOrbitalDesc: 'Inventory lists & state',
    exArenaTitle: 'The Ashen Arena',
    exArenaDesc: 'Random rolls & combat',
    exNoirTitle: 'Rain on Elm Pier',
    exNoirDesc: 'Free-text deduction',
    exAbyssalTitle: 'Abyssal Rig 7',
    exAbyssalDesc: 'Resource survival',
    exCourtTitle: 'The Velvet Court',
    exCourtDesc: 'Branching intrigue',
    exLoopTitle: 'The 11:55 Express',
    exLoopDesc: 'Multi-loop state',
    exBrokenTitle: 'Semantic Diagnostics',
    exBrokenDesc: 'Intentional E003 · W001–W003',
    renameFileBtn: 'Rename…',
    renameTitleTip: 'Click to rename file (F2)',
    renameTitleTipDirty: 'Unsaved changes · Click to rename (F2) or Ctrl+S to save',
    renameInputAria: 'Rename .weft file',
    unsavedChangesSr: 'unsaved changes',
    statusTitle: 'View compiler diagnostics',
    exportHtml: 'Export HTML',
    exportHtmlTitle: 'Export standalone playable HTML game',
    langToggleLabel: 'EN',
    langToggleTitle: 'Switch to Spanish (ES)',
    langToggleAria: 'Switch language to Spanish',
    themeToggleTitle: 'Toggle light / dark theme',
    themeToDark: 'Switch to dark theme',
    themeToLight: 'Switch to light theme',
    githubTitle: 'View Weft on GitHub',
    githubAria: 'View Weft repository on GitHub',

    // Editor pane
    sourceLabel: 'Source',
    newFileBtn: 'New story',
    openFileBtn: 'Open .weft…',
    saveFileBtn: 'Save .weft',
    findBtn: 'Find',
    findBtnTitle: 'Find in source (Ctrl+F)',
    formatBtn: 'Format',
    formatBtnTitle: 'Format Weft code (Shift+Alt+F)',
    resetMenuBtn: 'Reset example',
    resetMenuBtnNamed: (file) => `Reset ${file}`,
    resetShortBtn: 'Reset',
    resetShortTitle: 'Restore original example code',
    mobileTabCode: 'Code',
    mobileTabOutput: 'Output',
    diagProblemsCount: (n) => `Problems (${n})`,
    diagToggleAria: 'Toggle diagnostics list',
    tabFocusMode: 'Tab moves focus',
    srTabFocusOn: 'Tab key now moves focus out of the editor',
    srTabFocusOff: 'Tab key now inserts indentation',
    confirmDiscardTitle: 'Discard unsaved changes?',
    confirmDiscardBody: (file) => `You have unsaved edits in ${file}. Save before continuing, or discard your changes?`,
    confirmCancel: 'Cancel',
    confirmSaveFirst: 'Save .weft first',
    confirmDiscard: 'Discard',
    findPlaceholder: 'Find in source…',
    findPrevTitle: 'Previous match (Shift+Enter)',
    findNextTitle: 'Next match (Enter)',
    findCloseTitle: 'Close (Esc)',
    diagReady: 'Static analysis ready',
    splitterTitle: 'Drag to resize · Double-click to reset',
    cursorPos: (l, c) => `Ln ${l}, Col ${c}`,
    locShort: (l, c) => `Ln ${l}:${c}`,

    // Tabs & Tooltips
    tabPlay: 'Play',
    tabPlayTitle: 'Run and play your story interactively with live variables',
    tabGraph: 'Story Graph',
    tabGraphTitle: 'Visual flowchart of scenes and branching paths',
    tabAst: 'AST',
    tabAstTitle: 'Abstract Syntax Tree — structured tree parsed from your script',
    tabTokens: 'Tokens',
    tabTokensTitle: 'Lexer output — keywords, identifiers, literals, and operators',
    tabDocs: 'Docs',
    tabDocsTitle: 'About Weft, compiler pipeline, language reference, and shortcuts',

    // Play tab
    runStory: 'Run Story',
    restartStory: 'Restart',
    runStoryTitle: 'Run story (Ctrl+Enter)',
    stopBtn: 'Stop',
    stopBtnTitle: 'Stop current run',
    sceneLabel: 'Scene',
    noVars: 'No variables',
    sendBtn: 'Send',
    inputPlaceholderIdle: 'Run the story to interact...',
    inputPlaceholderAsk: 'Type your answer and press Enter…',
    inputPlaceholderDone: 'Click Run Story to play again…',
    inputPlaceholderChoice: (n) => `Click a choice or type 1–${n}…`,
    welcomeTitleReady: (name) => `Ready to play ${name}`,
    welcomeTitleError: 'Fix compiler errors to run',
    welcomeBodyReady: (mod = 'Ctrl') =>
      `Click <strong>Run Story</strong> above or press <kbd>${mod}</kbd>+<kbd>Enter</kbd> to step through scenes, make choices, and watch live variables update in real time.`,
    welcomeBodyError:
      'This script has syntax or semantic errors highlighted in the editor. Click any diagnostic below the editor to jump straight to the line.',
    yourStory: 'your story',
    cliStoryStopped: '-- Story stopped --',
    cliStoryEnded: (n) => `-- Story ended (${n} step${n === 1 ? '' : 's'}) --`,
    cliRuntimeError: (msg) => `Runtime error: ${msg}`,
    cliChooseNumber: (n) => `Choose a number between 1 and ${n}.`,
    cliEmptyInput: '(empty)',

    // Story Graph tab
    graphHint: 'Click any scene to inspect · Double-click for source · Drag to pan',
    graphPinJump: 'Jump to source',
    graphPinned: (id, line) => (line ? `Pinned: ${id} (Ln ${line})` : `Pinned: ${id}`),
    graphActiveScene: (id) => `Active: ${id}`,
    graphFixErrors: 'Fix syntax errors to generate the story graph.',
    graphEndNode: 'End',
    graphBadgeActive: 'ACTIVE',
    graphBadgeEntry: 'ENTRY',
    graphBadgeEnd: 'END',
    graphBadgeScene: 'SCENE',
    graphRoutes: (n) => `${n} route${n === 1 ? '' : 's'}`,
    graphSvgAria: (name) => `Story graph for ${name}`,
    graphNodeAria: (id, badge, routes) => `${id} (${badge}, ${routes} route${routes === 1 ? '' : 's'}). Press Enter to inspect or Shift+Enter to jump to source.`,
    graphUnpinAria: 'Unpin scene',
    graphZoomOutAria: 'Zoom out',
    graphZoomInAria: 'Zoom in',
    graphDirVertical: 'Vertical',
    graphDirHorizontal: 'Horizontal',
    graphDirTitle: 'Toggle vertical / horizontal layout',
    graphFit: 'Fit',
    graphMermaid: 'Mermaid',
    graphCopy: 'Copy',

    // AST tab
    astHint:
      'Abstract Syntax Tree — the structured tree parsed from your .weft script. Click any line badge to jump to source.',
    astSearchPlaceholder: 'Filter AST nodes, keys, or values...',
    astExpandAll: 'Expand All',
    astCollapse: 'Collapse',
    astCopyJson: 'Copy JSON',
    astFixErrors: 'Fix syntax errors to inspect the parsed AST.',
    astItemsCount: (n) => `[${n} item${n === 1 ? '' : 's'}]`,
    astJumpLineTitle: 'Jump to source line',

    // Tokens tab
    tokensHint:
      'Lexer token stream — raw keywords, identifiers, literals, and operators recognized by ANTLR4. Click any row to jump to source.',
    tokenSearchPlaceholder: 'Search lexeme or token type...',
    filterAll: 'All',
    filterKeywords: 'Keywords',
    filterIdents: 'Idents',
    filterLiterals: 'Literals',
    filterOperators: 'Operators',
    colLineCol: 'Line:Col',
    colToken: 'Token',
    colLexeme: 'Lexeme',
    noMatchingTokens: 'No matching tokens.',

    // Dynamic status & telemetry
    statusClean: '0 errors · 0 warnings',
    statusSyntaxErrors: (n) => `${n} syntax error${n === 1 ? '' : 's'}`,
    statusErrorsWarnings: (e, w) =>
      `${e} error${e === 1 ? '' : 's'}, ${w} warning${w === 1 ? '' : 's'}`,
    statusWarningsOnly: (w) => `0 errors · ${w} warning${w === 1 ? '' : 's'}`,
    statsTokensOnly: (t) => `${t} tokens`,
    statsFull: (s, r, t) => `${s} scenes · ${r} reachable · ${t} tokens`,
    diagSummaryErrors: (e, w) =>
      `${e} error${e === 1 ? '' : 's'}${w ? `, ${w} warning${w === 1 ? '' : 's'}` : ''} — click any item to jump to line`,
    diagSummaryWarnings: (w) =>
      `0 errors · ${w} warning${w === 1 ? '' : 's'} — click any item to jump to line`,
    diagSummaryPassed: 'Static analysis passed — all scene references resolved',

    // Toasts
    toastAlreadyFormatted: 'Code is already formatted',
    toastFormatted: 'Formatted .weft source',
    toastAllPassed: 'All static checks passed',
    toastAstCopied: 'AST JSON copied to clipboard',
    toastMermaidCopied: 'Mermaid diagram copied to clipboard',
    toastJumpedScene: (id, line) => `Jumped to scene ${id} (Ln ${line})`,
    toastExported: (file) => `Exported ${file}`,
    toastExportFailed: (msg) => `Export failed: ${msg}`,
    toastRestored: 'Restored original example',
    toastNewStory: 'Created new starter story',
    toastOpened: (file) => `Opened ${file}`,
    toastOpenFailed: (msg) => `Could not open file: ${msg}`,
    toastSaved: (file) => `Saved ${file}`,
    toastRenamed: (file) => `Renamed to ${file}`,

    // Docs & About tab
    docsTitle: 'About Weft & Reference',
    docsIntro:
      'Weft is a lightweight Domain-Specific Language (DSL), static analyzer, story-graph generator, and interactive runtime for branching text adventures—built with ANTLR4 and JavaScript (ESM), running 100% in your browser.',
    docsGithubLink: 'View source on GitHub',
    docsPipelineHeading: 'How the Pipeline Works',
    docsPipelineNote:
      'Every edit you make in the editor runs live through all stages of the compiler. Click a stage below to inspect it:',
    pipeSourceTitle: 'Source',
    pipeSourceDesc: '.weft script',
    pipeSourceTip:
      'Your .weft script in the editor — defines scenes, variables, choices, and transitions.',
    pipeTokensTitle: 'Tokens',
    pipeTokensDesc: 'ANTLR4 lexer',
    pipeTokensTip:
      'The ANTLR4 lexer breaks raw text into labeled tokens (keywords, identifiers, strings, numbers, and operators). Click to inspect Tokens.',
    pipeAstTitle: 'AST',
    pipeAstDesc: 'Parsed syntax tree',
    pipeAstTip:
      "The parser builds an Abstract Syntax Tree (AST) representing your story's structure and exact line/column locations. Click to inspect AST.",
    pipeDiagTitle: 'Diagnostics',
    pipeDiagDesc: 'Static checks',
    pipeOutputTitle: 'Graph & Play',
    pipeOutputDesc: 'Flowchart + runtime',
    pipeOutputTip:
      'Static analysis checks for errors/warnings, builds the interactive Story Graph, and feeds the loop-safe Play runtime. Click to open Story Graph.',

    docsSyntaxHeading: 'Core Syntax',
    docsItemStory: 'Top-level story wrapper. First scene is the entry point.',
    docsItemScene: 'Named story state containing statements.',
    docsItemSet: 'Assigns a number, string, boolean, or list variable.',
    docsItemShow: 'Prints narrative text with <code>{var}</code> interpolation.',
    docsItemAsk: 'Prompts the player and stores their input in <code>var</code>.',
    docsItemChoice:
      'Interactive menu with optional <code>if</code> guards and <code>-&gt; Target</code> or <code>-&gt; { ... }</code>.',
    docsItemIf:
      'Conditional branching; also supports <code>if cond goto Scene;</code> and <code>else if</code>.',
    docsItemGoto: 'Jumps to another scene or terminates the story cleanly.',

    docsListsHeading: 'Lists, Operators & Built-ins',
    docsItemListLit: 'Create list literals (empty <code>[]</code> or populated).',
    docsItemAdd: 'Appends an item to a list variable.',
    docsItemRemove: 'Removes the first matching item from a list.',
    docsItemHas: 'Boolean membership test for lists or substrings.',
    docsItemArith: 'Arithmetic operators (unary <code>-</code> supported).',
    docsItemComp: 'Equality and numeric ordering comparisons.',
    docsItemLogic: 'Boolean logic operators with standard precedence.',
    docsItemRandom:
      'Returns a random integer between <code>min</code> and <code>max</code> inclusive.',
    docsItemLen: 'Returns the length of a list or string.',
    docsItemCase: 'Converts string <code>s</code> to lowercase or uppercase.',

    docsDiagHeading: 'Static Diagnostics',
    docsColCode: 'Code',
    docsColLevel: 'Level',
    docsColMeaning: 'Meaning',
    docsSevError: 'Error',
    docsSevWarn: 'Warning',
    docsE001: 'Story contains no scenes',
    docsE002: 'Duplicate scene name',
    docsE003:
      '<code>goto</code>, <code>if ... goto</code>, or <code>choice</code> targets an undefined scene',
    docsE004: 'Unknown built-in function or invalid argument count',
    docsW001: 'Scene is unreachable from the entry scene',
    docsW002:
      'Dead code after an unconditional <code>goto</code>, <code>end</code>, or terminating <code>choice</code>',
    docsW003: 'Variable is read or interpolated without ever being assigned',
    docsW004: 'Variable is assigned but never read',
    docsW005: 'Story has no reachable ending (possible infinite loop)',

    docsShortcutsHeading: 'Playground Shortcuts & Navigation',
    docsKeyRun: 'Run or restart the active story',
    docsKeyOpen: 'Open a local <code>.weft</code> file (or drag &amp; drop)',
    docsKeySave: 'Save the current <code>.weft</code> source file',
    docsKeyRename: 'Rename the active file',
    docsKeyFind: 'Find text in the source editor',
    docsKeyFormat: 'Auto-format <code>.weft</code> indentation',
    docsKeyTabMode: 'Toggle Tab between indent and focus navigation',
    docsKeyClickTitle: 'Click any item',
    docsKeyClickDesc:
      'Jump to exact source line from Diagnostics, Story Graph nodes, AST locations, or Token rows',
  },

  es: {
    pageTitle: 'Weft Playground — DSL de Narrativa Ramificada',
    // Topbar
    fileMenuBtn: 'Archivo',
    fileMenuAria: 'Acciones de archivo',
    examplesMenuBtn: 'Ejemplos',
    examplesMenuAria: 'Cargar historias de ejemplo',
    examplesGroupStories: 'Historias Destacadas',
    examplesGroupMore: 'Más Historias',
    examplesGroupDiag: 'Diagnósticos del Compilador',
    exBakeryTitle: 'La Panadería de Medianoche',
    exBakeryDesc: 'Opciones y variables',
    exOrbitalTitle: 'Deriva Orbital',
    exOrbitalDesc: 'Listas de inventario y estado',
    exArenaTitle: 'La Arena de Ceniza',
    exArenaDesc: 'Tiradas aleatorias y combate',
    exNoirTitle: 'Lluvia en el Muelle',
    exNoirDesc: 'Deducción por texto libre',
    exAbyssalTitle: 'Estación Abisal 7',
    exAbyssalDesc: 'Supervivencia con recursos',
    exCourtTitle: 'La Corte de Terciopelo',
    exCourtDesc: 'Intriga ramificada',
    exLoopTitle: 'El Expreso de las 23:55',
    exLoopDesc: 'Estado en bucle temporal',
    exBrokenTitle: 'Diagnósticos Semánticos',
    exBrokenDesc: 'E003 · W001–W003 intencionales',
    renameFileBtn: 'Renombrar…',
    renameTitleTip: 'Clic para renombrar archivo (F2)',
    renameTitleTipDirty: 'Cambios sin guardar · Clic para renombrar (F2) o Ctrl+S para guardar',
    renameInputAria: 'Renombrar archivo .weft',
    unsavedChangesSr: 'cambios sin guardar',
    statusTitle: 'Ver diagnósticos del compilador',
    exportHtml: 'Exportar HTML',
    exportHtmlTitle: 'Exportar juego HTML jugable e independiente',
    langToggleLabel: 'ES',
    langToggleTitle: 'Switch to English (EN)',
    langToggleAria: 'Cambiar idioma a inglés',
    themeToggleTitle: 'Cambiar tema claro / oscuro',
    themeToDark: 'Cambiar a tema oscuro',
    themeToLight: 'Cambiar a tema claro',
    githubTitle: 'Ver Weft en GitHub',
    githubAria: 'Ver repositorio de Weft en GitHub',

    // Editor pane
    sourceLabel: 'Código',
    newFileBtn: 'Nueva historia',
    openFileBtn: 'Abrir .weft…',
    saveFileBtn: 'Guardar .weft',
    findBtn: 'Buscar',
    findBtnTitle: 'Buscar en el código (Ctrl+F)',
    formatBtn: 'Formatear',
    formatBtnTitle: 'Formatear código Weft (Shift+Alt+F)',
    resetMenuBtn: 'Restaurar ejemplo',
    resetMenuBtnNamed: (file) => `Restaurar ${file}`,
    resetShortBtn: 'Restaurar',
    resetShortTitle: 'Restaurar código original del ejemplo',
    mobileTabCode: 'Código',
    mobileTabOutput: 'Salida',
    diagProblemsCount: (n) => `Problemas (${n})`,
    diagToggleAria: 'Mostrar u ocultar lista de diagnósticos',
    tabFocusMode: 'Tab mueve el foco',
    srTabFocusOn: 'La tecla Tab ahora mueve el foco fuera del editor',
    srTabFocusOff: 'La tecla Tab ahora inserta sangría',
    confirmDiscardTitle: '¿Descartar cambios sin guardar?',
    confirmDiscardBody: (file) => `Tienes cambios sin guardar en ${file}. ¿Quieres guardar antes de continuar o descartarlos?`,
    confirmCancel: 'Cancelar',
    confirmSaveFirst: 'Guardar .weft primero',
    confirmDiscard: 'Descartar',
    findPlaceholder: 'Buscar en el código…',
    findPrevTitle: 'Coincidencia anterior (Shift+Enter)',
    findNextTitle: 'Siguiente coincidencia (Enter)',
    findCloseTitle: 'Cerrar (Esc)',
    diagReady: 'Análisis estático listo',
    splitterTitle: 'Arrastra para redimensionar · Doble clic para restablecer',
    cursorPos: (l, c) => `Lín ${l}, Col ${c}`,
    locShort: (l, c) => `Lín ${l}:${c}`,

    // Tabs & Tooltips
    tabPlay: 'Jugar',
    tabPlayTitle: 'Ejecuta y juega tu historia interactivamente con variables en vivo',
    tabGraph: 'Grafo',
    tabGraphTitle: 'Diagrama visual de escenas y caminos ramificados',
    tabAst: 'AST',
    tabAstTitle: 'Árbol de Sintaxis Abstracta — estructura generada al analizar tu script',
    tabTokens: 'Tokens',
    tabTokensTitle: 'Salida del lexer — palabras clave, identificadores, literales y operadores',
    tabDocs: 'Docs',
    tabDocsTitle: 'Acerca de Weft, pipeline del compilador, referencia del lenguaje y atajos',

    // Play tab
    runStory: 'Ejecutar',
    restartStory: 'Reiniciar',
    runStoryTitle: 'Ejecutar historia (Ctrl+Enter)',
    stopBtn: 'Detener',
    stopBtnTitle: 'Detener ejecución actual',
    sceneLabel: 'Escena',
    noVars: 'Sin variables',
    sendBtn: 'Enviar',
    inputPlaceholderIdle: 'Ejecuta la historia para interactuar...',
    inputPlaceholderAsk: 'Escribe tu respuesta y presiona Enter…',
    inputPlaceholderDone: 'Haz clic en Ejecutar para jugar de nuevo…',
    inputPlaceholderChoice: (n) => `Elige una opción o escribe 1–${n}…`,
    welcomeTitleReady: (name) => `Listo para jugar ${name}`,
    welcomeTitleError: 'Corrige los errores del compilador para ejecutar',
    welcomeBodyReady: (mod = 'Ctrl') =>
      `Haz clic en <strong>Ejecutar</strong> arriba o presiona <kbd>${mod}</kbd>+<kbd>Enter</kbd> para recorrer escenas, tomar decisiones y ver cómo cambian las variables en tiempo real.`,
    welcomeBodyError:
      'Este script tiene errores de sintaxis o semántica marcados en el editor. Haz clic en cualquier diagnóstico debajo del editor para ir directo a la línea.',
    yourStory: 'tu historia',
    cliStoryStopped: '-- Historia detenida --',
    cliStoryEnded: (n) => `-- Historia finalizada (${n} paso${n === 1 ? '' : 's'}) --`,
    cliRuntimeError: (msg) => `Error de ejecución: ${msg}`,
    cliChooseNumber: (n) => `Elige un número entre 1 y ${n}.`,
    cliEmptyInput: '(vacío)',

    // Story Graph tab
    graphHint: 'Clic en una escena para inspeccionar · Doble clic para ir al código · Arrastra para mover',
    graphPinJump: 'Ir al código',
    graphPinned: (id, line) => (line ? `Fijada: ${id} (Lín ${line})` : `Fijada: ${id}`),
    graphActiveScene: (id) => `Activa: ${id}`,
    graphFixErrors: 'Corrige los errores de sintaxis para generar el grafo.',
    graphEndNode: 'Fin',
    graphBadgeActive: 'ACTIVA',
    graphBadgeEntry: 'INICIO',
    graphBadgeEnd: 'FIN',
    graphBadgeScene: 'ESCENA',
    graphRoutes: (n) => `${n} ruta${n === 1 ? '' : 's'}`,
    graphSvgAria: (name) => `Grafo de historia para ${name}`,
    graphNodeAria: (id, badge, routes) => `${id} (${badge}, ${routes} ruta${routes === 1 ? '' : 's'}). Pulsa Enter para inspeccionar o Shift+Enter para ir al código.`,
    graphUnpinAria: 'Desfijar escena',
    graphZoomOutAria: 'Alejar',
    graphZoomInAria: 'Acercar',
    graphDirVertical: 'Vertical',
    graphDirHorizontal: 'Horizontal',
    graphDirTitle: 'Cambiar diseño vertical / horizontal',
    graphFit: 'Ajustar',
    graphMermaid: 'Mermaid',
    graphCopy: 'Copiar',

    // AST tab
    astHint:
      'Árbol de Sintaxis Abstracta (AST) — estructura generada a partir de tu script .weft. Haz clic en cualquier línea para ir al código.',
    astSearchPlaceholder: 'Filtrar nodos, claves o valores del AST...',
    astExpandAll: 'Expandir todo',
    astCollapse: 'Colapsar',
    astCopyJson: 'Copiar JSON',
    astFixErrors: 'Corrige los errores de sintaxis para inspeccionar el AST.',
    astItemsCount: (n) => `[${n} elemento${n === 1 ? '' : 's'}]`,
    astJumpLineTitle: 'Ir a la línea de código',

    // Tokens tab
    tokensHint:
      'Flujo de tokens del lexer — palabras clave, identificadores, literales y operadores reconocidos por ANTLR4. Haz clic en una fila para ir al código.',
    tokenSearchPlaceholder: 'Buscar lexema o tipo de token...',
    filterAll: 'Todos',
    filterKeywords: 'Palabras clave',
    filterIdents: 'Identif.',
    filterLiterals: 'Literales',
    filterOperators: 'Operadores',
    colLineCol: 'Lín:Col',
    colToken: 'Token',
    colLexeme: 'Lexema',
    noMatchingTokens: 'No hay tokens que coincidan.',

    // Dynamic status & telemetry
    statusClean: '0 errores · 0 advertencias',
    statusSyntaxErrors: (n) => `${n} error${n === 1 ? '' : 'es'} de sintaxis`,
    statusErrorsWarnings: (e, w) =>
      `${e} error${e === 1 ? '' : 'es'}, ${w} advertencia${w === 1 ? '' : 's'}`,
    statusWarningsOnly: (w) => `0 errores · ${w} advertencia${w === 1 ? '' : 's'}`,
    statsTokensOnly: (t) => `${t} tokens`,
    statsFull: (s, r, t) => `${s} escenas · ${r} alcanzables · ${t} tokens`,
    diagSummaryErrors: (e, w) =>
      `${e} error${e === 1 ? '' : 'es'}${w ? `, ${w} advertencia${w === 1 ? '' : 's'}` : ''} — clic en un ítem para ir a la línea`,
    diagSummaryWarnings: (w) =>
      `0 errores · ${w} advertencia${w === 1 ? '' : 's'} — clic en un ítem para ir a la línea`,
    diagSummaryPassed: 'Análisis estático correcto — todas las referencias de escena resueltas',

    // Toasts
    toastAlreadyFormatted: 'El código ya está formateado',
    toastFormatted: 'Código .weft formateado',
    toastAllPassed: 'Análisis estático sin errores',
    toastAstCopied: 'JSON del AST copiado al portapapeles',
    toastMermaidCopied: 'Diagrama Mermaid copiado al portapapeles',
    toastJumpedScene: (id, line) => `Escena ${id} (Lín ${line})`,
    toastExported: (file) => `Exportado ${file}`,
    toastExportFailed: (msg) => `Error al exportar: ${msg}`,
    toastRestored: 'Ejemplo original restaurado',
    toastNewStory: 'Nueva historia creada',
    toastOpened: (file) => `Abierto ${file}`,
    toastOpenFailed: (msg) => `No se pudo abrir el archivo: ${msg}`,
    toastSaved: (file) => `Guardado ${file}`,
    toastRenamed: (file) => `Renombrado a ${file}`,

    // Docs & About tab
    docsTitle: 'Acerca de Weft y Referencia',
    docsIntro:
      'Weft es un Lenguaje de Dominio Específico (DSL), analizador semántico estático, generador de grafos y motor interactivo para aventuras de texto ramificadas—construido con ANTLR4 y JavaScript (ESM), ejecutándose 100% en tu navegador.',
    docsGithubLink: 'Ver código fuente en GitHub',
    docsPipelineHeading: 'Cómo funciona el pipeline',
    docsPipelineNote:
      'Cada cambio que haces en el editor pasa en vivo por todas las etapas del compilador. Haz clic en una etapa para inspeccionarla:',
    pipeSourceTitle: 'Código',
    pipeSourceDesc: 'Script .weft',
    pipeSourceTip:
      'Tu script .weft en el editor — define escenas, variables, opciones y transiciones.',
    pipeTokensTitle: 'Tokens',
    pipeTokensDesc: 'Lexer ANTLR4',
    pipeTokensTip:
      'El lexer de ANTLR4 divide el texto en tokens etiquetados (palabras clave, identificadores, cadenas, números y operadores). Haz clic para inspeccionar Tokens.',
    pipeAstTitle: 'AST',
    pipeAstDesc: 'Árbol sintáctico',
    pipeAstTip:
      'El parser construye un Árbol de Sintaxis Abstracta (AST) con la estructura de tu historia y las posiciones exactas de línea/columna. Haz clic para inspeccionar el AST.',
    pipeDiagTitle: 'Diagnósticos',
    pipeDiagDesc: 'Análisis estático',
    pipeOutputTitle: 'Grafo y Juego',
    pipeOutputDesc: 'Flujo + ejecución',
    pipeOutputTip:
      'El análisis estático detecta errores y advertencias, genera el Grafo interactivo y alimenta el motor de ejecución seguro contra bucles. Haz clic para abrir el Grafo.',

    docsSyntaxHeading: 'Sintaxis Principal',
    docsItemStory: 'Bloque principal de la historia. La primera escena es el punto de entrada.',
    docsItemScene: 'Escena con nombre que agrupa instrucciones.',
    docsItemSet: 'Asigna una variable numérica, de texto, booleana o lista.',
    docsItemShow: 'Muestra texto narrativo con interpolación <code>{var}</code>.',
    docsItemAsk: 'Pide texto al jugador y guarda su respuesta en <code>var</code>.',
    docsItemChoice:
      'Menú interactivo con condiciones <code>if</code> opcionales y <code>-&gt; Destino</code> o <code>-&gt; { ... }</code>.',
    docsItemIf:
      'Ramificación condicional; también soporta <code>if cond goto Escena;</code> y <code>else if</code>.',
    docsItemGoto: 'Salta a otra escena o termina la historia.',

    docsListsHeading: 'Listas, Operadores y Funciones Integradas',
    docsItemListLit: 'Crea listas literales (vacías <code>[]</code> o con elementos).',
    docsItemAdd: 'Agrega un elemento a una variable de tipo lista.',
    docsItemRemove: 'Elimina la primera coincidencia de una lista.',
    docsItemHas: 'Comprobación booleana de pertenencia en listas o subcadenas.',
    docsItemArith: 'Operadores aritméticos (soporta <code>-</code> unario).',
    docsItemComp: 'Comparaciones de igualdad y orden numérico.',
    docsItemLogic: 'Operadores lógicos booleanos con precedencia estándar.',
    docsItemRandom:
      'Devuelve un entero aleatorio entre <code>min</code> y <code>max</code> inclusive.',
    docsItemLen: 'Devuelve la longitud de una lista o cadena.',
    docsItemCase: 'Convierte la cadena <code>s</code> a minúsculas o mayúsculas.',

    docsDiagHeading: 'Diagnósticos Estáticos',
    docsColCode: 'Código',
    docsColLevel: 'Nivel',
    docsColMeaning: 'Significado',
    docsSevError: 'Error',
    docsSevWarn: 'Advertencia',
    docsE001: 'La historia no contiene ninguna escena',
    docsE002: 'Nombre de escena duplicado',
    docsE003:
      '<code>goto</code>, <code>if ... goto</code> o <code>choice</code> apunta a una escena no definida',
    docsE004: 'Función integrada desconocida o cantidad de argumentos inválida',
    docsW001: 'La escena es inalcanzable desde la escena inicial',
    docsW002:
      'Código inalcanzable tras un <code>goto</code>, <code>end</code> o <code>choice</code> definitivo',
    docsW003: 'Una variable se lee o interpola sin haberse asignado nunca',
    docsW004: 'Una variable se asigna pero nunca se lee',
    docsW005: 'La historia no tiene ningún final alcanzable (posible bucle infinito)',

    docsShortcutsHeading: 'Atajos y Navegación del Playground',
    docsKeyRun: 'Ejecutar o reiniciar la historia activa',
    docsKeyOpen: 'Abrir un archivo <code>.weft</code> local (o arrastrar y soltar)',
    docsKeySave: 'Guardar el archivo <code>.weft</code> actual',
    docsKeyRename: 'Renombrar el archivo activo',
    docsKeyFind: 'Buscar texto en el editor de código',
    docsKeyFormat: 'Autoformatear la indentación <code>.weft</code>',
    docsKeyTabMode: 'Alternar Tab entre sangría y navegación de foco',
    docsKeyClickTitle: 'Clic en cualquier ítem',
    docsKeyClickDesc:
      'Salta a la línea exacta en el código desde Diagnósticos, nodos del Grafo, ubicaciones del AST o filas de Tokens',
  },
};

let currentLang = 'en';

export function initLang() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'es') {
      currentLang = saved;
    }
  } catch {
    currentLang = 'en';
  }
  return currentLang;
}

export function getLang() {
  return currentLang;
}

export function setLang(lang) {
  currentLang = lang === 'es' ? 'es' : 'en';
  try {
    localStorage.setItem(STORAGE_KEY, currentLang);
  } catch {
    // Ignore storage errors
  }
  return currentLang;
}

export function t(key, ...args) {
  const dict = TRANSLATIONS[currentLang] || TRANSLATIONS.en;
  const val = key in dict ? dict[key] : TRANSLATIONS.en[key];
  if (typeof val === 'function') return val(...args);
  return val ?? key;
}

export function applyStaticTranslations(root = document) {
  document.documentElement.lang = currentLang;
  document.title = t('pageTitle');

  root.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  root.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  root.querySelectorAll('[data-i18n-title]').forEach((el) => {
    el.title = t(el.dataset.i18nTitle);
  });
  root.querySelectorAll('[data-i18n-tooltip]').forEach((el) => {
    el.dataset.tooltip = t(el.dataset.i18nTooltip);
  });
  root.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  root.querySelectorAll('[data-i18n-aria]').forEach((el) => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
}
