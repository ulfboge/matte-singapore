# Matte åk 3

Övningar i matematik för årskurs 3, byggda på Singaporemodellen. Sidan fungerar i webbläsaren och är gjord för iPad. Svaren kan skrivas med tangentbord eller med Apple Pencil direkt i rutan.

**Öppna sidan:** <https://ulfboge.github.io/matte-singapore/>

På iPad: öppna länken i Safari, tryck på Dela och välj *Lägg till på hemskärmen*.

## Vad som finns nu

- **Plus och minus** i fyra nivåer:
  - Nivå 1: tvåsiffriga tal utan växling
  - Nivå 2: med växling, upp till 200 (kravet i åk 3)
  - Nivå 3: tresiffriga tal, en växling
  - Nivå 4: tresiffriga tal, flera växlingar
- **Återkoppling som pekar på felet**, t.ex. glömd växling eller "mindre minus större". Hjälpen ökar stegvis: tips, ledtråd, uppställning.
- **Utskriftsblad** (A4) med 12 uppställningar och facit: [print.html](https://ulfboge.github.io/matte-singapore/print.html). Varje blad har en kod – samma kod ger samma blad.

Inga konton, ingen spårning. Det enda som sparas är vilken nivå som användes senast, lokalt på enheten.

## Hur det är tänkt

Singaporemodellen bygger på att ett begrepp först möts med föremål, sedan med bilder och sist med siffror (konkret – bild – abstrakt), och på stapelmodellen för textuppgifter. Övningarna blandar uppgiftstyper och återkommer till gamla områden, eftersom det har bäst stöd i forskningen om hur övning fastnar.

- [Forskningsunderlag](docs/forskning-singaporemodellen.md) – vad modellen är och vad studierna säger, inklusive var stödet är svagt
- [Litteraturlista](docs/litteratur-singaporemodellen-scispace.md)
- [Plan](PLAN.md) – faser och vad som är gjort

Kommande: klossar, talkamrater, tallinje, stapelmodell att rita i, fler områden i kursplanen (multiplikation, bråk, mätning m.m.) och repetition som anpassar sig.

## Utveckling

Ren HTML, CSS och JavaScript utan byggsteg eller beroenden.

```bash
npm test                     # tester (Node 20+)
python -m http.server 8000   # kör lokalt på http://localhost:8000/
```

Push till `main` publiceras automatiskt via GitHub Pages. Riktlinjer för kod och innehåll finns i [CLAUDE.md](CLAUDE.md).

Uppgifterna är egna och inte hämtade från något läromedel.
