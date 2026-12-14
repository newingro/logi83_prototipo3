# Campagne Google Ads: kit pronto da caricare

Ogni campagna porta a una landing page in `/campagne/`; ogni gruppo di annunci apre la stessa pagina con `?kw=`, che cambia il titolo (e, dove serve, la scelta già fatta nel modulo) per riprendere le parole cercate. Titoli, numeri e testi sono allineati ai contenuti preparati da Monero (450 risorse operative, 300 carrelli elevatori, 15 automezzi, 30 magazzini gestiti in outsourcing, 3 magazzini LOGI83 per 25.000 m², oltre 30 KPI in Power BI).

Il dominio qui sotto è quello del prototipo: sostituiscilo con quello definitivo prima di pubblicare gli annunci.

## Prima di accendere le campagne

1. **Collegare i moduli.** Oggi i moduli convalidano i campi e mostrano la conferma, ma non inviano nulla: l’invio va aggiunto in `assets/lp.js` (funzione `send`).
2. **Consenso ai cookie.** Il banner c'è già (`assets/consent.js`) e imposta Google Consent Mode v2: tutto negato finché l'utente non sceglie, poi `analytics_storage` segue «Misurazione» e `ad_storage`, `ad_user_data`, `ad_personalization` seguono «Marketing». Ogni scelta manda anche l'evento `consent_update` in `dataLayer`.
3. **Tag Google.** Installare il tag Google (gtag.js o Google Tag Manager) con l'ID dell'account Ads e di GA4, **dopo** lo script del consenso nel `<head>`. Scegliere tra Consent Mode di base (i tag partono solo dopo il consenso) e avanzata (senza consenso inviano solo segnali senza cookie). Il sito invia già gli eventi in `dataLayer`.
4. **Conversioni.** Creare in Google Ads due azioni di conversione e incollarne gli ID in `window.L83_ADS` (in `assets/lp.js`):
   - `lead`: «Richiesta dal modulo», scatta con l'evento `generate_lead`, a ogni richiesta commerciale completata (commessa, e-commerce, spazi, consulenza, demo);
   - `corso`: «Richiesta informazioni corsi», scatta con l'evento `richiesta_corso` (landing dei corsi; il parametro `chi` dice se è un'azienda, un lavoratore o chi cerca lavoro);
   - `call`: «Clic sul numero di telefono», scatta con l'evento `click_to_call`.
   In alternativa, importare in Google Ads gli eventi chiave `generate_lead` e `click_to_call` da GA4.
5. **Tracciamento.** Lasciare attivo il tagging automatico (gclid) e impostare a livello di account il suffisso dell'URL finale:

   ```
   utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={adgroupid}&utm_term={keyword}
   ```

   Il sito aggiunge gclid, parametri UTM e `kw` all'evento del modulo. Con il consenso «Marketing» li conserva per tutta la visita; senza, solo sulla pagina di arrivo.
6. **Indicizzazione.** Le landing restano `noindex`: vanno bene per gli annunci, non compaiono nei risultati organici.

## Parole chiave escluse per tutte le campagne

lavoro, offerte di lavoro, lavora con noi, assunzioni, stipendio, corso, corsi, tesi, pdf, significato, cos'è, wikipedia, gratis, self storage, box auto, usato, scaffalature usate, capannone in vendita

## Campagna «Logistica in outsourcing»

- **Landing:** [/campagne/outsourcing](https://logi83-prototipo3.vercel.app/campagne/outsourcing)
- **Titolo della pagina:** Squadre da coordinare? Diamo una guida al magazzino.
- **Pulsante:** Richiedi una valutazione

### Gruppi di annunci

Parole chiave a corrispondenza a frase e esatta; la corrispondenza generica solo dopo qualche settimana di dati.

| Gruppo | URL finale | Titolo mostrato sulla pagina | Parole chiave |
|---|---|---|---|
| logistica-outsourcing | `/campagne/outsourcing?kw=logistica-outsourcing` | Logistica in outsourcing: diamo una guida al tuo magazzino | logistica in outsourcing, outsourcing logistico, logistica outsourcing |
| esternalizzare-magazzino | `/campagne/outsourcing?kw=esternalizzare-magazzino` | Esternalizzare il magazzino? Valutiamo insieme il perimetro di gestione | esternalizzare magazzino, esternalizzazione magazzino, esternalizzare la logistica |
| gestione-magazzino | `/campagne/outsourcing?kw=gestione-magazzino` | Gestione del magazzino in outsourcing, misurata con oltre 30 KPI | gestione magazzino in outsourcing, gestione magazzino conto terzi, operatore logistico |
| facchinaggio | `/campagne/outsourcing?kw=facchinaggio` | Facchinaggio e logistica di magazzino: una gestione, non una fornitura di persone | facchinaggio industriale, servizi di facchinaggio, facchinaggio magazzino |
| toscana | `/campagne/outsourcing?kw=toscana` | Logistica in outsourcing in Toscana: diamo una guida al tuo magazzino | logistica in outsourcing toscana, operatore logistico toscana |
| veneto | `/campagne/outsourcing?kw=veneto` | Logistica in outsourcing in Veneto: diamo una guida al tuo magazzino | logistica in outsourcing veneto, operatore logistico veneto |
| lombardia | `/campagne/outsourcing?kw=lombardia` | Logistica in outsourcing in Lombardia: diamo una guida al tuo magazzino | logistica in outsourcing lombardia, operatore logistico lombardia |
| emilia-romagna | `/campagne/outsourcing?kw=emilia-romagna` | Logistica in outsourcing in Emilia-Romagna: diamo una guida al tuo magazzino | logistica in outsourcing emilia romagna, operatore logistico emilia romagna |
| marche | `/campagne/outsourcing?kw=marche` | Logistica in outsourcing nelle Marche: diamo una guida al tuo magazzino | logistica in outsourcing marche, operatore logistico marche |
| liguria | `/campagne/outsourcing?kw=liguria` | Logistica in outsourcing in Liguria: diamo una guida al tuo magazzino | logistica in outsourcing liguria, operatore logistico liguria |

**Esclusioni in più:** nessuna

### Annuncio adattabile della rete di ricerca

**Titoli** (max 30 caratteri):

1. Logistica in outsourcing (24)
2. Diamo una guida al magazzino (28)
3. Una gestione, non solo addetti (30)
4. 30 magazzini in outsourcing (27)
5. 450 risorse operative (21)
6. Certificazione ISO 9001 (23)
7. Oltre 30 KPI di magazzino (25)
8. Squadre e turni coordinati (26)
9. Da oltre 20 anni in magazzino (29)
10. Richiedi una valutazione (24)

**Descrizioni** (max 90 caratteri):

1. Logi83 assume la gestione operativa: organizza le persone e coordina il lavoro. (79)
2. Una gestione, non una fornitura di persone: squadre, turni, processi e KPI. (75)
3. Ore, volumi e produttività: indicatori e report per decidere dove intervenire. (78)
4. Confrontiamoci su persone, turni e criticità. Valutiamo il perimetro di gestione. (81)

**Estensioni:** chiamata +39 0574 19 40340; sitelink «Il servizio» (/servizi/logistica-in-outsourcing), «Servizi» (/#servizi), «Dove lavoriamo» (/#sedi), «Cosa facciamo» (/#chi-siamo).

## Campagna «Deposito merci»

- **Landing:** [/campagne/deposito-merci](https://logi83-prototipo3.vercel.app/campagne/deposito-merci)
- **Titolo della pagina:** Il tuo business cresce. Il tuo magazzino è pronto?
- **Pulsante:** Richiedi una valutazione

### Gruppi di annunci

Parole chiave a corrispondenza a frase e esatta; la corrispondenza generica solo dopo qualche settimana di dati.

| Gruppo | URL finale | Titolo mostrato sulla pagina | Parole chiave |
|---|---|---|---|
| conto-terzi | `/campagne/deposito-merci?kw=conto-terzi` | Magazzino conto terzi: spazi esistenti o una soluzione su misura | magazzino conto terzi, logistica conto terzi, stoccaggio conto terzi |
| deposito-merci | `/campagne/deposito-merci?kw=deposito-merci` | Deposito merci: più spazio per la tua crescita | deposito merci, deposito merci conto terzi, affitto spazi magazzino |
| stoccaggio | `/campagne/deposito-merci?kw=stoccaggio` | Stoccaggio merci: dall’ingresso all’uscita, in un unico flusso | stoccaggio merci, stoccaggio pallet, servizio di stoccaggio merci |
| mantova | `/campagne/deposito-merci?kw=mantova` | Deposito merci vicino a Mantova? Valutiamo spazi esistenti o una soluzione su misura | deposito merci mantova, magazzino conto terzi mantova, stoccaggio merci mantova |
| verona | `/campagne/deposito-merci?kw=verona` | Deposito merci vicino a Verona? Valutiamo spazi esistenti o una soluzione su misura | deposito merci verona, magazzino conto terzi verona, stoccaggio merci verona |
| arezzo | `/campagne/deposito-merci?kw=arezzo` | Deposito merci vicino a Arezzo? Valutiamo spazi esistenti o una soluzione su misura | deposito merci arezzo, magazzino conto terzi arezzo, stoccaggio merci arezzo |
| firenze | `/campagne/deposito-merci?kw=firenze` | Deposito merci vicino a Firenze? Valutiamo spazi esistenti o una soluzione su misura | deposito merci firenze, magazzino conto terzi firenze, stoccaggio merci firenze |

**Esclusioni in più:** deposito bagagli, deposito cauzionale, mobili trasloco privati

### Annuncio adattabile della rete di ricerca

**Titoli** (max 30 caratteri):

1. Deposito merci conto terzi (26)
2. Il tuo magazzino è pronto? (26)
3. Spazi esistenti o su misura (27)
4. 3 magazzini, 25.000 m² (22)
5. Partnership a Domegliara (VR) (29)
6. Depositi vicino a te (20)
7. Materie prime e semilavorati (28)
8. Richiedi una valutazione (24)

**Descrizioni** (max 90 caratteri):

1. Spazi di deposito esistenti e soluzioni attivate su misura vicino al tuo stabilimento. (86)
2. Tre magazzini Logi83 per 25.000 m² complessivi e strutture selezionate per il progetto. (87)
3. Ricevimento, stoccaggio, picking, imballaggio e spedizioni: un unico flusso. (76)

**Estensioni:** chiamata +39 0574 19 40340; sitelink «Il servizio» (/servizi/logistica-e-deposito-merci), «Servizi» (/#servizi), «Dove lavoriamo» (/#sedi), «Cosa facciamo» (/#chi-siamo).

## Campagna «Consulenza logistica»

- **Landing:** [/campagne/consulenza-logistica](https://logi83-prototipo3.vercel.app/campagne/consulenza-logistica)
- **Titolo della pagina:** Quanto rende davvero il tuo magazzino?
- **Pulsante:** Richiedi una consulenza

### Gruppi di annunci

Parole chiave a corrispondenza a frase e esatta; la corrispondenza generica solo dopo qualche settimana di dati.

| Gruppo | URL finale | Titolo mostrato sulla pagina | Parole chiave |
|---|---|---|---|
| consulenza-logistica | `/campagne/consulenza-logistica?kw=consulenza-logistica` | Consulenza logistica: misuriamo quanto rende il tuo magazzino | consulenza logistica, consulente logistico, consulenza logistica magazzino |
| ottimizzazione-magazzino | `/campagne/consulenza-logistica?kw=ottimizzazione-magazzino` | Ottimizzazione del magazzino: misura, comprendi, migliora | ottimizzazione magazzino, riorganizzazione magazzino, efficienza magazzino |
| layout-magazzino | `/campagne/consulenza-logistica?kw=layout-magazzino` | Layout del magazzino: analizziamo percorsi e posizione degli articoli più movimentati | layout magazzino, progettazione magazzino, progettazione layout magazzino |
| kpi-magazzino | `/campagne/consulenza-logistica?kw=kpi-magazzino` | KPI di magazzino: oltre 30 indicatori, analizzati in Power BI | kpi magazzino, indicatori di performance magazzino, kpi logistica |

**Esclusioni in più:** nessuna

### Annuncio adattabile della rete di ricerca

**Titoli** (max 30 caratteri):

1. Consulenza logistica (20)
2. Quanto rende il tuo magazzino? (30)
3. Diagnosi in 3 giornate (22)
4. Misura. Comprendi. Migliora. (28)
5. Costo per collo, riga, pallet (29)
6. Oltre 30 KPI in Power BI (24)
7. Richiedi una consulenza (23)

**Descrizioni** (max 90 caratteri):

1. Misuriamo quanto costa movimentare ogni collo, riga o pallet e dove intervenire. (80)
2. LOGI83 Diagnosi: 3 giornate, due in magazzino e una da remoto. Da 1.500 € + IVA. (80)
3. Volumi, ore, produttività, costo, scorte e percorsi: sei aree per leggere il magazzino. (87)

**Estensioni:** chiamata +39 0574 19 40340; sitelink «Il servizio» (/servizi/consulenza-logistica), «Servizi» (/#servizi), «Dove lavoriamo» (/#sedi), «Cosa facciamo» (/#chi-siamo).

## Campagna «Software pianificazione»

- **Landing:** [/campagne/software-magazzino](https://logi83-prototipo3.vercel.app/campagne/software-magazzino)
- **Titolo della pagina:** Software AI per pianificare persone e attività in magazzino
- **Pulsante:** Richiedi una demo

### Gruppi di annunci

Parole chiave a corrispondenza a frase e esatta; la corrispondenza generica solo dopo qualche settimana di dati.

| Gruppo | URL finale | Titolo mostrato sulla pagina | Parole chiave |
|---|---|---|---|
| pianificazione-magazzino | `/campagne/software-magazzino?kw=pianificazione-magazzino` | Pianificazione del magazzino: persone e attività in un solo piano | software pianificazione magazzino, pianificazione attività magazzino, pianificazione personale magazzino |
| turni-magazzino | `/campagne/software-magazzino?kw=turni-magazzino` | Pianificazione dei turni di magazzino con l’intelligenza artificiale | software turni magazzino, pianificazione turni magazzino, turni magazzino software |
| intelligenza-artificiale | `/campagne/software-magazzino?kw=intelligenza-artificiale` | Intelligenza artificiale per il magazzino: un solo piano per persone e attività | intelligenza artificiale magazzino, software logistica intelligenza artificiale, ai per la logistica |

**Esclusioni in più:** download, crack, excel gratis, open source

### Annuncio adattabile della rete di ricerca

**Titoli** (max 30 caratteri):

1. Software per il magazzino (25)
2. Pianifica persone e attività (28)
3. Turni di magazzino con l'AI (27)
4. Si collega al tuo WMS (21)
5. Nessuna migrazione dei dati (27)
6. ERP, WMS, HR ed e-commerce (26)
7. Richiedi una demo (17)

**Descrizioni** (max 90 caratteri):

1. Legge i dati di ERP, WMS, gestionale HR ed e-commerce e propone il piano di lavoro. (83)
2. Non sostituisce i tuoi sistemi: lavora sopra di loro. Richiedi una demo. (72)

**Estensioni:** chiamata +39 0574 19 40340; sitelink «Il servizio» (/servizi/software-ai-per-la-logistica), «Servizi» (/#servizi), «Dove lavoriamo» (/#sedi), «Cosa facciamo» (/#chi-siamo).

## Campagna «Logistica e-commerce»

- **Landing:** [/campagne/ecommerce](https://logi83-prototipo3.vercel.app/campagne/ecommerce)
- **Titolo della pagina:** Logistica per e-commerce: gestiamo, personalizziamo e spediamo i tuoi ordini
- **Pulsante:** Chiedi un preventivo

### Gruppi di annunci

Parole chiave a corrispondenza a frase e esatta; la corrispondenza generica solo dopo qualche settimana di dati.

| Gruppo | URL finale | Titolo mostrato sulla pagina | Parole chiave |
|---|---|---|---|
| logistica-ecommerce | `/campagne/ecommerce?kw=logistica-ecommerce` | Logistica per e-commerce: stocchiamo, imballiamo e spediamo i tuoi ordini | logistica ecommerce, logistica e-commerce, logistica per ecommerce |
| fulfillment | `/campagne/ecommerce?kw=fulfillment` | Fulfillment per e-commerce: dal tuo shop al pacco pronto per il corriere | fulfillment ecommerce, servizio fulfillment, ecommerce fulfillment italia |
| magazzino-ecommerce | `/campagne/ecommerce?kw=magazzino-ecommerce` | Magazzino per e-commerce: ordini preparati e spediti ogni giorno | magazzino ecommerce, magazzino per ecommerce, gestione ordini ecommerce |
| confezioni-personalizzate | `/campagne/ecommerce?kw=confezioni-personalizzate` | Confezioni personalizzate con il tuo marchio, ordine per ordine | packaging personalizzato ecommerce, confezioni personalizzate ecommerce |
| resi | `/campagne/ecommerce?kw=resi` | Logistica e-commerce con gestione dei resi e rimessa a stock | gestione resi ecommerce, logistica resi ecommerce, reverse logistics ecommerce |

**Esclusioni in più:** amazon lavoro, corriere espresso tariffe

### Annuncio adattabile della rete di ricerca

**Titoli** (max 30 caratteri):

1. Logistica per e-commerce (24)
2. Fulfillment per il tuo shop (27)
3. Stoccaggio, picking e imballo (29)
4. Confezioni con il tuo logo (26)
5. Gestione dei resi (17)
6. Collegati al tuo shop (21)
7. Ordini spediti ogni giorno (26)
8. Chiedi un preventivo (20)

**Descrizioni** (max 90 caratteri):

1. Dallo stoccaggio al pacco pronto per il corriere, collegati al tuo shop. (72)
2. Imballi e confezioni personalizzate con il tuo marchio, ordine per ordine. (74)
3. Gestione dei resi e rimessa a stock. Tu pensi a vendere, al resto pensiamo noi. (79)

**Estensioni:** chiamata +39 0574 19 40340; sitelink «Il servizio» (/servizi/logistica-per-ecommerce), «Servizi» (/#servizi), «Dove lavoriamo» (/#sedi), «Cosa facciamo» (/#chi-siamo).

## Campagna «Corsi LogisticLab»

- **Landing:** [/campagne/corsi-logisticlab](https://logi83-prototipo3.vercel.app/campagne/corsi-logisticlab)
- **Titolo della pagina:** Corsi per magazzinieri e addetti alla logistica di magazzino
- **Pulsante:** Richiedi informazioni

### Gruppi di annunci

Parole chiave a corrispondenza a frase e esatta; la corrispondenza generica solo dopo qualche settimana di dati.

| Gruppo | URL finale | Titolo mostrato sulla pagina | Parole chiave |
|---|---|---|---|
| corsi-magazzinieri | `/campagne/corsi-logisticlab?kw=corsi-magazzinieri` | Corsi per magazzinieri: sicurezza, mezzi e procedure, in aula e in magazzino | corso magazziniere, corsi per magazzinieri, corso addetto magazzino |
| formazione-magazzino | `/campagne/corsi-logisticlab?kw=formazione-magazzino` | Formazione per il personale di magazzino, con un percorso per ogni ruolo | formazione magazzinieri, formazione personale magazzino, formazione logistica aziende |
| sicurezza-magazzino | `/campagne/corsi-logisticlab?kw=sicurezza-magazzino` | Corso sicurezza in magazzino: rischi, protezioni e comportamenti corretti | corso sicurezza magazzino, formazione sicurezza magazzino, sicurezza in magazzino corso |
| carrelli-elevatori | `/campagne/corsi-logisticlab?kw=carrelli-elevatori` | Corso carrelli elevatori: teoria e pratica per condurli in sicurezza | corso carrelli elevatori, corso carrellisti, formazione carrellisti |
| picking | `/campagne/corsi-logisticlab?kw=picking` | Corso picking e preparazione ordini: prelievi precisi e veloci | corso picking, formazione picking magazzino, corso preparazione ordini |
| capisquadra | `/campagne/corsi-logisticlab?kw=capisquadra` | Corso per capisquadra di magazzino: turni, KPI e qualità | corso capo magazzino, corso caposquadra magazzino, formazione responsabile magazzino |

**Esclusioni in più:** patentino, abilitazione, online, gratuito, regione, disoccupati, garanzia giovani; per questa campagna non escludere «corso» e «corsi».

### Annuncio adattabile della rete di ricerca

**Titoli** (max 30 caratteri):

1. Corsi per magazzinieri (22)
2. Formazione per il magazzino (27)
3. Sicurezza in magazzino (22)
4. Corso carrelli elevatori (24)
5. Picking e preparazione ordini (29)
6. Aula e pratica in magazzino (27)
7. Piccoli gruppi (14)
8. LogisticLab di Logi83 (21)
9. Richiedi informazioni (21)

**Descrizioni** (max 90 caratteri):

1. Cinque percorsi per ruolo: sicurezza, carrelli, picking, spedizioni e coordinamento. (84)
2. Teoria in aula e pratica in magazzino, in piccoli gruppi. Dicci quante persone formare. (87)
3. LogisticLab è il progetto di Logi83 per la formazione e la sicurezza in magazzino. (82)

**Estensioni:** chiamata +39 0574 19 40340; sitelink «Il servizio» (/#logisticlab), «Servizi» (/#servizi), «Dove lavoriamo» (/#sedi), «Cosa facciamo» (/#chi-siamo).

## Note sui contenuti

- Il riferimento «+15%, miglioramento medio di efficienza» non è negli annunci: se lo si usa, va sempre accompagnato dall’avvertenza «Il 15% è un riferimento medio basato sull’esperienza LOGI83, non un risultato garantito. I risultati effettivi dipendono dalle condizioni iniziali del magazzino e dalle azioni di miglioramento applicate.»
- Deposito merci: gli annunci per città non promettono spazi disponibili in quella città. Le strutture non sono tutte di proprietà o già disponibili. Ubicazioni e dotazioni vengono confermate per ogni progetto.

## Fuori da Google Ads

- `/campagne/food-beverage` è pensata per LinkedIn Ads (direttori supply chain del Food & Beverage).
- `/campagne/lavora-con-noi` è pensata per Indeed e Meta (candidature per il magazzino).
