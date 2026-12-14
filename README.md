# Logi83 — prototipo fascia base (sito vetrina)

Prototipo del sito di **Logi83 SRL** (Prato) nella fascia **base (≈ 1.500 €)**, da mostrare accanto al sito
intermedio (3–4K) e al prototipo top (6–8K, https://logi83-prototipo.vercel.app).

Pubblicato su https://logi83-prototipo3.vercel.app — non indicizzato (`noindex, nofollow` nella pagina,
`X-Robots-Tag` in `vercel.json`, `robots.txt`). I moduli non inviano dati.

**Contenuti.** Testi, numeri, struttura e dati aziendali vengono dal sito preparato da Monero, consulente
marketing di Logi83 (https://logi83.lovable.app): home, Consulenza logistica, Logistica in outsourcing,
Deposito merci. Dove la fonte non dice nulla (LogisticLab, Lavora con noi, Software AI, E-commerce, mission
e valori) resta il contenuto del prototipo, con numeri e tono allineati. Il sito si rivolge all'azienda con il
**tu**, come la fonte. Design, animazioni, foto e mappa sono quelli del prototipo.

**Numeri usati ovunque:** 450 risorse operative · 300 carrelli elevatori e 15 automezzi · 30 magazzini gestiti
in outsourcing presso i clienti · 3 magazzini LOGI83 per 25.000 m² · 25 milioni € di fatturato · da oltre
20 anni · oltre 30 KPI di magazzino analizzati in Power BI · ISO 9001 (Bureau Veritas, Accredia) e
Confindustria Firenze.

## Cosa include questa fascia

- **Home a pagina unica**, con le sezioni della fonte: testata «Progettiamo lo spazio per la tua crescita.»,
  fascia certificazioni (Bureau Veritas, Accredia, Confindustria Firenze), cosa fa LOGI83 con i 3 punti, i 3
  servizi con i loro elenchi (più E-commerce e Software AI come servizi secondari), il metodo Persone /
  Processi / Misurazione, gli 8 settori, LOGI83 in numeri (6 contatori), il posizionamento, il contatto.
  Del prototipo restano: mappa delle 15 sedi con la «Rete logistica» della fonte, mission e valori,
  LogisticLab, Lavora con noi.
- **5 pagine dei servizi**:
  - `/servizi/consulenza-logistica`: il problema, le 6 aree misurate, i 4 passaggi, LOGI83 Diagnosi
    (da 1.500 €, 3 giornate, IVA esclusa, con la regola dei 30 giorni), cosa facciamo in magazzino e da
    remoto e cosa ti lasciamo, LOGI83 Monitor (da 290 €/mese) e Top Performance (da 1.500 €/mese), il
    canone, il cruscotto d'esempio («Esempio illustrativo · Dati non reali»), il +15% con la sua
    avvertenza, il caso studio da richiedere in PDF.
  - `/servizi/logistica-in-outsourcing` e `/servizi/logistica-e-deposito-merci`: struttura e testi della
    fonte (numeri, valore, problema e soluzione, metodo o servizio, rete logistica, settori, caso studio da
    richiedere in PDF, domande frequenti, contatto).
  - `/servizi/logistica-per-ecommerce` e `/servizi/software-ai-per-la-logistica`: contenuto del prototipo,
    in seconda persona. Il software è descritto senza nome di prodotto.
- **Moduli** (convalida accanto ai campi e conferma a schermo, nessun invio): contatto della home
  (nome e cognome, azienda, email aziendale, telefono, servizio di interesse, esigenza facoltativa, privacy;
  pulsante «Parla con LOGI83»), contatto delle pagine servizio («Richiedi una valutazione» o «Richiedi una
  consulenza»), richiesta del PDF dei casi studio (nome e cognome, azienda, email aziendale, ruolo o
  telefono facoltativo, privacy).
- **8 landing per le campagne** (`/campagne/outsourcing`, `/campagne/deposito-merci`, `/campagne/consulenza-logistica`,
  `/campagne/software-magazzino`, `/campagne/ecommerce`, `/campagne/food-beverage`, `/campagne/lavora-con-noi`,
  `/campagne/corsi-logisticlab`), fuori dal menu: testata ridotta con logo e telefono, modulo breve per tipo
  visibile subito su computer, pulsante fisso in basso su telefono, conferma dopo l'invio. Titoli dalla fonte
  («Squadre da coordinare? Diamo una guida al magazzino.», «Il tuo business cresce. Il tuo magazzino è
  pronto?», «Quanto rende davvero il tuo magazzino?»).
  - **Varianti `?kw=`**: le stesse chiavi del top, con titoli riscritti sui contenuti nuovi; solo da un
    elenco scritto nella pagina. Le varianti per città del deposito non promettono spazi in quella città.
  - **Misurazione in `dataLayer`**: `generate_lead`, `richiesta_corso` (con `chi`: `azienda`, `lavoratore`,
    `cerca_lavoro`), `candidatura`, `click_to_call`, con gclid, gbraid, wbraid, `utm_*` e `kw`; con il
    consenso «Marketing» (cookie `l83_consent`) restano per la visita. ID di conversione da inserire in
    `window.L83_ADS` (`assets/lp.js`): oggi vuoto.
  - **Kit annunci**: [`campagne-google-ads.md`](campagne-google-ads.md), con campagne, gruppi, parole chiave,
    esclusioni e annunci allineati ai numeri e ai titoli nuovi.
- **Menu** fisso in alto con ancore alle sezioni; su telefono menu a cassetto.
- **Banner cookie** di logi83_1 (`assets/consent.js`), riapribile da «Preferenze cookie» nel piè di pagina.
- **Piè di pagina** come la fonte: claim, servizi, sede operativa (Viale Montegrappa 306, 59100 Prato) e
  sede legale (Viale Migliore di Cino, 2 – 59100 Prato), mostrate entrambe anche nei contatti,
  «© 2026 Logi83 SRL · C.F. P.IVA 05800990482 · REA: PO-532866 · Cap. Soc. € 94.000 i.v.», Privacy Policy,
  Politica Qualità, Preferenze cookie.
- **Animazioni leggere**: entrata della testata, nastro dei settori, contatori, mappa animata. I contenuti
  sono sempre visibili; il movimento si spegne con `prefers-reduced-motion`.
- **Qualità tecnica**: responsive; accessibilità WCAG AA (contrasti, etichette, errori annunciati, focus
  visibile); meta tag e Open Graph; foto WebP con `srcset` e `loading="lazy"`; CSS inline, font ospitati
  sul sito, JavaScript proprio minimo, nessuna libreria.

## Cosa NON include (rispetto alle fasce superiori)

La colonna «Intermedio» è indicativa: va allineata con il perimetro effettivo del sito intermedio.

| | Base (questo) | Intermedio (3–4K) | Top (6–8K) |
| --- | --- | --- | --- |
| Struttura | home a pagina unica + 5 pagine servizi | Multipagina | Multipagina con menu a tendina e percorso |
| Pagine dei singoli servizi | ✓, con FAQ, caso studio in PDF e modulo semplice | ✓ | ✓, con moduli a passi dedicati |
| Pagine azienda (mission, partner, news) | mission e valori nella home | in parte | ✓, pagine dedicate e news |
| Catalogo corsi LogisticLab con schede e richiesta | solo elenco | ✓ | ✓ |
| Moduli | moduli semplici, senza invio | moduli per tema | moduli a passi con esiti e CRM |
| Landing per campagne Google Ads / LinkedIn / Meta | ✓, 8 landing con modulo breve ed eventi in dataLayer | — | ✓, con moduli a passi e qualificazione del contatto |
| Mappa delle sedi | statica, con collegamenti animati | — | interattiva |
| Effetti visivi | animazioni leggere | animazioni curate | magazzino 3D in tempo reale in home |

Restano esclusi anche: invio reale dei moduli e dei PDF, collegamento a CRM, installazione dei tag Google
Analytics / Google Ads, blog, area riservata, multilingua, testi SEO per pagina.

## Da validare con il cliente

- I PDF dei tre casi studio: il modulo li richiede, ma i documenti non ci sono ancora.
- Il cruscotto d'esempio: la fonte mostra anche il grafico «Costo per unità nel tempo», di cui riporta solo
  la scala; qui ci sono i 4 indicatori e la tabella, senza grafico, per non inventare valori.
- Le 15 sedi della mappa vengono dal prototipo (la fonte non ne parla); Logi83 indica «5 regioni servite»,
  l'elenco ne copre 6.
- Mission e vision: ricavate dalla Politica per la qualità, da approvare o sostituire.
- Elenco dei corsi LogisticLab: titoli e descrizioni di esempio del prototipo top.
- Telefono +39 0574 19 40340 ed email info@logi83srl.it: la fonte non li riporta, restano quelli di prima.
- Indirizzo per le candidature e destinatario dei moduli; indirizzo della cookie policy.

## File

- `index.html` — la home, con lo stile inline
- `servizi/*.html` — le 5 pagine dei servizi
- `campagne/*.html` — le 8 landing; `assets/lp.js` — modulo, eventi e attribuzione delle landing
- `campagne-google-ads.md` — kit delle campagne Google Ads
- `assets/main.js` — intestazione, menu a cassetto, contatori, convalida dei moduli
- `assets/consent.js` — banner cookie (da logi83_1)
- `assets/fonts/` — Outfit e Inter; `img/foto/` — foto WebP; `img/loghi/` — loghi delle certificazioni
- `vercel.json` — `cleanUrls`, `X-Robots-Tag: noindex, nofollow`, cache delle risorse
