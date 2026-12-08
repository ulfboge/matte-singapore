// Ritar en uppställning (talen under varandra) som ett rutnät.
// Används både på skärmen och på utskriftsbladet.

export function skapaUppstallning(uppgift, { visaSvar = false } = {}) {
  const { a, b, typ, svar } = uppgift;
  const tecken = typ === 'addition' ? '+' : '−';
  const bredd = Math.max(String(a).length, String(b).length, String(svar).length);
  const kolumner = bredd + 1; // en extra kolumn för räknetecknet

  const rutnat = document.createElement('div');
  rutnat.className = 'uppstallning';
  rutnat.style.gridTemplateColumns = `repeat(${kolumner}, var(--ruta))`;
  rutnat.setAttribute('role', 'img');
  rutnat.setAttribute('aria-label', `Uppställning: ${a} ${tecken} ${b}`);

  const rad = (innehall, klass) => {
    const tecknen = innehall.padStart(kolumner, ' ').split('');
    for (const t of tecknen) {
      const ruta = document.createElement('div');
      ruta.className = `ruta ${klass}`;
      ruta.textContent = t.trim();
      rutnat.append(ruta);
    }
  };

  rad('', 'minnesrad'); // plats för minnessiffror / växling
  rad(String(a), 'tal');
  rad(tecken + String(b).padStart(bredd, ' '), 'tal undre');
  rad(visaSvar ? String(svar) : '', 'svarsrad');
  return rutnat;
}
