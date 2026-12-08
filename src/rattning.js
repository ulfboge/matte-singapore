// Tolkar svar (från tangentbord eller Apple Pencil/Scribble) och
// försöker förstå vad som gick fel, så att återkopplingen kan peka på rätt ställe.

import { siffror, KOLUMN } from './generators/addsub.js';

// Scribble läser ibland en handskriven nolla som O och en etta som l eller I.
const LIKNANDE = { O: '0', o: '0', D: '0', l: '1', I: '1', '|': '1', i: '1', S: '5', s: '5', Z: '2', z: '2', B: '8', g: '9' };

export function tolkaSvar(text) {
  if (text == null) return null;
  let s = String(text).trim();
  s = s.replace(/[\s   .,'’]/g, ''); // mellanslag, tusentalsavgränsare
  s = s.replace(/[A-Za-z|]/g, (t) => LIKNANDE[t] ?? t);
  s = s.replace(/^=/, '');
  if (!/^\d{1,5}$/.test(s)) return null;
  return Number(s);
}

// Addition där man glömt växla: varje kolumn för sig, bara entalssiffran
function utanVaxling(a, b) {
  const da = siffror(a);
  const db = siffror(b);
  let res = 0;
  for (let i = Math.max(da.length, db.length) - 1; i >= 0; i--) {
    res = res * 10 + (((da[i] || 0) + (db[i] || 0)) % 10);
  }
  return res;
}

// Subtraktion där man tagit den större siffran minus den mindre i varje kolumn
function mindreFranStorre(a, b) {
  const da = siffror(a);
  const db = siffror(b);
  let res = 0;
  for (let i = da.length - 1; i >= 0; i--) {
    res = res * 10 + Math.abs(da[i] - (db[i] || 0));
  }
  return res;
}

// Vilken kolumn skiljer sig mellan två tal? (för "titta på tiotalen")
function forstaOlikaKolumn(x, y) {
  const dx = siffror(x);
  const dy = siffror(y);
  for (let i = 0; i < Math.max(dx.length, dy.length); i++) {
    if ((dx[i] || 0) !== (dy[i] || 0)) return i;
  }
  return -1;
}

// Returnerar { ratt, typ, meddelande }
export function bedom(uppgift, text) {
  const svar = tolkaSvar(text);
  const { a, b, typ } = uppgift;

  if (svar === null) {
    return { ratt: false, typ: 'oläsligt', meddelande: 'Jag kunde inte läsa svaret. Skriv bara siffror.' };
  }
  if (svar === uppgift.svar) {
    return { ratt: true, typ: 'rätt', meddelande: 'Rätt!' };
  }

  if (typ === 'addition') {
    if (svar === a - b || svar === b - a) {
      return { ratt: false, typ: 'fel-räknesätt', meddelande: 'Titta på tecknet. Är det plus eller minus?' };
    }
    if (svar === utanVaxling(a, b)) {
      return { ratt: false, typ: 'glömd-växling', meddelande: 'Glömde du att växla? När en kolumn blir 10 eller mer blir det 1 till i nästa kolumn.' };
    }
  } else {
    if (svar === a + b) {
      return { ratt: false, typ: 'fel-räknesätt', meddelande: 'Titta på tecknet. Är det plus eller minus?' };
    }
    if (svar === mindreFranStorre(a, b)) {
      return { ratt: false, typ: 'mindre-från-större', meddelande: 'Det ser ut som att du tog den mindre siffran minus den större. När det inte går – växla 1 från kolumnen till vänster.' };
    }
    if (svar - uppgift.svar === 10 || svar - uppgift.svar === 100) {
      const kol = svar - uppgift.svar === 10 ? 'tiotalen' : 'hundratalen';
      return { ratt: false, typ: 'glömt-minska', meddelande: `Nästan! Du växlade, men glömde du att ${kol} blev ett mindre?` };
    }
  }

  const kol = forstaOlikaKolumn(svar, uppgift.svar);
  const skillnad = Math.abs(svar - uppgift.svar);
  if (kol >= 0 && kol < KOLUMN.length && (skillnad < 10 * 10 ** kol || [10, 100].includes(skillnad))) {
    return { ratt: false, typ: 'nästan', meddelande: `Nästan! Titta på ${KOLUMN[kol]} en gång till.` };
  }
  return { ratt: false, typ: 'fel', meddelande: 'Inte riktigt. Prova att ställa upp talen.' };
}
