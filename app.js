// Ordine delle colonne: italiano, inglese, tedesco.
const strings = {
  "repeatSession":["Ripeti allenamento","Repeat workout","Training wiederholen"],
  "betaLead":["Prova la beta 1.3","Try the 1.3 beta","Beta 1.3 testen"],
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
// I dati del diario 1.2 restano nel loro spazio originale. I profili aggiuntivi usano chiavi proprie.
const baseKey13='iron-log-v1';
const slotKey13=baseKey13+'.active13';
let active13='';
try{
 const code=localStorage.getItem(slotKey13)||'';
 if(/^[a-z0-9]{6,32}$/.test(code)&&localStorage.getItem(baseKey13+'.diary.'+code)!==null)active13=code
}catch{}
const space13=active13?'.diary.'+active13:'';
const KEY=baseKey13+space13;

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
  plus13.home();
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
    `<div class="plan-card"><div class="card-title"><b>${esc(p.name)}</b><button class="text-btn" data-plan="${i}">${t(p.cycle13?'open13':'start')}</button></div><small>${p.cycle13?t('days13')+' · '+p.cycle13.days.length:countExercises(p.exercises.length,true)}</small></div>`, 'noPlans');
  each('[data-plan],[data-repeat]', b => b.onclick = () => {
    const plan = b.dataset.repeat!==undefined ? history[+b.dataset.repeat] : db.plans[+b.dataset.plan];
    if(plan.cycle13)return plus13.show(plan);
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
    sum + (s.done && !e.seconds13 ? Number(s.weight)*Number(s.reps) : 0), 0), 0);
}
function bestMap() {
  const best = Object.create(null);
  for (const w of db.workouts) for (const ex of w.exercises) for (const s of ex.sets) {
    if (s.done && !ex.seconds13) best[ex.name] = Math.max(best[ex.name] || 0, Number(s.weight) || 0);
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
    ${plus13.target(e,i)}<div class="set-head"><span>${t('set')}</span><span>${t('load')} (${unit()})</span><span>${e.seconds13?t('paceSec'):t('reps')}</span><span>✓</span></div>
    ${e.sets.map((s,j)=>renderSet(s,i,j)).join('')}
    <div class="set-actions"><button class="outline" data-addset="${i}">＋ ${t('set')}</button>
      <button class="outline" data-timer="1">◷ ${t('rest')}</button></div>
  </article>`, 'noExercises');
  el.querySelectorAll('[data-e]').forEach(x => x.oninput = x.onchange = () => {
    const s = current[+x.dataset.e].sets[+x.dataset.s], k = x.dataset.k;
    s[k] = k === 'done' ? x.checked : Number(x.value);
    updateLive();
    saveDraft();
    if(k==="done"&&x.checked&&db.settings.auto13&&x.dataset.e!==undefined&&!$("#timerDialog").open)plus13.rest(current[+x.dataset.e],true);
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
  el.querySelectorAll('[data-timer]').forEach((b,i) => b.onclick = ()=>plus13.rest(current[i],false));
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
    date:new Date().toLocaleDateString('it-IT'), day13:localDay(), ...plus13.cycleLog(), exercises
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
  $('#planName').value = '';
  plus13.actions.blank13(name);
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
    Array.isArray(w.exercises) && w.exercises.every(exercise) && valid13(w.cycle13);
  return data && data.settings && ['kg','lb'].includes(data.settings.unit) &&
    numeric(data.settings.restSeconds) && Number(data.settings.restSeconds) >= 10 &&
    Array.isArray(data.workouts) && data.workouts.every(session) && (data.activities13==null || Array.isArray(data.activities13) && data.activities13.every(a=>a&&typeof a.day==='string' && typeof a.name==='string' && Number.isFinite(a.s)&&a.s>=0 && Number.isFinite(a.m)&&a.m>=0)) &&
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
    if(hasDraft() || plus13.inRace()) return toast(t('draftBlock'));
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
    if(hasDraft() || plus13.inRace()) return toast(t('draftBlock'));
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
const COUNTERS = 'tesauron.beta12.counts'+space13;
const EXPORTED = 'tesauron.lastExportRequest'+space13;
const DRAFT = 'tesauron.session12'+space13;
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
  return [brandName+' 1.3 Beta · '+t(feedbackTopic),body,stats].filter(Boolean).join('\n\n');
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
    const checked=e.sets.filter(s=>s.done).map(s=>e.seconds13?fmt(s.reps)+' s':fmt(s.weight)+' '+unit()+' × '+fmt(s.reps));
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

// Formato leggibile: testo originale modificabile, giorni, prescrizioni e gruppi di settimane separati.
const setSpec13=/(\d{1,2})\s*[x×✕*]\s*(max(?:\s+(?:s|sec)\b)?|amrap|\d+(?:\s*[-–]\s*\d+)?(?:\s*(?:min(?:uti|utes)?|sec(?:ondi|onds)?|s\b|['’′](?:\s*\d{1,2}\s*["”″]?)?|["”″]))?)/ig;
const dayHead13=/^(?:giorno|giornata|allenamento|seduta|workout|session|day|tag|einheit|trainingstag|training|scheda)\s*[:.#-]?\s*([a-z]|\d{1,2})(?:\b|$)/i;
const rest13=/(?:^|\s)(?:rec(?:upero)?\.?|rest|pause|pausa|erholung)\s*[:=]?\s*(\d{1,3})(?:\s*(?:['’′]|min)\s*(\d{1,2})?)?\s*(?:["”″]|s(?:ec)?\b)?/i;
function duration13(m){return m[2]!==undefined || /['’′]|min/i.test(m[0])?Number(m[1])*60+Number(m[2]||0):Number(m[1])}
function weekGroups13(value){
  const used=new Set();
  return value.split(/[|/;]/).map(p=>{
    if(!/^\s*\d{1,2}(?:\s*[,·.\s-]\s*\d{1,2})*\s*$/.test(p))return [];
    const nums=p.match(/\d+/g).map(Number);
    return nums.filter(n=>{if(n<1||n>52||used.has(n))return false;used.add(n);return true});
  });
}
function inspectHeader13(text){
  let weeks='',rest='',notes=[];
  const raw=text.replace(/[–—]/g,'-').split(/\r?\n/).filter(line=>{
    const v=line.trim();
    const m=v.match(rest13);
    if(m&&m.index===0){rest=duration13(m);return false}
    if(/^(?:fine\s*w\.?\s*o|note:|notes:|notiz:)/i.test(v)){notes.push(v);return false}
    if(/^(?:durata|duration|dauer)\b/i.test(v))return false;
    const w=v.replace(/^(?:settimane?|weeks?|wochen?)\s*[:=]?\s*/i,'').trim();
    if((v!==w||/^\d+(?:\s*[-,·.]\s*\d+)+(?:\s{2,}|\s*[|/]\s*)\d+/.test(v))&& !/[^\s\d,./·|\-;]/.test(w)){
      const cols=w.split(/\s{2,}|\s*[|/;]\s*/).filter(Boolean);
      if(cols.length)weeks=cols.map(s=>s.replace(/[\s.·-]+/g,',')).join(' / ');
      return false;
    }
    return true;
  });
  return {weeks,rest,notes:notes.join('\n'),raw:raw.join('\n').trim()};
}
function parse13(raw,weekstring='',repeat=false,rest=0,note=''){
  let days=[],ignored=[],cols=0,day=null,wrong=false;
  const lines=raw.trim().split(/\r?\n/);
  const own=weekstring.trim()!=='';
  let groups=own?weekGroups13(weekstring):[];
  const newDay=name=>{day={name,rows:[]};days.push(day)};
  for(let line of lines){
    line=line.trim().replace(/^\s*[•*]\s*/,'').replace(/["”″]{2,}|''/g,'"');
    if(!line)continue;
    if(/^([A-Z]|\d{1,2})\s*[:.)]$/.test(line))line=t('day13')+' '+line.slice(0,-1);
    if(!line.match(setSpec13)&&(dayHead13.test(line)||/^(luned[iì]|marted[iì]|mercoled[iì]|gioved[iì]|venerd[iì]|sabato|domenica|monday|tuesday|wednesday|thursday|friday|saturday|sunday|montag|dienstag|mittwoch|donnerstag|freitag|samstag|sonntag|push|pull|legs)\s*(:|$)/i.test(line))){
      newDay(line.replace(/:$/,''));continue;
    }
    if(!line.match(setSpec13))line=line.replace(/^(.+?[a-zÀ-ž])\s+(\d{1,3}\s*(?:min(?:uti|utes)?|sec(?:ondi|onds)?|s))$/i,'$1 1x$2');
    let restRow=0;
    line=line.replace(rest13,(all,a,b)=>{restRow=duration13([all,a,b]);return ' '});
    const pieces=line.split(/\s*\|\s*/);
    const matches=Array.from(line.matchAll(setSpec13));
    const first=matches[0];
    if(pieces.length>1&&first&&first.index<pieces[0].length){
      pieces.splice(0,1,line.slice(0,first.index).trim(),pieces[0].slice(first.index).trim())
    }
    let name=(pieces.length>1?pieces[0]:line.slice(0,first?.index||0)).replace(/^\s*\d+[.)-]\s*/,'').replace(/[;:,\s-]+$/,'').trim();
    if(!first||!/[A-Za-zÀ-ž]/.test(name)||first.index<name.length||name.length>100||matches.some(m=>+m[1]<1||+m[1]>40||/^0(?:$|\D)/.test(m[2]))){
      ignored.push(line);continue;
    }
    let targets=pieces.length>1?pieces.slice(1).map(s=>s.replace(/^[-–—]$/,'').trim()):matches.map(m=>m[0].trim());
    if(pieces.length===1){
      let tail=line.slice(first.index).replace(setSpec13,' ').replace(/^[,;\s]+/,'').trim();
      if(tail&&matches.length>1){
        for(let i=0;i<matches.length;i++){
          const chunk=line.slice(matches[i].index,matches[i+1]?.index??line.length).trim().replace(/[,;\s]+$/,'');
          targets[i]=chunk
        }
      } else if(tail)targets[targets.length-1]+=' '+tail;
    }
    if(targets.some(p=>p&&(!new RegExp('^'+setSpec13.source,'i').test(p)||(p.match(setSpec13)||[]).length!==1))||targets.length>12||!targets.some(Boolean)){ignored.push(line);continue}
    if(!day)newDay(t('day13')+' A');
    cols=Math.max(cols,targets.length);
    day.rows.push({name,targets,rest:restRow});
  }
  cols=Math.max(cols,groups.length,1);
  if(!own)groups=Array.from({length:cols},(_,i)=>[i+1]);
  if(groups.length!==cols||groups.some(g=>!g.length)||cols>12||days.some(d=>!d.rows.length))wrong=true;
  if(own&&groups.flat().length!==(weekstring.match(/\d+/g)||[]).length)wrong=true;
  for(const d of days)for(const row of d.rows){
    if(repeat&&row.targets.length===1)row.targets=Array(cols).fill(row.targets[0]);
    if(row.targets.length!==cols)wrong=true;
  }
  return {days,groups,cols,ignored,wrong,note,rest:+rest||0,raw,weekstring,repeat};
}
function valid13(p){
  if(p==null)return true;
  const text=x=>typeof x==='string',int=x=>Number.isSafeInteger(x)&&x>=0&&x<=3600;
  return !!p&&Array.isArray(p.days)&&p.days.length>0&&p.days.length<=250&&Array.isArray(p.groups)&&p.groups.length>0&&p.groups.length<=12&&
    p.groups.every(g=>Array.isArray(g)&&g.length&&g.every(v=>Number.isInteger(v)&&v>0&&v<=52))&&
    text(p.raw)&&text(p.weekstring)&&text(p.note)&&int(p.rest)&&p.days.every(d=>d&&text(d.name)&&Array.isArray(d.rows)&&d.rows.length&&
      d.rows.every(r=>r&&text(r.name)&&int(r.rest)&&Array.isArray(r.targets)&&r.targets.length===p.groups.length&&r.targets.every(s=>text(s)&&(!s||/^(?:[1-9]|[1-3]\d|40)\s*[x×✕*]/i.test(s)))));
}
function fromOCR13(data){
  const lines=(data.blocks||[]).flatMap(b=>b.paragraphs.flatMap(p=>p.lines)).filter(l=>l.words.length);
  const hs=lines.flatMap(l=>l.words.map(w=>w.bbox.y1-w.bbox.y0)).sort((a,b)=>a-b),med=hs[Math.floor(hs.length/2)]||15;
  // No artificial splits in regular tables or under explicit headers.
  const gaps=lines.slice(1).map((l,i)=>l.bbox.y0-lines[i].bbox.y1).filter(d=>d>=0).sort((a,b)=>a-b);
  const gapLimit=Math.max(med*1.25,(gaps[Math.floor(gaps.length/2)]||med)*2.1);
  const titled=lines.some(l=>dayHead13.test(l.text.trim())&&!l.text.match(setSpec13));
  let result=[],lastY=0,dayCount=0,started=false;
  for(const l of lines){
    const y=l.bbox.y0;
    const text=l.words.map(w=>w.text).join(' ').replace(/\s*[xX×]\s*(?=[0-9MIl])/g,'x').replace(/([0-9])x([0-9IlOo]{1,3})\b/g,(_,n,r)=>n+'x'+r.replace(/[Il]/g,'1').replace(/[oO]/g,'0')).replace(/(\d)xM[Aa][xX]/g,'$1xMAX');
    if(!text.trim()||/^(?:nome|name|firma|tel\.?|mail|email|cellulare|indirizzo|nato|data\s|geburt|adresse|www\.|cognome|cliente|atleta|istruttore)\b/i.test(text)||text.includes('@'))continue;
    if(dayHead13.test(text)&&!text.match(setSpec13)){dayCount++;started=true}
    else if(text.match(setSpec13)){
      if(!dayCount||!titled && lastY && y-lastY>gapLimit){dayCount++;result.push(t('day13')+' '+dayCount)}
      started=true;
    }else if(!started&&!text.match(rest13)&&!/(settimane|week|wochen|\d+[-·,]\d+[-·,]\d+)/i.test(text))continue;
    result.push(text);lastY=l.bbox.y1;
  }
  return result.join('\n');
}

// Lettura locale: contrasto relativo, correzione di inclinazione, ricostruzione delle righe.
function contrast13(img,lo=0,hi=100,angle='auto'){
  const canvas=document.createElement('canvas'),g=canvas.getContext('2d',{willReadFrequently:true});
  const w=canvas.width=Math.min(2100,Math.round(img.naturalWidth*Math.min(2100/img.naturalWidth,3200/img.naturalHeight,3)));
  const h=canvas.height=Math.round(img.naturalHeight*w/img.naturalWidth*(hi-lo)/100);
  if(w<80 || h<40)throw Error();
  g.drawImage(img,0,img.naturalHeight*lo/100,img.naturalWidth,img.naturalHeight*(hi-lo)/100,0,0,w,h);
  const frame=g.getImageData(0,0,w,h),a=frame.data, stride=w+1,integral=new Uint32Array(stride*(h+1));
  for(let y=0;y<h;y++){
    let sum=0;
    for(let x=0;x<w;x++){
      const i=y*w+x;
      a[i*4]=(a[i*4]+2*a[i*4+1]+a[i*4+2])/4;
      integral[(y+1)*stride+x+1]=integral[y*stride+x+1]+(sum+=a[i*4]);
    }
  }
  const r=Math.max(9,Math.round(w*.013)), xs=[],ys=[];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    let i=4*(y*w+x),x1=Math.max(0,x-r),x2=Math.min(w,x+r+1),y1=Math.max(0,y-r),y2=Math.min(h,y+r+1);
    let avg=(integral[y2*stride+x2]-integral[y2*stride+x1]-integral[y1*stride+x2]+integral[y1*stride+x1])/((x2-x1)*(y2-y1));
    let black=avg-a[i]>Math.max(10,avg*.08) && avg>38;
    if(black && y%3===0 && x%4===0 && x>w*.035 && x<w*.965){xs.push(x);ys.push(y)}
    a[i]=a[i+1]=a[i+2]=black?0:255;
  }
  g.putImageData(frame,0,0);
  let deg=Number(angle);
  if(angle==='auto'){
    let score=-1;deg=0;
    const hist=new Int32Array(h+w+10);
    for(let n=-32;n<=32;n++){
      const k=Math.tan(n*Math.PI/720);hist.fill(0);
      for(let j=0;j<xs.length;j++)hist[Math.floor((ys[j]+k*xs[j]+w*.5)/4)]++;
      let s=hist.reduce((v,p)=>v+p*p,0);
      if(s>score){score=s;deg=n/4}
    }
  }
  const out=document.createElement('canvas'),ctx=out.getContext('2d'),theta=deg*Math.PI/180;
  out.width=Math.ceil(w+h*Math.abs(Math.sin(theta)))+28;out.height=Math.ceil(h+w*Math.abs(Math.sin(theta)))+28;
  ctx.fillStyle='white';ctx.fillRect(0,0,out.width,out.height);ctx.translate(out.width/2,out.height/2);ctx.rotate(theta);ctx.drawImage(canvas,-w/2,-h/2);return out;
}
async function readPhoto13(canvas,progress){
  const local=file=>new URL(file,location.href).href;
  if(!window.Tesseract)await new Promise((ok,bad)=>{
    const script=document.createElement('script');script.onload=ok;script.onerror=bad;script.src=local('tesseract.min.js');document.head.append(script);
  });
  let fail;
  const fault=new Promise((_,bad)=>{fail=bad});
  let worker,timeout;
  try{
    const job=async()=>{
      worker=await Tesseract.createWorker('ita',1,{workerPath:local('worker.min.js'),workerBlobURL:false,corePath:local('tesseract-core-lstm.wasm.js'),langPath:local('./'),cacheMethod:'none',logger:m=>progress(m.status==='recognizing text'?m.progress:0),errorHandler:fail});
      await worker.setParameters({tessedit_pageseg_mode:'6',preserve_interword_spaces:'1'});
      let {data}=await worker.recognize(canvas,{},{text:true,blocks:true});
      return data;
    };
    return await Promise.race([job(),fault,new Promise((_,bad)=>{timeout=setTimeout(bad,120000)})]);
  }finally{clearTimeout(timeout);if(worker)await worker.terminate()}
}

const plus13=(()=>{
const dict={"intro13": ["Il tuo diario, a modo tuo.", "Your journal, your way.", "Dein Tagebuch, dein Stil."], "introHint": ["Basta un nome, anche un soprannome. Puoi cambiare tutto da Altro.", "A first name or nickname is enough. Change it anytime in More.", "Ein Spitzname genügt. Unter Mehr kannst du alles ändern."], "who13": ["Come vuoi che ti chiami?", "What should we call you?", "Wie dürfen wir dich nennen?"], "profile13": ["Personalizza la Home", "Customize home", "Startseite anpassen"], "greet13": ["Ciao", "Hi", "Hallo"], "goal13": ["Dove vuoi iniziare?", "Where do you want to start?", "Womit möchtest du starten?"], "style13": ["Il tuo colore", "Your colour", "Deine Farbe"], "target": ["Obiettivo settimanale · da 1 a 7 allenamenti", "Weekly target · 1 to 7 sessions", "Wochenziel · 1 bis 7 Einheiten"], "skip13": ["Salta per ora", "Skip for now", "Später"], "continue13": ["Salva e continua", "Save and continue", "Speichern und weiter"], "simple13": ["Semplice", "Simple", "Einfach"], "advanced": ["Avanzata · RIR, superset e drop set", "Advanced · RIR, supersets and drop sets", "Erweitert · RIR, Super- und Dropsätze"], "autoRest": ["Recupero automatico dopo ogni serie", "Start rest after each set", "Nach jedem Satz Pause starten"], "gym13": ["Palestra", "Gym", "Studio"], "home13": ["A casa", "At home", "Zu Hause"], "aerobic": ["Cardio e bici", "Cardio & bikes", "Cardio & Rad"], "thisWeek13": ["Questa settimana", "This week", "Diese Woche"], "week13": ["Settimana", "Week", "Woche"], "today13": ["Oggi", "Today", "Heute"], "next13": ["Prossima scheda", "Up next", "Als Nächstes"], "programs": ["Programmi", "Programs", "Programme"], "browse13": ["Scegli una scheda", "Browse plans", "Plan auswählen"], "on13": ["In corso", "In progress", "In Arbeit"], "ready13": ["Schede pronte", "Ready-made plans", "Trainingsvorlagen"], "guide13": ["Come iniziare", "Getting started", "Einstieg"], "guideText13": ["Parti da una scheda o scegli un esercizio. Scrivi quante volte hai ripetuto il movimento e spunta ✓. Lascia 0 se non usi pesi. Termina salva solo le righe spuntate.", "Start from a plan or choose an exercise. Enter how many times you did the movement and tick ✓. Leave 0 for no load. Finish saves checked rows only.", "Starte mit einem Plan oder wähle eine Übung. Wiederholungen eintragen und abhaken ✓. Ohne Gewicht die 0 lassen. Nur markierte Zeilen werden gespeichert."], "safe13": ["Esempi modificabili, non prescrizioni. Inizia con movimenti che conosci e carichi gestibili. Se senti dolore fermati. Per la tecnica chiedi a un istruttore.", "Editable examples, not prescriptions. Use familiar movements and manageable loads. Stop if you feel pain. Ask a trainer about technique.", "Anpassbare Beispiele, keine Vorgaben. Mit vertrauten Bewegungen und leichten Lasten beginnen. Bei Schmerzen aufhören. Technik mit einem Trainer klären."], "explain13": ["Una serie è un gruppo di ripetizioni. Il recupero è la pausa tra due serie. In modalità avanzata, RIR indica quante ripetizioni pensi di avere ancora a disposizione.", "A set is a group of reps. Rest is the break between sets. In advanced mode, RIR is the number of reps you think you could still do.", "Ein Satz besteht aus Wiederholungen. Dazwischen liegt eine Pause. Im erweiterten Modus zeigt RIR, wie viele Wiederholungen noch möglich gewesen wären."], "prep13": ["Riscaldamento", "Warm-up", "Aufwärmen"], "prepText": ["Inizia con qualche minuto di movimento leggero. Prova il gesto senza carico e controlla che sia comodo prima di registrare le serie.", "Start with a few minutes of easy movement. Rehearse the motion without load and check that it feels comfortable before logging sets.", "Starte mit einigen Minuten lockerer Bewegung. Übe den Ablauf ohne Gewicht und prüfe, ob er sich angenehm anfühlt."], "again13": ["Riparti dall’ultima", "Repeat last session", "Letztes Training wiederholen"], "beginner13": ["Per iniziare", "Getting started", "Einstieg"], "upper13": ["Parte alta", "Upper body", "Oberkörper"], "lower13": ["Parte bassa", "Lower body", "Unterkörper"], "glutes13": ["Glutei", "Glutes", "Gesäß"], "cycling13": ["Bici", "Cycling", "Radfahren"], "cardio13": ["Cardio", "Cardio", "Ausdauer"], "total13": ["Tutto il corpo", "Full body", "Ganzkörper"], "allMuscles": ["Tutti i gruppi", "All groups", "Alle Gruppen"], "library13": ["Libreria esercizi", "Exercise library", "Übungskatalog"], "search13": ["Cerca esercizio", "Find exercise", "Übung suchen"], "custom13": ["Crea esercizio", "Custom exercise", "Eigene Übung"], "addNow13": ["Aggiungi alla sessione", "Add to session", "Zum Training hinzufügen"], "replace13": ["Sostituisci", "Swap exercise", "Austauschen"], "other13": ["Alternativa", "Alternative", "Alternative"], "how13": ["Movimento", "Movement", "Bewegung"], "error13": ["Da evitare", "Avoid", "Vermeiden"], "mistake13": ["Usare lo slancio o forzare il movimento.", "Using momentum or forcing the movement.", "Schwung holen oder die Bewegung erzwingen."], "mistakeTime": ["Segnare la distanza in metri invece che in km.", "Entering metres in the km field.", "Meter statt Kilometer eintragen."], "planHelp": ["Crea una scheda vuota o salva gli esercizi direttamente dalla sessione.", "Start with a blank plan or save the exercises from a workout.", "Erstelle einen leeren Plan oder speichere Übungen direkt aus dem Training."], "saveRoutine": ["Salva scheda", "Save plan", "Plan speichern"], "editPlan": ["Modifica", "Edit", "Bearbeiten"], "planAsk": ["Nome della scheda. Se esiste già, potrai sostituirla.", "Plan name. You can replace an existing plan.", "Planname. Vorhandene Pläne können ersetzt werden."], "overwrite13": ["Sostituire la scheda con questo nome?", "Replace the plan with this name?", "Gleichnamigen Plan ersetzen?"], "delete13": ["Eliminare? L’operazione è definitiva.", "Delete permanently?", "Dauerhaft löschen?"], "last13": ["Ultima volta", "Last time", "Zuletzt"], "feel13": ["Serie completate: confronta anche la tecnica e lo sforzo prima di cambiare il carico.", "Sets completed. Compare form and effort before changing the load.", "Sätze geschafft. Vor einer Änderung auch Technik und Anstrengung vergleichen."], "targetReps13": ["Obiettivo modificabile", "Editable target", "Anpassbares Ziel"], "kind13": ["Tipo di serie", "Set type", "Satzart"], "regular13": ["Normale", "Regular", "Normal"], "super13": ["Superset · con la successiva", "Superset · with next", "Supersatz · mit nächster Übung"], "drop13": ["Drop set", "Drop set", "Dropsatz"], "min13": ["Durata (min)", "Time (min)", "Dauer (Min.)"], "height13": ["Dislivello (m)", "Elevation gain (m)", "Höhenmeter (m)"], "hr13": ["Battito medio (bpm)", "Avg heart rate (bpm)", "Ø Puls (bpm)"], "speed13": ["Velocità media", "Average speed", "Ø Geschwindigkeit"], "cardioError": ["Spunta la sessione e inserisci i minuti. Usa solo numeri positivi o zero per le opzioni.", "Check the activity and enter minutes. Optional data must be non-negative.", "Aktivität abhaken und Minuten eintragen. Optionale Werte dürfen nicht negativ sein."], "finishFirst": ["Termina o scarta la sessione prima di aggiornare.", "Finish or discard your session before updating.", "Vor dem Update Training beenden oder verwerfen."], "reloadConfirm": ["Riaprire l’app? Salva prima i campi non confermati.", "Reload app? Save unsent forms first.", "App neu laden? Erst offene Eingaben speichern."], "refreshApp": ["Riapri ora", "Reload now", "Jetzt neu laden"], "checkRelease": ["Verifica aggiornamenti", "Check for updates", "Nach Updates suchen"], "cannotCheck": ["Controllo non disponibile. Riprova online.", "Cannot check. Try again online.", "Prüfung nicht möglich. Online erneut versuchen."], "checking13": ["Controllo in corso…", "Checking…", "Prüfung läuft…"], "checked13": ["Nessuna nuova versione rilevata.", "No newer version found.", "Keine neue Version gefunden."], "summary13": ["Riepilogo", "Summary", "Übersicht"], "share13": ["Condividi immagine", "Share image", "Bild teilen"], "download13": ["Salva immagine", "Save image", "Bild speichern"], "private13": ["Nell’immagine compaiono solo i dati che vedi qui, senza nome, note o foto.", "Only the stats shown here are in the image. No name, notes or photos.", "Nur die gezeigten Werte sind im Bild. Kein Name, keine Notizen oder Fotos."], "newBest13": ["Nuovo record", "New record", "Neuer Rekord"], "elapsed13": ["Durata", "Duration", "Dauer"], "km13": ["Distanza (km)", "Distance (km)", "Strecke (km)"], "bestDistance": ["Distanza più lunga", "Longest distance", "Längste Strecke"], "bestTime": ["Durata più lunga", "Longest duration", "Längste Dauer"], "no13": ["Nessun risultato", "No results", "Keine Treffer"], "calendar13": ["Calendario", "Calendar", "Kalender"], "remind13": ["Promemoria", "Reminder", "Erinnerung"], "remindHint": ["Scegli giorno e ora, poi importa il file nel calendario. L’avviso dipende dalle sue impostazioni.", "Pick a time and import the file into your calendar. Alerts depend on its settings.", "Termin wählen und Datei im Kalender öffnen. Hinweise hängen von dessen Einstellungen ab."], "addCalendar": ["Esporta evento", "Export event", "Termin exportieren"], "trend13": ["Andamento", "Trend", "Verlaufskurve"], "weekVol": ["Volume settimanale", "Weekly volume", "Wochenvolumen"], "compare13": ["Rispetto alla volta precedente", "Since last time", "Seit dem letzten Mal"], "focus13": ["Gruppi allenati", "Muscles trained", "Trainierte Muskeln"], "mapHint": ["Serie completate questa settimana per gruppo principale. Non indica il recupero.", "Checked sets this week by main muscle, not a measure of recovery.", "Abgehakte Sätze dieser Woche nach Hauptmuskel. Keine Aussage über Erholung."], "photos13": ["Foto dei progressi", "Progress photos", "Fortschrittsfotos"], "photoHint": ["Solo in questo browser, non cifrate e fuori dal backup JSON. Nessun caricamento online. Salva gli originali a parte.", "Only in this browser, unencrypted, outside JSON backups. Never uploaded. Keep originals separately.", "Nur in diesem Browser, unverschlüsselt, nicht im JSON-Backup. Kein Upload. Originale separat sichern."], "photoError": ["Foto non salvata. Verifica spazio e formato.", "Photo not saved. Check storage and format.", "Foto nicht gespeichert. Speicher und Format prüfen."], "newPic": ["Aggiungi foto", "Add photo", "Foto hinzufügen"], "plates13": ["Dischi per lato", "Plates per side", "Scheiben pro Seite"], "bar13": ["Bilanciere", "Bar weight", "Stangengewicht"], "total13kg": ["Carico totale", "Total weight", "Gesamtgewicht"], "remainder13": ["Mancano in totale", "Total remaining", "Es fehlen insgesamt"], "estimate13": ["1RM stimato", "Estimated 1RM", "Geschätztes 1RM"], "estimateHint": ["Stima di Epley per 2–10 ripetizioni, non un carico da provare.", "Epley estimate for 2–10 reps, not a weight to attempt.", "Epley-Schätzung für 2–10 Wiederholungen, kein Trainingsgewicht."], "extra13": ["Strumenti", "Tools", "Werkzeuge"], "starterMsg": ["La tua prima sessione", "Your first session", "Deine erste Einheit"], "historyShort": ["Giorni attivi", "Active days", "Aktive Tage"], "savedIdea": ["Pronta da modificare", "Ready to edit", "Anpassbar"], "timedHint": ["Inserisci i minuti e spunta ✓. Gli altri dati sono facoltativi.", "Enter minutes and tick ✓. Other fields are optional.", "Minuten eingeben und abhaken ✓. Andere Werte sind optional."], "units13": ["Dati precedenti non convertiti.", "Previous data not converted.", "Frühere Werte nicht umgerechnet."], "addActivity": ["Aggiungi attività", "Add activity", "Aktivität hinzufügen"], "groupHint": ["Spunta le serie fatte. Con “Salva scheda” conservi il modello senza chiudere la sessione.", "Check completed sets. Save plan keeps a template without ending your workout.", "Sätze abhaken. Plan speichern erstellt eine Vorlage, ohne das Training zu beenden."], "autoHint": ["Timer visibile durante l’allenamento con l’app aperta.", "Timer visible during training with the app open.", "Timer im geöffneten Training sichtbar."], "profileLocal": ["Resta su questo dispositivo.", "Stored on this device.", "Bleibt auf diesem Gerät."], "unknownTime": ["Tempo non disponibile", "Time not available", "Zeit nicht verfügbar"], "firstTry": ["Apri una scheda pronta, adatta le ripetizioni e spunta ciò che hai fatto. Premi Termina per salvarlo nello storico.", "Open a plan, adjust reps and tick what you do. Tap Finish to save it to History.", "Plan öffnen, Wiederholungen anpassen und abhaken. Mit Beenden im Verlauf speichern."], "runGps": ["Corsa GPS", "GPS run", "GPS-Lauf"], "gpsStart": ["Avvia GPS", "Start GPS", "GPS starten"], "gpsDisclaimer": ["Solo con l’app visibile e schermo acceso. La corsa va in pausa se cambi app o blocchi lo schermo. L’app conserva solo i totali, non il tracciato.", "Keep this app visible and your screen on. Switching apps or locking pauses the run. Only totals are saved, not the route.", "App im Vordergrund und Bildschirm anlassen. Beim Wechsel oder Sperren pausiert der Lauf. Nur Summen werden gespeichert, nicht die Route."], "gpsWait": ["Cerco il segnale… Il tempo parte alla prima posizione valida.", "Looking for a signal… Time starts at the first valid fix.", "Suche Signal… Zeit startet mit der ersten gültigen Position."], "gpsWeak": ["Segnale debole · misura sospesa", "Weak signal · recording suspended", "Schwaches Signal · Aufzeichnung ausgesetzt"], "gpsDenied": ["Posizione negata. Abilitala nel browser o inserisci i km a mano.", "Location denied. Enable it in the browser or log distance manually.", "Standort verweigert. Im Browser erlauben oder km manuell eingeben."], "gpsNone": ["GPS non disponibile. Inserisci i km a mano.", "GPS unavailable. Log distance manually.", "GPS nicht verfügbar. Strecke manuell eingeben."], "gpsAction": ["Salva corsa", "Save run", "Lauf speichern"], "gpsHere": ["Posizione attuale", "Current position", "Aktuelle Position"], "gpsPause": ["In pausa", "Paused", "Pausiert"], "gpsManual": ["Inserisci a mano", "Enter manually", "Manuell eintragen"], "gpsConfirm": ["Scartare questa corsa?", "Discard this run?", "Lauf verwerfen?"], "gpsMissing": ["Attendi un tratto valido oppure registra l’attività a mano.", "Wait for a valid segment or log it manually.", "Auf gültige Strecke warten oder manuell erfassen."], "gpsKeep": ["Tieni lo schermo acceso", "Keep screen awake", "Bildschirm anlassen"], "gpsHint": ["Distanza stimata. Le pause e i tratti senza segnale non vengono collegati.", "Estimated distance. Pauses and signal gaps are not bridged.", "Geschätzte Strecke. Pausen und Lücken werden nicht verbunden."], "pace13": ["Passo medio", "Average pace", "Ø Tempo"], "position13": ["Precisione", "Accuracy", "Genauigkeit"], "share13b": ["Invia", "Send", "Senden"], "same13": ["Stesso carico, più ripetizioni", "Same weight, more reps", "Gleiches Gewicht, mehr Wiederholungen"], "apply13": ["Usa", "Use", "Übernehmen"], "done13": ["Fatto", "Done", "Erledigt"], "subtitle13": ["Un allenamento alla volta.", "One workout at a time.", "Ein Training nach dem anderen."], "advancedHint": ["Superset: due esercizi in coppia. Drop set: una serie con carico ridotto.", "Superset: two paired exercises. Drop set: a reduced-load set.", "Supersatz: zwei Übungen als Paar. Dropsatz: ein Satz mit weniger Gewicht."], "simpleMode": ["Modalità semplice", "Simple mode", "Einfacher Modus"], "gpsElapsed": ["Tempo in movimento registrato", "Tracked time", "Erfasste Zeit"], "colorOne": ["Lime", "Lime", "Limette"], "colorTwo": ["Ghiaccio", "Ice", "Eis"], "colorThree": ["Albicocca", "Apricot", "Aprikose"], "gpsBackup": ["Tempo e distanza salvati come bozza. Termina per confermare.", "Time and distance saved to draft. Finish to confirm.", "Zeit und Strecke im Entwurf. Zum Speichern beenden."], "shareMetric": ["Serie con pesi o a corpo libero", "Strength sets", "Kraftsätze"], "toggle13": ["Mostra o nascondi", "Show or hide", "Anzeigen oder verbergen"], "invalidPlan": ["Aggiungi almeno un esercizio.", "Add at least one exercise.", "Füge eine Übung hinzu."], "gpsUnits": ["Passo", "Pace", "Tempo"], "speedRec": ["Velocità migliore", "Top average speed", "Bestes Durchschnittstempo"], "help13": ["Guida rapida", "Quick guide", "Kurzanleitung"], "firstName13": ["Allenamento", "Workout", "Training"], "shortcuts13": ["Scelte rapide", "Quick actions", "Schnellzugriff"], "showPlan": ["Vedi scheda", "View plan", "Plan ansehen"], "keepPlan": ["Salva tra le mie schede", "Save to my plans", "In meinen Plänen speichern"], "beginnerOption": ["Scegli una scheda e adatta le serie.", "Pick a plan and adjust the sets.", "Plan wählen und Sätze anpassen."], "editTip": ["Modifica gli esercizi e usa Salva scheda con lo stesso nome per aggiornare il modello.", "Edit the exercises and save under the same name to update this plan.", "Übungen bearbeiten und unter demselben Namen speichern, um die Vorlage zu aktualisieren."], "scan": ["Scansiona scheda", "Scan plan", "Plan scannen"], "manual": ["Scrivi o incolla", "Type or paste", "Schreiben oder einfügen"], "take": ["Scegli una foto", "Select a photo", "Foto auswählen"], "localImg": ["La foto viene elaborata qui. Non viene inviata né salvata nel diario.", "Processed here. Your photo is not uploaded or saved in the journal.", "Das Foto wird hier gelesen, nicht hochgeladen oder im Tagebuch gespeichert."], "crop13": ["Inquadra solo la tabella, senza nomi. Usa i cursori per tagliare sopra e sotto.", "Frame the table without names. Trim the top and bottom using the sliders.", "Nur die Tabelle ohne Namen auswählen. Oben und unten mit den Reglern zuschneiden."], "read13": ["Leggi foto", "Read photo", "Foto lesen"], "review13": ["Controlla la scheda", "Review your plan", "Plan prüfen"], "check13": ["Verifica esercizi, serie e colonne con l’originale. Riflessi e scrittura a mano possono causare errori.", "Check exercises, sets and columns against the original. Glare and handwriting can cause errors.", "Übungen, Sätze und Spalten mit dem Original vergleichen. Reflexe und Handschrift können Fehler verursachen."], "noPhoto": ["Lettura non riuscita. Prova con una foto più nitida o incolla il testo.", "Could not read the image. Try a sharper photo or paste text.", "Foto unlesbar. Schärferes Foto wählen oder Text einfügen."], "syntax13": ["Una riga per esercizio, es. Squat 3x8. Una riga “Giorno A” per ogni seduta. Se ci sono più colonne, separale con il simbolo verticale.", "One exercise per line, e.g. Squat 3x8. Start each session with “Day A”. Separate columns with a vertical bar.", "Eine Übung je Zeile, z. B. Squat 3x8. Jeden Trainingstag mit „Tag A“ beginnen. Spalten mit senkrechtem Strich trennen."], "example13": ["Vedi formato", "Show format", "Format anzeigen"], "weeks13": ["Settimane", "Weeks", "Wochen"], "day13": ["Giorno", "Day", "Tag"], "days13": ["Sedute", "Sessions", "Einheiten"], "preview13": ["Anteprima", "Preview", "Vorschau"], "confirm13": ["Ho controllato giorni, esercizi e valori con la scheda originale.", "I checked the sessions, exercises and values against the original.", "Ich habe Tage, Übungen und Werte mit dem Original verglichen."], "missing13": ["Colonne incomplete o settimane duplicate. Correggi il testo o scrivi un trattino per saltare una colonna.", "Missing columns or duplicate weeks. Edit the text or use a dash to skip a column.", "Unvollständige Spalten oder doppelte Wochen. Text ändern oder einen Strich für leere Spalten einsetzen."], "copy13": ["Ripeti le righe singole in tutte le colonne", "Repeat single targets across columns", "Einzelwerte in allen Spalten wiederholen"], "ignored13": ["Righe non riconosciute: correggile o toglile prima di salvare.", "Unrecognized lines: correct or remove before saving.", "Nicht erkannte Zeilen vor dem Speichern korrigieren oder entfernen."], "weekHelp": ["Settimane per colonna. Esempio: 1,3,5 / 2,4,6. Usa la barra per separare i gruppi.", "Weeks per column. Example: 1,3,5 / 2,4,6. Separate groups with a slash.", "Wochen je Spalte. Beispiel: 1,3,5 / 2,4,6. Gruppen mit Schrägstrich trennen."], "txt13": ["Importa file di testo", "Import text file", "Textdatei laden"], "new13": ["Crea da zero", "Build from scratch", "Selbst erstellen"], "col13": ["Colonna", "Column", "Spalte"], "confirmD": ["Chiudere senza salvare le modifiche?", "Close without saving your changes?", "Ohne Speichern schließen?"], "open13": ["Apri", "Open", "Öffnen"], "localData": ["Diario personale salvato in questo browser. Chi usa lo stesso profilo del browser può leggerlo. Esporta un backup prima di cambiare telefono.", "Stored in this browser profile. Anyone using this profile can read it. Export before switching phones.", "In diesem Browserprofil gespeichert. Wer es verwendet, kann mitlesen. Vor Gerätewechsel Sicherung exportieren."], "gymPlan": ["La mia scheda", "My plan", "Mein Plan"], "delete13b": ["Elimina scheda", "Delete plan", "Plan löschen"], "reviewMsg": ["Controlla anche se mancano righe, giorni o note. Modifica il testo prima di salvare.", "Check for missing lines, days or notes. Edit the text before saving.", "Auf fehlende Zeilen, Tage und Notizen prüfen. Text vor dem Speichern ändern."], "sessionSkip": ["Nessun esercizio in questa settimana.", "No exercises for this week.", "Keine Übungen in dieser Woche."], "againScan": ["Altra foto", "Another photo", "Anderes Foto"], "rest13": ["Recupero (secondi)", "Rest (seconds)", "Pause (Sekunden)"], "paceSec": ["Secondi", "Seconds", "Sekunden"], "unitsTime": ["Per tempo e MAX a tempo, scrivi i secondi effettivi.", "For timed exercises and timed MAX, enter actual seconds.", "Für Zeitübungen und MAX auf Zeit tatsächliche Sekunden eintragen."], "totalSessions": ["Obiettivo settimanale", "Weekly goal", "Wochenziel"], "unavailable13": ["Funzione non disponibile. Riprova.", "Unavailable. Try again.", "Nicht verfügbar. Erneut versuchen."], "paused13": ["In pausa", "Paused", "Pausiert"], "gpsFix": ["GPS attivo", "GPS active", "GPS aktiv"], "resetGps": ["Scarta attività", "Discard activity", "Aktivität verwerfen"], "photoScan": ["Foto", "Photo", "Foto"], "per13": ["Dati solo su questo dispositivo", "Data only on this device", "Daten nur auf diesem Gerät"], "optional13": ["Facoltativo", "Optional", "Optional"], "notes13": ["Note della scheda", "Plan notes", "Notizen zum Plan"], "sample13": ["Modello modificabile", "Editable template", "Anpassbare Vorlage"], "go13": ["Avvia seduta", "Start session", "Einheit starten"], "seconds13": ["secondi", "seconds", "Sekunden"], "maxTime": ["MAX a tempo", "Timed MAX", "MAX auf Zeit"], "splitNote": ["Per cambiare seduta, inserisci una riga “Giorno B” sopra l’esercizio.", "For a new session, insert “Day B” above the exercise.", "Für eine neue Einheit „Tag B“ über der Übung einfügen."], "status13": ["In lettura…", "Reading…", "Wird gelesen…"], "libraryBtn": ["Scegli dalla libreria", "Choose from library", "Aus Katalog wählen"], "barbell13": ["Forza", "Strength", "Kraft"], "count13": ["Sessioni completate", "Completed sessions", "Abgeschlossene Einheiten"], "write13": ["Testo della scheda", "Plan text", "Plantext"], "saves13": ["Registra attività", "Save activity", "Aktivität speichern"], "gpsIntro": ["Corsa, camminata o bici", "Run, walk or ride", "Laufen, Gehen oder Radfahren"], "manual13": ["Tempo (min)", "Time (min)", "Zeit (Min)"], "nextTime13": ["Riprendi attività", "Resume activity", "Aktivität fortsetzen"], "customDays": ["Quante volte a settimana?", "How often per week?", "Wie oft pro Woche?"], "cache13": ["Se è disponibile un aggiornamento, chiudi e riapri dopo aver salvato.", "If an update is available, close and reopen after saving.", "Falls ein Update verfügbar ist, nach dem Speichern schließen und neu öffnen."], "askWeek": ["Conferma i gruppi di settimane prima di salvare.", "Confirm week groups before saving.", "Wochengruppen vor dem Speichern bestätigen."], "back13": ["Indietro", "Back", "Zurück"], "ask13": ["Chiedi a TESAURON", "Ask TESAURON", "TESAURON fragen"], "talkIntro": ["Ciao! Cosa vuoi fare nell’app? Scrivi una domanda o scegli un esempio.", "Hi! What do you want to do in the app? Type your question or choose an example.", "Hallo! Was möchtest du in der App tun? Stell eine Frage oder wähle ein Beispiel."], "talkLocal": ["Guida locale, non ChatGPT. Risponde sull’uso dell’app. La conversazione si cancella quando chiudi la guida.", "Local help, not ChatGPT. For app questions only. Chat clears when you close the guide.", "Lokale Hilfe, kein ChatGPT. Nur für Fragen zur App. Der Chat wird beim Schließen gelöscht."], "question13": ["Scrivi una domanda…", "Ask a question…", "Stelle eine Frage…"], "unknown13": ["Non ho capito quale funzione cerchi. Prova con «salvare un allenamento», «foto scheda» o «corsa GPS».", "I’m not sure which feature you mean. Try “save workout”, “scan plan” or “GPS run”.", "Welche Funktion meinst du? Probiere „Training speichern“, „Plan scannen“ oder „GPS-Lauf“."], "moreHelp": ["Altre domande", "More questions", "Weitere Fragen"], "clearHelp": ["Pulisci chat", "Clear chat", "Chat leeren"], "qStart": ["Come inizio?", "How do I start?", "Wie fange ich an?"], "aStart": ["Hai già una scheda? Apri lo scanner. Altrimenti scegli una scheda pronta, controlla gli esercizi e tocca Avvia seduta. Puoi cambiare i valori prima di spuntarli.", "Already have a plan? Use the scanner. Otherwise pick a template, review the exercises and start a session. Edit the values before ticking the boxes.", "Du hast schon einen Plan? Nutze den Scanner. Sonst Vorlage wählen, Übungen prüfen und Einheit starten. Werte vor dem Abhaken ändern."], "qScan": ["Come carico la foto della scheda?", "How do I scan a plan?", "Wie scanne ich meinen Plan?"], "aScan": ["Apri Scansiona scheda e scegli la foto. Ritaglia la tabella e premi Leggi foto. Controlla ogni riga e le colonne, correggi il testo, spunta la conferma e salva. La foto non finisce nel diario.", "Open Scan plan and choose an image. Crop the table and tap Read photo. Check each line and column, edit text, tick the confirmation and save. The photo is not stored in the journal.", "Plan scannen öffnen und Bild auswählen. Tabelle zuschneiden, Foto lesen, Zeilen und Spalten prüfen, Text berichtigen und bestätigen. Das Foto wird nicht im Tagebuch gespeichert."], "qWeek": ["Come cambio settimana?", "How do I change weeks?", "Wie wechsle ich die Woche?"], "aWeek": ["Apri una scheda con più settimane. Seleziona la settimana in alto e poi il giorno. Per le colonne alternate usa Modifica e indica per esempio 1,3,5 / 2,4,6. Controlla anche le righe valide per tutte le settimane.", "Open a multi-week plan. Pick the week at the top, then the day. For alternating columns use Edit and enter e.g. 1,3,5 / 2,4,6. Check shared rows too.", "Öffne einen mehrwöchigen Plan. Wähle oben Woche und Tag. Für wechselnde Spalten unter Bearbeiten z. B. 1,3,5 / 2,4,6 eingeben. Gemeinsame Zeilen prüfen."], "qGps": ["Se chiudo l’app mentre corro?", "What if I close the app on a run?", "Was passiert beim Schließen während des Laufs?"], "aGps": ["Avvia il GPS all’aperto e autorizza la posizione. Lascia l’app visibile. Se cambi app o blocchi lo schermo, la misura si interrompe. Riapri e riprendi dalla bozza: il tratto mancante non viene stimato.", "Start GPS outside and allow location. Keep the app visible. Switching apps or locking pauses the session. Reopen to resume from the draft. Missing stretches are not estimated.", "GPS draußen starten, Standort erlauben und App sichtbar lassen. Bei App-Wechsel oder Sperre pausiert die Messung. Beim Öffnen Entwurf fortsetzen. Fehlende Strecken werden nicht geschätzt."], "qSave": ["Come salvo l’allenamento?", "How do I save a workout?", "Wie speichere ich mein Training?"], "aSave": ["Inserisci il carico (0 se non lo usi) e le ripetizioni o i secondi. Spunta le serie fatte e premi Termina: solo quelle spuntate vanno nello Storico. Salva scheda crea invece un modello riutilizzabile.", "Enter weight (0 for none) and reps or seconds. Tick completed sets and tap Finish. Only ticked sets go into History. Save plan creates a reusable template instead.", "Gewicht (sonst 0) und Wiederholungen oder Sekunden eintragen. Sätze abhaken und beenden. Nur markierte Sätze kommen in den Verlauf. Plan speichern erstellt eine Vorlage."], "qBackup": ["Come salvo i dati se cambio telefono?", "How do I switch phones?", "Wie wechsle ich das Handy?"], "aBackup": ["Nelle impostazioni esporta un backup e tienilo privato. Sul nuovo telefono scegli Ripristina e seleziona il file: sostituirà il diario presente. Prima termina le attività. La bozza non è inclusa.", "Export a backup from Settings and keep it private. On your new phone choose Restore and select the file: it replaces the current journal. Finish any open sessions first. Drafts are excluded.", "In Einstellungen Sicherung exportieren und privat aufbewahren. Am neuen Handy wiederherstellen. Das ersetzt das dortige Tagebuch. Erst Einheiten beenden. Entwürfe sind nicht enthalten."], "qLibrary": ["Come aggiungo o cambio un esercizio?", "How do I add or swap an exercise?", "Wie füge ich eine Übung hinzu oder tausche sie?"], "aLibrary": ["In Allenamento tocca Libreria, cerca un nome o scegli un gruppo e premi Aggiungi. Se manca usa Crea esercizio. Per cambiarlo solo in questa seduta usa Sostituisci sulla sua riga.", "In Training open Library, search by name or group and tap Add. Use Custom if missing. To change one just for this session, tap Replace on its row.", "Im Training Katalog öffnen, nach Name oder Gruppe suchen und hinzufügen. Sonst eigene Übung erstellen. Zum Tauschen nur für diese Einheit auf Ersetzen tippen."], "qTimer": ["Come imposto il recupero?", "How do I set rest time?", "Wie stelle ich die Pause ein?"], "aTimer": ["In Impostazioni imposta i secondi e salva. Se hai indicato una pausa nella scheda, viene usata quella. Tocca Recupero sotto l’esercizio per avviare il timer. Puoi attivare l’avvio automatico nel profilo.", "Set rest seconds in Settings and save. A rest specified in the plan takes priority. Tap Rest under the exercise to open the timer. Enable automatic start in your profile.", "Pausenzeit in Einstellungen speichern. Eine Planpause hat Vorrang. Pause unter der Übung öffnet den Timer. Automatik im Profil aktivieren."], "qEdit": ["Come creo la mia scheda?", "How do I make my own plan?", "Wie erstelle ich meinen Plan?"], "aEdit": ["Scegli Crea da zero. Scrivi un titolo, poi un giorno per riga e sotto gli esercizi, ad esempio Squat 3x8. Nel riepilogo verifica le colonne e conferma. Per una riga senza valore usa un trattino nella colonna vuota.", "Choose Build from scratch. Add a title, then one day heading per session and exercises below, like Squat 3x8. Check the columns and confirm. Use a dash for a blank target.", "Selbst erstellen wählen. Titel, pro Einheit eine Tagesüberschrift und darunter Übungen wie Squat 3x8 eintragen. Spalten prüfen und bestätigen. Fehlende Werte mit Strich kennzeichnen."], "qLang": ["Come cambio lingua o unità?", "How do I change language or units?", "Wie wechsle ich Sprache oder Einheit?"], "aLang": ["In Impostazioni scegli italiano, inglese o tedesco. Per kg o lb cambia unità e salva. I numeri vecchi non vengono convertiti.", "In Settings select Italian, English or German. Set kg or lb and save. Old values aren’t converted.", "In Einstellungen Italienisch, Englisch oder Deutsch wählen. kg oder lb wählen und speichern. Alte Werte werden nicht umgerechnet."], "qProfile": ["Come personalizzo la Home?", "How do I personalize Home?", "Wie passe ich die Startseite an?"], "aProfile": ["Scegli un soprannome e il tuo obiettivo settimanale. Il nome non è un account: su uno stesso profilo del browser il diario è condiviso.", "Choose a nickname and a weekly goal. The name is not an account. People sharing the same browser profile share one journal.", "Spitzname und Wochenziel wählen. Der Name ist kein Konto. Im selben Browserprofil nutzt ihr dasselbe Tagebuch."], "qInstall": ["Come la aggiungo alla Home?", "How do I install it?", "Wie installiere ich die App?"], "qHistory": ["Dove vedo gli allenamenti fatti?", "Where do I see my workouts?", "Wo finde ich meine Einheiten?"], "aHistory": ["Nello Storico apri il dettaglio di una sessione per vedere le serie completate. Per riusarla scegli Ripeti. Le attività GPS sono in cima allo Storico.", "In History expand a session to see checked sets. Tap Repeat to reuse it. GPS activities appear at the top.", "Im Verlauf eine Einheit für die abgehakten Sätze aufklappen. Mit Wiederholen neu starten. GPS-Aktivitäten stehen oben."], "qUpdate": ["Come aggiorno senza perdere i dati?", "How do I update without losing data?", "Wie aktualisiere ich ohne Datenverlust?"], "aUpdate": ["Esporta un backup e riapri la stessa app online dopo la pubblicazione. Non rimuovere l’icona e non cancellare i dati del browser. Verifica la versione in Impostazioni.", "Back up, then reopen the same app online after release. Don’t remove the icon or clear site data. Check the version in Settings.", "Sicherung exportieren, nach Veröffentlichung dieselbe App online öffnen. Symbol und Websitedaten behalten. Version in Einstellungen prüfen."], "qFree": ["Come avvio un allenamento libero?", "How can I start a free workout?", "Wie starte ich ein freies Training?"], "aFree": ["Apri Allenamento, scrivi il nome e aggiungi un esercizio. Se vedi una bozza, riprendila o scartala solo se non ti serve. Inserisci le tue serie e spunta quelle fatte.", "Open Workout, enter the name and add an exercise. Resume any draft or discard it only if you don’t need it. Enter sets and tick completed ones.", "Training öffnen, Namen eingeben und Übung hinzufügen. Entwurf fortsetzen oder nur bei Bedarf verwerfen. Sätze eintragen und abhaken."], "qMistake": ["Lo scanner ha sbagliato, come correggo?", "How do I fix a scan?", "Wie korrigiere ich einen Scan?"], "aMistake": ["Prima di confermare, correggi il testo sopra l’anteprima. Se mancano righe, aggiungile. Se è poco leggibile, prova una foto dritta senza riflessi. Su una scheda salvata apri Modifica.", "Correct text above the preview before confirming. Add any missing lines. Try a straight photo without glare or use Edit on a saved plan.", "Text über der Vorschau vor der Bestätigung korrigieren. Fehlende Zeilen ergänzen. Ein gerades Foto ohne Spiegelungen versuchen. Für gespeicherte Pläne Bearbeiten nutzen."], "qHelp": ["Quali domande posso fare?", "What can I ask?", "Was kann ich fragen?"], "moreAsk": ["Quale passaggio ti serve?", "Which step do you need?", "Welchen Schritt brauchst du?"], "aHelp": ["Ti guido tra le funzioni del diario. Posso spiegarti un passaggio o aprire una schermata, ma non modifico i dati per te e non do consigli medici.", "I can guide you through the journal or open a screen. I don’t change your data or give medical advice.", "Ich erkläre das Tagebuch oder öffne eine Ansicht. Ich ändere keine Daten und gebe keinen medizinischen Rat."], "aOff": ["Posso aiutarti a usare l’app, non a scegliere carichi, diete o trattamenti. Vuoi sapere come registrare un esercizio?", "I help with the app, not weights, diets or treatments. Want to learn to log an exercise?", "Ich helfe bei der Nutzung, nicht bei Gewichten, Ernährung oder Behandlung. Möchtest du eine Übung erfassen?"], "s13Walk": ["Camminata", "Walk", "Gehen"], "s13Run": ["Corsa", "Run", "Laufen"], "s13Ride": ["Bici", "Bike", "Rad"], "s13save": ["Salva", "Save", "Speichern"], "s13error": ["Controlla i valori inseriti.", "Check your values.", "Eingaben prüfen."], "s13update": ["Aggiornamento disponibile. Salva e riapri l’app.", "Update available. Save and reopen the app.", "Update verfügbar. Speichern und App neu öffnen."], "topEdge13": ["Bordo superiore", "Top edge", "Oberer Rand"], "bottomEdge13": ["Bordo inferiore", "Bottom edge", "Unterer Rand"], "diaries13": ["Cambia diario", "Switch journal", "Tagebuch wechseln"], "mainDiary13": ["Diario principale", "Main journal", "Haupttagebuch"], "diary13": ["Diario", "Journal", "Tagebuch"], "addDiary13": ["Crea un diario separato", "Create a separate journal", "Eigenes Tagebuch erstellen"], "diaryPrivacy": ["Per chi condivide il telefono. Diari separati ma senza password: chi usa questo browser può aprirli. Ogni backup contiene solo il diario attivo.", "For a shared phone. Separate journals, no passwords: anyone using this browser can open them. Each backup only includes the active journal.", "Für ein geteiltes Handy. Getrennte Tagebücher ohne Passwort. Wer diesen Browser nutzt, kann sie öffnen. Eine Sicherung enthält nur das aktive Tagebuch."], "switchBlocked": ["Prima termina o scarta l’attività in corso. Il diario non è cambiato.", "Finish or discard the current session first. Journal unchanged.", "Zuerst laufende Einheit beenden oder verwerfen. Tagebuch unverändert."], "unique13": ["Scegli un nome diverso per questo diario.", "Choose a unique journal name.", "Anderen Namen wählen."], "pinToHome13": ["Mostra questa scheda nella Home", "Show this plan on Home", "Plan auf Startseite zeigen"], "noAuto13": ["La foto non viene salvata. Controlla la scheda prima di usarla.", "The photo is not saved. Check the plan before use.", "Das Foto wird nicht gespeichert. Plan vor Nutzung kontrollieren."], "qDiary": ["Posso usare due diari sullo stesso telefono?", "Can I have two journals on one phone?", "Zwei Tagebücher auf einem Handy?"], "aDiary": ["Sì. Apri Altro, poi Cambia diario. Scegli un nome diverso e crea il diario. Non è protetto da password: per dati riservati usa dispositivi o profili del browser differenti.", "Open More, then Switch journal. Choose a different name and create it. Journals aren’t password protected. Use different devices or browser profiles for privacy.", "Unter Mehr auf Tagebuch wechseln tippen und einen anderen Namen wählen. Es gibt keinen Passwortschutz. Für private Daten getrennte Geräte oder Browserprofile verwenden."], "openPlan13": ["Apri la mia scheda", "Open my plan", "Meinen Plan öffnen"]};Object.assign(strings,dict);const keys13=Object.keys(dict),catalog13=[[["Panca piana", "Bench press", "Bankdrücken"], "chest", ["Spingi e torna lentamente, con i polsi in linea.", "Press and return slowly, keeping wrists straight.", "Drücke und kehre langsam zurück, Handgelenke gerade."]], [["Panca inclinata", "Incline press", "Schrägbankdrücken"], "chest", ["Spingi e torna lentamente, con i polsi in linea.", "Press and return slowly, keeping wrists straight.", "Drücke und kehre langsam zurück, Handgelenke gerade."]], [["Panca con manubri", "Dumbbell press", "Kurzhantelbankdrücken"], "chest", ["Spingi e torna lentamente, con i polsi in linea.", "Press and return slowly, keeping wrists straight.", "Drücke und kehre langsam zurück, Handgelenke gerade."]], [["Chest press", "Chest press", "Brustpresse"], "chest", ["Spingi e torna lentamente, con i polsi in linea.", "Press and return slowly, keeping wrists straight.", "Drücke und kehre langsam zurück, Handgelenke gerade."]], [["Piegamenti a terra", "Push-up", "Liegestütz"], "chest", ["Spingi e torna lentamente, con i polsi in linea.", "Press and return slowly, keeping wrists straight.", "Drücke und kehre langsam zurück, Handgelenke gerade."]], [["Piegamenti al muro", "Wall push-up", "Wandliegestütz"], "chest", ["Spingi e torna lentamente, con i polsi in linea.", "Press and return slowly, keeping wrists straight.", "Drücke und kehre langsam zurück, Handgelenke gerade."]], [["Piegamenti inclinati", "Incline push-up", "Erhöhter Liegestütz"], "chest", ["Spingi e torna lentamente, con i polsi in linea.", "Press and return slowly, keeping wrists straight.", "Drücke und kehre langsam zurück, Handgelenke gerade."]], [["Panca a terra", "Floor press", "Bodendrücken"], "chest", ["Spingi e torna lentamente, con i polsi in linea.", "Press and return slowly, keeping wrists straight.", "Drücke und kehre langsam zurück, Handgelenke gerade."]], [["Croci ai cavi", "Cable fly", "Kabel-Flys"], "chest", ["Avvicina le braccia con i gomiti leggermente piegati, poi riapri con controllo.", "Bring arms together with soft elbows, then open slowly.", "Arme mit leicht gebeugten Ellbogen zusammenführen, langsam öffnen."]], [["Croci con manubri", "Dumbbell fly", "Kurzhantel-Flys"], "chest", ["Avvicina le braccia con i gomiti leggermente piegati, poi riapri con controllo.", "Bring arms together with soft elbows, then open slowly.", "Arme mit leicht gebeugten Ellbogen zusammenführen, langsam öffnen."]], [["Pec deck", "Pec deck", "Butterfly"], "chest", ["Avvicina le braccia con i gomiti leggermente piegati, poi riapri con controllo.", "Bring arms together with soft elbows, then open slowly.", "Arme mit leicht gebeugten Ellbogen zusammenführen, langsam öffnen."]], [["Rematore con manubrio", "One-arm dumbbell row", "Einarmiges Rudern"], "back", ["Tira i gomiti indietro verso il busto, senza slancio. Rilascia lentamente.", "Draw elbows back towards your torso without swinging. Release slowly.", "Ellbogen ohne Schwung zum Rumpf ziehen, langsam nachgeben."]], [["Pulley basso", "Seated cable row", "Kabelrudern"], "back", ["Tira i gomiti indietro verso il busto, senza slancio. Rilascia lentamente.", "Draw elbows back towards your torso without swinging. Release slowly.", "Ellbogen ohne Schwung zum Rumpf ziehen, langsam nachgeben."]], [["Rematore alla macchina", "Machine row", "Rudermaschine"], "back", ["Tira i gomiti indietro verso il busto, senza slancio. Rilascia lentamente.", "Draw elbows back towards your torso without swinging. Release slowly.", "Ellbogen ohne Schwung zum Rumpf ziehen, langsam nachgeben."]], [["Rematore con elastico", "Band row", "Rudern mit Band"], "back", ["Tira i gomiti indietro verso il busto, senza slancio. Rilascia lentamente.", "Draw elbows back towards your torso without swinging. Release slowly.", "Ellbogen ohne Schwung zum Rumpf ziehen, langsam nachgeben."]], [["Rematore con bilanciere", "Barbell row", "Langhantelrudern"], "back", ["Tira i gomiti indietro verso il busto, senza slancio. Rilascia lentamente.", "Draw elbows back towards your torso without swinging. Release slowly.", "Ellbogen ohne Schwung zum Rumpf ziehen, langsam nachgeben."]], [["Rematore su panca", "Chest-supported row", "Brustgestütztes Rudern"], "back", ["Tira i gomiti indietro verso il busto, senza slancio. Rilascia lentamente.", "Draw elbows back towards your torso without swinging. Release slowly.", "Ellbogen ohne Schwung zum Rumpf ziehen, langsam nachgeben."]], [["T-bar row", "T-bar row", "T-Bar-Rudern"], "back", ["Tira i gomiti indietro verso il busto, senza slancio. Rilascia lentamente.", "Draw elbows back towards your torso without swinging. Release slowly.", "Ellbogen ohne Schwung zum Rumpf ziehen, langsam nachgeben."]], [["Lat machine", "Lat pulldown", "Latzug"], "back", ["Porta i gomiti verso i fianchi e controlla il ritorno, senza oscillare.", "Drive elbows towards your sides and control the return without swinging.", "Ellbogen zu den Flanken führen, ohne Schwung zurückkehren."]], [["Lat machine neutra", "Neutral pulldown", "Neutraler Latzug"], "back", ["Porta i gomiti verso i fianchi e controlla il ritorno, senza oscillare.", "Drive elbows towards your sides and control the return without swinging.", "Ellbogen zu den Flanken führen, ohne Schwung zurückkehren."]], [["Trazioni assistite", "Assisted pull-up", "Unterstützte Klimmzüge"], "back", ["Porta i gomiti verso i fianchi e controlla il ritorno, senza oscillare.", "Drive elbows towards your sides and control the return without swinging.", "Ellbogen zu den Flanken führen, ohne Schwung zurückkehren."]], [["Trazioni alla sbarra", "Pull-up", "Klimmzüge"], "back", ["Porta i gomiti verso i fianchi e controlla il ritorno, senza oscillare.", "Drive elbows towards your sides and control the return without swinging.", "Ellbogen zu den Flanken führen, ohne Schwung zurückkehren."]], [["Trazioni supine", "Chin-up", "Klimmzüge im Untergriff"], "back", ["Porta i gomiti verso i fianchi e controlla il ritorno, senza oscillare.", "Drive elbows towards your sides and control the return without swinging.", "Ellbogen zu den Flanken führen, ohne Schwung zurückkehren."]], [["Lat con elastico", "Band pulldown", "Latzug mit Band"], "back", ["Porta i gomiti verso i fianchi e controlla il ritorno, senza oscillare.", "Drive elbows towards your sides and control the return without swinging.", "Ellbogen zu den Flanken führen, ohne Schwung zurückkehren."]], [["Spinte da seduto", "Seated shoulder press", "Schulterdrücken sitzend"], "shoulders", ["Spingi verso l’alto senza inarcare la schiena. Torna con controllo.", "Press overhead without arching your back. Lower slowly.", "Ohne Hohlkreuz nach oben drücken. Kontrolliert senken."]], [["Shoulder press", "Machine shoulder press", "Schulterpresse"], "shoulders", ["Spingi verso l’alto senza inarcare la schiena. Torna con controllo.", "Press overhead without arching your back. Lower slowly.", "Ohne Hohlkreuz nach oben drücken. Kontrolliert senken."]], [["Military press", "Overhead press", "Schulterdrücken mit Langhantel"], "shoulders", ["Spingi verso l’alto senza inarcare la schiena. Torna con controllo.", "Press overhead without arching your back. Lower slowly.", "Ohne Hohlkreuz nach oben drücken. Kontrolliert senken."]], [["Spinte con elastico", "Band shoulder press", "Schulterdrücken mit Band"], "shoulders", ["Spingi verso l’alto senza inarcare la schiena. Torna con controllo.", "Press overhead without arching your back. Lower slowly.", "Ohne Hohlkreuz nach oben drücken. Kontrolliert senken."]], [["Alzate laterali", "Lateral raise", "Seitheben"], "shoulders", ["Solleva le braccia senza slancio, spalle rilassate. Ritorna lentamente.", "Lift arms without swinging, shoulders relaxed. Lower slowly.", "Arme ohne Schwung anheben, Schultern locker. Langsam senken."]], [["Alzate frontali", "Front raise", "Frontheben"], "shoulders", ["Solleva le braccia senza slancio, spalle rilassate. Ritorna lentamente.", "Lift arms without swinging, shoulders relaxed. Lower slowly.", "Arme ohne Schwung anheben, Schultern locker. Langsam senken."]], [["Alzate al cavo", "Cable lateral raise", "Seitheben am Kabel"], "shoulders", ["Solleva le braccia senza slancio, spalle rilassate. Ritorna lentamente.", "Lift arms without swinging, shoulders relaxed. Lower slowly.", "Arme ohne Schwung anheben, Schultern locker. Langsam senken."]], [["Alzate con elastico", "Band lateral raise", "Seitheben mit Band"], "shoulders", ["Solleva le braccia senza slancio, spalle rilassate. Ritorna lentamente.", "Lift arms without swinging, shoulders relaxed. Lower slowly.", "Arme ohne Schwung anheben, Schultern locker. Langsam senken."]], [["Alzate posteriori", "Rear delt fly", "Vorgebeugtes Seitheben"], "shoulders", ["Solleva le braccia senza slancio, spalle rilassate. Ritorna lentamente.", "Lift arms without swinging, shoulders relaxed. Lower slowly.", "Arme ohne Schwung anheben, Schultern locker. Langsam senken."]], [["Reverse pec deck", "Reverse pec deck", "Butterfly rückwärts"], "shoulders", ["Solleva le braccia senza slancio, spalle rilassate. Ritorna lentamente.", "Lift arms without swinging, shoulders relaxed. Lower slowly.", "Arme ohne Schwung anheben, Schultern locker. Langsam senken."]], [["Curl manubri", "Dumbbell curl", "Kurzhantelcurl"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Curl a martello", "Hammer curl", "Hammercurl"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Curl bilanciere", "Barbell curl", "Langhantelcurl"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Curl al cavo", "Cable curl", "Kabelcurl"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Curl con elastico", "Band curl", "Bizepscurl mit Band"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Curl su panca inclinata", "Incline curl", "Schrägbankcurl"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Curl concentrato", "Concentration curl", "Konzentrationscurl"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Curl Scott", "Preacher curl", "Scottcurl"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Curl inverso", "Reverse curl", "Reverse Curl"], "biceps", ["Fletti i gomiti mantenendoli fermi. Abbassa lentamente, senza dondolare.", "Bend your elbows without moving them forward. Lower slowly, no swinging.", "Ellbogen ruhig halten und beugen. Ohne Schwung langsam senken."]], [["Pushdown con corda", "Rope pushdown", "Trizepsdrücken am Seil"], "triceps", ["Tieni ferme le braccia, estendi i gomiti e torna senza scatti.", "Keep upper arms still, straighten elbows and return smoothly.", "Oberarme ruhig halten, Ellbogen strecken und ruhig zurückführen."]], [["Pushdown con barra", "Bar pushdown", "Trizepsdrücken an der Stange"], "triceps", ["Tieni ferme le braccia, estendi i gomiti e torna senza scatti.", "Keep upper arms still, straighten elbows and return smoothly.", "Oberarme ruhig halten, Ellbogen strecken und ruhig zurückführen."]], [["Pushdown singolo", "Single arm pushdown", "Einarmiges Trizepsdrücken"], "triceps", ["Tieni ferme le braccia, estendi i gomiti e torna senza scatti.", "Keep upper arms still, straighten elbows and return smoothly.", "Oberarme ruhig halten, Ellbogen strecken und ruhig zurückführen."]], [["Estensioni sopra la testa", "Overhead extension", "Überkopfstrecken"], "triceps", ["Tieni ferme le braccia, estendi i gomiti e torna senza scatti.", "Keep upper arms still, straighten elbows and return smoothly.", "Oberarme ruhig halten, Ellbogen strecken und ruhig zurückführen."]], [["Estensioni con elastico", "Band extension", "Trizepsstrecken mit Band"], "triceps", ["Tieni ferme le braccia, estendi i gomiti e torna senza scatti.", "Keep upper arms still, straighten elbows and return smoothly.", "Oberarme ruhig halten, Ellbogen strecken und ruhig zurückführen."]], [["Kickback manubri", "Dumbbell kickback", "Kurzhantel-Kickback"], "triceps", ["Tieni ferme le braccia, estendi i gomiti e torna senza scatti.", "Keep upper arms still, straighten elbows and return smoothly.", "Oberarme ruhig halten, Ellbogen strecken und ruhig zurückführen."]], [["French press", "Lying triceps extension", "Trizepsstrecken im Liegen"], "triceps", ["Tieni ferme le braccia, estendi i gomiti e torna senza scatti.", "Keep upper arms still, straighten elbows and return smoothly.", "Oberarme ruhig halten, Ellbogen strecken und ruhig zurückführen."]], [["Squat libero", "Bodyweight squat", "Kniebeuge ohne Gewicht"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Squat alla sedia", "Chair squat", "Kniebeuge zum Stuhl"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Goblet squat", "Goblet squat", "Goblet-Kniebeuge"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Squat con bilanciere", "Barbell squat", "Kniebeuge mit Langhantel"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Squat frontale", "Front squat", "Frontkniebeuge"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Hack squat", "Hack squat", "Hackenschmidt-Kniebeuge"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Leg press", "Leg press", "Beinpresse"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Pressa singola", "Single-leg press", "Einbeinige Beinpresse"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Squat al multipower", "Smith squat", "Kniebeuge an der Multipresse"], "legs", ["Piega anche e ginocchia, piedi stabili; distendi senza bloccare le ginocchia.", "Bend hips and knees with steady feet, then extend without locking knees.", "Hüften und Knie beugen, Füße stabil halten. Knie nicht durchdrücken."]], [["Affondo indietro", "Reverse lunge", "Ausfallschritt rückwärts"], "legs", ["Stabilizza il piede di appoggio. Scendi in controllo e risali senza perdere l’equilibrio.", "Plant your supporting foot. Lower and rise smoothly, keeping balance.", "Standfuß stabil halten. Kontrolliert senken und wieder aufrichten."]], [["Affondi sul posto", "Split squat", "Statischer Ausfallschritt"], "legs", ["Stabilizza il piede di appoggio. Scendi in controllo e risali senza perdere l’equilibrio.", "Plant your supporting foot. Lower and rise smoothly, keeping balance.", "Standfuß stabil halten. Kontrolliert senken und wieder aufrichten."]], [["Step-up basso", "Low step-up", "Niedriger Step-up"], "legs", ["Stabilizza il piede di appoggio. Scendi in controllo e risali senza perdere l’equilibrio.", "Plant your supporting foot. Lower and rise smoothly, keeping balance.", "Standfuß stabil halten. Kontrolliert senken und wieder aufrichten."]], [["Affondo laterale", "Side lunge", "Seitlicher Ausfallschritt"], "legs", ["Stabilizza il piede di appoggio. Scendi in controllo e risali senza perdere l’equilibrio.", "Plant your supporting foot. Lower and rise smoothly, keeping balance.", "Standfuß stabil halten. Kontrolliert senken und wieder aufrichten."]], [["Affondi camminati", "Walking lunge", "Gehende Ausfallschritte"], "legs", ["Stabilizza il piede di appoggio. Scendi in controllo e risali senza perdere l’equilibrio.", "Plant your supporting foot. Lower and rise smoothly, keeping balance.", "Standfuß stabil halten. Kontrolliert senken und wieder aufrichten."]], [["Squat bulgaro", "Bulgarian split squat", "Bulgarische Kniebeuge"], "legs", ["Stabilizza il piede di appoggio. Scendi in controllo e risali senza perdere l’equilibrio.", "Plant your supporting foot. Lower and rise smoothly, keeping balance.", "Standfuß stabil halten. Kontrolliert senken und wieder aufrichten."]], [["Leg curl seduto", "Seated leg curl", "Beinbeugen sitzend"], "legs", ["Piega le ginocchia portando i talloni indietro. Torna senza slancio.", "Bend knees to draw heels back. Return without momentum.", "Knie beugen, Fersen nach hinten führen. Ohne Schwung zurück."]], [["Leg curl sdraiato", "Lying leg curl", "Beinbeugen liegend"], "legs", ["Piega le ginocchia portando i talloni indietro. Torna senza slancio.", "Bend knees to draw heels back. Return without momentum.", "Knie beugen, Fersen nach hinten führen. Ohne Schwung zurück."]], [["Leg curl in piedi", "Standing leg curl", "Beinbeugen stehend"], "legs", ["Piega le ginocchia portando i talloni indietro. Torna senza slancio.", "Bend knees to draw heels back. Return without momentum.", "Knie beugen, Fersen nach hinten führen. Ohne Schwung zurück."]], [["Leg extension", "Leg extension", "Beinstrecker"], "legs", ["Estendi le ginocchia mantenendo il bacino appoggiato. Controlla la discesa.", "Straighten knees with hips supported. Control the descent.", "Knie bei aufliegendem Becken strecken. Kontrolliert senken."]], [["Leg extension singola", "Single-leg extension", "Einbeiniges Beinstrecken"], "legs", ["Estendi le ginocchia mantenendo il bacino appoggiato. Controlla la discesa.", "Straighten knees with hips supported. Control the descent.", "Knie bei aufliegendem Becken strecken. Kontrolliert senken."]], [["Ponte glutei", "Glute bridge", "Beckenheben"], "glutes13", ["Spingi coi piedi, solleva il bacino senza inarcare la schiena e riabbassalo lentamente.", "Push through your feet. Raise hips without arching, then lower slowly.", "Füße aufstützen, Becken ohne Hohlkreuz anheben und langsam senken."]], [["Ponte con elastico", "Banded bridge", "Beckenheben mit Band"], "glutes13", ["Spingi coi piedi, solleva il bacino senza inarcare la schiena e riabbassalo lentamente.", "Push through your feet. Raise hips without arching, then lower slowly.", "Füße aufstützen, Becken ohne Hohlkreuz anheben und langsam senken."]], [["Hip thrust", "Hip thrust", "Hip Thrust"], "glutes13", ["Spingi coi piedi, solleva il bacino senza inarcare la schiena e riabbassalo lentamente.", "Push through your feet. Raise hips without arching, then lower slowly.", "Füße aufstützen, Becken ohne Hohlkreuz anheben und langsam senken."]], [["Hip thrust alla macchina", "Machine hip thrust", "Hip Thrust an der Maschine"], "glutes13", ["Spingi coi piedi, solleva il bacino senza inarcare la schiena e riabbassalo lentamente.", "Push through your feet. Raise hips without arching, then lower slowly.", "Füße aufstützen, Becken ohne Hohlkreuz anheben und langsam senken."]], [["Ponte a una gamba", "Single-leg bridge", "Einbeiniges Beckenheben"], "glutes13", ["Spingi coi piedi, solleva il bacino senza inarcare la schiena e riabbassalo lentamente.", "Push through your feet. Raise hips without arching, then lower slowly.", "Füße aufstützen, Becken ohne Hohlkreuz anheben und langsam senken."]], [["Stacco rumeno", "Romanian deadlift", "Rumänisches Kreuzheben"], "glutes13", ["Sposta indietro i fianchi mantenendo la schiena neutra. Ritorna in posizione eretta.", "Move hips back with a neutral spine, then stand tall.", "Hüfte nach hinten führen, Rücken neutral halten, dann aufrichten."]], [["Stacco rumeno con manubri", "Dumbbell hip hinge", "Kurzhantel-Kreuzheben rumänisch"], "glutes13", ["Sposta indietro i fianchi mantenendo la schiena neutra. Ritorna in posizione eretta.", "Move hips back with a neutral spine, then stand tall.", "Hüfte nach hinten führen, Rücken neutral halten, dann aufrichten."]], [["Hip hinge a corpo libero", "Bodyweight hip hinge", "Hüftbeuge ohne Gewicht"], "glutes13", ["Sposta indietro i fianchi mantenendo la schiena neutra. Ritorna in posizione eretta.", "Move hips back with a neutral spine, then stand tall.", "Hüfte nach hinten führen, Rücken neutral halten, dann aufrichten."]], [["Pull-through al cavo", "Cable pull-through", "Kabelzug durch die Beine"], "glutes13", ["Sposta indietro i fianchi mantenendo la schiena neutra. Ritorna in posizione eretta.", "Move hips back with a neutral spine, then stand tall.", "Hüfte nach hinten führen, Rücken neutral halten, dann aufrichten."]], [["Abductor machine", "Hip abduction machine", "Abduktorenmaschine"], "glutes13", ["Apri le gambe mantenendo fermo il bacino e ritorna con controllo.", "Move legs apart with pelvis still. Return under control.", "Beine bei ruhigem Becken öffnen. Kontrolliert zurückführen."]], [["Abduzione laterale", "Side-lying leg raise", "Seitliches Beinheben"], "glutes13", ["Apri le gambe mantenendo fermo il bacino e ritorna con controllo.", "Move legs apart with pelvis still. Return under control.", "Beine bei ruhigem Becken öffnen. Kontrolliert zurückführen."]], [["Passi con elastico", "Band side walk", "Seitwärtsschritte mit Band"], "glutes13", ["Apri le gambe mantenendo fermo il bacino e ritorna con controllo.", "Move legs apart with pelvis still. Return under control.", "Beine bei ruhigem Becken öffnen. Kontrolliert zurückführen."]], [["Crunch", "Crunch", "Crunch"], "abs", ["Avvicina le costole al bacino senza tirare la testa. Torna lentamente.", "Draw ribs towards pelvis without pulling on the head. Lower slowly.", "Rippen zum Becken führen, nicht am Kopf ziehen. Langsam zurück."]], [["Crunch al cavo", "Cable crunch", "Kabelcrunch"], "abs", ["Avvicina le costole al bacino senza tirare la testa. Torna lentamente.", "Draw ribs towards pelvis without pulling on the head. Lower slowly.", "Rippen zum Becken führen, nicht am Kopf ziehen. Langsam zurück."]], [["Crunch alla macchina", "Machine crunch", "Bauchmaschine"], "abs", ["Avvicina le costole al bacino senza tirare la testa. Torna lentamente.", "Draw ribs towards pelvis without pulling on the head. Lower slowly.", "Rippen zum Becken führen, nicht am Kopf ziehen. Langsam zurück."]], [["Crunch con gambe sollevate", "Legs-up crunch", "Crunch mit erhöhten Beinen"], "abs", ["Avvicina le costole al bacino senza tirare la testa. Torna lentamente.", "Draw ribs towards pelvis without pulling on the head. Lower slowly.", "Rippen zum Becken führen, nicht am Kopf ziehen. Langsam zurück."]], [["Dead bug", "Dead bug", "Käfer"], "abs", ["Tieni fermo il busto e muovi gli arti lentamente alternando i lati.", "Keep torso still. Move limbs slowly, alternating sides.", "Rumpf ruhig halten. Arme und Beine langsam im Wechsel bewegen."]], [["Bird dog", "Bird dog", "Vierfüßler diagonal"], "abs", ["Tieni fermo il busto e muovi gli arti lentamente alternando i lati.", "Keep torso still. Move limbs slowly, alternating sides.", "Rumpf ruhig halten. Arme und Beine langsam im Wechsel bewegen."]], [["Tocchi spalla", "Shoulder taps", "Schultertippen"], "abs", ["Tieni fermo il busto e muovi gli arti lentamente alternando i lati.", "Keep torso still. Move limbs slowly, alternating sides.", "Rumpf ruhig halten. Arme und Beine langsam im Wechsel bewegen."]], [["Marcia supina", "Supine march", "Marschieren in Rückenlage"], "abs", ["Tieni fermo il busto e muovi gli arti lentamente alternando i lati.", "Keep torso still. Move limbs slowly, alternating sides.", "Rumpf ruhig halten. Arme und Beine langsam im Wechsel bewegen."]], [["Calf raise in piedi", "Standing calf raise", "Wadenheben stehend"], "calves", ["Alza i talloni con un appoggio stabile. Riabbassali senza rimbalzi.", "Use stable support, lift heels and lower without bouncing.", "Mit sicherem Halt Fersen heben und ohne Federn senken."]], [["Calf raise seduto", "Seated calf raise", "Wadenheben sitzend"], "calves", ["Alza i talloni con un appoggio stabile. Riabbassali senza rimbalzi.", "Use stable support, lift heels and lower without bouncing.", "Mit sicherem Halt Fersen heben und ohne Federn senken."]], [["Calf raise singolo", "Single calf raise", "Einbeiniges Wadenheben"], "calves", ["Alza i talloni con un appoggio stabile. Riabbassali senza rimbalzi.", "Use stable support, lift heels and lower without bouncing.", "Mit sicherem Halt Fersen heben und ohne Federn senken."]], [["Calf alla pressa", "Leg press calf raise", "Wadenheben an der Beinpresse"], "calves", ["Alza i talloni con un appoggio stabile. Riabbassali senza rimbalzi.", "Use stable support, lift heels and lower without bouncing.", "Mit sicherem Halt Fersen heben und ohne Federn senken."]], [["Camminata", "Walking", "Gehen"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Corsa", "Running", "Laufen"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Tapis roulant", "Treadmill", "Laufband"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Ellittica", "Elliptical", "Crosstrainer"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Vogatore", "Rowing machine", "Rudergerät"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Bici all’aperto", "Outdoor cycling", "Radfahren im Freien"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Cyclette", "Stationary bike", "Ergometer"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Spinning", "Indoor cycling", "Spinning"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Nuoto", "Swimming", "Schwimmen"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]], [["Scale", "Stair climber", "Treppensteiger"], "cardio13", ["Segna i minuti effettivi. Distanza, dislivello e battito sono facoltativi.", "Log actual minutes. Distance, elevation and heart rate are optional.", "Minuten erfassen. Strecke, Höhenmeter und Puls sind optional."]]];
const A=(n)=>t(keys13[n-1]), loc=a=>a[languages.indexOf(lang)]||a[0], e=esc;
const actions={}, view=$('#view13'),pop=$('#pop13');
const glyphs={scan:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M2 12h20M8 8h8M8 16h6', gps:'M21 3 2 11l8 3 3 8Z', book:'M4 5h16v16H4zm4-3v6m8-6v6M4 11h16m-11 5h6',talk:'M4 4h16v13H9l-5 4zm4 5h8m-8 4h5',user:'M4 21a8 7 0 0 1 16 0M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0'};
const ico=k=>`<svg aria-hidden="true" width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${glyphs[k]}"/></svg>`;
const btn=(a,txt,cls='outline',val='')=>`<button type="button" class="${cls}" data-do13="${a}" data-val13="${e(val)}">${txt}</button>`;
const field13=(id,label,v='',attr='')=>`<label class="field"><span>${label}</span><input id="${id}" value="${e(v)}" ${attr}></label>`;
const option13=(v,label,sel)=>`<option value="${e(v)}" ${String(sel)===String(v)?'selected':''}>${e(label)}</option>`;
const info13=s=>`<p class="muted note13">${s}</p>`;
const nav13=(name,body,back='home')=>{
  pop.close();go('view13');
  window.scrollTo(0,0);view.innerHTML=`<div class="row between">${btn(back,'‹ '+t('back13'),'text-btn')}<small>TESAURON / 1.3</small></div><h1>${name}</h1>${body}`;
};
const modal13=(title,body)=>{
  pop.innerHTML=`<div class="dialog-head"><h2>${title}</h2><button class="x" type="button" data-do13="close" aria-label="${t('close')}">×</button></div>${body}`;
  if(!pop.open)pop.showModal();pop.scrollTop=0;
};
actions.close=()=>pop.close();
for(const id of ['home','plans','train','settings','history','progress','body'])actions[id]=()=>{pop.close();go(id)};
document.addEventListener('click',ev=>{
  const b=ev.target.closest('button[data-do13]');if(!b||b.disabled)return;
  const fn=actions[b.dataset.do13];if(fn)fn(b.dataset.val13,b);
});
const profile=()=>db.settings;
function commit13(fn){const snapshot=JSON.stringify(db);fn();if(save())return true;db=JSON.parse(snapshot);return false}
function stamp13(w){
  if(w.day13)return w.day13;
  let m=String(w.date).match(/^(\d+)\/(\d+)\/(\d{4})/);return m?[m[3],m[2].padStart(2,'0'),m[1].padStart(2,'0')].join('-'):String(w.date)
}
function mon13(){
  let d=new Date();d.setDate(d.getDate()-(d.getDay()+6)%7);
  return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')
}
const af13=()=>db.activities13||[];
const programs13=()=>[
  [A(32)+' · Full body',[[51,5,14,70,86],[61,6,23,71,87]]],
  ['Full body · '+A(14),[[56,3,18,65,28,82],[52,2,12,72,25,90]]],
  [A(15),[[50,4,14,70,87],[59,6,23,80,86]]],
  [A(33)+' / '+A(34),[[0,18,11,25,34,43],[53,65,68,72,91,82]]],
  ['Push / Pull / Legs',[[0,2,25,28,43],[18,11,17,34,35],[52,56,65,72,90]]],
  [A(35),[[70,59,80,71],[72,56,79,60]]],
  [A(16),[[94,96],[100],[99]]]
];
function home(){
  // Il programma viene riproposto in testa alla Home dopo il salvataggio.
  const resume=hasDraft();
  const fav=db.plans.find(p=>p.cycle13&&p.id13===profile().feature13)||db.plans.find(p=>p.cycle13);
  const cta=$('#home .start-cta');
  const label=cta.querySelector('span');
  if(label){
    label.textContent=resume?t('resumeWorkout'):fav?(t('openPlan13')+' →'):t('newWorkout');
    cta.onclick=()=>resume||!fav?go('train'):show(fav);
  }
  const s=profile(),goal=Math.min(7,Math.max(1,+s.goal13||3)),from=mon13();
  const total=db.workouts.filter(w=>stamp13(w)>=from&&stamp13(w)<=localDay()).length+af13().filter(w=>w.day>=from&&w.day<=localDay()).length;
  const name=typeof s.nick13==='string'?s.nick13.trim():'';
  const hello=$('#home h1');
  if(name)hello.innerHTML=`${A(5)},<br><em>${e(name)}</em>`;
  else if(hello.dataset.personal==='1')hello.innerHTML=`<span data-i18n="lead">${t('lead')}</span><br><span data-i18n="lead2">${t('lead2')}</span> <em data-i18n="accent">${t('accent')}</em>`;
  hello.dataset.personal=name?'1':'0';
  $('#home13').innerHTML=`<div class="weekly13"><div class="row between"><b>${A(17)}</b>${btn('profile',total+' / '+goal+' &nbsp; ›','text-btn')}</div><div class="ticks13">${Array.from({length:goal},(_,i)=>'<i class="'+(i<total?'hit':'')+'"></i>').join('')}</div></div>`;
  const fast=`<div class="tiles13">${btn('scan',ico('scan')+t('scan'),'outline')}${btn('gps',ico('gps')+(race?t('nextTime13'):A(116)),'outline')}${btn('plans',ico('book')+A(21),'outline')}${btn('help',ico('talk')+t('ask13'),'outline')}</div>`;
  $('#fast13').innerHTML=fast+(!s.setup13?btn('profile',ico('user')+A(4)+' →','text-btn wide'): '')+(!hasDraft()&&db.plans.some(p=>p.cycle13)?`<div class="panel row between"><div><small>${A(20)}</small><br><b>${e(db.plans.find(p=>p.cycle13).name)}</b></div>${btn('featured',t('open13'),'outline')}</div>`:'');
  $('#program13').innerHTML=`<div class="duo13">${btn('scan',ico('scan')+t('scan'),'primary')}${btn('write',t('new13'))}</div><div class="duo13">${btn('ready',A(24))}${btn('library',A(40))}</div>`;
  $('#live13').innerHTML=`<div class="duo13">${btn('library',t('libraryBtn'))}${btn('saveplan',A(51))}</div><details class="guide13"><summary>${A(25)}</summary>${info13(A(26)+' '+A(28)+' '+t('unitsTime'))}</details>`;
  $('#preferences13').innerHTML=`<div class="panel">${btn('profile',ico('user')+A(4),'outline wide')}${btn('help',ico('talk')+t('ask13'),'outline wide')}${info13(t('localData'))}${btn('check',A(71),'text-btn')}</div>`;
  gpsHistory();trend13();personal13();
}
actions.featured=()=>show(db.plans.find(p=>p.cycle13));
actions.profile=()=>{
  const s=profile();
  modal13(A(4),field13('nick13',A(3),s.nick13||'','maxlength="25" autocomplete="nickname"')+`<label class="field"><span>${A(8)}</span><select id="target13">${[1,2,3,4,5,6,7].map(n=>option13(n,n,s.goal13||3)).join('')}</select></label>
    <label class="field"><span>${A(6)}</span><select id="interest13">${[32,14,15,16].map(k=>option13(k,A(k),s.interest13||32)).join('')}</select></label>
    <label class="check13"><input type="checkbox" id="auto13" ${s.auto13?'checked':''}> ${A(13)}</label>
    ${info13(t('localData'))}${btn('saveProfile',A(10),'primary wide')}`);
};
actions.saveProfile=()=>{
  if(commit13(()=>Object.assign(profile(),{nick13:$('#nick13').value.trim(),goal13:+$('#target13').value,interest13:+$('#interest13').value,auto13:$('#auto13').checked,setup13:true}))){
    pop.close();go('home');toast(t('settingsSaved'));
  }
};
actions.ready=()=>{
  const i=[32,14,15,16].indexOf(profile().interest13),first=[0,1,2,6][i]||0;
  nav13(A(24),info13(A(27))+programs13().map(([name,days],n)=>[name,days,n]).sort((a,b)=>(b[2]===first)-(a[2]===first)).map(([name,days,n])=>`<div class="panel"><div class="row between"><b>${e(name)}</b>${btn('usePreset',t('open13'),'text-btn',n)}</div><small>${A(21)} · ${days.length}</small><p class="muted">${days.map(d=>e(loc(catalog13[d[0]][0]))).join(' · ')}</p></div>`).join(''),'plans');
};
actions.usePreset=n=>{
  const [name,days]=programs13()[n];
  let raw=days.map((ids,i)=>t('day13')+' '+String.fromCharCode(i+65)+'\n'+ids.map(k=>loc(catalog13[k][0])+' | '+(k>=94?'1x10 min':'2x8')).join('\n')).join('\n\n');
  show({name,cycle13:parse13(raw)},true)
};
function launch13(plan){
  pop.close();
  if(hasDraft()){planToStart=plan;$('#draftDialog').showModal()}else beginPlan(plan)
}
function findEx13(name){return catalog13.find(x=>x[0].some(n=>n.toLowerCase()===name.toLowerCase()))}
function exercise13(name,spec='1x1',rest=0){
  let match=new RegExp(setSpec13.source,'i').exec(spec);
  const entry=findEx13(name),data=match?match[2]:'',n=Math.min(40,+(match?.[1]||1));
  const seconds13=/min|sec|[′’'"”″]|\ds\b|MAX s\b/i.test(data)||/plank|isometr|unterarmstütz/i.test(name)&&/max/i.test(data);
  const secs=data.match(/^(\d+)\s*(min(?:.*)?|sec.*|s\b|['′’"])(?:\s*(\d+))?/i);
  const reps=seconds13&&secs?(/min|['′’]/i.test(secs[2])?+secs[1]*60+(+secs[3]||0):+secs[1]):data===String(parseInt(data))&&!seconds13?parseInt(data):0;
  return {name,muscle:entry?t(entry[1]):t('other'),seconds13,target13:spec,rest13:rest,
    sets:Array.from({length:n},()=>({weight:0,reps:reps||0,done:false}))}
}
function target(ex,i){
  const last=[...db.workouts].reverse().flatMap(w=>w.exercises).find(r=>r.name===ex.name);
  return `<div class="goal13">${ex.target13?'<strong>'+e(ex.target13)+'</strong>':''}${ex.rest13?' · '+t('rest')+' '+e(ex.rest13)+' s':''}${ex.seconds13?info13(t('unitsTime')):''}
  ${last?info13(A(56)+' · '+last.sets.map(s=>last.seconds13?fmt(s.reps)+' s':fmt(s.weight)+' '+unit()+' × '+fmt(s.reps)).join(' / ')):''}
  ${ex.guide13?info13(e(ex.guide13)):''}
  ${btn('library',A(44),'text-btn',i)}${btn('editEx',A(52),'text-btn',i)}</div>`
}
function rest(ex,auto){
  openTimer();if(+ex.rest13>=1&&+ex.rest13<=3600){timerLeft=Math.round(+ex.rest13);showTimer()}
  if(auto)$('#timerStart').click()
}
actions.editEx=i=>{
 const ex=current[i];
 modal13(A(52),field13('name13',t('exerciseName'),ex.name,'maxlength="100"')+field13('goaltext13',A(58),ex.target13||'','maxlength="90"')+field13('recover13',t('rest13'),ex.rest13||'','type="number" min="0" max="3600"')+`<label class="check13"><input id="sec13" type="checkbox" ${ex.seconds13?'checked':''}> ${t('paceSec')}</label>${btn('setEx',A(136),'primary wide',i)}`)
};
actions.setEx=i=>{
 let ex=current[i],name=$('#name13').value.trim(),rest=+$('#recover13').value;
 if(!name||!Number.isInteger(rest)||rest<0||rest>3600)return alert(t('invalid'));
 Object.assign(ex,{name,rest13:rest,target13:$('#goaltext13').value.trim(),seconds13:$('#sec13').checked});
 renderExercises();saveDraft();pop.close()
};
actions.library=(index='')=>{
 modal13(A(40),`<input type="search" id="filter13" aria-label="${A(41)}" placeholder="${A(41)}"><select id="muscle13" aria-label="${A(39)}">${option13('',A(39),'')}${[...new Set(catalog13.map(c=>c[1]))].map(k=>option13(k,t(k),'')).join('')}</select><div id="lib13"></div>${btn('custom',A(42),'outline wide')}`);
 function list(){
   const q=$('#filter13').value.trim().toLowerCase(),cat=$('#muscle13').value;
   $('#lib13').innerHTML=catalog13.map(([name,group,cue],i)=>(!cat||group===cat)&&name.some(n=>n.toLowerCase().includes(q))?`<div class="librow"><details><summary>${e(loc(name))}</summary>${info13(loc(cue))}</details>${btn('add13',index===''?t('add'):A(44),'text-btn',i+':'+index)}</div>`:'').join('')||info13(A(84))
 }
 $('#filter13').oninput=$('#muscle13').onchange=list;list()
};
actions.add13=key=>{
 const [k,index]=key.split(':'),[names,m,cue]=catalog13[k];let ex=exercise13(loc(names),'1xMAX');
 ex.guide13=loc(cue);ex.target13='';ex.seconds13=false;
 if(index!==''){ex.sets=current[index].sets.map(s=>({weight:0,reps:0,done:false}));current[index]=ex}else current.push(ex);
 pop.close();saveDraft();go('train');
};
actions.custom=()=>{pop.close();go('train');$('#addExercise').click()};
actions.saveplan=()=>{
 if(!current.length)return toast(t('needExercise'));
 const name=prompt(A(53),defaultTitle?'':$('#workoutName').value)?.trim();if(!name)return;
 let index=db.plans.findIndex(p=>p.name===name);
 if(index>=0&&(db.plans[index].cycle13||!confirm(A(54))))return toast(t('needName'));
 const p={name,exercises:current.map(ex=>({...ex,sets:ex.sets.map(s=>({...s,done:false}))}))};
 if(commit13(()=>{if(index<0)db.plans.push(p);else db.plans[index]=p}))toast(t('planSaved'));
};
actions.check=async()=>{
 if(!navigator.serviceWorker||!navigator.onLine)return toast(A(72));
 try{const r=await navigator.serviceWorker.getRegistration();if(!r)throw Error();await r.update();toast(t('cache13'))}catch{toast(A(72))}
};
function trend13(){
 const node=$('#trends13'); if(!node)return;
 let days=Object.create(null);for(const w of db.workouts)days[stamp13(w)]=(days[stamp13(w)]||0)+workoutVolume(w);
 const log=Object.entries(days).sort().slice(-7),max=Math.max(1,...log.map(x=>x[1]));
 node.innerHTML=log.length?`<div class="panel"><h2>${A(89)} · ${t('volume')}</h2>${log.map(([day,n])=>`<div class="trend13"><small>${e(day.slice(-5))}</small><i style="width:${100*n/max}%"></i><b>${fmt(n)} ${unit()}</b></div>`).join('')}</div>`:'';
}

let selected13=null,temp13=false,editing13=null;
function show(plan,temp=false){
  selected13=plan;temp13=temp;
  const p=plan.cycle13;
  const previous=[...db.workouts].reverse().find(w=>w.cycleKey13===plan.id13&&plan.id13!=null);
  const numbered=p.groups.flat().sort((x,y)=>x-y);
  let d=previous&&Number.isInteger(previous.cycleDay13)?(previous.cycleDay13+1)%p.days.length:0;
  let week=previous&&numbered.includes(previous.cycleWeek13)?previous.cycleWeek13:numbered[0];
  if(previous&&d===0)week=numbered[numbered.indexOf(week)+1]||week;
  nav13(e(plan.name),`<div class="row between"><b>${A(18)}</b><select id="weekPick13" aria-label="${A(18)}">${p.groups.flat().sort((a,b)=>a-b).map(n=>option13(n,A(18)+' '+n,week)).join('')}</select></div><div class="tabs13" id="dayPick13"></div><div id="rows13"></div><div class="duo13">${btn('modify',A(52))}${temp?btn('storeCycle',A(154)):btn('dropPlan',t('delete13b'))}</div>`,'plans');
  if(!temp)view.insertAdjacentHTML('beforeend',btn('pin13',t('pinToHome13'),'text-btn wide'));
  $('#weekPick13').value=String(week);
  const paint=()=>{
    const day=p.days[d],col=p.groups.findIndex(g=>g.includes(week)),rows=day.rows.filter(r=>r.targets[col]);
    $('#dayPick13').innerHTML=p.days.map((dd,i)=>btn('pickDay',e(dd.name),i===d?'primary':'outline',i)).join('');
    $('#rows13').innerHTML=`<div class="panel"><div class="row between"><strong>${e(day.name)}</strong><small>${countExercises(rows.length)}</small></div>
    ${p.rest?info13(t('rest')+' · '+p.rest+' s'):''}
    ${rows.map(r=>`<div class="librow"><b>${e(r.name)}</b><span>${e(r.targets[col])}${r.rest?' · '+r.rest+' s':''}</span></div>`).join('')||info13(t('sessionSkip'))}
    ${p.note?info13(e(p.note)):''}</div>${rows.length?btn('trainDay',t('go13'),'primary wide'):''}`;
    actions.trainDay=()=>{
      const exercises=rows.map(r=>exercise13(r.name,r.targets[col],r.rest||p.rest));
      if(plan.id13&&exercises.length)Object.assign(exercises[0],{cycleKey13:plan.id13,cycleDay13:d,cycleWeek13:week});
      launch13({name:plan.name+' · '+day.name+' · '+A(18)+' '+week,exercises});
    }
  };
  actions.pickDay=i=>{d=+i;paint()};
  $('#weekPick13').onchange=ev=>{week=Number(ev.target.value);paint()};paint();
}
actions.dropPlan=()=>{if(confirm(A(55))&&commit13(()=>{db.plans=db.plans.filter(p=>p!==selected13)}))go('plans')};
actions.storeCycle=()=>{
 const plan=selected13;
 if(commit13(()=>db.plans.push({...plan,id13:Date.now(),exercises:[]})))show(db.plans.at(-1))
};
actions.modify=()=>edit13(temp13?null:selected13,selected13);
actions.scan=()=>edit13(null,null,true);
actions.write=()=>edit13(null,null,false);
actions.blank13=name=>edit13(null,{name},false);
function edit13(orig=null,src=null,scan=false){
  editing13=orig;
  const p=src?.cycle13,guide=t('day13')+' A\nSquat | 3x8 | 3x10\nPlank | 2x20 s | 2x30 s\n\n'+t('day13')+' B\nCurl | 2x10 | 2x12';
  nav13(scan?t('scan'):src?.cycle13?A(52):t('new13'),`<div class="panel scan13">
    <div class="duo13">${btn('choosePhoto',ico('scan')+t('take'),scan?'primary':'outline')}${btn('chooseText',t('file13'))}</div>
    <input type="file" id="img13" accept="image/*" hidden><input type="file" id="file13" accept=".txt,text/plain" hidden>
    ${info13(t('localImg'))}
    <div id="area13" hidden><img id="image13" alt="${t('photoScan')}">
    ${info13(t('crop13'))}<label>${t('topEdge13')}<input id="lo13" aria-label="${t('topEdge13')}"  type="range" min="0" max="95" value="0"></label>
    <label>${t('bottomEdge13')}<input id="hi13" aria-label="${t('bottomEdge13')}"  type="range" min="5" max="100" value="100"></label>
    ${btn('read',t('read13'),'primary wide')}</div>
    <div role="status" id="readStatus13"></div>
  </div>
  <div class="row between"><h2>${t('review13')}</h2>${btn('focusText',t('manual'),'text-btn')}</div>
  ${field13('title13',t('planName'),src?.name||t('gymPlan'),'maxlength="70"')}
  ${field13('weeks13',t('weeks13'),p?.weekstring||'','maxlength="185" placeholder="1,3,5 / 2,4,6"')}
  <small>${t('weekHelp')}</small>
  ${field13('rest13',t('rest13'),p?.rest||'','type="number" step="1" min="0" max="3600" placeholder="'+Math.round(db.settings.restSeconds)+'"')}
  <label class="field"><span>${t('write13')}</span><textarea rows="9" spellcheck="false" autocorrect="off" id="raw13" placeholder="${e(guide)}" maxlength="24000">${e(p?.raw||'')}</textarea></label>
  <details class="guide13"><summary>${t('example13')}</summary>${info13(t('syntax13'))}<pre>${e(guide)}</pre>${info13(t('splitNote'))}</details>
  <label class="field"><span>${t('notes13')}</span><textarea id="note13" rows="2" maxlength="1000">${e(p?.note||'')}</textarea></label>
  <label class="check13"><input type="checkbox" id="copy13" ${p?.repeat?'checked':''}> ${t('copy13')}</label>
  <div id="preview13"></div><label class="check13"><input id="verified13" type="checkbox">${t('confirm13')}</label>
  ${btn('save13',A(51),'primary wide')}`,'plans');
  const image=$('#image13'),file=$('#img13'),textfile=$('#file13'),status=$('#readStatus13'),raw=$('#raw13');
  let photoURL='';
  const release=()=>{if(photoURL)URL.revokeObjectURL(photoURL);photoURL=''};
  const observer=new MutationObserver(()=>{if(!image.isConnected||!view.classList.contains('active')){release();observer.disconnect()}});
  observer.observe(view,{attributes:true,childList:true});
  file.onchange=async()=>{
    if(!file.files[0])return;
    release();image.src=photoURL=URL.createObjectURL(file.files[0]);file.value='';
    try{await image.decode();$('#area13').hidden=false;status.textContent='';crop13()}catch{status.textContent=t('noPhoto');$('#area13').hidden=true}
  };
  function crop13(){
    let lo=+$('#lo13').value,hi=+$('#hi13').value;
    image.style.clipPath=`inset(${lo}% 0 ${100-hi}% 0)`;$('#read13Btn').disabled=hi-lo<5;
  }
  $('#lo13').oninput=$('#hi13').oninput=crop13;
  function accept13(text){
    const r=inspectHeader13(text);
    $('#weeks13').value=r.weeks;$('#rest13').value=r.rest;$('#note13').value=r.notes;raw.value=r.raw;
    $('#copy13').checked=false;review13();raw.scrollIntoView({block:'center'});
  }
  textfile.onchange=async()=>{
    const f=textfile.files[0];if(!f)return;
    try{if(f.size>24000)throw Error();const txt=await f.text();if(raw.value&&!confirm(t('confirmD')))return;accept13(txt);status.textContent=''}catch{status.textContent=t('invalid')}
    textfile.value=''
  };
  actions.chooseText=()=>textfile.click();actions.choosePhoto=()=>file.click();
  actions.focusText=()=>raw.focus();
  const readButton=view.querySelector('[data-do13="read"]');readButton.id='read13Btn';
  actions.read=async()=>{
    if(raw.value&&!confirm(t('confirmD')))return;
    const startText=raw.value,top=+$('#lo13').value,bottom=+$('#hi13').value;readButton.disabled=file.disabled=textfile.disabled=true;
    status.textContent=t('status13');
    try{
      const data=await readPhoto13(contrast13(image,top,bottom),n=>{if(n)status.textContent=t('status13')+' '+Math.round(100*n)+'%'});
      if(!raw.isConnected||!view.classList.contains('active'))return;
      const text=fromOCR13(data);if(!text.trim())throw Error();
      if(raw.value&&raw.value!==startText&&!confirm(t('confirmD')))return;
      status.textContent=t('check13');accept13(text);
    }catch{status.textContent=t('noPhoto')}finally{readButton.disabled=file.disabled=textfile.disabled=false}
  };
  let preview;
  const get=()=>parse13(raw.value,$('#weeks13').value,$('#copy13').checked,$('#rest13').value,$('#note13').value);
  function review13(){
    const r=preview=get(),wc=r.groups.map(g=>g.join(' · '));
    let num=r.days.reduce((n,d)=>n+d.rows.length,0);
    $('#verified13').checked=false;
    const bad=!num||!valid13(r)||r.ignored.length||r.wrong||!$('#title13').value.trim()||!$('#rest13').checkValidity()||raw.value.length>24000;
    $('#verified13').disabled=!!bad;
    view.querySelector('[data-do13=save13]').disabled=true;
    $('#preview13').innerHTML=`<h2>${t('preview13')}</h2>${info13(t('reviewMsg'))}
    <p class="pill13">${r.days.length} ${t('days13')} · ${countExercises(num)} · ${t('weeks13')} ${r.groups.flat().length}</p>
    ${r.ignored.length?`<div class="warn13">${t('ignored13')}<br>${r.ignored.slice(0,20).map(e).join('<br>')}</div>`:''}
    ${r.wrong&&num?'<p class="warn13">'+t('missing13')+'</p>':''}${!num?info13(A(147)):''}
    ${r.cols>1&&!r.weekstring?info13(t('askWeek')):''}
    ${r.days.map(d=>`<div class="panel"><h2>${e(d.name)}</h2><div class="scroll13"><table><thead><tr><th>${t('exercises')}</th>${wc.map(g=>'<th>'+e(g)+'</th>').join('')}</tr></thead><tbody>${d.rows.map(row=>'<tr><td>'+e(row.name)+(row.rest?' · '+e(row.rest)+' s':'')+'</td>'+Array.from({length:r.cols},(_,i)=>'<td>'+e(row.targets[i]||'—')+'</td>').join('')+'</tr>').join('')}</tbody></table></div></div>`).join('')}`;
  }
  $('#raw13').onpaste=ev=>{
    const clip=ev.clipboardData?.getData('text/plain');
    if(!clip||clip.length>24000||raw.value.trim())return;
    if(inspectHeader13(clip).raw!==clip.trim()){ev.preventDefault();accept13(clip)}
  };
  for(const id of ['raw13','weeks13','rest13','note13','copy13','title13'])$('#'+id).oninput=review13;
  $('#verified13').onchange=ev=>view.querySelector('[data-do13=save13]').disabled=!ev.target.checked;
  actions.save13=()=>{
    let r=get(),name=$('#title13').value.trim();
    if(!$('#verified13').checked||!name||r.ignored.length||r.wrong||!valid13(r)||!r.days.length||!$('#rest13').checkValidity()||JSON.stringify(r)!==JSON.stringify(preview))return review13();
    const plan={name,exercises:[],cycle13:r,id13:editing13?.id13||Date.now()};
    if(editing13&&!db.plans.includes(editing13))return toast(t('conflict'));
    if(commit13(()=>{if(editing13)db.plans[db.plans.indexOf(editing13)]=plan;else db.plans.unshift(plan)})){release();show(plan)}
  };
  review13();
}


// Nessuna coordinata su disco: solo tempo e distanza. Non unire fix separati da interruzioni.
const trackKey=KEY+'.outdoor13';
let race=null,raceRaw=null,watch=null,lock13=null,lastPoint=null,tickId=null,since=0,mode='',accuracy=0,token13=0;
const raceName=i=>t(['s13Run','s13Walk','s13Ride'][i]);
try{
  raceRaw=localStorage.getItem(trackKey);
  let r=JSON.parse(raceRaw);
  if(r&&Number.isFinite(r.s)&&r.s>=0&&Number.isFinite(r.m)&&r.m>=0&&[0,1,2].includes(r.type)&&typeof r.day==='string'&&!af13().some(a=>a.id===r.id))race=r;
}catch{}
function toClock13(s){
 s=Math.max(0,Math.round(s));
 return [Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(n=>String(n).padStart(2,'0')).join(':')
}
function distance13(a,b){
 const rad=Math.PI/180;
 const c=Math.sin((b.lat-a.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lon-a.lon)*rad/2)**2;
 return 12742000*Math.asin(Math.sqrt(Math.min(1,c)))
}
function storeRace13(){
 try{
   if(localStorage.getItem(trackKey)!==raceRaw)throw Error();
   const raw=race?JSON.stringify(race):null;
   if(raw===null)localStorage.removeItem(trackKey);else localStorage.setItem(trackKey,raw);
   raceRaw=raw;return true
 }catch{toast(t('noStore'));return false}
}
function totals13(a){
 const km=a.m/1000;
 return `<div class="gpsnumbers"><b>${(km).toFixed(2).replace('.',lang==='en'?'.':',')} <small>km</small></b><div>${toClock13(a.s)}</div></div><div class="row between"><small>${A(131)} · ${km&&a.s?toClock13(a.s/km).slice(3)+'/km':'–'}</small><small>${A(66)} · ${a.s?fmt(km*3600/a.s):'–'} km/h</small></div>`
}
function gpsHistory(){
 const list=af13();
 $('#runs13').innerHTML=`${race?btn('gps',t('nextTime13')+' →','primary wide'):''}${list.length?'<h2>'+t('gpsIntro')+'</h2>':''}${list.slice().reverse().map(a=>`<div class="panel"><div class="row between"><b>${e(a.name)}</b><small>${e(a.day)}</small></div>${totals13(a)}</div>`).join('')}`;
}
function display13(){
 const node=$('#totals13');if(!node)return;
 node.innerHTML=totals13(race||{s:0,m:0});
 $('#gpsStatus13').textContent=(typeof mode==='number'?A(mode):t(mode||'paused13'))+(accuracy?' · ±'+fmt(accuracy)+' m':'');
 $('#gpsControl13').innerHTML=watch===null?btn('track',race?t('nextTime13'):A(117),'primary wide'):btn('pauseRace',t('pause'),'primary wide');
 $('#raceType13').disabled=watch!==null||!!race;
 $('#manualBox13').hidden=watch!==null;
 $('#discardRace13').hidden=!race;$('#storeRace13').hidden=!race||watch!==null;
 $('#speed13').textContent=race?A(144):'';
}
function tickRace(){
 if(since&&race){const n=Date.now();if(n-since<6000)race.s+=Math.max(0,n-since)/1000;else{lastPoint=null;mode=120}since=n}
}
function halt13(state='paused13'){
 token13++;if(watch!==null)navigator.geolocation?.clearWatch(watch);
 watch=null;tickRace();clearInterval(tickId);since=0;lastPoint=null;accuracy=0;mode=state;
 if(lock13){lock13.release().catch(()=>{});lock13=null}
 if(race&&!storeRace13())mode='noStore';
 display13();
 const resume=$('#fast13 [data-do13="gps"]');if(resume)resume.innerHTML=ico('gps')+(race?t('nextTime13'):A(116));
}
actions.gps=()=>{
 nav13(t('gpsIntro'),`<div class="panel">
   <select id="raceType13" aria-label="${t('gpsIntro')}">${[0,1,2].map(n=>option13(n,raceName(n),race?.type||0)).join('')}</select>
   <div id="totals13"></div><p role="status" id="gpsStatus13"></p>
   <div id="gpsControl13"></div>${info13(A(118))}${info13(A(130))}
   <small id="speed13"></small>
   <div id="storeRace13">${btn('finishRace',t('saves13'),'outline wide')}</div>
   <div id="discardRace13">${btn('discardRace',t('resetGps'),'text-btn wide')}</div></div>
   <details class="guide13" id="manualBox13"><summary>${A(126)}</summary>
    ${field13('km13',A(81),'','type="number" step="any" min="0" inputmode="decimal"')}
    ${field13('mins13',t('manual13'),'','type="number" step="any" min="0" inputmode="decimal"')}
    ${btn('manualGps',t('saves13'),'outline wide')}</details>`);
 display13()
};
actions.track=async()=>{
 if(!navigator.geolocation||!window.isSecureContext){mode=122;display13();return}
 if(watch!==null||document.hidden)return;
 if(!race)race={id:Date.now(),type:+$('#raceType13').value,day:localDay(),m:0,s:0};
 if(!storeRace13()){mode='noStore';display13();return}
 const id=++token13;mode=119;lastPoint=null;
 try{
   watch=navigator.geolocation.watchPosition(pos=>{
     if(id!==token13||document.hidden)return;
     const c=pos.coords,b={lat:c.latitude,lon:c.longitude,ms:pos.timestamp||Date.now(),acc:c.accuracy};
     if(![b.lat,b.lon,b.acc,b.ms].every(Number.isFinite)||b.acc>45||b.acc<0||Math.abs(Date.now()-b.ms)>18000){lastPoint=null;mode=120;accuracy=0;display13();return}
     if(!since)since=Date.now();tickRace();accuracy=b.acc;mode='gpsFix';
     if(lastPoint){
       const gap=(b.ms-lastPoint.ms)/1000,dist=distance13(lastPoint,b);
       if(gap<=0)return;
       if(gap>30||dist>gap*(race.type===2?27:13)+Math.max(b.acc,lastPoint.acc)){lastPoint=null;mode=120}
       else if(dist>=Math.max(3,Math.max(b.acc,lastPoint.acc)*.45)){race.m+=dist;lastPoint=b}
     }else lastPoint=b;
     if(!storeRace13())return halt13('noStore');display13();
   },err=>{
     if(id!==token13)return;
     if(err.code===1)return halt13(121);
     mode=120;lastPoint=null;accuracy=0;display13()
   },{enableHighAccuracy:true,maximumAge:0,timeout:14000});
   tickId=setInterval(()=>{tickRace();if(!storeRace13())return halt13('noStore');display13()},1000);display13();
   if(navigator.wakeLock){try{let l=await navigator.wakeLock.request('screen');if(id===token13)lock13=l;else await l.release()}catch{}}
 }catch{halt13(122)}
};
actions.pauseRace=()=>halt13();
actions.discardRace=()=>{
 if(!confirm(A(127)))return;
 halt13();const prev=race;race=null;if(!storeRace13())race=prev;else mode='paused13';go('home')
};
function archiveRace(r){
 if(r.m<=0||r.s<=0||!Number.isFinite(r.s)||!Number.isFinite(r.m)||r.m>2000000||r.s>604800)return toast(t('s13error'));
 if(!commit13(()=>{(db.activities13??=[]).push({...r,name:raceName(r.type)})}))return;
 if(race&&r.id===race.id){race=null;storeRace13();renderAll()}
 mode='paused13';go('history');toast(t('workoutSaved'))
}
actions.finishRace=()=>{if(!race||watch!==null)return;halt13();if(race.s<1||race.m<1)return toast(A(128));archiveRace({...race,s:Math.round(race.s),m:Math.round(race.m)})};
actions.manualGps=()=>{
 if(watch!==null)return;
 const m=+$('#km13').value*1000,s=+$('#mins13').value*60;
 if(!$('#km13').value||m<=0||s<=0)return toast(t('s13error'));if(race&&!confirm(t('confirmD')))return;
 archiveRace({id:race?.id??Date.now(),type:+$('#raceType13').value,day:race?.day||localDay(),s,m})
};
document.addEventListener('visibilitychange',()=>{if(document.hidden&&watch!==null)halt13()});
window.addEventListener('pagehide',()=>{if(watch!==null)halt13()});
new MutationObserver(()=>{if(watch!==null&&!view.classList.contains('active'))halt13()}).observe(view,{attributes:true,attributeFilter:['class']});


// Guida conversazionale senza richieste a servizi esterni e senza salvataggio dei messaggi.
const helpTopics13={
 Diary:['diaries','diaries13','diari separati amico famiglia sorella browser dispositivo account locali diaries journals friends access privacy tagebuch getrennt konto'],
 Start:['ready',24,'iniziare inizio principiante principianti comincio partire prime armi prima volta beginner start new anfangen einstieg anfang anfaenger anfang neu aiuto iniziare cominciare guida usare funziona'],
 Scan:['scan','scan','foto fotografare immagine scanner acquisire fotografata importa importare caricare caricamento carico scheda stampata photo picture camera import upload hochladen bild scansionare carica fotocamera fotografare galleria'],
 Week:['plans','plans','settimane settimana dispari pari giorno giorni colonne colonna alternare alternata alterno seduta sedute week weeks column day days woche wochen spalte wechseln tag tage'],
 Gps:['gps',116,'gps corsa corro correre chilometri chilometro posizione distanza pausa percorso bici bicicletta camminata geo localizzazione blocco schermo chiudo km bloccato traccia tracciato run bike ride walk location screen background locked close cycling laufen rad strecke sperre sperren standort schliessen'],
 Save:['train','workout','salvare salvo salvataggio registro segnare registrare completare termina terminare spuntare serie ripetizioni pesi reps peso kg registrato allenamento fatte carico allenamenti save set sets finish log record training workout session speichern satz satze gewicht eintragen abhaken wiederholungen'],
 Backup:['settings','backup','backup esporta esportare esportazione importo ripristino ripristinare file cambio telefono cellulare nuovo dati privacy sincronizzazione cloud persi perso perdo json trasferire salva recuperare dati reinstallo dispositivo cancello restore export backup data phone switch recover transfer handy wiederherstellen daten verloren sicherung gerat'],
 Library:['library',40,'esercizio esercizi aggiungi aggiungere sostituisco sostituire aggiungo cambiare libreria cerco squat panca add swap replace exercise exercises library ubung ubungen hinzufugen ersetzen katalog'],
 Timer:['settings','rest','pausa recupero recuperi timer cronometro secondi conto automatico rest seconds pause einstellen'],
 Edit:['write','new13','creare crea creo impostare imposto programma schede scheda manuale scrivere incollare personale personalizzata personalizzato routine plan plans manual type custom create program erstellen anlegen trainingsplan eingeben'],
 Lang:['settings','language','lingua tedesco italiano inglese libbre unita language units kg lb english deutsch sprache einheit'],
 Profile:['profile',4,'nome soprannome chiamo obiettivo obbiettivo profilo personalizzare home nickname profile name goal weekly profil ziel wochentlich anpassen'],
 Install:['installHelp','getApp','installo installare installazione scaricare scarico scarica aggiungere home schermata icona safari iphone android appstore install icon download installieren startbildschirm'],
 History:['history','history','storico archivio completati precedenti passati fatti ripeto storico ripetere history past repeat previous verlauf wiederholen erledigt'],
 Update:['settings',71,'aggiornamento aggiornamenti aggiornare aggiorna aggiorno versione nuova versione beta uscito pubblicare update upgrade version aktualisieren aktualisierung'],
 Free:['train','newWorkout','libero libera sessione iniziare nuovo avviare avvio bozza riprendere riprendo eliminare scartare scarto free start resume draft freies entwurf fortsetzen'],
 Mistake:['scan','scan','errore sbaglia sbagliato correggere correggo riconosce funziona legge righe storte riflessi sbagliate sbagliati valori spostate error correct wrong photo read missing fehler falsch korrigieren'],
 Help:['help',150,'ciao buongiorno salve aiuto chat buongiorno grazie help hello hi hallo hilfe domande chiedere chatgpt assistente']
};
function clean13(s){return s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ß/g,'ss').replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim()}
function near13(a,b){
  if(a===b)return true;
  if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1)return false;
  if(a.length>b.length)return near13(b,a);
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  return a.slice(i+(a.length===b.length?1:0))===b.slice(i+1) || a.length===b.length&&a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2);
}
function understand13(s,prev=''){
 const query=clean13(s),words=new Set(query.split(' ')),matches=re=>re.test(query);
 if(matches(/dieta|calori|farmac|malatt|dolore|nutrition|diet |pain|schmerz|ernahrung|injury|terapia|diagnosi/))return 'Off';
 if(!query)return '';
 if(matches(/scheda.*fot|fot.*sched|scheda.*scann|fotocamer/)&&!matches(/correg|sbagl|errore/))return 'Scan';
 if(matches(/ho (?:gia )?(?:una|la) scheda|importare la scheda|ho un programma|scheda cartacea|scheda stampata/)&&!matches(/salvat|mia settiman/))return 'Scan';
 if(matches(/ho (?:appena )?(?:scaricat|installat)|prima volta|non so (?:come usar|come funziona|usarla|da dove iniziare)|sono nuov/))return 'Start';
 if(matches(/chiam|personalizz/)&&matches(/diario|profilo|saluto|nome|home/))return 'Profile';
 if(matches(/mia scheda|mio programma|programma mio/)&&matches(/apr|trovo|dov|salvat|riprend|avvi/)&&!matches(/import|scansi|scanner|foto/))return 'Week';
 for(const k of Object.keys(helpTopics13))if(strings['q'+k].some(q=>clean13(q)===query))return k;
 if(matches(/diari separati|due diari|profili|utenti|altr[oa] (?:profilo|persona)|stesso (?:telefono|cellulare)|due persone|due account|shared phone|second account|same phone|switch journal|getrennt|tagebuch wechseln/))return 'Diary';
 if(matches(/install|icona|schermata home|iphone|android|scaric|download/)&&!matches(/gps|schermo bloccat|cambio|backup/))return 'Install';
 if(matches(/sbagli|correg|non (?:la )?legge|rifless|scan error|korrigier/)&& (prev==='Scan'||matches(/scann|fot[ao]|sched|lettura|scan|foto|bild/)))return 'Mistake';
 if(matches(/settim|spalt|woch|weeks?|colonn|column|dispari/))return 'Week';
 if(matches(/aggiorn|update|version|aktualis/))return 'Update';
 if(matches(/gps|corr[oaie]\b|correre|corsa|chilometr|\bkm\b|bicicl|locked|lauf|posizion|standort|run\b|bloc[cak]|schermo/))return 'Gps';
 if(matches(/backup|salvare i dati|salvo i dati|ripristin|cambio telefono|esport|perdo i dati|nuovo telefono|salvataggio dati|cambio cellulare|new phone|handy|json/))return 'Backup';
 if(matches(/install|icona|schermata home|iphone|android|scaric|download/))return 'Install';
 if(matches(/foto|scanner|foto|immagin|importa.*scheda|scheda.*import|scansi|fotograf|scan|photo|bild\b|camera|galleria|fotocam/)||prev==='Scan'&&matches(/sbagli|errore|correg|legge|wrong|fehler/))return matches(/sbagl|correg|errore|legge|wrong|fehler|error|non funzio|riconosc/)||prev==='Scan'&&matches(/male/)?'Mistake':'Scan';
 if(matches(/passo successivo|non ci riesco|come faccio|non ho capito|non trovo|non funziona|dove devo|mi spieghi|dove clicco/)&&prev&&helpTopics13[prev]&&query.split(' ').length<=5)return prev;
 if(matches(/lingua|language|sprache|unita|libbre/))return 'Lang';
 if(matches(/crono|timer|recupero|rest time|pausa|ruhe/))return 'Timer';
 if(matches(/storico|progressi|history|ripetere.*allen|verlauf|gia fatt|fatti|precedent/))return 'History';
 if(matches(/profil|personalizz.*home|nome|nickname|obiettivo/))return 'Profile';
 if(matches(/sched|programm|plan/)&&matches(/cre|scri|mia|incoll|impost|propri|build|custom|erstell/))return 'Edit';
 if(matches(/eserci|muscol|libreri|exercise|ubung/) && !matches(/salv|spunta|save|speicher/))return 'Library';
 if(matches(/salv|spunta|serie|regist|save|rep[s ]|speicher|satze|termin/))return 'Save';
 if(matches(/inizio|primi pass|principiante|parto|cominci|beginner|us[ao] l app|come funziona|utilizz/))return 'Start';
 if(matches(/dove|non trovo|ancora|come faccio|where|wo finde|passo dopo|e poi/)&&prev&&helpTopics13[prev])return prev;
 const scores=Object.entries(helpTopics13).map(([k,a])=>{
   const kw=new Set(clean13(a[2]).split(' '));
   let score=0;for(const w of words)if(w.length>1)score+=kw.has(w)?2:[...kw].some(v=>near13(w,v))?1:0;
   return [k,score]
 }).sort((a,b)=>b[1]-a[1]);
 return scores[0][1]?scores[0][0]:''
}
actions.installHelp=()=>{pop.close();$('#installDialog').showModal()};
actions.help=()=>{
 const screen=$('.screen.active')?.id;
 const initial=({view13:view.querySelector('#raw13')?['Scan','Mistake','Week']:view.querySelector('#raceType13')?['Gps','History','Backup']:['Week','Edit','Save'],train:['Save','Library','Timer'],plans:['Scan','Edit','Week'],history:['History','Save','Gps'],settings:['Backup','Lang','Profile']})[screen]||['Start','Scan','Save','Gps'];
 let previous='',busy=false;
 modal13(t('ask13'),`<div class="support13">${info13(t('talkLocal'))}<div id="chat13" role="log" aria-live="polite"></div><form id="form13"><input id="question13" autocomplete="off" maxlength="280" aria-label="${t('question13')}" placeholder="${t('question13')}"><button class="primary" aria-label="${A(133)}">↑</button></form><div class="row between">${btn('topics',t('moreHelp'),'text-btn')}${btn('clear',t('clearHelp'),'text-btn')}</div></div>`);
 const log=$('#chat13'),q=$('#question13');
 const suggest=topics=>topics.map(k=>btn('prompt13',e(t('q'+k)),'outline',k)).join('');
 const add=(msg,mine=false,after='')=>{
   const m=document.createElement('div');m.className=mine?'mine13':'bot13';m.innerHTML=e(msg)+after;log.append(m);
   if(log.childElementCount>38)log.firstElementChild.remove();
   log.scrollTop=log.scrollHeight;
 };
 const clear=()=>{previous='';q.value='';log.replaceChildren();add(t('talkIntro'),false,suggest(initial))};
 function reply(msg,topic){
   if(!msg.trim()||busy)return;
   busy=true;q.value='';add(msg,true);
   const id=topic||understand13(msg,previous);previous=id;
   let a=helpTopics13[id],answer=id==='Install'?t('ios1')+' '+t('ios2')+' '+t('ios3')+'\n\nAndroid: '+t('android1')+' '+t('android2'):id?t('a'+id):t('unknown13');
   let jump=a&&id!=='Help'?btn(a[0],(typeof a[1]==='number'?A(a[1]):t(a[1]))+' →','primary'):'';
   const related={Scan:['Week','Mistake'],Start:['Edit','Free'],Free:['Library','Save'],Week:['Edit','Scan'],Save:['History','Backup'],Gps:['History','Backup'],Edit:['Week','Library'],Library:['Save','Timer'],Backup:['Update'],Mistake:['Edit','Week']}[id]||(!id||id==='Help'?initial:[]);
   add(answer,false,jump+suggest(related));busy=false;
 }
 $('#form13').onsubmit=ev=>{ev.preventDefault();reply(q.value)};
 actions.prompt13=topic=>reply(t('q'+topic),topic);
 actions.clear=clear;actions.topics=()=>add(t('moreAsk'),false,suggest(Object.keys(helpTopics13).filter(k=>k!=='Help')));
 pop.onclose=()=>{if(!pop.open&&pop.contains(log)){pop.replaceChildren();actions.clear=actions.topics=actions.prompt13=()=>{};previous=''}pop.onclose=null};
 clear()
};


// La selezione cambia archivio, non crea un login o un blocco di sicurezza.
function listDiaries(){
  let list=[''];
  try{
    for(let i=0;i<localStorage.length;i++){
      const k=localStorage.key(i),prefix=baseKey13+'.diary.';
      if(k?.startsWith(prefix)&&/^[a-z0-9]{6,32}$/.test(k.slice(prefix.length)))list.push(k.slice(prefix.length))
    }
    return list.map((k,i)=>{
      let nick13='';
      try{const item=JSON.parse(localStorage.getItem(k?baseKey13+'.diary.'+k:baseKey13));nick13=item?.settings?.nick13||''}catch{}
      return [k,nick13||(k?t('diary13')+' '+k.slice(-4).toUpperCase():t('mainDiary13'))]
    })
  }catch{return [['',t('mainDiary13')]]}
}
actions.diaries=()=>{
 modal13(t('diaries13'),info13(t('diaryPrivacy'))+listDiaries().map(([k,name])=>btn('activateDiary',(k===active13?'✓ ':'')+e(name),k===active13?'primary wide':'outline wide',k)).join('')+'<hr>'+field13('newDiary13',A(3),'','maxlength="25" autocomplete="off"')+btn('addDiary',t('addDiary13'),'outline wide'))
};
function openDiary13(k,name=''){
  if(k===active13)return pop.close();
  if(hasDraft()||race||watch!==null)return alert(t('switchBlocked'));
  if(view.classList.contains('active')&&view.querySelector('#raw13')?.value&&!confirm(t('confirmD')))return;
  try{
    const key=k?baseKey13+'.diary.'+k:baseKey13;
    if(name){
      if(localStorage.getItem(key)!==null)throw Error();
      const empty={workouts:[],plans:[],measurements:[],settings:{unit:'kg',restSeconds:120,nick13:name}};
      localStorage.setItem(key,JSON.stringify(empty))
    }else if(!listDiaries().some(([id])=>id===k))throw Error();
    localStorage.setItem(slotKey13,k);
  }catch{return alert(t('noStore'))}
  pop.close();location.reload()
}
actions.activateDiary=k=>openDiary13(k);
actions.addDiary=()=>{
 const name=$('#newDiary13').value.trim();
 if(!name||listDiaries().some(([,v])=>String(v).toLowerCase()===name.toLowerCase()))return alert(t('unique13'));
 openDiary13(Date.now().toString(36)+Math.random().toString(36).slice(2,7),name)
};
function personal13(){
 const node=$('#fast13'),plans=db.plans.filter(p=>p.cycle13),s=profile();
 const card=node.querySelector('.panel');
 if(card&&plans.length){
   const p=plans.find(p=>p.id13===s.feature13)||plans[0];
   card.querySelector('b').textContent=p.name;
   actions.featured=()=>show(p);
   node.prepend(card);
   const main=card.querySelector('button');if(main)main.remove();
   card.classList.add('focusPlan13');
   card.insertAdjacentHTML('beforeend',btn('train',t('free')+' +','text-btn'));
 }
 $('#preferences13 .panel').insertAdjacentHTML('afterbegin',btn('diaries',ico('user')+t('diaries13'),'outline wide'));
 if(!s.setup13&&db.workouts.length===0&&!hasDraft()&&!db.plans.length){
   $('#firstGuide').hidden=false;
   $('#firstGuide').innerHTML=`<h2>${A(25)}</h2>${info13(A(26))}${btn('ready',A(24)+' →','outline wide')}`;
 }else $('#firstGuide').hidden=true;
 const done=hasDraft();
 if(!done&&s.interest13===16){
   const g=node.querySelector('[data-do13="gps"]');if(g)g.parentElement.prepend(g);
 }
}
actions.pin13=()=>{
  const plan=selected13;
  if(!db.plans.includes(plan))return;
  if(commit13(()=>{plan.id13=plan.id13||Date.now();profile().feature13=plan.id13}))go('home')
};


const alias13=['scan','manual','take','localImg','crop13','read13','review13','check13','noPhoto','syntax13','example13','weeks13','day13','days13','preview13','confirm13','missing13','copy13','ignored13','weekHelp','file13','new13','col13','confirmD','open13','localData','gymPlan','delete13b','reviewMsg','sessionSkip','againScan','rest13','paceSec','unitsTime','totalSessions','unavailable13','paused13','gpsFix','resetGps','photoScan','per13','optional13','notes13','sample13','go13','seconds13','maxTime','splitNote','status13','libraryBtn','barbell13','count13','write13','saves13','gpsIntro','manual13','nextTime13','customDays','cache13','askWeek','back13'];
alias13.forEach((k,i)=>strings[k]=dict[keys13[156+i]]);
const infoNode=$('#view13');
infoNode.addEventListener('keydown',evt=>{if(evt.key==='Escape')go('home')});
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-go]');
 if(b&&b.dataset.go!=='view13'&&!view.classList.contains('active'))view.replaceChildren()
});
window.addEventListener('pageshow',evt=>{if(evt.persisted){try{if(localStorage.getItem(KEY)!==lastSaved)toast(t('conflict'))}catch{}}});
function cycleLog(){
 const ex=current.find(r=>Number.isSafeInteger(r.cycleKey13));
 return ex?{cycleKey13:ex.cycleKey13,cycleDay13:ex.cycleDay13,cycleWeek13:ex.cycleWeek13}:{};
}
return {home,show,cycleLog,inRace:()=>!!race,target,rest,understand13,parse13,actions};


})();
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
