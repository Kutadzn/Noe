const $ = s => document.querySelector(s)
const screenEl = $('#screen'), tabs = $('#tabs')
const params = new URLSearchParams(location.search)
const key = 'ascension-showcase-1'
let data = {days:[0,2,4],plan:'month',program:0, completed:[], records:[], entries:[], posts:[], learned:[], saved:[], branches:{}, photos:[]}
let storageError = false
try { Object.assign(data,JSON.parse(localStorage.getItem(key))) } catch { storageError=true }
if (['month','year'].includes(params.get('plan'))) {
 data.plan=params.get('plan')
 const address=new URL(location.href)
 address.searchParams.delete('plan')
 history.replaceState(null,'',address)
}
let en = (params.get('l') || data.language) === 'en'
const t = (fr,english) => en ? english : fr
const esc = value => String(value??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const dayNames = ()=>t(['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'],['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'])
const date = v=>new Date(v).toLocaleDateString(t('fr-FR','en-GB'),{day:'numeric',month:'short',year:'numeric'})
const title = (first,last='')=>`<h1>${first} <em>${last}</em></h1>`
const text = v=>`<p>${v}</p>`
const box = (html,cls='')=>`<div class="box ${cls}">${html}</div>`
const go = (dest,label,cls='cta')=>`<a class="${cls}" href="#${dest}">${label}</a>`
const btn = (act,label,cls='outline')=>`<button type="button" class="${cls}" data-act="${act}">${label}</button>`
const form = (id,body,label)=>`<form id="${id}">${body}<button class="cta">${label}</button></form>`
const bar = n=>`<div class="track"><i style="transform:scaleX(${Math.min(1,n)})"></i></div>`
const art = (photo,label)=>`<div class="cover"><img src="assets/${photo}.webp" alt=""><span>${label}</span></div>`
const paths={
 home:'M3 10 12 3l9 7v11h-7v-7h-4v7H3Z',
 program:'M3 8v8m4-11v14M17 5v14m4-11v8M7 12h10M3 12h4m10 0h4',
 learn:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 club:'M14 9a4 4 0 1 1-8 0 4 4 0 0 1 8 0M2 21v-2q0-4 8-4t8 4v2M17 5q6 4 0 8m2 3q3 1 3 5',
 me:'M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0M4 21q0-6 8-6t8 6',
 arrow:'m9 6 6 6-6 6',back:'m15 6-6 6 6 6',check:'m5 12 4 4 10-10',close:'m6 6 12 12M6 18 18 6'
}
const icon = name=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${paths[name]}"/></svg>`
const row = (dest,label,note='',photo='')=>go(dest,(photo?`<img loading="lazy" src="assets/${photo}.webp" alt="">`:'')+`<span>${label}${note?`<small>${note}</small>`:''}</span>`+icon('arrow'),'item')
const detail = (label,body)=>`<details><summary>${label}</summary>${body}</details>`
const sample = ()=>t('Exemple','Sample')
const prog = (i=data.program)=>catalog.programs[i][en?2:1]
const weeks=i=>catalog.programs[i][3]+t(' semaines',' weeks')
const course=i=>catalog.courses[i][en?1:0]
const route = ()=>location.hash.slice(1).split('/')
const site = ()=>en?'en.html':'index.html'
const current = ()=>route()[0] || (data.ready?'home':'test')
const jump = name=>{ if(location.hash==='#'+name) render(); else location.hash=name }
function status(msg='') {
 $('#status').textContent=msg || (storageError?t('Stockage indisponible. Tes changements restent temporaires.','Storage unavailable. Changes are temporary.'):!navigator.onLine?t('Hors ligne · Mode local','Offline · Local mode'):'')
}
function save(){
 data.language=en?'en':'fr'
 try { localStorage.setItem(key,JSON.stringify(data)); storageError=false }
 catch { storageError=true }
 status()
}
function heading(back=''){
 return `<div class="bar">${back?go(back,icon('back')+t('Retour','Back'),''):`<a class="brand" href="${site()}">Ascension</a>`}<span class="meta">${t('Aperçu · Exemples','Preview · Samples')}</span>${btn('language',t('EN','FR'),'')}</div>`
}
const check = (name,val,label,checked,type='radio')=>`<label class="choice"><input type="${type}" name="${name}" value="${val}" ${checked?'checked':''} ${type==='radio'?'required':''}>${label}</label>`

// Keep the select as the form value, with one shared, keyboard-operated list for every screen.
let closePicker
function mountPicker(select){
 const label=select.labels[0], id=select.id||select.name
 const root=document.createElement('div')
 root.className='picker'
 root.innerHTML=`<button type="button" id="${id}-button" role="combobox" aria-expanded="false" aria-controls="${id}-list" aria-labelledby="${id}-label"><span></span>${icon('arrow')}</button>
  <div id="${id}-list" role="listbox" aria-labelledby="${id}-label" hidden>
  ${Array.from(select.options,(o,i)=>`<div id="${id}-opt-${i}" role="option">${esc(o.text)}${icon('check')}</div>`).join('')}</div>`
 label.id=id+'-label'
 label.htmlFor=id+'-button'
 label.after(root)
 select.hidden=true
 root.prepend(select)
 const button=root.querySelector('button'), list=button.nextElementSibling
 const options=Array.from(list.children)
 let index, typed='', lastKey=0
 function sync(){
  button.firstElementChild.textContent=select.selectedOptions[0].text
  options.forEach((o,i)=>o.setAttribute('aria-selected',i===select.selectedIndex))
 }
 function position(){
  const rect=button.getBoundingClientRect()
  const above=rect.top-16, below=innerHeight-tabs.offsetHeight-rect.bottom-16
  const up=below<list.scrollHeight+2 && above>below
  list.classList.toggle('above',up)
  list.style.maxHeight=Math.max(48,Math.floor(up?above:below))+'px'
 }
 function highlight(i){
  options[index]?.classList.remove('highlight')
  index=Math.max(0,Math.min(i,options.length-1))
  const item=options[index]
  item.classList.add('highlight')
  button.setAttribute('aria-activedescendant',item.id)
  const top=item.offsetTop, end=top+item.offsetHeight
  if(top<list.scrollTop) list.scrollTop=top-4
  else if(end>list.scrollTop+list.clientHeight) list.scrollTop=end-list.clientHeight+4
 }
 function outside(e){if(!root.contains(e.target))close()}
 function close(){
  list.hidden=true
  button.setAttribute('aria-expanded','false')
  button.removeAttribute('aria-activedescendant')
  document.removeEventListener('pointerdown',outside)
  window.removeEventListener('resize',position)
  window.removeEventListener('scroll',position)
  closePicker=null
 }
 function open(){
  closePicker?.()
  closePicker=close
  typed=''
  button.focus({preventScroll:true})
  list.hidden=false
  button.setAttribute('aria-expanded','true')
  position()
  highlight(select.selectedIndex)
  document.addEventListener('pointerdown',outside)
  window.addEventListener('resize',position)
  window.addEventListener('scroll',position)
 }
 function choose(i){
  close()
  button.focus({preventScroll:true})
  if(i===select.selectedIndex)return
  select.selectedIndex=i
  select.dispatchEvent(new Event('change',{bubbles:true}))
 }
 select.addEventListener('change',sync)
 button.onclick=()=>list.hidden?open():close()
 button.onblur=()=>{if(!list.hidden)close()}
 list.onmousedown=e=>e.preventDefault()
 list.onclick=e=>{
  const item=e.target.closest('[role=option]')
  if(item)choose(options.indexOf(item))
 }
 button.onkeydown=e=>{
  const key=e.key
  if(e.ctrlKey||e.metaKey||e.altKey)return
  if(key==='Tab'){if(!list.hidden)choose(index);return}
  if(key==='Escape'&&!list.hidden){e.preventDefault();close();return}
  if(key==='Enter'||key===' '){e.preventDefault();if(!e.repeat)list.hidden?open():choose(index);return}
  const letter=key.length===1
  if(!letter&&!['Home','End','ArrowDown','ArrowUp'].includes(key))return
  e.preventDefault()
  if(list.hidden)open()
  if(letter){
   typed=(e.timeStamp-lastKey<700?typed:'')+key.toLowerCase()
   lastKey=e.timeStamp
   const match=options.findIndex(o=>o.textContent.toLowerCase().startsWith(typed))
   if(match>=0)highlight(match)
  }else highlight(key==='Home'?0:key==='End'?options.length-1:index+(key==='ArrowDown'?1:-1))
 }
 sync()
}
function setup(page){
 if(page==='test')return heading()+bar(.25)+title(t('Ton','Your'),t('niveau.','level.'))+
 '<img class="intro-img" alt="" src="assets/traction.webp">'+text(t('Combien de tractions strictes peux-tu faire de suite ?','How many strict pull-ups can you do in a row?'))+
 form('level',[t('Aucune pour le moment','None yet'),t('Entre 1 et 9','Between 1 and 9'),t('10 ou plus','10 or more')].map((s,i)=>check('level',i,s,data.level===i)).join('')+
 `<label>${t('Ton objectif','Your goal')}<select name="goal"><option value="-1">${t("Aide-moi à choisir","Help me choose")}</option>${catalog.programs.map((p,i)=>`<option value="${i}" ${i===data.goal?'selected':''}>${prog(i)}</option>`).join('')}</select></label>`,t('Voir mon programme','See my program'))+
 text(t('Aperçu gratuit, sans compte. Tes choix restent sur cet appareil.','Free preview, no account. Your choices stay on this device.'))+
 (data.ready?go('home',t('Retour à l’accueil','Back home'),'sub'):'')
 if(page==='recommend')return heading('test')+bar(.5)+title(t('Ton','Your'),t('programme.','program.'))+art(catalog.programs[data.program][0],weeks(data.program))+
 `<div class="big">${prog()}</div>`+text(t('Suggestion d’exemple selon ton niveau et ton objectif. Tu pourras changer de programme dans l’appli.','Sample suggestion based on your level and goal. You can change programs in the app.'))+
 go('days',t('Choisir mes jours','Choose my days'))
 return heading(data.ready?'program':'recommend')+bar(.75)+title(t('Tes jours','Training'),t('de séance.','days.'))+
 form('days',dayNames().map((d,i)=>check('days',i,d,data.days.includes(i),'checkbox')).join('')+'<p role="alert" id="day-error"></p>',data.ready?t('Enregistrer','Save'):t('Découvrir ma séance','See my first workout'))
}
const exercises=()=>[
 [t('Tractions négatives','Negative pull-ups'),t('Descends en 5 secondes. Épaules basses.','Lower yourself in 5 seconds. Keep your shoulders down.'),4,'5'],
 ['Dips',t('Garde le mouvement contrôlé.','Keep the movement controlled.'),3,'8'],
 [t('Rowing australien','Australian rows'),t('Garde le corps aligné.','Keep your body in a straight line.'),3,'8'],
 [t('Gainage','Plank'),t('Respire régulièrement.','Breathe steadily.'),3,'20 s'],
 [t('Suspension','Dead hang'),t('Garde une prise stable.','Maintain a steady grip.'),2,'15 s']
]
const stats=()=>`<div class="pair">${box(`<span class="number">${data.completed.length}</span><small>${t('séances faites','workouts done')}</small>`)}${box(`<span class="number gold">${Math.max(0,...data.records.map(r=>r.value))}</span><small>${t('tractions max','max pull-ups')}</small>`)}</div>`
function home(){
 const list=exercises()
 return heading()+`<div class="line meta"><span>${t('Salut','Hi')}${data.name?' '+esc(data.name):''}</span><span>${t('Semaine','Week')} ${week()}</span></div>`+
 title(t('Séance<br>','Today’s<br>'),t('du jour.','workout.'))+
 box(`<small class="gold">${prog(data.work?.program)} · ${sample()}</small><div class="big">5 ${t('exercices','exercises')} · 35 min</div>`+text(list.map(e=>e[0]).join(', ')+'.'),'featured')+
 go('session',data.work?t('Reprendre la séance','Resume workout'):t('Commencer la séance','Start workout'))+stats()+
 row('help',t('Je bloque sur un exercice','I’m stuck on an exercise'))+row('tools',t('Outils d’entraînement','Training tools'))+
 (data.completed.length?text(t('Dernière séance · ','Last workout · ')+date(data.completed[0].at)):'')
}
function week(){return Math.min(catalog.programs[data.program][3],1+Math.floor(data.completed.filter(w=>w.program===data.program).length/Math.max(1,data.days.length)))}
const format = seconds=>[Math.floor(seconds/60),seconds%60].map(n=>String(n).padStart(2,'0')).join(':')
const remaining=()=>Math.max(0,Math.ceil(((data.work?.until||0)-Date.now())/1000))
function session(){
 if(!data.work){data.work={program:data.program,index:0,count:0,until:0};save()}
 const w=data.work, list=exercises(), [name,cue,sets,reps]=list[w.index],next=list[w.index+1], rest=remaining()
 return `<div class="bar">${go('home',icon('close')+t('Quitter','Exit'),'')}<span>${sample()} · ${w.index+1} / 5</span></div>`+bar((w.index+1)/5)+title(name)+text(cue)+
 `<div class="timer"><div class="meta">${t('Repos','Rest')}</div><div class="clock" role="timer">${format(rest)}</div>
 <div class="actions" id="rest" ${rest?'':'hidden'}>${btn('more','+15 s','')}${btn('skip',t('Passer le repos','Skip rest'),'')}</div>
 <div class="marks">${Array.from({length:sets},(_,i)=>`<span class="${i<w.count?'done':i===w.count?'current':''}">${i<w.count?icon('check'):i+1}</span>`).join('')}</div>
 <small>${t('Série','Set')} ${w.count+1} / ${sets} · ${reps}${reps.endsWith('s')?'':t(' répétitions',' reps')}</small></div>
 <div class="finish">${box(next?`<span class="meta">${t('Ensuite','Next')} · </span>${next[0]} · ${next[2]} × ${next[3]}`:t('Dernier exercice','Last exercise'))}
 ${btn('done',t(`Série ${w.count+1} faite`,`Set ${w.count+1} done`),'cta')}</div>`
}
function done(){
 const w=data.work
 if(!w)return
 if(++w.count>=exercises()[w.index][2]){w.index++;w.count=0}
 if(w.index===exercises().length){
  data.completed.unshift({program:w.program,at:Date.now()});data.work=null;save();jump('finished');return
 }
 w.until=Date.now()+90000;save();render()
}
setInterval(()=>{
 const clock=$('.clock')
 if(!clock)return
 let n=remaining()
 if(['timer','emom','express'].includes(current())){
  n=Math.floor((elapsed+(started?Date.now()-started:0))/1000)
  if(current()==='express'){
   n=Math.max(0,duration*60-n)
   if(n===0&&started){started=0;elapsed=duration*60000;render();return}
  }
  if(current()==='emom'){
   $('#minute').textContent=t('Minute ','Minute ')+(1+Math.floor(n/60))
   n=60-n%60
  }
 }
 if(clock.textContent===format(n))return
 clock.textContent=format(n)
 clock.classList.remove('tick')
 requestAnimationFrame(()=>clock.classList.add('tick'))
 if($('#rest'))$('#rest').hidden=!n
},200)
const skills=()=>[t('Tractions','Pull-ups'),t('Pompes','Push-ups'),'Dips','Handstand','HSPU','Front lever','Planche','Muscle-up','L-sit']
const master=()=>['Front lever',t('10 tractions','10 pull-ups'),'Muscle-up','Handstand',t('Pas le temps','Short on time')]
const coursePics=['handstand','unbras','planche','front','muscleup','traction','debardeur','torse','profil']
const issues=()=>[...skills(),t('Manque de temps','Short on time'),t('Régularité','Consistency'),t('Progression en pause','Progress plateau')]
function program(){
 const p=data.program
 return heading()+title(t('Mon','My'),t('programme.','program.'))+art(catalog.programs[p][0],prog()+' · '+weeks(p))+
 `<div class="line"><b>${t('Semaine','Week')} ${week()}</b>${go('days',t('Modifier','Edit'),'gold')}</div>
 <div class="week">${dayNames().map((d,i)=>`<span title="${d}" class="${data.days.includes(i)?'selected':''} ${(new Date().getDay()+6)%7===i?'today':''}">${d.slice(0,2)}</span>`).join('')}</div>`+
 go('session',data.work?t('Reprendre la séance','Resume workout'):t('Lancer la séance exemple','Start sample workout'))+
 row('trees',t('Arbres de progression','Skill trees'))+row('tools',t('Outils','Tools'))+
 '<h2>'+t('Les programmes','All programs')+'</h2>'+catalog.programs.map((v,i)=>row('plan/'+i,prog(i),weeks(i)+(i===p?t(' · En cours',' · Active'):''),v[0])).join('')+go('test',t('Refaire le test','Retake the test'),'outline')
}
function training(page,i){
 if(page==='program')return program()
 if(page==='plan')return heading('program')+title(prog(i))+art(catalog.programs[i][0],weeks(i))+
 text(t('Séance de démonstration commune aux six programmes. Le contenu complet reste réservé aux membres.','The same sample workout is used across all six programs. Full content is reserved for members.'))+
 exercises().map(e=>detail(e[0]+' · '+e[2]+' × '+e[3],text(e[1]))).join('')+
 (data.program===i?go('session',t('Ouvrir la séance','Open workout')):btn('choose',t('Choisir ce programme','Choose program'),'cta'))+
 (data.work?text(t('Ta séance en cours reste disponible jusqu’à sa fin.','Your current workout stays available until you finish it.')):'')
 if(page==='trees')return heading('program')+title(t('Ma','My'),t('progression.','progress.'))+skills().map((s,k)=>row('skill/'+k,s,(data.branches[k]||0)+' / 3')).join('')
 if(page==='skill'){
  const n=data.branches[i]||0
  return heading('trees')+title(skills()[i])+bar(n/3)+text(t('Étapes d’exemple à valider dans l’ordre.','Sample steps to check off in order.'))+
  [t('Découvrir le mouvement','Discover the movement'),t('Répéter avec contrôle','Repeat with control'),t('Valider la figure','Complete the skill')].map((s,j)=>box((j<n?'<b class="gold">✓ </b>':(j+1)+' · ')+s)).join('')+
  (n<3?btn('step',t('Valider l’étape','Complete step'),'cta'):text(t('Figure validée','Skill completed')))+(n?btn('undo',t('Annuler la dernière étape','Undo last step'),'sub'):'')
 }
 if(page==='learn')return heading()+title(t('Mes','My'),t('formations.','courses.'))+text(t('9 formations · 123 leçons','9 courses · 123 lessons'))+
 catalog.courses.map((c,k)=>row('course/'+k,course(k),c[2]+t(' leçons',' lessons')+(data.learned.includes(k)?t(' · Extrait vu',' · Preview completed'):''),coursePics[k])).join('')+
 '<h2>'+t('Masterclasses','Masterclasses')+'</h2>'+text(t('En français','In French'))+master().map((s,k)=>row('master/'+k,s,'',[ 'front','traction','muscleup','handstand','profil'][k])).join('')
 if(page==='course'||page==='master'){
  const lesson=page==='course',key=lesson?i:100+i
  const label=lesson?course(i):master()[i]
  const image=lesson?coursePics[i]:['front','traction','muscleup','handstand','profil'][i]
  const viewed=data.learned.includes(key)
  return heading('learn')+title(label)+art(image,lesson?catalog.courses[i][2]+t(' leçons',' lessons'):'Masterclass · FR')+
  box('<b>'+t('Extrait d’exemple','Sample preview')+'</b>'+text(t('Pour suivre ta progression sur ce thème, note ton point de départ dans ton journal et garde une trace de chaque séance.','To follow your progress on this topic, record your starting point and log each session in your journal.')))+
  text(t('Aucun cours privé ni vidéo complète dans cet aperçu.','Private lessons and full videos are not included in this preview.'))+
  btn('learned',viewed?t('Marquer comme non vu','Mark as unseen'):t('Marquer l’extrait comme vu','Mark preview complete'),viewed?'outline':'cta')+go('journal',t('Ouvrir mon journal','Open journal'),'sub')
 }
 if(page==='help')return heading('home')+title(t('Je','I’m'),t('bloque.','stuck.'))+text(t('12 diagnostics · Choisis un sujet.','12 diagnostics · Pick a topic.'))+issues().map((s,k)=>row('issue/'+k,s)).join('')
 if(page==='issue')return heading('help')+title(issues()[i])+text(t('Diagnostic d’exemple · Où en es-tu ?','Sample diagnostic · Where are you now?'))+
 [t('Je ne sais pas par où commencer','I don’t know where to start'),t('Je ne vois plus de progrès','I’ve stopped progressing'),t('Je manque de temps','I’m short on time')].map((s,k)=>detail(s,
 text([t('Retrouve ton point de départ avec le test de niveau.','Find your starting point with the level test.'),t('Compare tes dernières séances dans le journal.','Compare your latest sessions in your journal.'),t('Ajuste les jours de ton programme.','Adjust your training days.')][k])+go(['test','journal','days'][k],[t('Test de niveau','Level test'),t('Journal','Journal'),t('Mes jours','Training days')][k],'outline'))).join('')
 if(page==='tools')return heading('home')+title(t('Mes','My'),t('outils.','tools.'))+
 row('timer',t('Chrono de maintien','Hold timer'))+row('emom','EMOM',t('Une série par minute','One set per minute'))+
 row('counter','Micro-Hold')+row('express',t('Séance express','Express session'),'15 – 45 min')+
 row('library',t('Bibliothèque d’exercices','Exercise library'))+row('help',t('Je bloque','I’m stuck'))+
 row('mobility',t('Mobilité guidée','Guided mobility'))+row('nutrition',t('Calculateur nutritionnel','Nutrition calculator'))
 if(page==='express'){
  const left=Math.max(0,duration*60-Math.floor((elapsed+(started?Date.now()-started:0))/1000))
  return heading('tools')+title(t('Séance','Express'),t('express.','workout.'))+
   (elapsed||started?'':`<label>${t('Temps disponible','Time available')}<select id="duration">${[15,20,25,30,35,40,45].map(n=>`<option value="${n}" ${duration===n?'selected':''}>${n} min</option>`).join('')}</select></label>`)+
   `<div class="timer"><div class="clock" role="timer">${format(left)}</div></div>`+
   (left?btn('start',started?'Pause':t('Démarrer','Start'),'cta'):text(t('Temps écoulé.','Time’s up.')))+
   btn('reset',t('Remettre à zéro','Reset'))+text(t('Exercices d’exemple','Sample exercises'))+
   exercises().map(e=>detail(e[0],text(e[1]))).join('')
 }
 if(page==='nutrition'){
  const fields=[t('Portion en g','Portion in g'),'kcal / 100 g',t('Protéines en g / 100 g','Protein in g / 100 g')]
  return heading('tools')+title(t('Ma','My'),t('portion.','portion.'))+
   text(t('Recopie les valeurs de l’étiquette de ton aliment.','Enter the values on the food label.'))+
   form('nutrition',fields.map((label,j)=>`<label>${label}<input required type="number" step="any" min="0" max="${[10000,1000,100][j]}" inputmode="decimal" name="n${j}"></label>`).join(''),t('Calculer','Calculate'))+
   '<p id="result" role="status"></p>'+detail(t('Shakers et recettes','Shakes and recipes'),text(t('Recettes de Noé · À COMPLÉTER','Noé’s recipes · TO BE COMPLETED')))
 }
 if(page==='mobility')return heading('tools')+title(t('Mobilité','Guided'),t('guidée.','mobility.'))+
  text(t('Extrait de démonstration · Voix de ton appareil','Preview · Device voice'))+
  box('<p id="voice">'+t('Installe-toi dans un endroit dégagé. Relâche les épaules et respire tranquillement.','Find a clear space. Relax your shoulders and breathe normally.')+'</p>')+
  btn('listen',t('Écouter l’extrait','Play sample'),'cta')+btn('silence',t('Arrêter','Stop'))
 if(page==='library')return heading('tools')+title(t('Les','Sample'),t('exercices.','exercises.'))+text(t('Extraits d’exemple','Sample previews'))+exercises().map(e=>detail(e[0],text(e[1]))).join('')
 if(page==='counter')return heading('tools')+title('Micro-','Hold.')+box(`<div class="clock">${data.holds||0}</div>`)+btn('hold','+ 1','cta')+btn('clear',t('Remettre à zéro','Reset'))
 if(page==='timer'||page==='emom')return heading('tools')+title(page==='timer'?t('Chrono','Hold'): 'EMOM',page==='timer'?t('de maintien.','timer.'):'')+
 `<div class="timer"><div class="clock" role="timer">${format(Math.floor(elapsed/1000))}</div><p id="minute"></p></div>`+btn('start',started?'Pause':t('Démarrer','Start'),'cta')+btn('reset',t('Remettre à zéro','Reset'))
}
let started=0,elapsed=0,tool='',duration=15
const empty=(fr,eng)=>box(text(t(fr,eng)))
function community(){
 return heading()+title(t('Le','The'),t('club.','club.'))+
 text(t('Espace de démonstration. Tes messages restent sur cet appareil.','Preview space. Messages stay on this device.'))+
 box(`<small class="gold">${t('Défi du mois · Exemple','Monthly challenge · Sample')}</small><div class="big">${t('Rester régulier','Stay consistent')}</div>`+text(t('Termine une séance ce mois-ci.','Finish a workout this month.'))+btn('challenge',data.challenge?t('Quitter le défi','Leave challenge'):t('Participer','Join challenge')),'featured')+
 (data.challenge?detail(t('Classement local','Local leaderboard'),text((esc(data.name)||t('Moi','Me'))+' · '+data.completed.filter(w=>new Date(w.at).toISOString().slice(0,7)===new Date().toISOString().slice(0,7)).length+t(' séances',' workouts'))):'')+
 form('post',`<label>${t('Question ou record','Question or record')}<textarea maxlength="500" required name="body"></textarea></label>`,t('Ajouter au fil local','Add to local feed'))+
 (data.posts.length?data.posts.map((post,i)=>box(`<small>${esc(data.name)||t('Moi','Me')} · ${date(post.at)}</small><p class="note-text">${esc(post.body)}</p>`+btn('remove-'+i,t('Supprimer','Delete'),'sub'))).join(''):empty('Aucun message pour le moment.','No messages yet.'))
}
function profile(page){
 const back=heading('me')
 const price=catalog.prices[Number(en)]
 if(page==='me'){
  const level=1+(data.level||0)+Math.floor(data.completed.length/5)
  const pct=data.completed.length%5*20
  const records=data.records.slice(0,6).reverse()
  return heading()+title(t('Niveau','Level'),level)+bar(pct/100)+`<small>${pct}% ${t('vers le niveau','towards level')} ${level+1}</small>`+stats()+
  box(`<small>${t('Tractions max · Derniers relevés','Max pull-ups · Latest entries')}</small>`+(records.length?`<div class="graph">${records.map(r=>`<div title="${date(r.at)}" style="height:${Math.round(100*r.value/Math.max(1,...records.map(v=>v.value)))}%">${r.value}</div>`).join('')}</div>`:text(t('Ajoute un record pour voir ta progression.','Add a record to see your progress.'))))+
  row('journal',t('Records et journal','Records and journal'))+row('photos',t('Photos de progrès','Progress photos'))+row('profile',t('Mon profil','My profile'))+row('coaching','Coaching')+
  go('subscription',t('Gérer ou résilier mon abonnement','Manage or cancel my subscription'),'outline active')+
  row('install',t('Installer l’appli','Install the app'))+`<a class="sub" href="${site()}">${t('Retour au site','Back to the site')}</a>`
 }
 if(page==='journal')return back+title(t('Mon','My'),t('journal.','journal.'))+
 form('record',`<label>${t('Maximum de tractions','Maximum pull-ups')}<input type="number" inputmode="numeric" name="value" min="0" max="999" required></label>`,t('Ajouter un record','Add a record'))+
 form('entry',`<label>${t('Comment tu te sens ?','How are you feeling?')}<textarea name="body" maxlength="800" required></textarea></label>`,t('Enregistrer la note','Save note'))+
 '<h2>'+t('Historique','History')+'</h2>'+([...data.records,...data.completed,...data.entries].sort((a,b)=>b.at-a.at).map(v=>box(`<small>${date(v.at)}</small><p class="note-text">${v.body?esc(v.body):v.program!=null?prog(v.program)+t(' · Séance terminée',' · Workout complete'):v.value+t(' tractions',' pull-ups')}</p>`)).join('')||empty('Ton journal est vide.','Your journal is empty.'))
 if(page==='profile')return back+title(t('Mon','My'),t('profil.','profile.'))+
 form('profile',`<label>${t('Prénom','First name')}<input name="name" autocomplete="given-name" maxlength="32" value="${esc(data.name)}"></label>`,t('Enregistrer','Save'))+
 go('test',t('Refaire le test de niveau','Retake level test'),'outline')+
 detail(t('Effacer les données locales','Clear local data'),text(t('Supprime les séances, messages, notes et photos de cet aperçu sur cet appareil.','Deletes workouts, messages, notes and photos from this preview on this device.'))+btn('erase',t('Confirmer la suppression','Confirm deletion')))
 if(page==='photos')return back+title(t('Mes','My'),t('photos.','photos.'))+
 text(t('Stockage local uniquement. Toute personne qui utilise ce profil de navigateur peut les voir. Utilise des photos de test.','Local storage only. Anyone using this browser profile can see them. Use sample photos.'))+
 `<label>${t('Ajouter une photo','Add a photo')}<input id="upload" type="file" accept="image/jpeg,image/png,image/webp"></label>`+
 (data.photos.length?`<div class="albums">${data.photos.map((v,i)=>box(`<img src="${esc(v.src)}" alt="${t('Progression','Progress')}"><small>${date(v.at)}</small>`+btn('delete-'+i,t('Supprimer','Delete'),'sub'))).join('')}</div>`:empty('Aucune photo enregistrée.','No saved photos.'))
 if(page==='coaching')return back+title('Coaching',t('individuel.','sessions.'))+art('profil','Noé')+text(t('Programme personnalisé, corrections chaque semaine et appels. Le coaching est proposé séparément. La réservation est désactivée dans cet aperçu.','A custom program, weekly feedback and calls. Coaching is separate. Booking is disabled in this preview.'))+go('program',t('Mon programme','My program'),'outline')
 if(page==='subscription')return back+title(t('Mon','My'),t('abonnement.','subscription.'))+
 text(t('Simulation locale. Aucun paiement, aucun effet sur ton abonnement réel.','Local preview. No payment or change to a real subscription.'))+
 (data.expired?box(t('Abonnement expiré · Exemple','Expired subscription · Sample'))+btn('renew',t('Réactiver l’aperçu','Reactivate preview'),'cta'):
 form('plan',check('plan','month',t('Mensuel','Monthly')+' · '+price.month,data.plan==='month')+check('plan','year',t('Annuel','Yearly')+' · '+price.year,data.plan==='year'),t('Enregistrer la formule','Save plan'))+
 detail(t('Simuler une résiliation','Simulate cancellation'),text(t('Affiche l’écran d’expiration de la démo.','Show the expired preview screen.'))+btn('expire',t('Confirmer la simulation','Confirm simulation'))))
 if(page==='install')return back+title(t('Installer','Install'),t('l’appli.','the app.'))+
 box('<b>iPhone</b>'+text(t('Ouvre cette page dans Safari. Touche Partager, puis « Sur l’écran d’accueil » et « Ajouter ».','Open this page in Safari. Tap Share, Add to Home Screen, then Add.')))+
 box('<b>Android</b>'+text(t('Dans Chrome, ouvre le menu ⋮ puis « Ajouter à l’écran d’accueil » ou « Installer l’application ».','In Chrome, open the ⋮ menu and choose Add to Home screen or Install app.')))+
 text(t('Utilise une adresse HTTPS stable. Un lien de partage temporaire cesse de fonctionner à la fermeture du tunnel.','Use a permanent HTTPS address. A temporary link stops working when the tunnel closes.'))
}
function render(){
 closePicker?.()
 status()
 const page=current(),i=Number(route()[1])
 const groups={home:['home','help','issue','finished'],program:['program','plan','trees','skill','tools','library','counter','timer','emom','express','mobility','nutrition'],learn:['learn','course','master'],club:['club'],me:['me','profile','photos','journal','subscription','coaching','install']}
 const labels=t(['Accueil','Programme','Formation','Communauté','Moi'],['Home','Program','Courses','Community','Me'])
 const group=Object.keys(groups).find(k=>groups[k].includes(page))
 const limits={plan:6,course:9,master:5,skill:9,issue:12}
 const invalid=Object.hasOwn(limits,page)&&(!Number.isInteger(i)||i<0||i>=limits[page])
 document.documentElement.lang=t('fr','en')
 document.title='Ascension Club · '+t('Aperçu','Preview')
 tabs.hidden=!group
 tabs.setAttribute('aria-label',t('Navigation principale','Main navigation'))
 tabs.innerHTML=Object.keys(groups).map((id,n)=>`<a href="#${id}" ${id===group?'aria-current="page"':''}>${icon(id)}${labels[n]}</a>`).join('')
 if(['timer','emom','express'].includes(page)&&page!==tool){started=elapsed=0;tool=page}
 if(page!=='mobility')window.speechSynthesis?.cancel()
 screenEl.className=page==='session'?'guide':''
 let html
 if(data.expired&&page!=='subscription'){
  tabs.hidden=true
  html=heading()+title(t('Abonnement','Subscription'),t('expiré.','expired.'))+text(t('État simulé, aucun paiement nécessaire.','Simulated state. No payment needed.'))+btn('renew',t('Réactiver l’aperçu','Reactivate preview'),'cta')
 }else if(!invalid){
  if(['test','recommend','days'].includes(page))html=setup(page)
  else if(page==='session')html=session()
  else if(page==='finished')html=heading()+title(t('Séance','Workout'),t('terminée.','complete.'))+stats()+go('journal',t('Voir mon journal','See journal'))+go('home',t('Retour à l’accueil','Back home'),'sub')
  else if(page==='home')html=home()
  else if(page==='club')html=community()
  else if(group==='me')html=profile(page)
  else html=training(page,i)
 }
 screenEl.innerHTML=html||heading()+title(t('Page introuvable.','Page not found.'))+go('home',t('Accueil','Home'))
 screenEl.querySelectorAll('select').forEach(mountPicker)
 window.scrollTo({top:0,behavior:'instant'})
 screenEl.focus({preventScroll:true})
}
document.addEventListener('submit',e=>{
 e.preventDefault()
 const formData=new FormData(e.target)
 const val=name=>String(formData.get(name)||'').trim()
 const note={at:Date.now(),body:val('body')}
 let next=current()
 switch(e.target.id){
  case 'nutrition':{
   const grams=Number(val('n0'))
   const amount=n=>(grams*Number(val(n))/100).toLocaleString(t('fr-FR','en-GB'),{maximumFractionDigits:2})
   $('#result').textContent=amount('n1')+' kcal · '+amount('n2')+t(' g de protéines',' g protein')
   return
  }
  case 'level':
   data.level=Number(val('level'));data.goal=Number(val('goal'))
   data.program=data.goal<0?[0,1,3][data.level]:data.level===0?0:data.level===1&&data.goal>1?1:data.goal
   next='recommend';break
  case 'days':{
   const days=formData.getAll('days').map(Number)
   if(!days.length){$('#day-error').textContent=t('Choisis au moins un jour.','Choose at least one day.');return}
   data.days=days;next=data.ready?'program':'home';data.ready=true;break
  }
  case 'profile':data.name=val('name');next='me';break
  case 'record':data.records.unshift({value:Number(val('value')),at:Date.now()});break
  case 'post':case 'entry':
   if(!note.body){status(t('Écris un message.','Enter a message.'));return}
   data[e.target.id==='post'?'posts':'entries'].unshift(note);break
  case 'plan':data.plan=val('plan');next='me';break
 }
 save();jump(next)
})
document.addEventListener('click',e=>{
 const button=e.target.closest('[data-act]')
 if(!button)return
 const action=button.dataset.act,i=Number(route()[1])
 const y=scrollY
 let next=current()
 switch(action){
  case 'listen':{
   const unsupported=()=>status(t('Lecture vocale indisponible sur cet appareil.','Voice playback unavailable on this device.'))
   if(!window.speechSynthesis){unsupported();return}
   speechSynthesis.cancel()
   const voice=new SpeechSynthesisUtterance($('#voice').textContent)
   voice.lang=t('fr-FR','en-GB')
   voice.onerror=e=>{if(!['interrupted','canceled'].includes(e.error))unsupported()}
   speechSynthesis.speak(voice)
   return
  }
  case 'silence':window.speechSynthesis?.cancel();return
  case 'language':{
   en=!en
   const url=new URL(location.href);url.searchParams.set('l',t('fr','en'))
   history.replaceState(null,'',url);break
  }
  case 'done':done();return
  case 'more':data.work.until=Math.max(data.work.until,Date.now())+15000;break
  case 'skip':data.work.until=0;break
  case 'choose':data.program=i;next='program';break
  case 'step':data.branches[i]=Math.min(3,(data.branches[i]||0)+1);break
  case 'undo':data.branches[i]=Math.max(0,data.branches[i]-1);break
  case 'learned':{
   const k=current()==='master'?100+i:i
   data.learned=data.learned.includes(k)?data.learned.filter(v=>v!==k):[...data.learned,k];break
  }
  case 'challenge':data.challenge=!data.challenge;break
  case 'hold':data.holds=(data.holds||0)+1;break
  case 'clear':data.holds=0;break
  case 'start':if(started){elapsed+=Date.now()-started;started=0}else started=Date.now();break
  case 'reset':started=elapsed=0;break
  case 'expire':data.expired=true;next='home';break
  case 'renew':data.expired=false;next='home';break
  case 'erase':localStorage.removeItem(key);location.replace('app.html?l='+t('fr','en'));return
  default:
   if(action.startsWith('delete-'))data.photos.splice(Number(action.slice(7)),1)
   if(action.startsWith('remove-'))data.posts.splice(Number(action.slice(7)),1)
 }
 save()
 if(next!==current()){jump(next);return}
 render()
 if(action==='language')screenEl.classList.add('switching')
 window.scrollTo({top:y,behavior:'instant'})
})
document.addEventListener('change',async e=>{
 if(e.target.id==='duration'){duration=Number(e.target.value);$('.clock').textContent=format(duration*60);return}
 if(e.target.id!=='upload'||!e.target.files.length)return
 try{
  const bitmap=await createImageBitmap(e.target.files[0])
  const canvas=document.createElement('canvas'),scale=Math.min(1,720/Math.max(bitmap.width,bitmap.height))
  canvas.width=bitmap.width*scale;canvas.height=bitmap.height*scale
  canvas.getContext('2d').drawImage(bitmap,0,0,canvas.width,canvas.height);bitmap.close()
  data.photos.unshift({at:Date.now(),src:canvas.toDataURL('image/jpeg',.78)})
  save()
  if(storageError){data.photos.shift();status(t('Espace insuffisant. Supprime une photo et réessaie.','Not enough space. Remove a photo and try again.'));return}
  render()
 }catch{status(t('Impossible de lire la photo. Essaie un fichier JPEG ou PNG.','Unable to read the photo. Try a JPEG or PNG.'))}
})
addEventListener('hashchange',render)
addEventListener('online',()=>status())
addEventListener('offline',()=>status())
save()
render()
if('serviceWorker' in navigator && location.protocol!=='file:')navigator.serviceWorker.register('./sw.js').catch(()=>status(t('Installation hors ligne indisponible.','Offline installation unavailable.')))
