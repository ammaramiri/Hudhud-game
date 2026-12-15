(()=>{
'use strict';
let active;
function open({lang='ar',character,muted=false,onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const L={title:t('أتحمّل مسؤوليتي|Ich übernehme Verantwortung|I take responsibility'),exit:t('غرفة الأسرة|Familienzimmer|Family room'),next:t('أكمل|Weiter|Continue')};
 const sound=k=>{if(!muted)window.HUDHUDSfx?.play(k)};
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const d=active=el(document.body,'dialog');d.id='taskTrip';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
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
 let feedback,order=[],plan=0;
 const names=['الريحان|Basilikum|Basil','نبتتي|Meine Pflanze|My plant','المرشّة|Gießkanne|Watering can','الكرة|Ball|Ball','الكتاب|Buch|Book','الحقيبة|Rucksack|Backpack'];
 const mark=(b,id,label)=>{b.setAttribute('data-action',id);b.setAttribute('aria-label',label);return b};
 const next=()=>{step++;draw()};
 const tell=s=>{feedback.textContent=t(s)};
 const action=(id,s,fn,cls='')=>mark(btn(tray,cls,t(s),()=>{sound('tap');fn()}),id,t(s));
 const retry=(id,s,msg)=>action(id,s,()=>tell(msg));
 function done(msg){
  sound('place');tray.replaceChildren();if(msg){const out=el(tray,'div','feedback',t(msg));out.setAttribute('role','status')}
  mark(btn(tray,'main',L.next,next),'next',L.next)
 }
 function show(i,title,line){
  el(main,'div','chapter',t(chapter));
  el(main,'h2','',t(title));hint=el(main,'div','fhint',t(line));hint.setAttribute('role','status');
  scene=el(main,"div","fscene");scene.style.backgroundImage="url(assets/h21/home.webp)";
  scene.style.backgroundPosition=(i%2?'100%':'0%')+' '+(i%4>1?'100%':'0%');
  tray=el(main,'div','ftray');feedback=el(tray,'div','feedback');feedback.setAttribute('role','status')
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
  const a=el(b,'span','sprite');a.style.backgroundPosition=(k%3*50)+'% '+(k<3?'0%':'100%');return b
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
  const sprite=b.querySelector('.sprite');
  if(k===3){sprite.style.width=sprite.style.height='68%';z.style.borderRadius='50%'}
  if(k===4){z.style.width='11%';z.style.height='16.5%';sprite.style.width=sprite.style.height='76%'}
  function finish(){
   if(b.disabled||busy)return;
   b.disabled=true;z.remove();
   const land=()=>{if(typeof msg==='function'){b.remove();msg()}else done(msg)};
   if(k!==3&&k!==4)return fly(b,u,v,land);
   const from=parseFloat(b.style.left),top=parseFloat(b.style.top),end={left:u+'%',top:v+'%'};
   const middle={left:(from+u)/2+'%',top:((top+v)/2-(k===4?8:1.6))+'%'};
   const pose=k===4?{scale:.68,rotate:'-8deg'}:{rotate:(u>from?1:-1)*Math.abs(u-from)*30+'deg'};
   if(!reduced)sprite.animate([{scale:1,rotate:'0deg'},pose],{duration:610,easing:'ease-in-out'});
   animate(b,[{left:b.style.left,top:b.style.top},middle,end],610,()=>{
    Object.assign(b.style,end);Object.assign(sprite.style,pose);
    if(k===4)b.style.zIndex=0;
    land()
   })
  }
  b.onclick=e=>{if(skip&&e?.detail){skip=false;return}if(d.open)finish()};
  b.onpointerdown=e=>{if(b.disabled||busy||!e.isPrimary||e.button!==0)return;drag=e;skip=false;b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{if(!drag||e.pointerId!==drag.pointerId)return;const r=scene.getBoundingClientRect();
   if(Math.hypot(e.clientX-drag.clientX,e.clientY-drag.clientY)>5){skip=true;place(b,(e.clientX-r.left)*100/r.width,(e.clientY-r.top)*100/r.height,w,w*1.5)}
  };
  b.onpointerup=b.onpointercancel=e=>{
   if(!drag||e.pointerId!==drag.pointerId)return;drag=null;if(!skip)return;
   const r=z.getBoundingClientRect();
   if(e.type==='pointerup'&&e.clientX>=r.left-14&&e.clientX<=r.right+14&&e.clientY>=r.top-14&&e.clientY<=r.bottom+14)finish();
   else{place(b,x,y,w,w*1.5);tell('قرّب الغرض من العلامة أو المسه.|Zieh es zum Ziel oder tippe darauf.|Drag it closer or tap it.')}
  }
 }
 let chapter;
 function person(n,x=74){
  const a=layer(x,59,25,75,'person',null,'');a.style.backgroundPosition=n*50+'% 0%'
 }
 function ask(a,b,msg,tryAgain){
  const yes=()=>action('yes',a,()=>done(msg)),no=()=>retry('no',b,tryAgain);
  if(step%2){no();yes()}else{yes();no()}
 }
 function checklist(ids,success){
  let n=0;
  ids.forEach((k,i)=>{
   const a=icon(k,step===0?39+i*23:29+i*24,50,21,()=>{
    if(a.disabled)return;
    if(k===3&&n<2)return tell('وعدان قبل اللعب. المس النبتة والكتاب بأي ترتيب.|Erst beide Aufgaben. Tippe auf Pflanze und Buch.|Tap the plant and book in either order before playing.');
    a.disabled=true;a.classList.add('marked');el(a,'b','number',num(++n));sound('place');feedback.textContent='';
    if(step===1)order.push(k);
    if(n===ids.length)done(success)
   },'task'+k);a.classList.add('card')
  })
 }
 function draw(){
  main.replaceChildren();d.scrollTop=0;main.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,16))+' / '+num(16);
  bar.style.width=Math.min(100,(step+1)*100/16)+'%';
  let s=step;
  if(step>=2&&step<=7&&order[0]===4)s=step<5?step+3:step-3;
  chapter=s<2?'لوحة مهامي|Mein Plan|My plan':s<5?'نبتة جدّتي|Omas Pflanze|Grandma’s plant':s<8?'كتاب صديقي|Das geliehene Buch|The borrowed book':s===8?'وقت اللعب|Spielzeit|Playtime':s<11?'صباح الغد|Am nächsten Morgen|Next morning':s<14?'تغيّرت خطّتي|Ein neuer Plan|A change of plan':'ثمرة العناية|Was Pflege bewirkt|Care pays off';
  switch(s){
  case 0:
   show(2,'وعدان قبل اللعب|Zwei Versprechen|Two promises','وعدتُ جدّتي أن أفحص نبتتها، ووعدتُ سامياً أن أردّ له كتابه. المس الوعدين.|Ich habe versprochen, Omas Pflanze zu prüfen und Sami sein Buch zurückzugeben. Tippe auf beides.|I promised to check Grandma’s plant and return Sami’s book. Tap both.');
   person(0,83);person(1,16);checklist([0,4],'سأضع خطّة لأتذكّر.|Ich mache mir einen Plan.|I’ll make a plan to remember.');break;
  case 1:
   show(0,'ماذا أفعل أولاً؟|Was zuerst?|What comes first?','المس الصور بالترتيب الذي تريده. اللعب بعد الوعدين.|Tippe in deiner Reihenfolge. Spielen kommt zuletzt.|Tap in your own order. Play comes last.');
   checklist([4,3,0],'سأتبع الترتيب الذي اخترتُه.|Ich halte mich an meinen Plan.|I’ll follow my plan.');break;
  case 2:{
   show(1,'هل تحتاج إلى الماء؟|Braucht sie Wasser?|Does it need water?','قالت جدّتي إنّني أسقيها إذا جفّت التربة. المس التراب.|Oma sagt, ich soll nur bei trockener Erde gießen. Tippe auf die Erde.|Grandma said to water only if the soil is dry. Touch the soil.');
   icon(0,50,50,64);
   const soil=layer(50,42,38,19,'zone','soil','',()=>{soil.remove();bubble('التربة جافّة|Die Erde ist trocken|The soil is dry',50,14);done('أحتاج إلى قليل من الماء.|Ich brauche etwas Wasser.|I need a little water.')});soil.setAttribute('aria-label',t('أفحص التربة|Erde prüfen|Check soil'));break}
  case 3:{
   show(1,'أسقي برفق|Vorsichtig gießen|Water gently','المس المرشّة لتسقي النبتة قليلاً.|Tippe auf die Kanne für etwas Wasser.|Tap the can to pour a little water.');
   icon(0,31,61,44);
   const can=icon(2,79,64,32,()=>{
    can.disabled=true;fly(can,54,24,()=>{
     can.querySelector('.sprite').style.rotate='-22deg';
     const stream=layer(41,42,1.4,28,'pour',null,'');
     wait(1050,()=>{stream.remove();can.querySelector('.sprite').style.rotate='0deg';layer(31,56,24,7,'wet',null,'');fly(can,79,64,()=>done('ابتلّت التربة. أتوقّف الآن.|Die Erde ist feucht. Jetzt höre ich auf.|The soil is damp. I’ll stop now.'))})
    })
   },'water');break}
  case 4:
   show(1,'أعيد ما استخدمتُه|Zurück an den Platz|Put it back','اسحب المرشّة إلى مكانها أو المسها.|Ziehe die Kanne an ihren Platz oder tippe sie an.|Drag the can back to its spot or tap it.');
   icon(0,48,53,35);send(2,18,70,26,82,70,'غداً أفحص التربة من جديد.|Morgen prüfe ich die Erde wieder.|I’ll check the soil again tomorrow.');break;
  case 5:{
   show(2,'أين كتاب سامي؟|Wo ist Samis Buch?|Where is Sami’s book?','أين وضعتُ الكتاب بعد القراءة؟ فتّش في المشهد.|Wo ist das Buch? Suche im Zimmer.|Where did I put the book? Search the room.');
   icon(3,24,74,16,()=>tell('جرّب الحقيبة.|Schau im Rucksack nach.|Try the backpack.'),'ball');
   const bag=icon(5,68,65,41,()=>{bag.disabled=true;fly(bag,79,65,()=>{icon(4,45,63,21);done('وجدتُه! أتأكّد أنّه سليم.|Da ist es! Ich prüfe, ob es heil ist.|Found it! I’ll check it for damage.')})},'bag');break}
  case 6:
   show(2,'الكتاب أمانة|Das Buch ist geliehen|A book in my care','الكتاب سليم. طلب أخي أن يأخذه إلى المدرسة.|Das Buch ist heil. Mein Bruder möchte es zur Schule mitnehmen.|The book is fine. My brother wants to take it to school.');
   person(2);icon(4,29,69,20);
   ask('أردّه لسامي، وأخي يسأله.|Ich gebe es zurück. Mein Bruder fragt Sami.|I’ll return it and my brother can ask Sami.','أعطيه لأخي دون إذن.|Ich gebe es ihm einfach.|I’ll lend it without asking.','سامي يقرّر لمن يُعير كتابه.|Sami entscheidet, wer es ausleiht.|Sami decides who can borrow his book.','من صاحب الكتاب؟|Wem gehört das Buch?|Whose book is it?');break;
  case 7:
   show(3,'جاء سامي|Sami ist da|Sami is here','أوصل الكتاب إلى صاحبه بالسحب أو اللمس.|Ziehe das Buch zu Sami oder tippe es an.|Drag the book to Sami or tap it.');
   person(1);scene.querySelector('.person').style.zIndex=1;send(4,21,65,21,64.7,70,'قال سامي «شكراً! أحتاجه اليوم».|Sami sagt „Danke! Ich brauche es heute.“|Sami says “Thanks! I need it today.”');break;
  case 8:{
   show(2,'حان وقت اللعب|Jetzt spielen wir|Time to play','مرّر الكرة بينك وبين سامي ثلاث مرّات. المسها أو اسحبها.|Spiele den Ball dreimal hin und her. Tippe oder ziehe ihn.|Pass the ball back and forth three times. Tap or drag it.');
   person(1);let turns=0;
   function kick(){const right=turns%2===0;
    send(3,right?18:60,82,17,right?60:18,82,()=>{if(turns===2)icon(3,60,82,11.56);sound('place');hint.textContent=num(++turns)+' / '+num(3);if(turns===3)done('وفيتُ بوعدَيّ، ولعبتُ أيضاً.|Beide Versprechen gehalten und Zeit zum Spielen!|I kept both promises and had time to play!');else kick()})}
   kick();break}
  case 9:{
   show(1,'يوم جديد|Ein neuer Tag|A new day','هل أسقيها اليوم أيضاً؟ افحص التربة أولاً.|Heute wieder gießen? Prüfe erst die Erde.|Water again today? Check the soil first.');
   icon(0,50,50,64);
   const soil=layer(50,42,38,19,'zone','soil','',()=>{soil.remove();layer(50,42,30,8,'wet',null,'');bubble('ما زالت رطبة|Noch feucht|Still damp',50,15);done('تذكّر ما قالت جدّتي.|Denk an Omas Rat.|Remember Grandma’s advice.')});soil.setAttribute('aria-label',t('أفحص التربة|Erde prüfen|Check soil'));break}
  case 10:
   show(1,'التربة رطبة|Feuchte Erde|Damp soil','ماذا تحتاج النبتة اليوم؟|Was braucht die Pflanze heute?|What does the plant need today?');
   icon(0,30,59,48);layer(30,54,26,8,'wet',null,'');icon(2,77,66,33);
   ask('أتركها وأفحصها غداً.|Ich prüfe morgen wieder.|I’ll check again tomorrow.','أسقيها مثل أمس.|Ich gieße wie gestern.|Water it like yesterday.','فحصتُها، وهذا يكفي اليوم.|Heute reicht es, nachzusehen.|Checking was enough today.','التربة رطبة بالفعل.|Die Erde ist schon feucht.|The soil is already damp.');break;
  case 11:
   show(3,'غداً سنخرج باكراً|Morgen geht es früh los|An early trip tomorrow','سأغيب طوال اليوم. كيف أتذكّر النبتة؟|Morgen bin ich den ganzen Tag weg. Was mache ich mit der Pflanze?|I’ll be away all day. How can I keep my promise?');
   person(2);icon(5,24,71,29);
   action('myself','أفحصها قبل الخروج.|Ich schaue vor der Abfahrt nach.|I’ll check before we leave.',()=>{plan=0;next()});
   action('help','أسأل أخي إن كان يستطيع مساعدتي.|Ich frage meinen Bruder, ob er helfen kann.|I’ll ask if my brother can help.',()=>{plan=1;next()});break;
  case 12:{
   show(0,plan?'رسالة لأخي|Für meinen Bruder|A note for my brother':'تذكير لنفسي|Zur Erinnerung|A reminder for me','رتّب الكلمات بدءاً بالوقت.|Beginne mit der Zeit. Ordne die Wörter.|Put the words in order. Start with the time.');
   const parts=[plan?'غداً|Morgen|Tomorrow,':'قبل الخروج|Vor der Abfahrt|Before leaving,',plan?'هل تفحص|prüfst du|can you check':'أفحص|prüfe ich|I’ll check',plan?'تربة الريحان؟|die Erde im Topf?|the soil?':'تربة الريحان.|die Erde im Topf.|the soil.'];
   let n=0;const line=bubble('…|…|…',53,47,70);
   for(const i of [2,0,1]){const b=action('part'+i,parts[i],()=>{if(i!==n)return tell('الوقت، ثم الفعل، ثم ماذا أفحص.|Wann? Was tun? Was prüfen?|When? What action? Check what?');feedback.textContent='';b.remove();line.textContent=parts.slice(0,++n).map(t).join(' ');if(n===3)done(plan?'أنتظر جوابه.|Ich warte auf seine Antwort.|I’ll wait for his answer.':'أضع التذكير عند الحقيبة.|Die Notiz kommt an den Rucksack.|I’ll put the reminder by my bag.')})}break}
  case 13:
   if(plan){
    show(2,'هل اتّفقنا؟|Abgemacht?|Do we have a plan?','المس الفقاعة لتقرأ جواب أخي.|Tippe auf die Blase für seine Antwort.|Tap the bubble to see his answer.');
    person(2,76);icon(0,23,68,31);
    const b=bubble('جواب أخي|Seine Antwort|His reply',40,23,62,()=>{b.disabled=true;b.textContent=t('نعم، سأفحصها صباحاً.|Ja, ich schaue morgens nach.|Yes, I’ll check in the morning.');done('اتّفقنا أن يسقيها إذا جفّت التربة.|Er gießt nur, wenn die Erde trocken ist.|He’ll water it only if the soil is dry.')},'reply')
   }else{
    show(3,'صباح الرحلة|Am Ausflugstag|Trip morning','رأيتُ التذكير. المس ما أفعله قبل أخذ الحقيبة.|Die Notiz! Was kommt vor dem Rucksack? Tippe darauf.|There’s my note! Tap what comes before the bag.');
    icon(5,72,65,35,()=>tell('بقي فحص النبتة.|Erst die Pflanze.|Check the plant first.'),'pack');
    const pot=icon(0,26,63,38,()=>{pot.disabled=true;done('فحصتُ التربة. ما زالت رطبة. الآن أخرج.|Die Erde ist noch feucht. Jetzt kann ich los.|The soil is still damp. Now I can leave.')},'check')
   }break;
  case 14:{
   show(1,'بعد أسابيع|Wochen später|Weeks later','واصلنا العناية بالريحان. المس النبتة لترى ما تغيّر.|Wir haben uns weiter gekümmert. Tippe auf die Pflanze.|We kept caring for the basil. Tap to see what changed.');
   const p=icon(0,50,62,38,()=>{p.disabled=true;animate(p,[{opacity:1},{opacity:0}],320,()=>{p.remove();const a=icon(1,50,51,58);animate(a,[{scale:.7,opacity:.2},{scale:1,opacity:1}],650,()=>done('كبرت أوراق الريحان!|Das Basilikum ist gewachsen!|The basil has grown!'))})},'grow');break}
  case 15:
   show(2,'عادت جدّتي|Oma ist wieder da|Grandma is back','أرِ جدّتي نبتتها. اسحبها إلى جانبها أو المسها.|Zeig Oma die Pflanze. Ziehe sie zu ihr oder tippe sie an.|Show Grandma her plant. Drag it beside her or tap it.');
   person(0);send(1,20,65,31,53,66,plan?'أخبرتُها كيف ساعدني أخي.|Ich erzähle ihr, wie mein Bruder half.|I told her how my brother helped.':'أخبرتُها كيف تذكّرتُها قبل الرحلة.|Ich erzähle ihr von meiner Notiz.|I told her how my note helped.');break;
  case 16:{
   show(0,'وفيتُ بوعدَيّ|Beide Versprechen gehalten|Both promises kept','أخطّط، وأفي بوعدي، وأطلب المساعدة عند الحاجة.|Ich plane, halte mein Wort und bitte bei Bedarf um Hilfe.|I make a plan, keep my word and ask for help when I need it.');
   order.forEach((k,i)=>{const a=icon(k===0?1:k,29+i*24,50,21);a.classList.add('card');el(a,'b','number',num(i+1))});
   mark(btn(tray,'main',L.exit,leave),'exit',L.exit);action('again','أجرّب خطّة أخرى|Anderer Plan|Try another plan',()=>{step=plan=0;order=[];draw()});
   const ref=el(main,'a','chapter',t('الوفاء بالعهد · الإسراء ٣٤|Versprechen halten · Al-Isrā 34|Keeping promises · Al-Isra 34'));ref.href='https://quran.com/17/34';ref.target='_blank';ref.rel='noopener noreferrer';
   if(!finished){finished=true;sound('reward');window.HUDHUDProgress?.mark('h21');onComplete?.()}break}
  }
 }
 draw();d.showModal()
}
window.HUDHUDTasks={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#my-tasks')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
