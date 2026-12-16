# Helder Advies — uitwerking per prompt en controleverslag

> Latere portretwijziging op verzoek van de makers: de aangeleverde foto met zwart overhemd staat bij Nils, de foto met lichtblauw overhemd bij Jelle. De compacte portretten vervangen de initialen; de profielteksten blijven behouden. De eerdere beschrijving “geen foto” hieronder hoort bij de oorspronkelijke prompts.

> Latere contactwijziging: de presentatie bevat geen woorden als “demo” of “fictief”. Het opgegeven adres is Helder@advies.nl. Het formulier toont een lokaal aanvraagoverzicht met bedanktekst en een mogelijkheid om gegevens aan te passen. Op verzoek van de maker wordt geen e-mail verstuurd. De beschrijving van het oude formulier hieronder is historisch.

> Latere wijziging op verzoek van de maker: Huisfonds staat nu in het hoofdmenu, Klantreis in het extra menu. De labels zijn “Uw bescherming” en “Fiscale vermogenscheck”. Algemene onderwijsdisclaimers zijn van de website en uit de Word-conclusie verwijderd. De beschrijving en tests hieronder gaan over de eerdere oplevering.

Uitvoering en broncontrole: **16 december 2026**. Dit verslag hoort bij de volledige websitebestanden in deze repository. De publicatie is het onderwijsconcept van Nils de Goede en Jelle Koenes.

## Gebruikte versies en bevestigingen

Volledig gelezen: `Helder_Advies_Aangepaste_Prompts jj.docx`, `selectie vermogensbeheerders (1).docx`, `2_Selectie_beleggingsfondsen (1) (1).docx` en het later aangeleverde `Helder_Advies_Verdienmodel_ZONDER_HYPOTHEEK.docx`. De eerdere duurzaamheidspositionering is als achtergrond gelezen; de nieuwste prompts bepalen het huidige aanbod. De bestaande website was gebaseerd op commit `1fbf566`.

Tijdens de uitvoering heeft de maker bevestigd dat de beheervergoeding **per schijf** wordt berekend en dat de **peildatum van de opgegeven portefeuillewaarden 16 december 2026** is. De laatste bevestigingen gaan vóór afwijkende oudere rekenvoorbeelden. Het nieuwe verdienmodel bevat ook begrotingsaannames over vier aandeelhouders; de website gaat volgens de aanpassingsopdracht over Nils en Jelle. Er zijn geen extra eigenaren of gerealiseerde ondernemingscijfers toegevoegd. Het ontbreken van eenmalig advies en abonnement in dat vereenvoudigde model is niet opgevat als intrekking van de expliciete tarieven in de aanpassingsprompts.

## Problemen in volgorde van prioriteit

1. De eerdere site kon de indruk wekken dat er echte financiële diensten werden verleend. De verplichte onderwijsstatus ontbrak op veel pagina’s.
2. Diensten, doelgroep en kosten waren niet overal gelijk. De kostenpagina bevatte niet-bevestigde uitspraken over het ontbreken van bepaalde kosten. De staffel was nog niet gedefinieerd als een berekening per schijf.
3. De nieuwe onderwijsonderdelen ontbraken: wettelijke kaders, fondsselectie, huisfonds en netwerk/markt. De klantreis was te beknopt voor de opdracht.
4. Het contactformulier verwees naar een niet voor dit schoolproject bevestigd e-mailadres. Het was geen duidelijke demo.
5. Enkele brondocumenten waren verouderd, niet meer bereikbaar of betroffen andere fondsklassen. Actuele gegevens mochten niet met de oorspronkelijke oefenscores worden vermengd.
6. Er waren geen eigen 404-pagina en geen uniforme routes naar de nieuwe onderdelen. Op de uitgebreidere pagina’s was grotere leestekst nodig.

Deze punten zijn binnen de opdracht aangepakt. Ontbrekende inhoudelijke gegevens zijn niet ingevuld op basis van aannames.

## Uitwerking per prompt

| Prompt | Uitwerking en volledige bestanden | Nog te controleren |
|---|---|---|
| 0 — uitgangspunten | Alle 19 HTML-pagina’s hebben bovenaan en in de footer de exacte onderwijsdisclaimer. Aanbod, doelgroep, minimumvermogen en aanspreekvorm zijn gelijkgetrokken. Bestaande kleuren en lettertypen blijven. | Contractuele en juridische open punten hieronder. De wachtroutine uit prompt 0 is niet toegepast: de chatopdracht vroeg alle prompts uit te voeren. |
| 1 — missie, visie, positionering | `onze-visie.html` bevat de aangeleverde missie en visie, doelgroep, positionering, drie waardenkaarten, diensten en links naar kosten. Verwijzingen op `index.html` en `over-ons.html`; menu-item op alle pagina’s. CBS en AFM gecontroleerd, met brondata en beperkingen van de doelgroepclaim. | De CBS-prognose is uit 2024 en uitdrukkelijk als oudere prognose aangeduid. |
| 2 — bescherming | `wettelijke-kaders.html`: vier fasen, begrijpelijke uitleg, klachtennorm als eigen voorstel, bronlinks, datum en mobiele uitklappers. AFM-uitleg over vergunningen, geschiktheid, Wwft en duurzaamheidsvoorkeuren gelezen; AVG-bron gelezen. Geen Kifid-aansluiting geclaimd. | Wettenbank gaf een browserblokkade. Actuele consolidaties en precieze toepasselijkheid van alle genoemde Wft/Wwft-artikelen blijven expliciete `[INVULLEN]`-punten. De projectverwijzing 2:80 is niet als vergunningbasis voor beleggingsondernemingen overgenomen. Ook 2:96 is gemarkeerd voor controle in de wetstekst. |
| 3 — klantreis | `klantreis.html`: acht stappen, elk met vijf onderdelen, klikbare tijdlijn, fictieve Marianne en links naar bescherming. `werkwijze.html` blijft een samenvatting in vier stappen. | Geen opzegvoorwaarden toegevoegd. |
| 4 — Nils | `over-ons.html`: zes aangeleverde alinea’s, tekst over studentenbezoek op 28 oktober 2026; geen foto, opleiding of accreditatie toegevoegd. | Geen persoonlijke ontbrekende feiten ingevuld. |
| 5 — diensten | `expertise.html`, `vermogensbeheer.html`, `financiele-planning.html`, `klantreis.html`, kosten, visie en FAQ onderscheiden advies, abonnement, beheer, plan en actualisatie. Workshop en gratis kennismaking staan apart. | Geen extra pakketinhoud of gesprekfrequenties toegezegd. |
| 6 — fondsen | `fondsen.html`: vier fondskaarten en huisfondskaart, vergelijkingstabel, beheerdersmatrix, alle oorspronkelijke deelscores en wegingen. Oefenscores zijn behouden. Nieuwe KID’s/factsheets zijn apart verwerkt met klasse, datum en afwijkingen. | Robeco Euro SDG Credits: exacte projectklasse/ISIN en actuele kosten nog bevestigen. Historische stukken die niet opnieuw bij de aanbieder konden worden gelezen zijn expliciet niet als actuele vergelijking aangemerkt. Groenfonds: verschil KID/factsheet-kostendefinitie laten verklaren. |
| 7 — aanbod opschonen | Verwijderd uit `over-ons.html`, `expertise.html` en `financiele-planning.html`: oude verwijzingen naar hypotheekadvies of woningfinanciering als dienst. Geen leentool aangetroffen. Verwijderd uit kostenpagina: onbevestigde beloften dat bepaalde instap-, uitstap- of opzegkosten niet bestaan. Box 3 blijft. | Woorden als kredietrisico horen bij de uitleg over obligaties en zijn geen aanbod van krediet. |
| 8 — duurzaamheid | `duurzaam-beleggen.html`: definitie SDG 7/13, vier selectiestappen, voorlopige fondscontrole, grenzen van labels, beleidsvoornemen voor jaarlijkse controle, bronvermelding bij de historische Robeco-zaak en herstel. Geen verzonnen incidenten toegevoegd. | Goedkeuring en precieze uitsluitingsgrenzen ontbreken; `[INVULLEN]`. Daardoor is een definitieve toets per fonds niet mogelijk. |
| 9 — beleggingsroutes | `klantreis.html`: drie routes met het verschil in beslissingsbevoegdheid, de bevestigde maandfrequentie, kosten/risico’s, bescherming, buffer, horizon, spreiding, pensioen en zeven begrippen. | Geen doorlopende dienst toegevoegd aan eenmalig advies. |
| 10 — Box 3 | `box3.html`: drie zinnen ‘In het kort’, afzonderlijke 2027-uitleg, actuele officiële 2027-gegevens met onderscheid voorlopig/vastgesteld, brondata, eigen kostenlink, mobiele tabellen en herrekende casus. Word-download volledig aangepast. | De precieze officiële fiscale groenregeling vanaf 2027 is niet bevestigd uit de gelezen officiële pagina’s en staat daarom open. De nieuwe stelselplannen zijn als voorstel beschreven. |
| 11 — kosten | `kosten-en-voorwaarden.html`, `cost-engine.mjs`, `costs.js`: alle bevestigde tarieven, staffel per schijf, fondskosten/externe kosten apart, aangepaste modelcasus en geteste calculator. | Waarderingsmethode kwartaal, overige contract-/opname-/opzegvoorwaarden en aanvullende btw-specificatie vaste diensten: `[INVULLEN]`. |
| 12 — huisfonds | `huisfonds.html`: exacte zes kerncijfers, acht eindposities, tien transactiegroepen, staafdiagram en cirkeldiagram, concentratieberekening, bronverschillen en transparantietekst. Peildatum is bevestigd. | Bevat de eindstand van 9 ASML-aandelen de aankoop van 12 november al? Wat betekent de getoonde oorspronkelijke waarde €99.313? Beide blijven open, zonder eigen verklaring. |
| 13 — netwerk en markt | `netwerk-en-markt.html`: onderzochte fondshuizen, beoogde contacten, historische en actuele context met bronnen, studentenbezoek van beide makers op 28 oktober 2026. | Er zijn geen partners, concrete congreslessen of sprekers toegevoegd. Officiële groenregeling vanaf 2027 blijft gekoppeld aan het open punt bij Box 3. |
| 14 — verdiept profiel | Nils’ aangeleverde profiel behouden als volledige basis. Geen eigen leerervaringen of ontwikkeldoelen verzonnen. Jelles volledige oorspronkelijke profiel staat byte voor byte ongewijzigd in `over-ons.html`; profiel-CSS is niet aangepast. | Geen extra profielinformatie nodig voor de bevestigde tekst. |
| 15 — totale verbetering | Uniforme navigatie met desktopuitklapper en mobiel menu, grotere tekst voor nieuwe inhoud en homepage, kruimelpaden, `404.html`, unieke metadata, toegankelijke tabellen, toetsenbordbediening en veilige demowerking. `app.js`, `project.css` en alle HTML-pagina’s bijgewerkt. | Inhoudelijke open punten zijn zichtbaar; de controleclaim is geen gebruikersonderzoek. |
| 16 — laatste controle | Zie de onderstaande checklist. Volledige bestanden staan in de repository, geen losse fragmenten. | Open punten zijn per onderdeel gespecificeerd. |

## Belangrijkste bronafwijkingen

- **Wettenbank:** Nederlandse wetsteksten konden niet worden gelezen door de browsercontrole. De AFM-pagina’s waren wel beschikbaar. De site doet daarom niet alsof alle artikelverwijzingen definitief zijn gecontroleerd.
- **Aandelenrendement Triodos:** de opgegeven KR-cap-reeks 2021–2025 is bevestigd in de Britse update van 11 februari 2026. De benchmark is naar GBP omgerekend. De reeks is geen euroreeks van de huidige Z-dis-klasse. Dit is op de fondskaart uitgelegd.
- **Triodos-aandelen en obligaties:** actuele KID’s van 8 april 2026 en factsheets november 2026 voor Z-dis gelezen. Kosten zijn gekoppeld aan die klassen; de oude KR-KIID werkte niet meer.
- **Energiefonds:** nieuw KID Z2-cap van 30 juni 2026 noemt 2,54% beheer/administratie/exploitatie, 0,05% geschatte transactiekosten en 0,50% uitstapkosten. Dit is duidelijk onderscheiden van de oude 2,60% en van Helder-tarieven. Handel maandelijks bevestigd.
- **Robeco Smart Energy D-EUR:** de ontbrekende D-klassekosten zijn aangevuld met 1,72% lopende kosten uit de gecontroleerde productinformatie, gegevens per 31 oktober 2026. De oude goedkopere I-klasse geldt niet als vervanging.
- **Groenfonds:** Triodos meldt vervallen fiscale groenstatus per 1 april 2026. SFDR-artikel 9 betekent geen fiscale groenstatus. R-dis-factsheet november 2026 noemt 0,85% beheer, maar 1,04% lopende kosten. Bij Z-dis wijkt het KID van 30 juni 2026 (0,95%) af van de factsheet (1,04%); dit is een controlepunt, niet weggepoetst.
- **Robeco SDG Credit Income FH-EUR:** gecontroleerde productinformatie noemt 0,71% lopende kosten, tegenover 0,72% in het project. Oude éénjaarsrendementen zonder duidelijke datum zijn niet als actueel gepresenteerd.
- **Fiscale gegevens 2027:** Belastingdienst noemt 1,27% bankforfait voorlopig, 6,38% overige bezittingen vastgesteld, 36% tarief en €60.280 / €120.560 heffingsvrij vermogen. Deze gegevens zijn apart gehouden van de 2026-rekentool. Het nieuwe stelsel staat volgens de gecontroleerde Rijksoverheidpagina nog in de voorstelfase, met beoogde invoering uiterlijk 1 januari 2029.

## Wijziging in de berekeningen

De fiscale module `box3-engine.mjs` is **niet gewijzigd**. De maker heeft de **kostenstaffel per schijf bevestigd**. Daarom is een eerdere kostenaanname gecorrigeerd:

| Onderdeel | Oud voorbeeld | Huidige uitwerking |
|---|---:|---:|
| €250.000 beheervergoeding | €2.125: 0,85% over het hele bedrag | €2.500: eerste schijf ×1,00% |
| €250.000 inclusief aangenomen 0,25% fondskosten | Niet als definitieve staffeluitkomst vastgesteld | €3.125 per jaar, overige externe kosten niet inbegrepen |
| €350.000 beheervergoeding in de Box 3-casus | €2.975 | €3.350 |
| €350.000 totale kosten, met 0,25% fondskosten | €3.850 | €4.225 |
| Netto gemengd scenario, gehele €450.000 | €10.385,16 | €10.010,16 |
| Netto alles sparen | €8.778,43 | €8.778,43 |
| Verschil na kosten en belasting | €1.606,72 | €1.231,72 |
| Omslagpunt bruto rendement | circa 4,64% | circa 4,75% |

De tool rekent met het volledige kostenpercentage **1,207142857…%** voor de oefencasus, niet met de afgeronde 1,21%. Andere invoerbedragen passen de kosten niet automatisch aan; dit staat bij het veld. De kostenpagina heeft wel een afzonderlijke staffelcalculator. De Word-download volgt exact dezelfde casus en rekent met ongeronde bedragen.

## Testrapport

- **24 financiële tests geslaagd:** de 19 bestaande Box 3-tests en 5 nieuwe controles voor schijfgrenzen, kosten, ongeldige invoer en de gewijzigde casus. Commando: `node --test tests/*.test.mjs`.
- **19 HTML-pagina’s:** succesvol geladen, unieke paginatitel en beschrijving, één hoofdtitel, uniforme navigatie/footer, exacte onderwijsdisclaimer, risicotekst en aanwezige alt-teksten.
- **Interne bestanden en ankers:** geen ontbrekende doelen of dubbele ID’s gevonden.
- **Responsief:** homepage, profielen, klantreis, Box 3, kosten, fondsen, huisfonds, wettelijke kaders en netwerk gecontroleerd op 320, 375, 768, 900 en 1440 pixels: 45 combinaties zonder horizontale pagina-overloop. Brede tabellen hebben een eigen scrollgebied.
- **Contrast:** geen fouten gevonden in de gecontroleerde zichtbare tekst op egale vlakken. Foto-overlays zijn visueel bekeken; de automatische contrastcontrole doet daar geen definitieve uitspraak over.
- **Browserwerking:** geen consolefouten, mislukte requests of ontbrekende lokale bestanden bij het laden van de pagina’s.
- **Interacties:** mobiel menu en daadwerkelijke navigatie, desktopuitklapper en Escape, uitklappers wettelijke fasen via toetsenbord, beide rekenhulpen, kostenwijziging en de demo-aanvraag gecontroleerd.
- **Contact:** na het laden veroorzaakt invullen/verzenden van de demo geen netwerkverzoek. De bevestiging meldt expliciet dat niets is verstuurd of opgeslagen.
- **Download:** de bijgewerkte Word-download levert een geldig DOCX-bestand; inhoud is na opslaan teruggelezen en vergeleken met de nieuwe casus.
- **Bronlinks:** 42 unieke externe links gecontroleerd. De twee Wettenbank-links geven een browsercontrole, die op de website als beperking staat. De overige 40 links waren bereikbaar; bereikbaarheid alleen is geen volledige inhoudelijke bevestiging van elke externe bron.
- **Profielbehoud:** Jelles volledige oorspronkelijke profielmarkup is exact behouden. Nils’ zes alinea’s zijn vergeleken met de aangeleverde tekst.

Er is geen gebruikersonderzoek uitgevoerd en er worden geen onderzoeksresultaten op de website geclaimd.

## Checklist prompt 16

| Onderdeel | Status | Pagina’s | Wat nog mist of openstaat |
|---|---|---|---|
| 1. Missie, visie, positionering | Staat erop | `onze-visie.html`; links op home en over ons | Geen ontbrekende bevestigde tekst |
| 2. Wettelijke kaders en disclaimer | Deels aanwezig / controle open | `wettelijke-kaders.html`; disclaimer alle 19 pagina’s | Vier gemarkeerde groepen Wft/Wwft-verwijzingen, actuele versies en toepasselijkheid |
| 3. Klantreis | Staat erop | `klantreis.html`, `werkwijze.html` | Contractvoorwaarden niet verzonnen |
| 4. Profielen | Staat erop | `over-ons.html` | Jelle exact behouden; Nils volgens aangeleverde tekst |
| 5. Fondsen | Deels aanwezig / broncontrole open | `fondsen.html`, `huisfonds.html` | Robeco-obligatieklasse/kosten; discrepantie Groenfonds-documenten; enkele oude broncijfers niet opnieuw bevestigd |
| 6. Duurzaamheidsstrategie | Deels aanwezig / beleid open | `duurzaam-beleggen.html` | Goedgekeurde uitsluitingen en grenswaarden: `[INVULLEN]` |
| 7. Advies, abonnement, beheer | Staat erop | Diensten, klantreis, kosten, FAQ | Alleen bevestigde inhoud en frequentie |
| 8. Plan en actualisatie | Staat erop | `financiele-planning.html`, diensten, kosten | Geen onbevestigde extra’s |
| 9. Box 3 en tool | Staat erop / fiscale uitbreiding deels open | `box3.html`, Word-download | Officiële groene regeling vanaf 2027: `[INVULLEN]`; fiscale module behouden |
| 10. Kostenstructuur en tarieven | Staat erop / voorwaarden deels open | `kosten-en-voorwaarden.html` | Waardering per kwartaal, overige voorwaarden en aanvullende btw-specificatie vaste diensten: `[INVULLEN]` |
| 11. Huisfonds | Staat erop / aansluiting deels open | `huisfonds.html` | Peildatum bevestigd; ASML-aansluiting en betekenis €99.313: `[INVULLEN]` |
| 12. Netwerk en markt | Staat erop | `netwerk-en-markt.html` | Geen echte samenwerking geclaimd; fiscale groencontrole blijft open bij Box 3 |
| 13. Toegankelijkheid en techniek | Staat erop / gecontroleerd | Alle pagina’s | Geen technische blokkade gevonden in de uitgevoerde controles; geen claim van een volledige formele toegankelijkheidscertificering |

## Alle aangepaste en nieuwe bestanden

Aangepast: `app.js`, `index.html`, `box3.html`, `contact.html`, `duurzaam-beleggen.html`, `expertise.html`, `financiele-planning.html`, `klantreis.html`, `kosten-en-voorwaarden.html`, `onze-visie.html`, `over-ons.html`, `privacy.html`, `veelgestelde-vragen.html`, `vermogensbeheer.html`, `werkwijze.html`, `downloads/conclusie-frank-en-jennifer.docx` en `README.md`.

Nieuw: `404.html`, `wettelijke-kaders.html`, `fondsen.html`, `huisfonds.html`, `netwerk-en-markt.html`, `project.css`, `cost-engine.mjs`, `costs.js`, `tests/cost-engine.test.mjs` en dit verslag. Bestaande `styles.css`, `pages.css`, `box3.css`, afbeeldingen, lettertypen en de fiscale rekenmodule zijn behouden.
