// Ordine delle colonne: italiano, inglese, tedesco.
const strings = {
  "repeatSession":["Ripeti allenamento","Repeat workout","Training wiederholen"],
  "betaLead":["Prova la beta 1.2","Try the 1.2 beta","Beta 1.2 testen"],
  "firstTry":["Aggiungi un esercizio, inserisci carico e ripetizioni, spunta la serie e premi Termina. Controlla lo Storico, poi lascia un feedback.","Try one set: add an exercise, enter weight and reps, check ✓, then tap Finish. Review it in History and leave feedback.","Teste einen Satz: Übung hinzufügen, Gewicht und Wiederholungen eintragen, abhaken ✓ und beenden. Im Verlauf nachsehen und Feedback geben."],
  "testInvite":["Ti va di provare TESAURON? È il diario gratuito che sto creando per la palestra. Dopo due allenamenti, tocca Feedback e scrivimi qui qual è la prima cosa che cambieresti.", "Want to try TESAURON, the free workout log I’m building? After two workouts, tap Feedback and tell me in this chat what you’d change first.", "Magst du TESAURON testen? Das ist das kostenlose Trainingstagebuch, das ich gerade entwickle. Tippe nach zwei Trainings auf Feedback und schreib mir hier, was du als Erstes ändern würdest."],
  "exportNote":["Il backup contiene i dati salvati, non la bozza in corso. Tieni il file privato.","The backup includes saved data, not the current draft. Keep the file private.","Das Backup enthält gespeicherte Daten, nicht den laufenden Entwurf. Bewahre die Datei privat auf."],
  "nameError":["Impossibile leggere i dati precedenti. Non ripristinare senza una copia valida.","Existing data cannot be read. Do not restore without a valid backup.","Die bisherigen Daten sind nicht lesbar. Stelle sie nur mit gültigem Backup wieder her."],
  "install": ["Installa", "Install", "Installieren"],
  "journal": ["Il tuo diario", "Your journal", "Dein Training"],
  "lead": ["Costruisci", "Build your", "Werde"],
  "lead2": ["la tua", "", ""],
  "accent": ["forza.", "strength.", "stärker."],
  "workouts": ["Allenamenti", "Workouts", "Trainings"],
  "logged": ["registrati", "logged", "absolviert"],
  "records": ["Record personali", "Personal records", "Bestleistungen"],
  "exercises": ["Esercizi", "Exercises", "Übungen"],
  "newWorkout": ["＋ Inizia allenamento", "＋ Start workout", "＋ Training starten"],
  "latest": ["Ultime sessioni", "Recent workouts", "Letzte Trainings"],
  "all": ["Vedi tutte", "View all", "Alle ansehen"],
  "quick": ["Accesso rapido", "Quick access", "Schnellzugriff"],
  "plans": ["Schede", "Plans", "Pläne"],
  "progress": ["Progressi", "Progress", "Fortschritt"],
  "history": ["Storico", "History", "Verlauf"],
  "session": ["Sessione", "Session", "Einheit"],
  "workout": ["Allenamento", "Workout", "Training"],
  "workoutName": ["Nome allenamento", "Workout name", "Trainingsname"],
  "free": ["Allenamento libero", "Free workout", "Freies Training"],
  "add": ["＋ Aggiungi", "＋ Add", "＋ Hinzufügen"],
  "volume": ["Volume totale", "Total volume", "Gesamtvolumen"],
  "finish": ["Termina", "Finish", "Beenden"],
  "archive": ["Archivio", "Archive", "Archiv"],
  "schedule": ["Programmazione", "Planning", "Planung"],
  "yourPlans": ["Le tue schede", "Your plans", "Deine Pläne"],
  "planHelp": ["Crea una scheda con il nome del tuo allenamento, poi premi Avvia per iniziare.", "Name a plan, then tap Start to begin your workout.", "Gib deinem Plan einen Namen und tippe auf „Starten“, um zu beginnen."],
  "planName": ["Nome scheda", "Plan name", "Planname"],
  "planHint": ["Nome scheda (es. Push)", "Plan name (e.g. Push)", "Planname (z. B. Push)"],
  "create": ["Crea", "Create", "Erstellen"],
  "analysis": ["Analisi", "Analysis", "Analyse"],
  "loggedVolume": ["Volume totale registrato", "Total volume logged", "Erfasstes Gesamtvolumen"],
  "formula": ["Somma di carico × ripetizioni per ogni serie completata.", "Sum of weight × reps for each completed set.", "Summe aus Gewicht × Wiederholungen für alle abgeschlossenen Sätze."],
  "topWeights": ["Carichi migliori", "Best lifts", "Höchste Gewichte"],
  "tracking": ["Monitoraggio", "Tracking", "Tracking"],
  "measurements": ["Misure corporee", "Body measurements", "Körpermaße"],
  "date": ["Data", "Date", "Datum"],
  "weight": ["Peso", "Weight", "Gewicht"],
  "fat": ["Grasso corporeo", "Body fat", "Körperfett"],
  "chest": ["Petto", "Chest", "Brust"],
  "waist": ["Vita", "Waist", "Taille"],
  "arm": ["Braccio", "Arm", "Oberarm"],
  "thigh": ["Coscia", "Thigh", "Oberschenkel"],
  "notes": ["Note", "Notes", "Notizen"],
  "noteHint": ["Aggiungi una nota…", "Add a note…", "Notiz hinzufügen…"],
  "saveMeasure": ["Salva misurazione", "Save measurements", "Messwerte speichern"],
  "previous": ["Misurazioni precedenti", "Previous measurements", "Bisherige Messwerte"],
  "preferences": ["Preferenze", "Preferences", "Präferenzen"],
  "settings": ["Impostazioni", "Settings", "Einstellungen"],
  "language": ["Lingua", "Language", "Sprache"],
  "auto": ["Automatica", "Automatic", "Automatisch"],
  "languageHint": ["La lingua si salva subito su questo dispositivo.", "Your language is saved immediately on this device.", "Die Sprache wird sofort auf diesem Gerät gespeichert."],
  "unit": ["Unità di carico", "Weight unit", "Gewichtseinheit"],
  "kg": ["Chilogrammi (kg)", "Kilograms (kg)", "Kilogramm (kg)"],
  "lb": ["Libbre (lb)", "Pounds (lb)", "Pfund (lb)"],
  "restSeconds": ["Timer recupero (secondi)", "Rest timer (seconds)", "Pausentimer (Sekunden)"],
  "saveSettings": ["Salva preferenze", "Save preferences", "Einstellungen speichern"],
  "backup": ["Dati e backup", "Data and backups", "Daten und Sicherung"],
  "storage": ["I dati restano su questo dispositivo, senza sincronizzazione cloud. Esporta regolarmente un backup JSON.", "Your data stays on this device. There’s no cloud sync. Export a JSON backup regularly.", "Deine Daten bleiben auf diesem Gerät. Es gibt keine Cloud-Synchronisierung. Erstelle regelmäßig ein JSON-Backup."],
  "export": ["Esporta backup", "Export backup", "Backup exportieren"],
  "import": ["Ripristina backup JSON", "Restore JSON backup", "JSON-Backup wiederherstellen"],
  "choose": ["Scegli file JSON", "Choose JSON file", "JSON-Datei auswählen"],
  "nav": ["Navigazione principale", "Main navigation", "Hauptnavigation"],
  "home": ["Home", "Home", "Start"],
  "more": ["Altro", "More", "Mehr"],
  "addExercise": ["Aggiungi esercizio", "Add exercise", "Übung hinzufügen"],
  "close": ["Chiudi", "Close", "Schließen"],
  "exerciseName": ["Nome esercizio", "Exercise name", "Übungsname"],
  "exerciseHint": ["Es. Panca piana", "E.g. Bench press", "Z. B. Bankdrücken"],
  "muscle": ["Gruppo muscolare", "Muscle group", "Muskelgruppe"],
  "back": ["Schiena", "Back", "Rücken"],
  "shoulders": ["Spalle", "Shoulders", "Schultern"],
  "biceps": ["Bicipiti", "Biceps", "Bizeps"],
  "triceps": ["Tricipiti", "Triceps", "Trizeps"],
  "legs": ["Gambe", "Legs", "Beine"],
  "abs": ["Addome", "Abs", "Bauch"],
  "calves": ["Polpacci", "Calves", "Waden"],
  "other": ["Altro", "Other", "Sonstiges"],
  "rest": ["Recupero", "Rest", "Pause"],
  "start": ["Avvia", "Start", "Starten"],
  "pause": ["Pausa", "Pause", "Anhalten"],
  "resume": ["Riprendi", "Resume", "Fortsetzen"],
  "reset": ["Reimposta", "Reset", "Zurücksetzen"],
  "restEnd": ["Recupero terminato", "Rest complete", "Pause beendet"],
  "noRecent": ["Nessun allenamento registrato.", "No workouts logged yet.", "Noch kein Training erfasst."],
  "noHistory": ["Qui vedrai gli allenamenti completati.", "Your completed workouts will appear here.", "Hier siehst du deine abgeschlossenen Trainings."],
  "noPlans": ["Nessuna scheda salvata.", "No plans saved yet.", "Noch keine Pläne gespeichert."],
  "noBest": ["Registra un allenamento per vedere i tuoi record.", "Log a workout to see your personal records.", "Speichere ein Training, um deine Bestleistungen zu sehen."],
  "noMeasures": ["Nessuna misurazione inserita.", "No measurements yet.", "Noch keine Messwerte."],
  "noExercises": ["Aggiungi il primo esercizio per iniziare.", "Add your first exercise to get started.", "Füge deine erste Übung hinzu, um zu starten."],
  "oneExercise": ["1 esercizio", "1 exercise", "1 Übung"],
  "manyExercises": ["{n} esercizi", "{n} exercises", "{n} Übungen"],
  "savedOne": ["1 esercizio salvato", "1 saved exercise", "1 gespeicherte Übung"],
  "savedMany": ["{n} esercizi salvati", "{n} saved exercises", "{n} gespeicherte Übungen"],
  "best": ["Miglior carico registrato", "Heaviest weight lifted", "Höchstes erfasstes Gewicht"],
  "remove": ["Rimuovi", "Remove", "Entfernen"],
  "set": ["Serie", "Set", "Satz"],
  "load": ["Carico", "Weight", "Gewicht"],
  "reps": ["Rip.", "Reps", "Wdh."],
  "weightLabel": ["Carico serie {n}", "Weight for set {n}", "Gewicht für Satz {n}"],
  "repsLabel": ["Ripetizioni serie {n}", "Reps for set {n}", "Wiederholungen für Satz {n}"],
  "doneLabel": ["Completa serie {n}", "Complete set {n}", "Satz {n} abschließen"],
  "needExercise": ["Aggiungi almeno un esercizio", "Add at least one exercise", "Füge mindestens eine Übung hinzu"],
  "needSet": ["Completa almeno una serie", "Complete at least one set", "Schließe mindestens einen Satz ab"],
  "workoutSaved": ["Allenamento salvato", "Workout saved", "Training gespeichert"],
  "needName": ["Inserisci un nome", "Enter a name", "Gib einen Namen ein"],
  "planSaved": ["Scheda creata. Premi Avvia per iniziare.", "Plan created. Tap Start to begin.", "Plan erstellt. Tippe auf „Starten“, um zu beginnen."],
  "needMeasure": ["Inserisci almeno una misura", "Enter at least one measurement", "Gib mindestens einen Messwert ein"],
  "measureSaved": ["Misurazione salvata", "Measurements saved", "Messwerte gespeichert"],
  "settingsSaved": ["Preferenze salvate", "Preferences saved", "Einstellungen gespeichert"],
  "invalid": ["File di backup non valido", "Invalid backup file", "Ungültige Backup-Datei"],
  "confirmRestore": ["Sostituire tutti i dati salvati con quelli del backup?", "Replace all saved data with this backup?", "Alle gespeicherten Daten durch dieses Backup ersetzen?"],
  "restored": ["Backup ripristinato", "Backup restored", "Backup wiederhergestellt"],
  "restoreFailed": ["Ripristino non riuscito", "Restore failed", "Wiederherstellung fehlgeschlagen"],
  "noStore": ["Salvataggio non riuscito. Esporta un backup prima di chiudere.", "Could not save. Export a backup before closing.", "Speichern fehlgeschlagen. Exportiere vor dem Schließen ein Backup."],
  "noLangSave": ["Lingua attiva solo per questa sessione.", "Language changed for this session only.", "Die Sprache gilt nur für diese Sitzung."],
  "update": ["Aggiornamento pronto. Riapri l’app dopo l’allenamento.", "Update ready. Reopen the app after your workout.", "Update bereit. Öffne die App nach dem Training erneut."],
  "desc": ["Registra serie, carichi e ripetizioni con TESAURON. Usa il timer di recupero, consulta i tuoi record e segui le misure corporee anche offline.", "Track sets, weights and reps with TESAURON. Time your rest, review personal records and log body measurements, even offline.", "Erfasse mit TESAURON Sätze, Gewichte und Wiederholungen. Nutze den Pausentimer und verfolge Bestleistungen und Körpermaße auch offline."],
  "exercisesLower": ["esercizi", "exercises", "Übungen"],
  "shortProgress": ["Progressi", "Progress", "Fortschritt"],
  "navIt": ["Allenati", "Workout", "Training"],
  "quickBody": ["Misure", "Body", "Maße"],
  "unitNote": ["Cambiare unità non converte i carichi già salvati.", "Changing units does not convert saved weights.", "Gespeicherte Gewichte werden nicht umgerechnet."],
  "exerciseRequired": ["Inserisci il nome dell’esercizio.", "Enter the exercise name.", "Gib einen Übungsnamen ein."],
  "oneLogged": ["registrato", "logged", "absolviert"],
  "onePR": ["esercizio", "exercise", "Übung"],
  "badTime": ["Scegli un tempo da 10 a 900 secondi.", "Choose a time from 10 to 900 seconds.", "Wähle eine Zeit zwischen 10 und 900 Sekunden."],
  "keep": ["Annulla", "Cancel", "Abbrechen"],
  "replace": ["Sostituisci", "Replace", "Ersetzen"],
  "restoreTitle": ["Ripristina dati", "Restore data", "Daten wiederherstellen"],
  "title": ["TESAURON – Diario di allenamento e progressi in palestra", "TESAURON – Gym workout log and progress tracker", "TESAURON – Trainingstagebuch für Krafttraining und Fortschritte"],
  "about": ["Come funziona TESAURON", "How TESAURON works", "So funktioniert TESAURON"],
  "aboutText": ["TESAURON è un diario di allenamento per la palestra. Aggiungi un esercizio, indica il carico e le ripetizioni e spunta le serie completate. Tra una serie e l’altra puoi avviare il timer di recupero.", "TESAURON is a workout log for the gym. Add an exercise, enter the weight and reps, then check off each completed set. Start the rest timer between sets.", "TESAURON ist dein Trainingstagebuch fürs Fitnessstudio. Füge eine Übung hinzu, trage Gewicht und Wiederholungen ein und hake jeden abgeschlossenen Satz ab. Zwischen den Sätzen kannst du den Pausentimer starten."],
  "howProgress": ["Quando termini una sessione, puoi rivederla nello storico. In Progressi trovi il volume totale e il carico migliore per ogni esercizio. Puoi registrare anche le misure corporee e aggiungere note.", "After you finish a workout, review it in History. Progress shows your total volume and your best lift for each exercise. You can also log body measurements and add notes.", "Nach dem Training findest du die Einheit im Verlauf. Unter „Fortschritt“ siehst du dein Gesamtvolumen und deine Bestleistung pro Übung. Du kannst auch Körpermaße und Notizen speichern."],
  "howOffline": ["Dopo il primo caricamento online puoi usare il diario anche senza rete. I dati restano nel browser: per spostarli su un altro dispositivo, esporta un backup da Altro.", "Once the app has loaded online, you can use it offline. Your data stays in your browser. To move it to another device, export a backup under More.", "Nach dem ersten Laden mit Internetverbindung kannst du die App offline nutzen. Deine Daten bleiben im Browser. Um sie zu übertragen, exportiere unter „Mehr“ ein Backup."],
  "languageLinks": ["Versioni linguistiche", "Language versions", "Sprachversionen"],
  "getApp": ["Installa l’app", "Install the app", "App installieren"],
  "already": ["Stai già usando la versione installata.", "You’re already using the installed app.", "Du nutzt bereits die installierte App."],
  "ios1": ["Apri il link in Safari, non nella chat.", "Open the link in Safari, not in the chat browser.", "Öffne den Link in Safari statt im Chat."],
  "ios2": ["Tocca Condividi, poi “Aggiungi alla schermata Home”. Se non lo trovi, apri “Modifica azioni”.", "Tap Share, then “Add to Home Screen”. If it’s missing, check “Edit Actions”.", "Tippe auf „Teilen“ und dann auf „Zum Home-Bildschirm“. Fehlt der Eintrag, wähle „Aktionen bearbeiten“."],
  "ios3": ["Se compare, attiva “Apri come app web”. Tocca “Aggiungi”.", "If shown, turn on “Open as Web App”. Tap “Add”.", "Aktiviere ggf. „Als Web-App öffnen“. Tippe auf „Hinzufügen“."],
  "android1": ["Apri il link in Chrome e tocca il menu ⋮.", "Open the link in Chrome and tap the ⋮ menu.", "Öffne den Link in Chrome und tippe auf das Menü ⋮."],
  "android2": ["Scegli “Installa e crea scorciatoia” oppure “Aggiungi a schermata Home”, poi conferma l’installazione.", "Choose “Install and create shortcut” or “Add to Home screen”, then confirm installation.", "Wähle „Installieren und Verknüpfung erstellen“ oder „Zum Startbildschirm hinzufügen“ und bestätige die Installation."],
  "firstUse": ["Apri l’app con internet la prima volta. Prima di cambiare browser o passare all’icona Home, esporta un backup da Altro. Gli archivi possono essere separati.", "Go online for the first launch. Before switching browsers or opening from the Home Screen, export a backup in More. Storage may be separate.", "Starte die App zuerst online. Exportiere unter „Mehr“ ein Backup, bevor du den Browser wechselst oder die App vom Startbildschirm öffnest. Die Daten können getrennt sein."],
  "invite": ["Invita un amico", "Invite a friend", "Freunde einladen"],
  "shareApp": ["Condividi TESAURON", "Share TESAURON", "TESAURON teilen"],
  "appLink": ["Link dell’app", "App link", "App-Link"],
  "inviteNote": ["Invia il link gratuito a chi si allena con te. Il tuo diario resta privato.", "Send the free link to a training partner. Your log stays private.", "Teile den kostenlosen Link mit deinem Trainingspartner. Dein Tagebuch bleibt privat."],
  "copyLink": ["Copia link", "Copy link", "Link kopieren"],
  "copied": ["Copiato. Incollalo nella chat.", "Copied. Paste it in the chat.", "Kopiert. Füge den Text in den Chat ein."],
  "manualCopy": ["Seleziona il testo e copialo nella chat.", "Select the text and copy it into the chat.", "Wähle den Text aus und kopiere ihn in den Chat."],
  "shareFallback": ["Condivisione non disponibile. Usa il pulsante di copia.", "Sharing unavailable. Use the copy button.", "Teilen ist nicht verfügbar. Verwende die Kopiertaste."],
  "feedback": ["Feedback", "Feedback", "Feedback"],
  "feedbackHint": ["Scegli la chat di chi ti ha invitato e invia il messaggio. Puoi anche copiarlo.", "Send your message to the person who invited you in their chat, or copy it.", "Schicke die Nachricht im Chat an die Person, die dich eingeladen hat, oder kopiere sie."],
  "topic": ["Tipo di feedback", "Feedback type", "Art der Rückmeldung"],
  "thought": ["Opinione", "Review", "Meinung"],
  "bug": ["Problema", "Bug", "Fehler"],
  "idea": ["Idea", "Idea", "Vorschlag"],
  "message": ["Il tuo messaggio", "Your message", "Deine Nachricht"],
  "thoughtHint": ["Cosa ti è piaciuto? Cosa cambieresti?", "What worked well? What would you change?", "Was hat dir gefallen? Was würdest du ändern?"],
  "bugHint": ["Dove hai avuto difficoltà? Cosa è successo?", "Where did you get stuck? What happened?", "Wo bist du nicht weitergekommen? Was ist passiert?"],
  "ideaHint": ["Cosa vorresti fare durante il prossimo allenamento?", "What would you like to do in your next workout?", "Was möchtest du beim nächsten Training machen?"],
  "attachStats": ["Includi questi due contatori", "Include these two counts", "Diese beiden Zahlen teilen"],
  "privateHint": ["Condividi solo ciò che scrivi e gli eventuali contatori selezionati. Evita dati personali. Non alleghiamo il diario.", "Only your message and any selected counts are shared. Avoid personal details. Your log is not attached.", "Nur dein Text und ausgewählte Zähler werden geteilt. Vermeide persönliche Angaben. Dein Tagebuch bleibt privat."],
  "shareFeedback": ["Condividi feedback", "Share feedback", "Feedback teilen"],
  "copyMessage": ["Copia messaggio", "Copy message", "Nachricht kopieren"],
  "requiredText": ["Scrivi prima un messaggio.", "Write a message first.", "Schreib zuerst eine Nachricht."],
  "testStats": ["Statistiche della beta", "Beta statistics", "Beta-Statistik"],
  "localInfo": ["Contatori facoltativi per questo browser. Restano qui e puoi aggiungerli al feedback. Nessun invio automatico.", "Optional counters for this browser. They stay here unless you add them to feedback. Nothing is sent automatically.", "Freiwillige Zähler für diesen Browser. Sie bleiben hier, bis du sie mit deinem Feedback teilst. Kein automatischer Versand."],
  "localOn": ["Conta l’uso da oggi", "Count usage from today", "Nutzung ab heute zählen"],
  "localOff": ["Se disattivi il conteggio, i due contatori vengono cancellati. Gli allenamenti restano salvati.", "Switching this off clears both counters, not your workouts.", "Beim Ausschalten werden beide Zähler gelöscht. Deine Trainings bleiben gespeichert."],
  "activeDays": ["Giorni di utilizzo", "Active days", "Nutzungstage"],
  "sessionsDone": ["Allenamenti completati", "Workouts completed", "Beendete Trainings"],
  "statError": ["Non posso aggiornare i contatori. Verifica lo spazio del browser.", "Could not update counters. Check browser storage.", "Zähler konnten nicht aktualisiert werden. Prüfe den Browserspeicher."],
  "noExport": ["Nessuna esportazione richiesta in questo browser.", "No export requested in this browser.", "In diesem Browser wurde noch kein Export angefordert."],
  "exportAt": ["Ultima richiesta di esportazione: {n}. Verifica il file.", "Last export requested: {n}. Check the file.", "Letzter Export angefordert: {n}. Überprüfe die Datei."],
  "here": ["Su questo dispositivo", "On this device", "Auf diesem Gerät"],
  "backupFile": ["Nel backup", "In backup", "Im Backup"],
  "exportWarn": ["Il file contiene anche le misure e le note. Conservalo in privato.", "The file includes measurements and notes. Keep it private.", "Die Datei enthält Messwerte und Notizen. Bewahre sie privat auf."],
  "downloadError": ["Esportazione non riuscita. Riprova dal browser.", "Export failed. Try in the browser.", "Export fehlgeschlagen. Versuche es im Browser."],
  "replaceDraft": ["Allenamento in corso", "Workout in progress", "Laufendes Training"],
  "draftWarn": ["Avviare la scheda elimina le serie non salvate. Vuoi continuare l’allenamento in corso?", "Starting a plan discards unsaved sets. Continue your current workout?", "Wenn du einen Plan startest, gehen ungespeicherte Sätze verloren. Möchtest du dein Training fortsetzen?"],
  "resumeWorkout": ["Riprendi allenamento", "Resume workout", "Training fortsetzen"],
  "discardDraft": ["Scarta e avvia la scheda", "Discard and start plan", "Verwerfen und Plan starten"],
  "setHint": ["Inserisci le ripetizioni e spunta ✓ le serie da salvare prima di terminare.", "Enter reps and check ✓ the sets you want to save before finishing.", "Gib die Wiederholungen ein und hake die Sätze vor dem Beenden ab."],
  "savedLocally": ["Bozza salvata sul dispositivo", "Draft saved on this device", "Entwurf auf diesem Gerät gespeichert"],
  "draftFailed": ["Bozza non salvata. Non chiudere l’app.", "Draft not saved. Keep the app open.", "Entwurf nicht gespeichert. Lass die App geöffnet."],
  "checkReps": ["Controlla le serie spuntate: servono ripetizioni intere positive e un carico non negativo.", "Checked sets need positive whole reps and a weight of zero or more.", "Markierte Sätze benötigen positive ganze Wiederholungen und ein Gewicht ab null."],
  "draftBlock": ["Termina o scarta la sessione prima di ripristinare i dati.", "Finish or discard the current workout before restoring data.", "Beende oder verwirf dein Training vor der Wiederherstellung."],
  "drop": ["Scarta allenamento", "Discard workout", "Training verwerfen"],
  "dropQuestion": ["Eliminare la bozza? Gli allenamenti terminati resteranno nello storico.", "Delete this draft? Completed workouts will stay in History.", "Entwurf löschen? Beendete Trainings bleiben im Verlauf."],
  "conflict": ["Dati cambiati in un’altra finestra. Riapri l’app prima di salvare.", "Data changed in another window. Reopen the app before saving.", "Daten wurden in einem anderen Fenster geändert. Öffne die App vor dem Speichern erneut."],
  "setDetails": ["Dettagli delle serie", "Set details", "Satzdetails"]
};

const languages = ['it', 'en', 'de'];
const locales = { it:'it-IT', en:'en-US', de:'de-DE' };
const languageKey = 'tesauron-language';
const $ = selector => document.querySelector(selector);
const each = (selector, fn) => document.querySelectorAll(selector).forEach(fn);
let preference = 'auto';
try {
  const saved = localStorage.getItem(languageKey);
  if (languages.includes(saved)) preference = saved;
} catch { /* La scelta resta disponibile in memoria. */ }

// I link condivisibili non sovrascrivono la lingua preferita.
const languageURL = new URL(location.href);
const requested = languageURL.searchParams.get('lang');
let linkLanguage = languages.includes(requested) ? requested : null;
function localizeMetadata() {
  const root = new URL('./', location.href);
  document.title = t('title');
  $('meta[name="description"]').content = t('desc');
  $('meta[property="og:title"]').content = t('title');
  $('meta[property="og:description"]').content = t('desc');
  function pageURL(code) {
    const url = new URL(root);
    if (code) url.searchParams.set('lang',code);
    return url.href;
  }
  $('link[rel="canonical"]').href = pageURL(linkLanguage);
  $('meta[property="og:url"]').content = pageURL(linkLanguage);
  each('link[hreflang]', link => {
    link.href = pageURL(link.hreflang === 'x-default' ? null : link.hreflang);
  });
  const app = JSON.parse($('#appInfo').textContent);
  app.description = t('desc');
  app.url = pageURL(linkLanguage);
  $('#appInfo').textContent = JSON.stringify(app);
}
function detectLanguage() {
  const preferences = [...(navigator.languages || []), navigator.language];
  for (const tag of preferences) {
    const code = String(tag || '').toLowerCase().split(/[-_]/)[0];
    if (languages.includes(code)) return code;
  }
  return 'en';
}
let lang = linkLanguage || (preference === 'auto' ? detectLanguage() : preference);
function t(key, n) {
  const word = strings[key][languages.indexOf(lang)];
  return n === undefined ? word : word.replace('{n}', String(n));
}
const fmt = n => Number(n || 0).toLocaleString(locales[lang], { maximumFractionDigits: 1 });
function dateLabel(value) {
  // Gli allenamenti precedenti usavano g/m/aaaa e le misure aaaa-mm-gg.
  const text = String(value || '');
  const old = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(text);
  const iso = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text);
  if (!old && !iso) return esc(text);
  const [year, month, day] = old ? [old[3],old[2],old[1]] : iso.slice(1);
  const d = new Date(Number(year), Number(month)-1, Number(day), 12);
  if (d.getDate() !== Number(day) || d.getMonth()+1 !== Number(month)) return esc(text);
  return d.toLocaleDateString(locales[lang], {day:'2-digit', month:'2-digit', year:'numeric'});
}
function localDay() {
  const d = new Date();
  return [d.getFullYear(), String(d.getMonth()+1).padStart(2,'0'), String(d.getDate()).padStart(2,'0')].join('-');
}
function translateBuiltIn(value, keys) {
  const key = keys.find(k => strings[k].includes(value));
  return key ? t(key) : value;
}
const muscles = ['chest','back','shoulders','biceps','triceps','legs','abs','calves','other'];
function workoutTitle(w) {
  // I nomi scritti dall’utente non sono voci del dizionario.
  if (w.defaultName === true) return t('free');
  if (w.defaultName == null && w.name === strings.free[0]) return t('free');
  return esc(w.name);
}
let defaultTitle = true;
$('#workoutName').oninput = () => { defaultTitle = false; saveDraft(); };

function translatePage() {
  lang = linkLanguage || (preference === 'auto' ? detectLanguage() : preference);
  document.documentElement.lang = lang;
  localizeMetadata();
  each('[data-i18n]', el => el.textContent = t(el.dataset.i18n));
  each('[data-ph]', el => el.placeholder = t(el.dataset.ph));
  each('[data-aria]', el => el.setAttribute('aria-label', t(el.dataset.aria)));
  each('input, select, textarea', el => el.lang = lang);
  $('#exName').setCustomValidity('');
  $('#language').value = linkLanguage || preference;
  $('#language option[value="auto"]').textContent = t('auto') + ' · ' + detectLanguage().toUpperCase();
  $('#langCode').textContent = lang.toUpperCase();
  $('#installBtn').title=t('getApp');
  if (defaultTitle) $('#workoutName').value = t('free');
  $('#timerStart').textContent = t($('#timerStart').dataset.state);
  $('#toast').classList.remove('show');
  renderAll();
  renderExercises();
}
$('#language').onchange = event => {
  const choice = event.target.value;
  if (linkLanguage) {
    linkLanguage = null;
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    try { window.history.replaceState(null,'',url.href); } catch { /* Anteprima locale. */ }
  }
  preference = languages.includes(choice) ? choice : 'auto';
  translatePage();
  try { localStorage.setItem(languageKey, preference); }
  catch { toast(t('noLangSave')); }
};
each('[data-lang]', link => link.onclick = event => {
  // Cambia lingua senza ricaricare la pagina o perdere una sessione aperta.
  if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey || event.button > 0) return;
  event.preventDefault();
  linkLanguage = link.dataset.lang;
  try { window.history.replaceState(null,'',link.href); } catch { /* Anteprima locale. */ }
  translatePage();
});
window.addEventListener('languagechange', () => {
  if (preference === 'auto' && !linkLanguage) translatePage();
});

// Compatibilità con TESAURON 1.0 e IRON LOG: nessuna migrazione distruttiva.
const KEY = 'iron-log-v1';
let current = [], timerId = null, timerLeft = 120, deferredPrompt = null;
let toastId, storageError = false, db = load();
function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw !== null) {
      const data = JSON.parse(raw);
      if (validBackup(data)) return data;
      storageError = true;
    }
  } catch { storageError = true; }
  return {workouts:[], plans:[], measurements:[], settings:{unit:'kg',restSeconds:120}};
}
function save() {
  if (!storageError) {
    try {
      if(localStorage.getItem(KEY)!==lastSaved) { toast(t('conflict')); return false; }
      const next = JSON.stringify(db);
      localStorage.setItem(KEY, next);
      lastSaved = next;
      renderAll();
      return true;
    } catch { /* mostra il problema senza azzerare i dati */ }
  }
  toast(t('noStore'));
  return false;
}
function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, c => ({
    '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
  })[c]);
}
function toast(message) {
  const box = $('#toast');
  clearTimeout(toastId);
  box.textContent = message;
  box.classList.add('show');
  toastId = setTimeout(() => box.classList.remove('show'), 3200);
}
function go(id) {
  each('.screen', screen => screen.classList.toggle('active', screen.id === id));
  each('.nav button', b => {
    const selected = b.dataset.go === id;
    b.classList.toggle('selected', selected);
    if (selected) b.setAttribute('aria-current','page');
    else b.removeAttribute('aria-current');
  });
  if (id === 'train') renderExercises();
  renderAll();
  window.scrollTo(0,0);
}
each('[data-go]', b => b.onclick = () => go(b.dataset.go));
function unit() { return db.settings.unit === 'lb' ? 'lb' : 'kg'; }
function list(id, items, render, empty) {
  const box = $('#'+id);
  box.className = items.length ? 'stack' : 'stack empty';
  if (!items.length) box.textContent = t(empty);
  else box.innerHTML = items.map(render).join('');
}
function countExercises(n, saved=false) {
  return t(saved ? (n===1?'savedOne':'savedMany') : (n===1?'oneExercise':'manyExercises'),n);
}
function renderAll() {
  $('#firstGuide').hidden=db.workouts.length>0 || hasDraft();
  $('#storageAlert').hidden=!storageError;
  updateDraftLabels();
  updateBackupHint();
  $('#recentHeading').hidden=$('#recentList').hidden=!db.workouts.length;
  $('#exportData').disabled=storageError;
  const history = [...db.workouts].reverse();
  const best = bestMap(), records = Object.keys(best);
  $('#workoutCount').textContent = history.length;
  $('#prCount').textContent = records.length;
  $('#loggedLabel').textContent = t(history.length===1?'oneLogged':'logged');
  $('#prLabel').textContent = t(records.length===1?'onePR':'exercisesLower');
  const title = w => `<div class="card-title"><b>${workoutTitle(w)}</b><small>${dateLabel(w.date)}</small></div>`;
  list('recentList', history.slice(0,3), w =>
    `<div class="history-card">${title(w)}<p class="muted">${countExercises(w.exercises.length)} · ${fmt(workoutVolume(w))} ${unit()}</p></div>`, 'noRecent');
  list('historyList', history, (w,i) =>
    `<div class="history-card">${title(w)}<p class="muted">${w.exercises.map(e=>esc(e.name)).join(' · ')}</p>
    <b>${t('volume')}: ${fmt(workoutVolume(w))} ${unit()}</b>${sessionDetails(w)}
    <button class="outline repeat-session wide" data-repeat="${i}">${t('repeatSession')}</button></div>`, 'noHistory');
  list('planList', db.plans, (p,i) =>
    `<div class="plan-card"><div class="card-title"><b>${esc(p.name)}</b><button class="text-btn" data-plan="${i}">${t('start')}</button></div><small>${countExercises(p.exercises.length,true)}</small></div>`, 'noPlans');
  each('[data-plan],[data-repeat]', b => b.onclick = () => {
    const plan = b.dataset.repeat!==undefined ? history[+b.dataset.repeat] : db.plans[+b.dataset.plan];
    if(hasDraft()) {
      planToStart=plan;
      $('#draftDialog').showModal();
    } else beginPlan(plan);
  });
  const total = history.reduce((a,w)=>a+workoutVolume(w),0);
  $('#totalVolume').textContent = fmt(total)+' '+unit();
  list('bestLifts', records, name =>
    `<div class="history-card"><b>${esc(name)}</b><p class="muted">${t('best')}</p><strong>${fmt(best[name])} ${unit()}</strong></div>`, 'noBest');
  list('measureList', [...db.measurements].reverse(), m => {
    const values = [['weight','kg'],['fat','%'],['chest','cm'],['waist','cm'],['arm','cm'],['thigh','cm']]
      .filter(([k])=>m[k]!=='' && m[k]!=null).map(([k,u])=>
        t(k)+' '+(Number.isFinite(Number(m[k]))?fmt(m[k]):esc(m[k]))+' '+u);
    return `<div class="measure-card"><b>${dateLabel(m.date)}</b><p class="muted">${values.join(' · ')}</p>${m.notes?`<p class="muted">${esc(m.notes)}</p>`:''}</div>`;
  }, 'noMeasures');
}

function workoutVolume(w) {
  return w.exercises.reduce((total,e) => total + e.sets.reduce((sum,s) =>
    sum + (s.done ? Number(s.weight)*Number(s.reps) : 0), 0), 0);
}
function bestMap() {
  const best = Object.create(null);
  for (const w of db.workouts) for (const ex of w.exercises) for (const s of ex.sets) {
    if (s.done) best[ex.name] = Math.max(best[ex.name] || 0, Number(s.weight) || 0);
  }
  return best;
}
function renderSet(s,i,j) {
  const attrs = `data-e="${i}" data-s="${j}"`;
  return `<div class="set-row">
    <span class="set-number">${j+1}</span>
    <input aria-label="${t('weightLabel',j+1)}" type="number" min="0" step="0.5" value="${esc(s.weight)}" ${attrs} data-k="weight">
    <input aria-label="${t('repsLabel',j+1)}" type="number" min="0" step="1" value="${esc(s.reps)}" ${attrs} data-k="reps">
    <input class="done" aria-label="${t('doneLabel',j+1)}" type="checkbox" ${s.done?'checked':''} ${attrs} data-k="done">
  </div>`;
}
function renderExercises() {
  const el = $('#exerciseList');
  list('exerciseList', current, (e,i) => `<article class="exercise-card">
    <div class="card-title"><div><b>${esc(e.name)}</b>
      <div class="muted">${esc(translateBuiltIn(e.muscle,muscles))}</div></div>
      <button class="text-btn" data-remove="${i}">${t('remove')}</button>
    </div>
    <div class="set-head"><span>${t('set')}</span><span>${t('load')} (${unit()})</span><span>${t('reps')}</span><span>✓</span></div>
    ${e.sets.map((s,j)=>renderSet(s,i,j)).join('')}
    <div class="set-actions"><button class="outline" data-addset="${i}">＋ ${t('set')}</button>
      <button class="outline" data-timer="1">◷ ${t('rest')}</button></div>
  </article>`, 'noExercises');
  el.querySelectorAll('[data-e]').forEach(x => x.oninput = x.onchange = () => {
    const s = current[+x.dataset.e].sets[+x.dataset.s], k = x.dataset.k;
    s[k] = k === 'done' ? x.checked : Number(x.value);
    updateLive();
    saveDraft();
  });
  el.querySelectorAll('[data-addset]').forEach(b => b.onclick = () => {
    const sets = current[+b.dataset.addset].sets;
    sets.push({weight:sets[sets.length-1]?.weight || 0, reps:0, done:false});
    renderExercises();
    saveDraft();
  });
  el.querySelectorAll('[data-remove]').forEach(b => b.onclick = () => {
    current.splice(+b.dataset.remove,1);
    renderExercises();
    saveDraft();
  });
  el.querySelectorAll('[data-timer]').forEach(b => b.onclick = openTimer);
  updateLive();
}
function updateLive() {
  $('#liveVolume').textContent = fmt(workoutVolume({exercises:current}))+' '+unit();
}
$('#addExercise').onclick = () => $('#exerciseDialog').showModal();
$('#exerciseDialog .x').onclick = () => $('#exerciseDialog').close();
$('#exName').oninput = () => $('#exName').setCustomValidity('');
$('#exerciseForm').onsubmit = event => {
  event.preventDefault();
  const field = $('#exName'), name = field.value.trim();
  if (!name) {
    field.setCustomValidity(t('exerciseRequired'));
    field.reportValidity();
    return;
  }
  current.push({name, muscle:$('#exMuscle').value, sets:[{weight:0,reps:0,done:false}]});
  $('#exerciseDialog').close();
  field.value = '';
  renderExercises();
  saveDraft();
};
$('#finishWorkout').onclick = () => {
  if (!current.length) return toast(t('needExercise'));
  if ([...document.querySelectorAll('.set-row input[type=number]')].some(i=>i.validity.badInput)) return toast(t('checkReps'));
  if (current.some(e=>e.sets.some(s=>s.done &&
      (!Number.isSafeInteger(Number(s.reps)) || s.reps<=0 || !Number.isFinite(Number(s.weight)) || s.weight<0)))) {
    return toast(t('checkReps'));
  }
  const exercises = current.map(e => ({...e,sets:e.sets.filter(s=>s.done && s.reps>0)}))
    .filter(e=>e.sets.length);
  if (!exercises.length) return toast(t('needSet'));
  const name = $('#workoutName').value.trim();
  db.workouts.push({
    name:name || t('free'), defaultName:defaultTitle || !name,
    date:new Date().toLocaleDateString('it-IT'), exercises
  });
  try {
    if (localStorage.getItem(DRAFT)!==draftRaw) { db.workouts.pop(); return toast(t('conflict')); }
  } catch { db.workouts.pop(); return toast(t('noStore')); }
  if (!save()) { db.workouts.pop(); return; }
  countUsage(true);
  resetSession();
  go('home');
  toast(t('workoutSaved'));
};
$('#createPlan').onclick = () => {
  const name = $('#planName').value.trim();
  if (!name) return toast(t('needName'));
  db.plans.push({name, exercises:[]});
  if (!save()) { db.plans.pop(); return; }
  $('#planName').value = '';
  toast(t('planSaved'));
};
$('#measureDate').value = localDay();
$('#saveMeasure').onclick = () => {
  const val = id => $('#'+id).value;
  const m = {
    date:val('measureDate'), weight:val('bodyWeight'), fat:val('bodyFat'),
    chest:val('chest'), waist:val('waist'), arm:val('arm'), thigh:val('thigh'), notes:val('bodyNotes')
  };
  if (!m.weight && !m.fat && !m.chest && !m.waist && !m.arm && !m.thigh) return toast(t('needMeasure'));
  db.measurements.push(m);
  if (!save()) { db.measurements.pop(); return; }
  toast(t('measureSaved'));
};
$('#saveSettings').onclick = () => {
  const seconds = Number($('#restSeconds').value);
  if (!Number.isInteger(seconds) || seconds<10 || seconds>900) return toast(t('badTime'));
  const previous = {...db.settings};
  db.settings.unit = $('#unit').value;
  db.settings.restSeconds = seconds;
  if (!save()) { db.settings = previous; return; }
  renderExercises();
  toast(t('settingsSaved'));
};
function syncSettings() {
  $('#unit').value = unit();
  $('#restSeconds').value = db.settings.restSeconds || 120;
}
$('#exportData').onclick = exportJournal;
function validBackup(data) {
  const numeric = v => (typeof v === 'string' || typeof v === 'number') && Number.isFinite(Number(v));
  const exercise = e => e && typeof e.name === 'string' && Array.isArray(e.sets) &&
    e.sets.every(s => s && numeric(s.weight) && numeric(s.reps) && typeof s.done === 'boolean');
  const session = w => w && typeof w.name === 'string' &&
    Array.isArray(w.exercises) && w.exercises.every(exercise);
  return data && data.settings && ['kg','lb'].includes(data.settings.unit) &&
    numeric(data.settings.restSeconds) && Number(data.settings.restSeconds) >= 10 &&
    Array.isArray(data.workouts) && data.workouts.every(session) &&
    Array.isArray(data.plans) && data.plans.every(session) &&
    Array.isArray(data.measurements) && data.measurements.every(m => m && typeof m === 'object' && !Array.isArray(m));
}

// Controlli per i file importati; non modificano mai l'archivio della 1.1.
function validImport(data) {
  const safeNumber = n => (typeof n==='number' || typeof n==='string' && n.trim()!=='') && Number.isFinite(Number(n));
  const okDate = v => typeof v==='string' && v.trim().length>0;
  const seconds=Number(data.settings.restSeconds);
  const knownMeasurement = ['weight','fat','chest','waist','arm','thigh'];
  if (!Number.isInteger(seconds) || seconds>900) return false;
  const okSession = item => item.exercises.every(ex => (ex.muscle==null || typeof ex.muscle==='string') &&
    ex.sets.every(s=>safeNumber(s.weight) && s.weight>=0 && safeNumber(s.reps) &&
       Number.isSafeInteger(+s.reps) && s.reps>=0));
  return data.workouts.every(w=>okDate(w.date) && okSession(w)) && data.plans.every(okSession) &&
    data.measurements.every(m=> (m.date==null||typeof m.date==='string') &&
      (m.notes==null || typeof m.notes==='string') &&
      knownMeasurement.every(k=>m[k]==null || m[k]==='' || safeNumber(m[k])));
}
let pendingBackup = null;
$('#importData').onchange = async event => {
  const input = event.target, file = input.files[0];
  if (!file) return;
  try {
    if(file.size>16*1024*1024) return toast(t('invalid'));
    const data = JSON.parse(await file.text());
    if (!validBackup(data) || !validImport(data)) return toast(t('invalid'));
    if (hasDraft()) return toast(t('draftBlock'));
    $('#backupPreview').innerHTML=backupLine('here',db)+backupLine('backupFile',data);
    pendingBackup = data;
    $('#restoreDialog').showModal();
  } catch (error) {
    toast(t(error instanceof SyntaxError ? 'invalid' : 'restoreFailed'));
  } finally { input.value = ''; }
};
$('#cancelRestore').onclick = () => $('#restoreDialog').close();
$('#restoreDialog').onclose = () => pendingBackup = null;
$('#confirmRestore').onclick = () => {
  const data = pendingBackup;
  $('#restoreDialog').close();
  if (!data) return;
  try {
    if(hasDraft()) return toast(t('draftBlock'));
    if(localStorage.getItem(KEY)!==lastSaved || localStorage.getItem(DRAFT)!==draftRaw) return toast(t('conflict'));
    const next=JSON.stringify(data);
    localStorage.setItem(KEY, next);
    lastSaved=next;
    storageError = false;
    try { localStorage.removeItem(EXPORTED); } catch {}
    db = data;
    syncSettings();
    renderAll();
    renderExercises();
    toast(t('restored'));
  } catch { toast(t('restoreFailed')); }
};

function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}
function timerButton(state) {
  $('#timerStart').dataset.state = state;
  $('#timerStart').textContent = t(state);
}
function showTimer() {
  const mm = String(Math.floor(timerLeft/60)).padStart(2,'0');
  const ss = String(timerLeft%60).padStart(2,'0');
  $('#timerDisplay').textContent = mm+':'+ss;
}
function resetTimer() {
  stopTimer();
  timerLeft = Math.round(db.settings.restSeconds) || 120;
  showTimer();
  timerButton('start');
}
function openTimer() {
  resetTimer();
  $('#timerDialog').showModal();
}
$('#timerDialog').onclose = stopTimer;
$('#closeTimer').onclick = () => $('#timerDialog').close();
$('#timerStart').onclick = () => {
  if (timerId !== null) {
    stopTimer();
    timerButton('resume');
    return;
  }
  if (!timerLeft) resetTimer();
  timerButton('pause');
  const due=Date.now()+timerLeft*1000;
  timerId = setInterval(() => {
    timerLeft = Math.max(0, Math.ceil((due-Date.now())/1000));
    showTimer();
    if (!timerLeft) {
      stopTimer();
      timerButton('start');
      $('#timerDialog').close();
      toast(t('restEnd'));
    }
  }, 250);
};
$('#timerReset').onclick = resetTimer;
// Funzioni di prova: nessun server di raccolta, nessun invio in background.
const COUNTERS = 'tesauron.beta12.counts';
const EXPORTED = 'tesauron.lastExportRequest';
const DRAFT = 'tesauron.session12';
const appRoot = new URL('./',location.href).href;
const brandName = $('.brand').textContent.trim();
let feedbackTopic = 'thought';
const boxStatus = (box, text) => box.querySelector('.send-status').textContent = text;
function readCounters() {
  try {
    const data = JSON.parse(localStorage.getItem(COUNTERS));
    if (data && Number.isSafeInteger(data.days) && data.days>0 &&
      Number.isSafeInteger(data.sessions) && data.sessions>=0 && typeof data.day==='string') return data;
  } catch { /* Nessun consenso in caso di archivio non leggibile. */ }
  return null;
}
function countUsage(workout=false, enable=false) {
  try {
    let counts = readCounters();
    if (!counts && !enable) return;
    if (!counts) counts = {days:0, sessions:0, day:''};
    const today = localDay();
    if (today!==counts.day) { counts.days++; counts.day=today; }
    if (workout) counts.sessions++;
    localStorage.setItem(COUNTERS, JSON.stringify(counts));
  } catch { return false; }
  return true;
}
function showStats() {
  const c = readCounters();
  $('#statsOn').checked = !!c;
  $('#localTotals').hidden = !c;
  $('#daysCount').textContent = c ? fmt(c.days) : '';
  $('#completedCount').textContent = c ? fmt(c.sessions) : '';
}
$('#statsOn').onchange = e => {
  const box = $('#statsDialog');
  boxStatus(box,'');
  try {
    if (e.target.checked) {
      if (!countUsage(false,true)) boxStatus(box,t('statError'));
    } else localStorage.removeItem(COUNTERS);
  } catch { boxStatus(box,t('statError')); }
  showStats();
};
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) countUsage();
});
function feedbackStats() {
  const c = readCounters();
  return c ? t('activeDays')+': '+fmt(c.days)+' · '+t('sessionsDone')+': '+fmt(c.sessions) : '';
}
function setTopic(key) {
  feedbackTopic = key;
  $('#feedbackDialog .manual-text')?.remove();
  boxStatus($('#feedbackDialog'),'');
  each('[data-topic]', b=>b.setAttribute('aria-pressed',String(b.dataset.topic===key)));
  $('#feedbackBody').placeholder=t(key+'Hint');
}
each('[data-topic]',b=>b.onclick=()=>setTopic(b.dataset.topic));
const installed = () => navigator.standalone===true || matchMedia('(display-mode: standalone)').matches;
function openBeta(id) {
  const dialog = $('#'+id);
  if (!dialog || dialog.open) return;
  if (dialog.querySelector('.send-status')) boxStatus(dialog,'');
  const manual = dialog.querySelector('.manual-text');
  if (manual) manual.remove();
  if (id==='feedbackDialog') {
    $('#includeStats').checked = false;
    const counts = feedbackStats();
    $('#statSummary').textContent=counts;
    $('#includeWrap').hidden=$('#statSummary').hidden=!counts;
    $('#sendFeedback').hidden=!navigator.share;
    setTopic(feedbackTopic);
  }
  if (id==='inviteDialog') {
    $('#betaUrl').value=appRoot;
    $('#inviteShare').hidden=!navigator.share;
  }
  if (id==='statsDialog') showStats();
  if (id==='installDialog') {
    const android=/Android/i.test(navigator.userAgent);
    $('#iosHelp').open=!android && !installed();
    $('#androidHelp').open=android && !installed();
    $('#alreadyApp').hidden=!installed();
    $('#installNow').hidden=!deferredPrompt || installed();
  }
  dialog.showModal();
}
each('[data-open]',b=>b.onclick=()=>openBeta(b.dataset.open));
each('[data-dismiss]',b=>b.onclick=()=>b.closest('dialog').close());
$('#feedbackWithStats').onclick=()=>{
  $('#statsDialog').close();
  openBeta('feedbackDialog');
};
$('#feedbackBody').oninput=()=>{
  boxStatus($('#feedbackDialog'),'');
  $('#feedbackDialog .manual-text')?.remove();
};
$('#includeStats').onchange=()=>{
  $('#feedbackDialog .manual-text')?.remove();
  boxStatus($('#feedbackDialog'),'');
};
function feedbackText() {
  const body=$('#feedbackBody').value.trim();
  if (!body) {
    boxStatus($('#feedbackDialog'),t('requiredText'));
    $('#feedbackBody').focus();
    return '';
  }
  const stats=$('#includeStats').checked ? $('#statSummary').textContent : '';
  return [brandName+' 1.2 Beta · '+t(feedbackTopic),body,stats].filter(Boolean).join('\n\n');
}
async function copyText(box, text) {
  if (!text) return;
  box.querySelector('.manual-text')?.remove();
  try {
    await navigator.clipboard.writeText(text);
    boxStatus(box,t('copied'));
  } catch {
    // Il testo esatto resta selezionabile anche senza API appunti.
    const manual=document.createElement('textarea');
    manual.className='manual-text'; manual.readOnly=true;
    manual.value=text; manual.rows=4;
    manual.setAttribute('aria-label',t('manualCopy'));
    box.appendChild(manual);
    boxStatus(box,t('manualCopy'));
    manual.focus(); manual.select();
  }
}
async function shareContent(box,payload) {
  boxStatus(box,'');
  try { await navigator.share(payload); }
  catch(error) {
    if(error.name!=='AbortError') boxStatus(box,t('shareFallback'));
  }
}
$('#inviteShare').onclick = () => shareContent($('#inviteDialog'),
  {title:brandName,text:t('testInvite'),url:appRoot});
$('#inviteCopy').onclick = () => copyText($('#inviteDialog'),appRoot);
$('#betaUrl').onclick = event => event.target.select();
$('#sendFeedback').onclick = () => {
  const text=feedbackText();
  if (text) shareContent($('#feedbackDialog'),{text});
};
$('#copyFeedback').onclick = () => copyText($('#feedbackDialog'),feedbackText());
window.addEventListener('beforeinstallprompt', event => {
  event.preventDefault();
  deferredPrompt=event;
  $('#installNow').hidden=false;
});
$('#installBtn').onclick = () => openBeta('installDialog');
$('#installBtn').hidden=installed();
window.addEventListener('appinstalled',()=>{
  deferredPrompt=null;
  $('#installNow').hidden=$('#installBtn').hidden=true;
  $('#installDialog').close();
});
$('#installNow').onclick=async () => {
  const request = deferredPrompt;
  if(!request) return;
  deferredPrompt=null;
  $('#installNow').hidden=true;
  try {
    await request.prompt();
    if ((await request.userChoice).outcome==='accepted') $('#installDialog').close();
  } catch { $('#androidHelp').open=true; }
};

// Una sessione aperta è separata dai dati definitivi e dal backup 1.1.
let draftStatus = '', draftRaw = null, planToStart = null, lastSaved;
function hasDraft() { return current.length>0 || !defaultTitle; }
function updateDraftLabels() {
  const button = $('.start-cta span');
  button.textContent=t(hasDraft()?'resumeWorkout':'newWorkout');
  $('#discardWorkout').hidden=!hasDraft();
  $('#draftStatus').hidden=!draftStatus || !hasDraft();
  $('#draftStatus').textContent=draftStatus?t(draftStatus):'';
  $('#draftStatus').classList.toggle('warn',draftStatus==='draftFailed');
  $('#firstGuide').hidden=db.workouts.length>0 || hasDraft();
}
function saveDraft() {
  try {
    if (localStorage.getItem(DRAFT)!==draftRaw) throw Error();
    const raw=hasDraft()?JSON.stringify({name:$('#workoutName').value,defaultTitle,exercises:current}):null;
    if(raw!==draftRaw) {
      if(raw===null) localStorage.removeItem(DRAFT);
      else localStorage.setItem(DRAFT,raw);
      draftRaw=raw;
    }
    draftStatus=raw?'savedLocally':'';
  } catch { draftStatus='draftFailed'; }
  updateDraftLabels();
}
function loadDraft() {
  try {
    lastSaved=localStorage.getItem(KEY);
    draftRaw=localStorage.getItem(DRAFT);
    if(!draftRaw) return;
    const d=JSON.parse(draftRaw);
    if (!d || typeof d.defaultTitle!=='boolean' || !validBackup({...db,plans:[d]})) throw Error();
    current=d.exercises; defaultTitle=d.defaultTitle;
    $('#workoutName').value=defaultTitle?t('free'):d.name;
    draftStatus='savedLocally';
  } catch { draftStatus='draftFailed'; }
}
function beginPlan(plan) {
  current=plan.exercises.map(e=>({...e,sets:e.sets.map(s=>({...s,done:false}))}));
  defaultTitle=plan.defaultName===true;
  $('#workoutName').value=defaultTitle?t('free'):plan.name;
  saveDraft();
  go('train');
}
function resetSession() {
  current=[]; defaultTitle=true;
  $('#workoutName').value=t('free');
  saveDraft();
}
$('#discardWorkout').onclick = () => {
  if(!confirm(t('dropQuestion'))) return;
  resetSession();
  renderExercises();
  go('home');
};
$('#resumeDraft').onclick = () => { $('#draftDialog').close(); go('train'); };
$('#replaceDraft').onclick=()=>{
  $('#draftDialog').close();
  if (planToStart) beginPlan(planToStart);
  planToStart=null;
};
$('#draftDialog').onclose = ()=> planToStart=null;
function sessionDetails(w) {
  const entries = w.exercises.map(e=>{
    const checked=e.sets.filter(s=>s.done).map(s=>fmt(s.weight)+' '+unit()+' × '+fmt(s.reps));
    return '<p><b>'+esc(e.name)+'</b><br>'+checked.join(' · ')+'</p>';
  }).join('');
  return '<details class="set-log"><summary>'+t('setDetails')+'</summary>'+entries+'</details>';
}
function backupLine(title, data) {
  return '<div class="summary-block"><b>'+t(title)+'</b>'+
    ['workouts','plans','measurements'].map(key=>
    '<div class="number-line"><span>'+t(key)+'</span><b>'+fmt(data[key].length)+'</b></div>').join('')+'</div>';
}
function updateBackupHint() {
  let stamp;
  try { stamp = new Date(Number(localStorage.getItem(EXPORTED))); } catch {}
  $('#backupHint').textContent=stamp && stamp.getTime()>0 ? t('exportAt',stamp.toLocaleString(locales[lang])):t('noExport');
}
function exportJournal() {
  if(storageError) return toast(t('noStore'));
  try {
    const blob = new Blob([JSON.stringify(db,null,2)], {type:'application/json'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(blob);
    a.download='tesauron-'+localDay()+'.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(()=>URL.revokeObjectURL(a.href),60000);
    try { localStorage.setItem(EXPORTED,String(Date.now())); } catch {}
    updateBackupHint();
    toast(t('exportWarn'));
  } catch { toast(t('downloadError')); }
}

loadDraft();
countUsage();
syncSettings();
translatePage();
if (storageError) toast(t('noStore'));
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
  const hadController = Boolean(navigator.serviceWorker.controller);
  // Non ricaricare da soli: l'utente potrebbe avere una sessione in corso.
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (hadController) toast(t('update'));
  });
  navigator.serviceWorker.register('./sw.js', { updateViaCache:'none' })
    .catch(error => console.warn('TESAURON offline',error));
}
