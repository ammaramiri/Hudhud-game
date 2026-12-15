// H06. Training and challenge use the same physical tasks and separate progress.
(()=>{
'use strict';
const base=new URL('../assets/h06/',document.currentScript.src).href;
const src=n=>base+n+'.webp';
const names=['breakfast','garden','soup','finished','rice-table','spoon','bite','hand'];
const texts={
ar:[
'آداب الطعام والشراب','تحدّي المائدة','إلى المطبخ','أكمل','من جديد','جرّب التحدّي','أحسنت!','أغسل يديّ قبل الطعام.','ماذا أقول قبل أول لقمة؟','أبدأ بذكر اسم الله.','أبدأ بصمت','أسمّي بعد الأكل',
'الحساء ساخن جداً. ماذا أفعل؟','أنتظر حتى يبرد قليلاً','أنفخ فيه','أتذوقه فوراً','أتركه يبرد دون أن أنفخ فيه.',
'بأيّ يد آكل وأشرب؟','اليسرى','اليمنى','آكل وأشرب بيميني.',
'من أين آخذ لقمتي؟','أسحب الملعقة أو ألمس الأرز.','آكل ممّا يليني، من جهتي أسفل الطبق.','قريب مني','بعيد عني',
'في وجبة أخرى نسيت التسمية وتذكّرت أثناء الأكل.','ماذا أقول الآن؟','أنتظر الوجبة التالية','أعيد الأكل من البداية','أسمّي حين أتذكّر.',
'عُرض عليّ طبق لا أحبّه. ماذا أقول؟','هذا سيّئ!','شكراً، أكتفي بما عندي.','كيف تأكلون هذا؟','أعتذر بلطف دون أن أعيب الطعام.',
'كيف يُفضّل أن أشرب؟','واقفاً','جالساً','يجوز الشرب واقفاً، والجلوس أفضل.',
'أشرب بيميني على ثلاث دفعات','أرفع الكوب','أُبعد الكوب لأتنفّس','أعيد الكوب إلى المائدة','أتنفّس بعيداً عن الكوب.','أسحب الكوب أو ألمسه.','أتممت الدفعات الثلاث.',
'انتهيت من طعامي. ماذا أقول؟','أغادر بصمت','أطلب المزيد','أحمد الله على نعمته.','دعاء آخر بعد الطعام',
'أتممت آداب المائدة','أتممت التحدّي','أسمّي وآكل بيميني ممّا يليني. لا أعيب الطعام. أشرب بيميني وأتنفّس خارج الكوب وأحمد الله.','إلى اللعبة','تعذّر تحميل الصور.','أعد المحاولة','تعذّر حفظ التقدّم.','أشرب على ثلاث دفعات','أنتظر قليلاً','أختار موضع اللقمة','أختار اليد','أختار الجلسة','إلى المرحلة'],
de:[
'Essen und Trinken','Am Tisch','Zur Küche','Weiter','Noch einmal','Zur Herausforderung','Gut gemacht!','Vor dem Essen wasche ich meine Hände.','Was sage ich vor dem ersten Bissen?','Ich beginne mit Allahs Namen.','Ich fange still an','Erst danach sage ich Bismillah',
'Die Suppe ist sehr heiß. Was tue ich?','Ich lasse sie abkühlen','Ich puste hinein','Ich probiere sofort','Ich warte, ohne in die Suppe zu pusten.',
'Mit welcher Hand esse und trinke ich?','Links','Rechts','Ich esse und trinke mit rechts.',
'Wo nehme ich mir Reis?','Zieh den Löffel oder tippe auf den Reis.','Ich nehme Reis von meiner Seite unten am Teller.','Nah bei mir','Weit weg',
'Bei einem anderen Essen fällt mir ein, dass ich Bismillah vergessen habe.','Was sage ich jetzt?','Ich warte bis morgen','Ich fange von vorne an','Ich sage es, sobald es mir einfällt.',
'Mir wird etwas angeboten, das ich nicht mag.','Das ist schlecht!','Danke, ich habe genug.','Wie könnt ihr das essen?','Ich lehne freundlich ab, ohne über das Essen zu schimpfen.',
'Wie trinke ich am besten?','Im Stehen','Im Sitzen','Ich darf im Stehen trinken. Im Sitzen ist es besser.',
'Mit rechts in drei Zügen trinken','Glas anheben','Zum Atmen absetzen','Glas zurück auf den Tisch stellen','Ich atme neben dem Glas.','Zieh das Glas oder tippe darauf.','Drei Züge geschafft.',
'Was sage ich nach dem Essen?','Ich gehe still weg','Ich bitte um mehr','Ich danke Allah.','Weiteres Bittgebet',
'Geschafft!','Herausforderung geschafft!','Ich sage Bismillah, esse mit rechts von meiner Seite und meckere nicht. Ich trinke mit rechts, atme außerhalb des Glases und danke Allah.','Zum Spiel','Bilder fehlen.','Erneut versuchen','Speichern nicht möglich.','In drei Zügen trinken','Kurz warten','Wo nehme ich Reis?','Welche Hand?','Welche Haltung?','Zur Übung'],
en:[
'Eating and drinking','Table challenge','To the kitchen','Continue','Play again','Try the challenge','Well done!','I wash my hands before eating.','What do I say before my first bite?','I start in the name of Allah.','I start silently','I say Bismillah afterwards',
'The soup is very hot. What do I do?','Let it cool','Blow on it','Taste it right away','I let it cool without blowing on it.',
'Which hand do I use to eat and drink?','Left','Right','I eat and drink with my right hand.',
'Where do I take my bite from?','Drag the spoon or tap the rice.','Take rice from your side at the bottom of the dish.','Near me','Far away',
'At another meal I remember halfway through that I forgot Bismillah.','What do I say now?','Wait until tomorrow','Start all over again','I say it as soon as I remember.',
'I am offered a dish I don’t like. What do I say?','This is awful!','Thanks, I have enough.','How can you eat that?','I decline politely without finding fault with the food.',
'Which way of drinking is better?','Standing','Sitting','Standing is allowed. Sitting is better.',
'Drink with the right hand in three sips','Lift the glass','Move it away to breathe','Put it back on the table','I breathe away from the glass.','Drag or tap the glass.','All three sips done.',
'What do I say after eating?','Leave silently','Ask for more','I thank Allah.','Another prayer after eating',
'Meal complete','Challenge complete','I say Bismillah, eat with my right hand from my side and never insult the food. I drink with my right hand, breathe away from the glass and thank Allah.','Back to game','Pictures could not load.','Retry','Could not save progress.','Drink in three sips','Wait a moment','Where do I take rice?','Which hand?','Which position?','Back to practice']
};
const prayers=['بِسْمِ اللَّهِ','بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ','الْحَمْدُ لِلَّهِ'];
const roman=['Bismillah','Bismillahi awwalahu wa akhirahu','Alhamdulillah'];
const node=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
const button=(text,action,cls)=>Object.assign(node('button',cls,text),{type:'button',onclick:action});
const art=(name,cls)=>Object.assign(node('img',cls),{src:src(name),alt:'',draggable:false});
const sound=n=>window.HUDHUDSfx?.play(n);
const player=c=>window.HUDHUDPlayer?.resolve(c)||(c==='girl'?'girl':'boy');
const preload=c=>Promise.all([...names,...['seated','pause','standing'].map(p=>'drink-'+player(c)+'-'+p)].map(n=>{
 const img=new Image();img.src=src(n);return img.decode();
}));
let active;
function open(o={}){
 const parent=o.fromTraining?active:null;
 if(!parent)while(active)active.close();
 const challenge=!!o.challenge,lang=Object.hasOwn(texts,o.lang)?o.lang:'ar',t=texts[lang],who=player(o.character);
 const sequence=challenge?[0,2,3,5,6,7,8]:[0,1,2,3,4,5,6,7,8];
 const d=node('dialog','share-eid meal06'),head=node('header'),main=node('main'),meter=node('progress'),count=node('bdi'),prev=document.activeElement;
 const exit=t[o.fromTraining?64:o.preview?55:2];
 let step=0,ready=false,completed=false,closed=false,errors=0,sips=0,raised=false,version=0,saved=true;
 function close(){if(closed)return;closed=true;version++;active=parent;d.close();d.remove();o.onClose?.();prev?.focus?.({preventScroll:true})}
 d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t[+challenge]);
 head.append(button(exit,close),node('h2','',t[+challenge]),count);meter.max=sequence.length;
 d.append(head,meter,main);d.addEventListener('cancel',e=>{e.preventDefault();close()});
 document.body.append(d);d.showModal();
 const api=active={close,getState:()=>({id:'h06',step,task:sequence[step],lang,character:who,ready,completed,challenge,errors,sips,raised})};
 function render(){
  const stamp=++version,i=sequence[step],end=i===undefined;
  ready=false;sips=0;raised=false;
  count.dir='ltr';count.textContent=Math.min(step+1,sequence.length)+' / '+sequence.length;meter.value=step;
  const frame=node('div','share-frame'),scene=node('div','share-photo meal-board'),side=node('section'),h=node('h3'),msg=node('p','meal-msg'),opts=node('div','meal-options');
  const next=button(t[3],()=>{if(!ready||stamp!==version)return;step++;if(step<sequence.length)o.record?.(step,false);render()},'share-next');
  next.hidden=true;msg.setAttribute('role','status');h.tabIndex=-1;
  scene.dir='ltr';frame.append(scene);side.append(h,opts,msg,next);main.replaceChildren(frame,side);
  const bg=[0,2,3,4].includes(i)?'rice-table':i===1||i===5?'soup':end||i===8?'finished':challenge?'garden':'breakfast';
  scene.style.backgroundImage='url("'+src(bg)+'")';
  function pose(p,img=node('img','meal-pose')){
   img.alt='';const url=src('drink-'+who+'-'+p);
   if(window.HUDHUDLessonLook)window.HUDHUDLessonLook.set(img,url,who);else img.src=url;
   return img;
  }
  function hint(n){if(ready)return;errors++;msg.textContent=t[n];msg.className='meal-msg remind';sound('retry')}
  function pass(n){
   if(ready||stamp!==version)return;
   ready=true;meter.value=step+1;msg.className='meal-msg good';msg.textContent=t[n];
   opts.replaceChildren();next.hidden=false;sound('correct');next.focus({preventScroll:true});
  }
  function quiz(q,answers,key,why){
   h.textContent=t[q];
   const offset=(step+(challenge?1:0))%answers.length;
   for(const a of answers.slice(offset).concat(answers.slice(0,offset))){
    const label=typeof a==='number'?t[a]:a;
    const b=button(label,()=>{
     if(a!==key){hint(why);return}
     pass(why);opts.append(node('strong','meal-answer',label));
     if(i===8){
      const more=node('details'),dua=node('p','','الحمد لله الذي أطعمني هذا ورزقنيه من غير حول مني ولا قوة');
      dua.dir='rtl';dua.lang='ar';more.append(node('summary','',t[51]),dua);
      if(lang!=='ar')more.append(node('small','',lang==='de'?'Allah sei Dank. Er gab mir dieses Essen ohne meine eigene Kraft oder Macht.':'Praise be to Allah who provided this food without any power or strength of my own.'));
      opts.append(more);
     }
    },a===key?'meal-key':'meal-other');
    opts.append(b);
   }
  }
  const say=k=>lang==='ar'?prayers[k]:roman[k];
  // Each object supports dragging and a separate keyboard/tap path.
  function movable(name,label,x,y,drop,tap){
   const b=button('',()=>{if(!ready&&!moved)tap()},'meal-move meal-'+name),img=art(name);
   b.setAttribute('aria-label',label);b.append(img);scene.append(b);
   let start,moved=false;
   const move=(a,c)=>{b.style.left=a+'%';b.style.top=c+'%'};
   move(x,y);
   b.onpointerdown=e=>{
    if(ready||start)return;
    moved=false;start={id:e.pointerId,x:e.clientX,y:e.clientY,a:parseFloat(b.style.left),c:parseFloat(b.style.top),r:scene.getBoundingClientRect()};
    b.setPointerCapture(e.pointerId);
   };
   b.onpointermove=e=>{
    if(start?.id!==e.pointerId||!start)return;
    const dx=e.clientX-start.x,dy=e.clientY-start.y;
    if(Math.hypot(dx,dy)>6)moved=true;
    if(moved){b.classList.add('dragging');const clamp=v=>Math.max(5,Math.min(95,v));move(clamp(start.a+dx*100/start.r.width),clamp(start.c+dy*100/start.r.height))}
   };
   function release(e,cancel){
    if(!start||start.id!==e.pointerId)return;
    const s=start;start=null;b.classList.remove('dragging');move(s.a,s.c);
    if(moved&&!cancel)drop((e.clientX-s.r.left)*100/s.r.width,(e.clientY-s.r.top)*100/s.r.height,(e.clientY-s.y)*100/s.r.height);
   }
   b.onpointerup=e=>release(e,false);b.onpointercancel=b.onlostpointercapture=e=>release(e,true);
   b.onkeydown=()=>{moved=false};
   return {b,img,move};
  }
  if(i===0){quiz(8,[10,say(0),11],say(0),9);if(!challenge)msg.textContent=t[7]}
  if(i===1)quiz(12,[13,14,15],13,16);
  if(i===4){quiz(26,[28,29,say(1)],say(1),30);msg.textContent=t[27]}
  if(i===5)quiz(31,[32,33,34],33,35);
  if(i===8)quiz(47,[say(2),48,49],say(2),50);
  if(i===2||i===6){
   const hand=i===2;
   h.textContent=t[hand?(challenge?62:17):(challenge?63:36)];
   const pair=node('div','meal-pair');
   for(const right of [false,true]){
    const img=hand?art('hand',right?'':'mirror'):pose(right?'seated':'standing');
    const b=button('',()=>{
     if(!right){hint(hand?20:39);return}
     pair.remove();img.className=hand?'meal-hand':'meal-example';scene.append(img);pass(hand?20:39);
    },right?'meal-right':'meal-left');
    b.append(img,node('span','',t[(hand?18:37)+Number(right)]));pair.append(b);
   }
   scene.append(pair);
  }
  if(i===3){
   h.textContent=t[challenge?61:21];if(!challenge)msg.textContent=t[22];
   function bite(){
    if(ready)return;
    spoon.img.src=src('bite');spoon.move(55,74);sound('scoop');pass(23);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches)spoon.b.animate?.([{transform:'translate(-50%,-50%)'},{transform:'translate(-20%,0) scale(1.3)'}],{duration:720,fill:'forwards'});
   }
   for(const near of [false,true]){
    const hit=button('',near?bite:()=>hint(23),'meal-hit '+(near?'near':'far'));
    hit.setAttribute('aria-label',t[near?24:25]);scene.append(hit);
   }
   const spoon=movable('spoon',t[21],83,84,(x,y)=>x>=10&&x<=80&&y>=64&&y<=85?bite():hint(23),()=>{msg.textContent=t[22];scene.classList.add('meal-show')});
  }
  if(i===7){
   h.textContent=t[40];
   const prompts={
    ar:['آخذ الرشفة الأولى','آخذ الرشفة الثانية','آخذ الرشفة الثالثة'],
    de:['Erster Schluck','Zweiter Schluck','Dritter Schluck'],
    en:['Take the first sip','Take the second sip','Take the third sip']
   }[lang];
   const rest=pose('pause'),drink=pose('seated');
   const photo=button('',sip,'sip-photo'),control=button(prompts[0],sip,'share-next sip-action');
   photo.setAttribute('aria-label',prompts[0]);
   photo.append(rest,drink);scene.append(photo);opts.append(control);
   function sip(){
    if(raised||ready||stamp!==version||sips>=3)return;
    raised=true;sips++;sound('sip');
    photo.disabled=control.disabled=true;
    photo.classList.add('drinking');
    setTimeout(()=>{
     if(stamp!==version||closed)return;
     photo.classList.remove('drinking');sound('pause');
     msg.textContent=t[44];
     setTimeout(()=>{
      if(stamp!==version||closed)return;
      raised=false;
      if(sips===3){pass(46);return}
      photo.disabled=control.disabled=false;
      control.textContent=prompts[sips];photo.setAttribute('aria-label',prompts[sips]);
     },420);
    },680);
   }
  }
  if(end){
   h.textContent=t[challenge?53:52];msg.textContent=t[54];
   if(!completed){
    completed=true;
    if(challenge)window.HUDHUDFinish?.('h06');if(challenge)saved=o.record?.(0,true)!==false;
    else{
     try{localStorage.setItem('hudhud-h06-v1',JSON.stringify({completed:true,date:new Date().toISOString()}))}catch{saved=false}
     o.onComplete?.();
    }
   }
   if(!saved)msg.append(node('strong','',t[58]));
   if(!challenge){
    const refs=node('nav');
    for(const [id,title] of [['bukhari:5376',['الطعام','Essen','Eating']],['abudawud:3767',['التسمية','Bismillah','Bismillah']],['muslim:2028a',['الشرب','Trinken','Drinking']],['tirmidhi:3458',['الحمد','Dank','Thanks']]]){
     refs.append(Object.assign(node('a','',title[['ar','de','en'].indexOf(lang)]),{href:'https://sunnah.com/'+id,target:'_blank',rel:'noopener noreferrer'}));
    }
    side.append(refs);
   }
   if(!challenge)opts.append(button(t[5],()=>window.HUDHUDChallenges.open('h06',{lang,character:who,fromTraining:true}),'share-next meal-start'));
   opts.append(button(t[4],()=>{step=0;completed=false;errors=0;render()},'meal-replay'),button(exit,close));
  }
  h.focus({preventScroll:true});
 }
 function load(){
  main.replaceChildren(node('progress'));
  preload(who).then(()=>{if(!closed)render()},()=>{if(!closed)main.replaceChildren(node('p','',t[56]),button(t[57],load))});
 }
 load();return api;
}
window.HUDHUDH06={open,close:()=>active?.close(),preload:()=>preload().catch(()=>{}),getState:()=>active?.getState()||null};
window.addEventListener('load',()=>{
 if(location.hash!=='#meal')return;
 const query=new URLSearchParams(location.search);
 window.HUDHUDH06.open({preview:true,lang:query.get('lang')||'ar',character:query.get('character')});
},{once:true});
})();
