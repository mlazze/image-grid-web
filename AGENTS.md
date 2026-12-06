# Image Grid Composer — progetto e decisioni

## Scopo

Webapp statica client-side per comporre una o più immagini su un canvas configurabile e scaricare il risultato in PNG o JPEG. Tutti i dati restano nel browser: non esistono backend, upload remoto o API server.

Target principale: Chrome recente, desktop e mobile.

## Struttura attuale

- `dist/index.html`: struttura UI, toolbar, menu e controlli.
- `dist/styles.css`: layout responsive e stile base.
- `dist/app.js`: stato applicativo, rendering Canvas 2D, interazioni, querystring ed export.
- `AGENTS.md`: specifica e decision log da mantenere aggiornato.
- `.github/workflows/pages.yml`: pubblica `dist/` su GitHub Pages dopo un push su `master` o un avvio manuale.

JavaScript e CSS sono sorgenti leggibili, formattati con Prettier e non minimizzati.

L’app non usa framework o dipendenze runtime. La scelta corrente è mantenere una webapp statica, offline-friendly e senza build step. `dist/` è la directory pubblicata: il workflow GitHub Actions carica direttamente il suo contenuto come artifact Pages.

## Layout e navigazione

L’interfaccia è mobile-first, supporta viewport da 360 px in su e usa `100dvh`, `viewport-fit=cover`, `interactive-widget=resizes-content` e le safe-area inset. Il body non scorre orizzontalmente.

La pagina ha tre zone: canvas in alto, un’unica area contestuale scrollabile sotto il canvas e tab bar in basso. Il canvas mantiene la stessa posizione e misura quando cambia tab; la sua area segue il rapporto del canvas e non supera `38dvh`. Il pannello usa scroll autonomo, `overscroll-behavior: contain` e scroll-padding per mantenere visibili i controlli con la tastiera virtuale aperta. La tab bar può nascondersi durante l’uso della tastiera.

Su desktop da 1100 px, l’area contestuale diventa una sidebar unica di circa 320 px; il canvas resta nella stessa area. I pannelli sono sezioni HTML normali, senza `<details>`/`<summary>`.

La tab bar contiene sei voci con icona, etichetta inglese e nome accessibile:

1. Gallery
2. Canvas
3. Grid
4. Spacing
5. Image
6. Export

Un solo pannello è visibile alla volta. Il primo click apre la sezione, il secondo la chiude; il tab attivo è evidenziato. La selezione di un’immagine sulla griglia aggiorna la selezione ma non cambia automaticamente tab.

Su mobile il foglio resta intero in modalità Fit all all’avvio; il pinch a due dita regola zoom e pan. Sotto il foglio ci sono due righe compatte: controlli zoom e informazioni (`px`, mm con un decimale e griglia). Queste righe non si sovrappongono all’immagine. Il menu zoom mobile offre preset percentuali e opzioni Fit in popover accessibili, confinati nel viewport e chiudibili con tap esterno o `Escape`. Su desktop i preset percentuali sono mostrati su un’unica riga. La scala visuale non modifica la risoluzione di export.

Il pannello Canvas contiene preset, dimensioni e safe area.

## Gallery e immagini

- L’utente può caricare una o più immagini locali.
- Il pulsante `+ Add images` è dentro il menu Gallery.
- Il listener `change` del file input deve restare collegato al nodo attivo: non ricreare i discendenti del menu dopo aver registrato listener, perché la clonazione DOM non trasferisce i listener.
- Le thumbnail vengono mostrate nella gallery e possono essere selezionate.
- Il caricamento non deve rimuovere il pulsante di upload.
- Il riordino logico è quello della gallery/caricamento.
- Un’immagine selezionata può essere assegnata a una o più celle.
- Se le celle sono più numerose delle immagini, gli slot restano vuoti.
- Le celle occupate da un’immagine span non possono essere riutilizzate da altre immagini.
- Le collisioni durante l’assegnazione di uno span devono essere impedite, senza cancellazioni implicite.

### Span

Ogni immagine può occupare un rettangolo di griglia tramite:

- riga iniziale;
- colonna iniziale;
- `rowSpan`;
- `columnSpan`.

Lo span può essere creato trascinando sulla griglia oppure regolato dai controlli numerici del menu Immagine. Un’immagine 2×2 è un unico elemento visivo e non presenta gap interni.

## Canvas e griglia

Default:

- risoluzione: `1434×902 px`;
- aspect ratio iniziale: quello della risoluzione;
- griglia: `1 riga × 2 colonne`;
- safe area iniziale secondo il preset Instax safe edge;
- canvas bianco;
- export PNG.

Il canvas viene renderizzato con Canvas 2D. Il canvas di export mantiene sempre la risoluzione reale; lo zoom visuale non cambia l’output. Su desktop viene evidenziato il preset percentuale più vicino alla scala effettiva; su mobile la percentuale corrente è nella riga zoom sotto il foglio.

La griglia deve mantenere il rapporto d’aspetto e mostrare i gap tra celle. Gli slot liberi mostrano un numero progressivo (1, 2, 3, …) come guida visiva; le numerazioni non vengono incluse nell’export.

### Padding

Esistono due concetti distinti:

- **Padding esterno**: distanza tra canvas/safe area e griglia.
- **Padding immagini**: spazio esclusivamente tra elementi distinti della griglia.

Il padding immagini non viene applicato ai bordi esterni della griglia e non crea margine tra canvas e prima/ultima immagine. Per `N` colonne e `M` righe il layout deve sottrarre i gap interni prima di calcolare le dimensioni delle celle.

Per un’immagine span, i gap non vengono disegnati all’interno dell’area dello span.

## Safe area

Coordinate in ordine:

```text
top / left / bottom / right
```

Modalità disponibili:

- **Solo overlay**: safe area visualizzata come guida; canvas, padding e griglia partono dal canvas.
- **Rispetta nel layout**: canvas utile, padding e griglia partono dal rettangolo safe.

La safe area non deve essere esportata come overlay o guida.

## Preset

I preset modificano solo i parametri che dichiarano. La griglia non fa parte del preset: righe e colonne restano modificabili.

I padding fanno parte del preset e vengono applicati quando il preset viene selezionato, ma i controlli dei padding non vengono mai disabilitati.

Preset attuali:

### Instax Wide — safe edge

```text
Canvas: 1434×902 px
Safe area: top 51, left 81, bottom 50, right 81 px
Padding esterno: 0 px
Padding immagini: 130 px
Safe area usage: respect in layout
DPI: 367.92
```

### Instax Wide — up to edge

```text
Canvas: 1434×902 px
Safe area: top 44, left 54, bottom 43, right 54 px
Padding esterno: 0 px
Padding immagini: 130 px
Safe area usage: respect in layout
DPI: 367.92
```

Quando è selezionato un preset, i controlli del canvas/safe area/pattern vengono bloccati, mentre restano modificabili:

- preset;
- padding esterno;
- padding immagini;
- griglia;
- immagine selezionata;
- export.

`Custom` riabilita i controlli e mostra il menu Canvas.

Le descrizioni delle opzioni preset devono sempre essere generate dai valori reali del preset, non da testo duplicato manualmente.

## Dimensioni fisiche

Controlli disponibili:

- larghezza/altezza px;
- larghezza/altezza mm;
- DPI;
- aspect ratio;
- blocco px;
- blocco mm;
- blocco DPI.

Conversione:

```text
mm = px / DPI × 25.4
```

Larghezza e altezza px determinano l’aspect ratio e possono essere bloccate con il comando `Lock px`; quando il blocco è attivo, i campi px e aspect ratio non sono modificabili direttamente.

Il campo aspect ratio è calcolato ma modificabile. Il comando associato sceglie quale dimensione aggiornare quando cambia il ratio:

- default: cambia altezza;
- alternativa: cambia larghezza.

I blocchi px, mm e DPI sono mutuamente esclusivi: uno solo può essere attivo alla volta e il valore bloccato non è modificabile direttamente. Il blocco px riguarda la modifica diretta dei valori px e non impedisce il ricalcolo derivante dai campi mm/DPI:

- px bloccati: cambiando una dimensione mm si ricalcolano l’altra dimensione mm e il DPI, mantenendo fissi i valori px;
- mm bloccati: cambiando px si ricalcola il DPI e si mantiene il rapporto d’aspetto;
- DPI bloccati: cambiando px si ricalcolano i mm.

Ogni numero espresso in px mostra anche la conversione calcolata in mm accanto o sotto al campo.

## Controlli immagine

Le trasformazioni non fanno parte della querystring.

Controlli:

- `cover` / `contain`;
- rotazione;
- zoom;
- pan X/Y;
- mirror orizzontale/verticale;
- reset trasformazione;
- row span / column span.

Rotazione:

- slider da `-360°` a `+360°`;
- quick action per `0°`, `90°`, `180°`, `270°`.

Zoom immagine:

- slider;
- `±5%`;
- reset.

Pan:

- touch/mouse drag;
- quick action `±5`, `±10`, `±50 px`;
- reset per X e Y.

Touch/pinch:

- distanza tra dita: zoom;
- centro delle dita: pan;
- angolo tra dita: rotazione.

Mouse:

- rotella sopra l’immagine selezionata: zoom;
- drag con tasto sinistro sopra l’immagine selezionata: pan.

### Snap

Il controllo `Snap bordi immagine alla griglia` appartiene al menu Immagine ed è attivo di default.

Quando attivo, durante pan mouse/touch/pinch l’immagine si aggancia ai bordi dell’area di griglia quando è vicina. La soglia corrente è volutamente aggressiva, circa 24 px nel canvas. Lo snap tiene conto di zoom, rotazione, fit e span.

## Pattern e sfondi

Sfondo canvas:

- default bianco;
- colore personalizzabile.

Texture predefinite:

- nessuna;
- puntini;
- griglia;
- diagonale;
- carta.

È possibile caricare una texture personalizzata.

Le texture generate hanno:

- colore fondo texture;
- colore pattern;
- opzione fondo trasparente;
- zoom;
- posizione X/Y;
- opacità.

Le texture caricate non vengono automaticamente ricolorate.

## Querystring

I parametri di configurazione vengono letti dalla querystring e aggiornano la querystring via `history.replaceState`, senza reload.

La querystring può contenere:

- preset;
- larghezza/altezza px;
- safe area;
- modalità safe area;
- griglia;
- padding;
- colori e pattern;
- DPI e lock mm/DPI;
- aspect mode;
- snap;
- formato e qualità export.

I file locali e le trasformazioni delle singole immagini non vengono serializzati nella querystring.

## Export

Formati:

- PNG, default;
- JPEG;
- qualità JPEG configurabile.

L’export usa la risoluzione reale del canvas e non include:

- guide safe area;
- linee della griglia;
- maniglie o controlli UI;
- selezione dell’immagine.

Il comando `Start over` richiede conferma e ricarica il pathname corrente senza query string né hash, ripristinando lo stato iniziale dell’app e rimuovendo la composizione e i file locali dalla memoria.

## Regole UI

- UI language: English. Format names, units, and standard technical terms (for example PNG, JPEG, px, mm, and DPI) remain unchanged.
- Keep all user-facing copy in the `STRINGS.en` dictionary in `dist/app.js`; markup references translation keys and visible text is applied during startup.
- L’interfaccia usa un solo font UI di sistema, inclusi i campi numerici; i numeri usano `font-variant-numeric: tabular-nums`.
- La palette usa un solo accento indaco/blu, neutri e rosso esclusivamente per errori o azioni distruttive. Colori, raggi, ombre, spaziature, tipografia e durate sono definiti come token CSS; il tema scuro riusa gli stessi token con valori adattati a `prefers-color-scheme`.
- I controlli touch hanno target minimo 44×44 px e contrasto WCAG AA; il focus ring è visibile e spesso almeno 2 px. Hover, active e disabled hanno stati distinguibili e le animazioni rispettano `prefers-reduced-motion`.
- Gli input number hanno pulsanti contestuali di incremento/decremento e Ripristina; i pulsanti rapidi restano secondari. I campi Pan X/Y usano i pulsanti contestuali in overlay, come gli altri campi numerici.
- Le unità (`px`, `mm`, `DPI`, ecc.) sono visibili. Le conversioni mm sono testo di supporto UI, con tabular figures e un decimale nella riga info del canvas.
- Gli input affiancati restano allineati anche quando uno dei campi mostra un testo di aiuto.
- Le scelte con poche opzioni usano liste leggibili, non card strette con testo troncato; superfici leggere, bordi discreti e ombre contenute mantengono la gerarchia visiva.
- Lo stato selezionato è indicato da colore e bordo; evitare decorazioni ridondanti.
- Le icone interattive hanno tooltip e `aria-label` descrittivi.
- I menu devono poter essere usati senza scroll globale del body.

## Manutenzione

Quando una decisione o un comportamento cambia:

1. aggiornare il codice;
2. aggiornare questa sezione nello stesso cambiamento;
3. rimuovere la regola precedente invece di aggiungere una contraddizione;
4. verificare `node --check dist/app.js`;
5. verificare manualmente desktop e mobile se il cambiamento riguarda layout o interazione.

Questo file è la fonte di verità funzionale per gli agenti che lavorano sul progetto.
