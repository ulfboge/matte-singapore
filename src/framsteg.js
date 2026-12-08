// Sparar enkla framsteg lokalt på paddan. Ingen server, inga konton.
// localStorage kan saknas eller vara fullt (t.ex. privat surfning) – då fungerar allt ändå, bara utan minne.

const NYCKEL = 'matte-singapore:v1';

function las() {
  try {
    return JSON.parse(localStorage.getItem(NYCKEL)) || {};
  } catch {
    return {};
  }
}

function spara(data) {
  try {
    localStorage.setItem(NYCKEL, JSON.stringify(data));
  } catch {
    // inget att göra
  }
}

export function senasteNiva() {
  return las().senasteNiva || 1;
}

export function sparaPass({ niva, antal, forstaForsoket }) {
  const data = las();
  data.senasteNiva = niva;
  data.pass = data.pass || [];
  data.pass.push({ datum: new Date().toISOString().slice(0, 10), omrade: 'addsub', niva, antal, forstaForsoket });
  data.pass = data.pass.slice(-200);
  spara(data);
}

export function allaPass() {
  return las().pass || [];
}
