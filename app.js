"use strict";
const G={
26:['Completa en presente simple.','She works every day.','She work every day.','She working every day.','She do work every day.'],
27:['Completa en presente continuo.','I am studying right now.','I is studying right now.','I studying right now.','I am study right now.'],
28:['Completa en pasado simple.','Yesterday, I went to work.','Yesterday, I goed to work.','Yesterday, I go to work.','Yesterday, I have went to work.'],
29:['Completa en pasado continuo.','I was studying when you called.','I were studying when you called.','I was study when you called.','I studying when you called.'],
30:['Completa en present perfect.','I have seen that film.','I have saw that film.','I have see that film.','I have seeing that film.'],
31:['Elige la preposición correcta.','Since','For','During','At'],
32:['Elige la preposición correcta.','For','Since','At','On'],
33:['Completa en pasado simple.','I bought my computer last year.','I buyed my computer last year.','I buy my computer last year.','I have bought my computer last year.'],
34:['Elige la traducción correcta.',null,'Terminé hace mucho tiempo.','Todavía no he terminado.','Estoy a punto de terminar.'],
35:['Elige la traducción correcta.',null,'Ya he terminado.','Acabo de terminar.','No terminé ayer.'],
36:['Corrige la frase.',null,'I am agree with you.','I agreeing with you.','I do agrees with you.'],
37:['Corrige la frase que expresa la edad.',null,'I have 30 years.','I am 30 years.','I have 30 years old.'],
38:['Corrige la frase.',null,"She don't like coffee.","She doesn't likes coffee.","She not like coffee."],
39:['Corrige la frase para decir «Estoy aburrido».',null,'I am boring.','I am bore.','I have bored.'],
40:['Completa la pregunta.', 'Much','Many','Few','Several'],
41:['Completa la pregunta.','Many','Much','Little','Amount of'],
42:['Completa en presente simple.',null,'There is some problems.','There be some problems.','There am some problems.'],
43:['Elige la traducción correcta.',null,'Debes descansar necesariamente.','No deberías descansar.','No tienes que descansar.'],
44:['Elige la traducción correcta.',null,'No debes venir: está prohibido.','Tienes que venir.','Deberías venir.'],
45:['Elige la traducción correcta.',null,'No tienes obligación de fumar aquí.','Deberías fumar aquí.','Puedes fumar aquí.'],
46:['Completa el primer condicional.',null,'I would stay home.','I will stayed home.','I would stayed home.'],
47:['Completa el segundo condicional.',null,'I will travel more.','I would travelled more.','I would travelling more.'],
48:['Elige el comparativo correcto.','Easier','Easyer','Easiest','More easier'],
49:['Elige el superlativo correcto.','The best','The better','The goodest','The most good'],
50:['Completa con la preposición adecuada.','In','On','At','To']
};
const app=document.getElementById('app'), 
  SAMPLE_ID='english-pocket-practico100', KEY='english-quest-standalone-v2', LEGACY_KEY='english-pocket-standalone-v2';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const clean=s=>typeof s==='string'?s.trim():'';
function first(...items){return items.map(clean).find(Boolean)||''}
const normalize=s=>String(s??'').normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘]/g,"'").toLowerCase().trim().replace(/[.?!¡¿]+$/g,'').replace(/\s+/g,' ');
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return (h>>>0).toString(36)}
function shuffle(a){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function audioURL(value,base){if(value&&typeof value==='object')value=first(value.src,value.url,value.path);value=clean(value);if(!value)return '';if(/^data:audio\/[a-z\d.+-]+;base64,[A-Za-z\d+/=\r\n]+$/i.test(value))return value;try{const u=new URL(value,base||undefined);return ['https:','http:'].includes(u.protocol)?u.href:''}catch{return ''}}
const spanishNotes=/^(No significa|Sustantivo incontable|En informática|Present simple:|Present continuous\.|Past simple\.|Past continuous\.|Present perfect|Punto de inicio|Duración\.|Agree es|La edad se|Doesn't en|Boring describe|Money es|Books es|Plural:|Consejo\.|No hay obligación|Prohibición\.|Primer condicional|Segundo condicional|Interested in \+)/i;
function normalizeDeck(raw,fallback='Colección importada',source='local',base=''){
  if(!raw||typeof raw!=='object')throw new Error('El archivo no contiene una colección JSON.');
  if(raw.deck&&Array.isArray(raw.deck.cards))raw=raw.deck;
  const list=Array.isArray(raw)?raw:raw.cards;
  if(!Array.isArray(list)||!list.length)throw new Error('Se esperaba una lista de tarjetas o un objeto con una propiedad cards no vacía.');
  if(list.length>20000)throw new Error('La colección es demasiado grande (máximo: 20.000 tarjetas).');
  const prepared=list.map((c,i)=>{
    if(!c||typeof c!=='object')throw new Error('Tarjeta '+(i+1)+' no válida.');
    const en=first(c.en,c.english,c.word,c.term,c.front),es=first(c.es,c.spanish,c.translation,c.meaning,c.back);
    if(!en||!es)throw new Error('La tarjeta '+(i+1)+' no tiene texto en inglés y traducción o respuesta (en/es).');
    const old=clean(c.example), structuredExample=c.example&&typeof c.example==='object'?c.example:{};
    const exampleEn=first(c.exampleEn,c.exampleEN,c.example_en,c.exampleEnglish,c.englishExample,c.sentenceEn,c.sentence_en,c.sentence,c.phrase,structuredExample.en,structuredExample.english,old&&!spanishNotes.test(old)?old:'');
    const exampleEs=first(c.exampleEs,c.exampleES,c.example_es,c.exampleTranslation,c.example_translation,c.exampleSpanish,c.spanishExample,c.sentenceEs,c.sentence_es,structuredExample.es,structuredExample.translation,structuredExample.spanish);
    const note=first(c.note,c.notes,old&&spanishNotes.test(old)?old:'');
    const category=first(c.category,c.topic,raw.category,'Vocabulario'),level=first(c.level,raw.level,'');
    const grammar=/gram[aá]tica|grammar/i.test(category);
    const hasGap=/_{2,}|□|^Correct:/i.test(en);
    const spokenEn=first(c.spokenEn,c.pronunciationText,grammar&&hasGap?exampleEn:'',grammar&&hasGap&&/^[A-Za-z][A-Za-z\s’'.!?-]+[.!?]$/.test(es)?es:'',grammar&&hasGap?'':en);
    return {rawId:first(c.rawId,c.id)||'c-'+hash(en+'\u001f'+es),en,es,category,level,exampleEn,exampleEs,note,spokenEn,exampleOrigin:clean(c.exampleOrigin),wordAudio:audioURL(c.wordAudio||c.audioWord||c.audioEn||c.audio_en||c.audioUrl||c.audio,base),exampleAudio:audioURL(c.exampleAudio||c.audioExample||c.example_audio||c.exampleAudioUrl||c.sentenceAudio||c.audioSentence||structuredExample.audio,base)};
  });
  const title=first(raw.title,raw.name,raw.deckName,fallback);
  // Collection identifiers are content-based if a stable explicit ID is absent.
  const explicitId=first(raw.id,raw.deckId);
  const id=(explicitId&&explicitId!=='all'?explicitId:'')||'deck-'+hash(prepared.map(c=>c.en+'\u001f'+c.es).join('\u001e'));
  const unique=new Set();
  const cards=prepared.map((c,i)=>{let key=c.rawId, suffix=1;while(unique.has(key))key=c.rawId+'-'+(i+1)+'-'+suffix++;unique.add(key);return {...c,id:key,key:id+'::'+key,deckId:id,deckTitle:title}});
  return {id,title,source,cards,language:first(raw.language,'en-GB')};
}
let saved={decks:[],seen:{},history:[],accent:'en-GB'};
try{const x=JSON.parse(localStorage.getItem(KEY)||localStorage.getItem(LEGACY_KEY)||'{}');if(x&&typeof x==='object'){saved={decks:Array.isArray(x.decks)?x.decks:[],seen:x.seen&&typeof x.seen==='object'&&!Array.isArray(x.seen)?x.seen:{},history:Array.isArray(x.history)?x.history:[],accent:x.accent==='en-US'?'en-US':'en-GB'}}}catch{}
const bundled=new Map(DEFAULT_DECKS.map(x=>{const d=normalizeDeck(x,'Colección inicial','incluida');return [d.id,d]}));
const local=new Map();
for(const d of saved.decks){try{const valid=normalizeDeck(d,d.title,'local');local.set(valid.id,valid)}catch{}}
let storageOk=true;
const state={view:'home',deck:'all',category:'Todas',count:10,mode:'unseen',quiz:[],index:0,selected:null,typed:'',checked:false,results:[],reviewFilter:'all',source:'',studyDeck:'all',studyCategory:'Todas',studyIndex:0,revealed:false,studySearch:''};
function getDecks(){const map=new Map(bundled);for(const [id,d] of local)map.set(id,d);return [...map.values()]}
function allCards(){return getDecks().flatMap(d=>d.cards)}
function cardCount(){return allCards().length}
function persist(){saved.decks=[...local.values()];try{localStorage.setItem(KEY,JSON.stringify(saved));storageOk=true}catch{storageOk=false;toast('No queda espacio de almacenamiento o el navegador lo impide. Exporta una copia para conservar tus cambios.')}}
let toastTimer;
function toast(message){const t=document.getElementById('toast');t.textContent=message;t.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{t.hidden=true},5500)}
function download(data,name){const blob=new Blob([JSON.stringify(data,null,2)+'\n'],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),2000)}
function exportBackup(){download({format:'english-quest-backup',version:1,decks:getDecks().map(d=>({...d,source:'local'})),seen:saved.seen,history:saved.history,accent:saved.accent},'English_Quest_copia_de_seguridad.json')}
function exportDeck(id){const d=getDecks().find(d=>d.id===id);if(!d)return;download({version:1,id:d.id,title:d.title,language:d.language,cards:d.cards.map(c=>({id:c.rawId,en:c.en,es:c.es,category:c.category,level:c.level,exampleEn:c.exampleEn,exampleEs:c.exampleEs,note:c.note,spokenEn:c.spokenEn,exampleOrigin:c.exampleOrigin,...(c.wordAudio?{wordAudio:c.wordAudio}:{}),...(c.exampleAudio?{exampleAudio:c.exampleAudio}:{})}))},(d.title.replace(/[^\p{L}\p{N}]+/gu,'_').replace(/^_+|_+$/g,'')||'coleccion')+'.json')}
async function importFiles(files){let n=0,errors=[];const imports=[];for(const f of files){try{if(f.size>20*1024*1024)throw new Error('El archivo supera 20 MB.');let raw=JSON.parse((await f.text()).replace(/^\uFEFF/,''));if(['english-quest-backup','english-pocket-backup'].includes(raw.format))throw new Error('Utiliza Restaurar copia de seguridad para este archivo.');imports.push(normalizeDeck(raw,f.name.replace(/\.json$/i,'').replace(/_/g,' '),'local'));}catch(e){errors.push(f.name+': '+e.message)}}
 for(const d of imports){if(local.has(d.id)||bundled.has(d.id)){if(!confirm('La colección «'+d.title+'» ya existe. ¿Quieres actualizar sus tarjetas conservando el progreso?'))continue;}local.set(d.id,d);n++}
 if(n)persist();go('decks');toast((n?n+' colección(es) importada(s). ':'')+(errors.length?errors.join(' | '):''));
}
function validateBackup(raw){if(!raw||!['english-quest-backup','english-pocket-backup'].includes(raw.format)||!Array.isArray(raw.decks)||!raw.seen||typeof raw.seen!=='object'||Array.isArray(raw.seen)||!Array.isArray(raw.history))throw new Error('No es una copia de seguridad de English_Quest.');const decks=raw.decks.map(d=>normalizeDeck(d,d.title,'local'));if(new Set(decks.map(d=>d.id)).size!==decks.length)throw new Error('La copia contiene identificadores de colección duplicados.');const seen={};for(const [k,v] of Object.entries(raw.seen)){if(v&&Number.isInteger(v.attempts)&&Number.isInteger(v.correct)&&v.attempts>=0&&v.correct>=0&&v.correct<=v.attempts){Object.defineProperty(seen,k,{value:{attempts:v.attempts,correct:v.correct,lastCorrect:v.lastCorrect===true},enumerable:true,writable:true,configurable:true})}}const history=raw.history.filter(h=>h&&typeof h.category==='string'&&Number.isInteger(h.total)&&Number.isInteger(h.right)&&h.total>0&&h.right>=0&&h.right<=h.total&&Number.isFinite(Date.parse(h.date))).map(h=>({category:h.category,date:h.date,total:h.total,right:h.right}));return {decks,seen,history,accent:raw.accent==='en-US'?'en-US':'en-GB'}}
async function importBackup(file){try{if(file.size>50*1024*1024)throw Error('La copia supera 50 MB.');const b=validateBackup(JSON.parse((await file.text()).replace(/^\uFEFF/,'')));if(!confirm('Restaurar esta copia reemplazará las colecciones importadas y el progreso de este navegador. ¿Continuar?'))return;local.clear();for(const d of b.decks)local.set(d.id,d);saved.seen=b.seen;saved.history=b.history;saved.accent=b.accent;state.deck=state.studyDeck='all';persist();go('decks');toast('Copia restaurada.')}catch(e){toast(e.message)}}
async function loadHosted(){
 if(!/^https?:$/.test(location.protocol))return;
 try{const u=new URL('decks/manifest.json',location.href);const res=await fetch(u,{cache:'no-cache'});if(!res.ok)throw Error('No se pudo leer el índice de colecciones.');
 const raw=await res.json(),paths=Array.isArray(raw)?raw:raw.collections;if(!Array.isArray(paths))throw Error('El índice no es válido.');
 const jobs=paths.map(async entry=>{const path=typeof entry==='string'?entry:entry?.file;if(!path)throw Error('Entrada de colección sin archivo.');const url=new URL(path,u);if(url.origin!==location.origin)throw Error('Solo se admiten colecciones del repositorio.');const response=await fetch(url,{cache:'no-cache'});if(!response.ok)throw Error('No se pudo abrir '+path);const data=await response.json();const d=normalizeDeck(data,typeof entry==='object'?first(entry.title,path):path.split('/').pop().replace(/\.json$/i,''),'repositorio',url.href);bundled.set(d.id,d)});
 const results=await Promise.allSettled(jobs);const failed=results.filter(r=>r.status==='rejected');if(failed.length)toast(failed.length+' colección(es) del repositorio no se pudieron cargar.');if(state.view!=='quiz')render();
 }catch(e){toast('Se utilizará la colección incluida. '+e.message)}
}
const deckCards=id=>allCards().filter(c=>id==='all'||c.deckId===id);
const categories=id=>[...new Set(deckCards(id).map(c=>c.category))].sort((a,b)=>a.localeCompare(b,'es'));
function filteredCards(id,category){return deckCards(id).filter(c=>category==='Todas'||c.category===category)}
function progressFor(card){return Object.prototype.hasOwnProperty.call(saved.seen,card.key)?saved.seen[card.key]:null}
function seenCount(cards=allCards()){return cards.filter(c=>progressFor(c)?.attempts>0).length}
function stats(cards=allCards()){let total=0,right=0;for(const c of cards){const r=progressFor(c);if(r){total+=r.attempts;right+=r.correct}}return {total,right,accuracy:total?Math.round(right/total*100):0,seen:seenCount(cards)}}
function optionsForDeck(id){return '<option value="all" '+(id==='all'?'selected':'')+'>Todas las colecciones</option>'+getDecks().map(d=>'<option value="'+esc(d.id)+'" '+(id===d.id?'selected':'')+'>'+esc(d.title)+' ('+d.cards.length+')</option>').join('')}
function categoryOptions(id,selected){return ['Todas',...categories(id)].map(c=>'<option value="'+esc(c)+'" '+(selected===c?'selected':'')+'>'+esc(c)+'</option>').join('')}
function ring(pct,label){return '<div class="ring" style="--p:'+pct+'" aria-label="'+pct+' por ciento"><div class="center"><strong>'+pct+'%</strong><small>'+esc(label)+'</small></div></div>'}
function go(view,scroll=true){stopAudio();state.view=view;document.querySelectorAll('.nav').forEach(el=>el.classList.toggle('active',el.dataset.action===(view==='quiz'||view==='results'?'home':view)));render();if(scroll)window.scrollTo({top:0,behavior:'instant'})}
function nav(view){if(state.view==='quiz'&&!confirm('¿Salir de este test? Las respuestas ya corregidas se conservarán, pero el test no se contará como terminado.'))return;go(view)}
function reconcile(){if(state.deck!=='all'&&!getDecks().some(d=>d.id===state.deck))state.deck='all';if(!['Todas',...categories(state.deck)].includes(state.category))state.category='Todas';if(state.studyDeck!=='all'&&!getDecks().some(d=>d.id===state.studyDeck))state.studyDeck='all';if(!['Todas',...categories(state.studyDeck)].includes(state.studyCategory))state.studyCategory='Todas'}
function candidateCards(){return filteredCards(state.deck,state.category)}
function countChoices(n){return [...new Set([5,10,20,25,50,100].filter(i=>i<=n).concat(n?[n]:[]))].sort((a,b)=>a-b)}
function home(){reconcile();const st=stats(),total=cardCount(),available=candidateCards().length,choices=countChoices(available);if(!choices.includes(state.count))state.count=choices.find(n=>n>=10)||choices.at(-1)||0;const covered=total?Math.round(st.seen/total*100):0;return `<section class="hero"><div><div class="hero-caption">Tu inglés, paso a paso</div><h1>Pon a prueba tu inglés.</h1><p>Practica con tus colecciones de flashcards, escucha la pronunciación y repasa los errores.</p></div><div class="hero-art" aria-hidden="true"><div class="flash back"></div><div class="flash mid"></div><div class="flash front"><b>en.</b><small>LET'S PRACTISE</small></div></div></section>
<div class="grid-main"><section class="panel"><h2>Configura tu test</h2><p class="sub">Elige cómo quieres practicar hoy.</p>
<div class="field"><label for="deck-select">Colección</label><select id="deck-select" data-change="deck">${optionsForDeck(state.deck)}</select></div>
<div class="field"><div class="field-label">Categoría</div><div class="chips" role="group" aria-label="Categoría">${['Todas',...categories(state.deck)].map(c=>`<button class="chip ${c===state.category?'active':''}" aria-pressed="${c===state.category}" data-action="category" data-value="${esc(c)}">${esc(c)}</button>`).join('')}</div></div>
<div class="field"><div class="field-label">Número de preguntas</div><div class="chips">${choices.map(n=>`<button class="chip count ${n===state.count?'active':''}" aria-pressed="${n===state.count}" data-action="count" data-value="${n}">${n}</button>`).join('')}</div></div>
<div class="field"><div class="field-label">Selección de tarjetas</div><div class="chips"><button data-action="mode" data-value="unseen" aria-pressed="${state.mode==='unseen'}" class="chip ${state.mode==='unseen'?'active':''}">Priorizar inéditas</button><button data-action="mode" data-value="random" aria-pressed="${state.mode==='random'}" class="chip ${state.mode==='random'?'active':''}">Aleatorias</button><button data-action="mode" data-value="errors" aria-pressed="${state.mode==='errors'}" class="chip ${state.mode==='errors'?'active':''}">Priorizar errores</button></div></div>
<div class="start"><button class="primary" data-action="start" ${available?'':'disabled'}>Empezar test</button><div class="estimate">${state.count} preguntas<br>Corrección inmediata</div></div></section>
<section class="panel progress-panel"><h2>Mi progreso</h2><p class="sub">Tu actividad en este dispositivo.</p><div class="coverage">${ring(covered,'vistas')}<div class="coverage-text"><strong>${st.seen} de ${total}</strong><p>tarjetas practicadas</p></div></div><div class="stats"><div class="stat"><strong>${saved.history.length}</strong><span>Tests terminados</span></div><div class="stat"><strong>${st.total?st.accuracy+'%':'—'}</strong><span>Precisión global</span></div></div><button class="secondary wide" data-action="history">Ver mi progreso</button><button class="secondary wide" data-action="decks">Gestionar colecciones</button></section></div>
<section class="category-section"><div class="section-head"><h2 class="section-title">Practica por bloques</h2><small>${getDecks().length} colección(es) · ${total} tarjetas</small></div><div class="cats">${categories(state.deck).map((c,i)=>{const cs=filteredCards(state.deck,c),n=seenCount(cs);return `<button class="cat" data-action="quick" data-value="${esc(c)}"><span class="cat-icon" aria-hidden="true">${['Aa','A+','“ ”','↔'][i%4]}</span><strong>${esc(c)}</strong><small>${n} de ${cs.length} practicadas</small><div class="mini-progress"><span style="width:${n/cs.length*100}%"></span></div></button>`}).join('')}</div></section>`}
const nearPairs=[[76,77],[76,79],[77,79],[78,79],[76,78],[12,15],[57,52],[51,62],[89,90]];
const groups=[[1,2,3],[4,5,6],[7,8,9,10,20,24,25],[11,12,13,14,15,16,17,18,19],[21,22,23],[51,53,56,57,59,60,61,62,64,65,66,67,69],[52,55,58,71,72,73,74,68],[54,70,75,63],[76,77,78,79,80,81,82,83,84,91,92,93,94,95,96,97,98,99,100],[85,86,84,96,97,98],[87,88,89,90,80]];
const idNum=c=>Number(c.rawId.split('-').pop());
function accepted(s){const variants=[s,...String(s).split(/\s*\/\s*/)].map(normalize).filter(Boolean);for(const v of [...variants])if(v.startsWith('to '))variants.push(v.slice(3));return [...new Set(variants)]}
function makeQuestion(c,i){
 let prompt,instruction,correct,wrong=[],dir;
 const n=idNum(c),grammar=/gram[aá]tica|grammar/i.test(c.category),original=c.deckId===SAMPLE_ID&&/^ep-practico100-\d+$/.test(c.rawId);
 if(grammar&&original&&G[n]){const g=G[n];instruction=g[0];prompt=c.en.replace(/^Correct: /,'').replace(/___/g,'_____').replace(' (Estoy aburrido).','');correct=g[1]??c.es;wrong=g.slice(2);dir='grammar'}
 else if(grammar){instruction='Elige la respuesta que completa o corrige la tarjeta.';prompt=c.en.replace(/^Correct: /,'');correct=c.es;dir='grammar'}
 else{dir=i%2===0?'en-es':'es-en';instruction=dir==='en-es'?'Elige el significado en español.':'Elige la expresión en inglés.';prompt=dir==='en-es'?c.en:c.es;correct=dir==='en-es'?c.es:c.en;}
 if(!wrong.length){
  const key=dir==='es-en'?'en':'es',pool=allCards().filter(x=>x.key!==c.key&&x.category===c.category);
  let ordered=shuffle(pool);
  if(original&&!grammar){
   const group=groups.slice(8).find(g=>g.includes(n))||groups.find(g=>g.includes(n))||[];
   const preferred=x=>x.deckId===SAMPLE_ID&&group.includes(idNum(x));
   ordered.sort((a,b)=>Number(preferred(b))-Number(preferred(a)));
  }
  const exact=accepted(correct);
  for(const x of ordered){if(original&&x.deckId===SAMPLE_ID&&nearPairs.some(p=>p.includes(n)&&p.includes(idNum(x))))continue;const candidate=x[key];const v=accepted(candidate);if(v.some(z=>exact.includes(z))||wrong.some(w=>accepted(w).some(z=>v.includes(z))))continue;wrong.push(candidate);if(wrong.length===3)break}
 }
 const options=wrong.length>=3?shuffle([correct,...wrong.slice(0,3)]):[];
 if(!options.length)instruction=dir==='en-es'?'Escribe el significado en español.':dir==='es-en'?'Escribe la expresión en inglés.':'Escribe la respuesta de la tarjeta.';
 return {card:c,prompt,instruction,correct,dir,options};
}
function questionPool(n,override){
 if(override)return shuffle(override).slice(0,n);
 const list=candidateCards(),prefer=state.mode;
 const rank=c=>{const r=progressFor(c);return prefer==='unseen'?(r?.attempts?1:0):prefer==='errors'?(r?.attempts&&!r.lastCorrect?0:r?.attempts?2:1):0};
 const groupsMap=new Map();for(const c of shuffle(list)){const k=c.category;if(!groupsMap.has(k))groupsMap.set(k,[]);groupsMap.get(k).push(c)}
 const stacks=shuffle([...groupsMap.values()]).map(g=>g.sort((a,b)=>rank(a)-rank(b))),chosen=[];
 while(chosen.length<n){const next=stacks.filter(s=>s.length);if(!next.length)break;const min=Math.min(...next.map(g=>rank(g[0])));for(const stack of next){if(chosen.length===n)break;if(rank(stack[0])===min)chosen.push(stack.shift())}}
 return shuffle(chosen);
}
function start(override){
 const selection=questionPool(override?override.length:state.count,override);if(!selection.length)return;
 state.quiz=selection.map(makeQuestion);state.index=0;state.selected=null;state.typed='';state.results=[];state.checked=false;state.reviewFilter='all';
 state.source=override?'Repaso de errores':(state.deck==='all'?'Todas las colecciones':getDecks().find(d=>d.id===state.deck)?.title||'Colección')+(state.category==='Todas'?'':' · '+state.category);
 go('quiz');
}
let activeAudio=null, audioGeneration=0;
function stopAudio(){audioGeneration++;if(activeAudio){activeAudio.pause();activeAudio=null}if('speechSynthesis' in window)window.speechSynthesis.cancel()}
function synthesize(text,language,generation){
 if(!text){toast('Esta tarjeta no tiene texto de pronunciación.');return}
 if(!('speechSynthesis' in window)||typeof SpeechSynthesisUtterance==='undefined'){toast('El navegador no ofrece síntesis de voz. Usa un archivo de audio o prueba otro navegador.');return}
 if(generation!==audioGeneration)return;
 try{const u=new SpeechSynthesisUtterance(text);u.lang=language;u.rate=.88;const voices=window.speechSynthesis.getVoices();const v=voices.find(v=>v.lang.toLowerCase()===language.toLowerCase())||voices.find(v=>v.lang.toLowerCase().startsWith('en'));if(v)u.voice=v;u.onerror=e=>{if(generation===audioGeneration&&!['interrupted','canceled'].includes(e.error))toast('No se pudo reproducir la voz. Comprueba las voces inglesas de tu dispositivo.');};window.speechSynthesis.speak(u);}catch{toast('No se pudo reproducir la pronunciación.')}
}
function playAudio(card,type){
 const isExample=type==='sentence',text=isExample?card.exampleEn:card.spokenEn,url=isExample?card.exampleAudio:card.wordAudio;
 stopAudio();const generation=audioGeneration;
 if(url){try{const a=new Audio(url);activeAudio=a;let fallbackDone=false;const fallback=()=>{if(fallbackDone||generation!==audioGeneration)return;fallbackDone=true;activeAudio=null;synthesize(text,saved.accent,generation)};a.addEventListener('error',fallback,{once:true});a.play().catch(fallback);return}catch{}}
 synthesize(text,saved.accent,generation);
}
function audioButton(card,type,label){const isExample=type==='sentence',available=isExample?(card.exampleEn||card.exampleAudio):(card.spokenEn||card.wordAudio);if(!available)return '';return '<button class="audio" data-action="audio" data-key="'+esc(card.key)+'" data-type="'+type+'" aria-label="'+esc(label)+'">🔊 '+esc(label)+'</button>'}
function audioRow(card){let buttons='';const isSame=normalize(card.spokenEn)===normalize(card.exampleEn);if(card.spokenEn||card.wordAudio){if(!isSame||!card.exampleEn||card.wordAudio)buttons+=audioButton(card,'word','Escuchar vocabulario')}if(card.exampleEn||card.exampleAudio)buttons+=audioButton(card,'sentence','Escuchar frase');return buttons?'<div class="audio-row">'+buttons+'</div>':''}
function exampleBlock(card){return (card.exampleEn||card.exampleAudio)?`<div class="study-example"><strong>Frase de ejemplo</strong>${card.exampleEn?'<p>'+esc(card.exampleEn)+'</p>':''}${card.exampleEs?'<p class="translation">'+esc(card.exampleEs)+'</p>':''}${audioButton(card,'sentence','Escuchar frase')}</div>`:'<div class="note">Esta tarjeta no incluye frase de ejemplo.</div>'}
function feedbackContent(q,result){const c=q.card;return `<strong>${result.ok?'¡Muy bien!':'No es la respuesta correcta.'}</strong><p><b>Respuesta:</b> ${esc(q.correct)}</p>${c.note?'<p>'+esc(c.note)+'</p>':''}${c.exampleEn?'<p><b>Frase:</b> '+esc(c.exampleEn)+'</p>':''}${c.exampleEs?'<p class="sub">'+esc(c.exampleEs)+'</p>':''}${audioRow(c)}`}
function quiz(){
 const q=state.quiz[state.index],i=state.index,n=state.quiz.length,result=state.results[i],checked=state.checked,totalCorrect=state.results.filter(r=>r.ok).length;
 return `<div class="quiz-shell"><div class="quiz-head"><button class="text-button" data-action="home">Cancelar test</button><span class="eyebrow">Pregunta ${i+1} de ${n}</span><span class="eyebrow">${totalCorrect} aciertos</span></div><div class="quiz-progress" role="progressbar" aria-valuenow="${i+(checked?1:0)}" aria-valuemax="${n}" aria-valuemin="0"><i style="width:${(i+(checked?1:0))/n*100}%"></i></div><section class="panel quiz-card"><div class="question-meta"><span class="tag">${esc(q.card.category)}</span><span class="level">${esc(q.card.level?'Nivel '+q.card.level:q.card.deckTitle)}</span></div><p class="question-instruction">${esc(q.instruction)}</p><h1 class="question-text">${esc(q.prompt)}</h1>${!checked&&q.dir==='en-es'?'<div class="audio-row" style="margin-bottom:15px">'+audioButton(q.card,'word','Escuchar')+'</div>':''}
${q.options.length?`<div class="options" role="group" aria-label="Opciones de respuesta">${q.options.map((o,j)=>{const correct=checked&&o===q.correct,wrong=checked&&o===result?.chosen&&!result.ok,sel=state.selected===j;return `<button data-action="option" data-value="${j}" aria-pressed="${sel}" class="option ${checked?(correct?'correct':wrong?'wrong':''):(sel?'selected':'')}" ${checked?'disabled':''}><span class="letter">${'ABCD'[j]}</span><span>${esc(o)}</span>${correct?'<span class="mark">✓ Correcta</span>':wrong?'<span class="mark">✕</span>':''}</button>`}).join('')}</div>`:`<label class="field-label" for="typed-answer">Tu respuesta</label><input id="typed-answer" class="input-answer" autocomplete="off" spellcheck="false" value="${esc(state.typed)}" ${checked?'disabled':''} placeholder="Escribe aquí tu respuesta">`}
${checked?`<div class="feedback ${result.ok?'':'bad'}" role="status">${feedbackContent(q,result)}</div>`:''}
<div class="action-bar"><span class="eyebrow">${checked?'Respuesta registrada':q.options.length?'Selecciona una opción':'Escribe o indica que no lo sabes'}</span><button class="primary" data-action="${checked?'next':'check'}" ${!checked&&(q.options.length?state.selected===null:!state.typed.trim())?'disabled':''}>${checked?(i===n-1?'Ver resultado':'Siguiente pregunta'):'Comprobar respuesta'}</button></div>${!checked?'<button class="text-button" data-action="skip">No lo sé</button>':''}</section><p class="key-tip">Teclado: A, B, C o D para elegir · Intro para comprobar o continuar</p></div>`;
}
function check(skip=false){
 if(state.checked)return;
 const q=state.quiz[state.index];
 if(!skip&&(q.options.length?state.selected===null:!state.typed.trim()))return;
 const chosen=skip?'Sin respuesta':q.options.length?q.options[state.selected]:state.typed.trim();
 const ok=!skip&&(q.options.length?chosen===q.correct:accepted(q.correct).includes(normalize(chosen)));
 state.results.push({q,chosen,ok});state.checked=true;
 const r=progressFor(q.card)||{attempts:0,correct:0};r.attempts++;if(ok)r.correct++;r.lastCorrect=ok;Object.defineProperty(saved.seen,q.card.key,{value:r,enumerable:true,writable:true,configurable:true});
 persist();render();document.querySelector('[data-action="next"]')?.focus();
}
function next(){if(!state.checked)return;if(state.index===state.quiz.length-1){const right=state.results.filter(r=>r.ok).length;saved.history.unshift({date:new Date().toISOString(),category:state.source,total:state.quiz.length,right});persist();go('results')}else{state.index++;state.selected=null;state.typed='';state.checked=false;go('quiz')}}
function results(){
 const n=state.results.length,right=state.results.filter(r=>r.ok).length,wrong=n-right,pct=n?Math.round(right/n*100):0,visible=state.reviewFilter==='wrong'?state.results.filter(r=>!r.ok):state.results;const cs=[...new Set(state.results.map(r=>r.q.card.category))].map(c=>({name:c,items:state.results.filter(r=>r.q.card.category===c)}));
 return `<div class="quiz-shell"><section class="panel result-hero">${ring(pct,'aciertos')}<h1>${pct===100?'¡Excelente trabajo!':pct>=70?'¡Buen trabajo!':'Sigue practicando'}</h1><p class="sub">Has completado el test de ${esc(state.source)}.</p><div class="result-summary"><div class="stat"><strong>${n}</strong><span>Preguntas</span></div><div class="stat"><strong>${right}</strong><span>Correctas</span></div><div class="stat"><strong>${wrong}</strong><span>Errores</span></div></div><div class="result-actions">${wrong?'<button class="primary" data-action="retry">Repasar mis errores</button>':''}<button class="${wrong?'secondary':'primary'}" data-action="home">Nuevo test</button><button class="secondary" data-action="history">Mi progreso</button></div>${storageOk?'':'<div class="alert">No se pudo guardar el progreso. Exporta una copia de seguridad.</div>'}</section>
 <section class="panel review-panel"><h2>Resultados por bloque</h2>${cs.map(c=>{const ok=c.items.filter(r=>r.ok).length;return `<div class="inline-row" style="margin-top:16px"><strong>${esc(c.name)}</strong><span class="eyebrow">${ok} / ${c.items.length}</span></div><div class="mini-progress" style="margin-top:8px"><span style="width:${ok/c.items.length*100}%"></span></div>`}).join('')}</section>
 <section class="panel review-panel"><h2>Revisión de respuestas</h2><div class="chips" style="margin-top:12px"><button class="chip ${state.reviewFilter==='all'?'active':''}" data-action="review-filter" data-value="all" aria-pressed="${state.reviewFilter==='all'}">Todas (${n})</button><button class="chip ${state.reviewFilter==='wrong'?'active':''}" data-action="review-filter" data-value="wrong" aria-pressed="${state.reviewFilter==='wrong'}">Errores (${wrong})</button></div>
 ${visible.length?visible.map(r=>`<div class="review-item"><div class="review-title"><span class="review-status ${r.ok?'':'bad'}">${r.ok?'✓':'×'}</span><div>${esc(r.q.prompt)}</div></div><div class="review-answer">${r.ok?'Tu respuesta:':'Tu respuesta: '+esc(r.chosen)+'<br>Correcta:'} <span class="right">${esc(r.q.correct)}</span>${r.q.card.note?'<br>'+esc(r.q.card.note):''}${r.q.card.exampleEn?'<br>'+esc(r.q.card.exampleEn):''}${r.q.card.exampleEs?'<br>'+esc(r.q.card.exampleEs):''}${audioRow(r.q.card)}</div></div>`).join(''):'<p class="empty">¡No hay errores en este test!</p>'}</section></div>`
}
function studyCards(){const base=filteredCards(state.studyDeck,state.studyCategory),search=normalize(state.studySearch);return search?base.filter(c=>[c.en,c.es,c.exampleEn,c.exampleEs].some(s=>normalize(s).includes(search))):base}
function study(){
 reconcile();const list=studyCards(),n=list.length;state.studyIndex=Math.max(0,Math.min(state.studyIndex,n-1));const c=list[state.studyIndex],shown=state.revealed,grammar=c&&/gram[aá]tica|grammar/i.test(c.category),gap=c&&(/_{2,}|□|^Correct:/i.test(c.en));
 return `<div class="quiz-shell"><div class="page-head"><div><h1>Mis tarjetas</h1><p class="sub">Escucha, recuerda y comprueba la traducción.</p></div><button class="secondary" data-action="decks">Gestionar colecciones</button></div><div class="study-toolbar"><div class="field"><label for="study-deck">Colección</label><select id="study-deck" data-change="study-deck">${optionsForDeck(state.studyDeck)}</select></div><div class="field"><label for="study-category">Categoría</label><select id="study-category" data-change="study-category">${categoryOptions(state.studyDeck,state.studyCategory)}</select></div></div><div class="field" style="margin:0 0 16px"><label for="study-search">Buscar tarjeta</label><input type="search" id="study-search" placeholder="Palabra, traducción o frase..." value="${esc(state.studySearch)}"></div>
 ${c?`<section class="panel study-panel"><div class="question-meta"><span class="tag">${esc(c.category)}</span><span class="level">${esc(c.level||c.deckTitle)}</span></div><div class="study-word">${esc(c.en)}</div>${!grammar||!gap||shown?audioButton(c,'word',grammar?'Escuchar respuesta':'Escuchar vocabulario'):''}
 ${shown?`<div class="study-translation">${esc(c.es)}</div>${c.note?'<p class="sub">'+esc(c.note)+'</p>':''}${exampleBlock(c)}<button class="text-button" data-action="reveal">Ocultar respuesta</button>`:'<button class="primary" data-action="reveal">Mostrar respuesta</button>'}</section><div class="study-actions"><button class="secondary" data-action="study-prev" ${state.studyIndex===0?'disabled':''}>Anterior</button><span class="eyebrow">${state.studyIndex+1} de ${n}</span><button class="primary" data-action="study-next" ${state.studyIndex===n-1?'disabled':''}>Siguiente</button></div>`:'<section class="panel empty">No hay tarjetas que coincidan con el filtro.</section>'}</div>`;
}
function decks(){
 const ds=getDecks();return `<div class="quiz-shell"><div class="page-head"><div><h1>Mis colecciones</h1><p class="sub">${ds.length} colección(es) · ${cardCount()} tarjetas</p></div><button class="primary" data-action="import">Importar JSON</button></div>
 <section class="panel"><h2>Colecciones disponibles</h2><p class="sub">Importa varios archivos de English_Quest sin sustituir el resto.</p>${ds.map(d=>{const examples=d.cards.filter(c=>c.exampleEn||c.exampleAudio).length;return `<div class="deck-card"><div><strong>${esc(d.title)}</strong><small>${d.cards.length} tarjetas · ${examples} con frase de ejemplo</small><div class="summary-row"><span>${d.source==='local'?'Importada en este navegador':d.source==='repositorio'?'Del repositorio':'Incluida'}</span></div></div><div class="deck-actions"><button class="secondary" data-action="test-deck" data-value="${esc(d.id)}">Test</button><button class="secondary" data-action="study-deck" data-value="${esc(d.id)}">Estudiar</button><button class="secondary" data-action="export-deck" data-value="${esc(d.id)}">Exportar</button>${d.source==='local'?'<button class="danger-button" data-action="delete-deck" data-value="'+esc(d.id)+'">Eliminar</button>':''}</div></div>`}).join('')}</section>
 <section class="panel review-panel"><h2>Pronunciación</h2><p class="sub">La web reproduce el audio de las tarjetas si está disponible. Si no, genera la lectura en inglés usando la voz del navegador.</p><div class="field"><label for="accent-select">Acento de la voz sintetizada</label><select id="accent-select" data-change="accent"><option value="en-GB" ${saved.accent==='en-GB'?'selected':''}>Inglés británico (en-GB)</option><option value="en-US" ${saved.accent==='en-US'?'selected':''}>Inglés americano (en-US)</option></select></div><p class="note">Las voces disponibles dependen del dispositivo. Puedes añadir archivos de audio propios mediante los campos wordAudio y exampleAudio.</p></section>
 <section class="panel review-panel"><h2>Copia de seguridad</h2><p class="sub">Exporta tus colecciones y el progreso para llevarlos a otro dispositivo. Importar colecciones directamente no sincroniza el progreso.</p><div class="deck-controls"><button class="secondary" data-action="export-backup">Exportar copia</button><button class="secondary" data-action="import-backup">Restaurar copia</button></div>${storageOk?'':'<p class="storage-warning">El almacenamiento del navegador no está disponible. Guarda una copia antes de cerrar.</p>'}</section>
 <section class="panel review-panel"><h2>Publicación en GitHub</h2><p class="sub">Para que una colección esté disponible en todos los dispositivos, añade su JSON a la carpeta decks/ y su nombre al archivo decks/manifest.json de tu repositorio. Después de publicar, la web cargará automáticamente los archivos del índice.</p></section></div>`
}
function history(){
 const cards=allCards(),total=cards.length,st=stats(cards),cats=categories('all');return `<div class="quiz-shell"><div class="page-head"><div><h1>Mi progreso</h1><p class="sub">Tus resultados se guardan en este navegador.</p></div><button class="secondary" data-action="export-backup">Exportar copia</button></div><div class="history-grid"><section class="panel stat"><strong>${st.seen}/${total}</strong><span>Tarjetas practicadas</span></section><section class="panel stat"><strong>${st.total?st.accuracy+'%':'—'}</strong><span>Precisión global</span></section><section class="panel stat"><strong>${saved.history.length}</strong><span>Tests completados</span></section></div><section class="panel"><h2>Cobertura por categoría</h2>${cats.map(c=>{const list=cards.filter(x=>x.category===c),n=seenCount(list);return `<div class="inline-row" style="margin-top:19px"><strong>${esc(c)}</strong><span class="eyebrow">${n} / ${list.length}</span></div><div class="mini-progress" style="margin-top:8px"><span style="width:${n/list.length*100}%"></span></div>`}).join('')}</section><section class="panel review-panel"><div class="section-head"><h2>Historial de tests</h2><span class="eyebrow">${saved.history.length} completados</span></div>${saved.history.length?`<div class="history-table">${saved.history.map(h=>`<div class="history-item"><div><strong>${esc(h.category)}</strong><small>${esc(new Date(h.date).toLocaleString('es-ES',{dateStyle:'medium',timeStyle:'short'}))} · ${h.right}/${h.total}</small></div><span class="score-badge">${Math.round(h.right/h.total*100)}%</span></div>`).join('')}</div>`:'<div class="empty"><p>Todavía no has terminado ningún test.</p><button class="primary" data-action="home">Practicar ahora</button></div>'}</section><div class="inline-row" style="margin-top:20px"><button class="secondary" data-action="home">Volver a practicar</button><button class="text-button" data-action="reset">Borrar progreso</button></div></div>`
}
function render(){app.innerHTML=state.view==='quiz'?quiz():state.view==='results'?results():state.view==='history'?history():state.view==='study'?study():state.view==='decks'?decks():home()}
function dispatch(e){const btn=e.target.closest('button[data-action]');if(!btn||btn.disabled)return;const a=btn.dataset.action,v=btn.dataset.value;
 switch(a){
 case'home':case'study':case'decks':case'history':nav(a);break;
 case'category':state.category=v;render();break;
 case'count':state.count=Number(v);render();break;
 case'mode':state.mode=v;render();break;
 case'quick':state.category=v;state.count=Math.min(25,candidateCards().length);render();document.querySelector('.grid-main').scrollIntoView({block:'start',behavior:'smooth'});break;
 case'start':start();break;
 case'option':if(!state.checked){state.selected=Number(v);render();document.querySelector('.option.selected')?.focus()}break;
 case'check':check();break;
 case'skip':check(true);break;
 case'next':next();break;
 case'retry':start(state.results.filter(r=>!r.ok).map(r=>r.q.card));break;
 case'review-filter':state.reviewFilter=v;render();break;
 case'reveal':stopAudio();state.revealed=!state.revealed;render();break;
 case'study-prev':case'study-next':stopAudio();state.studyIndex+=a==='study-next'?1:-1;state.revealed=false;render();break;
 case'study-deck':state.studyDeck=v;state.studyCategory='Todas';state.studyIndex=0;state.revealed=false;state.studySearch='';go('study');break;
 case'test-deck':state.deck=v;state.category='Todas';state.count=10;go('home');break;
 case'import':document.getElementById('file-import').click();break;
 case'export-deck':exportDeck(v);break;
 case'export-backup':exportBackup();break;
 case'import-backup':document.getElementById('backup-import').click();break;
 case'delete-deck':if(local.has(v)&&confirm('¿Eliminar esta colección importada de este navegador? Su progreso se conservará para futuras importaciones.')){local.delete(v);persist();reconcile();render();toast('Colección eliminada.')}break;
 case'reset':if(confirm('¿Borrar todo tu progreso y el historial de tests? Las colecciones no se eliminarán.')){saved.seen={};saved.history=[];persist();render();toast('Progreso borrado.')}break;
 case'audio':{const c=allCards().find(x=>x.key===btn.dataset.key)||state.quiz.find(q=>q.card.key===btn.dataset.key)?.card;if(c)playAudio(c,btn.dataset.type);break}
 }
}
document.addEventListener('click',dispatch);
document.addEventListener('change',e=>{const el=e.target;if(el.id==='file-import'){const fs=[...el.files];el.value='';if(fs.length)importFiles(fs);return}if(el.id==='backup-import'){const f=el.files[0];el.value='';if(f)importBackup(f);return}
 const a=el.dataset.change;if(!a)return;switch(a){case'deck':state.deck=el.value;state.category='Todas';break;case'study-deck':state.studyDeck=el.value;state.studyCategory='Todas';state.studyIndex=0;state.revealed=false;break;case'study-category':state.studyCategory=el.value;state.studyIndex=0;state.revealed=false;break;case'accent':saved.accent=el.value;persist();toast('Acento actualizado.');break}stopAudio();render()});
document.addEventListener('input',e=>{if(e.target.id==='typed-answer'&&!state.checked){state.typed=e.target.value;const b=document.querySelector('[data-action="check"]');if(b)b.disabled=!state.typed.trim();}else if(e.target.id==='study-search'){const input=e.target;state.studySearch=input.value;state.studyIndex=0;state.revealed=false;const pos=input.selectionStart;render();const next=document.getElementById('study-search');next?.focus();try{next.setSelectionRange(pos,pos)}catch{}}});
document.addEventListener('keydown',e=>{if(state.view!=='quiz'||e.ctrlKey||e.altKey||e.metaKey||e.repeat)return;const key=e.key.toUpperCase();const input=e.target.matches('input,textarea,select');if(!input&&!state.checked&&'ABCD'.includes(key)&&key.length===1){const b=document.querySelectorAll('.option')['ABCD'.indexOf(key)];if(b){e.preventDefault();b.click()}}else if(key==='ENTER'&&(input||e.target.matches('.option')||!e.target.matches('button'))){const b=document.querySelector('[data-action="'+(state.checked?'next':'check')+'"]');if(b&&!b.disabled){e.preventDefault();b.click()}}});
render();loadHosted();
