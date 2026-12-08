import { NIVAER, skapaPass } from './generators/addsub.js';
import { nyttSeed } from './slump.js';
import { bedom } from './rattning.js';
import { skapaUppstallning } from './uppstallning.js';
import { senasteNiva, sparaPass } from './framsteg.js';

const ANTAL = 10;
const app = document.getElementById('app');
const pekskarm = window.matchMedia('(pointer: coarse)').matches;

// Liten hjälpare för att bygga element
function el(tagg, egenskaper = {}, ...barn) {
  const e = document.createElement(tagg);
  for (const [k, v] of Object.entries(egenskaper)) {
    if (k === 'class') e.className = v;
    else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
    else if (v !== undefined && v !== null && v !== false) e.setAttribute(k, v === true ? '' : v);
  }
  for (const b of barn.flat()) {
    if (b === null || b === undefined || b === false) continue;
    e.append(b instanceof Node ? b : document.createTextNode(String(b)));
  }
  return e;
}

function visa(...innehall) {
  app.replaceChildren(...innehall);
  window.scrollTo(0, 0);
}

// ---------- Startsidan ----------

function visaStart() {
  const vald = senasteNiva();
  const knappar = Object.entries(NIVAER).map(([nr, n]) =>
    el('button', {
      class: `nivakort${Number(nr) === vald ? ' senast' : ''}`,
      onclick: () => startaPass(Number(nr)),
    },
      el('span', { class: 'nivanamn' }, n.namn),
      el('span', { class: 'nivabeskrivning' }, n.beskrivning),
    ),
  );

  visa(
    el('header', { class: 'topp' }, el('h1', {}, 'Matte åk 3')),
    el('section', { class: 'kort' },
      el('h2', {}, 'Plus och minus'),
      el('p', { class: 'ingress' }, 'Välj nivå. Du får 10 uppgifter, blandat plus och minus.'),
      el('div', { class: 'nivaer' }, knappar),
    ),
    el('p', { class: 'sidfot' },
      el('a', { href: 'print.html' }, 'Skriv ut ett blad'), ' · ',
      el('a', { href: 'PLAN' }, 'Plan'), ' · ',
      el('a', { href: 'docs/forskning-singaporemodellen' }, 'Om metoden'),
    ),
  );
}

// ---------- Ett pass ----------

let pass = null;

function startaPass(niva) {
  const seed = nyttSeed();
  pass = { niva, seed, uppgifter: skapaPass(seed, niva, ANTAL), index: 0, forstaForsoket: 0 };
  visaUppgift();
}

function visaUppgift() {
  const uppgift = pass.uppgifter[pass.index];
  let forsok = 0;
  let klar = false;

  const tecken = uppgift.typ === 'addition' ? '+' : '−';
  const falt = el('input', {
    class: 'svarsfalt',
    type: 'text',
    inputmode: 'numeric',
    autocomplete: 'off',
    autocorrect: 'off',
    autocapitalize: 'off',
    spellcheck: 'false',
    'aria-label': 'Ditt svar',
  });
  const aterkoppling = el('p', { class: 'aterkoppling', 'aria-live': 'polite' });
  const ledtrad = el('p', { class: 'ledtrad', hidden: true }, uppgift.ledtrad);
  const uppstallning = el('div', { class: 'uppstallningsruta', hidden: true }, skapaUppstallning(uppgift));
  const kollaKnapp = el('button', { class: 'huvudknapp', type: 'submit' }, 'Kolla');
  const nastaKnapp = el('button', { class: 'huvudknapp', type: 'button', hidden: true, onclick: nasta }, 'Nästa');
  const stallUppKnapp = el('button', {
    class: 'hjalpknapp', type: 'button',
    onclick: () => { uppstallning.hidden = !uppstallning.hidden; },
  }, 'Ställ upp');
  const ledtradKnapp = el('button', {
    class: 'hjalpknapp', type: 'button', hidden: true,
    onclick: () => { ledtrad.hidden = false; ledtradKnapp.hidden = true; },
  }, 'Ledtråd');

  function kolla(e) {
    e.preventDefault();
    if (klar) { nasta(); return; }
    if (falt.value.trim() === '') { falt.focus(); return; }
    const resultat = bedom(uppgift, falt.value);
    if (resultat.typ === 'oläsligt') {
      aterkoppling.className = 'aterkoppling info';
      aterkoppling.textContent = resultat.meddelande;
      return;
    }
    forsok++;
    if (resultat.ratt) {
      klar = true;
      if (forsok === 1) pass.forstaForsoket++;
      aterkoppling.className = 'aterkoppling ratt';
      aterkoppling.textContent = forsok === 1 ? 'Rätt!' : 'Rätt! Bra att du försökte igen.';
      falt.readOnly = true;
      kollaKnapp.hidden = true;
      nastaKnapp.hidden = false;
      ledtradKnapp.hidden = true;
      if (!pekskarm) nastaKnapp.focus();
      return;
    }
    aterkoppling.className = 'aterkoppling fel';
    if (forsok === 1) {
      aterkoppling.textContent = resultat.meddelande;
      ledtradKnapp.hidden = false;
    } else if (forsok === 2) {
      aterkoppling.textContent = resultat.typ === 'fel'
        ? 'Inte riktigt. Läs ledtråden och titta på uppställningen.'
        : `${resultat.meddelande} Läs ledtråden och titta på uppställningen.`;
      ledtrad.hidden = false;
      ledtradKnapp.hidden = true;
      uppstallning.hidden = false;
    } else {
      klar = true;
      aterkoppling.textContent = `Svaret är ${uppgift.svar}. Titta på uppställningen och se hur det blir så.`;
      uppstallning.replaceChildren(skapaUppstallning(uppgift, { visaSvar: true }));
      uppstallning.hidden = false;
      falt.readOnly = true;
      kollaKnapp.hidden = true;
      nastaKnapp.hidden = false;
    }
    falt.select();
  }

  const prickar = pass.uppgifter.map((_, i) =>
    el('span', { class: `prick${i < pass.index ? ' gjord' : ''}${i === pass.index ? ' nu' : ''}` }));

  visa(
    el('header', { class: 'topp rad' },
      el('button', { class: 'lank', type: 'button', onclick: visaStart }, '‹ Avsluta'),
      el('span', { class: 'raknare' }, `Uppgift ${pass.index + 1} av ${pass.uppgifter.length}`),
    ),
    el('div', { class: 'prickar', 'aria-hidden': 'true' }, prickar),
    el('section', { class: 'kort uppgift' },
      el('form', { class: 'uppgiftsrad', onsubmit: kolla },
        el('span', { class: 'uppgiftstext' }, `${uppgift.a} ${tecken} ${uppgift.b} =`),
        falt,
        kollaKnapp,
        nastaKnapp,
      ),
      aterkoppling,
      el('div', { class: 'hjalprad' }, stallUppKnapp, ledtradKnapp),
      ledtrad,
      uppstallning,
    ),
    el('p', { class: 'tips' }, 'Du kan skriva svaret med pennan direkt i rutan.'),
  );
  if (!pekskarm) falt.focus();
}

function nasta() {
  pass.index++;
  if (pass.index < pass.uppgifter.length) visaUppgift();
  else visaKlart();
}

function visaKlart() {
  sparaPass({ niva: pass.niva, antal: pass.uppgifter.length, forstaForsoket: pass.forstaForsoket });
  const niva = pass.niva;
  visa(
    el('header', { class: 'topp' }, el('h1', {}, 'Klart!')),
    el('section', { class: 'kort' },
      el('p', { class: 'stor' }, `Du har gjort ${pass.uppgifter.length} uppgifter.`),
      el('p', {}, `${pass.forstaForsoket} blev rätt på första försöket.`),
      el('p', { class: 'fraga' }, 'Vilken uppgift var svårast? Berätta för någon hur du tänkte.'),
      el('div', { class: 'knapprad' },
        el('button', { class: 'huvudknapp', type: 'button', onclick: () => startaPass(niva) }, 'Ett pass till'),
        el('button', { class: 'hjalpknapp', type: 'button', onclick: visaStart }, 'Byt nivå'),
      ),
    ),
  );
}

visaStart();
