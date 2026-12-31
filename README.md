# IRON LOG — PWA starter

Prima versione utilizzabile di un diario di allenamento in italiano, con tema scuro.

## Funzioni presenti
- Registrazione di allenamenti ed esercizi.
- Serie individuali con carico, ripetizioni e spunta di completamento.
- Calcolo del volume sulle serie completate.
- Storico allenamenti e record di carico per esercizio.
- Schede nominabili (la gestione avanzata dei modelli è da completare).
- Misurazioni corporee: peso, BF%, petto, vita, braccio, coscia e note.
- Unità kg/lb, timer manuale, esportazione e importazione backup JSON.
- PWA installabile e cache offline dopo il primo caricamento.

## Limiti noti della versione 0.1
- I dati vengono salvati in localStorage sul dispositivo/browser. Non c'è ancora sincronizzazione iCloud o cloud multi-dispositivo.
- Le schede sono solo una struttura iniziale: editor completo per assegnare esercizi ai modelli da implementare.
- Il timer è manuale e non parte automaticamente.
- Per uso reale, pubblicare su un hosting HTTPS. Safari iOS: aprire il sito, Condividi → Aggiungi alla schermata Home.

## Avvio locale
Servire la cartella con un server HTTP locale; per PWA e service worker è necessario HTTPS (eccetto localhost). Non aprire semplicemente index.html come file.

## Prossimi passi
1. Completare editor schede e libreria esercizi.
2. Aggiungere grafici storici e confronto per esercizio.
3. Implementare backend sicuro e sincronizzazione cloud autenticata.
4. Testare su Safari iOS e aggiungere gestione migrazioni/backup.
