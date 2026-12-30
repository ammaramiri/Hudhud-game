(()=>{
'use strict';
let active;
function open({lang='ar',character,muted=false,onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const L={title:t('أحفظ لساني|Ich achte auf meine Worte|I watch my words'),exit:t('غرفة الأسرة|Familienzimmer|Family room'),next:t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"))};
 const sound=k=>{if(!muted)window.HUDHUDSfx?.play(k)};
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const d=active=el(document.body,'dialog');d.id='wordTrip';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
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
 let feedback,passed=false,adult=0,kind=0;
 const names=['الكتاب|Buch|Book','القلم|Stift|Pencil','الكرة|Ball|Ball','الظرف|Brief|Envelope','الهدية|Geschenk|Gift'];
 const chapters=['رحلة الكلمة|Wörter auf Reisen|Words travel','بين صديقين|Unter Freunden|Between friends','القلم المفقود|Der vermisste Stift|The missing pencil','في الملعب|Auf dem Platz|On the pitch','أسرار وأمان|Geheimnisse und Schutz|Secrets and safety','كلماتي بيدي|Meine Worte|My words'];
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
  el(main,'div','chapter',t(chapters[step<4?0:step<7?1:step<12?2:step<15?3:step<21?4:5]));
  el(main,'h2','',t(title));hint=el(main,'div','fhint',t(line));if(step>=22)hint.style.cssText='width:100%;max-width:28em;box-sizing:border-box;text-align:center;padding:0;justify-self:center;display:block';hint.setAttribute('role','status');
  scene=el(main,'div','fscene');scene.style.backgroundImage='url("assets/speech/'+(i<4?'talk':'trust')+'.webp")';
  scene.style.backgroundPosition=(i%2?'100%':'0%')+' '+(i%4>1?'100%':'0%');
  if([4,5,6].includes(step)){
   scene.style.backgroundImage='url("assets/speech/friends.webp")';
   scene.style.backgroundPosition=step===4?'0% 0%':step===5?'100% 100%':'100% 0%';
  }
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
  const b=layer(x,y,w,w*1.5,'parcel',id,'',fn);b.dataset.art=k;if(fn)b.setAttribute('aria-label',t(names[k]));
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
 function desk(frame){
  scene.style.backgroundImage='url("assets/room71/desk.webp")';
  scene.style.backgroundSize=['100% 285%','100% 321%','100% 302%'][frame];
  scene.style.backgroundPosition='50% '+['0%','51.35%','100%'][frame]
 }
 function exchange(last,msg){
   const frame=n=>{
     scene.style.backgroundImage='url("assets/room71/pass.webp?v=0.46.2")';
     scene.style.backgroundSize='304% 302%';
     scene.style.backgroundPosition=(kind?'87.25%':'12.75%')+' '+[.12,50,99.9][n]+'%';
   };
   frame(last?2:0);
   if(last)return;
   let start=null;
   const hit=layer(50,62,34,40,'offer71','move','',pass);
   hit.setAttribute('aria-label',t(kind?'أعطي مريم الكتاب|Mariam das Buch geben|Give Mariam the book':'أعطي أختي مريم النجمة|Meiner Schwester Mariam den Stern geben|Give my sister Mariam the star'));
   function pass(){
     if(busy||hit.disabled)return;
     hit.disabled=true;frame(1);sound('tap');
     wait(620,()=>{
       frame(2);hit.remove();
       hint.textContent=t(kind?'نقرأ الصفحة معاً.|Wir lesen zusammen.|We read together.':'أخذت أختي النجمة.|Meine Schwester hat den Stern bekommen.|My sister has the star.');
       scene.querySelector('.speech').remove();
       bubble(kind?'سأقرأ لك أولاً!|Ich lese dir zuerst vor!|I’ll read to you first!':'شكراً، سأتابع التدرّب!|Danke, ich übe weiter!|Thanks, I’ll keep practising!',54,14,84,null,'reply','right');
       done(msg)
     })
   }
   hit.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;start=e;hit.setPointerCapture(e.pointerId)};
   hit.onpointermove=e=>{if(start&&start.pointerId===e.pointerId&&e.clientX>start.clientX+5)frame(1)};
   hit.onpointerup=e=>{if(start&&e.pointerId===start.pointerId){start=null;pass()}};
   hit.onpointercancel=()=>{start=null;if(!hit.disabled)frame(0)}
 }
 function send(k,x,y,w,u,v,msg){
  const z=layer(u,v,w,w*1.5,'zone',null,'');
  let drag=null,skip=false;
  const b=icon(k,x,y,w,()=>{},'move');
  function finish(){if(b.disabled||busy)return;b.disabled=true;z.remove();fly(b,u,v,()=>done(msg))}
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
 function replace(b,msg,explain,x=52,y=25){
  b.disabled=true;animate(b,[{scale:1,opacity:1},{scale:.5,opacity:0}],260,()=>{b.remove();bubble(msg,x,y,83,null,'','right');done(explain)})
 }
 function relay(words,after){
  const b=bubble(words,33,21,61,null,'','warm');
  fly(b,67,25,()=>{sound('turn');after(b)},760)
 }
 function phrase(parts,msg){
  const live=bubble('…|…|…',50,step===19?19:22,89);let n=0;
  [1,2,0].forEach(i=>{
   const b=action('part'+i,parts[i],()=>{
    if(n!==i){tell((window.HUDHUDPlayer.address("جرّب بداية أخرى للجملة.","جرّبي بداية أخرى للجملة.")+"|Welcher Teil kommt jetzt?|Which part comes next?"));return}
    feedback.textContent='';b.remove();live.textContent=parts.slice(0,++n).map(t).join(' ');
    if(n===3){
     if(step===6){
      scene.style.backgroundPosition='0% 100%';
      if(!reduced)live.animate([{opacity:.25},{opacity:1}],{duration:420});
     }
     done(msg)
    }
   })
  })
 }
 function draw(){
  HHPlace.put('guardSpeech',step,{passed,adult,kind});
  main.replaceChildren();d.scrollTop=0;main.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,24))+' / '+num(24);
  bar.style.width=Math.min(100,(step+1)*100/24)+'%';
  switch(step){
   case 0:{
    show(0,'إلى أين تذهب الكلمة؟|Wohin geht das Wort?|Where do words go?',(window.HUDHUDPlayer.address("قالت أختي مريم شيئاً عن سامر الغائب. المس الفقاعة.","قالت أختي مريم شيئاً عن سامر الغائب. المسي الفقاعة.")+"|Meine Schwester Mariam spricht über Samir. Er ist nicht da. Tippe auf die Blase.|My sister Mariam talks about Samir while he’s away. Tap the bubble."));
    const b=bubble('سامر يقرأ ببطء.|Samir liest langsam.|Samir reads slowly.',63,23,65,()=>{b.disabled=true;fly(b,36,23,()=>done('سمعتُها الآن. سامر يكره أن نتكلّم عنه هكذا.|Jetzt weiß ich es. Samir mag es nicht, wenn wir so über ihn reden.|Now I’ve heard it. Samir dislikes us talking about him this way.'))},'hear','right');break}
   case 1:{
    show(0,'هل أنقلها؟|Weitersagen?|Pass it on?','الكلام صحيح، لكن سامر يكره ذكره. ماذا أفعل؟|Es stimmt, aber es verletzt Samir. Was tue ich?|It’s true, but it hurts Samir. What do I do?');
    const b=bubble('سامر يقرأ ببطء.|Samir liest langsam.|Samir reads slowly.',40,25,70);
    action('pass','أقولها لصديق آخر.|Ich erzähle es weiter.|I tell another friend.',()=>{passed=true;tray.replaceChildren();fly(b,64,23,()=>{
     bubble('وسأخبر غيري!|Ich sag’s weiter!|I’ll tell someone else!',35,69,62,null,'','warm');
     done('انتشر الكلام. أستطيع أن أوقفه وأُصلح ما قلت.|Es spricht sich herum. Ich kann es noch stoppen.|The words spread. I can still put things right.')
    })});
    action('stop','أوقف الكلام هنا.|Ich behalte es für mich.|I stop it here.',()=>{passed=false;replace(b,'لن نتحدث عنه هكذا.|Reden wir nicht so über ihn.|Let’s not talk about him like that.','توقفت الكلمة عندي.|Bei mir endet es.|The words stopped with me.')});break}
   case 2:{
    show(1,'هذه غِيبة|Über andere herziehen|Backbiting','أذكر غائباً بما يكره، ولو كان صحيحاً. كيف أُصلح الموقف؟|Ich sage hinter seinem Rücken etwas Verletzendes, obwohl es stimmt. Was hilft?|I say something hurtful behind his back, even though it’s true. What helps?');
    const b=bubble(passed?'سمعها غيري.|Andere haben es gehört.|Others heard me.':'لم أنقلها.|Ich habe es nicht weitererzählt.|I didn’t pass it on.');
    const line=passed?'أخطأتُ، لا تنقلوا كلامي.|Das war falsch von mir. Bitte nicht weitererzählen.|I was wrong. Please don’t repeat it.':'لنتحدّث عن قصّتنا المفضّلة.|Reden wir über unser Lieblingsbuch.|Let’s talk about our favorite story.';
    action('repair',line,()=>replace(b,line,'أحفظ كرامة سامر.|Ich respektiere Samir.|I show respect for Samir.'));
    retry('true','أكرّرها لأنها صحيحة.|Es stimmt, also wiederhole ich es.|It’s true, so I repeat it.','صدق الكلام لا يمنع أن يكون غِيبة.|Auch Wahres kann verletzen.|Even true words can hurt.');break}
   case 3:
    show(1,'كلمة طيّبة|Ein gutes Wort|A kind word',(window.HUDHUDPlayer.address("جاء سامر. اسحب الكتاب إلى العلامة أو المسه.","جاء سامر. اسحبي الكتاب إلى العلامة أو المسيه.")+"|Samir ist da. Zieh das Buch zum Ziel oder tippe darauf.|Samir is here. Drag the book to the mark or tap it."));
    bubble('هل نقرأ معاً يا سامر؟|Lesen wir zusammen, Samir?|Shall we read together, Samir?');desk(0);scene.classList.add('reading71');send(0,26,60,21,72,60,'فرح سامر بالدعوة. الكلمة الطيّبة صدقة.|Samir freut sich. Ein gutes Wort ist eine gute Spende.|Samir likes the invitation. A kind word is charity.');break;
   case 4:{
    show(2,'ماذا قال عمر؟|Was sagte Omar?|What did Omar say?',(window.HUDHUDPlayer.address("المس كلام عمر لتعرف بقيّة الجملة.","المسي كلام عمر لتعرفي بقيّة الجملة.")+"|Tippe auf Omars Worte für den ganzen Satz.|Tap Omar’s words to hear the rest."));
    const b=bubble('لا أريد اللعب مع ليث…|Ich will nicht mit Laith spielen …|I don’t want to play with Laith…',50,26,84,()=>{b.disabled=true;b.textContent=t('…الآن، لأنني متعب. سألعب معه غداً.|… jetzt, weil ich müde bin. Morgen spiele ich mit ihm.|…right now because I’m tired. I’ll play with him tomorrow.');done('لو نقلتُ نصف الجملة لتغيّر المعنى.|Der halbe Satz klingt ganz anders.|Half the sentence changes the meaning.')},'more');break}
   case 5:{
    show(0,'أمنع النميمة|Keinen Streit säen|Don’t stir up trouble','قال صديق «لننقل الكلام إلى ليث كي يتخاصما».|„Sag es Laith, damit sie streiten!“|“Tell Laith so they’ll fall out!”');
    relay('عمر لا يريد اللعب معك.|Omar will nicht mit dir spielen.|Omar won’t play with you.',b=>{
     const block=()=>replace(b,'لن أُوقع بينهما.|Ich stifte keinen Streit.|I won’t cause a fight.','نقل الكلام للإفساد بين الناس نميمة.|Wer absichtlich Worte weiterträgt, um Streit zu säen, stiftet Zwietracht.|Carrying words to cause a fight is tale-bearing.');
     action('block','أوقف الفقاعة.|Ich halte die Blase an.|Stop the bubble.',block);
     retry('spread','أوصلها إلى ليث.|Ich sage es Laith.|Tell Laith.','سيظنّ ليث أن عمر يرفضه. أعرف أنه متعب.|Laith könnte sich abgelehnt fühlen. Omar ist müde.|Laith might feel rejected. Omar is tired.')
    });break}
   case 6:
    show(2,'أجمع بينهما|Wieder zusammen|Bring friends together',(window.HUDHUDPlayer.address("رتّب الكلمات لتقترح حلاً.","رتّبي الكلمات لتقترحي حلاً.")+"|Ordne die Wörter für einen Vorschlag.|Put the words in order to suggest a plan."));
    phrase(['ما رأيكما|Wollen wir|Shall we','أن نلعب|morgen|play together','معاً غداً؟|zusammen spielen?|tomorrow?'],'اقترحتُ موعداً دون نقل الكلام.|Ich habe ein Spiel vorgeschlagen, ohne zu tratschen.|I suggested a game without passing on gossip.');break;
   case 7:{
    show(3,'أين قلمي؟|Wo ist mein Stift?|Where’s my pencil?','قلتُ لأصدقائي إنّ ليلى أخذت قلمي. لم أرها تأخذه. فتّش المقلمة.|Ich sagte, Laila hätte meinen Stift genommen. Ich sah es nicht. Schau ins Mäppchen.|I told friends Laila took my pencil. I didn’t see her take it. Check my case.');
    desk(1);
    const b=layer(72,59,43,43,'case71','find','',()=>{b.remove();desk(2);sound('tap');wait(320,()=>done('وجدته في مقلمتي! ليلى لم تأخذه.|Da ist er! Laila hat ihn nicht genommen.|It’s in my case! Laila didn’t take it.'))});b.setAttribute('aria-label',t('أفتح المقلمة|Mäppchen öffnen|Open pencil case'));break}
   case 8:{
    show(3,'هذا بُهتان|Falsch beschuldigt|A false accusation','نسبتُ إلى ليلى شيئاً لم تفعله. من يحتاج أن يسمع التصحيح؟|Ich habe Laila zu Unrecht beschuldigt. Wer muss die Wahrheit hören?|I blamed Laila for something she didn’t do. Who needs the correction?');desk(2);
    retry('quiet','أكتفي بإرجاع القلم.|Ich lege nur den Stift zurück.|I just put the pencil away.','ما زال أصدقائي يظنون أنها أخذته.|Meine Freunde glauben es noch.|My friends still believe the accusation.');
    action('correct','أصحّح كلامي أمام من سمعه.|Ich berichtige es vor allen, die es gehört haben.|I correct it with everyone who heard me.',next);break}
   case 9:{
    show(0,'أصحّح كلامي|Ich stelle es richtig|I put it right',(window.HUDHUDPlayer.address("المس الفقاعتين ليصل التصحيح إلى الصديقين.","المسي الفقاعتين ليصل التصحيح إلى الصديقين.")+"|Tippe auf beide Blasen, damit beide die Wahrheit erfahren.|Tap both bubbles so both friends hear the truth."));
    let n=0;[24,76].forEach((x,i)=>{const b=bubble('أخبره|Erklären|Explain',x,22,43,()=>{b.disabled=true;b.textContent=t('ليلى لم تأخذه.|Laila war es nicht.|Laila didn’t take it.');sound('place');if(++n===2)done('وأقول لليلى «أعتذر، اتهمتُك دون دليل».|„Laila, es tut mir leid. Ich hatte keinen Beweis.“|“Laila, I’m sorry I blamed you without proof.”')},'friend'+i,i?'right':'')});break}
   case 10:
    show(3,'هل أقول الحقيقة؟|Sage ich die Wahrheit?|Do I tell the truth?','استعرتُ قلماً بإذن أختي ونسيتُ إرجاعه. سألتني عنه.|Ich durfte ihren Stift leihen und habe ihn noch. Meine Schwester fragt danach.|I borrowed my sister’s pencil with permission. I forgot to return it. She asks for it.');icon(1,35,54,22);
    action('honest','نعم، هو معي. نسيتُ إرجاعه.|Ja, ich habe ihn noch. Ich habe es vergessen.|Yes, I still have it. I forgot to give it back.',next);
    retry('lie','أقول إنني أعدته وأنا أعلم أنه معي.|Ich sage, ich hätte ihn schon zurückgegeben.|I say I already returned it.','هذا كذب. أقول شيئاً أعرف أنه غير صحيح.|Das wäre gelogen. Ich weiß, dass es nicht stimmt.|That’s a lie. I know it isn’t true.');break;
   case 11:
    show(3,'أردّ الأمانة|Zurückgeben|I give it back','الكذب أن أقول ما أعرف أنه غير صحيح. قلتُ الصدق، والآن أُعيد القلم إلى مقلمتها.|Lügen heißt, bewusst etwas Falsches zu sagen. Ich war ehrlich. Zurück ins Mäppchen!|Lying means saying what I know is false. I told the truth. Return the pencil to her case.');
    send(1,35,54,22,89,68,'شكراً لأنك أعرتِني قلمك.|Danke, dass ich ihn leihen durfte.|Thank you for lending me your pencil.');break;
   case 12:{
    show(4,'ضاع الهدف|Knapp daneben|A missed goal','أخطأ زيد التسديدة. كيف أردّ؟|Zaid schießt daneben. Was sage ich?|Zaid misses the goal. What do I say?');
    const ball=icon(2,65,73,16);
    if(!reduced)ball.querySelector('.sprite').animate([{rotate:'0deg',scale:1},{rotate:'320deg',scale:.68}],{duration:550,fill:'forwards'});
    else ball.querySelector('.sprite').style.scale='.68';
    fly(ball,65,53,()=>{
     retry('laugh','أقلّد حركته ليضحك الآخرون.|Ich mache ihn nach, damit alle lachen.|I copy him so everyone laughs.','هذه سخرية. أضحك عليه وقد أجرحه.|So mache ich ihn lächerlich. Das kann wehtun.|That mocks him. It can hurt.');
     action('cheer','كِدْتَ تسجّل يا زيد! جرّب مرّة أخرى.|Fast ein Tor, Zaid! Versuch’s noch mal!|So close, Zaid! Try again!',()=>{bubble('شكراً لتشجيعك!|Danke fürs Anfeuern!|Thanks for cheering me on!');done('السخرية أن أجعل غيري موضع ضحك. اخترتُ التشجيع.|Statt ihn auszulachen, habe ich ihn ermutigt.|Mocking makes someone the joke. I encouraged him instead.')})
    });break}
   case 13:{
    show(4,'اسمي زيد|Ich heiße Zaid|My name is Zaid',(window.HUDHUDPlayer.address("قال «لا أحب لقب البطيء». المس اللقب لتغييره.","قال «لا أحب لقب البطيء». المسي اللقب لتغييره.")+"|„Ich mag den Namen Schnecke nicht.“ Tippe auf den Spitznamen.|“I don’t like being called Slowpoke.” Tap the nickname."));
    const b=bubble('يا بطيء!|Schnecke!|Slowpoke!',46,23,60,()=>replace(b,'يا زيد!|Zaid!|Zaid!','التنابز بالألقاب أن ننادي بعضنا بما نكره. أستخدم اسمه.|Ein verletzender Spitzname tut weh. Ich nehme seinen Namen.|Hurtful nicknames upset people. I use his name.'),'rename','warm');break}
   case 14:
    show(4,'أدعوه للعب|Ich lade ihn ein|I invite him',(window.HUDHUDPlayer.address("مرّر الكرة إلى زيد في اليمين بالسحب أو اللمس.","مرّري الكرة إلى زيد في اليمين بالسحب أو اللمس.")+"|Spiel Zaid rechts den Ball zu. Ziehen oder tippen.|Pass to Zaid on the right. Drag or tap."));bubble('دورك يا زيد!|Du bist dran, Zaid!|Your turn, Zaid!');
    send(2,41,76,16,65,73,'استعملتُ اسمه وأشركته في اللعب.|Ich habe ihn beim Namen genannt und mitspielen lassen.|I used his name and included him.');break;
   case 15:{
    show(5,'مفاجأة لجدّتي|Für Oma|A surprise for Grandma','سنعطي جدّتي هدية مساءً. طلبت أختي ألّا أخبرها الآن.|Oma bekommt heute Abend ein Geschenk. Es soll eine Überraschung sein.|We have a gift for Grandma tonight. My sister wants it to be a surprise.');
    icon(4,42,65,30);
    action('keep','أحفظ المفاجأة إلى المساء.|Ich warte bis heute Abend.|I keep the surprise until tonight.',next);
    retry('reveal','أخبر جدّتي الآن بكل شيء.|Ich verrate Oma jetzt alles.|I tell Grandma now.','هدية تفرحها وموعدها قريب. يمكن أن ننتظر.|Es ist eine schöne Überraschung. Wir können warten.|It’s a happy surprise. We can wait.');break}
   case 16:
    show(5,'حان وقت الهدية|Zeit für das Geschenk|Gift time',(window.HUDHUDPlayer.address("جاء المساء. ضع البطاقة بجانب الهدية.","جاء المساء. ضعي البطاقة بجانب الهدية.")+"|Es ist Abend. Leg die Karte zum Geschenk.|It’s evening. Put the card beside the gift."));
    send(3,26,69,24,64,68,'أحفظ خصوصية غيري. وإذا أقلقني سرّ، أطلب المساعدة.|Ich achte die Privatsphäre. Beunruhigt mich ein Geheimnis, hole ich Hilfe.|I respect privacy. If a secret worries me, I ask for help.');break;
   case 17:
    show(2,'هذا يؤذيني|Das tut mir weh|Someone hurts me','يدفعني طفل كل يوم ويقول «لا تخبر أحداً». ماذا أفعل؟|Ein Kind schubst mich täglich und sagt: „Sag es niemandem.“ Was tue ich?|A child pushes me every day and says, “Don’t tell anyone.” What can I do?');
    bubble('الأذى ليس ذنبي.|Ich bin nicht schuld.|It’s not my fault.',50,29,79);
    retry('silence','أسكت كي لا أكون نمّاماً.|Ich schweige, um nicht zu petzen.|I keep quiet so I won’t be a tattletale.','طلب الحماية ليس نميمة. أبتعد إلى مكان آمن وأخبر شخصاً كبيراً أثق به.|Hilfe holen ist kein Petzen. Ich gehe an einen sicheren Ort und sage es einer Vertrauensperson.|Asking for safety isn’t tattling. I get to a safe place and tell a trusted adult.');
    action('safe','أبتعد إلى مكان آمن وأطلب المساعدة.|Ich gehe an einen sicheren Ort und hole Hilfe.|I go somewhere safe and ask for help.',next);break;
   case 18:
    show(0,'مَن يستطيع مساعدتي؟|Wer kann helfen?|Who can help?','طلب الحماية ليس نميمة. أختار شخصاً كبيراً أثق به.|Hilfe holen ist kein Petzen. Ich wähle eine erwachsene Vertrauensperson.|Getting help isn’t tattling. I choose an adult I trust.');
    action('mother','أخبر أمي.|Ich erzähle es Mama.|I tell Mum.',()=>{adult=0;next()});
    action('teacher','أخبر معلّمتي.|Ich erzähle es meiner Lehrerin.|I tell my teacher.',()=>{adult=1;next()});
    action('trusted','أخبر شخصاً كبيراً آخر أثق به.|Ich sage es einer anderen erwachsenen Vertrauensperson.|I tell another adult I trust.',()=>{adult=2;next()});break;
   case 19:
    show([6,7,0][adult],'أطلب المساعدة|Ich bitte um Hilfe|I ask for help',(window.HUDHUDPlayer.address("رتّب الجملة. يمكنك طلب المساعدة بكلماتك.","رتّبي الجملة. يمكنك طلب المساعدة بكلماتك.")+"|Ordne das Beispiel. Du darfst auch eigene Worte nehmen.|Put the example in order. You can use your own words."));
    phrase(['أحتاج إلى مساعدة.|Ich brauche Hilfe.|I need help.','طفل يدفعني|Ein Kind schubst mich|A child pushes me','كل يوم.|jeden Tag.|every day.'],'أستطيع أيضاً أن أكتب أو أرسم ما حدث.|Ich kann es auch aufschreiben oder malen.|I can also write or draw what happened.');break;
   case 20:
    show(adult===1?6:7,'وإذا لم أجد المساعدة؟|Und wenn niemand hilft?|What if I still need help?','لم يساعدني أول شخص أخبرتُه. ما زال الأذى يحدث.|Die erste Person hat nicht geholfen. Es passiert noch immer.|The first person didn’t help. It’s still happening.');
    action('againHelp','أخبر شخصاً كبيراً آخر أثق به حتى أجد المساعدة.|Ich sage es weiteren Erwachsenen, denen ich vertraue, bis ich Hilfe bekomme.|I keep telling adults I trust until someone helps.',()=>{bubble('أنا أسمعك. سنطلب المساعدة معاً.|Ich höre dir zu. Wir holen Hilfe.|I hear you. We’ll get help together.',52,71,84);done('الأذى ليس ذنبي. أستمرّ في طلب الحماية.|Ich bin nicht schuld. Ich darf weiter Hilfe holen.|It isn’t my fault. I can keep asking for help.')});
    retry('giveup','أتوقّف عن إخبار أحد.|Ich sage nichts mehr.|I stop telling people.','أستحقّ أن أكون بأمان. أجرّب شخصاً آخر أثق به.|Ich verdiene Schutz. Ich vertraue mich jemand anderem an.|I deserve to be safe. I can tell another trusted adult.');break;
   case 21:{
    show(2,'متى أتكلّم؟|Wann sage ich etwas?|When do I speak up?','أختار لكل موقف ما يناسبه.|Was passt zu jeder Situation?|Choose what to do in each situation.');
    const samples=[
     ['أُخبر أصدقائي بعيب زميل غائب.|Ich erzähle etwas Peinliches über ein Kind, das nicht da ist.|I share something embarrassing about an absent classmate.',0,'أحفظ كرامته.|Ich respektiere ihn.|I respect his dignity.'],
     ['صديقي يخاف لأنّ أحداً يؤذيه.|Mein Freund hat Angst, weil ihm jemand wehtut.|A friend is afraid because someone hurts him.',1,'أطلب له الحماية.|Ich hole Hilfe.|I get help for him.'],
     ['شخص يطلب منّي كتمان سرّ يخيفني.|Jemand verlangt, dass ich ein beängstigendes Geheimnis behalte.|Someone wants me to keep a secret that scares me.',1,'الخوف سبب كافٍ لطلب المساعدة.|Ich darf über meine Angst sprechen.|I can tell someone when I feel afraid.'],
     ['أكشف هدية الغد قبل موعدها.|Ich verrate die Überraschung von morgen.|I reveal tomorrow’s surprise gift.',0,'أحفظ المفاجأة السارّة.|Ich bewahre die Überraschung.|I keep a happy surprise.']
    ];
    let i=0;const b=bubble(samples[0][0],50,38,86),progress=el(main,'div','scroll');
    const marks=samples.map(()=>{const a=el(progress,'span');a.style.opacity=.15;return a});
    const pick=v=>{const [,correct,why]=samples[i];if(v!==correct){tell(why);return}
     marks[i].style.opacity=1;sound('place');i++;
     if(i===samples.length){b.textContent=t('أحمي نفسي وغيري.|Ich schütze mich und andere.|I protect myself and others.');done('أُوقف الكلام المؤذي، وأتكلّم عندما نحتاج إلى حماية.|Ich stoppe Gerede und hole Hilfe bei Gefahr.|I stop gossip and speak up when someone needs safety.');return}
     feedback.textContent='';b.textContent=t(samples[i][0]);if(!reduced)b.animate([{opacity:.3},{opacity:1}],{duration:270})
    };
    action('private','لا أنشر الكلام.|Ich erzähle es nicht weiter.|I don’t spread it.',()=>pick(0));
    action('help','أخبر شخصاً كبيراً أثق به.|Ich hole Hilfe bei einer Vertrauensperson.|I tell an adult I trust.',()=>pick(1));break}
   case 22:{
    show(0,'أُنصت أولاً|Erst zuhören|Listen first',(window.HUDHUDPlayer.address("بدأت أختي الصغيرة مريم تتكلّم. المس الفقاعة لتسمعها إلى النهاية.","بدأت أختي الصغيرة مريم تتكلّم. المسي الفقاعة لتسمعيها إلى النهاية.")+"|Meine kleine Schwester Mariam erzählt etwas. Tippe auf die Blase und lass sie ausreden.|My little sister Mariam is speaking. Tap the bubble and let her finish."));
    const b=bubble('اليوم…|Heute …|Today…',62,23,68,()=>{
     b.disabled=true;b.textContent=t('قرأتُ اليوم صفحة كاملة بمفردي!|Heute habe ich eine ganze Seite allein gelesen!|Today I read a whole page by myself!');
     action('effort','ما شاء الله، أعجبني اجتهادك!|Maschallah, du hast dir viel Mühe gegeben!|MashaAllah, you worked so hard!',()=>{kind=0;next()});
     action('read','لنقرأ الصفحة التالية معاً.|Lesen wir die nächste Seite zusammen!|Let’s read the next page together!',()=>{kind=1;next()})
    },'listen','right');break}
   case 23:
    show(0,'أثر كلمتي|Was meine Worte bewirken|What my words can do',kind?(window.HUDHUDPlayer.address("المس الكتاب لتقرأ مع أختك مريم.","المسي الكتاب لتقرئي مع أختك مريم.")+"|Tippe auf das Buch, um mit deiner Schwester Mariam zu lesen.|Tap the book to read with your sister Mariam."):(window.HUDHUDPlayer.address("المس النجمة الذهبية لتقدّمها لأختك مريم.","المسي النجمة الذهبية لتقدّميها لأختك مريم.")+"|Tippe auf den goldenen Stern, um ihn deiner Schwester Mariam zu geben.|Tap the golden star to give it to your sister Mariam."));
    bubble(kind?'لنقرأ معاً!|Lesen wir zusammen!|Let’s read together!':'ما شاء الله، أعجبني اجتهادك!|Maschallah, du hast fleißig geübt!|MashaAllah, you worked so hard!',50,13,91);
    exchange(false,'الكلمة الطيبة تسعد من حولي، وأهلي أولى بحسن كلامي.|Freundliche Worte machen anderen Freude. Besonders mit meiner Familie spreche ich freundlich.|Kind words make others happy. My family deserves my kindest words.');break;
   case 24:{
    show(0,'أحفظ لساني|Ich achte auf meine Worte|I watch my words',passed?'صحّحتُ كلامي، وطلبتُ الحماية وشجّعتُ مريم.|Ich habe meine Worte berichtigt, Hilfe geholt und Mariam ermutigt.|I corrected my words, asked for help and encouraged Mariam.':'أوقفتُ الغِيبة، وطلبتُ الحماية وشجّعتُ مريم.|Ich habe Gerede gestoppt, Hilfe geholt und Mariam ermutigt.|I stopped gossip, asked for help and encouraged Mariam.');
    exchange(true);bubble('أتكلّم بخير، وأطلب العون عند الأذى.|Ich spreche freundlich und hole Hilfe, wenn mir jemand wehtut.|I speak kindly and get help when someone hurts me.',50,13,94);
    mark(btn(tray,'main',L.exit,leave),'exit',L.exit);action('again','أجرّب طريقاً آخر|Noch einmal anders|Try a different path',()=>{step=passed=adult=kind=0;draw()});
    if(!finished){finished=true;sound('reward');window.HUDHUDProgress?.mark('guardSpeech');onComplete?.()}break}
  }
 }
 const checkpoint=HHPlace.get('guardSpeech',23);
 if(checkpoint?.at){
   step=checkpoint.at;
   const data=checkpoint.data||{};
   if(Object.hasOwn(data,"passed"))passed=data.passed;if(Object.hasOwn(data,"adult"))adult=data.adult;if(Object.hasOwn(data,"kind"))kind=data.kind;
   HHPlace.restart(d,lang,()=>{passed=false;adult=kind=0;busy=false;step=0;draw()});
 }
 d.showModal();draw()
}
window.HUDHUDSpeech={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#kind-words')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
