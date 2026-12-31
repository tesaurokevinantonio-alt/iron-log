# TESAURON

**BUILD YOUR LEGACY.**

Diario di allenamento in italiano. Interfaccia nera, dettagli verde lime e monogramma T.
Web app statica installabile (PWA): non richiede un server applicativo, dipendenze esterne o compilazione.

## Aggiornare da IRON LOG su GitHub Pages

1. Prima di aggiornare, completa la sessione in corso. Apri **Altro → Esporta backup** nella versione che contiene i tuoi dati. Conserva il JSON in privato: non caricarlo su GitHub.
2. Estrai lo ZIP. Sostituisci i sette file nella stessa cartella già pubblicata, sullo stesso ramo. Non caricare lo ZIP o una sottocartella aggiuntiva. Non rinominare i file, il repository o il sito.
3. Salva i sette file in un solo commit. Quando la pubblicazione è terminata, riapri il solito indirizzo con la rete attiva. Chiudi e riapri l'app se compare ancora la vecchia grafica.
4. Controlla storico, record, schede, misure e impostazioni prima di eliminare qualsiasi copia. Se mancano dati, verifica prima di essere nel browser o nell'app installata in cui li avevi salvati. Non cancellare i dati del sito.
5. Se serve, usa **Altro → Ripristina backup JSON**. La conferma sostituisce i dati locali, senza unirli. Sono supportati anche i backup JSON esportati dalla versione originale.

La chiave locale `iron-log-v1` e la struttura del JSON sono invariate. Non c'è migrazione distruttiva.
La disponibilità automatica dello storico richiede la stessa origine (protocollo, dominio e porta) e lo stesso spazio dati del browser o dell'app installata.
Le copie installate possono conservare temporaneamente nome e icona precedenti: prima di rimuoverle, verifica di avere un backup leggibile.

## Funzioni e limiti

- Allenamenti, esercizi, serie, carichi, ripetizioni, volume, storico e record per esercizio.
- Schede con nome e avvio. Come nella versione originale, manca l'editor completo dei modelli.
- Misure corporee e note, preferenze kg/lb, timer manuale. Come prima, la scelta kg/lb cambia l'etichetta senza convertire i carichi già salvati.
- I dati restano nel browser (localStorage), senza account o sincronizzazione cloud. Le sessioni non terminate restano solo in memoria.
- Cache offline della schermata iniziale e delle risorse dopo l'attivazione del service worker. Per il primo avvio e gli aggiornamenti occorre la rete.

## Prova locale e installazione

Dalla cartella estratta avvia `python3 -m http.server 8000`, poi visita `http://localhost:8000/`.
Per la pubblicazione usa HTTPS. Non aprire la pagina come file locale.
Su iPhone apri il sito in Safari e usa **Condividi → Aggiungi alla schermata Home**.
L'icona SVG ha versioni PNG integrate in HTML e manifest per mantenere sette file.

Per aggiornamenti successivi incrementa la versione della cache in `sw.js` prima di pubblicare le risorse modificate.
