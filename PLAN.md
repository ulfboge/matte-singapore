# Plan – matematik åk 3 enligt Singaporemodellen

Status: förslag, december 2026. Bocka av med `[x]`.

## Mål

- Ett återkommande upplägg hemma: **3–4 pass i veckan à 20 minuter** under resten av åk 3.
- En webbsida för iPaden där hon själv kan öva, med svar via tangentbord eller Apple Pencil.
- Utskrivbara blad från samma uppgifter (för soffan, bilen, när paddan är laddad ur).
- Täcker kursplanen för åk 3 och lägger extra vikt vid textuppgifter med stapelmodell.

## Ett typiskt pass (20 min)

| Del | Tid | Vad | Var |
|---|---|---|---|
| Ankaruppgift | 5–7 min | Ett problem ni löser tillsammans, gärna med föremål (lego, pengar, kort). Prata om olika sätt. | Papper / bordet |
| Vi övar | 3–5 min | Ett par uppgifter med bildstöd påslaget. | Paddan |
| Jag övar | 8–10 min | Blandad övning: nytt område + repetition. | Paddan eller utskrift |
| Säg det | 1–2 min | "Hur tänkte du på den svåraste?" Rita eller säg. | Dagbok / paddan |

## Faser

### Fas 0 – Förberedelser (en kväll)
- [x] Skapa repo och lägg in `CLAUDE.md`, `PLAN.md`, `docs/`.
- [x] Gör repot publikt och slå på GitHub Pages (https://ulfboge.github.io/matte-singapore/).
- [ ] Ta reda på vilket läromedel klassen använder och var de är just nu, så att hemmapassen går i takt eller repeterar.
- [ ] Kort kartläggning med henne (muntligt, 15 min): talkamrater till 10 och 20, positionssystemet, en textuppgift. Notera vad som sitter.

### Fas 1 – Minsta fungerande version (1–2 kvällar)
Mål: hon kan göra ett pass på paddan och ni kan skriva ut ett blad.
- [x] Uppgiftsformat (JSON) och seedad slumpgenerator.
- [x] En generator: addition och subtraktion med växling, talområde 0–1000.
- [x] Svarsfält som fungerar med Scribble; tolkning av svar (mellanslag, O→0, l→1). Felanalys: glömd växling, mindre-från-större, glömt minska, fel räknesätt, fel kolumn.
- [x] Återkoppling: rätt / ledtråd / försök igen.
- [x] `print.html`: ett A4-blad med 12 uppgifter, seed i sidfoten, facit på separat sida.
- [ ] **Test på riktig iPad med Pencil.** Kolla särskilt att Scribble tolkar siffror rätt och att svenska fungerar där ord behövs.

### Fas 2 – Modellerna (2–3 kvällar)
De interaktiva "konkreta" och "bild"-verktygen. Varje modell visar siffran samtidigt som barnet ändrar bilden.
- [ ] **Tiobasklossar** (ental, tiotal, hundratal) – dra, växla 10 ental mot ett tiotal.
- [ ] **Talkamrat** (cirkel–två cirklar) – del–helhet.
- [ ] **Tallinje** – hopp, avrundning till närmaste tiotal/hundratal.
- [ ] **Brickor → stapel** – animation där brickor får en rektangel runt sig och sedan försvinner (concreteness fading). Startpunkt för alla stapeluppgifter.
- [ ] **Stapelmodell** – dra ut staplar, märk med tal och "?". Typerna del–helhet, jämförelse, gånger-jämförelse, förändring.
  - Fyra stödnivåer: färdig att märka → delvis ritad → rita själv → bara räknemening.
  - Knapp "visa med brickor" som går tillbaka ett steg.
  - Rita-rutinen (6 steg) synlig i kanten.
  - Rättning som pekar ut vilken del av modellen som inte stämmer.
- [ ] **Kladdyta** – fri ritning med Pencil, sudd, rensa.
- [ ] Varje modell finns även som utskriftsmall.

### Fas 3 – Områdena för åk 3
Ordningen följer Singapores progression: taluppfattning först, stapelmodellen tidigt så att den kan användas i allt efteråt. Varje område har K-, B- och A-uppgifter, minst en ankaruppgift och ett utskriftsblad.

1. [ ] Talen 0–1000 och positionssystemet (tiobasklossar, tallinje)
2. [ ] Talkamrater, tiotalsövergång och huvudräkning 0–20 (grundkrav i åk 3)
3. [ ] Addition och subtraktion 0–1000, skriftlig metod med växling, rimlighet (krav: skriftligt 0–200)
4. [ ] Textuppgifter med stapelmodell: del–helhet, sedan jämförelse ("fler än", "färre än" – även lurade varianter), sedan förändring (före–efter). Små tal.
5. [ ] Multiplikation och division: lika grupper, rader och kolumner, tabellerna 2, 5, 10 → 3, 4 → 6–9; "dubbelt" och "hälften"
6. [ ] Stapelmodell för multiplikation och division ("tre gånger så många", "dela lika") – det är just detta Singapore lägger i P3, alltså åk 3
7. [ ] Enkla bråk: del av helhet och del av antal. Bråk med stapel (helheten i lika delar) som förberedelse – i Singapore kommer det i P4
8. [ ] Mätning: längd, massa, volym, klockan och tid
9. [ ] Geometri: former, kroppar, symmetri, lägesord
10. [ ] Algebra: likhetstecknet, obekanta tal (`□ + 7 = 15`), mönster
11. [ ] Statistik och sannolikhet: tabeller, stapeldiagram, slumpförsök

### Fas 4 – Repetitionsmotor och föräldravy (1–2 kvällar)
- [ ] Spara resultat per område i `localStorage`.
- [ ] Varje pass blandar ca 60 % aktuellt + 40 % repetition; områden som gått fel kommer tillbaka tidigare.
- [ ] Ingen uppgift av samma typ två gånger i rad.
- [ ] Enkel föräldravy (bakom en "håll inne"-knapp): vad har gjorts, vilka uppgiftstyper är svåra, förslag på nästa ankaruppgift.
- [ ] Export/import av framsteg som JSON (om paddan byts eller webbläsardata rensas).

### Fas 5 – Utskriftspaket
- [ ] Per område: ankaruppgift + 2–3 övningsblad + facit.
- [ ] "Matematikdagbok": blad med plats för att rita och skriva "så här tänkte jag".
- [ ] Blandade repetitionsblad (veckoblad).

### Fas 6 – Utvärdera och justera (löpande)
- [ ] Var tredje vecka: kort koll (10 uppgifter från tidigare områden) – se vad som sitter efter tid, inte direkt efter övning.
- [ ] Räkna med att det nya arbetssättet kan kännas tyngre de första veckorna (det syntes i en engelsk studie). Utvärdera inte för tidigt.
- [ ] Fråga henne vad som är roligt och tråkigt. Justera längd och svårighet.

## Öppna frågor

- Vilket läromedel använder klassen, och vilket område är de på nu?
- Har ni Apple Pencil av vilken generation, och vilken iPadOS-version?
- Ska sidan ha ett tema som hon väljer (djur, fotboll, rymden)? Lätt att lägga till senare.
