# TESAURON 1.1

**BUILD YOUR LEGACY.**

Diario di allenamento in italiano, inglese e tedesco. Interfaccia nera, dettagli verde lime e monogramma T.
Web app statica installabile (PWA): non richiede un server applicativo, dipendenze esterne o compilazione.

## Aggiornare TESAURON su GitHub Pages

1. Prima di aggiornare, completa la sessione in corso. Apri **Altro → Esporta backup** nella versione che contiene i tuoi dati. Conserva il JSON in privato: non caricarlo su GitHub.
2. Estrai lo ZIP. Sostituisci i sette file nella stessa cartella già pubblicata, sullo stesso ramo. Non caricare lo ZIP o una sottocartella aggiuntiva. Non rinominare i file, il repository o il sito.
3. Salva i sette file in un solo commit. Quando la pubblicazione è terminata, riapri il solito indirizzo con la rete attiva. Chiudi e riapri l'app se compare ancora la vecchia grafica.
4. Controlla storico, record, schede, misure e impostazioni prima di eliminare qualsiasi copia. Se mancano dati, verifica prima di essere nel browser o nell'app installata in cui li avevi salvati. Non cancellare i dati del sito.
5. Se serve, usa **Altro → Ripristina backup JSON**. La conferma sostituisce i dati locali, senza unirli. Sono supportati anche i backup JSON esportati dalla versione originale.

La chiave locale `iron-log-v1` e la struttura del JSON sono invariate. Non c'è migrazione distruttiva.
La disponibilità automatica dello storico richiede la stessa origine (protocollo, dominio e porta) e lo stesso spazio dati del browser o dell'app installata.
Le copie installate possono conservare temporaneamente nome e icona precedenti: prima di rimuoverle, verifica di avere un backup leggibile.

## Come scegliere la lingua

- Tocca il globo nella testata oppure **Altro → Lingua** (More → Language / Mehr → Sprache). Puoi scegliere Italiano, English, Deutsch o Automatica. La scelta si applica subito e resta in questo browser, separata dai dati degli allenamenti. Non serve premere Salva preferenze.
- Automatica usa la prima lingua disponibile fra quelle preferite nel browser; se nessuna è supportata, usa l'inglese. La sigla nel globo indica la lingua attiva.
- Le date e i numeri cambiano formato, i carichi non vengono convertiti. I nomi e le note personali non vengono tradotti. I vecchi allenamenti con titolo predefinito “Allenamento libero” possono mostrare il corrispondente tradotto; il dato originale resta invariato.
- I link con `?lang=it`, `?lang=en` e `?lang=de` mostrano la versione richiesta senza riscrivere la preferenza personale. Per cambiarla usa il selettore in alto nelle impostazioni.
- I menu di sistema, i calendari nativi e i messaggi del browser dipendono anche dalla lingua del dispositivo.

## Se compare ancora il logo IL

La T lime è integrata nella pagina e nelle icone. I file aggiornati usano URL con una versione. Dopo il commit apri online il sito, chiudi le vecchie schede e riapri dal solito collegamento. In **Altro** cerca **TESAURON 1.1** in fondo. Se la vecchia app è ancora attiva, verifica che i nomi pubblicati coincidano con quelli dello ZIP e che non abbiano suffissi come (1) o (2). Non cancellare i dati di Safari. L’icona sulla schermata Home di iOS può restare quella della vecchia installazione anche dopo l’aggiornamento della pagina.

## Ricerca Google

La pagina contiene titolo, descrizione, presentazione visibile sotto “Come funziona TESAURON”, dati strutturati WebApplication, collegamenti alle versioni nelle tre lingue e riferimenti hreflang. Nulla di questo invia a Google il contenuto dello storico. Non pubblicare mai i backup personali nel repository.

1. Dopo l’aggiornamento controlla che il tuo URL pubblico apra il diario senza accesso a GitHub. Copia l’indirizzo della pagina iniziale, con HTTPS e il percorso del progetto, senza parametri. Non usare l’indirizzo della pagina del codice.
2. In [Google Search Console](https://search.google.com/search-console/) aggiungi una proprietà **Prefisso URL** per quell’indirizzo. Se la proprietà è già verificata, passa al punto 4.
3. Scegli **Tag HTML**. Incolla il tag di verifica originale nel blocco `<head>` della pagina iniziale accanto al commento SEARCH CONSOLE. Pubblica la modifica, mantieni il tag anche negli aggiornamenti successivi e premi **Verifica**. Non inserire password o token di accesso.
4. In **Controllo URL** incolla l’indirizzo pubblico, esegui il test dal vivo e scegli **Richiedi indicizzazione**. Puoi controllare anche gli indirizzi con i tre valori di lang. Verifica lo stato in Search Console: Google decide se e quando mostrare la pagina, senza garanzia di posizione o di risultati separati per lingua.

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

Per gli aggiornamenti successivi cambia insieme RELEASE nel service worker e i suffissi ?v= nella pagina e nel manifest. Il worker sostituisce le risorse dell’app, non i dati locali. La traduzione è integrata nel JavaScript e non richiede servizi esterni.

La versione 1.1 è predisposta per la pubblicazione, non effettua da sola commit su GitHub, registrazioni in Search Console o pubblicazioni su store.
