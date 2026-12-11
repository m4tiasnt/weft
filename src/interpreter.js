const INTERPOLATION_RE = /\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;

export class RuntimeError extends Error {
  constructor(message, loc = null) {
    super(message);
    this.name = 'WeftRuntimeError';
    this.loc = loc;
  }
}

function cloneValue(val) {
  if (Array.isArray(val)) return val.map(cloneValue);
  return val;
}

function cloneEnv(env) {
  const copy = new Map();
  for (const [k, v] of env.entries()) {
    copy.set(k, cloneValue(v));
  }
  return copy;
}

function formatValue(val) {
  if (val === null || val === undefined) return '';
  if (Array.isArray(val)) return val.length === 0 ? 'empty' : val.map(formatValue).join(', ');
  return String(val);
}

function interpolate(text, env) {
  return text.replace(INTERPOLATION_RE, (full, name) => {
    if (!env.has(name)) return full;
    return formatValue(env.get(name));
  });
}

function coerceInput(raw) {
  const trimmed = String(raw).trim();
  if (trimmed === 'true') return true;
  if (trimmed === 'false') return false;
  if (trimmed !== '' && !Number.isNaN(Number(trimmed))) {
    return Number(trimmed);
  }
  return trimmed;
}

function looseEqual(a, b) {
  if (a === b) return true;
  if (a == null || b == null) return false;
  if (Array.isArray(a) && Array.isArray(b)) {
    return a.length === b.length && a.every((item, i) => looseEqual(item, b[i]));
  }
  if (typeof a === 'string' && typeof b === 'string') {
    return a.toLowerCase() === b.toLowerCase();
  }
  return String(a) === String(b);
}

function toNumber(val, op, loc) {
  if (typeof val === 'number' && !Number.isNaN(val)) return val;
  if (typeof val === 'string' && val.trim() !== '' && !Number.isNaN(Number(val))) {
    return Number(val);
  }
  const display = val === undefined ? 'undefined' : JSON.stringify(val);
  throw new RuntimeError(`Expected a number for "${op}", got ${display}.`, loc);
}

function evalCall(node, env, rng) {
  const args = node.args.map((a) => evalExpr(a, env, rng));
  switch (node.callee) {
    case 'random': {
      if (args.length !== 2) {
        throw new RuntimeError(`random(min, max) expects 2 arguments, got ${args.length}.`, node.loc);
      }
      const min = Math.ceil(toNumber(args[0], 'random', node.loc));
      const max = Math.floor(toNumber(args[1], 'random', node.loc));
      if (max < min) {
        throw new RuntimeError(`random(min, max) requires min <= max (got ${min}..${max}).`, node.loc);
      }
      return Math.floor(rng() * (max - min + 1)) + min;
    }
    case 'len': {
      if (args.length !== 1) {
        throw new RuntimeError(`len(x) expects 1 argument, got ${args.length}.`, node.loc);
      }
      const target = args[0];
      if (Array.isArray(target) || typeof target === 'string') {
        return target.length;
      }
      throw new RuntimeError(`len() expects a list or string.`, node.loc);
    }
    case 'lower': {
      if (args.length !== 1) {
        throw new RuntimeError(`lower(s) expects 1 argument, got ${args.length}.`, node.loc);
      }
      return formatValue(args[0]).toLowerCase();
    }
    case 'upper': {
      if (args.length !== 1) {
        throw new RuntimeError(`upper(s) expects 1 argument, got ${args.length}.`, node.loc);
      }
      return formatValue(args[0]).toUpperCase();
    }
    default:
      throw new RuntimeError(`Unknown built-in function "${node.callee}".`, node.loc);
  }
}

function evalExpr(node, env, rng) {
  switch (node.type) {
    case 'Number':
      return node.value;
    case 'Boolean':
      return node.value;
    case 'String':
      return interpolate(node.value, env);
    case 'Var':
      return env.has(node.name) ? env.get(node.name) : undefined;
    case 'List':
      return node.elements.map((el) => evalExpr(el, env, rng));
    case 'Call':
      return evalCall(node, env, rng);
    case 'Unary': {
      const val = evalExpr(node.operand, env, rng);
      if (node.op === '-') return -toNumber(val, '-', node.loc);
      return val;
    }
    case 'Binary': {
      const left = evalExpr(node.left, env, rng);
      const right = evalExpr(node.right, env, rng);
      switch (node.op) {
        case '+':
          if (typeof left === 'string' || typeof right === 'string') {
            return formatValue(left) + formatValue(right);
          }
          return toNumber(left, '+', node.loc) + toNumber(right, '+', node.loc);
        case '-':
          return toNumber(left, '-', node.loc) - toNumber(right, '-', node.loc);
        case '*':
          return toNumber(left, '*', node.loc) * toNumber(right, '*', node.loc);
        case '/': {
          const divisor = toNumber(right, '/', node.loc);
          if (divisor === 0) {
            throw new RuntimeError('Division by zero.', node.loc);
          }
          return toNumber(left, '/', node.loc) / divisor;
        }
        case '%': {
          const divisor = toNumber(right, '%', node.loc);
          if (divisor === 0) {
            throw new RuntimeError('Modulo by zero.', node.loc);
          }
          return toNumber(left, '%', node.loc) % divisor;
        }
        default:
          throw new RuntimeError(`Unknown operator "${node.op}".`, node.loc);
      }
    }
    default:
      throw new RuntimeError(`Unknown expression node "${node.type}".`, node.loc);
  }
}

function evalCondition(node, env, rng) {
  switch (node.type) {
    case 'Logical':
      if (node.op === 'and') {
        return evalCondition(node.left, env, rng) && evalCondition(node.right, env, rng);
      }
      if (node.op === 'or') {
        return evalCondition(node.left, env, rng) || evalCondition(node.right, env, rng);
      }
      return false;
    case 'Not':
      return !evalCondition(node.operand, env, rng);
    case 'Truthy': {
      const val = evalExpr(node.expr, env, rng);
      if (Array.isArray(val)) return val.length > 0;
      return Boolean(val);
    }
    case 'Compare': {
      const left = evalExpr(node.left, env, rng);
      const right = evalExpr(node.right, env, rng);
      switch (node.op) {
        case '==':
          return looseEqual(left, right);
        case '!=':
          return !looseEqual(left, right);
        case 'has':
          if (Array.isArray(left)) {
            return left.some((item) => looseEqual(item, right));
          }
          if (typeof left === 'string') {
            return left.toLowerCase().includes(formatValue(right).toLowerCase());
          }
          throw new RuntimeError(`"has" requires a list or string on the left side.`, node.loc);
        case '<':
          return toNumber(left, '<', node.loc) < toNumber(right, '<', node.loc);
        case '<=':
          return toNumber(left, '<=', node.loc) <= toNumber(right, '<=', node.loc);
        case '>':
          return toNumber(left, '>', node.loc) > toNumber(right, '>', node.loc);
        case '>=':
          return toNumber(left, '>=', node.loc) >= toNumber(right, '>=', node.loc);
        default:
          throw new RuntimeError(`Unknown comparison "${node.op}".`, node.loc);
      }
    }
    default:
      throw new RuntimeError(`Unknown condition node "${node.type}".`, node.loc);
  }
}

/**
 * Executes a Weft AST using a loop-based state machine (safe for story loops).
 *
 * @param {object} ast - Parsed Story AST
 * @param {object} io - { show(text), ask(prompt, varName), choose?(prompt, options), debug?(msg), onScene?(name, env), onVarChange?(name, val, env), onStep?(stmt, scene, env) }
 * @param {object} [options] - { debug?: boolean, maxSteps?: number, signal?: AbortSignal, rng?: () => number, initialScene?: string, initialVars?: Record<string, any> }
 */
export async function runStory(ast, io, options = {}) {
  const {
    debug = false,
    maxSteps = 5000,
    signal = null,
    rng = Math.random,
    initialScene = null,
    initialVars = null,
  } = options;

  const log = (msg) => {
    if (debug && io.debug) {
      io.debug(msg);
    }
  };

  if (!ast || ast.scenes.length === 0) {
    throw new RuntimeError('Cannot run an empty story.');
  }

  const sceneMap = new Map();
  const sceneOrder = [];
  for (const scene of ast.scenes) {
    if (!sceneMap.has(scene.name)) {
      sceneMap.set(scene.name, scene);
      sceneOrder.push(scene.name);
    }
  }

  const env = new Map();
  if (initialVars) {
    for (const [k, v] of Object.entries(initialVars)) {
      env.set(k, cloneValue(v));
    }
  }

  let currentScene = initialScene ?? sceneOrder[0];
  let steps = 0;

  function notifyVar(name, value) {
    if (io.onVarChange) {
      io.onVarChange(name, cloneValue(value), cloneEnv(env));
    }
  }

  async function selectOption(promptText, available) {
    const labels = available.map((o) => o.label);
    if (io.choose) {
      const idx = await io.choose(promptText, labels);
      if (signal?.aborted) return -1;
      if (typeof idx === 'number' && idx >= 0 && idx < available.length) {
        return idx;
      }
      throw new RuntimeError(`Invalid choice index "${idx}".`);
    }

    // Fallback when host only implements show/ask
    for (let i = 0; i < labels.length; i++) {
      io.show(`${i + 1}. ${labels[i]}`);
    }
    while (true) {
      const raw = await io.ask(promptText, 'choice');
      if (signal?.aborted) return -1;
      const trimmed = String(raw).trim();
      const num = Number(trimmed);
      if (Number.isInteger(num) && num >= 1 && num <= available.length) {
        return num - 1;
      }
      // Also allow matching by option label text (case-insensitive)
      const byLabel = labels.findIndex((l) => l.toLowerCase() === trimmed.toLowerCase());
      if (byLabel !== -1) {
        return byLabel;
      }
      io.show(`Please choose a number between 1 and ${available.length}.`);
    }
  }

  async function execBlock(statements) {
    for (const stmt of statements) {
      if (signal?.aborted) {
        return { action: 'abort' };
      }

      if (++steps > maxSteps) {
        throw new RuntimeError(
          `Execution exceeded ${maxSteps} steps (possible infinite loop).`,
          stmt.loc
        );
      }

      if (io.onStep) {
        io.onStep(stmt, currentScene, cloneEnv(env));
      }

      switch (stmt.type) {
        case 'Show': {
          const val = evalExpr(stmt.expr, env, rng);
          io.show(formatValue(val));
          break;
        }
        case 'Ask': {
          const promptText = stmt.prompt
            ? interpolate(stmt.prompt, env)
            : `Enter ${stmt.variable}:`;
          const raw = await io.ask(promptText, stmt.variable);
          if (signal?.aborted) {
            return { action: 'abort' };
          }
          const value = coerceInput(raw);
          env.set(stmt.variable, value);
          log(`ask ${stmt.variable} = ${JSON.stringify(value)}`);
          notifyVar(stmt.variable, value);
          break;
        }
        case 'Set': {
          const value = evalExpr(stmt.expr, env, rng);
          env.set(stmt.variable, value);
          log(`set ${stmt.variable} = ${JSON.stringify(value)}`);
          notifyVar(stmt.variable, value);
          break;
        }
        case 'Add': {
          const list = env.get(stmt.variable);
          if (!Array.isArray(list)) {
            throw new RuntimeError(
              `Cannot add to "${stmt.variable}" because it is not a list.`,
              stmt.loc
            );
          }
          const item = evalExpr(stmt.expr, env, rng);
          list.push(item);
          log(`add ${JSON.stringify(item)} to ${stmt.variable}`);
          notifyVar(stmt.variable, list);
          break;
        }
        case 'Remove': {
          const list = env.get(stmt.variable);
          if (!Array.isArray(list)) {
            throw new RuntimeError(
              `Cannot remove from "${stmt.variable}" because it is not a list.`,
              stmt.loc
            );
          }
          const item = evalExpr(stmt.expr, env, rng);
          const idx = list.findIndex((el) => looseEqual(el, item));
          if (idx !== -1) {
            list.splice(idx, 1);
          }
          log(`remove ${JSON.stringify(item)} from ${stmt.variable}`);
          notifyVar(stmt.variable, list);
          break;
        }
        case 'Choice': {
          const available = [];
          for (const opt of stmt.options) {
            if (!opt.condition || evalCondition(opt.condition, env, rng)) {
              available.push({
                label: formatValue(evalExpr(opt.label, env, rng)),
                option: opt,
              });
            }
          }
          if (available.length === 0) {
            log('choice had no available options; continuing');
            break;
          }
          const promptText = stmt.prompt
            ? interpolate(stmt.prompt, env)
            : 'Choose an option:';
          const chosenIdx = await selectOption(promptText, available);
          if (signal?.aborted || chosenIdx < 0) {
            return { action: 'abort' };
          }
          const chosen = available[chosenIdx];
          log(`choice -> "${chosen.label}"`);
          if (chosen.option.target) {
            return { action: 'goto', target: chosen.option.target, loc: chosen.option.loc };
          }
          if (chosen.option.body) {
            const res = await execBlock(chosen.option.body);
            if (res.action !== 'continue') return res;
          }
          break;
        }
        case 'Goto': {
          log(`goto ${stmt.target}`);
          return { action: 'goto', target: stmt.target, loc: stmt.loc };
        }
        case 'End': {
          log('end');
          return { action: 'end' };
        }
        case 'IfGoto': {
          const passed = evalCondition(stmt.condition, env, rng);
          log(`if -> ${passed} (target: ${stmt.target})`);
          if (passed) {
            return { action: 'goto', target: stmt.target, loc: stmt.loc };
          }
          break;
        }
        case 'IfBlock': {
          const passed = evalCondition(stmt.condition, env, rng);
          log(`if block -> ${passed}`);
          if (passed) {
            const res = await execBlock(stmt.consequent);
            if (res.action !== 'continue') return res;
          } else if (stmt.alternate) {
            const res = await execBlock(stmt.alternate);
            if (res.action !== 'continue') return res;
          }
          break;
        }
        default:
          throw new RuntimeError(`Unknown statement "${stmt.type}".`, stmt.loc);
      }
    }

    return { action: 'continue' };
  }

  log(`Starting story "${ast.name}"`);

  while (currentScene !== null) {
    if (signal?.aborted) break;

    const scene = sceneMap.get(currentScene);
    if (!scene) {
      throw new RuntimeError(`Undefined scene "${currentScene}".`);
    }

    log(`Entering scene "${currentScene}"`);
    if (io.onScene) {
      io.onScene(currentScene, cloneEnv(env));
    }

    const result = await execBlock(scene.body);

    if (result.action === 'end' || result.action === 'abort') {
      break;
    }

    if (result.action === 'goto') {
      if (!sceneMap.has(result.target)) {
        throw new RuntimeError(`Undefined scene "${result.target}".`, result.loc);
      }
      currentScene = result.target;
      continue;
    }

    // Fallthrough to next scene in declaration order
    const idx = sceneOrder.indexOf(currentScene);
    if (idx !== -1 && idx < sceneOrder.length - 1) {
      currentScene = sceneOrder[idx + 1];
      log(`Fallthrough -> "${currentScene}"`);
    } else {
      currentScene = null;
      log('Story finished (end of scenes)');
    }
  }

  return {
    variables: Object.fromEntries(cloneEnv(env)),
    steps,
  };
}
