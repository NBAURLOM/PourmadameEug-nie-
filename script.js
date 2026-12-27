const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const state={activities:[],envelopes:{}};
const EMAIL_DESTINATAIRE=""; // Nathan : ajoute ici ton adresse mail.
const dilemmas=[
["Pour une soirée parfaite","🕯️ Film, plaid et calme","🌃 Sortir jusqu'à pas d'heure"],
["Pour communiquer","💬 Des messages","📞 Un appel qui dure"],
["Pour voyager","🏝️ Mer et soleil","🏔️ Nature et montagne"],
["Pour se détendre","🛁 Journée cocooning","🚗 Petite escapade"],
["Pour manger","🍣 Sushis","🍕 Pizza"],
["Pour un week-end","📅 Tout organiser","🎲 Improviser"],
["Pour rire","🤣 Humour absurde","😏 Taquineries et sarcasme"],
["Pour un premier rendez-vous","☕ Café tranquille","🎳 Activité pour rigoler"],
["Pour les souvenirs","📸 Beaucoup de photos","🧠 Profiter sans téléphone"],
["Pour choisir un film","💕 Comédie romantique","🎬 Thriller / action"]
];
$('#dilemmaList').innerHTML=dilemmas.map((d,i)=>`<article class="dilemma"><b>${d[0]}</b><div class="pill-choices"><button data-k="d${i}" data-v="${d[1]}">${d[1]}</button><button data-k="d${i}" data-v="${d[2]}">${d[2]}</button></div></article>`).join('');
const envelopeQuestions={
fun:["Si tu devais participer à une émission télé, laquelle serait-ce ?","Quel est ton talent inutile le plus impressionnant ?","Quelle est ta pire excuse pour annuler un plan ?"],
curious:["Quel endroit te ressemble le plus et pourquoi ?","Qu'est-ce que les gens comprennent rarement de toi au premier abord ?","Qu'aimerais-tu apprendre juste pour le plaisir ?"],
sweet:["Quelle attention simple peut illuminer ta journée ?","Qu'est-ce qui te fait te sentir écoutée et comprise ?","Quel souvenir te donne instantanément le sourire ?"]
};
function toast(s){const t=$('#toast');t.textContent=s;t.classList.add('show');clearTimeout(toast.timer);toast.timer=setTimeout(()=>t.classList.remove('show'),2100)}
function collect(){ $$('[data-k]').forEach(e=>{if(e.tagName!=='BUTTON'&&e.value.trim())state[e.dataset.k]=e.value.trim()}); }
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-k][data-v]');
 if(b){const k=b.dataset.k;state[k]=b.dataset.v;$$(`[data-k="${k}"]`).forEach(x=>x.classList.remove('selected'));b.classList.add('selected');toast('Choix enregistré ♡');updateScenario()}
 const multi=e.target.closest('[data-multi]');
 if(multi){const v=multi.dataset.v;state.activities=state.activities||[];state.activities.includes(v)?state.activities=state.activities.filter(x=>x!==v):state.activities.push(v);multi.classList.toggle('selected',state.activities.includes(v));updateScenario()}
});
$$('.envelope').forEach(b=>b.addEventListener('click',()=>{const key=b.dataset.envelope;$('#envelopeQuestion').textContent=envelopeQuestions[key][Math.floor(Math.random()*envelopeQuestions[key].length)];$('#envelopeAnswer').dataset.key=key;$('#envelopeText').value=state.envelopes[key]||'';$('#envelopeAnswer').classList.remove('hidden');$$('.envelope').forEach(x=>x.classList.toggle('opened',x===b));$('#envelopeAnswer').scrollIntoView({behavior:'smooth',block:'center'})}));
$('#saveEnvelope').addEventListener('click',()=>{const k=$('#envelopeAnswer').dataset.key;state.envelopes[k]=$('#envelopeText').value.trim();toast('Réponse gardée ♡')});
function updateScenario(){const bits=[];if(state.activities?.length)bits.push(state.activities.join(', '));if(state.date)bits.push(new Date(state.date+'T12:00:00').toLocaleDateString('fr-FR'));if(state.moment)bits.push(state.moment);if(state.autreActivite)bits.push(state.autreActivite);$('#scenario').textContent=bits.length?'Ton programme possible : '+bits.join(' · ')+'. On confirme tout ensemble, évidemment. ♡':'Choisis des activités et une date : ton programme apparaîtra ici. ♡'}
const monthNames=['janvier','février','mars','avril','mai','juin','juillet','août','septembre','octobre','novembre','décembre'];
let viewDate=new Date();viewDate.setDate(1);
function renderCalendar(){
 const y=viewDate.getFullYear(),m=viewDate.getMonth(),first=(new Date(y,m,1).getDay()+6)%7,days=new Date(y,m+1,0).getDate(),grid=$('#calendarGrid');
 $('#monthLabel').textContent=monthNames[m]+' '+y;grid.innerHTML='';
 ['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].forEach(x=>{const el=document.createElement('span');el.className='weekday';el.textContent=x;grid.append(el)});
 for(let i=0;i<first;i++){const blank=document.createElement('span');blank.className='day blank';grid.append(blank)}
 const today=new Date();today.setHours(0,0,0,0);
 for(let d=1;d<=days;d++){const date=new Date(y,m,d),b=document.createElement('button');b.className='day';b.textContent=d;const iso=`${y}-${String(m+1).padStart(2,'0')}-${String(d).padStart(2,'0')}`;if(date<today)b.disabled=true;if(state.date===iso)b.classList.add('chosen');b.addEventListener('click',()=>{state.date=iso;$('#calendarPicked').textContent='Date envisagée : '+date.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'});renderCalendar();updateScenario()});grid.append(b)}
 if(state.date){const d=new Date(state.date+'T12:00:00');$('#calendarPicked').textContent='Date envisagée : '+d.toLocaleDateString('fr-FR',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}
}
$('#prevMonth').addEventListener('click',()=>{viewDate.setMonth(viewDate.getMonth()-1);renderCalendar()});
$('#nextMonth').addEventListener('click',()=>{viewDate.setMonth(viewDate.getMonth()+1);renderCalendar()});
renderCalendar();
const labelMap={prenom:'Comment tu préfères qu’on t’appelle ?',troisMots:'Trois mots pour te décrire',rire:'Ce qui te fait rire',musique:'Musique préférée',plat:'Plat ou dessert préféré',dimanche:'Dimanche idéal',voyage:'Destination de rêve',passion:'Passion / sujet favori',qualite:'Qualité appréciée',attention:'Petite attention qui te touche',confiance:'La confiance',feeling:'Le feeling',reve:'Un rêve à réaliser',anecdote:'Anecdote improbable',autreActivite:'Autre activité proposée',moment:'Moment préféré',date:'Date envisagée',questionNathan:'Question pour Nathan',raconter:'Ce que tu voulais raconter',noteSite:'Note du site',dernierMot:'Ton petit mot',envie:'Envie de continuer à discuter',sortieEnvie:'Envie d’une sortie'};
function safe(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function getRows(){collect();const r=[];Object.entries(labelMap).forEach(([k,l])=>{if(state[k])r.push([l,state[k]])});dilemmas.forEach((d,i)=>{if(state['d'+i])r.push([d[0],state['d'+i]])});if(state.activities?.length)r.push(['Activités sélectionnées',state.activities.join(', ')]);Object.entries(envelopeQuestions).forEach(([k])=>{if(state.envelopes[k])r.push(['Enveloppe '+k,state.envelopes[k]])});return r}
function renderSummary(){const r=getRows();$('#summary').innerHTML=r.length?r.map(([k,v])=>`<div class="sum-row"><b>${safe(k)}</b><p>${safe(v)}</p></div>`).join(''):'<p>Aucune réponse pour le moment. Tu peux revenir compléter ce que tu souhaites. ♡</p>'}
$('#showSummary').addEventListener('click',()=>{$('#summarySection').classList.remove('hidden');renderSummary();$('#summarySection').scrollIntoView({behavior:'smooth'})});
function exportText(){return 'LES RÉPONSES DE CAMILLE ♡\\n\\n'+getRows().map(([k,v])=>k+'\\n'+v).join('\\n\\n')+'\\n\\n— Nathan'}
$('#pdfBtn').addEventListener('click',()=>{const w=window.open('','_blank');if(!w){toast('Autorise les fenêtres pop-up pour le PDF.');return}const content=getRows().map(([k,v])=>`<article><h3>${safe(k)}</h3><p>${safe(v)}</p></article>`).join('');w.document.write(`<!doctype html><html lang="fr"><meta charset="utf-8"><title>Réponses de Eugénie</title><style>body{font:15px Arial;color:#382d35;max-width:760px;margin:40px auto;padding:0 24px}h1{font:34px Georgia;color:#a95778}h3{color:#a95778;margin-bottom:5px}p{white-space:pre-wrap;line-height:1.55;margin-top:0}article{border-bottom:1px solid #eadde4;padding:12px 0}@media print{body{margin:15mm}}</style><h1>Les réponses de Eugénie ♡</h1><p>Une petite parenthèse — Nathan</p>${content}<section style='margin:42px auto;padding:34px 22px;max-width:720px;text-align:center;border:3px solid #6f9fdc;border-radius:22px;background:#eef5ff'><div style='font-size:42px'>📸</div><h2 style='font: bold 34px Arial;color:#18365d;line-height:1.15'>EUGÉNIE, PRENDS UN SCREENSHOT DE CETTE PAGE ET ENVOIE-LE-MOI !</h2><p style='font-size:18px;color:#34577f'>Je veux voir ton verdict. 💙</p></section><script>window.onload=()=>window.print()<\\/script></html>`);w.document.close()});
$('#mailBtn').addEventListener('click',()=>{const subject=encodeURIComponent('Mes réponses — une petite parenthèse ♡'),body=encodeURIComponent(exportText()+'\\n\\nTu peux joindre le PDF si tu l’as enregistré.');location.href=`mailto:${encodeURIComponent(EMAIL_DESTINATAIRE)}?subject=${subject}&body=${body}`});
$('#copyBtn').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(exportText());toast('Réponses copiées ♡')}catch(e){toast('Copie non disponible : utilise le PDF.')}});
$('#soundToggle').addEventListener('click',()=>toast('Tu peux lancer la vidéo quand tu veux 🎬'));
$$('input[data-k],textarea[data-k]').forEach(e=>e.addEventListener('input',()=>{state[e.dataset.k]=e.value}));
const sections=$$('main > section'),bar=$('#bar');window.addEventListener('scroll',()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=(max>0?scrollY/max*100:0)+'%'},{passive:true});

// Navigation étape par étape : aucune longue page à faire défiler.
const wizardSteps = $$('.wizard-step');
let currentStep = 0;
const nav = $('#wizardNav');
const prevButton = $('#prevStep');
const nextButton = $('#nextStep');
const counter = $('#stepCounter');
function showStep(index) {
  currentStep = Math.max(0, Math.min(index, wizardSteps.length - 1));
  wizardSteps.forEach((step, i) => step.classList.toggle('active', i === currentStep));
  prevButton.disabled = currentStep === 0;
  nextButton.textContent = currentStep === wizardSteps.length - 1 ? 'Terminé' : 'Suivant →';
  counter.textContent = `Étape ${currentStep + 1} / ${wizardSteps.length}`;
  $('#bar').style.width = `${((currentStep + 1) / wizardSteps.length) * 100}%`;
  nav.style.display = currentStep === wizardSteps.length - 1 ? 'none' : 'flex';
  window.scrollTo({top:0, behavior:'smooth'});
}
prevButton.addEventListener('click', () => showStep(currentStep - 1));
nextButton.addEventListener('click', () => {
  if (currentStep < wizardSteps.length - 1) showStep(currentStep + 1);
});
$('#startExperience').addEventListener('click', () => showStep(1));
showStep(0);

// La photo du singe est révélée uniquement si Eugénie choisit l'activité surprise.
document.addEventListener('click', event => {
  const activity = event.target.closest('[data-multi][data-v="Activité surprise"]');
  if (activity) $('#monkeySurprise').classList.toggle('hidden', !activity.classList.contains('selected'));
});

// Le récapitulatif devient la dernière étape, sans défilement de page.
$('#showSummary').addEventListener('click', () => {
  $('#summarySection').classList.remove('hidden');
  renderSummary();
  showStep(wizardSteps.indexOf($('#summarySection')));
});
