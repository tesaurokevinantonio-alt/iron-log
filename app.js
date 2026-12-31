// TESAURON — BUILD YOUR LEGACY.
// Chiave e formato invariati per continuare a leggere i dati di IRON LOG.
const KEY='iron-log-v1';let db=load();let current=[];let timerId=null,timerLeft=120;let deferredPrompt=null;
function load(){
try{return JSON.parse(localStorage.getItem(KEY))||{workouts:[],plans:[],measurements:[],settings:{unit:'kg',restSeconds:120}}}catch{return {workouts:[],plans:[],measurements:[],settings:{unit:'kg',restSeconds:120}}}}
function save(){localStorage.setItem(KEY,JSON.stringify(db));renderAll()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function toast(s){let t=document.querySelector('#toast');
t.textContent=s;t.classList.add('show');
setTimeout(()=>t.classList.remove('show'),1900)}
function go(id){document.querySelectorAll('.screen').forEach(x=>x.classList.toggle('active',x.id===id));
document.querySelectorAll('.nav button').forEach(x=>x.classList.toggle('selected',x.dataset.go===id));
if(id==='train')renderExercises();
renderAll();
window.scrollTo(0,0)}
document.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));

function unit(){
return db.settings.unit||'kg'}
function fmt(n){return Number(n||0).toLocaleString('it-IT',{maximumFractionDigits:1})}
function renderAll(){
document.querySelector('#workoutCount').textContent=db.workouts.length;
document.querySelector('#prCount').textContent=Object.keys(bestMap()).length;
let recent=[...db.workouts].reverse().slice(0,3);
document.querySelector('#recentList').className='stack'+(recent.length?'':' empty');
document.querySelector('#recentList').innerHTML=recent.length?recent.map(w=>`<div class="history-card"><div class="card-title"><b>${esc(w.name)}</b><small>${esc(w.date)}</small></div><p class="muted">${w.exercises.length} esercizi · ${fmt(workoutVolume(w))} ${unit()}</p></div>`).join(''):'Nessun allenamento registrato.';
let hist=[...db.workouts].reverse();
document.querySelector('#historyList').className='stack'+(hist.length?'':' empty');
document.querySelector('#historyList').innerHTML=hist.length?hist.map(w=>`<div class="history-card"><div class="card-title"><b>${esc(w.name)}</b><small>${esc(w.date)}</small></div><p class="muted">${w.exercises.map(e=>esc(e.name)).join(' · ')}</p><b>${fmt(workoutVolume(w))} ${unit()} di volume</b></div>`).join(''):'I tuoi allenamenti completati appariranno qui.';
let plans=db.plans;
document.querySelector('#planList').className='stack'+(plans.length?'':' empty');
document.querySelector('#planList').innerHTML=plans.length?plans.map((p,i)=>`<div class="plan-card"><div class="card-title"><b>${esc(p.name)}</b><button class="text-btn" data-plan="${i}">Avvia</button></div><small>${p.exercises.length} esercizi salvati</small></div>`).join(''):'Nessuna scheda salvata.';
document.querySelectorAll('[data-plan]').forEach(b=>b.onclick=()=>{
current=JSON.parse(JSON.stringify(db.plans[+b.dataset.plan].exercises));
document.querySelector('#workoutName').value=db.plans[+b.dataset.plan].name;
go('train')});

let total=db.workouts.reduce((a,w)=>a+workoutVolume(w),0);
document.querySelector('#totalVolume').textContent=fmt(total)+' '+unit();
let bm=bestMap();
let keys=Object.keys(bm);
document.querySelector('#bestLifts').className='stack'+(keys.length?'':' empty');
document.querySelector('#bestLifts').innerHTML=keys.length?keys.map(k=>`<div class="history-card"><b>${esc(k)}</b><p class="muted">Miglior carico registrato</p><strong>${fmt(bm[k])} ${unit()}</strong></div>`).join(''):'Registra alcuni allenamenti per vedere i tuoi record.';
let ms=[...db.measurements].reverse();
document.querySelector('#measureList').className='stack'+(ms.length?'':' empty');
document.querySelector('#measureList').innerHTML=ms.length?ms.map(m=>`<div class="measure-card"><b>${esc(m.date)}</b><p class="muted">${[
  ['weight','Peso','kg'], ['fat','BF','%'], ['chest','Petto','cm'],
  ['waist','Vita','cm'], ['arm','Braccio','cm'], ['thigh','Coscia','cm']
].filter(([key])=>m[key]!=='' && m[key]!=null).map(([key,label,suffix])=>
  label+' '+esc(m[key])+' '+suffix
).join(' · ')}</p>${m.notes? `<p class="muted">${esc(m.notes)}</p>`:''}</div>`).join(''):'Nessuna misurazione inserita.';
}
function workoutVolume(w){return w.exercises.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(s.done?Number(s.weight)*Number(s.reps):0),0),0)}
function bestMap(){
let o=Object.create(null);
db.workouts.forEach(w=>w.exercises.forEach(e=>e.sets.forEach(s=>{
if(s.done)o[e.name]=Math.max(o[e.name]||0,Number(s.weight)||0)})));
return o}
function renderExercises(){
let el=document.querySelector('#exerciseList');
el.className='stack'+(current.length?'':' empty');
el.innerHTML=current.length?current.map((e,i)=>`<article class="exercise-card"><div class="card-title"><div><b>${esc(e.name)}</b><div class="muted">${esc(e.muscle)}</div></div><button class="text-btn" data-remove="${i}">Rimuovi</button></div><div class="set-head"><span>SET</span><span>CARICO (${unit()})</span><span>REPS</span><span>✓</span></div>${e.sets.map((s,j)=>`<div class="set-row"><span class="set-number">${j+1}</span><input aria-label="Carico serie ${j+1}" type="number" min="0" step="0.5" value="${esc(s.weight)}" data-e="${i}" data-s="${j}" data-k="weight"><input aria-label="Ripetizioni serie ${j+1}" type="number" min="0" step="1" value="${esc(s.reps)}" data-e="${i}" data-s="${j}" data-k="reps"><input class="done" aria-label="Completa serie ${j+1}" type="checkbox" ${s.done?'checked':''} data-e="${i}" data-s="${j}" data-k="done"></div>`).join('')}<div class="set-actions"><button class="outline" data-addset="${i}">＋ Serie</button><button class="outline" data-timer="1">◷ Recupero</button></div></article>`).join(''):'Aggiungi il primo esercizio per iniziare.';
el.querySelectorAll('[data-e]').forEach(x=>x.onchange=()=>{
let e=current[+x.dataset.e],s=e.sets[+x.dataset.s],k=x.dataset.k;s[k]=k==='done'?x.checked:Number(x.value);
updateLive()});
el.querySelectorAll('[data-addset]').forEach(x=>x.onclick=()=>{
current[+x.dataset.addset].sets.push({weight:current[+x.dataset.addset].sets.at(-1)?.weight||0,reps:0,done:false});
renderExercises()});
el.querySelectorAll('[data-remove]').forEach(x=>x.onclick=()=>{
current.splice(+x.dataset.remove,1);
renderExercises()});
el.querySelectorAll('[data-timer]').forEach(x=>x.onclick=openTimer);
updateLive()}
function updateLive(){
let v=current.reduce((a,e)=>a+e.sets.reduce((b,s)=>b+(s.done?Number(s.weight)*Number(s.reps):0),0),0);
document.querySelector('#liveVolume').textContent=fmt(v)+' '+unit()}
document.querySelector('#addExercise').onclick=()=>document.querySelector('#exerciseDialog').showModal();
document.querySelector('#exerciseDialog .x').onclick=()=>document.querySelector('#exerciseDialog').close();

document.querySelector('#exerciseForm').onsubmit=e=>{
e.preventDefault();
let n=document.querySelector('#exName').value.trim();
if(!n)return;current.push({name:n,muscle:document.querySelector('#exMuscle').value,sets:[{weight:0,reps:0,done:false}]});
document.querySelector('#exerciseDialog').close();
document.querySelector('#exName').value='';
renderExercises()};

document.querySelector('#finishWorkout').onclick=()=>{
if(!current.length)return toast('Aggiungi almeno un esercizio');
let completed=current.map(e=>({...e,sets:e.sets.filter(s=>s.done&&s.reps>0)})).filter(e=>e.sets.length);
if(!completed.length)return toast('Completa almeno una serie');
db.workouts.push({name:document.querySelector('#workoutName').value.trim()||'Allenamento',date:new Date().toLocaleDateString('it-IT'),exercises:completed});
current=[];
document.querySelector('#workoutName').value='Allenamento libero';save();
go('home');
toast('Allenamento salvato')};

document.querySelector('#createPlan').onclick=()=>{
let n=document.querySelector('#planName').value.trim();
if(!n)return toast('Inserisci un nome');
db.plans.push({name:n,exercises:[]});
document.querySelector('#planName').value='';save();
toast('Scheda creata. Premi Avvia per iniziare.')};

document.querySelector('#measureDate').value=new Date().toISOString().slice(0,10);
document.querySelector('#saveMeasure').onclick=()=>{
let val=id=>document.querySelector('#'+id).value;
let m={date:val('measureDate'),weight:val('bodyWeight'),fat:val('bodyFat'),chest:val('chest'),waist:val('waist'),arm:val('arm'),thigh:val('thigh'),notes:val('bodyNotes')};
if(!m.weight&&!m.fat&&!m.chest&&!m.waist&&!m.arm&&!m.thigh)return toast('Inserisci almeno una misura');
db.measurements.push(m);
save();
toast('Misurazione salvata')};

document.querySelector('#saveSettings').onclick=()=>{
db.settings.unit=document.querySelector('#unit').value;db.settings.restSeconds=Math.max(10,Number(document.querySelector('#restSeconds').value)||120);
save();
renderExercises();
toast('Preferenze salvate')};
function syncSettings(){

  document.querySelector('#unit').value=unit();
  document.querySelector('#restSeconds').value=db.settings.restSeconds||120;
}
syncSettings();
document.querySelector('#exportData').onclick=()=>{
let blob=new Blob([JSON.stringify(db,null,2)],{type:'application/json'}),a=document.createElement('a');
a.href=URL.createObjectURL(blob);
a.download='tesauron-backup.json';a.click();
setTimeout(()=>URL.revokeObjectURL(a.href),1000)};

// Controlla la struttura prima di sostituire i dati sul dispositivo.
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

document.querySelector('#importData').onchange = async event => {
  const input = event.target;
  const file = input.files[0];
  if (!file) return;
  try {
    const data = JSON.parse(await file.text());
    if (!validBackup(data)) return toast('File backup non valido');
    if (!confirm('Sostituire tutti i dati salvati con quelli del backup?')) return;
    localStorage.setItem(KEY, JSON.stringify(data));
    db = data;
    syncSettings();
    renderAll();
    renderExercises();
    toast('Backup ripristinato');
  } catch (error) {
    toast(error instanceof SyntaxError ? 'File backup non valido' : 'Ripristino non riuscito');
  } finally {
    input.value = '';
  }
};

document.querySelector('#timerDialog').onclose=()=>{clearInterval(timerId);timerId=null};
function openTimer(){
document.querySelector('#timerStart').textContent='Avvia';timerLeft=db.settings.restSeconds||120;showTimer();
document.querySelector('#timerDialog').showModal()}
function showTimer(){
document.querySelector('#timerDisplay').textContent=String(Math.floor(timerLeft/60)).padStart(2,'0')+':'+String(timerLeft%60).padStart(2,'0')}
document.querySelector('#closeTimer').onclick=()=>{
clearInterval(timerId);
document.querySelector('#timerDialog').close()};
document.querySelector('#timerStart').onclick=()=>{
if(timerId){clearInterval(timerId);
timerId=null;
document.querySelector('#timerStart').textContent='Riprendi';
return}
document.querySelector('#timerStart').textContent='Pausa';timerId=setInterval(()=>{
timerLeft=Math.max(0,timerLeft-1);
showTimer();
if(!timerLeft){clearInterval(timerId);
timerId=null;
document.querySelector('#timerStart').textContent='Avvia';toast('Recupero terminato')}} ,1000)};
document.querySelector('#timerReset').onclick=()=>{
clearInterval(timerId);
timerId=null;timerLeft=db.settings.restSeconds||120;showTimer();
document.querySelector('#timerStart').textContent='Avvia'};

window.addEventListener('beforeinstallprompt',e=>{
e.preventDefault();
deferredPrompt=e;
document.querySelector('#installBtn').hidden=false});
document.querySelector('#installBtn').onclick=async()=>{
if(deferredPrompt){deferredPrompt.prompt();
deferredPrompt=null;
document.querySelector('#installBtn').hidden=true}};
if('serviceWorker'in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('./sw.js',{updateViaCache:'none'}).catch(error=>console.warn('Cache offline non disponibile',error));
renderAll();
