import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import { parse, analyze } from '../src/index.js';

describe('Weft static semantic analyzer', () => {
  it('passes a clean story with zero errors and warnings', () => {
    const src = `
      story Clean {
        scene A {
          set score = 10;
          show "Score: {score}";
          goto B;
        }
        scene B {
          end;
        }
      }
    `;
    const { ast } = parse(src);
    const report = analyze(ast);
    assert.equal(report.errors.length, 0);
    assert.equal(report.warnings.length, 0);
    assert.equal(report.stats.scenes, 2);
    assert.equal(report.stats.reachableScenes, 2);
  });

  it('flags empty story (E001)', () => {
    const { ast } = parse('story Empty {}');
    const report = analyze(ast);
    assert.ok(report.errors.some((e) => e.code === 'E001'));
  });

  it('flags duplicate scene names (E002)', () => {
    const src = `
      story Dup {
        scene Start { end; }
        scene Start { end; }
      }
    `;
    const { ast } = parse(src);
    const report = analyze(ast);
    assert.ok(report.errors.some((e) => e.code === 'E002'));
  });

  it('flags undefined scene targets (E003)', () => {
    const src = `
      story Missing {
        scene Start {
          set x = 1;
          if x == 1 goto Nowhere;
          goto AlsoMissing;
        }
      }
    `;
    const { ast } = parse(src);
    const report = analyze(ast);
    assert.equal(report.errors.filter((e) => e.code === 'E003').length, 2);
  });

  it('warns on unreachable scenes (W001), dead code (W002), and unassigned variables (W003)', () => {
    const src = `
      story Warnings {
        scene Start {
          show "Hi {ghost}";
          end;
          show "dead";
        }
        scene Orphan {
          end;
        }
      }
    `;
    const { ast } = parse(src);
    const report = analyze(ast);
    assert.equal(report.errors.length, 0);
    assert.ok(report.warnings.some((w) => w.code === 'W001'));
    assert.ok(report.warnings.some((w) => w.code === 'W002'));
    assert.ok(report.warnings.some((w) => w.code === 'W003'));
  });

  it('tracks implicit fallthrough as reachable', () => {
    const src = `
      story Fallthrough {
        scene First {
          show "Step 1";
        }
        scene Second {
          show "Step 2";
          end;
        }
      }
    `;
    const { ast } = parse(src);
    const report = analyze(ast);
    assert.equal(report.errors.length, 0);
    assert.equal(report.warnings.length, 0);
    assert.equal(report.stats.reachableScenes, 2);
  });

  it('flags unknown built-ins (E004), unused variables (W004), and no reachable ending (W005)', () => {
    const badCall = parse(`
      story BadCall {
        scene Start {
          set x = nope(1);
          show x;
          end;
        }
      }
    `);
    const callReport = analyze(badCall.ast);
    assert.ok(callReport.errors.some((e) => e.code === 'E004'));

    const unusedAndLoop = parse(`
      story LoopAndUnused {
        scene A {
          set unused_var = 42;
          goto B;
        }
        scene B {
          goto A;
        }
      }
    `);
    const warnReport = analyze(unusedAndLoop.ast);
    assert.equal(warnReport.errors.length, 0);
    assert.ok(warnReport.warnings.some((w) => w.code === 'W004'));
    assert.ok(warnReport.warnings.some((w) => w.code === 'W005'));
  });

  it('validates choice targets and choice termination', () => {
    const src = `
      story ChoiceCheck {
        scene Start {
          choice "Go?" {
            "Yes" -> Missing;
            "No" -> Done;
          }
          show "dead";
        }
        scene Done { end; }
      }
    `;
    const { ast } = parse(src);
    const report = analyze(ast);
    assert.ok(report.errors.some((e) => e.code === 'E003'));
    assert.ok(report.warnings.some((w) => w.code === 'W002'));
  });
});
