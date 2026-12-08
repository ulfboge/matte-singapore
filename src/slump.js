// Seedad slumpgenerator. Samma seed ger alltid samma uppgifter,
// så att ett utskrivet blad kan skapas igen från koden i sidfoten.

export function skapaSlump(seed) {
  // Gör om seed-texten till ett 32-bitars tal
  let h = 1779033703 ^ seed.length;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(h ^ seed.charCodeAt(i), 3432918353);
    h = (h << 13) | (h >>> 19);
  }
  let a = h >>> 0;

  // mulberry32
  function nasta() {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  return {
    tal: nasta,
    heltal: (min, max) => min + Math.floor(nasta() * (max - min + 1)),
    valj: (lista) => lista[Math.floor(nasta() * lista.length)],
  };
}

// Kort kod utan tecken som är lätta att blanda ihop (0/O, 1/l/I)
const TECKEN = 'abcdefghjkmnpqrstuvwxyz23456789';

export function nyttSeed(langd = 6) {
  let s = '';
  for (let i = 0; i < langd; i++) {
    s += TECKEN[Math.floor(Math.random() * TECKEN.length)];
  }
  return s;
}
