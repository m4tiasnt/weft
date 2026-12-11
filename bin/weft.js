#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline/promises';
import { stdin as input, stdout as output } from 'node:process';
import { tokenize, parse, analyze, runStory, toMermaid, exportToHtml } from '../src/index.js';

const C = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  red: '\x1b[31m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  cyan: '\x1b[36m',
};

function printHelp() {
  console.log(`
${C.bold}weft${C.reset} — Branching narrative DSL & interpreter

${C.bold}Usage:${C.reset}
  weft play   <file.weft> [--debug]       Play an interactive story
  weft check  <file.weft>                 Run syntax & static semantic analysis
  weft graph  <file.weft>                 Export story flow as a Mermaid diagram
  weft build  <file.weft> [-o out.html]   Compile story into a standalone HTML game
  weft tokens <file.weft>                 Print lexer token table
  weft ast    <file.weft>                 Print parsed AST as JSON

${C.bold}Options:${C.reset}
  --debug        Show runtime trace (scene transitions, variable updates)
  -o, --out      Output file path for "weft build"
  -h, --help     Show this help message
`);
}

function formatDiagnostic(d, filePath) {
  const color = d.severity === 'error' ? C.red : C.yellow;
  const label = d.severity === 'error' ? 'error' : 'warning';
  const code = d.code ? `[${d.code}] ` : '';
  return `${color}${label}${C.reset} ${C.dim}${filePath}:${d.line}:${d.column}${C.reset} ${code}${d.message}`;
}

function readSource(filePath) {
  if (!filePath) {
    console.error(`${C.red}error${C.reset} Missing input file.`);
    printHelp();
    process.exit(1);
  }
  const resolved = path.resolve(filePath);
  if (!fs.existsSync(resolved)) {
    console.error(`${C.red}error${C.reset} File not found: ${resolved}`);
    process.exit(1);
  }
  return { source: fs.readFileSync(resolved, 'utf8'), displayPath: filePath };
}

async function cmdPlay(filePath, debug) {
  const { source, displayPath } = readSource(filePath);
  const parsed = parse(source);

  if (parsed.errors.length > 0) {
    for (const err of parsed.errors) {
      console.error(formatDiagnostic(err, displayPath));
    }
    process.exit(1);
  }

  const report = analyze(parsed.ast);
  if (report.errors.length > 0) {
    for (const err of report.errors) {
      console.error(formatDiagnostic(err, displayPath));
    }
    process.exit(1);
  }

  if (debug && report.warnings.length > 0) {
    for (const warn of report.warnings) {
      console.error(formatDiagnostic(warn, displayPath));
    }
  }

  const rl = readline.createInterface({ input, output });
  try {
    console.log(`${C.cyan}${C.bold}=== ${parsed.ast.name} ===${C.reset}\n`);
    await runStory(
      parsed.ast,
      {
        show: (text) => console.log(text),
        ask: async (prompt) => {
          const answer = await rl.question(`${C.cyan}${prompt}${C.reset} `);
          return answer;
        },
        choose: async (prompt, options) => {
          console.log(`${C.cyan}${prompt}${C.reset}`);
          for (let i = 0; i < options.length; i++) {
            console.log(`  ${C.bold}${i + 1}.${C.reset} ${options[i]}`);
          }
          while (true) {
            const raw = (await rl.question(`${C.cyan}>${C.reset} `)).trim();
            const num = Number(raw);
            if (Number.isInteger(num) && num >= 1 && num <= options.length) {
              return num - 1;
            }
            const byLabel = options.findIndex((o) => o.toLowerCase() === raw.toLowerCase());
            if (byLabel !== -1) return byLabel;
            console.log(`${C.yellow}Choose a number between 1 and ${options.length}.${C.reset}`);
          }
        },
        debug: (msg) => console.log(`${C.dim}[debug] ${msg}${C.reset}`),
      },
      { debug }
    );
  } finally {
    rl.close();
  }
}

function cmdCheck(filePath) {
  const { source, displayPath } = readSource(filePath);
  const parsed = parse(source);

  if (parsed.errors.length > 0) {
    for (const err of parsed.errors) {
      console.error(formatDiagnostic(err, displayPath));
    }
    process.exit(1);
  }

  const report = analyze(parsed.ast);
  for (const diag of report.diagnostics) {
    const out = diag.severity === 'error' ? console.error : console.warn;
    out(formatDiagnostic(diag, displayPath));
  }

  if (report.errors.length > 0) {
    console.error(
      `\n${C.red}Check failed:${C.reset} ${report.errors.length} error(s), ${report.warnings.length} warning(s).`
    );
    process.exit(1);
  }

  console.log(
    `${C.green}OK${C.reset} "${parsed.ast.name}" — ${report.stats.scenes} scene(s), ${report.stats.reachableScenes} reachable, ${report.warnings.length} warning(s).`
  );
}

function cmdGraph(filePath) {
  const { source, displayPath } = readSource(filePath);
  const parsed = parse(source);

  if (parsed.errors.length > 0) {
    for (const err of parsed.errors) {
      console.error(formatDiagnostic(err, displayPath));
    }
    process.exit(1);
  }

  console.log(toMermaid(parsed.ast));
}

function cmdTokens(filePath) {
  const { source, displayPath } = readSource(filePath);
  const { tokens, errors } = tokenize(source);

  if (errors.length > 0) {
    for (const err of errors) {
      console.error(formatDiagnostic(err, displayPath));
    }
  }

  const header = `${'LINE:COL'.padEnd(10)} | ${'TOKEN'.padEnd(14)} | LEXEME`;
  console.log(header);
  console.log('-'.repeat(header.length + 20));
  for (const t of tokens) {
    const pos = `${t.line}:${t.column}`.padEnd(10);
    console.log(`${pos} | ${t.type.padEnd(14)} | ${t.text}`);
  }
}

function cmdAst(filePath) {
  const { source, displayPath } = readSource(filePath);
  const parsed = parse(source);

  if (parsed.errors.length > 0) {
    for (const err of parsed.errors) {
      console.error(formatDiagnostic(err, displayPath));
    }
    process.exit(1);
  }

  console.log(JSON.stringify(parsed.ast, null, 2));
}

function cmdBuild(filePath, outPath) {
  const { source, displayPath } = readSource(filePath);
  const parsed = parse(source);

  if (parsed.errors.length > 0) {
    for (const err of parsed.errors) {
      console.error(formatDiagnostic(err, displayPath));
    }
    process.exit(1);
  }

  const report = analyze(parsed.ast);
  if (report.errors.length > 0) {
    for (const err of report.errors) {
      console.error(formatDiagnostic(err, displayPath));
    }
    process.exit(1);
  }

  const html = exportToHtml(parsed.ast);
  const target = outPath
    ? path.resolve(outPath)
    : path.resolve(path.basename(filePath, path.extname(filePath)) + '.html');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, html, 'utf8');
  console.log(`${C.green}Built${C.reset} ${target} (${(html.length / 1024).toFixed(1)} kB)`);
}

async function main() {
  const args = process.argv.slice(2);
  if (args.length === 0 || args.includes('-h') || args.includes('--help')) {
    printHelp();
    return;
  }

  const debug = args.includes('--debug');
  let outPath = null;
  const positional = [];
  for (let i = 0; i < args.length; i++) {
    if (args[i] === '-o' || args[i] === '--out') {
      outPath = args[++i] ?? null;
    } else if (!args[i].startsWith('-')) {
      positional.push(args[i]);
    }
  }
  const [command, filePath] = positional;

  switch (command) {
    case 'play':
      await cmdPlay(filePath, debug);
      break;
    case 'check':
      cmdCheck(filePath);
      break;
    case 'graph':
      cmdGraph(filePath);
      break;
    case 'build':
      cmdBuild(filePath, outPath);
      break;
    case 'tokens':
      cmdTokens(filePath);
      break;
    case 'ast':
      cmdAst(filePath);
      break;
    default:
      console.error(`${C.red}error${C.reset} Unknown command "${command}".`);
      printHelp();
      process.exit(1);
  }
}

main().catch((err) => {
  console.error(`${C.red}runtime error${C.reset} ${err.message}`);
  process.exit(1);
});
