const INTERPOLATION_RE = /\{([a-zA-Z_][a-zA-Z0-9_]*)\}/g;

const BUILTINS = {
  random: { minArgs: 2, maxArgs: 2 },
  len: { minArgs: 1, maxArgs: 1 },
  lower: { minArgs: 1, maxArgs: 1 },
  upper: { minArgs: 1, maxArgs: 1 },
};

function extractInterpolatedVars(str) {
  const vars = [];
  for (const match of str.matchAll(INTERPOLATION_RE)) {
    vars.push(match[1]);
  }
  return vars;
}

function collectExprVars(node, bucket, diagnostics) {
  if (!node) return;
  switch (node.type) {
    case 'Var':
      bucket.push({ name: node.name, loc: node.loc });
      break;
    case 'String':
      for (const name of extractInterpolatedVars(node.value)) {
        bucket.push({ name, loc: node.loc });
      }
      break;
    case 'Binary':
    case 'Compare':
    case 'Logical':
      collectExprVars(node.left, bucket, diagnostics);
      collectExprVars(node.right, bucket, diagnostics);
      break;
    case 'Unary':
    case 'Not':
      collectExprVars(node.operand, bucket, diagnostics);
      break;
    case 'Truthy':
      collectExprVars(node.expr, bucket, diagnostics);
      break;
    case 'List':
      for (const el of node.elements) {
        collectExprVars(el, bucket, diagnostics);
      }
      break;
    case 'Call': {
      const spec = BUILTINS[node.callee];
      if (!spec) {
        diagnostics.push({
          severity: 'error',
          phase: 'semantic',
          code: 'E004',
          line: node.loc.line,
          column: node.loc.column,
          message: `Unknown built-in function "${node.callee}". Available: ${Object.keys(BUILTINS).join(', ')}.`,
        });
      } else if (node.args.length < spec.minArgs || node.args.length > spec.maxArgs) {
        diagnostics.push({
          severity: 'error',
          phase: 'semantic',
          code: 'E004',
          line: node.loc.line,
          column: node.loc.column,
          message: `Function "${node.callee}" expects ${spec.minArgs} argument(s), got ${node.args.length}.`,
        });
      }
      for (const arg of node.args) {
        collectExprVars(arg, bucket, diagnostics);
      }
      break;
    }
    default:
      break;
  }
}

function alwaysTerminates(statements) {
  for (const stmt of statements) {
    if (stmt.type === 'Goto' || stmt.type === 'End') {
      return true;
    }
    if (
      stmt.type === 'IfBlock' &&
      stmt.alternate &&
      alwaysTerminates(stmt.consequent) &&
      alwaysTerminates(stmt.alternate)
    ) {
      return true;
    }
    if (stmt.type === 'Choice' && stmt.options.length > 0) {
      const hasUnconditional = stmt.options.some((opt) => !opt.condition);
      const allTerminate = stmt.options.every(
        (opt) => opt.target !== null || (opt.body && alwaysTerminates(opt.body))
      );
      if (hasUnconditional && allTerminate) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Runs static semantic analysis on a Weft AST.
 * Returns { diagnostics, errors, warnings, stats }.
 */
export function analyze(ast) {
  const diagnostics = [];
  const sceneMap = new Map();
  const sceneOrder = [];

  if (!ast || ast.scenes.length === 0) {
    diagnostics.push({
      severity: 'error',
      phase: 'semantic',
      code: 'E001',
      line: ast?.loc?.line ?? 1,
      column: ast?.loc?.column ?? 1,
      message: 'Story must contain at least one scene.',
    });
    return {
      diagnostics,
      errors: diagnostics,
      warnings: [],
      stats: { scenes: 0, reachableScenes: 0, variables: [] },
    };
  }

  // Pass 1: register scenes and detect duplicate scene names
  for (const scene of ast.scenes) {
    if (sceneMap.has(scene.name)) {
      diagnostics.push({
        severity: 'error',
        phase: 'semantic',
        code: 'E002',
        line: scene.loc.line,
        column: scene.loc.column,
        message: `Duplicate scene "${scene.name}".`,
      });
    } else {
      sceneMap.set(scene.name, scene);
      sceneOrder.push(scene.name);
    }
  }

  const definedVars = new Map(); // name -> first loc
  const referencedVars = [];
  const adjacency = new Map();
  const scenesWithEnd = new Set();

  for (const name of sceneOrder) {
    adjacency.set(name, new Set());
  }

  function recordDef(name, loc) {
    if (!definedVars.has(name)) {
      definedVars.set(name, loc);
    }
  }

  // Pass 2: inspect statements for targets, dead code, and variable usage
  function inspectBlock(statements, sceneName) {
    let terminated = false;

    for (const stmt of statements) {
      if (terminated) {
        diagnostics.push({
          severity: 'warning',
          phase: 'semantic',
          code: 'W002',
          line: stmt.loc.line,
          column: stmt.loc.column,
          message: `Unreachable statement after control transfer in scene "${sceneName}".`,
        });
        break;
      }

      switch (stmt.type) {
        case 'Show':
          collectExprVars(stmt.expr, referencedVars, diagnostics);
          break;
        case 'Ask':
          recordDef(stmt.variable, stmt.loc);
          if (stmt.prompt) {
            for (const name of extractInterpolatedVars(stmt.prompt)) {
              referencedVars.push({ name, loc: stmt.loc });
            }
          }
          break;
        case 'Set':
          collectExprVars(stmt.expr, referencedVars, diagnostics);
          recordDef(stmt.variable, stmt.loc);
          break;
        case 'Add':
        case 'Remove':
          collectExprVars(stmt.expr, referencedVars, diagnostics);
          referencedVars.push({ name: stmt.variable, loc: stmt.loc });
          break;
        case 'Choice': {
          if (stmt.prompt) {
            for (const name of extractInterpolatedVars(stmt.prompt)) {
              referencedVars.push({ name, loc: stmt.loc });
            }
          }
          let hasUnconditional = false;
          let allOptionsTerminate = stmt.options.length > 0;
          for (const opt of stmt.options) {
            collectExprVars(opt.label, referencedVars, diagnostics);
            if (opt.condition) {
              collectExprVars(opt.condition, referencedVars, diagnostics);
            } else {
              hasUnconditional = true;
            }
            if (opt.target) {
              if (!sceneMap.has(opt.target)) {
                diagnostics.push({
                  severity: 'error',
                  phase: 'semantic',
                  code: 'E003',
                  line: opt.loc.line,
                  column: opt.loc.column,
                  message: `Undefined scene "${opt.target}" in choice option.`,
                });
              } else {
                adjacency.get(sceneName).add(opt.target);
              }
            } else if (opt.body) {
              const optTerminated = inspectBlock(opt.body, sceneName);
              if (!optTerminated) {
                allOptionsTerminate = false;
              }
            }
          }
          if (hasUnconditional && allOptionsTerminate) {
            terminated = true;
          }
          break;
        }
        case 'Goto':
          if (!sceneMap.has(stmt.target)) {
            diagnostics.push({
              severity: 'error',
              phase: 'semantic',
              code: 'E003',
              line: stmt.loc.line,
              column: stmt.loc.column,
              message: `Undefined scene "${stmt.target}" in goto statement.`,
            });
          } else {
            adjacency.get(sceneName).add(stmt.target);
          }
          terminated = true;
          break;
        case 'End':
          scenesWithEnd.add(sceneName);
          terminated = true;
          break;
        case 'IfGoto':
          collectExprVars(stmt.condition, referencedVars, diagnostics);
          if (!sceneMap.has(stmt.target)) {
            diagnostics.push({
              severity: 'error',
              phase: 'semantic',
              code: 'E003',
              line: stmt.loc.line,
              column: stmt.loc.column,
              message: `Undefined scene "${stmt.target}" in conditional goto.`,
            });
          } else {
            adjacency.get(sceneName).add(stmt.target);
          }
          break;
        case 'IfBlock':
          collectExprVars(stmt.condition, referencedVars, diagnostics);
          inspectBlock(stmt.consequent, sceneName);
          if (stmt.alternate) {
            inspectBlock(stmt.alternate, sceneName);
          }
          if (
            stmt.alternate &&
            alwaysTerminates(stmt.consequent) &&
            alwaysTerminates(stmt.alternate)
          ) {
            terminated = true;
          }
          break;
        default:
          break;
      }
    }

    return terminated;
  }

  for (let i = 0; i < sceneOrder.length; i++) {
    const name = sceneOrder[i];
    const scene = sceneMap.get(name);
    const terminated = inspectBlock(scene.body, name);
    // Implicit fallthrough to next scene (or story end if last scene)
    if (!terminated) {
      if (i < sceneOrder.length - 1) {
        adjacency.get(name).add(sceneOrder[i + 1]);
      } else {
        scenesWithEnd.add(name);
      }
    }
  }

  // Pass 3: reachability BFS from entry scene
  const reachable = new Set();
  const queue = [sceneOrder[0]];
  reachable.add(sceneOrder[0]);

  while (queue.length > 0) {
    const current = queue.shift();
    for (const next of adjacency.get(current) || []) {
      if (!reachable.has(next)) {
        reachable.add(next);
        queue.push(next);
      }
    }
  }

  for (const name of sceneOrder) {
    if (!reachable.has(name)) {
      const scene = sceneMap.get(name);
      diagnostics.push({
        severity: 'warning',
        phase: 'semantic',
        code: 'W001',
        line: scene.loc.line,
        column: scene.loc.column,
        message: `Scene "${name}" is unreachable from entry scene "${sceneOrder[0]}".`,
      });
    }
  }

  // Pass 4: warn on variables read without ever being assigned (W003)
  const referencedNames = new Set(referencedVars.map((r) => r.name));
  const warnedVars = new Set();
  for (const ref of referencedVars) {
    if (!definedVars.has(ref.name) && !warnedVars.has(ref.name)) {
      warnedVars.add(ref.name);
      diagnostics.push({
        severity: 'warning',
        phase: 'semantic',
        code: 'W003',
        line: ref.loc.line,
        column: ref.loc.column,
        message: `Variable "${ref.name}" is used but never assigned via "set" or "ask".`,
      });
    }
  }

  // Pass 5: warn on variables assigned but never read (W004)
  for (const [name, loc] of definedVars.entries()) {
    if (!referencedNames.has(name)) {
      diagnostics.push({
        severity: 'warning',
        phase: 'semantic',
        code: 'W004',
        line: loc.line,
        column: loc.column,
        message: `Variable "${name}" is assigned but never used.`,
      });
    }
  }

  // Pass 6: warn if no reachable scene can terminate the story (W005)
  const hasReachableEnd = Array.from(reachable).some((name) => scenesWithEnd.has(name));
  if (!hasReachableEnd && diagnostics.every((d) => d.severity !== 'error')) {
    diagnostics.push({
      severity: 'warning',
      phase: 'semantic',
      code: 'W005',
      line: ast.loc?.line ?? 1,
      column: ast.loc?.column ?? 1,
      message: `Story "${ast.name}" has no reachable ending (possible infinite loop).`,
    });
  }

  const errors = diagnostics.filter((d) => d.severity === 'error');
  const warnings = diagnostics.filter((d) => d.severity === 'warning');

  return {
    diagnostics,
    errors,
    warnings,
    stats: {
      scenes: sceneOrder.length,
      reachableScenes: reachable.size,
      variables: Array.from(definedVars.keys()),
    },
  };
}
