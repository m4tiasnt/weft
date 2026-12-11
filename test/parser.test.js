import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { tokenize, parse } from '../src/index.js';

describe('Weft lexer & parser', () => {
  it('tokenizes keywords, literals, and ignores comments', () => {
    const src = `
      // single-line comment
      story Demo {
        /* multi-line
           comment */
        scene Start {
          set x = 42;
          show "Hello \\"world\\"";
          end;
        }
      }
    `;
    const { tokens, errors } = tokenize(src);
    assert.equal(errors.length, 0);
    assert.equal(tokens[0].type, 'STORY');
    assert.equal(tokens[1].text, 'Demo');
    assert.ok(tokens.some((t) => t.type === 'NUMBER' && t.text === '42'));
    assert.ok(tokens.some((t) => t.type === 'STRING'));
  });

  it('parses arithmetic precedence and boolean conditions', () => {
    const src = `
      story MathTest {
        scene Main {
          set total = 2 + 3 * 4;
          if total == 14 and not false {
            show "ok";
          } else {
            show "bad";
          }
          end;
        }
      }
    `;
    const { ast, errors } = parse(src);
    assert.equal(errors.length, 0);
    assert.equal(ast.name, 'MathTest');
    assert.equal(ast.scenes.length, 1);

    const setStmt = ast.scenes[0].body[0];
    assert.equal(setStmt.type, 'Set');
    assert.equal(setStmt.expr.type, 'Binary');
    assert.equal(setStmt.expr.op, '+');
    assert.equal(setStmt.expr.right.op, '*');

    const ifStmt = ast.scenes[0].body[1];
    assert.equal(ifStmt.type, 'IfBlock');
    assert.equal(ifStmt.condition.type, 'Logical');
    assert.equal(ifStmt.condition.op, 'and');
    assert.equal(ifStmt.alternate.length, 1);
  });

  it('reports syntax errors with line and column numbers', () => {
    const src = `
      story BadSyntax {
        scene Start {
          show "missing semicolon"
        }
      }
    `;
    const { ast, errors } = parse(src);
    assert.equal(ast, null);
    assert.ok(errors.length > 0);
    assert.equal(errors[0].phase, 'parser');
    assert.ok(errors[0].line >= 4);
  });

  it('rejects trailing tokens after story block', () => {
    const src = `
      story Trailing {
        scene Start { end; }
      }
      unexpected_token
    `;
    const { errors } = parse(src);
    assert.ok(errors.length > 0);
  });

  it('enforces standard precedence for unary minus and not/and/or', () => {
    const src = `
      story Prec {
        scene Main {
          set n = -2 + 3;
          if true or false and false { show "or-and"; }
          if not false and true { show "not-and"; }
          end;
        }
      }
    `;
    const { ast, errors } = parse(src);
    assert.equal(errors.length, 0);

    const setStmt = ast.scenes[0].body[0];
    assert.equal(setStmt.expr.type, 'Binary');
    assert.equal(setStmt.expr.op, '+');
    assert.equal(setStmt.expr.left.type, 'Unary');

    const orAnd = ast.scenes[0].body[1].condition;
    assert.equal(orAnd.type, 'Logical');
    assert.equal(orAnd.op, 'or');
    assert.equal(orAnd.right.type, 'Logical');
    assert.equal(orAnd.right.op, 'and');

    const notAnd = ast.scenes[0].body[2].condition;
    assert.equal(notAnd.type, 'Logical');
    assert.equal(notAnd.op, 'and');
    assert.equal(notAnd.left.type, 'Not');
  });

  it('parses else if chains', () => {
    const src = `
      story ElseIf {
        scene Main {
          set x = 2;
          if x == 1 {
            show "one";
          } else if x == 2 {
            show "two";
          } else {
            show "other";
          }
          end;
        }
      }
    `;
    const { ast, errors } = parse(src);
    assert.equal(errors.length, 0);
    const ifStmt = ast.scenes[0].body[1];
    assert.equal(ifStmt.type, 'IfBlock');
    assert.equal(ifStmt.alternate.length, 1);
    assert.equal(ifStmt.alternate[0].type, 'IfBlock');
    assert.equal(ifStmt.alternate[0].alternate.length, 1);
  });

  it('parses choice blocks, lists, add/remove, has, and built-in calls', () => {
    const src = `
      story V2 {
        scene Start {
          set inv = ["torch"];
          add "key" to inv;
          remove "torch" from inv;
          set roll = random(1, 6) % 2;
          choice "Pick one" {
            "Use key" if inv has "key" and len(inv) == 1 -> EndScene;
            "Stay" -> {
              show lower("OK");
              goto EndScene;
            }
          }
        }
        scene EndScene {
          end;
        }
      }
    `;
    const { ast, errors } = parse(src);
    assert.equal(errors.length, 0);
    const body = ast.scenes[0].body;
    assert.equal(body[0].expr.type, 'List');
    assert.equal(body[1].type, 'Add');
    assert.equal(body[2].type, 'Remove');
    assert.equal(body[3].expr.op, '%');
    assert.equal(body[3].expr.left.type, 'Call');
    assert.equal(body[3].expr.left.callee, 'random');
    assert.equal(body[4].type, 'Choice');
    assert.equal(body[4].options.length, 2);
    assert.equal(body[4].options[0].target, 'EndScene');
    assert.ok(body[4].options[1].body);
  });
});
