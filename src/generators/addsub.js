// Addition och subtraktion med och utan växling, talområde 0–1000.
// Kursplanen (Lgr22) kräver skriftliga metoder i talområdet 0–200 i slutet av åk 3.
// Nivå 3 och 4 går längre, upp till 1000, som läromedlen gör.

import { skapaSlump } from '../slump.js';

export const NIVAER = {
  1: {
    namn: 'Nivå 1',
    beskrivning: 'Tvåsiffriga tal utan växling',
    add: { aMin: 10, aMax: 89, bMin: 10, bMax: 89, maxSvar: 99, vaxlingar: [0, 0] },
    sub: { aMin: 20, aMax: 99, bMin: 10, bMax: 89, vaxlingar: [0, 0] },
  },
  2: {
    namn: 'Nivå 2',
    beskrivning: 'Med växling, upp till 200',
    add: { aMin: 10, aMax: 99, bMin: 10, bMax: 99, maxSvar: 200, vaxlingar: [1, 2] },
    sub: { aMin: 20, aMax: 200, bMin: 10, bMax: 99, vaxlingar: [1, 2] },
  },
  3: {
    namn: 'Nivå 3',
    beskrivning: 'Tresiffriga tal, en växling',
    add: { aMin: 100, aMax: 899, bMin: 100, bMax: 899, maxSvar: 999, vaxlingar: [1, 1] },
    sub: { aMin: 200, aMax: 999, bMin: 100, bMax: 899, vaxlingar: [1, 1] },
  },
  4: {
    namn: 'Nivå 4',
    beskrivning: 'Tresiffriga tal, flera växlingar',
    add: { aMin: 100, aMax: 899, bMin: 100, bMax: 899, maxSvar: 999, vaxlingar: [2, 2] },
    sub: { aMin: 200, aMax: 999, bMin: 100, bMax: 899, vaxlingar: [2, 2] },
  },
};

// Siffror från entalen och uppåt: 245 -> [5, 4, 2]
export function siffror(tal) {
  return String(tal).split('').reverse().map(Number);
}

const KOLUMN = ['entalen', 'tiotalen', 'hundratalen'];

// Vilka kolumner får en växling vid addition? Returnerar t.ex. [0, 1]
export function vaxlingarAddition(a, b) {
  const da = siffror(a);
  const db = siffror(b);
  const res = [];
  let minne = 0;
  for (let i = 0; i < Math.max(da.length, db.length); i++) {
    const summa = (da[i] || 0) + (db[i] || 0) + minne;
    minne = summa >= 10 ? 1 : 0;
    if (minne) res.push(i);
  }
  return res;
}

// Vilka kolumner kräver växling vid subtraktion a - b?
export function vaxlingarSubtraktion(a, b) {
  const da = siffror(a);
  const db = siffror(b);
  const res = [];
  let lan = 0;
  for (let i = 0; i < da.length; i++) {
    const ovre = da[i] - lan;
    const undre = db[i] || 0;
    lan = ovre < undre ? 1 : 0;
    if (lan) res.push(i);
  }
  return res;
}

function ledtradAddition(a, b) {
  const da = siffror(a);
  const db = siffror(b);
  const e = da[0] + db[0];
  if (e >= 10) {
    return `Börja med entalen: ${da[0]} + ${db[0]} = ${e}. Det är mer än 9, så växla 10 ental till 1 tiotal. Skriv ${e - 10} och lägg 1 tiotal ovanför tiotalen.`;
  }
  const t = (da[1] || 0) + (db[1] || 0);
  if (t >= 10) {
    return `Entalen: ${da[0]} + ${db[0]} = ${e}. Tiotalen: ${da[1] || 0} + ${db[1] || 0} = ${t}. Det är mer än 9, så växla 10 tiotal till 1 hundratal.`;
  }
  return `Räkna en kolumn i taget: först entalen (${da[0]} + ${db[0]}), sedan tiotalen och hundratalen.`;
}

function ledtradSubtraktion(a, b) {
  const da = siffror(a);
  const db = siffror(b);
  if (da[0] < db[0]) {
    if ((da[1] || 0) === 0 && da.length > 2) {
      return `Entalen: ${da[0]} − ${db[0]} går inte. Tiotalen är 0, så växla först 1 hundratal till 10 tiotal. Sedan kan du växla 1 tiotal till 10 ental.`;
    }
    return `Entalen: ${da[0]} − ${db[0]} går inte. Växla 1 tiotal till 10 ental: ${da[0] + 10} − ${db[0]} = ${da[0] + 10 - db[0]}. Kom ihåg att tiotalen nu är ett mindre.`;
  }
  if ((da[1] || 0) < (db[1] || 0)) {
    return `Entalen: ${da[0]} − ${db[0]} = ${da[0] - db[0]}. Tiotalen: ${da[1] || 0} − ${db[1] || 0} går inte. Växla 1 hundratal till 10 tiotal.`;
  }
  return `Räkna en kolumn i taget: först entalen (${da[0]} − ${db[0]}), sedan tiotalen och hundratalen.`;
}

function okIntervall(antal, [min, max]) {
  return antal >= min && antal <= max;
}

// Försöker tills talen uppfyller kraven för nivån
function hittaAddition(slump, k) {
  for (let forsok = 0; forsok < 5000; forsok++) {
    const a = slump.heltal(k.aMin, k.aMax);
    const b = slump.heltal(k.bMin, k.bMax);
    if (a + b > k.maxSvar) continue;
    if (!okIntervall(vaxlingarAddition(a, b).length, k.vaxlingar)) continue;
    return [a, b];
  }
  throw new Error('Hittade ingen addition som passar nivån');
}

function hittaSubtraktion(slump, k, nollaITiotal) {
  for (let forsok = 0; forsok < 5000; forsok++) {
    let a = slump.heltal(k.aMin, k.aMax);
    if (nollaITiotal) a = Math.floor(a / 100) * 100 + (a % 10); // t.ex. 503
    const b = slump.heltal(k.bMin, Math.min(k.bMax, a - 1));
    if (b < k.bMin) continue;
    if (!okIntervall(vaxlingarSubtraktion(a, b).length, k.vaxlingar)) continue;
    return [a, b];
  }
  throw new Error('Hittade ingen subtraktion som passar nivån');
}

export function skapaUppgift(slump, niva, raknesatt, nummer, seed) {
  const k = NIVAER[niva];
  let a, b, svar, ledtrad;
  if (raknesatt === 'addition') {
    [a, b] = hittaAddition(slump, k.add);
    svar = a + b;
    ledtrad = ledtradAddition(a, b);
  } else {
    // På nivå 4 har var tredje subtraktion en nolla i tiotalen (503 − 178)
    const nolla = niva === 4 && slump.tal() < 0.34;
    [a, b] = hittaSubtraktion(slump, k.sub, nolla);
    svar = a - b;
    ledtrad = ledtradSubtraktion(a, b);
  }
  const tecken = raknesatt === 'addition' ? '+' : '−';
  return {
    id: `addsub-n${niva}-${seed}-${nummer}`,
    omrade: 'addition-subtraktion-0-1000',
    steg: 'A',
    typ: raknesatt,
    variation: 'samma struktur, olika tal',
    text: `${a} ${tecken} ${b}`,
    a,
    b,
    svar,
    ledtrad,
    kursplan: 'Taluppfattning och tals användning',
  };
}

// Ett pass med blandad addition och subtraktion.
// Aldrig mer än två av samma räknesätt i rad.
export function skapaPass(seed, niva, antal = 10) {
  const slump = skapaSlump(`${seed}-n${niva}`);
  const uppgifter = [];
  for (let i = 0; i < antal; i++) {
    let raknesatt = slump.valj(['addition', 'subtraktion']);
    const tva = uppgifter.slice(-2);
    if (tva.length === 2 && tva.every((u) => u.typ === raknesatt)) {
      raknesatt = raknesatt === 'addition' ? 'subtraktion' : 'addition';
    }
    uppgifter.push(skapaUppgift(slump, niva, raknesatt, i + 1, seed));
  }
  return uppgifter;
}

export { KOLUMN };
