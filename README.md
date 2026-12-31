# TESAURON 1.3.1 Beta · BUILD YOUR LEGACY

Diario di allenamento installabile per GitHub Pages · italiano, inglese e tedesco.

## Pubblicazione: dalla 1.2 o dalla 1.3 alla 1.3.1 Beta

1. Termina le sedute in corso. Apri **Altro → Esporta backup** e conserva il JSON fuori dal repository. Ripeti per ogni diario. Tieni anche una copia del vecchio sito. Non pubblicare file personali.
2. Estrai lo ZIP. Nel **repository già usato**, apri lo stesso ramo e la stessa cartella in cui c’è index.html. Su GitHub usa **Add file → Upload files**. Carica insieme i **14 file estratti** (compresi training.webp e tutorials.js), sostituisci i file omonimi e premi **Commit changes** una volta. Non caricare lo ZIP o la cartella esterna. Non eliminare file di verifica o altri contenuti del sito.
3. Controlla che la pubblicazione su GitHub Pages sia riuscita. Riapri la stessa icona con una connessione attiva. Cerca **1.3.1 BETA** in Home. Se vedi ancora la versione precedente, chiudi le finestre dell’app e riapri la stessa icona dopo qualche minuto. La consegna non è immediata: dipende anche dalla cache del dispositivo. Non rimuovere l’icona e non cancellare i dati del sito.
4. Controlla schede e storico prima di condividere. Se lasci invariati sito e percorso, puoi continuare a condividere lo stesso link. Uno ZIP da solo non aggiorna un sito.

## Prima prova

- **Home**: scegli livello e percorso. I percorsi Donna e Uomo sono selezioni, non vincoli. Tutte mostra l’intero catalogo. Con una seduta già aperta la Home mette in primo piano la ripresa. Per le schede personali usa Programmi.
- **48 schede**: 16 per livello, 68 sedute in totale. Apri la raccolta dal numero di schede in Home. Filtra per luogo, attrezzatura, durata per seduta, obiettivo e metodo. Il cuore aggiunge ai preferiti del diario locale. Apri l’anteprima, controlla serie e pause e scegli il giorno se la scheda ne contiene più di uno. Avvia la seduta oppure salva il modello.
- **Serie guidate**: nelle schede pronte originali trovi multiserie, piramidale, tri-set e stripping. Il tri-set guida fra tre esercizi, lo stripping propone una riga per ogni riduzione. Inserisci il carico realmente usato. I modelli scritti a mano o importati non attivano automaticamente queste tecniche. Spunta solo le serie fatte e termina la seduta per salvarle.
- **Video**: 48 brevi animazioni MP4 senza audio, consultabili anche al rallentatore. Sono esempi schematici, non riprese dal vivo. Coprono i movimenti delle schede pronte, non tutta la libreria né ogni esercizio importato. Non è necessario caricare video personali.
- **Tabata**: un’opzione per livello. Consulta i tutorial prima dell’avvio. Il timer alterna i due movimenti per otto intervalli di 20 s di lavoro e 10 s di pausa, dopo la preparazione. Non richiede sforzo massimale. Il timer va in pausa quando lasci la schermata. Non chiudere l’app: il conto parziale non si recupera se il processo termina. Alla fine scegli Salva nello storico.
- **Chiedi a TESAURON**: tocca il punto interrogativo. Prova “Ho 20 minuti a casa”, poi “E senza attrezzi?”, “Video squat”, “Come funziona il piramidale?”. È una guida locale per l’uso dell’app, non una connessione a ChatGPT, non un servizio medico né un coach che sceglie i carichi.
- Prima della seduta controlla la tecnica, la disponibilità degli attrezzi e il tempo. Riscaldati e adatta ritmo, carichi e recuperi alla tua esperienza. In caso di difficoltà con un movimento fai verificare la tecnica da un istruttore.

- **Scansiona scheda**: scegli una foto nitida e dritta, limita l'area al testo utile e tocca **Leggi foto**. Con **Importa file di testo** puoi anche caricare un file .txt in UTF-8. Controlla giorni, ordine, nomi, carichi, tempi e colonne delle settimane; correggi le righe mancanti, poi spunta la conferma e salva. Il riconoscimento locale può confondere riflessi, abbreviazioni, scrittura a mano o tabelle complesse. Una riga mancante non sempre viene segnalata. Confronta tutto con l'originale.
- **Corsa GPS**: consenti la posizione se vuoi misurare la distanza e tieni l'app visibile. Prova anche la bici o l'inserimento manuale. Se il telefono sospende l'app, al rientro sono disponibili gli ultimi totali salvati localmente, non i chilometri percorsi senza segnale o con l'app chiusa. Il salvataggio non sostituisce un tracciamento GPS nativo a schermo bloccato. Non viene conservata una mappa delle posizioni.
- La prima apertura richiede rete per i file dell'app e dello scanner. Prima di uscire senza connessione, riapri l'app una volta in modalità aereo e controlla che funzioni.

## Dati e privacy

Il diario è locale al dispositivo e al contesto di navigazione. Non ci sono account online, protezione con password o sincronizzazione via iCloud. **Cambia diario** permette di separare le registrazioni sullo stesso browser, ma chi ha accesso al dispositivo può cambiare diario. Per prudenza usa un telefono personale. Esporta i dati di ogni diario separatamente dopo aver salvato le sedute. Il backup non è cifrato: proteggilo. Svuotare i dati, usare la modalità privata o passare a un altro dispositivo o browser può rendere il diario indisponibile. Foto e domande sono elaborate localmente. Condividi un feedback solo dopo aver controllato il testo.

## Esempio generico di file .txt su più settimane

    Settimane: 1,3 / 2,4
    Recupero: 60 s

    Giorno A
    Esercizio uno | 3x8 | 3x10
    Esercizio due | 3x20 s | 3x30 s

    Giorno B
    Esercizio tre | 2x12 | 2x10

Una riga per esercizio, una colonna per ogni gruppo di settimane. Non impostare un ciclo se la scheda è identica ogni settimana. Verifica le note della scheda e controlla la seduta prima di iniziare.


## File per la pubblicazione

- NOTICE.txt
- README.md
- app.js
- icon.svg
- index.html
- ita.traineddata.gz
- manifest.webmanifest
- styles.css
- sw.js
- tesseract-core-lstm.wasm.js
- tesseract.min.js
- training.webp
- tutorials.js
- worker.min.js

Versione 1.3.1. App statica senza compilazione. Mantieni i nomi dei file e i percorsi relativi. Per le prossime pubblicazioni cambia in modo coerente la versione del service worker e i riferimenti nell'HTML. Licenze dei componenti di lettura immagini: NOTICE.txt.
