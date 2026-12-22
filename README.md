# Akutkompassen – webbapp (v10, version ak-v10s4-cf)

Nytt i v10: appen är uppdelad i en liten startsida och separata datafiler per område (`ak_*.json`). Den öppnar direkt, hämtar PM-texten i bakgrunden och fungerar offline efter första besöket. Svenska och internationella riktlinjer visas som länkar till utgivaren. Deras fulltext lagras inte i appen och kräver internet; titlar, beskrivningar och sökord är sökbara lokalt.

## Gränssnitt ak-v10s4-cf

Startsidan skiljer mellan **Lokala PM** (Region Uppsala / DocPlus) och **Externa riktlinjer** (svenska och internationella utgivare). Källtypen syns även i sökresultat, sparade dokument och läsvyn. Indelningen i kärn-PM och andra linjen har tagits bort, liksom dess påverkan på sortering och sökpoäng. Områdeslistor sorteras alfabetiskt. Dokumentregistret och källtexterna är oförändrade.

Gränssnittet har tydligare källfilter, luftigare kort och mobilanpassad layout. Texten ”Riktlinjer är ett stöd och ersätter inte klinisk bedömning” har senare tagits bort från startsidan.

## Riktlinjer tillagda 22 september 2026

Sex källänkar har verifierats hos utgivarna. Inga nya behandlingssammanfattningar eller doseringar har införts.

| ID | Dokument | Verifierad version |
|---|---|---|
| GL82 | UKKA: akut hyperkalemi hos vuxna | Uppdaterad juli 2026, 180 sidor |
| GL83 | RCC: nationellt vårdprogram akut onkologi | 2.0, 2026-02-10 |
| GL84 | RCC: biverkningar av checkpointhämmare | 1.2, 2026-06-23 |
| GL85 | NPO Ögon: lathund akut trångvinkelattack | Bilaga B, 2026 |
| GL86 | NPO Ögon: periorbitala och orbitala infektioner | 2022-02-07, offentlig webbversion |
| GL87 | LÖF: akut stopp i trakealkanyl, barn och vuxna | Fickkort 2021 |

Källadresser, verifieringsdatum och svenska sökord finns i `ak_index.json`. Etiketten Nationellt skiljer de nya svenska kunskapsstöden från internationella riktlinjer. Områdena HEM och URO har fått tydligare namn; befintliga dokument-ID:n och sparade favoriter behålls.

Kontrollera sökningen med `node --test tests/search.test.cjs`. Testerna använder appens sökmotor och kontrollerar de nya sökorden både före och efter inläsning av PM-text.

| Fil | Vad |
|---|---|
| `index.html` | Appen (gränssnitt, sök, läsare) – liten fil |
| `ak_index.json` | Register över alla dokument (titel, år, område, länk) |
| `ak_<OMRÅDE>.json` | PM-text per område, hämtas när den behövs |
| `manifest.webmanifest` | Installerbar som app med ikon |
| `sw.js` | Offline-stöd (service worker). `VERSION` ändras vid varje släpp |
| `icon-*.png`, `apple-touch-icon.png`, `favicon.png` | Ikoner |

## Publicera / uppdatera (GitHub Desktop)

Den här mappen (`Documents/GitHub/Akutkompassen`) är en klon av repot. Claude skriver nya byggen direkt hit.

1. Öppna GitHub Desktop – ändrade filer listas under **Changes**.
2. Skriv en kort rad i **Summary** (t.ex. `v10 steg 3`) → **Commit to main**.
3. Klicka **Push origin**. Efter 1–2 minuter är https://hrafnkellstefans.github.io/Akutkompassen/ uppdaterad; telefoner hämtar nya versionen nästa gång appen öppnas med nät.

Ångra ett släpp: fliken **History** → högerklicka på committen → **Revert changes in commit** → Push origin.

## Obs

Repot är publikt. Innehållet är text ur offentliga DocPlus-PDF:er (Region Uppsala) samt titlar/länkar – inga patientdata, inga interna dokument, ingen text ur läroböcker eller internationella riktlinjer.


## Barnsektion – 23 september 2026

`/barn/` är ett separat sökbart bibliotek med 60 biblioteksposter: 31 lokala Akademiska/Region Uppsala-PM, 5 Karolinska-poster och 24 externa kunskapsstöd. Cystisk fibros samlar sju Karolinska-PM i en post under Lungsjukdomar; totalt finns fortfarande 66 källänkar. Sökning omfattar metadata och sökord, inte medicinsk fulltext. Favoriter lagras separat under `ak.barn.saved`.

`barn/data.json` innehåller dokumentdatum när verifierbart, avsändare, område och datum för länkkontroll. Datumet för länkkontroll är inte medicinsk granskning. Karolinska-PM kan vara publicerade via specialistföreningar; de attribueras till sjukhuset. Inga lokala PDF-filer har kopierats eller publicerats. Ytterligare 27 bibliotekskopior har identifierats men hålls utanför webbplatsen tills offentlig publicering har godkänts.

Barnsidan länkar direkt till original-PDF:er och riktlinjesidor. Vid ändringar uppdateras `barn/data.json`, `index.html`/`ak_index.json` och cacheversionen i `sw.js`. Service worker cachelagrar barnsidan och dess register, men aldrig externa källdokument.

### Rättningar 23 september 2026 (ak-v10s4e)

- "Skallskador" (swepem-15) pekade på SWEPEM:s sida för patientmaterial; pekar nu på SNC:s skandinaviska riktlinje för skallskador hos barn (PDF, Läkartidningen 2017).
- Osteomyelit/septisk artrit (Akademiska) och Led- och skelettinfektioner (ALB) flyttade från Trauma & ortopedi till Feber & infektion.
- 14 SWEPEM-poster länkar nu direkt till dokumentet (PDF) i stället för föreningens landningssida, med dokumentdatum och utgivare (BLF Allergi & lung, BSFI, SNPF). Anafylaxi barn pekar på BLF-AL:s riktlinje rev 2026-08-21 i stället för SFFA:s fickformat.
- Sökningen tål böjningar ("kramper" hittar "kramp", "feberkramper" hittar "feberkramp").
- Fokus stannar på valt område efter klick (tangentbord/skärmläsare).
- Dokumentspecifika sökord för krupp, bronkiolit, meningit, feberkramp, epilepsi, akut skrotum, ormbett, LAST och hyponatremi.

## 23 september 2026 – Barn (ak-v10s4f)

- Barnbiblioteket utökat från 60 till 94 dokument: nationella PM från BLF:s sektioner (endokrin/diabetes, nefrologi, reumatologi, hematologi/onkologi, kardiologi, neuropediatrik, neonatal), HLR-rådet, Löf, Läkemedelsverket, SWESEM, NPO kirurgi och Socialstyrelsen. Alla länkar går direkt till PDF hos utgivaren (kontrollerade 2026-09-23).
- Borttaget: Svampinfektioner barn (BOT), Abstinens efter sedering (BIVA), samlingssidan för cystisk fibros (`barn/cystisk-fibros.html`) och neonatalföreningens listsida – ersatt av konkreta neonataldokument.
- SWEPEM-poster länkar nu direkt till PDF; sökningen tål böjningsformer (t.ex. "kramper" hittar "kramp").
- Sparade favoriter som pekar på borttagna dokument rensas automatiskt.

## Gemensam design
Vuxen- och barnbiblioteket använder `shared.css` för samma sidhuvud, sökpanel, navigering, kort och mobilbrytpunkter. Vuxensidans läsare och fulltextsökning behålls; äldre läsarstilar ligger i ett separat CSS-lager.

## Dokumentetiketter – 27 september 2026

`NY!` avser dokumentets publicerings- eller godkännandedatum under de senaste 12 månaderna, inklusive årsdagen (UTC). `publishedOn` har företräde, därefter barnbibliotekets `date`, därefter vuxenbibliotekets `yr`. Exakta godkännandedatum har hämtats ur de befintliga PM-texternas fält ”Godkänt den”; riktlinjedatum kan anges i `publishedOn`. När endast årtal finns kvalificerar innevarande år, men föregående år behöver ett exakt datum för att styrka att dokumentet är yngre än ett år. Framtida, ogiltiga och saknade datum ger ingen etikett. Tilläggsdatum och länkkontroll påverkar aldrig etiketten.

`POPULÄR!` ersätter den gula cirkeln och visas för samma områdesledare baserat på gemensamma öppningar. Noll eller otillgänglig statistik ger ingen popularitetsetikett. Båda etiketterna kan visas samtidigt i kort, sparade urval och sökresultat.

## Kompass / Original – utseende

Den nya visuella stilen ligger separat i `appearance.css` och aktiveras enbart av `html[data-look=kompass]`. Originalets `shared.css` och läsarstilar är oförändrade. Kompass är numera det enda utseendet; växeln **Utseende → Original** i sidhuvudet är borttagen.

För att återställa originalet som standard för nya besökare: ändra `DEFAULT_LOOK` till `original` i `appearance.js`. För en fullständig återställning till originaldesignen för alla: ta bort de två `appearance`-referenserna i båda HTML-sidorna och publicera med en ny cacheversion. Förra versionen finns i Git som `5a5ef4d`. Ingen extern font eller bild behövs för det nya utseendet.

## 27 september 2026 – riktlinjer och akutrumsblad

DAS 2015 ersatt av 2025 med bibehållet GL54-ID. Tillagt SILF endokardit revision 2025, ESICM vätskeval och tydligt märkt visuell chocksammanfattning, ESVS kärltrauma, fulltextlänkar för ESO basilaris/SAH, JBDS HHS, ACEP agitation, GIC paracetamol/metanol samt tio ANZCOR-kapitel. Externa riktlinjer förblir länkar till källor.

Barnbiblioteket har en lokal PDF-sammanställning av 16 offentliga Word-källblad från SWEPEM/Karolinska. Innehållsrutornas text har satts om eftersom direktkonverteringen klippte innehåll. Kliniska uppgifter och källversioner har inte uppdaterats. Samlingen är markerad som äldre bibliotekskopia; sammanställningsdatum används inte för NY!-etiketten. Originalkällan anges i PDF och metadata.

WMS Drowning 2024 och WMS Heat Illness 2024 tillagda med länkar till utgivaren. Original-PDF:erna är sparade i ED Consultant.


## Länkkontroll och uppdatering 1 oktober 2026 (ak-v10s26-okt-lankkontroll)

Rättade länkar: 20808 Meningit och encefalit (nu DocPlusSTYR-14040), GL65 GIC Antidotlista, GL122 Löf massivt transfusionsprotokoll.

Borttagna, finns inte längre i publika DocPlus: 49801 Tyreotoxikos, 13720 Akuta larm, 196 Patientinformation hjärnskakning, 15224 Beredskapsplan, 27553 Beslut- och hänvisningsstöd triage.

Uppdaterad fulltext: 22759 Omhändertagande efter hjärtstopp, CIVA (version 9, godkänd 2026-09-29). Provtagningsschemat på sidan 8–9 är återgivet som text.

Nya länkar vuxna (GL127–GL134): HLR-rådets sammanfattning 2026, A-HLR vuxen, HLR vid trauma, drunkning, luftvägsstopp, Hjärtstopp inom hälso- och sjukvården, SFAI neuraxiala blockader och antitrombotiska läkemedel, nationellt vårdprogram gallstenssjukdom.

Nya länkar barn: Perinatal stroke, Bi- och getingstick, Trombolys till barn och ungdomar, Spontan pneumothorax. Vårdprogram Borrelia har fått datum 2026-08-31.

`tracking/documents.json` är uppdaterad; popularitetsräknaren räknar de nya dokumenten först när Cloudflare-workern har driftsatts på nytt.

## Rättningar 1 oktober 2026 (ak-v10s27-sokordning)

Sökresultat sorteras nu efter relevans i både Vuxna och Barn; popularitet avgör bara vid lika poäng. Startsidan visar 24 dokument med knappen ”Visa alla”. GL111 (AHA/ACC lungemboli 2026) länkar till DOI-adressen hos Circulation. Kortet för Meningit och encefalit visar DocPlus-numret från länken (STYR-14040). Läsarens z-index är höjt, undertiteln i sidhuvudet är större på smal skärm och rubriken ”PM & riktlinjer” har luftigare teckenavstånd.

## Rättning 1 oktober 2026 (ak-v10s32-original)

Sidan hoppade och fastnade vid rullning med styrplatta. Orsak: sökpanelen krymper när den fastnar överst, vilket ändrade sidans längd och fick `IntersectionObserver` i `usability.js` att slå av och på läget upprepade gånger. Den förlorade höjden läggs nu tillbaka som marginal, så sidans längd är oförändrad.

## Rättning 1 oktober 2026 (ak-v10s32-original)

Sökresultaten byggdes om upp till 21 gånger medan PM-texten hämtades i bakgrunden, vilket fick listan att hoppa under rullning direkt efter en sökning (tydligast efter varje ny version, då texten hämtas om). Listan uppdateras nu bara automatiskt när man är nära sidans topp. Har man rullat ner visas i stället knappen ”Fler träffar hämtade – uppdatera listan”.

## Rättning 1 oktober 2026 (ak-v10s32-original)

På mobil ändrade sökfältet storlek något när det fastnade överst (54 → 48 px högt, annan utfyllnad). Det kompakta läget gäller nu bara skärmar bredare än 760 px; på mobil har fältet samma storlek hela tiden.

## Test 1 oktober 2026 (ak-v10s32-original)

Originalutseendet är tillfälligt aktiverat i både Vuxna och Barn för att se om rullningsproblemet hör ihop med Kompass-stilen. Endast `data-look` är ändrat (i `index.html`, `barn/index.html` och `appearance.js`); sökning, innehåll och övriga rättningar är oförändrade. Byt tillbaka genom att sätta `kompass` på de tre ställena och höja versionen.

### Compact catalogue cards — 2 October 2026

Release `ak-v10s33-compact` reduces catalogue card padding and spacing, removes repeated source labels, and retains full titles and warnings. Both libraries retain 44px save/open controls. Validated at 320px, 390px and desktop widths.

### Stable scrolling — 2 October 2026

Release `ak-v10s34-scroll` removes scroll-triggered search-panel resizing and margin compensation. The search panel stays sticky at a constant height in both libraries. Background full-text search updates are deferred as soon as the page leaves the top; returning past a scroll threshold no longer rebuilds the list. Pending results remain available through the refresh button or the next search interaction.

### Aligned compact cards — 2 October 2026

Release `ak-v10s35-aligned` gives multi-column catalogue cards equal heights, with actions aligned at the bottom. Single-column layouts keep content-sized cards to avoid unnecessary empty space on phones. Full titles, notes and warnings remain visible; scroll stability is preserved.

## Snabbfixar 5 oktober 2026 (ak-v10s37-snabbfix)

Från granskningen 5 okt 2026. Inga PM-texter eller länkar är ändrade.

- **Mobil bredd:** långa ord och URL:er i sökutdrag och läsaren radbryts (`overflow-wrap:anywhere`). Tidigare gjorde 25 av 142 testsökningar sidan bredare än skärmen, och läsarens stängknapp hamnade utanför skärmen på Android.
- **Offline:** service workern sparar PM-texten för alla 21 områden redan vid installationen. Tidigare saknades 8 områden (Trauma, Kardiologi, HLR m.fl.) offline efter första besöket.
- **Sökning:** å/ä/ö jämställs med a/a/o, så "brostsmarta" hittar "bröstsmärta". Referenslistor och dokumenthistorik rankas ned (×0,3) och sökutdrag visas utan radmarkörer, tabellstreck och URL:er. Markeringen av träffar är omskriven så att den fungerar med å/ä/ö.
- **Sökmotorer:** `noindex` är borttagen, i linje med robots.txt (vanliga sökmotorer får indexera, AI-träning blockeras).
- **Pekskärm:** alla knappar är minst 44 px på pekskärmar (`@media (pointer:coarse)`); snabbsökningarna ligger på en svepbar rad på mobil.
- **Kontrast:** årtalstaggar är neutrala, äldre-varningar mörkare bärnsten (#8a3c0c), alla minst 4,5:1.
- **Popularitet:** färre än 20 öppningar (`MIN_OPENS` i `popularity.js`) ger varken omsortering eller POPULÄR!. Utan tillräcklig statistik sorteras lokala PM först, sedan nationella och internationella, A–Ö inom varje grupp. Ingen statusrad om popularitet visas (raden ”Mest öppnade först · POPULÄR! …” togs bort i ak-v10s53).
- **Logotyp:** `logo-v2.png` är 144×144 px (17 KB, tidigare 508 KB).
- **Övrigt:** "3 s" heter nu "3 sid.", sökikonen har fast storlek även om CSS laddas sent, Barns sökfält har kortare platshållartext.

Kontroll: `node --test tests/*.cjs tracking/worker.test.mjs`.

## Sökning och mobil 5 oktober 2026 (ak-v10s38-sok)

Från granskningen 5 okt 2026 (listan "före 4 nov"). Inga PM-texter eller länkar är ändrade.

- **Rankning (Vuxna):** ett dokument som handlar om ordet (titel, nyckelord) rankas före ett som bara nämner det i texten. Vanliga titelord ("akut", "behandling", "trauma") väger mindre än ovanliga. De breda samlingarna (läkemedelslistorna, brännskadekompendiet, PM om medicinskt ansvar) rankas ned när titeln inte matchar sökningen. Testsökningarna: rätt dokument först i 131 av 142 (tidigare 79), bland de tre första i 136.
- **Gemensamt ordförråd (`search-terms.js`):** synonymer, förkortningar, handelsnamn och substans (Eliquis/apixaban, Waran/warfarin) och engelska termer, för både Vuxna och Barn. Ett ord som inte finns någonstans rättas till närmaste kända ord, och sidan säger det ("Inga träffar för sepssis – visar sepsis"). Ett rättstavat ord utan dokument (t.ex. invagination) ger inga träffar i stället för en gissning.
- **Referenslistor:** PM:ets innehållsförteckning avgör var referensavsnittet slutar, så en bilaga efter referenserna rankas som vanlig text.
- **Mobil:** under sökning börjar träfflistan direkt under sökfältet, och bara sökfältet ligger fast vid scroll. PM och riktlinjer har samma kortdesign. Startsidan visar senast öppnade och sparade dokument överst.
- **Adressfältet:** Tillbaka fungerar, och en sökning, ett område eller ett PM (med sida) kan delas som länk (`#q=`, `#omrade=`, `#pm=`, `#sida=`).
- **Barn:** samma ordförråd och stavfelsrättning. Ord på högst tre bokstäver (t.ex. "dos") måste börja ett ord. Har inget dokument alla sökord visas först de som har de mest specifika orden. 20 nyckelordsrättningar i `barn/data.json`. Eget app-manifest (`barn/manifest.webmanifest`), så Barn kan installeras som egen app.
- **Avsändare och aktualitet:** "Personligt urval av Kjell Stefansson, ST-läkare i akutsjukvård" på startsidan, och datum då PM-texten senast kontrollerades mot DocPlus (`pmChecked` i `ak_index.json`).
- **NY!** bygger nu på publiceringsdatum (`publishedOn`) för 28 PM.
- **Nyckelord:** 66 riktlinjers nyckelordslistor är rensade från läkemedelsnamn som inte beskriver dokumentets ämne. ACEP:s DOAC-riktlinje har fått nyckelordet "antikoagulantia".
- **Installera som app:** ett engångstips på mobil (iPhone: Dela → Lägg till på hemskärmen; Android: Installera). Genvägar till Vuxna och Barn i manifesten.
- **Länkförhandsvisning:** Open Graph-bild (`og-image.png`) och beskrivning när en länk delas.
- **Tillgänglighet:** rubrikordning och namngivna tabeller. axe-core ger 0 fel i alla vyer, ljust och mörkt.
- **Tipsa-länk:** sätt `AK_FEEDBACK_URL` i `popularity-config.js` (en `mailto:`- eller `https:`-adress) för att visa "Saknas något? Tipsa om PM eller riktlinjer" i sidfoten. Tom = dold.
- **Övrigt:** snabbknappen Sedering söker "procedursedering".

Obs: nyckelorden och publiceringsdatumen är ändrade direkt i `ak_index.json` och `barn/data.json`. Om indexet byggs om från PM-underlaget behöver ändringarna följa med.

Kontroll: `node --test tests/*.cjs tracking/worker.test.mjs`. `tests/search-quality.test.cjs` kör testsökningarna i `tests/search-queries.json` (142 Vuxna, 64 Barn) och fallerar om rankningen blir sämre.

## Mörkt läge, snabbare start och veckokontroll 5 oktober 2026 (ak-v10s39-offline)

- **Mörkt läge:** följer telefonens eller datorns inställning, i Vuxna, Barn och på statistiksidan. Ljust läge är oförändrat. Färgerna för mörkt läge står samlade sist i `shared.css`; all text har minst 4,5:1 kontrast (axe-core: 0 fel).
- **Snabbare start, även offline:** `sw.js` visar den sparade versionen direkt i stället för att först vänta på nätet. Med 3 sekunders fördröjning per anrop startade sidan på 1,0 s i stället för 4,2 s. En ny version laddas ner i bakgrunden. Sidan visar då "Ny version av Akutkompassen finns – Uppdatera", och nästa start byter automatiskt. Sökningen eller PM:et i adressfältet finns kvar efter bytet. Medan ett PM är öppet syns inte rutan.
- **Nya versioner hämtas färska:** installationen går förbi webbläsarens HTTP-cache (GitHub Pages: max-age=600), så en ny version kan inte få med tio minuter gamla filer från den förra.
- **Sparad på enheten:** sidfoten visar "✓ Sparad på enheten – fungerar även utan uppkoppling" när versionen och PM-texten för alla områden finns lokalt.
- **Typsnitt:** Google Fonts är borttaget. Vuxna använder systemets typsnitt, som Barn redan gjorde: inga anrop till Google, snabbare start och samma utseende offline.
- **Tipsa-länken** i sidfoten ("Saknas något? Tipsa om PM eller riktlinjer") öppnar ett mejl till hrafnkell.stefansson@akademiska.se med ämnet "Akutkompassen – tips" (`AK_FEEDBACK_URL` i `popularity-config.js`).
- **Avsändarraden överst** ("Personligt urval av Kjell Stefansson …") är borttagen igen (ak-v10s40-sidfot); samma text står kvar i sidfoten. Överst står åter KUNSKAPSBIBLIOTEKET (Vuxna) och HELA BIBLIOTEKET (Barn).
- **Sökfältet:** webbläsarens egen rensa-ikon döljs nu även i WebKit/Safari, så bara ×-knappen syns.
- **Städning:** reglerna i `appearance.css` som faktiskt användes (originalutseendet) ligger nu sist i `shared.css`. `appearance.css`, `appearance.js` och `barn/style.css` används inte längre och kan raderas. Kompass-utseendet finns kvar i git-historiken.
- **Veckokontroll (GitHub Actions):** `.github/workflows/pm-kontroll.yml` kör `tools/check-links.mjs` varje måndag 06:17. Den jämför "Godkänt den" i DocPlus med datumet i PM-texten här (Vuxna) och på kortet (Barn), och kontrollerar att alla länkar finns kvar. Vid avvikelser skapas ett ärende (issue) med etiketten `pm-kontroll`, och GitHub mejlar. Ingenting ändras automatiskt. Kör den när som helst under Actions → Veckokontroll av PM och länkar → Run workflow, eller lokalt med `node tools/check-links.mjs` (datumjämförelsen kräver `pdftotext`, t.ex. `brew install poppler`). Står repot orört i 60 dagar pausar GitHub schemat; starta det igen under Actions.
- **Tester vid varje push:** `.github/workflows/tester.yml` kör alla tester. Ett rött kryss vid commiten på GitHub betyder att något test inte gick igenom.
- **Första kontrollen 5 okt** hittade två saker, som är rättade: Pseudokrupp (Barn) har en ny version i DocPlus, godkänd 2026-10-05 (kortet visade 2018-10-30), och WSES Acute Mesenteric Ischaemia har flyttat till pmc.ncbi.nlm.nih.gov.
- **Medvetet inte gjort:** PM-filer med innehållshash i namnet. Det skulle spara ungefär 1 MB nedladdning per användare och ny version, men kräver ett extra steg vid varje textändring, och glöms steget visas gammal PM-text offline. All PM-text laddas därför om vid varje ny version, i bakgrunden.

Vid ny version: höj versionen på samma ställen som tidigare (`sw.js`, `index.html`, `barn/index.html` med `data-v`, `barn/app.js`, `ak_index.json`). `tests/offline.test.cjs` kontrollerar att de stämmer och att allt som sidorna laddar finns i listan `SHELL` i `sw.js`.

Kontroll: `node --test tests/*.cjs tracking/worker.test.mjs`.


## Akutversion – 7 oktober 2026 (ak-v10s41-akutversion)

Divertikulit (DocPlusSTYR-9633) har nu en röd länk **Akutversion** bredvid **Läs här** och **Original i DocPlus**, även i läsvyn. Länken öppnar den godkända Canva-sammanfattningen som en lokal PDF i en ny flik. Den finns även offline efter att den nya webbversionen har sparats på enheten.

PDF: `akutversioner/akut-divertikulit.pdf`. Exporterad oförändrad från Canva-design `DAHXXkU-lnc` den 7 oktober 2026. Källhänvisning till DocPlus version 5 (godkänd 2026-04-15), namnangivelse och AI-disclaimer finns i dokumentet. Dokumentregistret använder det valfria fältet `summaryUrl`; andra PM får ingen extra länk. Rött har anpassats för både ljust och mörkt läge. PM-text och originallänk är oförändrade.

## Snabbguide – 7 oktober 2026 (ak-v10s42-snabbguide)

Länken Akutversion heter nu **Snabbguide**, även i läsvyn och för skärmläsare. Den röda textfärgen och den publicerade Canva-PDF:en är oförändrade.

## Snabbguider – 8 oktober 2026 (ak-v10s43-snabbguider)

**Septisk chock** (DocPlusSTYR-10049, version 8, godkänd 2025-05-14) har nu en **Snabbguide**, och divertikulit har fått en ny version av sin. Båda finns även offline efter att den nya webbversionen har sparats på enheten.

- PDF: `akutversioner/septisk-chock.pdf` (3 sidor, ca 100 kB) och `akutversioner/akut-divertikulit.pdf` (1 sida, ca 60 kB). Divertikulit ersätter Canva-exporten på samma adress.
- Samma utseende och samma friskrivning som Canva-versionen, men byggda från en gemensam mall med riktig text i stället för bild: skarpa i alla storlekar, sökbara och små. Flersidiga guider har sidnummer och DocPlus-id i sidfoten.
- Innehållet kommer enbart från PM:et, med sidhänvisning (”Källa s. N”) per avsnitt. Före publicering har alla tal, doser och enheter kontrollerats mot DocPlus-PDF:en, och guiden har faktagranskats separat mot PM:et.
- Version och godkänt-datum står i guidens sidfot. Kommer en ny version av PM:et i DocPlus behöver guiden göras om.
- PM-text och originallänkar är oförändrade.

## Ny PM med snabbguide – 8 oktober 2026 (ak-v10s44-inlaggning)

**Inläggning kirurgpatient från akutmottagning – rutin, VO kirurgi** (DocPlusSTYR-29090, version 1, godkänd 2022-05-29) finns nu under AKM-drift, med fulltext och en **Snabbguide** (`akutversioner/inlaggning-kirurgpatient.pdf`, 1 sida). Rutinen gäller vardagar kl 8–16: akutläkaren kontaktar Dagbakjouren innan en patient läggs in eller opereras inom VO Kirurgi.

- Texten är återgiven ordagrant från DocPlus-PDF:en. Snabbguiden är gjord med samma mall och kontroller som de övriga.
- `tracking/documents.json` är uppdaterad; popularitetsräknaren räknar PM:et först när Cloudflare-workern har driftsatts på nytt.

## ACEP procedursedering 2026 – 12 oktober 2026 (ak-v10s45-sedering)

Nya internationella riktlinjer under **Procedurer** (Vuxna), som titel och länk till utgivaren:

- **GL135** – ACEP Unscheduled Procedural Sedation: Multidisciplinary Delphi Consensus Guidelines, Part 2: Clinical Practice. Ann Emerg Med 2026;88:346–361, doi:10.1016/j.annemergmed.2026.06.039.
- **GL136** – Part 1: Principles, Oversight, and Quality Monitoring. Ann Emerg Med 2026;88:332–345, doi:10.1016/j.annemergmed.2026.06.038.

Båda är ACEP policy statements, godkända av ACEP:s styrelse 29 april 2026, och uppdaterar 2019 års multidisciplinära riktlinje för oplanerad procedursedering. De gäller alla åldrar, så del 2 (GL135) finns även på Barn under Smärta & procedurer. Den gemensamma posten är tillagd i testet för dokument som medvetet finns i båda biblioteken. `tracking/documents.json` är uppdaterad; popularitetsräknaren räknar de nya dokumenten först när Cloudflare-workern har driftsatts på nytt.

## Sökbar på Google – 15 oktober 2026 (ak-v10s46-sokbarhet)

I appen öppnas varje PM på startsidans adress (`/#pm=10049`), och sådana adresser räknar Google som startsidan. Därför kunde inget PM hittas med en sökning. Nu finns sidor som sökmotorer kan läsa, byggda av `tools/build-seo.mjs` från samma data som appen:

- **En sida per lokalt PM** (127 st) på `/pm/<DocPlus-nummer>/`, t.ex. `akutkompassen.se/pm/10049/`: egen titel och beskrivning, hela PM-texten (samma text som i appen), länkar till originalet i DocPlus, till PM:et i appen och till snabbguiden. Brödsmulor och strukturerade data (schema.org) för Google.
- **Alla dokument på en sida**, `/pm/`: lokala PM, nationella och internationella riktlinjer (titel och länk till utgivaren) och Barn. Länkad från sidfoten på Vuxna och Barn.
- **`sitemap.xml`** med alla sidor och snabbguider, och en rad om den i `robots.txt`. Datumet (`lastmod`) ändras bara när innehållet på adressen ändras (fingeravtryck i `tools/seo-lastmod.json`).
- Startsidan har en tydligare titel och beskrivning och talar om för Google att webbplatsen heter Akutkompassen. Statistikinställningarna visas inte i sökresultat. Källkod, tester och verktyg är undantagna i `robots.txt`.
- Brännskadekompendiet (DocPlusSTYR-23932) förbjuder mångfaldigande utan medgivande. Det får därför ingen egen sida utan listas med länk till DocPlus. Skriptet hittar sådana förbehåll (”©”, ”upphovsrätt”, ”Mångfaldigande … förbjudet” m.fl.) av sig självt.
- E-postadresser och mobilnummer i PM-texterna visas bara i originalet, inte på sidorna som Google läser (4 sidor berörs). Appen visar hela texten som förut. Reglerna för kopieringsförbud och kontaktuppgifter finns på ett ställe, `tools/seo-rules.cjs`.
- Offline öppnar en PM-sida samma PM i appen.

**Vid varje release som ändrar data, `index.html`, Barn eller snabbguiderna:** kör `node tools/build-seo.mjs`. Annars fallerar `tests/seo.test.cjs`.

## Brännskadekompendiet som länk – 15 oktober 2026 (ak-v10s47-brannskada)

**Brännskadekompendium Uppsala 2024** (DocPlusSTYR-23932) visas nu som titel och länk till DocPlus, som de internationella riktlinjerna. Kompendiet anger att mångfaldigande av innehållet, helt eller delvis, är förbjudet utan medgivande av Brännskadecentrum, så texten är borttagen ur `ak_TRA.json`.

- Kortet finns kvar under Trauma och öppnar PDF:en i DocPlus. Sökord från kompendiets egen text (bl.a. brännskada, Parkland, inhalationsskada, eskarotomi, TBSA) gör att det fortfarande hittas vid sökning på brännskador.
- Ingen fulltextsökning eller offlineläsning för just det här dokumentet.
- `tests/seo.test.cjs` fallerar om någon PM-text i appen har ett sådant förbehåll (samma regel som i `tools/seo-rules.cjs`).
- Får vi Brännskadecentrums medgivande kan texten läggas tillbaka.

## Snabbguider för jourpasset – 15 oktober 2026 (ak-v10s48-guider)

Fyra nya **Snabbguider**, gjorda för att en akutläkare på ett stressigt nattpass ska hitta svaret på sekunder:

- **Akut bröstsmärta** (DocPlusSTYR-14513, version 5, godkänd 2023-04-25): `akutversioner/akut-brostsmarta.pdf`, 1 sida.
- **Meningit och encefalit** (DocPlusSTYR-14040, version 6, godkänd 2023-08-22): `akutversioner/meningit-encefalit.pdf`, 1 sida.
- **Akut vestibulärt syndrom** (DocPlusSTYR-46930, version 2, godkänd 2026-06-10): `akutversioner/akut-vestibulart-syndrom.pdf`, 2 sidor (bedömning, handläggning).
- **Akut diabetes** (DocPlusSTYR-89, version 6, godkänd 2024-12-04): `akutversioner/akut-diabetes.pdf`, 2 sidor (DKA; hypoglykemi, HHS, hyperglykemi, laktacidos).

Ny kompakt layout: beslutsvägar först (villkor → nästa steg → åtgärd, färgade som PM:ets egna flödesscheman), doser samlade, sådant en akutläkare gör av reflex borttaget. Där PM:et självt är otydligt visas det med ⚠ i stället för att guiden fyller luckan. Innehållet kommer enbart från PM:et, med sidhänvisningar.

Före publicering kontrollerades alla tal mot DocPlus-PDF:en. Varje guide faktagranskades oberoende mot PM:et två gånger och blindtestades: en granskare som bara såg guiden löste 5–6 korta fall. Fynden är rättade.

Meningitposten behåller id 20808 i appen så att länkar, favoriter och popularitetsräkning fungerar som förut; den visar och länkar redan till rätt dokument, DocPlusSTYR-14040.

Alla fyra finns offline efter att den nya webbversionen sparats på enheten. PM-sidorna under /pm/ har fått Snabbguide-knappen och sitemap.xml de nya PDF:erna. Lätt skallskada (9006) får ingen snabbguide.


## Om Akutkompassen – 17 oktober 2026 (ak-v10s49-om)

`/om/` beskriver webbplatsens syfte, målgrupp, källor och Kjell Stefansson som skapare. Sidan länkas från vuxen- och barnbiblioteket samt dokumentlistan. Den har egen titel, beskrivning, canonical-adress och strukturerad information om webbplatsen och skaparen. `tools/build-seo.mjs` tar med sidan i sitemap och bevarar dess ändringsdatum. Om-sidan och dess stilmall sparas offline tillsammans med appen.

## Snabbguiderna märkta som testdokument – 20 oktober 2026 (ak-v10s51-testdokument)

Alla sju **Snabbguider** i `akutversioner/` (bröstsmärta, diabetes, divertikulit, vestibulärt syndrom, inläggning kirurgpatient, meningit/encefalit, septisk chock) är märkta som testdokument på varje sida, totalt 11 sidor:

- **Banderoll överst**, i den tomma marginalen: ”TESTDOKUMENT · Inte publicerat eller granskat av PM:ets författare · Sammanfattningen är gjord av Kjell Stefansson, inte av författarna”.
- **Diagonal vattenstämpel**, svag (ca 11 % täckning): ”TESTDOKUMENT” och ”Sammanfattning av Kjell Stefansson – inte av PM:ets författare”. Den är ritad som form, inte som text, så kopiering, sökmotorer och skärmläsare får bara banderollens text.
- PDF-titeln (fliken i webbläsaren) börjar med ”TESTDOKUMENT – ”.
- Innehållet är oförändrat: samma antal sidor, all text kvar och länkarna i sidfoten fungerar. Kontrollerat med pdftotext, qpdf och två PDF-renderare (Poppler, MuPDF). Varje fil är ca 35 kB större (typsnittet Heebo för banderollen och stämpeln, lagrade en gång per fil).
- Versionen är höjd så att telefoner hämtar de nya PDF:erna, och `node tools/build-seo.mjs` är körd (nytt `lastmod` för PDF:erna i `sitemap.xml`). Alla tester passerar.

När en guide har granskats av PM:ets författare: återställ guiden utan märkning (versionen från committen före ak-v10s51-testdokument, eller ombyggd med snabbguide-generatorn) och höj versionen.

## Rensning – 22 oktober 2026 (ak-v10s52-rensning)

Sexton dokument är borttagna helt ur vuxenbiblioteket (251 → 235):

- **Lokala PM:** Esofagus-EKG (DocPlusSTYR-4622, 2019) och Priapism (DocPlusSTYR-10807, 2018) – kortet, PM-texten i `ak_KAR.json` och `ak_URO.json` och PM-sidorna `/pm/4622/` och `/pm/10807/`.
- **Internationella riktlinjer:** NICE NG39 Major Trauma 2016 (GL42), ERS/ATS NIV vid akut respiratorisk svikt 2017 (GL120), SCCM PADIS grundriktlinje 2018 (GL125) och samtliga elva ANZCOR-riktlinjer under HLR & hjärtstopp (GL98–GL107, GL126).

De är även borttagna ur `sitemap.xml`, PM-sidornas länklistor, popularitetsräknarens lista (`tracking/documents.json`) och sökningstesterna. Kvar under HLR & hjärtstopp: ERC 2025, HLR-rådet och WMS. Noten för PADIS-uppdateringen 2025 (GL124) hänvisar inte längre till den borttagna grundriktlinjen. Barnbiblioteket påverkas inte; där fanns inga av dokumenten. PM som själva nämner esofagus-EKG eller priapism i sin text är oförändrade. Cloudflare-workern behöver inte driftsättas om – de borttagna dokumenten kan inte längre öppnas.

## Statusrad borttagen – 5 november 2026 (ak-v10s53-utan-statusrad)

Raden ”Mest öppnade först · POPULÄR! = mest öppnad i området” visas inte längre, varken för vuxna eller barn. `status()` i `popularity.js` returnerar alltid tom text. Sorteringen och POPULÄR!-etiketten på korten är oförändrade.

## 17 november 2026 – vasopressor-PM och SNC 2026 (ak-v10s62-vasopressor-snc)

Tre nya dokument:

| ID | Dokument | Källa |
|---|---|---|
| akm-adrenalin | Adrenalin 0,01 mg/ml vid chock - AKM AS | Akutmottagningen, Akademiska. Skriven av Stanislava Zabarovskaja, godkänd av Anna Söderberg Amlert. Word-original 2026-11-05 |
| akm-noradrenalin | Noradrenalin i perifer infart 0,02 mg/ml - AKM AS | Samma som ovan |
| GL292 | SNC 2026 – skallskador hos vuxna (minimal, lätt och medelsvår) | Lancet Regional Health – Europe, DOI 10.1016/j.lanepe.2026.101911, CC BY. Länk till utgivaren, kontrollerad 2026-11-17 |

De två läkemedels-PM:en finns inte i DocPlus. De är de första lokala PM som ligger på Akutkompassen själv: PDF i `documents/akm/` och texten i `ak_LM.json`. Texten är dokumentens egen, ordagrant, även stavningen ("Nordrenalin", "helts", "perifier", "Arrytmi"). Rättas originalet ska både PDF och text bytas.

Ett lokalt PM utanför DocPlus har fältet `src` i `ak_index.json` (vem som gett ut det). Appen och `tools/build-seo.mjs` visar då `Lokalt PM · <src>` och knappen ”Original (PDF)”, och utelämnar STYR-nummer, ”Original i DocPlus” och ”Texten kontrollerad mot DocPlus”. PM utan `src` visas som förut. Länkkontrollen (`tools/check-links.mjs`) jämför bara godkännandedatum för DocPlus-PM, så dessa två revideras för hand.

`tracking/documents.json` har fått de tre nya ID:na. Popularitetsräknaren räknar dem först när Cloudflare-workern har driftsatts på nytt.

## Höststädning 17 november 2026 (ak-v10s63-hoststadning)

Länk- och versionskontroll (`tools/check-links.mjs`), genomgång av riktlinjerna och felsökning i appen.

**PM uppdaterade till aktuell version i DocPlus** (ny text, datum och sidantal):

| ID | PM | Var | Nu |
|---|---|---|---|
| 30285 | Rekommenderade läkemedel vuxna | 2026-07-10 | 2026-11-06 |
| 28778 | Metformin vid jodkontrastmedel, röntgen | 2025-12-15 | 2026-11-07 |
| 24822 | Näsblödning – kunskapsunderlag och standardiserad vårdplan | 2021-01-25 | 2026-10-12 |
| 43321 | Perianalabscess – handläggning | 2024-11-01 | 2026-11-03 |
| 15283 | Hypertonisjukdomar under graviditet och efter förlossning | 2024-12-30 | 2026-10-26 |

Texten är hämtad ur dagens PDF med ett nytt skript, `tools/pm-text.py` (pdftohtml → rubriker, punktlistor, tabellrader, innehållsförteckning). Sidfoten (dokumentnamn, DocPlus-ID, version, sidnummer) tas inte längre med. Barn: nya datum på korten för Hypoglykemi vid diabetes typ 1 (2026-10-13) och Akut scrotum (2026-10-20). `pmChecked` är 2026-11-17.

**Borttaget:** 6564 Suturering AKM AS (finns inte längre i DocPlus). GL38 WSES Appendicitis 2020 och GL39 WSES Cholecystitis 2020 (svenska nationella vårdprogram finns: GL298 och GL134). GL78 ESMO Febrile Neutropenia 2016 (täcks av RCC Akut onkologi 2026, GL83).

**Rättade länkar och etiketter:** LÖF Akut stopp i trakealkanyl (vuxna och barn) pekar på `wp.lof.se`; UKKA hyperkalemi på den nya adressen. STRAMA, LÖF traumalarmskriterier, SFAI hyponatremi och GIC antidotlista är nu märkta Nationell riktlinje (stod som internationell). NICE NG133 visar att den uppdaterades 2023.

**Nya riktlinjer (GL293–GL315), länkar till utgivaren, kontrollerade 2026-11-17:** NPO akut vård – tidskritiskt sjuk eller skadad patient 2025; SFFA Anafylaxi i fickformat 2024; SSTH Hemostas vid allvarlig blödning 2026; SILF Sepsis och septisk chock; SILF Bakteriella CNS-infektioner; Akut appendicit – nationellt vårdprogram 2024; SGF övre och nedre GI-blödning samt akut pankreatit; NAG Stroke reperfusionsbehandling 2024; AHA/ASA akut ischemisk stroke 2026; ESC Myocarditis and Pericarditis 2025; LÖF Suicidriskscreening 2025; LÖF DT-trauma 2024; LÖF spinal rörelsebegränsning 2022; HLR-rådet hypotermi 2023; SEF ökad kortisondos 2024; SWESEM Vasoaktiva infusioner via sprutpump 2025; RAF doseringstabell antibiotika 2026; SSDV STI på akutmottagning 2023; Höftfraktur – nationellt vårdprogram 2024; NCK Guide efter sexuella övergrepp 2025; SRF Jättecellsarterit 2026. De svenska kommer från listan `Svenska riktlinjer – nya 2026-09-17` i ED Consultant. Akut appendicit finns i både Vuxna och Barn (samma dokument).

**Fel som rättats:**

- Sökning på ”binjurebarksvikt” gav adrenalin-PM:en överst. Synonymen `adrenal` matchade början av ordet adrenalin. Synonymen är borttagen; NICE NG243 och SEF-riktlinjen har svenska sökord i stället.
- ”adrenalin anafylaxi dos” gav adrenalinsprutan vid chock före anafylaxi-PM:et. Anafylaxi-PM:et (60791) har fått sökord för adrenalin.
- Offline: `/st-kompassen/` och `/akutloggen/` visade startsidan utan stilmall och data, eftersom startsidans filer söktes i den mappen. ST-kompassens kortlänk sparas nu för offline, och andra sidor i egen mapp går till startsidan.
- Antalet dokument per område i områdeslistan hade för svag kontrast (75 % genomskinlig text i 11 px). Siffrorna visas nu med full styrka, och i det valda området med samma färg som områdesnamnet.
- `tracking/documents.json` saknade 55 dokument och innehöll 11 borttagna. Listan byggs nu ur båda katalogerna. Popularitetsräknaren räknar de nya först när Cloudflare-workern har driftsatts på nytt.

Sökfrågorna i `tests/search-queries.json` är justerade för borttagna och nya dokument (fortfarande 142).

## Med hem 29 november 2026 (ak-v10s64-medhem)

Ny tredje sektion bredvid Vuxna och Barn: **Med hem** (`/medhem/`) – länkar till patientinformation att ge med hem efter akutbesöket.

- **Endast länkar.** Inga kopior lagras; allt öppnas hos utgivaren. 1177-länkar går till Uppsala län-versionen.
- **44 länkar** i 8 områden (hjärta & kärl, lungor, neurologi & huvud, buk & urinvägar, förgiftning & läkemedel, skador & frakturer, barn – huvudskada, söka vård), märkta Vuxna, Barn eller båda. Alla kontrollerade 2026-11-29.
- **QR-kod** per länk (dialogruta som patienten skannar), samt "Kopiera länk". QR skapas i webbläsaren med `medhem/qrcode.js` (qrcode-generator 1.4.4, Kazuhiko Arase, MIT).
- Filer: `medhem/index.html`, `medhem/app.js`, `medhem/medhem.css`, `medhem/data.json`, `medhem/qrcode.js`.
- "Med hem" i navigeringen på startsidan, Barn, Om och alla PM-sidor (`tools/build-seo.mjs`); `/medhem/` i sitemap.
- Service worker: Med hem sparas för offline, och okända adresser under `/medhem/` öppnar Med hem.
- Tester: `tests/medhem.test.cjs` (data, navigering, rendering, filter, sök, QR); `tests/offline.test.cjs` utökat.

**Lägga till en länk:** ny post i `medhem/data.json` (`id`, `title`, `area`, `group` = vuxen/barn/alla, `url`, `publisher`, `format`, `scope`, `checked`, `keywords`), kör `node tools/build-seo.mjs` och `npm test`.

Saknas fortfarande: en svensk patientlapp för "bröstsmärta – hjärtinfarkt uteslutet" och "buksmärta utan säker diagnos".

## Extern granskning 29 november 2026 (ak-v10s65-granskning)

Åtgärder efter en extern kodgranskning (Gemini) av hela källkoden.

**Klinisk styrning**
- **Snabbguiderna är borttagna.** De sju PDF:erna i `akutversioner/` (testdokument, inte granskade av PM-författarna) är raderade, liksom knappen "Snabbguide" på korten, i läsvyn och på PM-sidorna, `summaryUrl` i `ak_index.json` och PDF:erna i sitemap och offline-cache.
- **Synlig ansvarstext** under sökfältet på Vuxna, Barn och Med hem: "Riktlinjer är ett stöd och ersätter inte klinisk bedömning…" (Med hem: att patientinformationen inte ersätter läkarens egna råd).
- **Med hem:** "Ont i bröstet" och "Ont i magen hos vuxna" har en notis till läkaren om att 1177-sidorna inte säger att allvarlig orsak är utesluten. Med hem ingår i veckokontrollen av länkar (`tools/check-links.mjs`).

**Säkerhet**
- Alla länkar går genom `safeUrl()` (bara https/http och sökvägar på webbplatsen; aldrig `javascript:` eller `data:`). Länken till originalet i Vuxna escapas nu.
- **Content-Security-Policy** som `<meta>` på de tre app-sidorna, med SHA-256 för inline-skripten. `node tools/csp.mjs` skriver den; testerna kör `--check`. **Ändras ett inline-skript i index.html måste `node tools/csp.mjs` köras**, annars stoppar webbläsaren skriptet.

**Tillgänglighet**
- Läsvyn: fokus flyttas till Stäng-knappen, bakgrunden är `inert` (Tab stannar i läsvyn), och fokus återgår till kortet när läsvyn stängs (även med Bakåt).
- QR-rutan i Med hem: alltid ljus (skannas bäst), stängs inte av ett tryck utanför, håller skärmen tänd (Screen Wake Lock) och lämnar tillbaka fokus till knappen.
- Ett tabbstopp per kort för huvudlänken (dubbletterna "Läs här"/"Öppna" nås med mus/touch men inte med Tab).

**Korrekthet**
- En regel för "Äldre dokument" (`AkTerms.isOldYear` i `search-terms.js`, före 2022) i Vuxna, Barn och `tools/build-seo.mjs`. Död kod för filtren old/fresh borttagen.
- En delad söklänk (`#q=…`) väntar upp till 2,5 s på PM-texten, så första listan är komplett och inte sorteras om. Sidan ritas inte om innan adressen lästs.
- Med hem: ny sökning, område eller grupp får en egen historikpost (Bakåt fungerar som i Vuxna).

**Offline och prestanda**
- `ak_index.json` har `shardHash` (innehållshash per PM-textfil). Appen hämtar `ak_XX.json?v=<hash>` och service workern kopierar oförändrade filer från förra versionens cache. En release som bara ändrar Barn eller Med hem laddar inte längre ner ~3 MB PM-text igen. **Kör `node tools/shard-hashes.mjs` när en ak_XX.json ändrats** (testerna kontrollerar).
- `ak_LM.json` (1,6 MB, ca 490 kB komprimerat) är stor för att de två läkemedelslistorna (30285, 33518) är långa. Den delas inte nu; med hashningen laddas den bara ner när den ändras.

**Läsvy**
- "Avsnitt…" hoppar till en rubrik i PM:et (visas när PM:et har minst fyra rubriker), och "Nästa träff ↓" går till nästa sida med sökträff.

**Ej åtgärdat (medvetet)**
- Cloudflare Web Analytics behålls tills vidare (ingen cookie; används för besöksstatistik). Kan tas bort genom att ta bort `visitor-analytics.js` och domänerna i `tools/csp.mjs`.
- Internationella riktlinjer i Barn ligger kvar under "Nationellt & övrigt".
- Större omstrukturering (index.html-skriptet till egen fil, delad kod mellan apparna) är inte gjord.

**Release-ordning nu:** ändra data/kod → `node tools/shard-hashes.mjs` → `node tools/csp.mjs` → `node tools/build-seo.mjs` → `npm test`.

## Veckokontroll 3 december 2026 (ak-v10s66-dec)

`node tools/check-links.mjs`: 435 dokument (286 Vuxna, 105 Barn, 44 Med hem), varav 154 i DocPlus.

**Reviderade i DocPlus – ny text ur dagens PDF (`tools/pm-text.py`):**

| ID | PM | Förut | Nu |
|---|---|---|---|
| 7809 | Eklampsi – behandling och profylax | 2020-06-18 | 2026-11-27 |
| 30285 | Rekommenderade läkemedel vuxna | 2026-11-06 | 2026-11-19 |
| 16963 | Trauma – mjältskador | 2023-05-26 | 2026-11-25 |
| 57925 | Geriatrisk riskprofil | 2025-11-28 | 2026-12-01 |

Innehåll värt att känna till: geriatrisk riskprofil gäller nu från 70 år (förut 75). Mjältskador: chockdefinitionen bygger på shock index > 1 (BT < 90 borttaget), helblod som alternativ i masstransfusion, eget avsnitt för övervakning av barn, profylaktisk embolisering har begränsat värde hos stabila barn. Eklampsi: samma doser, omskrivet med syfte och tydligare steg.

**Barn – nya datum på korten:** Intoxikation barn – AVP Barnmedicin (2026-11-18), Lever- och mjältskador hos barn (2026-11-23).

**Nya länkar (de gamla gav 404):** GL47 LÖF Nationella traumalarmskriterier, uppdatering 2026. GL294 SFFA Anafylaxi i fickformat 2026-11-12 (SFFA spärrar automatiska kontroller med 403; filen finns enligt sffa.se).

**Kunde inte kontrolleras härifrån:** RCEM-PDF:erna och 1177 (429) svarade inte från Mac-skalet men gav 200 vid manuell kontroll samma dag. Förlagssidor som svarar 403 (ESC, ACEP, Wiley m.fl.) är oförändrade sedan förra kontrollen.

`pmChecked` är 2026-12-03. 68 tester gröna.

## Opublicerade vasopressor-PM borttagna 3 december 2026 (ak-v10s67-utan-pressor-pm)

`akm-adrenalin` (Adrenalin 0,01 mg/ml vid chock - AKM AS) och `akm-noradrenalin` (Noradrenalin i perifer infart 0,02 mg/ml - AKM AS) är borttagna. De var inte publicerade i DocPlus. Borttaget: posterna i `ak_index.json`, texten i `ak_LM.json`, PDF:erna i `documents/akm/`, sidorna under `pm/`, raderna i `tracking/documents.json` och sökproven i `tests/search-queries.json`. SWESEM Vasoaktiva infusioner via sprutpump (GL310) och DocPlus-PM 10049 finns kvar för noradrenalin. 284 dokument i Vuxna. 68 tester gröna.


## 41 AKM-PM från DocPlus 7 december 2026 (ak-v10s68-docplus-akm)

En sökning i publika DocPlus på "AKM", "AKM AS" och "akutmottagningen" hittade dokument för Akademiskas akutmottagning som inte fanns på Akutkompassen. 41 har lagts till med text ur dagens PDF (`tools/pm-text.py`). 26 är kliniska och 15 organisatoriska dokument som läkare har nytta av.

| ID | Titel | Område | Godkänt |
|---|---|---|---|
| 17267 | Förberedelser akuta operationer via akutmottagningen, VO Kirurgi och urologi | Gastro & buk | 2026-11-05 |
| 6553 | Magtarmblödning omhändertagande akutmottagningen AKM AS | Gastro & buk | 2025-06-11 |
| 6626 | Gravid kvinna på akutmottagningen AKM AS | Gyn/obst på AKM | 2023-11-30 |
| 568 | Sexuellt övergrepp - omhändertagande av man över 18 år, akutmottagningen Akademiska sjukhuset | Gyn/obst på AKM | 2026-02-10 |
| 7840 | Urakut sectio larmat från AIMA och akutmottagningen AKM AS | Gyn/obst på AKM | 2022-08-23 |
| 6611 | Defibrillator - barn akutmottagningen AKM AS | HLR & hjärtstopp | 2022-11-28 |
| 26237 | Stelkrampsvaccinering, delegering AKM AS | Infektion | 2022-01-04 |
| 6568 | Hjärtövervakning på AKM AS | Kardiologi | 2021-02-09 |
| 6557 | Smärtstillande vid tandvärk på akutmottagningen AKM AS | ÖNH & öga | 2019-06-02 |
| 6529 | Ögonpatient handläggning akutmottagningen AKM AS | ÖNH & öga | 2021-05-07 |
| 6208 | Akut sjuk person i personbil, omhändertagande i receptionen AKM AS | AKM-drift | 2026-02-02 |
| 28165 | CBRNE-händelse vid Akutmottagningen AS | AKM-drift | 2023-02-17* |
| 19384 | Digitaliserad akutjournal, startanteckning och tyst rapport AKM AS | AKM-drift | 2020-01-22 |
| 15244 | Dokumentationsriktlinje, Akutmottagningen AKM AS | AKM-drift | 2026-10-20 |
| 5807 | Dödsfall utanför akutmottagningen AKM AS | AKM-drift | 2021-12-02 |
| 27322 | Fotografering och dokumentering av skador på patient i samband med besök på Akutmottagningen AS | AKM-drift | 2023-05-30 |
| 3753 | Hemtransport från akutmottagningen AKM AS | AKM-drift | 2020-06-16 |
| 32567 | Hänvisning av kirurgiska patienter från akutmottagningen till närakuten, Akutmottagningen AKM AS | AKM-drift | 2025-05-31 |
| 28487 | Inskrivningsanteckningar på akutmottagningen | AKM-drift | 2025-02-12 |
| 16162 | Korrekt hantering vid inkommande telefonsamtal från polisen AKM AS | AKM-drift | 2025-01-02 |
| 46702 | Medicinskt ansvar -Patienter med tumörsjukdom på akutmottagningen | AKM-drift | 2025-08-07 |
| 19017 | Primärjoursfördelning medicin AKM AS | AKM-drift | 2019-05-22 |
| 45777 | Provtagning åt polisen vid Akutmottagningen AS | AKM-drift | 2025-02-03 |
| 6521 | Remisshantering (intern) på akutmottagningen | AKM-drift | 2023-11-01 |
| 6561 | Sårskador - receptionen akutmottagningen AKM AS | AKM-drift | 2023-11-01 |
| 29233 | Teambaserat arbete på akutmottagningen, AS | AKM-drift | 2025-05-19 |
| 62030 | Tidig läkarbedömning, TLB, AKM AS | AKM-drift | 2026-06-22 |
| 18561 | Triage akutmottagningen AKM AS | AKM-drift | 2023-01-23 |
| 62137 | Åtgärdsplan för chefsläkare vid kritisk belastning på akutmottagningen | AKM-drift | 2026-06-29 |
| 26948 | Höftspår på akutmottagningen AKM AS | Ortopedi & hand | 2021-09-15 |
| 7367 | Misstänkt ledprotesinfektion-rutin på akutmottagningen | Ortopedi & hand | 2025-12-17 |
| 24391 | Patienter med handskada - rutin på akutmottagningen | Ortopedi & hand | 2025-04-07 |
| 25150 | Artärgasprovtagning, arteria radialis och delegering AKM AS | Procedurer | 2026-02-02 |
| 26947 | Ledpunktion på akutmottagningen AKM AS | Procedurer | 2021-09-06 |
| 6593 | Time-Out på AKM AS | Procedurer | 2021-09-03 |
| 30284 | Patient med självskadebeteende, suicidalrisk, AKM | Psykiatri & beroende | 2023-06-22 |
| 3863 | Behandling vid MDPV-intox akutmottagningen AKM AS | Toxikologi | 2025-11-17 |
| 17203 | Aspenkrage AKM AS | Trauma | 2022-04-25 |
| 6681 | Huvudskada omhändertagande akutmottagningen AKM AS | Trauma | 2025-01-23 |
| 6692 | Traumapatient som inkommer via receptionen AKM AS | Trauma | 2023-08-23 |
| 20655 | Nefropyelostomikateter premedicinering Akutmottagningen AKM AS | Njure, urologi & elektrolyter | 2020-12-16 |

\* CBRNE-händelse (28165) saknar godkännandedatum i PDF:en. Datumet är senaste revision enligt dokumenthistoriken, och står överst i texten så att kontrollen kan jämföra.

**Inte tillagda** (rena arbetsbeskrivningar, delegeringar och interna rutiner för andra yrkesgrupper): arbetsbeskrivningar för sjuksköterska, undersköterska, omvårdnadsassistent, reception, farmaceut och behandlingssjuksköterska, sterilgods, Cosmic-registrering, läkemedelshantering, delegering av PVK, ID-märkning, enhetsöversikt, strålskydd, sekreterarbemanning, arbetsmiljöuppgifter, VFU-handledning, utbildningsansvariga, BHK, gipsteknik, tid till läkare, tillgänglighetsåtgärder och telefonuppföljning.

**Även:** Traumamanual Region Uppsala (8474) har ny text från versionen godkänd 2026-12-03. Meningit och encefalit (id 20808) pekar sedan tidigare på det nya DocPlus-numret STYR-14040, så det saknas inte. `tracking/documents.json` har de nya ID:na (räknas först när workern driftsätts på nytt). `pmChecked` är 2026-12-07. 325 dokument i Vuxna, 68 tester gröna.

## Stor uppdatering 22 december 2026 (ak-v10s70-jul)

Länk- och versionskontroll, genomgång av DocPlus (182 sökord, ca 2 500 dokument) och sökning efter nya riktlinjer. 403 dokument i Vuxna, 122 i Barn.

**PM uppdaterade till aktuell version i DocPlus:**

| ID | PM | Var | Nu |
|---|---|---|---|
| 9109 | Kompartmentsyndrom – akut | 2022-08-01 | 2026-12-16 |
| 21087 | Akutlarm vuxen och barn AKM AS (även Barn) | 2021-05-31 | 2026-12-22 |
| 7884 | Hjärtstopp gravid kvinna | 2019-06-27 | 2026-12-11 |
| 29001 | Ledningsläkare akutmottagningen | 2025-04-24 | 2026-12-22 |
| 45777 | Provtagning åt polisen | 2025-02-03 | 2026-12-21 |
| up-57163 | Oväntade dödsfall hos barn och ungdomar (Barn, datum) | 2026-05-29 | 2026-12-22 |

Kompartmentsyndrom: tryckmätning används igen vid svårtolkad klinik (den gamla texten sade att den inte används). Observationslistan i bilagan visas bara i originalet.

**Borttagna, finns inte längre i DocPlus:** 4424 NIV Respironics, 6198 Alkoholpåverkade patienter AKM, 6532 Våld i nära relation AKM, 6611 Defibrillator – barn AKM, 6521 Remisshantering (intern), up-8416 Osteomyelit/septisk artrit barn. GL300 SGF nedre GI-blödning hittades inte på föreningens nya webbplats; ESGE 2021 (GL329) är tillagd i stället.

**Rättade länkar:** GL299 och GL301 (SGF har flyttat till qrora.com), GL12 (RCEM juni 2026), GL57 (GOLD 2027), GL50 (ISPAD 2026), GL65, GL96 och GL97 (Giftinformationscentralens nya webbplats; antidotlistan är inte längre öppet publicerad, länken går till Antidotregistret), GL169 (ACEM).

**Nya lokala PM (56 i Vuxna, 15 i Barn)** och **nya riktlinjer (GL316–GL340 i Vuxna; snpf-stroke, GL341 och GL342 i Barn)**. Tio PM med dos- eller graderingstabeller som inte går att återge säkert som text är bara titel, sökord och länk (`txt: 0`): 14356, 8634, 8683, 8361, 52379, 25415, 36817, 11922, 15494, 5843.

**Alla nya dokument:**

| ID | Titel | Område | Datum |
|---|---|---|---|
| 2739 | Akuta barntrauman – barn 15–18 år | Trauma | 2026-01-27 |
| 65251 | Råd vid akut skadad patient, Brännskadecentrum | Trauma | 2026-09-02 |
| 16960 | Infektionsprofylax efter skallbasfraktur | Trauma | 2024-04-13 |
| 4060 | Elkonvertering, DC-konvertering | Kardiologi | 2024-06-12 |
| 12825 | Perikardit, perimyokardit och myokardit – diagnostik och behandling av infektiös orsak | Kardiologi | 2026-11-19 |
| 49571 | Aortadissektion typ B – handläggning | Kardiologi | 2025-06-07 |
| 3499 | Amiodaron (Cordarone) – spädning vid hjärt-lungräddning | HLR & hjärtstopp | 2026-08-05 |
| 14356 | Akutläkemedel – doseringsexempel vuxen och barn | Läkemedel | 2026-01-12 |
| 40854 | Antikoagulantia, trombocythämning och neurokirurgi | Antikoagulation & VTE | 2026-11-26 |
| 8656 | Waran och höftfraktur – reversering av PK inför akut operation | Antikoagulation & VTE | 2025-04-29 |
| 13253 | Akut porta- och mesenterialventrombos | Antikoagulation & VTE | 2026-09-10 |
| 24288 | Rädda hjärnan – Metalyse (tenekteplas) vid akut hjärninfarkt | Neurologi & stroke | 2024-04-08 |
| 8634 | Rädda hjärnan – Actilyse (alteplas) vid akut hjärninfarkt | Neurologi & stroke | 2025-01-16 |
| 8683 | Rädda hjärnan – NIHSS (kortversion) | Neurologi & stroke | 2024-12-03 |
| 27826 | Dubbel trombocythämning vid högrisk-TIA eller lindrig ischemisk stroke | Neurologi & stroke | 2021-06-17 |
| 45776 | Strokeutredning vid retinal artärocklusion och amaurosis fugax | Neurologi & stroke | 2025-04-24 |
| 60274 | Parkinsons sjukdom – läkemedelsbehandling vid akut sjukdom eller operation | Neurologi & stroke | 2026-01-26 |
| 30044 | Patienter med ryggmärgsstimulering som söker akut | Neurologi & stroke | 2022-08-29 |
| 52379 | Penicillinallergi | Infektion | 2026-05-05 |
| 8964 | Feber efter vistelse i tropikerna | Infektion | 2021-06-09 |
| 19159 | Rabiesprofylax | Infektion | 2025-07-15 |
| 9994 | Postexpositionsprofylax vid risk för hiv-smitta | Infektion | 2024-05-15 |
| 42258 | Stickincident eller annan exponering för blodsmitta | Infektion | 2026-10-29 |
| 31648 | Kortikosteroider vid samhällsförvärvad svår pneumoni | Infektion | 2025-11-13 |
| 58028 | Patient med misstänkt infektion på akutrummet – rutin | Infektion | 2026-02-12 |
| 34284 | Parapneumonisk pleuravätska och empyem hos vuxna | Infektion | 2024-12-17 |
| 5843 | Högsmittsam allvarlig infektion (HSAI) | Infektion | 2026-06-23 |
| 8037 | Leversvikt – kunskapsunderlag | Gastro & buk | 2026-01-14 |
| 3308 | Esofagusvaricer | Gastro & buk | 2026-06-16 |
| 3369 | Leverencefalopati | Gastro & buk | 2026-10-29 |
| 33336 | Akut laparotomi – vårdprogram, VO Kirurgi och urologi | Gastro & buk | 2026-03-25 |
| 26332 | Dialysfistel – hantering vid stopp | Njure, urologi & elektrolyter | 2026-03-02 |
| 4003 | Dialyspatient – omhändertagande på vårdavdelning | Njure, urologi & elektrolyter | 2025-01-30 |
| 17311 | Thorax- och pleuradränage – regionalt tillägg | Lunga & luftväg | 2026-09-24 |
| 951 | Vårdintyg – ansvar och roller | Psykiatri & beroende | 2026-07-23 |
| 65980 | LVM – läkares anmälningsskyldighet | Psykiatri & beroende | 2026-12-01 |
| 11774 | Anorexia nervosa – patienter i behov av somatisk vård | Psykiatri & beroende | 2021-11-29 |
| 32589 | Fotledsfraktur – handläggning | Ortopedi & hand | 2024-02-19 |
| 61458 | Öppna tibiafrakturer – riktlinjer för handläggning | Ortopedi & hand | 2026-05-25 |
| 9582 | Digitalnervskada – akuta nervskador, Handkirurgi | Ortopedi & hand | 2025-01-29 |
| 9590 | Bennettfraktur – Handkirurgi | Ortopedi & hand | 2025-01-06 |
| 32019 | Spiral- och snedfraktur i metakarpalben | Ortopedi & hand | 2026-03-17 |
| 28561 | Replantation och revaskularisering vid amputationsskada i övre extremitet | Ortopedi & hand | 2026-05-29 |
| 31197 | Gravida och nyförlösta – sepsis och septisk chock | Gyn/obst på AKM | 2026-07-15 |
| 31180 | Blödning i sen graviditet | Gyn/obst på AKM | 2026-07-15 |
| 8361 | Blödning efter förlossning (postpartumblödning, PPH) | Gyn/obst på AKM | 2026-12-22 |
| 30640 | Onormal blödning från livmodern före menopaus | Gyn/obst på AKM | 2026-12-22 |
| 8423 | Missfall – behandling | Gyn/obst på AKM | 2026-11-27 |
| 7888 | Hyperemesis gravidarum och graviditetsillamående | Gyn/obst på AKM | 2024-06-24 |
| 4441 | Sexuellt övergrepp, våldtäkt – kvinna över 18 år | Gyn/obst på AKM | 2025-11-18 |
| 15494 | Ovariellt hyperstimuleringssyndrom (OHSS) | Gyn/obst på AKM | 2025-09-29 |
| 36817 | CRS och ICANS efter bispecifika antikroppar vid myelom | Hematologi & onkologi | 2024-08-15 |
| 22121 | Erytrocyttransfusion | Hematologi & onkologi | 2026-04-24 |
| 11922 | Akut och postoperativ smärta – vuxna inom slutenvård | Läkemedel | 2026-12-11 |
| 25415 | Läkemedelsjustering vid vätskebrist | Läkemedel | 2025-09-22 |
| 57527 | Vårdprogram för våld i nära relationer – Region Uppsala | AKM-drift | 2026-12-04 |
| GL316 | Fifth Universal Definition of Myocardial Infarction 2026 (ESC/ACC/AHA/WHF) | Kardiologi | 2026-08-28 |
| GL317 | ACC/AHA Acute Coronary Syndromes 2025 | Kardiologi | 2025 |
| GL318 | ESC Peripheral Arterial and Aortic Diseases 2024 | Kardiologi | 2024-08-30 |
| GL319 | ACEP Clinical Policy – Asymptomatic Elevated Blood Pressure 2025 | Kardiologi | 2025 |
| GL320 | ACEP Clinical Policy – Suspected Acute Venous Thromboembolic Disease 2026 | Antikoagulation & VTE | 2026 |
| GL321 | NCS/SCCM Antithrombotic-Associated Intracranial Hemorrhage 2026 | Antikoagulation & VTE | 2026-09-24 |
| GL322 | ESO Blood Pressure in Acute Ischaemic Stroke and ICH – update 2025 | Neurologi & stroke | 2026 |
| GL323 | AHS Migraine in the Emergency Department – parenteral treatment 2025 | Neurologi & stroke | 2026 |
| GL324 | Delirium in Older ED Patients – GRADE guideline 2026 | Neurologi & stroke | 2026 |
| GL325 | EAN/ESCMID Infectious Encephalitis in Adults 2026 | Infektion | 2026 |
| GL326 | SGF Akut svår ulcerös kolit 2026 | Gastro & buk | 2026-09-01 |
| GL327 | SGF Alkoholhepatit 2026 | Gastro & buk | 2026-11-25 |
| GL328 | ACG Colonic Diverticulitis 2026 | Gastro & buk | 2026 |
| GL329 | ESGE Lower Gastrointestinal Bleeding 2021 | Gastro & buk | 2021 |
| GL330 | ADA/EASD Hyperglycemic Crises in Adults 2024 | Endokrin | 2024 |
| GL331 | ETA Thyroid Storm – joint consensus 2026 | Endokrin | 2026-08-01 |
| GL332 | IPNET Acute Porphyria 2026 | Endokrin | 2026 |
| GL333 | ATS Noninvasive Respiratory Support in Acute Respiratory Failure 2026 | Lunga & luftväg | 2026-09-01 |
| GL334 | GIC Åtgärder vid förgiftning | Toxikologi | 2026 |
| GL335 | RCEM Safety Flash – Eating Disorder Red Flags 2026 | Psykiatri & beroende | 2026 |
| GL336 | EUSEM Acute Pain Management in the ED and Prehospital Care 2026 | Procedurer | 2026 |
| GL337 | RCEM Safety Flash – Management of Arterial Trauma 2026 | Trauma | 2026 |
| GL338 | RCEM Haemophilia in the Emergency Department 2026 | Hematologi & onkologi | 2026 |
| GL339 | ITP with Critical Bleeding – emergency guideline 2026 | Hematologi & onkologi | 2026 |
| GL340 | RCEM Safety Flash – Weight Loss Drugs (GLP-1) 2026 | Läkemedel | 2026 |
| up-53682 | Stroke hos barn – lokala riktlinjer, Akademiska Barnsjukhuset | Barn: Neurologi & kramper | 2026-12-04 |
| up-21031 | Status epileptikus efter neonatalperioden – BIVA | Barn: Neurologi & kramper | 2026-12-11 |
| up-9085 | Shuntdysfunktion, VP-shunt barn | Barn: Neurologi & kramper | 2025-10-13 |
| up-9417 | Lumbalpunktion vid misstänkt meningit och meningoencefalit | Barn: Feber & infektion | 2024-03-08 |
| up-9342 | Fästingburna infektioner hos barn | Barn: Feber & infektion | 2026-10-26 |
| up-41449 | Pleuraempyem barn – akut handläggning och dränage | Barn: Feber & infektion | 2025-12-09 |
| up-9341 | Elektrisk stöt på barn | Barn: Akut omhändertagande | 2026-06-25 |
| up-474 | Akut smärta – barn äldre än 3 månader | Barn: Smärta & procedurer | 2019-12-20 |
| up-473 | Akut smärta – barn yngre än 3 månader | Barn: Smärta & procedurer | 2025-10-08 |
| up-87 | Ketoner utan acidos vid diabetes typ 1 | Barn: Diabetes & metabolism | 2026-07-28 |
| up-23265 | Hyperglykemi vid insulinpumpbehandling | Barn: Diabetes & metabolism | 2024-05-17 |
| up-9058 | Pylorusstenos | Barn: Buk & urologi | 2025-03-13 |
| up-9066 | Sexuella övergrepp – prepubertala barn, inom 3 dagar | Barn: Barnets trygghet | 2024-06-13 |
| up-1698 | Sexuellt övergrepp – puberterade ungdomar under 18 år, inom 7 dagar | Barn: Barnets trygghet | 2024-04-08 |
| up-32358 | Anorexia nervosa hos barn och ungdom – handläggning på barnsjukhuset | Barn: Barnets trygghet | 2026-11-10 |
| snpf-stroke | Stroke hos barn efter nyföddhetsperioden – nationella riktlinjer | Barn: Neurologi & kramper | 2026-11-03 |
| GL341 | AAP Urinary Tract Infection, 8 Days to 5 Years 2026 | Barn: Buk & urologi | 2026-09-28 |
| GL342 | UK Joint Societies Encephalitis in Children 2026 | Barn: Feber & infektion | 2026 |

**Fel som rättats:**

- `tools/check-links.mjs` godkände länkar till en PDF som numera leder till en vanlig webbsida med svar 200. Tre SGF-länkar var trasiga utan att det syntes. De redovisas nu under ”Öppnar en webbsida i stället för dokumentet”.
- `.github/workflows/` har aldrig funnits i repot, så veckokontrollen och testerna vid push har inte körts. `pm-kontroll.yml` och `tester.yml` är tillagda. Kontrollera att de följer med vid commit (mappen är dold i Finder).
- **Sökning:** nytt fält `narrow` i `ak_index.json` för PM som gäller ett specialfall (sepsis hos gravida, aortadissektion typ B m.fl.). De rankas under det allmänna PM:et tills sökningen nämner specialfallet.
- `barn/app.js` och `medhem/app.js` hämtade `data.json` med förra versionens namn. `tests/offline.test.cjs` kontrollerar det nu.

`tracking/documents.json` är uppdaterad; popularitetsräknaren räknar de nya dokumenten först när Cloudflare-workern har driftsatts på nytt.

## Uppföljning 22 december 2026 (ak-v10s71-jul)

401 dokument i Vuxna, 122 i Barn.

- **Borttagna:** 8037 Leversvikt – kunskapsunderlag (främst omvårdnad) och 4003 Dialyspatient – omhändertagande på vårdavdelning (slutenvård). Båda lades till i ak-v10s70-jul och finns kvar i DocPlus.
- **Länk:** GL329 ESGE nedre GI-blödning 2021 går nu direkt till PDF:en hos ESGE. Den tidigare DOI-länken fungerar i webbläsare men gav 404 i GitHubs kontroll.
- **Veckokontrollen:** Springers mellansida (idp.springer.com) räknas som "kunde inte kontrolleras automatiskt" i stället för som ett försvunnet dokument.
- `tracking/documents.json` är uppdaterad.

## Snabbkompass 22 december 2026 (ak-v10s72-snabbkompass)

En sida per PM med det som behövs för beslut under ett pågående pass. Knappen **Snabbkompass** står bredvid "Original i DocPlus" på kortet, i läsvyn och på PM-sidan. Fyra väderstreck, alltid på samma plats: **N Nu, Ö Överväg, S Se upp, V Vidare**.

Första tio: 10049 Septisk chock, 14513 Akut bröstsmärta, 33933 Rädda hjärnan, 29288 Hjärnblödning, 49571 Aortadissektion typ B, 9027 Massiv blödning, 89 DKA, 20808 Meningit och encefalit, 17927 GI-blödning, 7809 Eklampsi.

- **Innehållet** finns i `snabb/guides.json`. Varje rad har sidhänvisning till PM:et. Otydligheter i PM:et visas under "Oklart i PM:et" i stället för att fyllas i.
- **Genomläsning:** de tio första är genomlästa av Kjell Stefansson 2026-12-22 (fältet `last`), vilket visas överst och nederst. En guide utan `last` märks "Utkast, ej genomläst". Varje sida har en ansvarsfriskrivning. PM-författarna har inte granskat guiderna.
- **Nya PM-versioner:** fältet `pm` är PM:ets godkännandedatum. Får PM:et ett nytt datum försvinner knappen och `tools/build-snabb.mjs` stannar tills guiden har gåtts igenom.
- **Bygg:** `node tools/build-snabb.mjs`, sedan `shard-hashes`, `csp`, `build-seo` och `npm test`. Sidorna skrivs ut på en A4 och finns offline.
