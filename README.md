# TESAURON 1.3 Beta · BUILD YOUR LEGACY

Diario di allenamento installabile, in italiano, inglese e tedesco. Questa versione non richiede un account né un abbonamento.

## Aggiornamento dalla 1.2 su GitHub Pages

1. Prima di pubblicare, avvisa i tester di terminare l'eventuale allenamento aperto e fare **Altro → Esporta backup**. Conserva il file JSON fuori da GitHub. Conserva anche una copia dei file della versione 1.2.
2. Estrai lo ZIP. Apri il repository esistente su GitHub e, nello stesso ramo e nella stessa cartella che contengono già index.html, usa **Add file → Upload files**. Carica insieme tutti i 12 file qui sotto, sovrascrivendo quelli con lo stesso nome. Conferma con un solo **Commit changes**. Non caricare la cartella esterna, lo ZIP, i backup, le foto o le schede personali. Non eliminare altri file del sito.
3. Aspetta il completamento della pubblicazione in Pages. Con Internet attivo, riapri la stessa app dalla stessa icona e cerca **1.3 BETA** in Home. Se vedi ancora la 1.2 chiudi tutte le finestre dell'app e riapri la stessa icona dopo qualche minuto. Non cancellare i dati del sito e non disinstallare l'app. Il passaggio non è istantaneo e richiede almeno un accesso online.
4. Controlla storico e schede prima di condividere l'aggiornamento. Il link già condiviso resta valido se mantieni lo stesso sito e lo stesso percorso. Per i test locali servi questa cartella con un server HTTP su localhost, non aprire direttamente index.html come file. Per il telefono usa HTTPS.

## Prima prova

- **Personalizza la Home** per nome e obiettivo settimanale. Per partire senza una scheda scegli **Programmi** e modifica un esempio, oppure inizia una seduta libera. Spunta le serie fatte e premi **Termina** per registrarle nello storico. Salvare la scheda conserva invece un modello riutilizzabile.
- **Scansiona scheda**: scegli una foto nitida e dritta, limita l'area al testo utile e tocca **Leggi foto**. Con **Importa file di testo** puoi anche caricare un file .txt in UTF-8. Controlla giorni, ordine, nomi, carichi, tempi e colonne delle settimane; correggi le righe mancanti, poi spunta la conferma e salva. Il riconoscimento locale può confondere riflessi, abbreviazioni, scrittura a mano o tabelle complesse. Una riga mancante non sempre viene segnalata. Confronta tutto con l'originale.
- **Corsa GPS**: consenti la posizione se vuoi misurare la distanza e tieni l'app visibile. Prova anche la bici o l'inserimento manuale. Se il telefono sospende l'app, al rientro sono disponibili gli ultimi totali salvati localmente, non i chilometri percorsi senza segnale o con l'app chiusa. Il salvataggio non sostituisce un tracciamento GPS nativo a schermo bloccato. Non viene conservata una mappa delle posizioni.
- **Chiedi a TESAURON** dalla Home o **?** durante una seduta. Prova “Come importo una foto?” oppure “Come salvo una serie?”. È una guida offline con risposte e pulsanti predefiniti, senza connessione a ChatGPT.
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

## Contenuto della cartella pubblica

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
- worker.min.js

Versione 1.3.0. App statica senza compilazione. Mantieni i nomi dei file e i percorsi relativi. Per le prossime pubblicazioni cambia in modo coerente la versione del service worker e i riferimenti nell'HTML. Licenze dei componenti di lettura immagini: NOTICE.txt.
