(()=>{
'use strict';
let active;
function open({lang='ar',character,muted=false,onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const L={title:t('أزور المريض وأعتني به|Ich besuche und helfe Kranken|I visit and care for the sick'),exit:t('غرفة الضيوف|Gästezimmer|Guest room'),next:t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"))};
 const sound=k=>{if(!muted)window.HUDHUDSfx?.play(k)};
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const d=active=el(document.body,'dialog');d.id='visitTrip';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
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
 let feedback,sticker=3,message=0,request=0;
 const names=['المناديل|Taschentücher|Tissues','الكتاب|Buch|Book','الظرف|Umschlag|Envelope','نجمة|Stern|Star','زهرة|Blume|Flower','الهاتف|Telefon|Phone'];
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
  scene=el(main,"div","fscene");scene.style.backgroundImage="url(assets/h22/visits.webp"+window.HHAssetQuery+")";
  scene.style.backgroundPosition=(i%2?'100%':'0%')+' '+(i%4>1?'100%':'0%');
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
 const messages=['اشتقنا إليك يا سامي!|Wir vermissen dich, Sami!|We miss you, Sami!','شفاك الله يا سامي!|Möge Allah dich heilen, Sami!|May Allah heal you, Sami!'];
 function note(s,x=50,y=61,w=62,cls=''){return layer(x,y,w,26,'note '+cls,null,t(s))}
 function card(){icon(sticker,50,35,19);note(messages[message])}
 function choose(ok,bad,msg,reason){
  const yes=()=>action('yes',ok,()=>done(msg)),no=()=>retry('no',bad,reason);
  if([1,8,16].includes(step)){no();yes()}else{yes();no()}
 }
 function tap(k,x,y,w,id,fn){
  const a=icon(k,x,y,w,()=>{a.disabled=true;sound('tap');animate(a,[{opacity:1},{opacity:.85},{opacity:1}],300,()=>fn(a))},id);return a
 }
 const chunks=['لَا بَأْسَ','طَهُورٌ','إِنْ شَاءَ اللَّهُ'];
 function draw(){
  HHPlace.put('h22',step,{sticker,message,request});
  main.replaceChildren();d.scrollTop=0;main.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,18))+' / '+num(18);
  bar.style.width=Math.min(100,(step+1)*100/18)+'%';
  chapter=step<2?'قبل الزيارة|Vor dem Besuch|Before the visit':step<6?'بطاقتي لسامي|Eine Karte für Sami|A card for Sami':step<9?'عند الباب|An der Tür|At the door':step<12?'كلمة تواسيه|Tröstende Worte|Words of comfort':step<16?'أنتبه لما يحتاجه|Was braucht Sami?|What does Sami need?':'أتركه يرتاح|Zeit für Ruhe|Time to rest';
  switch(step){
  case 0:
   show(1,'صديقي مريض|Mein Freund ist krank|My friend is ill',(window.HUDHUDPlayer.address("غاب سامي عن المدرسة. سأسأل أهله مع أمّي عن وقت مناسب للزيارة. المس الهاتف.","غاب سامي عن المدرسة. سأسأل أهله مع أمّي عن وقت مناسب للزيارة. المسي الهاتف.")+"|Sami fehlt in der Schule. Tippe auf das Telefon. Mama und ich fragen nach einem Besuch.|Sami missed school. Tap the phone to ask his family with Mum if we can visit."));
   tap(5,50,51,43,'call',()=>{bubble('سامي يحتاج إلى الراحة اليوم.|Sami braucht heute Ruhe.|Sami needs rest today.',50,19,88);done('سمعتُ جواب أهله.|Jetzt kenne ich die Antwort.|Now I know how he feels.')});break;
  case 1:
   show(3,'الراحة أولاً|Ruhe geht vor|Rest comes first','اشتقتُ إليه، لكنّه نائم. ماذا أفعل؟|Ich vermisse ihn, aber er schläft. Was nun?|I miss him, but he’s asleep. What can I do?');
   choose('أُعدّ له بطاقة يقرؤها لاحقاً.|Ich bastle eine Karte für später.|Make a card he can read later.','أطلب أن يوقظوه لأراه.|Ich lasse ihn wecken.|Ask them to wake him.','يمكنني إسعاده من بعيد.|Auch von zu Hause kann ich ihm Freude machen.|I can cheer him up from home.','كيف أُفرحه من دون إيقاظه؟|Wie kann er weiterschlafen?|How can I let him sleep?');break;
  case 2:{
   show(1,'أزيّن البطاقة|Meine Karte|Decorate the card',(window.HUDHUDPlayer.address("اختر ملصقاً لبطاقة سامي.","اختاري ملصقاً لبطاقة سامي.")+"|Wähle einen Aufkleber.|Pick a sticker for Sami."));
   const picks=[3,4].map((k,i)=>icon(k,34+i*32,55,26,()=>{
    sticker=k;picks.forEach(a=>a.disabled=true);picks[1-i].remove();fly(picks[i],50,40,()=>done('بقيت الكلمات!|Jetzt fehlen noch die Worte!|Now for the words!'))
   },'pick'+k));break}
  case 3:
   show(1,'ماذا أكتب؟|Was schreibe ich?|What shall I write?',(window.HUDHUDPlayer.address("اختر عبارة تظهر على البطاقة.","اختاري عبارة تظهر على البطاقة.")+"|Wähle einen Satz für deine Karte.|Choose a message for your card."));
   icon(sticker,50,35,19);
   messages.forEach((s,i)=>action('line'+i,s,()=>{message=i;note(s);done('يمكنه الردّ حين يشاء.|Er kann antworten, wenn er möchte.|He can reply when he wants.')}));break;
  case 4:
   show(1,'إلى صديقي|Für meinen Freund|For my friend',(window.HUDHUDPlayer.address("المس الظرف لإرسال البطاقة مع أمّي.","المسي الظرف لإرسال البطاقة مع أمّي.")+"|Tippe auf den Umschlag. Mama hilft beim Verschicken.|Tap the envelope to send the card with Mum."));
   card();tap(2,84,83,27,'post',b=>fly(b,50,53,()=>{animate(b,[{translate:'0px'},{translate:'0px -210px'}],600,()=>{b.remove();done('وصلت البطاقة. لا حاجة إلى اتصال آخر الآن.|Die Karte ist da. Ein weiterer Anruf kann warten.|The card arrived. No need to call again now.')})}));break;
  case 5:
   show(1,'في اليوم التالي|Am nächsten Tag|The next day',(window.HUDHUDPlayer.address("وصلتك رسالة من سامي. افتحها.","وصلتك رسالة من سامي. افتحيها.")+"|Eine Nachricht von Sami! Öffne sie.|A message from Sami! Open it."));
   tap(2,50,51,43,'open',b=>{b.remove();note('شكراً! هل تزورني قليلاً؟|Danke! Kommst du kurz vorbei?|Thanks! Can you visit for a little while?',50,50);done('اتّفقت أمي مع أهله على زيارة قصيرة.|Mama hat einen kurzen Besuch vereinbart.|Mum arranged a short visit with his family.')});break;
  case 6:{
   show(0,'وصلنا معاً|Wir sind da|We’ve arrived',(window.HUDHUDPlayer.address("المس حلقة الباب لتطرق برفق.","المسي حلقة الباب لتطرقي برفق.")+"|Tippe auf den Ring, um leise anzuklopfen.|Tap the door knocker gently."));
   const ring=layer(50,55,15,22,'knock','knock','',()=>{ring.disabled=true;sound('tap');animate(ring,[{scale:1},{scale:.72},{scale:1}],480,()=>{ring.remove();done('أنتظر عند الباب.|Ich warte an der Tür.|I wait at the door.')})});ring.setAttribute('aria-label',t('أطرق الباب|Anklopfen|Knock'));break}
  case 7:
   show(0,'أستأذن|Darf ich hinein?|May I come in?',(window.HUDHUDPlayer.address("سمعتُ «مَن بالباب؟». المس الفقاعة لتطلب الإذن.","سمعتُ «مَن بالباب؟». المسي الفقاعة لتطلبي الإذن.")+"|„Wer ist da?“ Tippe auf die Sprechblase.|“Who’s there?” Tap the bubble to ask permission."));
   {const b=bubble('السلام عليكم، جئنا لزيارة سامي. هل ندخل؟|Salam! Wir besuchen Sami. Dürfen wir rein?|Salam! We’re here to see Sami. May we come in?',50,50,85,()=>{b.disabled=true;b.textContent=t('وعليكم السلام، تفضّلوا.|Wa alaikum salam, kommt herein!|Wa alaykum assalam, come in!');done('الآن ندخل.|Jetzt dürfen wir hinein.|Now we can enter.')},'ask')}break;
  case 8:
   show(2,'أُسلّم بهدوء|Leise begrüßen|A quiet hello','قال سامي «ما زلتُ متعباً قليلاً».|Sami sagt „Ich bin noch etwas müde.“|Sami says “I’m still a little tired.”');
   choose('السلام عليك يا سامي، سُررتُ برؤيتك.|Salam, Sami! Schön, dich zu sehen.|Salam, Sami! It’s good to see you.','لماذا لم تردّ على رسالتي فوراً؟|Warum hast du nicht sofort geantwortet?|Why didn’t you reply right away?','أُفرحه بكلام طيّب.|Ich mache ihm keinen Vorwurf.|I didn’t blame him.','كان يحتاج إلى النوم.|Er brauchte Schlaf.|He needed sleep.');break;
  case 9:{
   show(2,'من هدي النبي ﷺ|Worte des Propheten ﷺ|The Prophet’s words ﷺ',(window.HUDHUDPlayer.address("رتّب الكلمات. ابدأ بـ «لا بأس».","رتّبي الكلمات. ابدئي بـ «لا بأس».")+"|Ordne die Worte. Beginne mit „Lā ba’s“.|Put the words in order. Start with “Lā ba’s”."));
   const b=note('…|…|…',50,17,93,'letters');b.classList.add('hh-sacred');b.dir='rtl';b.lang='ar';let n=0;
   for(const i of [1,2,0]){const a=action('part'+i,[chunks[i],...Array(2).fill(chunks[i]+' · '+['Lā ba’s','Ṭahūr','In shā’ Allāh'][i])].join('|'),()=>{
    if(n!==i){feedback.textContent=t('التالية|Als Nächstes|Next')+' · '+chunks[n];return}
    a.remove();feedback.textContent='';b.textContent=chunks.slice(0,++n).join('، ');if(n===3)done('أقولها برفق لأُطمئنه.|Ich sage es leise, um ihn zu trösten.|I say it gently to comfort him.')
   });a.dir='rtl';a.lang='ar'}break}
  case 10:
   show(2,'ماذا تعني «طَهور»؟|Was heißt „Ṭahūr“?|What does “Ṭahūr” mean?',(window.HUDHUDPlayer.address("المس الكلمة لتعرف معناها.","المسي الكلمة لتعرفي معناها.")+"|Tippe auf das Wort.|Tap the word to find out."));
   {const b=bubble('طَهُورٌ|طَهُورٌ · Ṭahūr|طَهُورٌ · Ṭahūr',32,25,53,()=>{b.disabled=true;b.textContent=t('نرجو أن يغفر الله لك ذنوبك بسبب هذا المرض.|Wir hoffen, dass Allah dir durch die Krankheit Sünden vergibt.|We hope Allah forgives your sins through this illness.');b.style.width='88%';b.style.left='50%';done('ندعو له بالخير والشفاء.|Wir bitten Allah um Heilung.|We ask Allah to heal him.')},'meaning')}break;
  case 11:
   show(2,'أسأله قبل أن أساعده|Erst fragen|Ask before helping',(window.HUDHUDPlayer.address("اختر سؤالاً واقرأ جواب سامي.","اختاري سؤالاً واقرئي جواب سامي.")+"|Wähle eine Frage und lies Samis Antwort.|Choose a question and read Sami’s reply."));
   for(const [i,s] of ['هل أقرّب لك شيئاً؟|Soll ich dir etwas reichen?|Can I bring you something?','هل تحبّ أن أقرأ لك؟|Soll ich dir vorlesen?|Would you like me to read to you?'].entries())action('offer'+i,s,()=>{
    request=i;bubble(i?'نعم، أحضر كتاب الطائرة الورقية.|Ja, das Buch mit dem Papierflieger bitte.|Yes, the paper plane book, please.':'المناديل، من فضلك.|Taschentücher, bitte.|Tissues, please.',48,16,84);done('سأتذكّر ما طلبه.|Ich merke mir seinen Wunsch.|I’ll remember what he asked for.')
   });break;
  case 12:{
   show(2,'ماذا طلب سامي؟|Was wollte Sami?|What did Sami ask for?',(window.HUDHUDPlayer.address("المس الغرض الذي طلبه.","المسي الغرض الذي طلبه.")+"|Tippe auf den gewünschten Gegenstand.|Tap the item he wanted."));
   const choices=[0,1,5].map((k,i)=>icon(k,16+i*25,74,24,()=>{
    if(k!==request)return tell(request?(window.HUDHUDPlayer.address("ابحث عن الطائرة البرتقالية.","ابحثي عن الطائرة البرتقالية.")+"|Suche den orangefarbenen Papierflieger.|Look for the orange paper plane."):'طلب علبة المناديل.|Er bat um Taschentücher.|He asked for tissues.');
    choices.forEach(a=>a.disabled=true);choices.forEach((a,j)=>{if(j!==i)a.remove()});fly(choices[i],20,69,()=>done(request?'وجدتُ الكتاب.|Da ist das Buch.|I found the book.':'وجدتُ المناديل.|Da sind die Taschentücher.|I found the tissues.'))
   },'item'+k));break}
  case 13:
   show(2,request?'نقرأ معاً|Wir lesen zusammen|Reading together':'أقرّب المناديل|In Reichweite|Within reach',request?(window.HUDHUDPlayer.address("اسحب الكتاب إلى الطاولة أو المسه واقرأ أول سطر.","اسحبي الكتاب إلى الطاولة أو المسيه واقرئي أول سطر.")+"|Zieh das Buch zum Tisch oder tippe darauf. Lies die erste Zeile.|Drag the book to the table or tap it. Read the first line."):(window.HUDHUDPlayer.address("اسحب العلبة إلى طرف الطاولة أو المسها.","اسحبي العلبة إلى طرف الطاولة أو المسيها.")+"|Zieh die Box an den Tischrand oder tippe sie an.|Drag the box to the table edge or tap it."));
   send(request,80,81,21,21,69,request?'«حلّقت طائرتي الورقية فوق الأزهار».|„Mein Papierflieger flog über die Blumen.“|“My paper plane flew over the flowers.”':'الآن يستطيع سامي الوصول إليها.|Jetzt kommt Sami gut heran.|Now Sami can reach them.');break;
  case 14:{
   show(2,'خصوصية صديقي|Samis Privatsphäre|Sami’s privacy','طلب زميل صورة لسامي وهو مريض. ماذا أفعل؟|Ein Kind aus der Klasse möchte ein Foto vom kranken Sami. Was tue ich?|A classmate wants a photo of Sami while he’s ill. What do I do?');
   icon(5,18,53,28);
   choose('أترك الهاتف وأقترح أن نرسل له سلامنا.|Wir schicken lieber Grüße.|Put the phone away and send greetings instead.','أصوّره دون أن ينتبه.|Ich fotografiere ihn heimlich.|Take a photo without telling him.','أحفظ خصوصيّته.|Seine Privatsphäre bleibt geschützt.|I respected his privacy.','هو يثق بي. هل أحتاج إلى صورة؟|Er vertraut mir. Brauche ich ein Foto?|He trusts me. Do I need a photo?');break}
  case 15:{
   show(2,'ألاحظ ما تغيّر|Was hat sich verändert?|What changed?',(window.HUDHUDPlayer.address("المس كلام سامي وانتبه لما يطلبه.","المسي كلام سامي وانتبهي لما يطلبه.")+"|Tippe auf Samis Worte. Was braucht er jetzt?|Tap Sami’s words. What does he need now?"));
   const b=bubble('تعبتُ. أريد أن أرتاح.|Ich bin müde. Ich möchte mich ausruhen.|I’m tired. I’d like to rest.',47,18,86,()=>{
    b.remove();scene.style.backgroundPosition='100% 100%';done(request?'أُغلق الكتاب. نكمل في يوم آخر.|Ich schließe das Buch. Wir lesen ein anderes Mal weiter.|I close the book. We’ll finish another day.':'أُخفّض صوتي وأستعدّ للخروج.|Ich werde leiser und mache mich zum Gehen bereit.|I lower my voice and get ready to leave.')
   },'rest');break}
  case 16:
   show(3,'وقت الوداع|Zeit zu gehen|Time to go','أيّ عبارة تريحه؟|Was tut ihm jetzt gut?|What would help him rest?');
   choose('شفاك الله يا سامي. أراك بخير.|Möge Allah dich heilen, Sami. Bis bald!|May Allah heal you, Sami. See you soon!','انتظر، بقيت عندي أسئلة كثيرة!|Warte, ich habe noch so viele Fragen!|Wait, I still have lots of questions!','خرجتُ بهدوء مع أمّي.|Mama und ich gehen leise hinaus.|Mum and I leave quietly.','طلب أن يرتاح الآن.|Er möchte jetzt Ruhe.|He asked to rest now.');break;
  case 17:
   show(1,'بعد الزيارة|Nach dem Besuch|After the visit',(window.HUDHUDPlayer.address("قالت المعلّمة إنّ سامياً يريد القصة التي فاتته. أرسلها إليه مع أمّي.","قالت المعلّمة إنّ سامياً يريد القصة التي فاتته. أرسليها إليه مع أمّي.")+"|Sami möchte laut seiner Lehrerin die verpasste Geschichte lesen. Schick sie mit Mama.|His teacher says Sami wants the story he missed. Send it with Mum."));
   icon(2,72,54,32);send(1,26,54,26,72,54,()=>{bubble('شكراً! سأقرؤها حين أرتاح.|Danke! Ich lese sie später.|Thanks! I’ll read it after I rest.',50,21,84);done('أستطيع مساعدته حتى بعد الزيارة.|Auch nach dem Besuch kann ich helfen.|I can help after the visit too.')});break;
  case 18:{
   show(1,'راعيتُ راحة صديقي|Ich habe auf Sami geachtet|I cared for Sami','سألتُ قبل الزيارة، وأصغيتُ إليه، وتركتُه يرتاح.|Ich habe vorher gefragt, zugehört und Sami ruhen lassen.|I asked first, listened and let Sami rest.');card();
   mark(btn(tray,'main',L.exit,leave),'exit',L.exit);action('again','أصنع بطاقة أخرى|Neue Karte gestalten|Make another card',()=>{step=request=message=0;sticker=3;draw()});
   if(!finished){finished=true;sound('reward');window.HUDHUDProgress?.mark('h22');onComplete?.()}break}
  }
 }
 const checkpoint=HHPlace.get('h22',17);
 if(checkpoint?.at){
   step=checkpoint.at;
   const data=checkpoint.data||{};
   if(Object.hasOwn(data,"sticker"))sticker=data.sticker;if(Object.hasOwn(data,"message"))message=data.message;if(Object.hasOwn(data,"request"))request=data.request;
   HHPlace.restart(d,lang,()=>{sticker=3;message=request=0;busy=false;step=0;draw()});
 }
 draw();d.showModal()
}
window.HUDHUDVisit={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#visit-sami')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
