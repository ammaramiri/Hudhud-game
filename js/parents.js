(()=>{
'use strict';
let active;
function open({lang='ar',character,muted=false,onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const L={title:t('أبرّ والديّ|Ich bin gut zu meinen Eltern|I treat my parents well'),exit:t('غرفة الأسرة|Familienzimmer|Family room'),next:t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue")),train:t('قطار|Zug|Train'),light:t('كيس الخضار|Gemüse|Vegetables'),heavy:t('كيس الماء|Wasserflaschen|Water bottles'),blocks:t('مكعبات|Bausteine|Blocks'),blanket:t('غطاء|Decke|Blanket'),remote:t('جهاز التحكم|Fernbedienung|Remote'),apple:t('تفاحة|Apfel|Apple'),cucumber:t('خيارة|Gurke|Cucumber'),basket:t('سلة|Korb|Basket')};
 let timer,clearPath,feeling,plan;
 const sound=k=>{if(!muted)window.HUDHUDSfx?.play(k)};
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const pic=(p,k)=>{const a=el(p,'img');a.alt=L[k]||'';a.draggable=false;a.src=(["apple","cucumber","basket"].includes(k)?"assets/h07/":"assets/parents/")+k+'.webp';return a};
 const d=active=el(document.body,'dialog');d.id='parentsGame';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
 const head=el(d,'div','fhead'),btn=(p,c,s,fn)=>{const b=el(p,'button',c,s);b.type='button';b.onclick=()=>{if(!busy&&d.open)fn()};return b};
 const leave=()=>d.close();
 if(!onClose)L.exit=L.back=({ar:'إغلاق',de:'Schließen',en:'Close'})[lang];
 let busy=false,step=0,scene,tray,hint,finished=false;
 const back=btn(head,'',L.exit,leave);back.onclick=leave;
 el(head,'b','',L.title);const count=el(head,'span','fnum'),bar=el(el(d,'div','fmeter'),'div'),main=el(d,'div','fmain');
 d.addEventListener('close',()=>{clearInterval(timer);d.remove();if(active===d)active=null;onClose?.()});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function wait(ms,fn){busy=true;const end=()=>{busy=false;if(d.open)fn()};if(reduced)end();else setTimeout(end,ms)}
 function place(e,x,y,w,h){Object.assign(e.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});return e}
 function item(k,x,y,w,h,fn,cls=''){
  const c='fitem '+cls,b=place(fn?btn(scene,c,'',fn):el(scene,'div',c),x,y,w,h);
  if(k)pic(b,k);return b
 }
 function row(p,list){const b=el(p,'div','fmini');return list.map(k=>pic(b,k))}
 function title(i,j){const h=el(main,'div');el(h,'h2','',t(i));hint=el(h,'div','fhint',t(j));hint.setAttribute('role','status')}
 function bg(k){scene=el(main,'div','fscene');scene.style.backgroundImage='url("assets/parents/'+k+'.webp")';tray=el(main,'div','ftray');HUDHUDQuiz.mix(tray,'.answer');}
 function next(){step++;draw()}
 function ready(i,s=L.next){hint.textContent=t(i);tray.replaceChildren();btn(tray,'fgo',s,next)}
 function pop(e){if(!reduced)e.animate([{opacity:.85},{opacity:1}],{duration:340})}
 function move(b,target,fn,ms=370){
  if(!reduced){const a=b.getBoundingClientRect(),z=target.getBoundingClientRect();
   const x=z.left+z.width/2-a.left-a.width/2,y=z.top+z.height/2-a.top-a.height/2;
   b.style.zIndex=8;b.animate([{translate:'0 0'},{translate:x/2+'px '+(y/2-25)+'px',rotate:'-10deg',offset:.48},{translate:x+'px '+y+'px',scale:1}],{duration:ms,fill:'forwards'})}
  wait(ms,fn)
 }
 // Pointer movement uses a floating copy so a drag can cross the scene boundary.
 function drag(b,target,fn,scrub){
  let start,ghost,skip=false;
  b.classList.add('fdrag');
  b.onclick=e=>{if(skip&&e?.detail){skip=false;return}if(!busy&&d.open)fn()};
  b.onpointerdown=e=>{if(!e.isPrimary||busy||e.button!==0||start)return;skip=false;start=e;b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{
   if(!start||e.pointerId!==start.pointerId)return;
   if(!ghost&&Math.hypot(e.clientX-start.clientX,e.clientY-start.clientY)<6)return;
   if(!ghost){const z=b.getBoundingClientRect();ghost=el(d,'div','ffly');ghost.style.width=z.width+'px';ghost.style.height=z.height+'px';for(const a of b.querySelectorAll('img')){const copy=a.cloneNode();Object.assign(copy.style,{position:'absolute',inset:'0'});ghost.append(copy)}b.style.opacity=.28}
   ghost.style.left=e.clientX+'px';ghost.style.top=e.clientY+'px';scrub?.(e)
  };
  b.onpointerup=b.onpointercancel=e=>{
   if(!start||e.pointerId!==start.pointerId)return;
   start=null;if(!ghost)return;
   ghost.remove();ghost=null;b.style.opacity=1;skip=true;
   if(scrub||busy||e.type==='pointercancel')return;
   const z=target.getBoundingClientRect();
   if(e.clientX>=z.left-16&&e.clientX<=z.right+16&&e.clientY>=z.top-16&&e.clientY<=z.bottom+16)fn();
   else hint.textContent=t((window.HUDHUDPlayer.address("قرّب الغرض أكثر أو المسه.","قرّبي الغرض أكثر أو المسيه.")+"|Zieh es näher heran oder tippe darauf.|Move it closer or tap it."))
  }
 }
 const ok='أحسنت!|Geschafft!|Well done!';
 function show(k,a,b){title(a,b);bg(k)}
 function tag(b,id,label){b.setAttribute('data-action',id);b.setAttribute('aria-label',label);return b}
 function send(k,pos,dest,finish){
  const b=tag(pos?item(k,...pos,()=>{}):btn(tray,'','',()=>{}),k,L[k]);
  if(!pos)pic(b,k);
  drag(b,dest,()=>move(b,dest,()=>{sound('place');b.remove();finish()}))
 }
 function walk(start,points){
  const who=window.HUDHUDPlayer?.resolve(character)||'boy';
  const box=([x,y,h])=>[x,y-h/2,h*.67,h];
  const actor=item(null,...box(start),null,'walker'),img=el(actor,'img');
  function frame(i){img.src=window.HUDHUDWardrobe?.walkArt(who,'back',i)||'assets/walk-directional/'+who+'-back-'+i+'.webp'}
  frame(0);
  function aim(){
   const p=points.shift();
   if(!p)return ready(step===2?"وصلتُ يا أمي. كيف أساعدك؟|Hier bin ich, Mama. Wie kann ich helfen?|Here I am, Mum. How can I help?":"مشيتُ بهدوء.|Ich bin leise gegangen.|I walked quietly.");
   const target=tag(item(null,p[0],p[1],13,19,()=>{
    target.remove();sound('tap');let i=0;
    if(!reduced)timer=setInterval(()=>frame(++i%4),95);
    place(actor,...box(p));wait(740,()=>{clearInterval(timer);frame(0);aim()})
   },'target'),'walk',hint.textContent);
   target.textContent='◎';pop(target)
  }aim()
 }
 function choice(id,s,fn,cls='answer'){
  const label=t(s);return tag(btn(tray,cls,label,()=>{sound('tap');fn()}),id,label)
 }
 function deliver(k,pos,to,message){
  pos=[pos[0],pos[1],to[2],to[3]];const z=item(null,...to,null,'zone');
  send(k,pos,z,()=>{z.remove();item(k,...to);ready(message)})
 }
 // Pieces keep their own scene-space dimensions through touch, drag and storage.
 function bin(x,y,w){
   const base=item('basket',x,y,w,w*1.49);
   const rim=item('basket',x,y,w,w*1.49);
   rim.setAttribute('aria-hidden','true');
   Object.assign(rim.style,{zIndex:5,clipPath:'polygon(0 46%,12% 46%,17% 56%,28% 62%,43% 65%,55% 65%,72% 62%,83% 56%,90% 46%,100% 46%,100% 100%,0 100%)'});
   rim.firstChild.style.filter='none';
   return base
 }
 function pack(k,x,y,w,z,u,v,after,already=false){
   const b=item(k,already?u:x,already?v:y,w,w*1.49,already?null:()=>{},'solid');
   b.style.zIndex=k==='apple'||k==='blocks'?3:2;
   if(already)return;
   tag(b,k,L[k]);let start,ignore=false;
   function stop(){
     if(b.disabled||busy||!d.open)return;
     b.disabled=true;b.style.pointerEvents='none';
     if(!reduced)b.style.transition='left 310ms ease-in-out,top 310ms ease-in-out';
     b.getBoundingClientRect();b.style.left=u+'%';b.style.top=v+'%';
     wait(320,()=>{b.style.transition='';sound('place');after()})
   }
   b.onclick=e=>{if(!ignore||!e.detail)stop();ignore=false};
   b.onpointerdown=e=>{
     if(!e.isPrimary||e.button!==0||busy||start)return;
     ignore=false;start=e;b.setPointerCapture(e.pointerId)
   };
   b.onpointermove=e=>{
     if(!start||e.pointerId!==start.pointerId)return;
     const dx=e.clientX-start.clientX,dy=e.clientY-start.clientY;
     if(!ignore&&Math.hypot(dx,dy)<5)return;
     ignore=true;const r=scene.getBoundingClientRect();
     b.style.left=Math.max(w/2,Math.min(100-w/2,x+100*dx/r.width))+'%';
     b.style.top=Math.max(.745*w,Math.min(100-.745*w,y+100*dy/r.height))+'%'
   };
   b.onpointerup=b.onpointercancel=b.onlostpointercapture=e=>{
     if(!start||e.pointerId!==start.pointerId)return;
     start=null;if(!ignore)return;
     const r=z.getBoundingClientRect();
     if(!busy&&e.type==='pointerup'&&e.clientX>=r.left-14&&e.clientX<=r.right+14&&e.clientY>=r.top-14&&e.clientY<=r.bottom+14)stop();
     else place(b,x,y,w,w*1.49)
   }
 }
 function draw(){
  HHPlace.put('honorParents',step,{clearPath,feeling,plan});
  main.replaceChildren();d.scrollTop=0;main.setAttribute('data-step',step);
  count.textContent=num(Math.min(14,step+1))+' / '+num(14);bar.style.width=Math.min(100,(step+1)*100/14)+'%';
  switch(step){
   case 0:{
    show('play','أمي تناديني|Mama ruft mich|Mum calls me',(window.HUDHUDPlayer.address("«هل نرتّب المشتريات معاً؟». المس القطار ليتوقّف.","«هل نرتّب المشتريات معاً؟». المسي القطار ليتوقّف.")+"|„Hilfst du beim Auspacken?“ Tippe auf den Zug, um ihn anzuhalten.|“Can you help me unpack?” Tap the train to stop it."));
    const train=tag(item('train',54,79,11,16.39,()=>{
     train.disabled=true;train.style.animationPlayState='paused';sound('tap');ready('سأكمل اللعب لاحقاً.|Ich spiele später weiter.|I can play again later.')
    },'train'),'stop',L.train);break}
   case 1:
    show('play','أجيب أمي|Ich antworte Mama|I answer Mum','كيف أردّ عليها بلطف؟|Wie antworte ich freundlich?|How can I answer kindly?');
    item('train',18,79,11,16.39);
    choice('coming','حاضر يا أمي، سآتي الآن.|Ja, Mama, ich komme!|Yes, Mum, I’m coming!',next);
    choice('later','لماذا الآن؟ أريد أن ألعب!|Warum jetzt? Ich will spielen!|Why now? I want to play!',()=>{hint.textContent=t('أفهم أنّك تريد اللعب. جرّب أن تطلب مهلة بلطف.|Du möchtest spielen. Bitte freundlich um etwas Zeit.|You want to play. Try asking kindly for a moment.')});
    choice('park','لحظة يا أمي، أضع القطار جانباً وآتي.|Einen Moment, ich stelle den Zug weg und komme.|One moment, Mum. I’ll put my train away and come.',next);break;
   case 2:
    show('play','أذهب إلى أمي|Ich gehe zu Mama|I go to Mum',(window.HUDHUDPlayer.address("المس الدائرة لأقترب من أمي.","المسي الدائرة لأقترب من أمي.")+"|Tippe auf den Kreis bei Mama.|Tap the circle near Mum."));
    item('train',14,78,11,16.39);walk([69,98,46],[[49,67,30]]);break;
   case 3:
    show('help','يدا أبي مشغولتان|Papa hat beide Hände voll|Dad’s hands are full','ماذا أستطيع أن أفعل قبل أن يطلب أبي المساعدة؟|Wie kann ich von mir aus helfen?|How can I help without waiting to be asked?');
    item('blocks',63,83,18,24);item('light',20,77,18,30);item('heavy',40,75,20,33);
    choice('light','أحمل كيس الخضار الخفيف.|Ich nehme das leichte Gemüse.|I carry the light bag of vegetables.',()=>{clearPath=false;next()});
    choice('heavy','أرفع كلّ قوارير الماء دفعة واحدة.|Ich hebe alle Flaschen auf einmal.|I lift all the water bottles at once.',()=>{hint.textContent=t('هذا ثقيل عليّ. أتركه للكبار وأختار مساعدة أخرى.|Das ist zu schwer. Ich helfe anders.|That’s too heavy for me. I can help another way.')});
    choice('clear','أُبعد المكعبات عن الطريق.|Ich räume den Weg frei.|I clear the path.',()=>{clearPath=true;next()});break;
   case 4:
    if(clearPath){
     show('help','أُخلي الممرّ|Platz machen|I clear the path',(window.HUDHUDPlayer.address("اسحب المكعبات إلى جانب المقعد أو المسها.","اسحبي المكعبات إلى جانب المقعد أو المسيها.")+"|Zieh die Steine zur Bank oder tippe sie an.|Drag the blocks beside the bench or tap them."));
     deliver('blocks',[64,82,20,26],[12,86,16,20],'صار الطريق سالكاً.|Jetzt ist der Weg frei.|The path is clear.')
    }else{
     show('help','أحمل ما أستطيع|Ich trage, was ich kann|I carry what I can',(window.HUDHUDPlayer.address("انقل الكيس الخفيف إلى المقعد بالسحب أو اللمس.","انقلي الكيس الخفيف إلى المقعد بالسحب أو اللمس.")+"|Zieh das Gemüse auf die Bank oder tippe es an.|Drag the light bag to the bench or tap it."));
     item('heavy',41,76,23,35);deliver('light',[19,78,18,32],[32,42,16,25],'شكراً على مساعدتك!|Danke für deine Hilfe!|Thank you for helping!')
    }break;
   case 5:{
    show('../h07/table','نرتّب معاً|Wir packen aus|We unpack together',(window.HUDHUDPlayer.address("ضع التفاحة والخيارة في السلة.","ضعي التفاحة والخيارة في السلة.")+"|Lege Apfel und Gurke in den Korb.|Put the apple and cucumber in the basket."));
    const basket=bin(50,45,43);
    let amount=0;
    ['apple','cucumber'].forEach((k,i)=>pack(k,i?70:30,81,i?18:15,basket,i?56:43,i?46:47,()=>{
     if(++amount===2)ready('انتهينا معاً. شكراً يا أمي ويا أبي!|Fertig! Danke, Mama und Papa!|All done. Thank you, Mum and Dad!')
    }));break}
   case 6:{
    show('rest','أمي تستريح|Mama ruht sich aus|Mum is resting','الصوت مرتفع. خفّضه درجتين.|Es ist laut. Stell zwei Stufen leiser.|It’s loud. Turn it down two steps.');
    item('remote',46,81,20,33);let level=3;
    const gauge=item(null,17,14,24,13,null,'levels');
    function levels(){gauge.replaceChildren();for(let i=0;i<4;i++){const s=el(gauge,'span');s.style.height=(30+i*22)+'%';s.style.opacity=i<level?1:.2}}
    levels();
    for(const n of [-1,1]){
     const b=tag(btn(tray,'meter',n<0?'−':'+',()=>{
      level=Math.min(4,level+n);levels();sound('tap');
      if(level===1)ready('الآن تستطيع أمي أن ترتاح.|Jetzt kann Mama sich ausruhen.|Now Mum can rest.');
      else hint.textContent=t((window.HUDHUDPlayer.address("اخفض الصوت حتى يبقى خط واحد.","اخفضي الصوت حتى يبقى خط واحد.")+"|Stell leiser, bis nur ein Balken bleibt.|Turn it down until one bar remains."))
     }),n<0?'down':'up',t(n<0?'أخفض الصوت|Leiser|Quieter':'أرفع الصوت|Lauter|Louder'))
    }break}
   case 7:{
    show('rest','أجمع ألعابي بهدوء|Leise aufräumen|I tidy up quietly',(window.HUDHUDPlayer.address("أعِد اللعبتين إلى السلّة بالسحب أو اللمس.","أعيدي اللعبتين إلى السلّة بالسحب أو اللمس.")+"|Zieh beide Spielsachen in den Korb oder tippe sie an.|Drag both toys into the basket or tap them."));
    const basket=item(null,9,71,19,24);
    const rim=el(scene,'div','wovenFront');
    let n=0;
    ['train','blocks'].forEach((k,i)=>pack(k,38+28*i,80,i?9:11,basket,i?12.8:6.4,i?68:67,()=>{
     if(++n===2){basket.remove();ready('أصبح المكان مرتّباً.|Alles ist aufgeräumt.|All tidy now.')}
    }));break}
   case 8:
    show('rest','أقرّب الغطاء|Eine Decke für Mama|A blanket for Mum',(window.HUDHUDPlayer.address("أمي تريد غطاءً. ضعه بجانبها.","أمي تريد غطاءً. ضعيه بجانبها.")+"|Mama möchte eine Decke. Leg sie neben sie.|Mum would like a blanket. Put it beside her."));
    deliver('blanket',[38,85,27,26],[56,47,24,18],'صار الغطاء في متناول يدها.|Jetzt kann sie die Decke erreichen.|Now she can reach it.');break;
   case 9:
    show('rest','أمشي بهدوء|Auf leisen Sohlen|Quiet steps',(window.HUDHUDPlayer.address("المس الدائرتين لأمشي دون إزعاج.","المسي الدائرتين لأمشي دون إزعاج.")+"|Tippe auf beide Kreise für leise Schritte.|Tap both circles to take quiet steps."));
    item('blanket',56,47,24,18);walk([66,99,36],[[49,89,32],[29,71,26]]);break;
   case 10:
    show('night','حان وقت النوم|Zeit fürs Bett|Bedtime','قال أبي «نكمل اللعب غداً». كيف أشعر؟|Papa sagt: „Morgen spielen wir weiter.“ Wie fühle ich mich?|Dad says, “We’ll play again tomorrow.” How do I feel?');
    item('train',44,81,11,16.39);
    ['أشعر بالحزن|Traurig|Sad','أشعر بالغضب|Wütend|Angry','أشعر بالتعب|Müde|Tired','أشعر بالهدوء|Ruhig|Calm'].forEach((s,i)=>choice('mood'+i,s,()=>{feeling=i;next()},'answer pair'));break;
   case 11:
    show('night','أقول ما أشعر به|Ich sage, was ich fühle|I say how I feel',[
     'أحزن حين ينتهي اللعب. كيف أعبّر عن ذلك؟|Ich bin traurig. Was sage ich?|I’m sad playtime is over. What can I say?',
     'أشعر بالغضب. أتمهّل قبل أن أردّ.|Ich bin wütend. Ich halte kurz inne.|I feel angry. I pause before I speak.',
     'أشعر بالتعب. كيف أختم يومي؟|Ich bin müde. Wie beende ich den Tag?|I’m tired. How shall I end my day?',
     'أشعر بالهدوء. ماذا أقول لأبي؟|Ich bin ruhig. Was sage ich Papa?|I feel calm. What can I say to Dad?'][feeling]);
    item('train',44,81,11,16.39);
    choice('tomorrow','تمنّيتُ أن أكمل. هل نلعب غداً معاً؟|Ich wollte weiterspielen. Spielen wir morgen zusammen?|I wanted to keep playing. Can we play together tomorrow?',()=>{plan=true;next()});
    choice('shout','لن أُرتّب شيئاً!|Ich räume gar nichts auf!|I won’t put anything away!',()=>{hint.textContent=t('يمكنني أن أنزعج وأتكلم بلطف. أجرّب مرة أخرى.|Ich darf enttäuscht sein und freundlich bleiben.|I can be upset and still speak kindly. I’ll try again.')});
    choice('sleep','حسناً يا أبي، سأضع القطار مكانه.|Gut, Papa. Ich stelle den Zug weg.|Okay, Dad. I’ll put the train away.',()=>{plan=false;next()});break;
   case 12:
    show('night',plan?'قال أبي «نعم، بعد المدرسة».|Papa sagt: „Ja, nach der Schule.“|Dad says, “Yes, after school.”':'أستعدّ للنوم|Ich mache mich bettfertig|I get ready for bed',(window.HUDHUDPlayer.address("ضع القطار في السلّة للغد.","ضعي القطار في السلّة للغد.")+"|Lege den Zug für morgen in den Korb.|Put the train in the basket for tomorrow."));
    pack('train',49,81,11,bin(18,73,28),18,75,()=>ready('سأجده هنا غداً.|Hier finde ich ihn morgen.|I’ll find it here tomorrow.'));break;
   case 13:{
    show('night','أدعو لوالديّ|Ich bete für meine Eltern|I pray for my parents','أقرأ وحدي أو مع أهلي.|Ich lese allein oder mit meiner Familie.|I read on my own or with my family.');
    pack('train',49,81,11,bin(18,73,28),18,75,null,true);
    el(tray,'div','verse','رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا').lang='ar';
    if(lang!=='ar')el(tray,'div','',t('|Mein Herr, erbarme Dich ihrer, wie sie mich als kleines Kind aufgezogen haben.|My Lord, have mercy on them as they raised me when I was little.'));
    choice('prayer','دعوتُ لهما|Ich habe für sie gebetet|I prayed for them',next,'fgo');break}
   case 14:
    show('room','يوم مع أسرتي|Ein Tag mit meiner Familie|A day with my family',clearPath?'أخليتُ الطريق وراعيتُ راحة أمي وتكلّمتُ بلطف.|Ich habe Platz gemacht, Rücksicht genommen und freundlich gesprochen.|I cleared the path, let Mum rest and spoke kindly.':'حملتُ الخضار وراعيتُ راحة أمي وتكلّمتُ بلطف.|Ich habe Gemüse getragen, Rücksicht genommen und freundlich gesprochen.|I carried vegetables, let Mum rest and spoke kindly.');
    item('blanket',78,31,16,15);
    btn(tray,'fgo',L.exit,leave);choice('again','أجرّب طريقة أخرى|Noch einmal anders|Try another way',()=>{step=0;draw()});
    if(!finished){finished=true;sound('reward');window.HUDHUDProgress?.mark('honorParents');onComplete?.()}break
  }
 }
 const checkpoint=HHPlace.get('honorParents',13);
 if(checkpoint?.at){
   step=checkpoint.at;
   const data=checkpoint.data||{};
   if(Object.hasOwn(data,"clearPath"))clearPath=data.clearPath;if(Object.hasOwn(data,"feeling"))feeling=data.feeling;if(Object.hasOwn(data,"plan"))plan=data.plan;
   HHPlace.restart(d,lang,()=>{clearTimeout(timer);clearPath=feeling=plan=undefined;busy=false;step=0;draw()});
 }
 draw();d.showModal()
}
window.HUDHUDParents={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#parents')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
