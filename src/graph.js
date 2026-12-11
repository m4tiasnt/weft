function formatExpr(node) {
  switch (node.type) {
    case 'Number':
    case 'Boolean':
      return String(node.value);
    case 'String':
      return `"${node.value}"`;
    case 'Var':
      return node.name;
    case 'List':
      return `[${node.elements.map(formatExpr).join(', ')}]`;
    case 'Call':
      return `${node.callee}(${node.args.map(formatExpr).join(', ')})`;
    case 'Unary':
      return `${node.op}${formatExpr(node.operand)}`;
    case 'Binary':
      return `${formatExpr(node.left)} ${node.op} ${formatExpr(node.right)}`;
    default:
      return '?';
  }
}

function formatCondition(node) {
  switch (node.type) {
    case 'Logical':
      return `${formatCondition(node.left)} ${node.op} ${formatCondition(node.right)}`;
    case 'Not':
      return `not ${formatCondition(node.operand)}`;
    case 'Truthy':
      return formatExpr(node.expr);
    case 'Compare':
      return `${formatExpr(node.left)} ${node.op} ${formatExpr(node.right)}`;
    default:
      return '?';
  }
}

function formatChoiceLabel(opt) {
  const base = opt.label.type === 'String' ? opt.label.value : formatExpr(opt.label);
  const short = base.length > 36 ? `${base.slice(0, 33)}...` : base;
  if (opt.condition) {
    return `${short} [${formatCondition(opt.condition)}]`;
  }
  return short;
}

function escapeMermaidLabel(str) {
  return str.replace(/"/g, "'").replace(/\|/g, '/');
}

function alwaysTerminates(statements) {
  for (const stmt of statements) {
    if (stmt.type === 'Goto' || stmt.type === 'End') return true;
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
      if (hasUnconditional && allTerminate) return true;
    }
  }
  return false;
}

/**
 * Extracts a structured directed graph from a Weft AST.
 */
export function buildStoryGraph(ast) {
  const nodes = [];
  const edges = [];
  const uniqueScenes = [];
  const sceneSet = new Set();
  for (const scene of ast.scenes) {
    if (!sceneSet.has(scene.name)) {
      sceneSet.add(scene.name);
      uniqueScenes.push(scene);
    }
  }
  const sceneOrder = uniqueScenes.map((s) => s.name);

  function collectEdges(statements, fromScene, condPrefix = null) {
    for (const stmt of statements) {
      if (stmt.type === 'Goto') {
        edges.push({
          from: fromScene,
          to: stmt.target,
          label: condPrefix || '',
          kind: condPrefix ? 'conditional' : 'goto',
          valid: sceneSet.has(stmt.target),
        });
        return;
      }
      if (stmt.type === 'End') {
        edges.push({
          from: fromScene,
          to: '__END__',
          label: condPrefix || 'end',
          kind: 'end',
          valid: true,
        });
        return;
      }
      if (stmt.type === 'IfGoto') {
        const condText = formatCondition(stmt.condition);
        const label = condPrefix ? `${condPrefix} & ${condText}` : condText;
        edges.push({
          from: fromScene,
          to: stmt.target,
          label,
          kind: 'conditional',
          valid: sceneSet.has(stmt.target),
        });
      }
      if (stmt.type === 'IfBlock') {
        const condText = formatCondition(stmt.condition);
        collectEdges(
          stmt.consequent,
          fromScene,
          condPrefix ? `${condPrefix} & ${condText}` : condText
        );
        if (stmt.alternate) {
          collectEdges(
            stmt.alternate,
            fromScene,
            condPrefix ? `${condPrefix} & else` : `else`
          );
        }
      }
      if (stmt.type === 'Choice') {
        for (const opt of stmt.options) {
          const optLabel = formatChoiceLabel(opt);
          const label = condPrefix ? `${condPrefix} & ${optLabel}` : optLabel;
          if (opt.target) {
            edges.push({
              from: fromScene,
              to: opt.target,
              label,
              kind: 'choice',
              valid: sceneSet.has(opt.target),
            });
          } else if (opt.body) {
            collectEdges(opt.body, fromScene, label);
          }
        }
        if (alwaysTerminates([stmt])) {
          return;
        }
      }
    }
  }

  for (let i = 0; i < uniqueScenes.length; i++) {
    const scene = uniqueScenes[i];
    const hasEnd = scene.body.some((s) => s.type === 'End');
    const isLast = i === uniqueScenes.length - 1;
    const terminated = alwaysTerminates(scene.body);

    nodes.push({
      id: scene.name,
      isEntry: i === 0,
      isTerminal: hasEnd || (isLast && !terminated),
    });

    collectEdges(scene.body, scene.name);

    if (!terminated) {
      if (!isLast) {
        edges.push({
          from: scene.name,
          to: sceneOrder[i + 1],
          label: 'next',
          kind: 'fallthrough',
          valid: true,
        });
      } else {
        edges.push({
          from: scene.name,
          to: '__END__',
          label: '',
          kind: 'end',
          valid: true,
        });
      }
    }
  }

  return {
    storyName: ast.name,
    nodes,
    edges,
  };
}

/**
 * Exports a Weft AST as a Mermaid flowchart diagram.
 * @param {object} ast
 * @param {object} [options] - { activeScene?: string }
 */
export function toMermaid(ast, options = {}) {
  const { activeScene = null } = options;
  const graph = buildStoryGraph(ast);
  const lines = ['flowchart TD'];

  const hasEndNode = graph.edges.some((e) => e.to === '__END__');

  for (const node of graph.nodes) {
    if (node.isEntry) {
      lines.push(`    ${node.id}(["▶ ${node.id}"])`);
    } else {
      lines.push(`    ${node.id}["${node.id}"]`);
    }
  }

  if (hasEndNode) {
    lines.push('    __END__(("End"))');
  }

  for (const edge of graph.edges) {
    if (!edge.valid) continue;
    const arrow = edge.kind === 'fallthrough' ? '-.->' : '-->';
    if (edge.label) {
      const safe = escapeMermaidLabel(edge.label);
      lines.push(`    ${edge.from} ${arrow}|"${safe}"| ${edge.to}`);
    } else {
      lines.push(`    ${edge.from} ${arrow} ${edge.to}`);
    }
  }

  if (activeScene && graph.nodes.some((n) => n.id === activeScene)) {
    lines.push('    classDef weftActive fill:#38bdf8,stroke:#0284c7,stroke-width:3px,color:#0f172a');
    lines.push(`    class ${activeScene} weftActive`);
  }

  return lines.join('\n');
}
