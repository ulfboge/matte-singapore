# CLAUDE.md

## Översikt

Matematik för ett barn i årskurs 3 (Sverige, Lgr22), byggd på Singaporemodellen. Projektet har två utdata från **samma uppgiftsbank**:

1. **Utskrifter** – A4-blad att räkna på med penna (övningsblad, ankaruppgifter, stapelmodellmallar).
2. **Interaktiv webbsida** för iPad – svar med tangentbord eller Apple Pencil.

Användare: ett barn (9 år) och en förälder som leder passen. Allt i gränssnittet är på **svenska**, kort och tydligt.

Pedagogiskt underlag: `docs/forskning-singaporemodellen.md`. Plan och status: `PLAN.md`.

## Pedagogiska regler (gäller allt nytt innehåll)

- **K → B → A.** Varje nytt område introduceras konkret (flyttbara föremål), sedan som bild/modell, sist med siffror. Visa representationerna *sida vid sida* och ändra dem samtidigt när barnet gör något (ändrar man klossarna ändras talet).
- **Stapelmodellen** är standardstödet för textuppgifter: del–helhet först, jämförelse sedan. Ge alltid möjlighet att rita modellen innan svaret skrivs.
- **Talkamrater** (del–helhet, t.ex. 10 = 7 + 3) för huvudräkning och tiotalsövergång.
- **Blandad och utspridd övning.** Ett övningspass = ca 60 % aktuellt område + 40 % repetition från tidigare områden, blandat så att två uppgifter i rad inte kräver samma strategi.
- **Variation med avsikt.** Varje uppgiftsserie ska ha en uttalad variation (samma struktur–olika tal, eller samma tal–olika struktur). Skriv den i uppgiftens metadata.
- **Förklara i ord.** Minst en uppgift per pass där svaret är en förklaring, en ritning eller "hur tänkte du?".
- **Inga tidsgränser, inga poäng som jämförs, inga förlustljud.** Återkoppling är saklig: rätt → kort bekräftelse; fel → visa ledtråd eller bildstöd, låt barnet försöka igen.
- Håll innehållet inom kursplanen för åk 1–3 (se forskningsdokumentet, avsnitt 4). Talområde 0–1000.

## Teknikval

- **Statisk webbplats**, ren HTML + CSS + JavaScript (ES-moduler). **Inget byggsteg, inga ramverk.** Ska kunna öppnas direkt och hostas på GitHub Pages.
- **Offline på iPad**: PWA (manifest + service worker) så att sidan kan läggas på hemskärmen.
- **Ritning och manipulativ**: SVG för klossar, tallinjer och stapelmodeller (skalar bra och skrivs ut skarpt). `<canvas>` med Pointer Events endast för fri "kladdyta".
- **Utskrift**: samma uppgiftsdata renderas till A4 via `print.html` + `@media print`-CSS. Barnet skriver ut via webbläsarens "Skriv ut / Spara som PDF". Ingen separat PDF-pipeline om det inte behövs.
- **Uppgifter som data**: JSON i `content/`. Uppgiftsgeneratorer (slumpade tal) i `src/generators/` med **seedad slumpgenerator** så att ett utskrivet blad kan återskapas exakt (seed skrivs i sidfoten).
- **Framsteg** sparas lokalt i `localStorage` (inslaget i try/catch). Ingen server, inga konton.
- **Tester**: Node:s inbyggda testkörare (`node --test`) för generatorer och rättningslogik. Playwright för skärmbilder i iPad-storlek om det behövs.

## iPad och Apple Pencil

- Svarsfält är vanliga `<input type="text" inputmode="numeric">` (eller `inputmode="text"` för ordsvar). Scribble gör att barnet kan skriva med Pencil direkt i fältet – bygg **ingen egen sifferigenkänning** i första versionen.
- Lägg **inga** språk- eller teckenbegränsningar (`pattern`, `lang`-tvång) på fälten – det har gett feltolkning med Scribble. Validera i JavaScript i stället och acceptera mellanslag, `,` och `.`.
- Ritytor: `touch-action: none`, Pointer Events, skilj på `pointerType === "pen"` och `"touch"` (penna ritar, finger kan panorera/sudda). `preventDefault()` på `touchmove` på ritytan så att Scribble inte stjäl penndrag.
- Tryckytor minst 44×44 px. Stor text (minst 20 px i uppgifter). Fungerar i både stående och liggande läge.
- Inga hover-beroenden. Inga dialogrutor (`alert`/`confirm`).

## Mappstruktur

```
matte-singapore/
├── CLAUDE.md
├── PLAN.md
├── docs/
│   ├── forskning-singaporemodellen.md
│   └── omraden.md            # områdesöversikt och progression
├── content/
│   ├── omraden.json          # områden, ordning, kursplanskoppling
│   └── uppgifter/<omrade>.json
├── src/
│   ├── generators/           # parametriserade uppgiftsgeneratorer
│   ├── components/           # stapelmodell, talkamrat, tiobasklossar, tallinje, kladdyta
│   ├── rattning.js           # tolkning och rättning av svar
│   ├── framsteg.js           # localStorage, repetitionsschema
│   └── app.js
├── index.html                # startsida för barnet
├── print.html                # utskriftsvy
├── styles/
├── sw.js, manifest.webmanifest
└── tests/
```

## Uppgiftsformat (JSON)

```json
{
  "id": "add-vaxling-001",
  "omrade": "addition-subtraktion-0-1000",
  "steg": "B",
  "typ": "stapelmodell-del-helhet",
  "variation": "samma struktur, olika tal",
  "text": "Ella har 245 kulor. Hon får 38 till. Hur många har hon nu?",
  "svar": 283,
  "stod": ["stapelmodell", "tiobasklossar"],
  "ledtrad": "Rita en stapel för 245 och en för 38. Vad är helheten?",
  "kursplan": "Taluppfattning och tals användning"
}
```

`steg` är `K`, `B` eller `A`. Generatorer returnerar samma format.

## Arbetssätt

- **Planera först.** Använd planläge för allt som är mer än en liten ändring. Följ `PLAN.md` och bocka av där.
- **Små steg.** En komponent eller ett område i taget. Kontrollera resultatet innan nästa steg.
- **Verifiera visuellt.** Efter ändringar i komponenter: ta skärmbild i iPad-format (820×1180, stående) och kontrollera utskriftsvyn som A4. Rätta det som ser fel ut innan du säger att något är klart.
- **Kontrollera matematiken.** Alla generatorer ska ha tester som kör minst 500 seeds och kontrollerar att svaren stämmer och att talen håller sig inom talområdet.
- `/clear` mellan orelaterade uppgifter.
- Commit efter varje fungerande steg, med kort svensk commit-meddelande.

## Regler

- Skriv enkel kod som en förälder kan läsa och ändra. Hellre lite upprepning än smarta abstraktioner.
- Inga externa beroenden i webbappen utan att fråga först. Inga CDN-skript, inga spårare, ingen analys.
- **Inga personuppgifter i repot.** Barnets namn, skola eller foton får inte förekomma – repot kan bli publikt via GitHub Pages. Namn i textuppgifter är påhittade.
- Använd inte upphovsrättsskyddat material från läromedel (Singma, Primary Mathematics, Math in Focus m.fl.). Skriv egna uppgifter. Inga kända figurer eller varumärken i bilder.
- Inga emojis i kod eller kommentarer. Sparsamt i gränssnittet.
- Påstå inte att något "bevisat fungerar" i texter till föräldern – hänvisa till forskningsdokumentet.
- Fråga innan du lägger till ett nytt område som inte finns i `content/omraden.json`.
