import { test } from 'node:test';
import assert from 'node:assert/strict';
import { tolkaSvar, bedom } from '../src/rattning.js';

const add = (a, b) => ({ a, b, typ: 'addition', svar: a + b });
const sub = (a, b) => ({ a, b, typ: 'subtraktion', svar: a - b });

test('tolkar svar från tangentbord och Scribble', () => {
  assert.equal(tolkaSvar('283'), 283);
  assert.equal(tolkaSvar(' 283 '), 283);
  assert.equal(tolkaSvar('2 83'), 283);
  assert.equal(tolkaSvar('2O3'), 203); // bokstaven O
  assert.equal(tolkaSvar('l07'), 107); // bokstaven l
  assert.equal(tolkaSvar('1 000'), 1000);
  assert.equal(tolkaSvar('=45'), 45);
  assert.equal(tolkaSvar(''), null);
  assert.equal(tolkaSvar('hej'), null);
  assert.equal(tolkaSvar('12+3'), null);
});

test('rätt svar', () => {
  assert.equal(bedom(add(245, 38), '283').ratt, true);
  assert.equal(bedom(sub(503, 178), '325').ratt, true);
});

test('känner igen glömd växling i addition', () => {
  // 245 + 38: utan växling blir entalen 3 och tiotalen 7 -> 273
  assert.equal(bedom(add(245, 38), '273').typ, 'glömd-växling');
});

test('känner igen mindre-från-större i subtraktion', () => {
  // 52 - 17: |2-7|=5, 5-1=4 -> 45
  assert.equal(bedom(sub(52, 17), '45').typ, 'mindre-från-större');
});

test('känner igen glömd minskning efter växling', () => {
  // 64 - 28 = 36. Växlar men glömmer minska tiotalen: 14-8=6, 6-2=4 -> 46
  assert.equal(bedom(sub(64, 28), '46').typ, 'glömt-minska');
  // 503 - 178 = 325. Glömmer minska hundratalen -> 425
  assert.equal(bedom(sub(503, 178), '425').typ, 'glömt-minska');
});

test('känner igen fel räknesätt', () => {
  assert.equal(bedom(add(45, 12), '33').typ, 'fel-räknesätt');
  assert.equal(bedom(sub(45, 12), '57').typ, 'fel-räknesätt');
});

test('nästan rätt pekar på kolumnen', () => {
  const r = bedom(add(245, 38), '284');
  assert.equal(r.typ, 'nästan');
  assert.match(r.meddelande, /entalen/);
  assert.match(bedom(add(245, 38), '383').meddelande, /hundratalen/);
});

test('oläsligt svar räknas inte som fel', () => {
  const r = bedom(add(2, 3), 'abc');
  assert.equal(r.typ, 'oläsligt');
});
