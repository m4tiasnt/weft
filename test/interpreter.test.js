import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parse, runStory, RuntimeError } from '../src/index.js';

function createMockIO(answers = []) {
  const queue = [...answers];
  const output = [];
  const scenes = [];
  return {
    output,
    scenes,
    io: {
      show: (text) => output.push(text),
      ask: async () => (queue.length > 0 ? queue.shift() : ''),
      onScene: (name) => scenes.push(name),
    },
  };
}

describe('Weft interpreter', () => {
  it('runs a full scripted playthrough of village_quest.weft to Victory', async () => {
    const src = fs.readFileSync(new URL('../examples/village_quest.weft', import.meta.url), 'utf8');
    const { ast, errors } = parse(src);
    assert.equal(errors.length, 0);

    // Path: Hero "Ada" -> Blacksmith (3) -> buy sword (1) -> Forest (2) -> Victory (+50g = 53g)
    const { io, output, scenes } = createMockIO(['Ada', '3', '1', '2']);
    const result = await runStory(ast, io);

    assert.deepEqual(scenes, ['Intro', 'Square', 'Blacksmith', 'Square', 'Forest', 'Victory']);
    assert.equal(result.variables.hero, 'Ada');
    assert.deepEqual(result.variables.inv, ['iron sword']);
    assert.equal(result.variables.gold, 53);
    assert.ok(output.some((line) => line.includes('Bag: empty')));
    assert.ok(output.some((line) => line.includes('Legend spreads across Oakhaven of Ada')));
  });

  it('runs haunted_manor.weft to escape ending', async () => {
    const src = fs.readFileSync(new URL('../examples/haunted_manor.weft', import.meta.url), 'utf8');
    const { ast } = parse(src);

    // Library (1) -> get key (-3 HP = 7) -> Vault (2) -> escape
    const { io, output } = createMockIO(['1', '2']);
    const result = await runStory(ast, io);

    assert.equal(result.variables.has_key, true);
    assert.equal(result.variables.hp, 7);
    assert.ok(output.some((line) => line.includes('escape into the moonlit night with 7 HP')));
  });

  it('guards against infinite loops using maxSteps', async () => {
    const src = `
      story Loop {
        scene Forever {
          goto Forever;
        }
      }
    `;
    const { ast } = parse(src);
    const { io } = createMockIO();

    await assert.rejects(
      () => runStory(ast, io, { maxSteps: 50 }),
      (err) => err instanceof RuntimeError && err.message.includes('infinite loop')
    );
  });

  it('throws RuntimeError on division by zero', async () => {
    const src = `
      story DivZero {
        scene Start {
          set x = 10 / 0;
          end;
        }
      }
    `;
    const { ast } = parse(src);
    const { io } = createMockIO();

    await assert.rejects(
      () => runStory(ast, io),
      (err) => err instanceof RuntimeError && err.message.includes('Division by zero')
    );
  });

  it('evaluates unary minus, boolean precedence, and else if chains accurately', async () => {
    const src = `
      story Logic {
        scene Start {
          set n = -2 + 3;
          if true or false and false {
            show "precedence-ok";
          }
          if n == 0 {
            show "zero";
          } else if n == 1 {
            show "one";
          } else {
            show "other";
          }
          if unset_var == "undefined" {
            show "bad-eq";
          }
          end;
        }
      }
    `;
    const { ast, errors } = parse(src);
    assert.equal(errors.length, 0);
    const { io, output } = createMockIO();
    const result = await runStory(ast, io);

    assert.equal(result.variables.n, 1);
    assert.deepEqual(output, ['precedence-ok', 'one']);
  });

  it('throws RuntimeError on non-numeric arithmetic or ordered comparisons', async () => {
    const src = `
      story BadMath {
        scene Start {
          set name = "Ada";
          set x = name - 1;
          end;
        }
      }
    `;
    const { ast } = parse(src);
    const { io } = createMockIO();

    await assert.rejects(
      () => runStory(ast, io),
      (err) => err instanceof RuntimeError && err.message.includes('Expected a number') && err.loc?.line === 5
    );
  });

  it('executes lists, add/remove, has, modulo, built-ins, choose hook, and snapshots', async () => {
    const src = `
      story Rpg {
        scene Start {
          set inv = ["torch"];
          add "gem" to inv;
          remove "torch" from inv;
          set die = random(1, 6);
          set rem = 7 % 4;
          choice "Next?" {
            "Hidden" if inv has "torch" -> Start;
            "Proceed (" + len(inv) + ")" if inv has "gem" -> Finish;
          }
        }
        scene Finish {
          show upper("win") + ": {inv} roll={die} rem={rem}";
          end;
        }
      }
    `;
    const { ast, errors } = parse(src);
    assert.equal(errors.length, 0);

    const output = [];
    const seenChoices = [];
    const varChanges = [];
    const result = await runStory(
      ast,
      {
        show: (t) => output.push(t),
        ask: async () => '',
        choose: async (_prompt, opts) => {
          seenChoices.push(opts);
          return 0;
        },
        onVarChange: (name) => varChanges.push(name),
      },
      { rng: () => 0.5 }
    );

    assert.deepEqual(seenChoices, [['Proceed (1)']]);
    assert.equal(result.variables.die, 4);
    assert.equal(result.variables.rem, 3);
    assert.deepEqual(result.variables.inv, ['gem']);
    assert.deepEqual(output, ['WIN: gem roll=4 rem=3']);
    assert.ok(varChanges.includes('inv'));

    // Test restarting from a snapshot (rewind)
    const snapOut = [];
    await runStory(
      ast,
      { show: (t) => snapOut.push(t), ask: async () => '' },
      { initialScene: 'Finish', initialVars: { inv: ['crown'], die: 6, rem: 1 } }
    );
    assert.deepEqual(snapOut, ['WIN: crown roll=6 rem=1']);
  });
});
