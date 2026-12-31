# TESAURON 1.2 Beta

**BUILD YOUR LEGACY.**

Diario di allenamento in italiano, inglese e tedesco. Interfaccia nera, dettagli verde lime e monogramma T.
Web app statica installabile (PWA): non richiede un server applicativo, dipendenze esterne o compilazione.

## Prima di mandare il link

1. **Proteggi il diario.** Nella 1.1 termina l’allenamento aperto. Da **Altro → Esporta backup** salva il file JSON in File e controlla che ci sia. Tienilo privato, fuori da GitHub. Conserva anche la copia della 1.1.
2. **Pubblica l’aggiornamento.** Estrai lo ZIP. Nella stessa cartella del repository che usi per GitHub Pages sostituisci i sette file qui sotto, tutti insieme, mantenendo gli stessi nomi. Non caricare la cartella, lo ZIP o il tuo backup JSON. Se hai già un file di verifica Google, lascialo dov’è. Non rinominare il repository o cambiare indirizzo.
3. **Verifica la versione.** Dopo la pubblicazione, riapri il solito indirizzo con Internet attivo nello stesso browser oppure dall’icona che usavi. In **Altro** cerca **1.2 Beta**. Se appare ancora la 1.1, chiudi le vecchie schede e riapri. Non eliminare i dati del sito. Controlla se ritrovi lo storico e le misure.
4. **Provala tu.** Aggiungi un esercizio, indica carico e ripetizioni, spunta la serie. Ricarica e premi **Riprendi allenamento**. Termina, controlla il dettaglio nello **Storico** e prova **Ripeti allenamento**. Se non ti serve la nuova bozza, scartala. Controlla il link di invito in una seconda finestra e prova a inviarti un feedback.
5. **Invita 3–5 amici per una settimana.** Nella Home tocca **Invita un amico** e scegli la chat o copia il link. Il sito rimane pubblico: l’invito non blocca l’accesso agli altri. Non servono account, pagamenti, Premium o uno store. Non mandare i file agli amici.

File da pubblicare: `README.md`, `app.js`, `icon.svg`, `index.html`, `manifest.webmanifest`, `styles.css`, `sw.js`.

## Per chi prova la beta

- Apri il link con la rete attiva. In **Altro → Installa l’app** trovi le istruzioni per iPhone e Android. Meglio scegliere subito se usare il browser o l’icona Home: potrebbero conservare archivi separati. Le risorse per l’uso offline vengono conservate dopo il primo caricamento online se il browser le supporta e le mantiene.
- Prova due allenamenti. Dopo il primo prova a ripeterlo dallo Storico: i dati della sessione restano e le spunte ripartono vuote. Per segnalare problemi indica schermo, operazione e cosa è successo.
- Con **Feedback** puoi scegliere Opinione, Problema o Idea. Il testo viene condiviso solo su tua iniziativa: seleziona la chat di chi ti ha invitato e conferma l’invio oppure usa **Copia messaggio** e incollalo lì. Non inserire misure o dati personali. Il feedback non allega lo storico.
- In **Altro → Statistiche della beta** puoi attivare i contatori di giorni di utilizzo e allenamenti terminati da quel momento. Restano nel browser. Decidi per ogni feedback se aggiungere i due totali. Spegnendo il conteggio li cancelli, senza cancellare il diario.

## Dati e limiti della prova

- Non è previsto un server per i feedback, né un pannello per contare download o installazioni. Le statistiche sono facoltative e locali. Il destinatario vede chi invia il messaggio se la chat lo identifica. Il sito usa l’hosting configurato dal proprietario, senza servizi di analisi aggiunti dall’app.
- Il diario resta nella memoria locale del browser, senza account o sincronizzazione cloud. Usa lo stesso sito e lo stesso browser o app installata della 1.1. Il salvataggio automatico riguarda una bozza per volta su questo dispositivo. Il browser potrebbe cancellare i dati: crea copie regolari. Non modificare la stessa sessione in più schede.
- Il backup JSON comprende allenamenti terminati, schede, misure (incluse le note) e preferenze di allenamento. Non comprende bozza, lingua o contatori beta. Non è cifrato. Dopo l’esportazione controlla che il file sia stato salvato. L’ora indicata nell’app segnala la richiesta, non garantisce il completamento.
- **Altro → Ripristina backup JSON** accetta anche il formato della 1.1. Prima di importare termina o scarta l’eventuale bozza. Confronta le quantità nell’anteprima. **Sostituisci** rimpiazza il diario, non lo unisce a quello attuale. Se non vedi i tuoi dati, controlla prima il browser o l’icona usata e conserva sempre la copia originale.
- Il timer di recupero è manuale. Come nella 1.1, cambiare kg/lb modifica l’etichetta senza convertire lo storico. Le schede consentono di dare un nome alla seduta e avviarla. Per riprendere esercizi e serie di una seduta già registrata, usa **Storico → Ripeti allenamento**.

## Come scegliere la lingua

- Tocca il globo nella testata oppure **Altro → Lingua** (More → Language / Mehr → Sprache). Puoi scegliere Italiano, English, Deutsch o Automatica. La scelta si applica subito e resta in questo browser, separata dai dati degli allenamenti. Non serve premere Salva preferenze.
- Automatica usa la prima lingua disponibile fra quelle preferite nel browser; se nessuna è supportata, usa l'inglese. La sigla nel globo indica la lingua attiva.
- Le date e i numeri cambiano formato, i carichi non vengono convertiti. I nomi e le note personali non vengono tradotti. I vecchi allenamenti con titolo predefinito “Allenamento libero” possono mostrare il corrispondente tradotto; il dato originale resta invariato.
- I link con `?lang=it`, `?lang=en` e `?lang=de` mostrano la versione richiesta senza riscrivere la preferenza personale. Per cambiarla usa il selettore in alto nelle impostazioni.
- I menu di sistema, i calendari nativi e i messaggi del browser dipendono anche dalla lingua del dispositivo.

## Manutenzione

Versione 1.2.0. Nessuna compilazione. Per le prove locali usa un server HTTP su localhost, ad esempio `python3 -m http.server 8000`, poi apri `http://localhost:8000/`. Evita di condividere link di prova locali. In produzione usa HTTPS. Per rilasci futuri aggiorna insieme la versione della cache del service worker e i riferimenti alle risorse nell’HTML e nel manifest.

L’aggiornamento conserva il nome e l’icona, le tre lingue e i metadati per la ricerca web. Non esegue commit, non pubblica negli store e non modifica Search Console. Se il sito è già verificato tramite file HTML Google, conserva quel file.

