# Helder Advies

Een responsive Nederlandstalige website voor Helder Advies met de nadruk op persoonlijk vermogensbeheer. De volledige website bestaat uit HTML, CSS, JavaScript en lokaal opgeslagen afbeeldingen en lettertypen.

## Publiceren met GitHub Pages

De websitebestanden staan direct in de hoofdmap van deze repository. Er is geen installatie, framework of buildstap nodig.

Stel onder **Settings → Pages** de bron in op **Deploy from a branch**, branch **main**, map **/ (root)**. Het bestand `.nojekyll` zorgt ervoor dat GitHub Pages de bestanden rechtstreeks publiceert.

## Lokaal bekijken

Start vanuit deze map een eenvoudige webserver, bijvoorbeeld:

```sh
python3 -m http.server 3000
```

Open daarna `http://localhost:3000`.

## Bestanden

- `index.html`: korte introductie met doorkliklinks naar de aparte pagina’s.
- `pages.css`: gedeelde vormgeving van de subpagina’s, profielen en paginanavigatie.
- `styles.css`: responsive vormgeving.
- `app.js`: mobiel menu, doorverwijzing van oude homepage-ankers en het e-mailformulier.
- `assets/`: afbeeldingen, favicon en lokaal gehoste lettertypen.

## Functionaliteit

- Mobiele navigatie met toetsenbordbediening.
- Aparte pagina’s per hoofdonderwerp, met gewone links in het menu, op de homepage en in de footer.
- Een expertise-overzicht met eigen pagina’s voor vermogensbeheer, financiële planning en duurzaam beleggen.
- Veelgestelde vragen en kosten op eigen pagina’s.
- Het contactformulier maakt een `mailto:`-concept in het eigen e-mailprogramma van de bezoeker. Het verstuurt niets automatisch en slaat geen persoonsgegevens op. De bezoeker moet het concept zelf verzenden.
- Geen trackingcookies of externe analyseprogramma’s; afbeeldingen en lettertypen worden lokaal geladen.

## Contentbronnen

De inhoud is gecontroleerd op [helderadvies.eu](https://www.helderadvies.eu/) en de pagina’s `/vermogensbeheer`, `/onze-werkwijze`, `/over-ons`, `/duurzaam-beleggen`, `/kosten-en-voorwaarden`, `/nazorg-en-contact` en `/privacy-en-klachten`.

Contactgegevens op de bronwebsite spreken elkaar tegen. Daarom is alleen het herhaald aangetroffen e-mailadres `info@helderadvies.nl` overgenomen. De algemene tarieven worden getoond zonder berekening bij grensbedragen; het persoonlijke voorstel bepaalt de exacte kosten.

## Visuele bronnen

Foto’s: Unsplash, lokaal opgeslagen. Hero: `photo-1473448912268-2022ce9509d8` (bosmeer). Tweede beeld: `photo-1441974231531-c6227db76b6e` (bospad). Lettertypen: Manrope en Cormorant Garamond via Google Fonts, lokaal gehost. De bijbehorende SIL Open Font License-bestanden staan in `licenses/`.

## Validatie

JavaScript-syntaxis, lokale assets, interne ankers, unieke IDs en ARIA-verwijzingen zijn statisch gecontroleerd. De pagina’s worden met headless Chromium gecontroleerd op navigatie, werking en mobiele weergave.

## Opdracht Beleggen in Box 3

De pagina [`box3.html`](box3.html) bevat een interactieve jaarvergelijking voor 2026, uitleg over sparen en beleggen, de vrijstelling, de tegenbewijsregeling, controleerbare bronlinks en de uitgewerkte oefencasus van Frank en Jennifer. De pagina is bereikbaar vanuit de hoofd- en mobiele navigatie, een blok op de homepage en de footer.

- [`box3-engine.mjs`](box3-engine.mjs): zuivere rekenfuncties met 2026-parameters en aparte verwerking van interne fondskosten en externe kosten.
- [`box3.js`](box3.js): invoer, uitkomst, uitsplitsing, scenariokeuze en afdrukken.
- [`box3.css`](box3.css): responsive vormgeving en afdrukweergave.
- [`downloads/conclusie-frank-en-jennifer.docx`](downloads/conclusie-frank-en-jennifer.docx): de individuele conclusie, visueel gecontroleerd als één A4.
- [`tests/box3-engine.test.mjs`](tests/box3-engine.test.mjs): onafhankelijke controles van belastingen, vrijstelling, kindreserve, partners, kosten, verlies en omslagpunt.

Tests uitvoeren zonder installatie:

```sh
node --test tests/box3-engine.test.mjs
```

De rekentool gebruikt uitsluitend banktegoeden en gewone beleggingen zonder box 3-schulden of andere bezittingen. Het vermogen is een heel jaar gelijk en aanwezig op 1 januari. De forfaitaire heffing is de standaard; de optie tegenbewijs is een indicatie op basis van gesimuleerde opbrengst, geen aangetoonde fiscale uitkomst. Persoonlijke heffingskortingen en de verdeling tussen fiscale partners worden niet geoptimaliseerd.

De casus telt de voor kinderen gereserveerde €100.000 mee in het gezamenlijke vermogen van €450.000. Bestaand buffervermogen is niet gekwantificeerd in de casus en is daarom geen verzonnen klantgegeven: de bezoeker kan het aanvullen. De casus vermeldt ook geen datum van overlijden/verkrijging, kinderleeftijden of vastgesteld risicoprofiel. De één-A4-conclusie en de website benoemen deze aannamen.

Broncontrole: 25 november 2026. De voorlopige 2026-spaarforfaits, actuele marktrentes en kosten moeten bij een latere actualisering opnieuw worden gecontroleerd. Rente 2,29% is een ongewogen steekproef van 42 aangeboden rentes bij een referentiesaldo van €20.000 (RevoSave), geen gegarandeerd jaargemiddelde voor de klant. De profielrendementen zijn externe Rabobank-scenario’s vóór kosten; ze stellen geen persoonlijk passend profiel vast. Kosten 1,10% zijn een voorbeeld van 0,85% externe vergoeding over het gehele bedrag en 0,25% interne fondskosten; de exacte offerte kan afwijken.

De oorspronkelijke opdracht en klantcasus worden niet als bestanden gepubliceerd. Het Moodle-peerfeedbackformulier, twee echte beoordelingen door studenten en inlevering in FeedbackFruits horen bij de uitvoering door de student; deze repository bevat geen verzonnen feedback of indieningsbewijs.

Voor deze toevoeging zijn 19 financiële tests en 15 headless-browsercontroles geslaagd. Browsercontroles omvatten de casus, scenario- en invoerwijzigingen, verlies en tegenbewijs, kostenvalidatie, printen, de Word-download, mobiele navigatie en breedtes van 375, 768 en 1440 pixels. De conclusie is als één A4 gerenderd en visueel gecontroleerd.


## Paginastructuur

| Pagina | Inhoud |
| --- | --- |
| `index.html` | Korte homepage met introductie en doorkliklinks |
| `expertise.html` | Overzicht van de drie adviesonderwerpen |
| `vermogensbeheer.html` | Doelen, horizon, draagkracht en afspraken |
| `financiele-planning.html` | Samenhang tussen vermogen, pensioen en buffer |
| `duurzaam-beleggen.html` | Duurzame voorkeuren, criteria en beperkingen |
| `werkwijze.html` | Kennismaken, inventariseren, voorstel en evaluatie |
| `klantreis.html` | Acht beknopte stappen van oriëntatie tot nazorg en afronding |
| `over-ons.html` | Missie, visie, positionering en de profielen van Nils de Goede en Jelle Koenes |
| `onze-visie.html` | Visie op vermogen en persoonlijke doelen |
| `kosten-en-voorwaarden.html` | Vergoeding, bijkomende kosten en voorwaarden |
| `veelgestelde-vragen.html` | Algemene vragen en antwoorden |
| `contact.html` | E-mail en kennismakingsformulier |
| `privacy.html` | Uitleg over gegevens en het e-mailformulier |
| `box3.html` | Bestaande uitleg en interactieve rekentool |

De persoonlijke profielen op ‘Over ons’ zijn overgenomen uit het door de gebruiker aangeleverde document `helder adviseurs.docx`. De eigen stem en ambities blijven behouden. Alleen de schrijfwijze van Helder Advies is gelijkgetrokken. Er zijn geen opleidingen, certificeringen, ervaring of resultaten bij verzonnen. De decoratieve initialen zijn geen portretfoto’s. Het oorspronkelijke document wordt niet als bestand gepubliceerd.

Voorheen gedeelde homepage-links naar `#visie`, `#expertise`, `#werkwijze`, `#over-ons` en `#contact` verwijzen met JavaScript door naar de bijbehorende pagina. De gewone navigatie werkt ook zonder JavaScript. De bestaande box 3-rekenmethode, bronnen en download blijven beschikbaar.


## Klantreis en organisatie-identiteit

De pagina `klantreis.html` vat de door de gebruiker aangeleverde customer journey samen in acht stappen. De pagina is vanuit het desktopmenu, het mobiele menu, de footer en de pagina Onze aanpak bereikbaar. Zij gaat over vermogensbeheer voor 55-plussers vanaf €75.000. De bron beschrijft een ontworpen klantreis voor een fictief onderwijsconcept. Reactietermijnen, rapportagesystemen en beveiligde portalen uit de voorstellen worden niet als reeds gerealiseerde functionaliteit gepresenteerd. Er zijn geen klantinterviews of prestaties bij verzonnen.

Onder `over-ons.html#missie-visie-positionering` staan de missie, visie en positionering uit het tweede aangeleverde document. Die beschrijven een bredere ontwikkelrichting met hypotheek- en beleggingsadvies, een focus op pensionering, energiebesparing, hernieuwbare energie en minder uitstoot. De afbakening tot vermogensbeheer geldt voor de klantreis; de bredere combinatie staat als ontwikkelrichting op Over ons. SDG 7 en SDG 13 worden als richtinggevend gepresenteerd, niet als keurmerk. Alle negen bestaande persoonlijke profielparagrafen zijn behouden. De oorspronkelijke documenten worden niet als downloads gepubliceerd.

De toevoeging is gecontroleerd met zeven browsercontrolegroepen, zonder resterende fouten: alle veertien pagina’s laden, de nieuwe inhoud en verwijzingen kloppen, de bestaande profielen zijn behouden en de box 3-rekentool werkt nog. De header en nieuwe pagina’s zijn gecontroleerd op 320, 375, 768, 850, 900, 1024 en 1440 pixels. Een breedteprobleem van de bestaande natuurfoto op 320 pixels is verholpen en opnieuw getest.

## Thema wijnrood en champagne

Het goedgekeurde thema gebruikt wijnrood `#7B2D3F`, warm champagne `#E7D5BD` en crème `#F7F3EC`. Champagne vervangt het eerdere saliegroen. De kleuren en afgeleide tinten staan centraal in `styles.css`. De bestaande componentnamen `--forest`, `--gold` en `--sage` blijven als aliassen bestaan; de `--sage`-varianten wijzen nu naar de overeenkomstige champagnekleuren. Wijnrood vormt de hoofdkleur voor titels en knoppen, champagne voor ondersteunende vlakken en crème voor de achtergrond. Donkere wijnvlakken gebruiken lichte tekst; champagnevlakken donkere tekst. Muted tekst en formulierlijnen gebruiken bijpassende warme bruintinten met voldoende contrast. De favicon en versies van de stylesheetverwijzingen sluiten aan op de wijziging.

Het champagnethema is gecontroleerd op alle veertien pagina’s en twintig combinaties van pagina en schermbreedte (320, 375, 768, 900 en 1440 pixels). De controle vond geen contrastfouten voor zichtbare tekst op egale vlakken, horizontale overloop, ontbrekende bestanden of JavaScript-fouten. Ook het mobiele menu, toetsenbordfocus en de bestaande box 3-rekenuitkomsten zijn gecontroleerd.

## Volledige uitwerking van de aanpassingsprompts — 16 december 2026

De nieuwste aanpassingsprompts zijn verwerkt in de volledige statische website. Het oorspronkelijke wijnrode/champagne thema blijft behouden. Alle pagina’s maken de onderwijsstatus duidelijk. Nieuwe routes staan in het gedeelde menu; het contactformulier is een demo zonder verzending. Jelles oorspronkelijke profiel is exact behouden.

Zie [het verslag per prompt, bronafwijkingen, testrapport en de eindchecklist](reports/uitwerking-per-prompt.md) voor de complete uitwerking en open inhoudelijke controlepunten. Dit verslag beschrijft de huidige versie en gaat vóór historische beschrijvingen hierboven. Tarieven worden per schijf berekend; `cost-engine.mjs` bevat de bevestigde berekening. De fiscale module is ongewijzigd; alleen de kosteninvoer en bijbehorende Box 3-casus/Word-download zijn aangepast.

Lokaal bekijken: `python -m http.server 3000`. Controleer financiële berekeningen met `node --test tests/*.test.mjs`. De volledige bronbestanden worden vanuit `main` gepubliceerd via GitHub Pages; er is geen aparte bouwstap.

## Navigatie en benamingen bijgewerkt

Op verzoek staat Huisfonds nu in het hoofdmenu en Klantreis in het extra menu. De routes blijven gelijk. De labels zijn overal “Uw bescherming” en “Fiscale vermogenscheck”. De algemene teksten over de onderwijsstatus en het ontbreken van echte dienstverlening zijn verwijderd van de website en uit de Word-conclusie. Eerdere beschrijvingen van die banners hierboven en in het verslag per prompt beschrijven de vorige versie.

## Contactpresentatie bijgewerkt

De contactpagina gebruikt de gewone labels “Uw naam”, “E-mailadres” en “Kennismaking aanvragen”, met het door de maker opgegeven contactadres `Helder@advies.nl`. Na invullen verschijnt een lokaal overzicht met een bedanktekst; de gegevens kunnen worden aangepast. Er worden op verzoek geen e-mails verstuurd en geen formuliergegevens op een server opgeslagen. FAQ, privacy, contactverwijzingen en kennismakings-CTA’s zijn hiermee gelijkgetrokken. De nieuwe contactflow is gecontroleerd op invoervalidatie, veilige tekstweergave, toetsenbordfocus, aanpasbaarheid, afwezigheid van netwerkverzending en schermbreedtes van 320, 375, 768 en 1440 pixels.

## Portretten bij Over ons

De later aangeleverde originele JPG’s staan compact bij de profielen: zwart overhemd bij Nils de Goede, lichtblauw overhemd bij Jelle Koenes. De afbeeldingen zijn 160 pixels breed op grotere schermen en 128 pixels op mobiel, met behoud van hun verhouding. Beide beelden hebben alt-teksten, vaste bronafmetingen en lazy loading. De profielteksten en persoonlijke gegevens zijn behouden. De beeldbestanden zijn onbewerkt overgenomen.
