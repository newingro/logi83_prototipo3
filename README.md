# Logi83 — prototipo fascia base (sito vetrina)

Prototipo del sito di **LOGI 83 – Servizi Outsourcing S.r.l.** (Prato) nella fascia **base (≈ 1.500 €)**,
da mostrare accanto al sito intermedio (3–4K) e al prototipo top (6–8K, https://logi83-prototipo.vercel.app).

Pubblicato su https://logi83-prototipo3.vercel.app — non indicizzato (`noindex, nofollow` nella pagina,
`X-Robots-Tag` in `vercel.json`, `robots.txt`). I moduli non inviano dati.

## Cosa include questa fascia

- **Home a pagina unica** con le sezioni: testata con foto e «Contattaci», chi siamo (con certificazioni),
  mission, vision e i quattro principi della politica per la qualità, i 5 servizi in schede, il dettaglio di
  ogni servizio (6 attività ciascuno, a fisarmonica), come lavoriamo (4 fasi) e il modello di commessa
  (500.000 €/anno, 2 anni, WMS attivo), il caso studio +33% di efficienza in 12 mesi, numeri chiave
  (600 persone, 450 mezzi, 50+ magazzini, 30+ KPI), settori, sedi (mappa delle 15 sedi, sede operativa e
  legale) e superfici dei depositi, partner (Spazio, Skills, Strategia Futura), LogisticLab con l'elenco dei
  corsi, lavora con noi (testo, ruoli ed email), domande frequenti, contatti (telefono, email, indirizzo,
  modulo), piè di pagina con dati societari, privacy policy e «Preferenze cookie».
- **5 pagine dei servizi** (`/servizi/logistica-e-deposito-merci`, `/servizi/logistica-in-outsourcing`,
  `/servizi/consulenza-logistica`, `/servizi/software-ai-per-la-logistica`, `/servizi/logistica-per-ecommerce`):
  testata con foto e percorso, le 6 attività del servizio, un approfondimento (depositi, modello di commessa,
  caso studio, schema del software, e-commerce), le fasi, domande frequenti, modulo di richiesta con il
  servizio già indicato e gli altri servizi.
- **8 landing per le campagne** (`/campagne/outsourcing`, `/campagne/deposito-merci`, `/campagne/consulenza-logistica`,
  `/campagne/software-magazzino`, `/campagne/ecommerce`, `/campagne/food-beverage`, `/campagne/lavora-con-noi`,
  `/campagne/corsi-logisticlab`), fuori dal menu: testata ridotta con logo e telefono, modulo breve per tipo
  (commessa, deposito, consulenza, software, e-commerce, corsi, lavoro) visibile subito su computer, pulsante fisso
  in basso su telefono, conferma dopo l'invio. Testi dalle landing del top.
  - **Varianti `?kw=`**: le stesse del top (titolo, sottotitolo e preset del modulo), solo da un elenco scritto
    nella pagina; un valore non previsto lascia la pagina com'è.
  - **Misurazione in `dataLayer`**: `generate_lead` (richieste commerciali), `richiesta_corso` (con `chi`:
    `azienda`, `lavoratore`, `cerca_lavoro`), `candidatura`, `click_to_call`. Ogni evento porta gclid, gbraid,
    wbraid, `utm_*` e `kw`; con il consenso «Marketing» (cookie `l83_consent`) restano per la visita, senza
    valgono solo sulla pagina di arrivo. ID di conversione da inserire in `window.L83_ADS` (`assets/lp.js`):
    oggi vuoto, nessun tag GA4 o Ads reale.
  - **Kit annunci**: [`campagne-google-ads.md`](campagne-google-ads.md), con campagne, gruppi, parole chiave,
    esclusioni e annunci, già con gli indirizzi di questo prototipo.
- **Menu** fisso in alto con ancore alle sezioni; su telefono menu a cassetto (chiusura con Esc,
  clic fuori o scelta di una voce).
- **Modulo contatti** semplice: nome, email, telefono (facoltativo), messaggio, consenso privacy;
  convalida con messaggi accanto ai campi e conferma a schermo. Non invia nulla.
- **Banner cookie** di logi83_1 (`assets/consent.js`): Accetta / Rifiuta / Personalizza, Google Consent
  Mode v2 con tutto negato di partenza, scelta valida 6 mesi, riapribile dal piè di pagina.
- **Impaginazione e animazioni curate**: testata a tutto schermo con header trasparente che diventa chiaro
  allo scorrimento, nastro dei settori, servizi a mosaico fotografico, contatori animati, mappa delle sedi
  collegate a Prato (SVG). I contenuti sono sempre visibili (nessuna dissolvenza allo scorrimento); il
  movimento si spegne con `prefers-reduced-motion`.
- **Qualità tecnica**: responsive da 320 px in su; accessibilità WCAG AA (contrasti verificati,
  etichette, errori annunciati, focus visibile, link «Vai al contenuto»); meta tag e Open Graph con
  immagine di anteprima; foto WebP con `srcset` e `loading="lazy"`; CSS inline, font Outfit e Inter
  ospitati sul sito, ~4 KB di JavaScript proprio, nessuna libreria. Prima schermata su telefono ≈ 170 KB in tutto.
- **Brand** come il top: logo SVG, blu #0f7dc2, navy #0a3a5c, giallo di accento, font Outfit e Inter,
  foto reali di logi83_1.

## Cosa NON include (rispetto alle fasce superiori)

La colonna «Intermedio» è indicativa: va allineata con il perimetro effettivo del sito intermedio.

| | Base (questo) | Intermedio (3–4K) | Top (6–8K) |
| --- | --- | --- | --- |
| Struttura | home a pagina unica + 5 pagine servizi | Multipagina | Multipagina con menu a tendina e percorso |
| Pagine dei singoli servizi | ✓, con FAQ e modulo semplice | ✓ | ✓, con FAQ e moduli a passi dedicati |
| Pagine azienda (mission, partner, news/casi studio) | sezioni nella pagina, un caso studio | in parte | ✓, pagine dedicate e news |
| Catalogo corsi LogisticLab con schede e richiesta | solo elenco | ✓ | ✓ |
| Moduli | 1 modulo semplice, senza invio | moduli per tema | moduli a passi per ogni richiesta, con esiti e CRM |
| Landing per campagne Google Ads / LinkedIn / Meta | ✓, 8 landing con modulo breve ed eventi in dataLayer | — | ✓, con moduli a passi e qualificazione del contatto |
| Mappa delle sedi | statica, con collegamenti animati | — | interattiva, con superfici dei depositi |
| Effetti visivi | animazioni leggere (entrata della testata, contatori, nastro, mappa) | animazioni curate | magazzino 3D in tempo reale in home |
| Loghi di certificazioni e partner | certificazioni (Bureau Veritas, Accredia, Confindustria) | ✓ | ✓, con pagina partner |

Restano esclusi anche: invio reale dei moduli, collegamento a CRM, installazione dei tag Google Analytics / Google Ads,
blog, area riservata, multilingua, testi SEO per pagina.

## Da validare con il cliente

- Testi, numeri e foto (presi dal prototipo top, da confermare con Logi83).
- Elenco dei corsi LogisticLab: titoli e descrizioni sono quelli di esempio del prototipo top.
- Le 15 sedi (Logi83 indica «5 regioni servite», l'elenco ne copre 6).
- Mission e vision: ricavate dalla Politica per la qualità (Rev.02, 20.09.2025), da approvare o sostituire.
- Superfici dei depositi: i 14.500 m² sono la sola sede di Mantova o un totale?
- Caso studio: testo ricostruito dai dati pubblicati, da completare con quello originale.
- Descrizioni dei partner Skills e Strategia Futura, ed elenco completo dei partner.
- Indirizzo per le candidature (oggi info@logi83srl.it) e destinatario del modulo contatti.
- Indirizzo della cookie policy (oggi il banner porta alla privacy policy iubenda).

## File

- `index.html` — la home, con lo stile inline
- `servizi/*.html` — le 5 pagine dei servizi (stesso stile, intestazione e piè di pagina della home)
- `assets/main.js` — menu a cassetto, comparsa delle sezioni, convalida del modulo
- `assets/consent.js` — banner cookie (da logi83_1)
- `assets/fonts/` — Outfit e Inter (sottoinsieme latino, variabili)
- `img/foto/` — foto WebP in più larghezze; `img/og.jpg` — anteprima per i social; `img/favicon.svg`
- `campagne/*.html` — le 8 landing; `assets/lp.js` — modulo, eventi e attribuzione delle landing
- `campagne-google-ads.md` — kit delle campagne Google Ads
- `vercel.json` — `cleanUrls`, `X-Robots-Tag: noindex, nofollow`, cache delle risorse
