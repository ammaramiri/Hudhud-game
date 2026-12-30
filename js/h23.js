(()=>{
'use strict';
let active;
function open({lang='ar',character,muted=false,onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const L={title:t('أستقبل ضيوفي وأصل رحمي|Gäste und Verwandte|Welcoming guests and family'),exit:t('غرفة الضيوف|Gästezimmer|Guest room'),next:t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"))};
 const sound=k=>{if(!muted)window.HUDHUDSfx?.play(k)};
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const d=active=el(document.body,'dialog');d.id='guestTrip';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
 const head=el(d,'div','fhead'),btn=(p,c,s,fn)=>{const b=el(p,'button',c,s);b.type='button';b.onclick=()=>{if(!busy&&d.open)fn()};return b};
 const leave=()=>d.close();
 if(!onClose)L.exit=L.back=({ar:'إغلاق',de:'Schließen',en:'Close'})[lang];
 let busy=false,step=0,scene,tray,hint,finished=false;
 const back=btn(head,'',L.exit,leave);back.onclick=leave;
 el(head,'b','',L.title);const count=el(head,'span','fnum'),bar=el(el(d,'div','fmeter'),'div'),main=el(d,'div','fmain');
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function wait(ms,fn){busy=true;const end=()=>{busy=false;if(d.open)fn()};if(reduced)end();else setTimeout(end,ms)}
 function place(e,x,y,w,h){Object.assign(e.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});return e}
 let feedback,story=false,letter=false,decoration=9;
 const names=['الماء|Wasser|Water','التمر|Datteln|Dates','الوسادة|Kissen|Cushion','السيارة|Auto|Car','الجسر|Brücke|Bridge','الهدية|Geschenk|Gift','','الكتاب|Buch|Book','الظرف|Brief|Envelope','نجمة|Stern|Star','زهرة|Blume|Flower','الهاتف|Telefon|Phone'];
 const mark=(b,id,label)=>{b.setAttribute('data-action',id);b.setAttribute('aria-label',label);return b};
 const next=()=>{step++;draw()};
 const tell=s=>{feedback.textContent=t(s)};
 const action=(id,s,fn,cls='')=>mark(btn(tray,cls,t(s),()=>{sound('tap');fn()}),id,t(s));
 const retry=(id,s,msg)=>action(id,s,()=>tell(msg));
 function done(msg){
  sound('place');tray.replaceChildren();if(msg){const out=el(tray,'div','feedback',t(msg));out.setAttribute('role','status')}
  mark(btn(tray,'main',L.next,next),'next',L.next)
 }
 function shot(key,i){
  scene.style.backgroundImage='url("assets/h23/'+key+'.webp")';
  scene.style.backgroundPosition=(i%2?'100%':'0%')+' '+(i>=2?'100%':'0%');
 }
 function changeShot(key,i){
  const before=el(scene,'div','before30');
  before.style.backgroundImage=scene.style.backgroundImage;before.style.backgroundPosition=scene.style.backgroundPosition;
  shot(key,i);animate(before,[{opacity:1},{opacity:0}],440,()=>before.remove())
 }
 function show(i,title,line){
  el(main,'div','chapter',t(chapter));
  el(main,'h2','',t(title));hint=el(main,'div','fhint',t(line));hint.setAttribute('role','status');
  scene=el(main,"div","fscene");scene.style.backgroundImage="url(assets/h23/salon.webp)";
  scene.style.backgroundPosition=(i%2?'100%':'0%')+' '+(i%4>1?'100%':'0%');
  if(step===1)shot('arrival',0);
  if(step===2||step===15)shot('arrival',2);
  if(step===3)shot('host',0);
  if([4,6,9].includes(step))shot('host',1);
  if([7,8].includes(step))shot('host',2);
  if([10,11,12].includes(step))shot('host',3);
  if(step===13)shot('family',0);
  if(step===18||step===19||step===20)shot('family',1);
  if(step===21)shot('family',letter?3:2);
  tray=el(main,'div','ftray');HUDHUDQuiz.mix(tray,'button:is([data-action=yes],[data-action=no],[data-action=pass],[data-action=stop])');feedback=el(tray,'div','feedback');feedback.setAttribute('role','status')
 }
 function layer(x,y,w,h,cls,id,txt,fn){
  const b=fn?mark(btn(scene,'piece '+cls,txt,fn),id,txt):el(scene,'div','piece '+cls,txt);
  return place(b,x,y,w,h)
 }
 function bubble(s,x=50,y=22,w=80,fn=null,id='bubble',cls=''){
  return layer(x,y,w,1,'speech '+cls,id,t(s),fn)
 }
 function icon(k,x,y,w,fn,id='item'){
  const b=layer(x,y,w,w*1.5,'parcel',id,'',fn);if(fn)b.setAttribute('aria-label',t(names[k]));
  const a=el(b,"span",k>=6?"sprite other":"sprite");a.style.backgroundPosition=(k%3*50)+'% '+(k%6<3?'0%':'100%');return b
 }
 // Each sprite has transparent padding. Anchor its visible base on the oval tabletop.
 function serveTable(){
  const placeSetting=(k,x,base,w,bottom,footprint)=>{
   const shadow=layer(x,base-.32,footprint,2.4,'tableContact',null,'');
   Object.assign(shadow.style,{pointerEvents:'none',background:'radial-gradient(ellipse,#431d0ebe 0%,#56270763 45%,transparent 72%)'});
   const dish=icon(k,x,base-(bottom-.5)*w*1.5,w);
   dish.firstChild.style.filter='drop-shadow(0 1px 1px #49200938)';
  };
  placeSetting(1,46.8,76.8,14.4,.82,13.4);
  placeSetting(0,61.2,76.2,10.6,.91,6.6);
 }
 function animate(b,frames,ms,after){
  if(!reduced)b.animate(frames,{duration:ms,easing:'ease-in-out',fill:'forwards'});
  wait(ms,after)
 }
 function fly(b,x,y,fn,ms=550){
  const left=x+'%',top=y+'%';
  animate(b,[{left:b.style.left,top:b.style.top},{left,top}],ms,()=>{b.style.left=left;b.style.top=top;fn()})
 }
 function send(k,x,y,w,u,v,msg){
  const z=layer(u,v,w,w*1.5,'zone',null,'');
  let drag=null,skip=false;
  const b=icon(k,x,y,w,()=>{},'move');
  function finish(){if(b.disabled||busy)return;b.disabled=true;z.remove();fly(b,u,v,()=>{if(typeof msg==='function'){b.remove();msg()}else done(msg)})}
  b.onclick=e=>{if(skip&&e?.detail){skip=false;return}if(d.open)finish()};
  b.onpointerdown=e=>{if(b.disabled||busy||!e.isPrimary||e.button!==0)return;drag=e;skip=false;b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{if(!drag||e.pointerId!==drag.pointerId)return;const r=scene.getBoundingClientRect();
   if(Math.hypot(e.clientX-drag.clientX,e.clientY-drag.clientY)>5){skip=true;place(b,(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height,w,w*1.5)}
  };
  b.onpointerup=b.onpointercancel=e=>{
   if(!drag||e.pointerId!==drag.pointerId)return;drag=null;if(!skip)return;
   const r=z.getBoundingClientRect();
   if(e.type==='pointerup'&&e.clientX>=r.left-14&&e.clientX<=r.right+14&&e.clientY>=r.top-14&&e.clientY<=r.bottom+14)finish();
   else{place(b,x,y,w,w*1.5);tell((window.HUDHUDPlayer.address("قرّب الغرض من العلامة أو المسه.","قرّبي الغرض من العلامة أو المسيه.")+"|Zieh es zum Ziel oder tippe darauf.|Drag it closer or tap it."))}
  }
 }
 let chapter;
 function choose(ok,bad,msg,reason){
  const yes=()=>action('yes',ok,()=>done(msg)),no=()=>retry('no',bad,reason);
  if([1,9,21].includes(step)){no();yes()}else{yes();no()}
 }
 function tap(k,x,y,w,id,fn){
  const a=icon(k,x,y,w,()=>{a.disabled=true;sound('tap');animate(a,[{opacity:1},{opacity:.85},{opacity:1}],300,()=>fn(a))},id);return a
 }
 const kin=['خالتي|Meine Tante|My aunt','يزن|Yazan|Yazan','جدّي|Mein Opa|Grandpa'];
 function relative(i,x,y=58,w=25,fn){
  const a=layer(x,y,w,w*3,'relative','kin'+i,'',fn);
  a.style.backgroundPosition=i*50+'% 0%';if(fn)a.setAttribute('aria-label',t(kin[i]));return a
 }
 function caption(s,x=50,y=20,w=89){return layer(x,y,w,1,'caption',null,t(s))}
 function both(lines,end){
  let left=2;
  [0,1].forEach((i)=>{
   const meet=step===2||step===4;
   const act=()=>{
    a.disabled=true;a.classList.add('checked');sound('tap');
    if(meet){scene.querySelector('.caption')?.remove();const reply=caption(lines[i],50,15,85);reply.classList.add('reply30')}
    el(tray,'div','feedback',t(kin[i])+' • '+t(lines[i]));
    if(!--left){sound('place');hint.textContent=t(end);mark(btn(tray,'main',L.next,next),'next',L.next)}
   };
   const a=meet?layer(i?(step===2?63:72):50,step===2?61:47,step===2?13:19,step===2?55:44,'greet30','kin'+i,'',act):relative(i,i?72:28,64,22,act);
   a.setAttribute('aria-label',t(kin[i]));
  })
 }
 function assemble(parts,success){
  let n=0;const line=caption('…|…|…',50,21,91);
  for(const i of [2,0,1]){const a=action('part'+i,parts[i],()=>{
   if(n!==i){tell((window.HUDHUDPlayer.address("جرّب ترتيباً آخر.","جرّبي ترتيباً آخر.")+"|Versuch eine andere Reihenfolge.|Try a different order."));return}
   feedback.textContent='';a.remove();line.textContent=parts.slice(0,++n).map(t).join(' ');if(n===3)done(success)
  })}
 }
 function draw(){
  HHPlace.put('h23',step,{story,letter,decoration});
  main.replaceChildren();d.scrollTop=0;main.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,22))+' / '+num(22);
  bar.style.width=Math.min(100,(step+1)*100/22)+'%';
  chapter=step<4?'أهلاً بكم|Willkommen|Welcome':step<7?'أُكرم ضيوفي|Für meine Gäste|Caring for guests':step<9?'أشكر من أحسن إليّ|Danke sagen|Giving thanks':step<14?'ألعب مع يزن|Spielzeit mit Yazan|Playtime with Yazan':step<16?'إلى اللقاء|Auf Wiedersehen|Goodbye':'أصل رحمي|In Verbindung bleiben|Keeping in touch';
  switch(step){
  case 0:
   show(1,'مَن سيزورنا؟|Wer kommt heute?|Who is coming?',(window.HUDHUDPlayer.address("قالت أمّي إنّ أختها وابنها سيزوراننا. المس كلاً منهما.","قالت أمّي إنّ أختها وابنها سيزوراننا. المسي كلاً منهما.")+"|Mamas Schwester und ihr Sohn kommen. Tippe auf beide.|Mum’s sister and her son are coming. Tap them both."));
   both(['هي أخت أمّي.|Sie ist Mamas Schwester.|She is Mum’s sister.','هو ابن خالتي.|Er ist mein Cousin.|He is my cousin.'],'خالتي وابنها يزن!|Meine Tante und mein Cousin Yazan!|My aunt and my cousin Yazan!');break;
  case 1:
   show(1,'سمعتُ طرقاً|Es klopft|A knock at the door','لم أرَ من بالباب بعد. ماذا أفعل؟|Ich weiß noch nicht, wer da ist.|I don’t know who is at the door yet.');
   {const rap=caption('دقّ دقّ!|Klopf, klopf!|Knock, knock!',51,26,44);
    sound('knock');if(!reduced){rap.animate([{scale:1},{scale:1.13},{scale:1}],{duration:280,iterations:2});setTimeout(()=>{if(d.open&&step===1)sound('knock')},280)}
    retry('no','أفتح وحدي فوراً.|Ich öffne sofort allein.|I open the door alone.','أنتظر حتى يرافقني أحد الكبار.|Ich warte auf einen Erwachsenen.|I wait for a grown-up.');
    action('yes','أنادي أمّي ونذهب معاً.|Ich rufe Mama. Wir gehen zusammen.|I call Mum and we go together.',()=>{
     rap.remove();tray.replaceChildren();changeShot('arrival',1);
     hint.textContent=t((window.HUDHUDPlayer.address("تأكّدت أمّي أنّها خالتي. المس المقبض لنفتح معاً.","تأكّدت أمّي أنّها خالتي. المسي المقبض لنفتح معاً.")+"|Mama erkennt meine Tante. Tippe auf die Klinke.|Mum knows it’s Auntie. Tap the handle to open together."));
     const handle=layer(64,55,17,25,'handle30','openDoor','',()=>{
      handle.remove();sound('turn');shot('arrival',2);
      const door=el(scene,'div','door30');
      animate(door,[{transform:'perspective(700px) rotateY(0deg)'},{transform:'perspective(700px) rotateY(82deg)',opacity:1,offset:.87},{transform:'perspective(700px) rotateY(88deg)',opacity:0}],790,()=>{door.remove();next()})
     });handle.setAttribute('aria-label',hint.textContent)
    })}break;
  case 2:
   show(0,'السلام عليكم!|Salam alaikum!|As-salamu alaykum!',(window.HUDHUDPlayer.address("ردّ السلام ثم رحّب بالضيفين. المس كلاً منهما.","ردّي السلام ثم رحّبي بالضيفين. المسي كلاً منهما.")+"|Grüße beide zurück. Tippe auf beide Gäste.|Return the greeting. Tap both guests."));
   caption('وعليكم السلام!|Wa alaikum salam!|Wa alaykum as-salam!');
   both(['أهلاً يا خالتي!|Willkommen, liebe Tante!|Welcome, Auntie!','أهلاً يا يزن، اشتقتُ إليك!|Schön, dass du da bist, Yazan!|Good to see you, Yazan!'],'رحّبتُ بالكبير والصغير.|Beide fühlen sich willkommen.|Both guests feel welcome.');break;
  case 3:
   show(1,'أجهّز مكاناً مريحاً|Ein gemütlicher Platz|A comfortable seat',(window.HUDHUDPlayer.address("اسحب الوسادة من السجادة إلى المقعد أو المسها.","اسحبي الوسادة من السجادة إلى المقعد أو المسيها.")+"|Ziehe das Kissen aufs Sofa oder tippe darauf.|Drag the cushion onto the sofa or tap it."));
   send(2,35,86,17,51,50,'تفضّلي يا خالتي، أين تحبّين الجلوس؟|Wo möchtest du sitzen, liebe Tante?|Where would you like to sit, Auntie?');break;
  case 4:
   show(1,'ماذا تحبّان؟|Was möchtet ihr?|What would you like?',(window.HUDHUDPlayer.address("المس كل ضيف واقرأ طلبه.","المسي كل ضيف واقرئي طلبه.")+"|Tippe auf beide. Merk dir ihre Wünsche.|Tap both guests. Remember their wishes."));
   both(['بعض التمر، شكراً.|Ein paar Datteln, danke.|Some dates, thank you.','ماء فقط، من فضلك.|Nur Wasser, bitte.|Just water, please.'],(window.HUDHUDPlayer.address("تذكّر طلب كلّ واحد.","تذكّري طلب كلّ واحد.")+"|Wer möchte was?|Who wanted what?"));break;
  case 5:{
   show(2,'أجهّز الصينية|Das Tablett|Prepare the tray',(window.HUDHUDPlayer.address("المس طلب خالتي أولاً ثم طلب يزن.","المسي طلب خالتي أولاً ثم طلب يزن.")+"|Tippe erst auf den Wunsch meiner Tante, dann auf den von Yazan.|Tap what Auntie wanted, then what Yazan wanted."));
   let first=true;
   const picks=[0,1].map((k,i)=>icon(k,24+52*i,78,26,()=>{
    if(k!==(first?1:0)){tell(first?'خالتي طلبت تمراً.|Meine Tante möchte Datteln.|Auntie asked for dates.':'يزن يريد ماء فقط.|Yazan möchte nur Wasser.|Yazan wants only water.');return}
    const a=picks[i];a.disabled=true;feedback.textContent='';sound('place');
    fly(a,first?65:35,42,()=>{if(first){first=false;hint.textContent=t('والآن طلب يزن.|Jetzt ist Yazan dran.|Now Yazan’s turn.')}else{picks.forEach(p=>p.remove());changeShot('host',1);
     serveTable();
     hint.textContent=t('الصينية جاهزة.|Das Tablett ist fertig.|The tray is ready.');
     done('قدّمتُ لكل ضيف ما طلبه مع أمّي.|Mama und ich bringen jedem das Gewünschte.|Mum and I served each guest what they wanted.')}})
   },'tray'+k));break}
  case 6:
   show(1,'شكراً، اكتفيتُ|Danke, das reicht|Thank you, I’ve had enough','عرضتُ التمر على يزن فقال «لا، شكراً».|Yazan sagt zu den Datteln „Nein, danke“.|I offered dates to Yazan. He said “No, thank you.”');
   serveTable();
   choose('أقول «على راحتك».|Ich sage „Wie du möchtest“.|Say “That’s fine.”','أكرّر الطلب حتى يأكل.|Ich frage, bis er isst.|Keep asking until he eats.','أحترم اختياره.|Ich respektiere seine Entscheidung.|I respect his choice.','لقد أجابني. هل أحتاج أن أسأله ثانية؟|Er hat schon geantwortet.|He already answered me.');break;
  case 7:
   show(1,'هدية من خالتي|Ein Geschenk|A gift from Auntie',(window.HUDHUDPlayer.address("المس الهدية لتفتحها.","المسي الهدية لتفتحيها.")+"|Tippe auf das Geschenk, um es zu öffnen.|Tap the gift to open it."));
   tap(5,49,66,23,'unwrap',a=>{a.remove();const book=icon(7,42,70,23);animate(book,[{scale:1,left:"55%",rotate:"-10deg"},{scale:1,left:"42%",rotate:"0deg"}],610,()=>done('كتاب قصص! تذكّرت خالتي أنّني أحبّ القراءة.|Ein Buch! Sie weiß noch, dass ich gern lese.|A storybook! Auntie remembered I love reading.'))});break;
  case 8:
   show(1,'أشكرها على اهتمامها|Ich bedanke mich|I thank her',(window.HUDHUDPlayer.address("رتّب جملة الشكر. ابدأ بكلمة «شكراً».","رتّبي جملة الشكر. ابدئي بكلمة «شكراً».")+"|Beginne den Satz mit „Danke“.|Start the sentence with “Thank you”."));
   icon(7,49,72,22);
   assemble(['شكراً|Danke,|Thank you,','يا خالتي،|liebe Tante,|Auntie,','لأنّك تذكّرتِ ما أحبّ!|dass du an mein Lieblingshobby gedacht hast!|for remembering what I love!'],'ثم أشكر أمّي على مساعدتها في الضيافة.|Ich danke auch Mama für ihre Hilfe.|I also thank Mum for helping me.');break;
  case 9:
   show(1,'يزن يجلس وحده|Yazan ist allein|Yazan is on his own','أراه ينظر إلى ألعابي. ماذا أقول؟|Er schaut zu meinen Spielsachen. Was sage ich?|He’s looking at my toys. What can I say?');
   icon(3,42,70,16);
   choose('هل تحبّ أن نلعب معاً؟|Möchtest du mitspielen?|Would you like to play together?','يجب أن تلعب لعبتي الآن!|Du musst jetzt mitspielen!|You have to play my game now!','قال يزن «نعم، لنختر معاً».|Yazan sagt „Ja, lass uns zusammen wählen.“|Yazan says “Yes, let’s choose together.”','أترك له فرصة الاختيار.|Lass ihn entscheiden.|Let him choose.');break;
  case 10:{
   show(3,'نختار معاً|Wir wählen zusammen|Let’s choose together',(window.HUDHUDPlayer.address("أحبّ يزن الفكرتين. المس السيارة أو كتاب خالتي.","أحبّ يزن الفكرتين. المسي السيارة أو كتاب خالتي.")+"|Yazan mag beide Ideen. Tippe auf das Auto oder das Buch.|Yazan likes both ideas. Tap the car or Auntie’s book."));
   const toys=[3,7].map((k,i)=>icon(k,39+i*23,71,20,()=>{
    story=!!i;toys.forEach(a=>a.disabled=true);toys[1-i].remove();fly(toys[i],50,70,()=>done(story?'سنؤلّف نهاية للقصة.|Wir erfinden ein Ende.|Let’s invent an ending.':'سنبني طريقاً للسيارة.|Wir bauen eine Strecke.|Let’s build a track.'))
   },'toy'+k));break}
  case 11:
   if(story){
    show(3,'قصة النجمة|Der Stern|The star',(window.HUDHUDPlayer.address("«وجد يزن نجمة ورقيّة». ضع النجمة على الكتاب بالسحب أو اللمس.","«وجد يزن نجمة ورقيّة». ضعي النجمة على الكتاب بالسحب أو اللمس.")+"|„Yazan fand einen Papierstern.“ Ziehe ihn zum Buch oder tippe ihn an.|“Yazan found a paper star.” Drag it to the book or tap it."));
    icon(7,58,72,26);send(9,33,71,13,58,71,'والآن دور يزن ليكمل القصة.|Jetzt erzählt Yazan weiter.|Now Yazan gets to continue.')
   }else{
    show(3,'نبني جسراً|Wir bauen eine Brücke|Build a bridge',(window.HUDHUDPlayer.address("ضع الجسر في وسط الطريق بالسحب أو اللمس.","ضعي الجسر في وسط الطريق بالسحب أو اللمس.")+"|Ziehe die Brücke in die Mitte oder tippe sie an.|Drag the bridge to the middle or tap it."));
    icon(3,33,75,13);send(4,67,67,20,50,65,'أنا بنيت الجسر. دور يزن ليمرّر السيارة.|Ich habe gebaut. Yazan fährt.|I built it. Yazan gets to drive.')
   }break;
  case 12:
   if(story){
    show(3,'أُنصت إلى يزن|Ich höre zu|I listen to Yazan',(window.HUDHUDPlayer.address("المس كلام يزن لتعرف نهاية القصة.","المسي كلام يزن لتعرفي نهاية القصة.")+"|Tippe auf Yazans Worte.|Tap Yazan’s words to read the ending."));
    icon(7,50,72,27);const b=bubble('وضعتُ النجمة…|Ich legte den Stern …|I put the star…',50,30,78,()=>{b.disabled=true;b.textContent=t('بين الصفحات لأعرف أين توقّفنا!|zwischen die Seiten als Lesezeichen!|between the pages as a bookmark!');icon(9,53,61,14);done('أعجبتني فكرتك يا يزن!|Gute Idee, Yazan!|Great idea, Yazan!')},'finish')
   }else{
    show(3,'دور يزن|Yazan ist dran|Yazan’s turn',(window.HUDHUDPlayer.address("المس السيارة لتبدأ جولة يزن ثم أعدها بدورك.","المسي السيارة لتبدأ جولة يزن ثم أعيديها بدورك.")+"|Tippe für Yazans Fahrt. Dann bist du dran.|Tap for Yazan’s turn. Then drive it back."));
    icon(4,50,64,24);let backTrip=false;const car=icon(3,32,76,13,()=>{sound('tap');fly(car,backTrip?32:68,76,()=>{if(backTrip){car.disabled=true;done('لعبنا بالتناوب.|Wir haben uns abgewechselt.|We took turns.')}else{hint.textContent=t((window.HUDHUDPlayer.address("دورك الآن! المس السيارة.","دورك الآن! المسي السيارة.")+"|Jetzt du! Tippe aufs Auto.|Your turn! Tap the car."));car.querySelector('.sprite').style.transform='scaleX(-1)';backTrip=true}},980)},'drive')
   }break;
  case 13:
   show(1,'باب مغلق|Eine geschlossene Tür|A closed door','يريد يزن رؤية غرفة أختي. بابها مغلق ولم تردّ.|Yazan möchte das Zimmer meiner Schwester sehen. Sie antwortet nicht.|Yazan wants to see my sister’s room. Her door is closed. She hasn’t answered.');
   
   choose('نبقى في المجلس ونحترم خصوصيّتها.|Wir bleiben hier und respektieren ihre Privatsphäre.|Stay here and respect her privacy.','أفتح له لأنّه ضيف.|Ich öffne, weil er Gast ist.|Open it because he’s our guest.','أرحّب بضيفي وأحفظ خصوصيّة أهلي.|Ich achte auf alle.|I can be kind to everyone.','لم تأذن لنا بالدخول.|Sie hat uns nicht hereingebeten.|She hasn’t invited us in.');break;
  case 14:{
   show(3,'نرتّب معاً|Wir räumen auf|Tidy up together',(window.HUDHUDPlayer.address("المس الغرضين بأيّ ترتيب ليعودا إلى السلّة.","المسي الغرضين بأيّ ترتيب ليعودا إلى السلّة.")+"|Tippe beide Dinge an. Die Reihenfolge ist egal.|Tap both items in any order to put them away."));
   scene.classList.add('tidy49');
   const basket=el(scene,'div','toy-basket');
   basket.setAttribute('role','img');
   const describe=()=>basket.setAttribute('aria-label',t('السلة|Korb|Basket')+' · '+num(stored)+' / '+num(2));
   let stored=0;describe();
   (story?[7,9]:[3,4]).forEach((k,i)=>{
     const x=16+i*13,y=45+i*6;
     const toy=icon(k,56+i*27,62-i*19,20,()=>{
       toy.disabled=true;sound('tap');
       const end={left:x+'%',top:y+'%',width:'20%',height:'30%'};
       animate(toy,[{left:toy.style.left,top:toy.style.top,width:'20%',height:'30%'},end],460,()=>{
         toy.remove();
         const packed=icon(k,x,y,20);packed.classList.add('packed');
         packed.style.zIndex=String(2+i);
         stored++;describe();sound('place');
         if(stored===2)done('شكراً لمساعدتك يا يزن!|Danke fürs Helfen, Yazan!|Thanks for helping, Yazan!')
       })
     },'tidy'+i);
     toy.classList.add('loose')
   });break}
  case 15:{
   show(0,'إلى اللقاء|Bis bald|See you soon',(window.HUDHUDPlayer.address("المس عبارة الوداع لترافق الضيفين إلى الباب.","المسي عبارة الوداع لترافقي الضيفين إلى الباب.")+"|Tippe auf den Abschiedsgruß.|Tap the farewell to walk your guests to the door."));

   const bye=bubble('شكراً لزيارتكما، في أمان الله!|Danke für euren Besuch! Bis bald!|Thank you for coming! See you soon!',50,18,89,()=>{
    bye.remove();changeShot('arrival',3);
    wait(920,()=>done('قالت خالتي «جدّك يشتاق إليك».|„Opa vermisst dich“, sagt meine Tante.|“Grandpa misses you,” says Auntie.'))
   },'bye');break}
  case 16:{
   show(1,'ما صلة الرَّحِم؟|Was heißt Familienbande pflegen?|What does keeping in touch mean?',(window.HUDHUDPlayer.address("جدّي لم يستطع الحضور. المسه لتعرف كيف أصِلُ رَحِمي.","جدّي لم يستطع الحضور. المسيه لتعرفي كيف أصِلُ رَحِمي.")+"|Opa konnte nicht kommen. Tippe auf ihn.|Grandpa couldn’t come. Tap him to find out what we can do."));
   const g=relative(2,50,59,25,()=>{g.disabled=true;fly(g,78,59,()=>{caption('أسأل عن أقاربي، وأزورهم وأساعدهم حين أستطيع.|Ich frage nach meiner Familie, besuche sie und helfe, wenn ich kann.|I check on my relatives, visit and help when I can.',34,51,60);done('أبدأ أنا بالسؤال عنهم.|Ich kann mich zuerst melden.|I can reach out first.')})});break}
  case 17:{
   show(3,'مَن هو قريبي؟|Wer ist wer?|Who’s who?',(window.HUDHUDPlayer.address("المس أخت أمّي.","المسي أخت أمّي.")+"|Tippe auf die Schwester meiner Mutter.|Tap my mother’s sister."));
   const prompts=[(window.HUDHUDPlayer.address("المس أخت أمّي.","المسي أخت أمّي.")+"|Tippe auf die Schwester meiner Mutter.|Tap my mother’s sister."),'والآن والد أمّي.|Jetzt den Vater meiner Mutter.|Now my mother’s father.','ثم ابن خالتي.|Jetzt meinen Cousin.|Now my aunt’s son.'];
   let n=0;
   [1,2,0].forEach((i,j)=>{const a=relative(i,24+j*26,55,21,()=>{
    if(i!==[0,2,1][n]){tell(kin[i]);return}
    a.disabled=true;a.classList.add('checked');sound('place');feedback.textContent=t(kin[i]);
    if(++n===3)done('خالتي وجدّي ويزن من أقاربي.|Meine Tante, Opa und Yazan gehören zu meiner Familie.|Auntie, Grandpa and Yazan are my relatives.');else hint.textContent=t(prompts[n])
   })});break}
  case 18:{
   show(3,'كيف أطمئنّ على جدّي؟|Wie melde ich mich bei Opa?|How can I reach Grandpa?',(window.HUDHUDPlayer.address("مع أمّي، أختار مكالمة أو رسالة. المس الهاتف أو الظرف.","مع أمّي، أختار مكالمة أو رسالة. المسي الهاتف أو الظرف.")+"|Mama hilft mir. Tippe auf Telefon oder Brief.|Mum will help. Tap the phone or the envelope."));
   const options=[11,8].map((k,i)=>icon(k,39+i*23,60,21,()=>{letter=!!i;options.forEach(a=>a.disabled=true);options[1-i].remove();fly(options[i],50,60,next)},'contact'+i));break}
  case 19:
   if(letter){
    show(3,'رسالتي لجدّي|Ein Brief für Opa|A letter for Grandpa','زيّن الرسالة بنجمة أو زهرة.|Wähle einen Stern oder eine Blume.|Choose a star or flower.');
    icon(8,50,53,24);
    const picks=[9,10].map((k,i)=>icon(k,34+i*32,71,15,()=>{decoration=k;picks.forEach(a=>a.disabled=true);picks[1-i].remove();fly(picks[i],50,55,()=>done(story?'أخبره عن قصّتنا.|Ich erzähle von unserer Geschichte.|I’ll tell him about our story.':'أخبره عن الجسر.|Ich erzähle von der Brücke.|I’ll tell him about our bridge.'))},'seal'+i))
   }else{
    show(1,'أختار وقتاً مناسباً|Passt es gerade?|Is now a good time?',(window.HUDHUDPlayer.address("المس الهاتف لتسأل جدّي إن كان يستطيع التحدّث.","المسي الهاتف لتسألي جدّي إن كان يستطيع التحدّث.")+"|Tippe aufs Telefon und frage, ob Opa Zeit hat.|Tap the phone to ask if Grandpa can talk."));
    tap(11,50,61,24,'ring',a=>{a.remove();changeShot('family',2);bubble('الآن مناسب، كيف كان يومك؟|Ja! Wie war dein Tag?|Yes! How was your day?',42,20,78);done(story?'سأحكي له عن قصّتنا.|Ich erzähle von unserer Geschichte.|I’ll tell him about our story.':'سأحكي له عن الجسر.|Ich erzähle von der Brücke.|I’ll tell him about our bridge.')})
   }break;
  case 20:
   show(3,letter?'أكتب لجدّي|Ich schreibe Opa|Writing to Grandpa':'أحكي لجدّي|Ich erzähle Opa|Talking to Grandpa',(window.HUDHUDPlayer.address("ابدأ بالسلام، ثم اسأل عن جدّك، ثم شاركه خبرك.","ابدئي بالسلام، ثم اسألي عن جدّك، ثم شاركيه خبرك.")+"|Grüße Opa, frag nach ihm und erzähle dann von dir.|Greet Grandpa, ask how he is, then share your news."));
   icon(story?7:4,50,74,25);
   assemble(['السلام عليك يا جدّي!|Salam, Opa!|Salam, Grandpa!','كيف حالك؟|Wie geht es dir?|How are you?',story?'ألّفتُ قصّة مع يزن.|Yazan und ich haben eine Geschichte erfunden.|Yazan and I made up a story.':'بنيتُ جسراً مع يزن.|Yazan und ich haben eine Brücke gebaut.|Yazan and I built a bridge.'],letter?'أرسلت أمّي الرسالة. وبعد أيام وصل الردّ.|Mama schickt den Brief. Tage später kommt die Antwort.|Mum sent the letter. A few days later, a reply arrived.':'والآن أستمع إليه.|Jetzt höre ich zu.|Now I listen.');break;
  case 21:
   show(1,'أبادر بالخير|Ich mache den ersten Schritt|I reach out first','قال جدّي «أنا بخير، وقد اشتقت إليكم». ماذا أفعل بعد ذلك؟|Opa sagt „Mir geht es gut. Ihr fehlt mir.“ Was mache ich als Nächstes?|Grandpa says “I’m well. I miss you.” What can I do next?');
   
   choose('أتّفق مع أهلي على موعد يناسب جدّي لزيارته.|Wir planen einen Besuch, wenn es Opa passt.|Plan a visit with my family when it suits Grandpa.','أنتظر دائماً أن يتّصل هو أوّلاً.|Ich warte immer, bis er anruft.|Always wait for him to call first.','أهتمّ بأقاربي حتى لو لم يبدؤوا بالسؤال.|Auch ich kann den Kontakt halten.|I can keep in touch even when they don’t call first.','مَن يستطيع أن يبدأ أيضاً؟|Wer kann sich auch zuerst melden?|Who else can reach out first?');break;
  case 22:{
   show(1,'أكرمتُ ضيفي ووصلتُ رَحِمي|Für meine Familie da|Caring for my family','رحّبتُ بخالتي وشكرتُها، ولعبتُ مع يزن واطمأننتُ على جدّي.|Ich habe meine Tante begrüßt und ihr gedankt, mit Yazan gespielt und mich bei Opa gemeldet.|I welcomed and thanked Auntie, played with Yazan and checked on Grandpa.');
   [0,1,2].forEach((i)=>relative(i,23+27*i,56,24));
   if(!finished){finished=true;sound('reward');window.HUDHUDProgress?.mark('h23');onComplete?.()}
   mark(btn(tray,'main',L.exit,leave),'exit',L.exit);action('again','أجرّب اختيارات أخرى|Anders spielen|Try another path',()=>{step=0;letter=story=false;decoration=9;draw()});
   break}
  }
 }
 const checkpoint=HHPlace.get('h23',21);
 if(checkpoint?.at){
   step=checkpoint.at;
   const data=checkpoint.data||{};
   if(Object.hasOwn(data,"story"))story=data.story;if(Object.hasOwn(data,"letter"))letter=data.letter;if(Object.hasOwn(data,"decoration"))decoration=data.decoration;
   HHPlace.restart(d,lang,()=>{story=letter=false;decoration=9;busy=false;step=0;draw()});
 }
 draw();d.showModal()
}
window.HUDHUDGuests={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#welcome-family')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
