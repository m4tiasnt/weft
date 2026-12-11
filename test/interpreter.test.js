import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { parse, analyze, runStory, RuntimeError } from '../src/index.js';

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
  it('validates all 14 bilingual showcase stories with zero errors and zero warnings', () => {
    for (const dir of ['en', 'es']) {
      const folderUrl = new URL(`../examples/${dir}/`, import.meta.url);
      const files = fs.readdirSync(folderUrl).filter((f) => f.endsWith('.weft'));
      assert.equal(files.length, 7, `Expected 7 stories in examples/${dir}/`);
      for (const file of files) {
        const src = fs.readFileSync(new URL(file, folderUrl), 'utf8');
        const { ast, errors } = parse(src);
        assert.equal(errors.length, 0, `${dir}/${file} had syntax errors`);
        const report = analyze(ast);
        assert.equal(report.errors.length, 0, `${dir}/${file} had semantic errors`);
        assert.equal(report.warnings.length, 0, `${dir}/${file} had semantic warnings`);
      }
    }
  });

  it('runs a full scripted playthrough of orbital_drift.weft to CleanRescue', async () => {
    const src = fs.readFileSync(
      new URL('../examples/en/orbital_drift.weft', import.meta.url),
      'utf8'
    );
    const { ast, errors } = parse(src);
    assert.equal(errors.length, 0);

    // Path:
    // Spine -> Engineering (1) -> Grab prybar (2) -> Back (2)
    // -> MedLab (2) -> Force locker (1) -> Radio crystal (1) -> Back (1)
    // -> Engineering (1) -> Seal breach (1) -> Unlatch fuel cell (1) -> Back (1)
    // -> CommsCupola (3) -> Slot crystal (1) -> Back (1)
    // -> PodDock (4) -> Insert fuel cell (1) -> Launch with beacon (1) -> CleanRescue
    const { io, output, scenes } = createMockIO([
      '1', '2', '2',
      '2', '1', '1', '1',
      '1', '1', '1', '1',
      '3', '1', '1',
      '4', '1', '1',
    ]);
    const result = await runStory(ast, io);

    assert.equal(scenes.at(-1), 'CleanRescue');
    assert.equal(result.variables.hull_sealed, true);
    assert.equal(result.variables.beacon_armed, true);
    assert.equal(result.variables.pod_fueled, true);
    assert.ok(output.some((line) => line.includes('Textbook Splashdown')));
  });

  it('runs a full scripted playthrough of rain_on_elm.weft with free-text deduction', async () => {
    const src = fs.readFileSync(
      new URL('../examples/en/rain_on_elm.weft', import.meta.url),
      'utf8'
    );
    const { ast } = parse(src);

    // OfficeLedger (1) -> Watchman (2) -> Accusation (4) -> "Vance" -> "ANCHOR" -> IroncladCase
    const { io, output, scenes } = createMockIO(['1', '2', '4', 'Vance', 'ANCHOR']);
    const result = await runStory(ast, io);

    assert.equal(scenes.at(-1), 'IroncladCase');
    assert.equal(result.variables.ledger_read, true);
    assert.ok(output.some((line) => line.includes('Open and Shut')));
  });

  it('runs a multi-loop Spanish playthrough of bucle_del_reloj.weft to FinalVerdadero', async () => {
    const src = fs.readFileSync(
      new URL('../examples/es/bucle_del_reloj.weft', import.meta.url),
      'utf8'
    );
    const { ast } = parse(src);

    // Loop 1: VagonComedor (1) -> escuchar tarareo + telegrama (1) -> CuerdaVacia (4) -> reset to Loop 2
    // Loop 2: VagonComedor (1) -> tararear melodia (1) -> VagonEquipaje (2) -> mostrar telegrama (1)
    //         -> CabinaMotor (3) -> ingresar clave (1) -> "Meridiano" -> FinalVerdadero
    const { io, output, scenes } = createMockIO([
      '1', '1', '4',
      '1', '1', '2', '1', '3', '1', 'Meridiano',
    ]);
    const result = await runStory(ast, io);

    assert.equal(scenes.at(-1), 'FinalVerdadero');
    assert.equal(result.variables.bucle, 2);
    assert.equal(result.variables.freno_desbloqueado, true);
    assert.ok(output.some((line) => line.includes('00:01 (Bucle Roto)')));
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
