import { test } from 'node:test';
import assert from 'node:assert/strict';
import { NIVAER, skapaPass, vaxlingarAddition, vaxlingarSubtraktion } from '../src/generators/addsub.js';
import { skapaSlump } from '../src/slump.js';

const SEEDS = Array.from({ length: 500 }, (_, i) => `test${i}`);

test('samma seed ger samma pass', () => {
  assert.deepEqual(skapaPass('abc123', 3, 12), skapaPass('abc123', 3, 12));
  assert.notDeepEqual(skapaPass('abc123', 3, 12), skapaPass('abc124', 3, 12));
});

test('slumpen håller sig inom gränserna', () => {
  const s = skapaSlump('x');
  for (let i = 0; i < 10000; i++) {
    const v = s.heltal(3, 7);
    assert.ok(v >= 3 && v <= 7);
  }
});

test('växlingar räknas rätt', () => {
  assert.deepEqual(vaxlingarAddition(245, 38), [0]);
  assert.deepEqual(vaxlingarAddition(378, 456), [0, 1]);
  assert.deepEqual(vaxlingarAddition(23, 45), []);
  assert.deepEqual(vaxlingarSubtraktion(503, 178), [0, 1]);
  assert.deepEqual(vaxlingarSubtraktion(52, 17), [0]);
  assert.deepEqual(vaxlingarSubtraktion(87, 25), []);
});

for (const niva of Object.keys(NIVAER).map(Number)) {
  test(`nivå ${niva}: 500 pass håller sig till reglerna`, () => {
    const k = NIVAER[niva];
    let nollor = 0;
    for (const seed of SEEDS) {
      const pass = skapaPass(seed, niva, 12);
      assert.equal(pass.length, 12);
      for (let i = 0; i < pass.length; i++) {
        const u = pass[i];
        assert.ok(Number.isInteger(u.a) && Number.isInteger(u.b));
        if (u.typ === 'addition') {
          assert.equal(u.svar, u.a + u.b);
          assert.ok(u.a >= k.add.aMin && u.a <= k.add.aMax, `a utanför: ${u.text}`);
          assert.ok(u.b >= k.add.bMin && u.b <= k.add.bMax, `b utanför: ${u.text}`);
          assert.ok(u.svar <= k.add.maxSvar, `för stort: ${u.text}`);
          const v = vaxlingarAddition(u.a, u.b).length;
          assert.ok(v >= k.add.vaxlingar[0] && v <= k.add.vaxlingar[1], `fel antal växlingar: ${u.text}`);
        } else {
          assert.equal(u.svar, u.a - u.b);
          assert.ok(u.svar > 0, `inte positivt: ${u.text}`);
          assert.ok(u.a >= k.sub.aMin && u.a <= k.sub.aMax, `a utanför: ${u.text}`);
          assert.ok(u.b >= k.sub.bMin && u.b <= k.sub.bMax, `b utanför: ${u.text}`);
          const v = vaxlingarSubtraktion(u.a, u.b).length;
          assert.ok(v >= k.sub.vaxlingar[0] && v <= k.sub.vaxlingar[1], `fel antal växlingar: ${u.text}`);
          if (u.a >= 100 && Math.floor(u.a / 10) % 10 === 0) nollor++;
        }
        assert.ok(u.svar <= 1000);
        assert.ok(u.ledtrad.length > 10);
        // aldrig tre av samma räknesätt i rad
        if (i >= 2) {
          assert.ok(!(pass[i - 1].typ === u.typ && pass[i - 2].typ === u.typ), 'tre i rad');
        }
      }
    }
    if (niva === 4) assert.ok(nollor > 200, 'nivå 4 ska ofta ha nolla i tiotalen');
  });
}
