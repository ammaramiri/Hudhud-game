/* HUDHUD G04 — isolated progress, no narration, no legacy assets. */
'use strict';
(()=>{
const BASE='assets/g04/', KEY='hudhud-g04-v1';
let L;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
L={
ar:{title:'الله خالق كل شيء',back:'البستان',next:(isGirl?"أكملي":"أكمل"),replay:'العب من البداية',resume:(isGirl?"أكملي":"أكمل"),start:(isGirl?"ابدئي":"ابدأ"),mute:'كتم الصوت',sound:'تشغيل الصوت',loading:'جارٍ تحميل الصور…',retry:'إعادة تحميل الصور',error:(isGirl?"لم تكتمل الصور. تحققي من الاتصال ثم أعيدي المحاولة.":"لم تكتمل الصور. تحقق من الاتصال ثم أعد المحاولة."),save:'تعذّر الحفظ على هذا الجهاز. يبقى تقدمك خلال هذه الزيارة.',steps:[(isGirl?"اكتشفي من حولك":"اكتشف من حولك"),'الله خالق كل شيء','ركّب الطاولة','من أين جاء الخشب؟','شكّل الإناء','من أين جاء الطين؟','من أعطانا القدرة؟',(isGirl?"تذكّري ما تعلمت":"تذكّر ما تعلمت")],prompts:[(isGirl?"المسي الشجرة والماء والشمس.":"المس الشجرة والماء والشمس."),(isGirl?"تأمّلي ما اكتشفته، ثم تابعي.":"تأمل ما اكتشفته، ثم تابع."),(isGirl?"اختاري قطعة، ثم المسي مكانها المنقّط.":"اختر قطعة، ثم المس مكانها المنقّط."),(isGirl?"اختاري مصدر الخشب الذي صنعنا منه الطاولة.":"اختر مصدر الخشب الذي صنعنا منه الطاولة."),(isGirl?"اضغطي على الطين ثلاث مرات لتشكيل إناء.":"اضغط على الطين ثلاث مرات لتشكيل إناء."),(isGirl?"اختاري المادة التي صنعنا منها الإناء.":"اختر المادة التي صنعنا منها الإناء."),'من خلقنا وأعطانا القدرة على العمل؟',(isGirl?"أكملي الجملة: نصنع الأشياء من…":"أكمل الجملة: نصنع الأشياء من…")],truth:['الله خالق كل شيء.','نصنع الأشياء من مواد خلقها الله.','الله خلقنا وأعطانا القدرة على العمل.'],names:['الشجرة','الماء','الشمس'],parts:['سطح الطاولة','رجل الطاولة'],tree:'الشجرة',stone:'الحجر',clay:'الطين',wood:'الخشب',allah:'الله',table:'الطاولة',materials:'مواد خلقها الله',nothing:'لا شيء',again:(isGirl?"حاولي مرة أخرى.":"حاول مرة أخرى."),correct:'صحيح.',placed:'وُضعت القطعة.',selected:(isGirl?"المسي المكان المنقّط الآن.":"المس المكان المنقّط الآن."),formed:'شكّلت إناءً من الطين.',finish:'أكملت المرحلة',stars:'نجوم',choose:(isGirl?"اختاري الإجابة":"اختر الإجابة"),progress:'الخطوة',saved:'تقدمك محفوظ. يمكنك إكماله أو البدء من جديد.'},
de:{title:'Allah ist der Schöpfer aller Dinge',back:'Obstgarten',next:'Weiter',replay:'Von vorne spielen',resume:'Fortsetzen',start:'Starten',mute:'Ton aus',sound:'Ton an',loading:'Bilder werden geladen…',retry:'Bilder erneut laden',error:'Die Bilder konnten nicht vollständig geladen werden. Prüfe die Verbindung.',save:'Speichern ist auf diesem Gerät nicht möglich. Der Fortschritt bleibt für diesen Besuch.',steps:['Entdecke deine Umgebung','Allah hat alles erschaffen','Baue den Tisch','Woher kommt das Holz?','Forme das Gefäß','Woraus besteht das Gefäß?','Wer gab uns die Fähigkeit?','Erinnere dich'],prompts:['Berühre Baum, Wasser und Sonne.','Betrachte deine Entdeckungen und gehe weiter.','Wähle ein Teil und tippe auf seinen gepunkteten Platz.','Wähle den Ursprung des Holzes für unseren Tisch.','Tippe dreimal auf den Ton und forme ein Gefäß.','Wähle das Material, aus dem wir das Gefäß geformt haben.','Wer hat uns erschaffen und uns die Fähigkeit zum Arbeiten gegeben?','Vervollständige: Wir stellen Dinge her aus…'],truth:['Allah ist der Schöpfer aller Dinge.','Wir stellen Dinge aus Materialien her, die Allah erschaffen hat.','Allah hat uns erschaffen und uns die Fähigkeit zum Arbeiten gegeben.'],names:['Baum','Wasser','Sonne'],parts:['Tischplatte','Tischbein'],tree:'Baum',stone:'Stein',clay:'Ton',wood:'Holz',allah:'Allah',table:'Tisch',materials:'Materialien, die Allah erschaffen hat',nothing:'nichts',again:'Versuche es noch einmal.',correct:'Richtig.',placed:'Teil eingesetzt.',selected:'Tippe jetzt auf den gepunkteten Platz.',formed:'Du hast aus Ton ein Gefäß geformt.',finish:'Etappe geschafft',stars:'Sterne',choose:'Wähle eine Antwort',progress:'Schritt',saved:'Dein Fortschritt ist gespeichert. Setze fort oder beginne neu.'},
en:{title:'Allah is the Creator of everything',back:'Orchard',next:'Continue',replay:'Play from the start',resume:'Continue',start:'Start',mute:'Mute',sound:'Sound on',loading:'Loading pictures…',retry:'Load pictures again',error:'Some pictures could not load. Check your connection and try again.',save:'Saving is unavailable on this device. Progress stays for this visit.',steps:['Discover your surroundings','Allah created everything','Build the table','Where does wood come from?','Shape the pot','What is the pot made from?','Who gave us our ability?','Remember what you learned'],prompts:['Touch the tree, water and sun.','Look at what you discovered, then continue.','Choose a piece, then tap its dotted place.','Choose the source of the wood used for our table.','Tap the clay three times to shape a pot.','Choose the material we used to make the pot.','Who created us and gave us the ability to work?','Complete the sentence: We make things from…'],truth:['Allah is the Creator of everything.','We make things from materials Allah created.','Allah created us and gave us the ability to work.'],names:['Tree','Water','Sun'],parts:['Tabletop','Table leg'],tree:'Tree',stone:'Stone',clay:'Clay',wood:'Wood',allah:'Allah',table:'Table',materials:'Materials Allah created',nothing:'Nothing',again:'Try again.',correct:'Correct.',placed:'Piece placed.',selected:'Now tap its dotted place.',formed:'You shaped a pot from clay.',finish:'Stage complete',stars:'stars',choose:'Choose an answer',progress:'Step',saved:'Your progress is saved. Continue or start again.'}
};
});

let lang='ar',muted=true,audio,dialog,host,feedback,next,opts={},session=0,selected=null,storageOK=true,memory=null;
const fresh=()=>({version:1,step:0,seen:[],parts:[],taps:0,answers:[],mistakes:0,completed:false,bestStars:0});
function valid(x){return x&&x.version===1&&Number.isInteger(x.step)&&x.step>=0&&x.step<8&&Array.isArray(x.seen)&&x.seen.every(n=>Number.isInteger(n)&&n>=0&&n<3)&&Array.isArray(x.parts)&&x.parts.every(n=>Number.isInteger(n)&&n>=0&&n<5)&&Array.isArray(x.answers)&&x.answers.every(n=>[3,5,6,7].includes(n))&&Number.isInteger(x.taps)&&x.taps>=0&&x.taps<=3&&Number.isInteger(x.mistakes)&&x.mistakes>=0;}
function read(){try{const x=JSON.parse(localStorage.getItem(KEY));if(valid(x))return x;}catch{}return memory||fresh();}
let state=read(),earned=false;
let sceneObserver=null,previousClay=null;
function save(){earned ||= state.completed;memory=structuredClone({...state,completed:earned});try{localStorage.setItem(KEY,JSON.stringify(memory));}catch{storageOK=false;}const n=dialog?.querySelector('.g04-save');if(n){n.hidden=storageOK;n.textContent=L[lang].save;}}
function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n;}
function btn(text,fn,cls='g04-button'){const n=el('button',cls,text);n.type='button';n.onclick=fn;return n;}
function pic(name,cls=''){const n=el('img',cls);n.src=BASE+name+'.webp';n.alt='';n.draggable=false;return n;}
function ping(){if(!muted)window.HUDHUDSfx?.play('place',true)}
function say(s){feedback.textContent=s;}
function ready(){const s=state.step;return s===0?new Set(state.seen).size===3:s===1?true:s===2?new Set(state.parts).size===5:s===4?state.taps===3:state.answers.includes(s);}
function changed(message){save();render();if(message)say(message);ping();}
function close(){sceneObserver?.disconnect();session++;dialog.close();opts.onClose?.();}
function init(){if(dialog)return;dialog=el('dialog','g04-dialog');dialog.id='g04-dialog';dialog.setAttribute('aria-labelledby','g04-title');document.body.append(dialog);dialog.addEventListener('cancel',e=>{e.preventDefault();close();});dialog.addEventListener('close',()=>{session++;save();});}
async function open(options={}){opts=options;lang=L[options.lang]?options.lang:'ar';muted=options.muted!==false;const previous=read();earned ||= !!previous.completed || previous.bestStars>0;state=earned||HHPlace.done('g04')?{...fresh(),bestStars:previous.bestStars||0}:previous;
if(state.answers.includes(state.step))state.answers=state.answers.filter(i=>i!==state.step);
selected=null;previousClay=null;init();dialog.dir=lang==='ar'?'rtl':'ltr';dialog.lang=lang;if(!dialog.open)dialog.showModal();await load();if(dialog?.open&&(state.step||state.seen.length))HHPlace.restart(dialog,lang,reset);}
async function load(){const token=++session,c=L[lang];dialog.replaceChildren(btn(c.back,close,'g04-back'),el('p','g04-loading',c.loading));try{await Promise.all(['nature-wide-v3','nature-portrait-v3','workshop','pottery','recap','table-v2','tabletop-v3','clay-stages-v2','clay-stages-wide-v2'].map(name=>new Promise((resolve,reject)=>{const i=new Image();i.onload=resolve;i.onerror=reject;i.src=BASE+name+'.webp';})));if(token!==session||!dialog.open)return;render();}catch{if(token!==session||!dialog.open)return;dialog.replaceChildren(btn(c.back,close),el('p','',c.error),btn(c.retry,load));}}
function reset(){const best=state.bestStars||0;state=fresh();state.bestStars=best;selected=null;save();render();}
function render(){sceneObserver?.disconnect();const c=L[lang],s=state.step;dialog.dataset.step=String(s);dialog.dataset.completed=String(state.completed);dialog.replaceChildren();const header=el('header','g04-header');header.append(btn(c.back,close,'g04-back'));const headings=el('div');const h=el('h2','',c.title);h.id='g04-title';headings.append(h,el('p','g04-step',c.progress+' '+(s+1)+' / 8 · '+c.steps[s]));header.append(headings);dialog.append(header);
const progress=el('div','g04-progress');progress.setAttribute('role','progressbar');progress.setAttribute('aria-label',c.progress);progress.setAttribute('aria-valuemin','0');progress.setAttribute('aria-valuemax','8');progress.setAttribute('aria-valuenow',String(state.completed?8:s));for(let i=0;i<8;i++)progress.append(el('span',i<=s?'is-done':''));dialog.append(progress);
const main=el('main','g04-main');host=el('div','g04-scene');const bg=s<2?'nature':s<4?'workshop':s<6?'pottery':'recap';host.style.backgroundImage='url("'+BASE+bg+'.webp")';host.dataset.scene=bg;const painting=pic(bg==='nature'?'nature-wide-v3':bg,'g04-background');if(bg==='nature'){const picture=el('picture','g04-picture'),source=el('source');source.media='(orientation: portrait)';source.srcset=BASE+'nature-portrait-v3.webp';picture.append(source,painting);host.append(picture);}else host.append(painting);main.append(host);const panel=el('section','g04-panel');panel.append(el('p','g04-instruction',c.prompts[s]));feedback=el('p','g04-feedback');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');panel.append(feedback);main.append(panel);dialog.append(main);
if(state.completed){renderFinish(panel);fitScene();return;}
if(s===0){[[17,42],[83,65],[85,12]].forEach((p,i)=>{const b=btn(state.seen.includes(i)?'✓':c.names[i],()=>{if(!state.seen.includes(i))state.seen.push(i);changed(c.names[i]+' — '+c.truth[0]);},'g04-hotspot');b.style.left=p[0]+'%';b.style.top=p[1]+'%';b.dataset.nature=String(i);b.setAttribute('aria-label',c.names[i]);b.setAttribute('aria-pressed',String(state.seen.includes(i)));host.append(b);});}
if(s===1){panel.append(el('p','g04-truth',c.truth[0]));}
if(s===2)assembly(panel);
if(s===3){const table=el('div','g04-table');const art=el('div','g04-table-art');art.append(pic('table-v2','g04-table-full'));table.append(art);host.append(table);}
if(s===3)choices(panel,[['stone',c.stone],['tree',c.tree]],'tree',c.truth[1]);
if(s===4||s===5){
 const clayFrame=s===5?3:state.taps;
 const stage=el('div','g04-pottery-stage');stage.dataset.frame=String(clayFrame);stage.style.setProperty('--frame-x',clayFrame%2?'100%':'0%');stage.style.setProperty('--frame-y',clayFrame>1?'100%':'0%');
 const b=btn('',()=>{if(state.taps<3){previousClay=state.taps;state.taps++;changed(state.taps===3?c.formed:state.taps+' / 3');}},'g04-clay');
 if(previousClay!==null&&previousClay!==state.taps){const old=el('span','g04-clay-before');old.style.backgroundPosition=(previousClay%2?'100%':'0%')+' '+(previousClay>1?'100%':'0%');b.append(old);}
 const frame=el('span','g04-clay-frame');b.append(frame);b.setAttribute('aria-label',state.taps===3?c.formed:c.prompts[4]);b.disabled=clayFrame===3;stage.append(b);host.append(stage);previousClay=null;
 if(s===4)panel.append(el('p','g04-count',state.taps+' / 3'));}

if(s===5)choices(panel,[['clay',c.clay],['wood',c.wood]],'clay',c.truth[1]);
if(s===6)choices(panel,[['allah',c.allah],['table',c.table]],'allah',c.truth[2]);
if(s===7)choices(panel,[['nothing',c.nothing],['materials',c.materials]],'materials',c.truth[1]);
next=btn(s===7?c.finish:c.next,()=>{if(!ready())return;selected=null;if(s===7){state.completed=true;const stars=state.mistakes===0?3:state.mistakes<4?2:1;state.bestStars=Math.max(state.bestStars||0,stars);changed();opts.onComplete?.({stars,bestStars:state.bestStars});}else{state.step++;changed();}},'g04-next');next.disabled=!ready();panel.append(next);const note=el('p','g04-save',c.save);note.hidden=storageOK;panel.append(note);fitScene();
}
function choices(panel,items,answer,truth){const c=L[lang],answered=state.answers.includes(state.step),group=el('div','g04-choices');group.setAttribute('aria-label',c.choose);HUDHUDQuiz.mix(group,'button');for(const [id,label]of items){const b=btn(label,()=>{if(answered)return;if(id===answer){state.answers.push(state.step);changed(truth);}else{state.mistakes++;save();say(HUDHUDQuiz.hint(group,(state.step===3?'wood':'creation'),c.again,lang,0));b.classList.add('g04-wrong');}},'g04-choice');b.dataset.answer=id;b.disabled=answered;if(answered&&id===answer)b.classList.add('g04-correct');group.append(b);}panel.append(group);if(answered)panel.append(el('p','g04-truth',truth));}
function assembly(panel){const c=L[lang],table=el('div','g04-table');
 const places=[[50,30],[9,52],[30,70],[64,51],[89,57]];
 const art=el('div','g04-table-art');
 if(state.parts.length===5){const full=pic('table-v2','g04-table-full');art.append(full);}else{
  for(const i of state.parts){const layer=pic(i===0?'tabletop-v3':'table-v2','g04-table-layer');layer.dataset.part=String(i);art.append(layer);}
 }
 table.append(art);
 places.forEach(([x,y],i)=>{const type=i===0?'tabletop':'leg',placed=state.parts.includes(i);
 const b=btn('',()=>{if(placed)return;if(selected!==type){say(c.prompts[2]);return;}place(i);},'g04-slot g04-'+type+(placed?' is-placed':''));
 b.dataset.slot=String(i);b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',c.parts[i===0?0:1]+' '+(i||''));b.setAttribute('aria-pressed',String(placed));
 if(!placed)b.append(el('span','','◇'));b.ondragover=e=>e.preventDefault();b.ondrop=e=>{e.preventDefault();if(e.dataTransfer.getData('text/plain')===type){selected=type;place(i);}};table.append(b);});host.append(table);
 const tray=el('div','g04-tray');['tabletop','leg'].forEach((type,i)=>{const b=btn('',()=>{selected=type;render();say(c.selected);},'g04-piece'+(selected===type?' is-selected':''));
 const thumb=el('span','g04-piece-art g04-piece-'+type);thumb.setAttribute('aria-hidden','true');b.append(thumb,el('span','',c.parts[i]));b.draggable=true;b.ondragstart=e=>{selected=type;e.dataTransfer.setData('text/plain',type);};
 b.disabled=type==='tabletop'?state.parts.includes(0):state.parts.filter(n=>n>0).length===4;b.setAttribute('aria-pressed',String(selected===type));tray.append(b);});panel.append(tray,el('p','g04-count',state.parts.length+' / 5'));}
function fitScene(){
 const sync=()=>{
  const panel=dialog.querySelector('.g04-panel'),header=dialog.querySelector('.g04-header'),progress=dialog.querySelector('.g04-progress');
  const dock=panel?.getBoundingClientRect?.().height||0,top=(header?.getBoundingClientRect?.().height||0)+(progress?.getBoundingClientRect?.().height||0);
  if(dock)dialog.style.setProperty('--dock-height',Math.ceil(dock)+'px');if(top)dialog.style.setProperty('--hud-height',Math.ceil(top)+'px');
  const pottery=host?.querySelector('.g04-clay');if(pottery&&host.clientWidth&&host.clientHeight){const portrait=typeof matchMedia==='function'&&matchMedia('(orientation: portrait)').matches;const fw=portrait?Math.max(host.clientWidth,host.clientHeight):Math.max(host.clientWidth,host.clientHeight*3);pottery.style.width=fw+'px';pottery.style.height=(portrait?fw:fw/3)+'px';}

  if(host?.dataset.scene==='nature'){
   const portrait=typeof matchMedia==='function'&&matchMedia('(orientation: portrait)').matches;
   host.style.backgroundImage='url("'+BASE+(portrait?'nature-portrait-v3':'nature-wide-v3')+'.webp")';
   const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
   const iw=portrait?1024:2172,ih=portrait?1536:724,k=Math.min(w/iw,h/ih),left=(w-iw*k)/2,top=(h-ih*k)/2;
   const points=portrait?[[27,50],[74,72],[76,27]]:[[19,61],[78,75],[67.2,44]];
   host.querySelectorAll('[data-nature]').forEach(b=>{const [x,y]=points[Number(b.dataset.nature)];b.style.left=(left+x/100*iw*k)+'px';b.style.top=(top+y/100*ih*k)+'px';});
  }
 };
 sync();if(typeof ResizeObserver!=='undefined'){sceneObserver=new ResizeObserver(sync);for(const n of [dialog,dialog.querySelector('.g04-panel'),host])if(n)sceneObserver.observe(n);}
}

function place(i){if(state.parts.includes(i))return;state.parts.push(i);changed(L[lang].placed);}
function renderFinish(panel){const c=L[lang];panel.replaceChildren(el('h3','',c.finish));const stars=state.mistakes===0?3:state.mistakes<4?2:1;const mark=el('p','g04-stars','★'.repeat(stars));mark.setAttribute('aria-label',stars+' '+c.stars);panel.append(mark);c.truth.forEach(x=>panel.append(el('p','g04-truth',x)));panel.append(btn(c.back,close,'g04-next'),btn(c.replay,reset));window.HUDHUDChallenges?.finishButton(panel,'g04',lang);}
window.HUDHUDG04={open,getState:()=>JSON.parse(JSON.stringify(state))};
})();


