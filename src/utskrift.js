import { NIVAER, skapaPass } from './generators/addsub.js';
import { nyttSeed } from './slump.js';
import { skapaUppstallning } from './uppstallning.js';

const ANTAL = 12;
const params = new URLSearchParams(location.search);
let niva = Number(params.get('niva')) || 2;
if (!NIVAER[niva]) niva = 2;
let seed = (params.get('seed') || '').replace(/[^a-z0-9]/gi, '').slice(0, 12) || nyttSeed();

const valjNiva = document.getElementById('niva');
const seedFalt = document.getElementById('seed');

for (const [nr, n] of Object.entries(NIVAER)) {
  const o = document.createElement('option');
  o.value = nr;
  o.textContent = `${n.namn}: ${n.beskrivning}`;
  valjNiva.append(o);
}

function rita() {
  valjNiva.value = String(niva);
  seedFalt.value = seed;
  history.replaceState(null, '', `?niva=${niva}&seed=${seed}`);

  const uppgifter = skapaPass(seed, niva, ANTAL);
  const n = NIVAER[niva];
  const kod = `n${niva}-${seed}`;
  const lank = `${location.origin}${location.pathname}?niva=${niva}&seed=${seed}`;

  document.getElementById('rubrik').textContent = `Plus och minus – ${n.namn}`;
  document.getElementById('underrubrik').textContent = n.beskrivning;

  const rutnat = document.getElementById('uppgifter');
  rutnat.replaceChildren(...uppgifter.map((u, i) => {
    const ruta = document.createElement('div');
    ruta.className = 'bladuppgift';
    const nr = document.createElement('span');
    nr.className = 'nr';
    nr.textContent = `${i + 1}`;
    ruta.append(nr, skapaUppstallning(u));
    return ruta;
  }));

  const facit = document.getElementById('facit');
  facit.replaceChildren(...uppgifter.map((u, i) => {
    const li = document.createElement('li');
    li.textContent = `${u.text} = ${u.svar}`;
    li.value = i + 1;
    return li;
  }));

  for (const e of document.querySelectorAll('.bladkod')) e.textContent = `Bladkod ${kod}`;
  for (const e of document.querySelectorAll('.bladlank')) e.textContent = lank.replace(/^https?:\/\//, '');
}

valjNiva.addEventListener('change', () => { niva = Number(valjNiva.value); seed = nyttSeed(); rita(); });
document.getElementById('nytt').addEventListener('click', () => { seed = nyttSeed(); rita(); });
seedFalt.addEventListener('change', () => {
  const s = seedFalt.value.replace(/[^a-z0-9]/gi, '').slice(0, 12);
  if (s) { seed = s; rita(); }
});
document.getElementById('skrivut').addEventListener('click', () => window.print());

rita();
