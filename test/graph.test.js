import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parse, buildStoryGraph, toMermaid, exportToHtml } from '../src/index.js';

describe('Weft story graph exporter', () => {
  it('builds structured nodes and edges including conditionals and fallthrough', () => {
    const src = `
      story GraphDemo {
        scene Start {
          ask go;
          if go == "yes" goto Next;
        }
        scene Next {
          end;
        }
      }
    `;
    const { ast } = parse(src);
    const graph = buildStoryGraph(ast);

    assert.equal(graph.storyName, 'GraphDemo');
    assert.equal(graph.nodes.length, 2);
    assert.equal(graph.nodes[0].isEntry, true);
    assert.ok(graph.edges.some((e) => e.from === 'Start' && e.to === 'Next' && e.kind === 'conditional'));
    assert.ok(graph.edges.some((e) => e.from === 'Start' && e.to === 'Next' && e.kind === 'fallthrough'));
    assert.ok(graph.edges.some((e) => e.from === 'Next' && e.to === '__END__'));
  });

  it('exports valid Mermaid flowchart syntax', () => {
    const src = `
      story Simple {
        scene Intro {
          goto Finale;
        }
        scene Finale {
          end;
        }
      }
    `;
    const { ast } = parse(src);
    const mmd = toMermaid(ast);

    assert.ok(mmd.startsWith('flowchart TD'));
    assert.ok(mmd.includes('Intro(["▶ Intro"])'));
    assert.ok(mmd.includes('Intro --> Finale'));
    assert.ok(mmd.includes('Finale -->|"end"| __END__'));
  });

  it('exports choice edges, activeScene styling, and standalone HTML', () => {
    const src = `
      story ChoiceGraph {
        scene Hub {
          choice "Where?" {
            "North" -> North;
            "Quit" -> { end; }
          }
        }
        scene North { end; }
      }
    `;
    const { ast } = parse(src);
    const mmd = toMermaid(ast, { activeScene: 'Hub' });
    assert.ok(mmd.includes('Hub -->|"North"| North'));
    assert.ok(mmd.includes('class Hub weftActive'));

    const html = exportToHtml(ast);
    assert.ok(html.startsWith('<!doctype html>'));
    assert.ok(html.includes('ChoiceGraph'));
    assert.ok(html.includes('const AST = '));
    assert.ok(html.includes("font-family: 'Public Sans'"));
    assert.ok(html.includes("font-family: 'JetBrains Mono'"));
    assert.ok(html.includes('data:font/woff2;base64,'));
    assert.ok(html.includes('data-theme="light"'));
    assert.ok(html.includes('[data-theme="dark"]'));
    assert.ok(html.includes('https://github.com/m4tiasnt/weft'));
    assert.ok(html.includes('https://m4tiasnt.github.io/weft/'));

    const darkEsHtml = exportToHtml(ast, { theme: 'dark', lang: 'es' });
    assert.ok(darkEsHtml.includes('<html lang="es" data-theme="dark">'));
  });
});
