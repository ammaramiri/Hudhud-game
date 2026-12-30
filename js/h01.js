/* H01 + H02 + H20. Separate permission to enter from permission to borrow. */
(()=>{
'use strict';
let strings;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
strings=("الممر|Flur|Hallway\nأستأذن وأحترم الخصوصية|Ich achte auf Privatsphäre|I respect privacy\nأين أقف؟|Wo warte ich?|Where should I stand?\nباب أختي مفتوح قليلاً. أتحرّك جانباً كي لا أرى ما بالداخل.|Die Tür meiner Schwester ist einen Spalt offen. Ich gehe zur Seite, damit ich nicht hineinschaue.|My sister’s door is slightly open. I move to one side so I can’t see inside.\nإلى اليسار|Nach links|Move left\nأطرق برفق|Ich klopfe leise|I knock gently\nألمس الدائرة على الباب. أنتظر في مكاني.|Ich tippe auf den Kreis an der Tür und bleibe draußen.|I tap the circle on the door and stay outside.\nماذا أقول؟|Was sage ich?|What do I say?\nأريد أن أسأل أختي عن قلمها الأزرق.|Ich möchte meine Schwester nach ihrem blauen Stift fragen.|I want to ask my sister about her blue pencil.\nالسلام عليكم، هل أدخل؟|Salam, darf ich reinkommen?|Salam, may I come in?\nأنا هنا، سأدخل الآن!|Ich bin da, ich komme rein!|I’m here. I’m coming in!\nأطلب الإذن أولاً وأترك لها وقتاً لتجيب.|Ich frage zuerst und lasse ihr Zeit zu antworten.|I ask first and give her time to answer.\nأنتظر الردّ|Ich warte auf die Antwort|I wait for a reply\nلم أسمع جواباً|Keine Antwort|No answer\nيمكنني الرجوع الآن أو الاستئذان مرة أخرى.|Ich kann jetzt gehen oder noch einmal fragen.|I can leave now or ask again.\nأعود لاحقاً|Ich komme später wieder|I’ll come back later\nهل أدخل؟|Darf ich rein?|May I come in?\nاستأذنت ثلاث مرات. أرجع الآن.|Ich habe dreimal gefragt. Jetzt gehe ich.|I asked three times. Now I leave.\nبعد قليل عند باب أخي|Später bei meinem Bruder|Later at my brother’s door\nأريد أن أدعوه للرسم. ألمس الباب لأطرق وأستأذن.|Ich möchte mit ihm malen. Ich tippe an die Tür und frage.|I want to draw with him. I tap the door to knock and ask.\nليس الآن، أنا أبدّل ملابسي.|Jetzt nicht, ich ziehe mich um.|Not now, I’m getting changed.\nأحترم جوابه|Ich respektiere seine Antwort|I respect his answer\nماذا أفعل بعدما قال «ليس الآن»؟|Er hat „jetzt nicht“ gesagt. Was mache ich?|He said “not now”. What should I do?\nأنظر من فتحة الباب|Ich schaue durch den Spalt|I peek through the gap\nحسناً، سأعود لاحقاً|Gut, ich komme später wieder|Okay, I’ll come back later\nأخي يحتاج إلى الخصوصية. أبتعد عن الباب.|Mein Bruder möchte allein sein. Ich gehe weg.|My brother needs privacy. I step away.\nعدتُ إلى باب أختي|Zurück bei meiner Schwester|Back at my sister’s door\nمرّ بعض الوقت. أطرق وأطلب الإذن من جديد.|Etwas Zeit ist vergangen. Ich klopfe und frage erneut.|Some time has passed. I knock and ask again.\nوعليكم السلام، يمكنك الدخول.|Wa alaikum salam. Komm rein!|Wa alaykum salam. You can come in.\nأذنت لي بالدخول|Ich darf hinein|I can go in\nألمس المدخل لأدخل الغرفة.|Ich tippe auf den Eingang und gehe hinein.|I tap the doorway to go inside.\nأدخل|Hineingehen|Go inside\nهذا قلم أختي|Der Stift meiner Schwester|My sister’s pencil\nسمحت لي بالدخول. هل أستطيع أخذ قلمها؟|Ich darf ins Zimmer. Darf ich auch ihren Stift nehmen?|I may enter her room. Can I take her pencil too?\nآخذه لأنني في غرفتها|Ich bin im Zimmer, ich nehme ihn|I’m in her room, so I take it\nهل تسمحين لي باستعارة قلمك؟|Darf ich deinen Stift ausleihen?|May I borrow your pencil?\nالإذن بالدخول يخصّ الغرفة. أستأذن أيضاً قبل أخذ القلم.|Ich darf hinein. Für den Stift frage ich extra.|I can come in. I still need to ask about the pencil.\nإلى اليمين|Nach rechts|Move right\nماذا أستعمل؟|Was darf ich benutzen?|What may I use?\nألمس القلم الذي سمحت لي به وأترك المقلمة مغلقة.|Ich tippe auf den erlaubten Stift. Das Mäppchen bleibt zu.|I tap the pencil I can use and leave the case closed.\nأفتح المقلمة|Das Mäppchen öffnen|Open the case\nأستعمل القلم الأزرق|Den blauen Stift benutzen|Use the blue pencil\nالمقلمة تخصّ أختي. أستعمل القلم الأزرق فقط.|Das Mäppchen gehört ihr. Nur der blaue Stift ist erlaubt.|The case is hers. I can only use the blue pencil.\nأرسم بيتنا|Ich male unser Haus|I draw our house\nأمرّر إصبعي على الورقة أو ألمسها لرسم كلّ جزء.|Ich streiche über das Papier oder tippe für jeden Teil auf das Papier.|I swipe over the paper or tap the paper for each part.\nأرسم الجزء التالي|Weiterzeichnen|Draw the next part\nأعيد ما استعرت|Ich gebe den Stift zurück|I give it back\nأسحب القلم إلى الكوب أو ألمس القلم لإعادته.|Ich ziehe den Stift zum Becher oder tippe ihn an.|I drag the pencil to the cup or tap it to put it back.\nشكراً يا أختي!|Danke für den Stift!|Thank you for the pencil!\nوالآن دوري|Jetzt bin ich dran|Now it’s my turn\nأراد أخي فتح دفتري الخاص. كيف أقول له إنني لا أريد ذلك؟|Mein Bruder möchte mein Tagebuch öffnen. Wie sage ich Nein?|My brother wants to open my diary. How can I say no?\nهذا دفتري الخاص، أرجو أن تتركه مغلقاً.|Das ist mein Tagebuch. Lass es bitte zu.|It’s my diary. Please leave it closed.\nأصرخ وأنتزع الدفتر|Ich schreie und reiße es ihm weg|I yell and snatch it away\nمن حقّي أن أرفض. أستطيع قول ذلك بهدوء.|Ich darf Nein sagen. Ich kann es ruhig sagen.|I can say no. I can say it calmly.\n"+(isGirl?"احترمتِ الخصوصية!":"احترمتَ الخصوصية!")+"|Privatsphäre beachtet!|You respected privacy!\nأستأذن، وأنتظر الردّ، وأحترم كلمة «لا».|Ich frage, warte und respektiere ein Nein.|I ask, wait and respect a no.\nأرسم|Malen|Draw\nألعب من جديد|Noch einmal|Play again\nإغلاق|Schließen|Close\nالنور ٢٧–٢٨|An-Nur 27–28|An-Nur 27–28\nالبخاري ٦٢٤٥|Bukhari 6245|Bukhari 6245\nأبو داود ٥١٨٦|Abu Dawud 5186|Abu Dawud 5186\nأبتعد عن فتحة الباب|Ich gehe zur Seite|Step away from the gap\nأعيد القلم|Stift zurücklegen|Return the pencil\nأستأذن|Ich frage|I ask\nاحترمتِ الخصوصية!|Privatsphäre beachtet!|You respected privacy!\nأنتظر قليلاً…|Ich warte kurz …|I wait a little…\nالمقلمة مغلقة|Das Mäppchen bleibt zu|The case stays closed\nنعم، القلم الأزرق فقط.|Ja, nur den blauen Stift.|Yes, just the blue pencil.").split('\n').map(s=>s.split('|'));
});

let active;
function open({lang='ar',character,onComplete,onClose,muted=false}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=i=>strings[i][['ar','de','en'].indexOf(lang)],num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const who=window.HUDHUDPlayer?.resolve(character)||'boy',reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const sound=k=>{if(!muted)window.HUDHUDSfx?.play(k)};
 function el(p,type,c='',label=''){const e=document.createElement(type);e.className=c;e.textContent=label;p.append(e);return e}
 let step=0,side=79,tries=0,locked=false,timer,finished=false,scene,hint,choices,bg,actor;
 const d=active=el(document.body,'dialog');d.id='permission';d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(1));
 const header=el(d,'div','phead');
 const exit=el(header,'button','',t(onClose?0:58));exit.onclick=()=>d.close();
 el(header,'b','',t(1));const count=el(header,'span'),meter=el(el(d,'div','pbar'),'div'),body=el(d,'div','pbody');
 d.addEventListener('close',()=>{clearTimeout(timer);d.remove();if(active===d)active=null;onClose?.()});
 function after(ms,fn){locked=true;timer=setTimeout(()=>{locked=false;if(d.open)fn()},ms)}
 function button(p,cls,i,fn,hidden=false){
  const b=el(p,'button',cls,hidden?'':t(i));b.type='button';b.setAttribute('aria-label',t(i));
  b.onclick=()=>{if(!locked&&d.open&&b.isConnected)fn(b)};return b
 }
 function animate(e,frames,ms){if(!reduced)e.animate(frames,{duration:ms,easing:'ease-in-out'})}
 function person(p,x){const a=el(p,'img','pavatar');a.alt='';a.draggable=false;a.src=window.HUDHUDWardrobe?.walkArt(who,'back',0)||'assets/walk-directional/'+who+'-back-0.webp';a.style.left=x+'%';return a}
 function start(art,title,desc,child=false){
  scene=el(body,'div','pstage');bg=el(scene,'img','pbg');bg.alt='';bg.src='assets/h01/'+art+'.webp'+(art==='hall'?''+window.HHAssetQuery:'');bg.draggable=false;
  actor=child?person(scene,side):null;
  const text=el(body,'div');el(text,'h2','',t(title));hint=el(text,'div','phint',t(desc));hint.setAttribute('role','status');
  choices=el(body,'div','pchoices')
 }
 function say(i){const bubble=el(scene,'div','pbubble',t(i));bubble.dir=d.dir;bubble.setAttribute('role','status');return bubble}
 function wrong(i,b){hint.textContent=t(i);sound('retry');if(b){b.classList.add('pretry');animate(b,[{translate:'-4px'},{translate:'4px'},{translate:'0'}],220)}}
 function go(i){step=i;draw()}
 function next(){sound('correct');go(step+1)}
 function pair(good,bad,why,fn=next){
  for(const i of (Math.random()<.5?[good,bad]:[bad,good]))button(choices,'',i,b=>i===good?fn():wrong(why,b))
 }
 function leave(){actor.style.left=(side<50?-20:120)+'%';sound('turn');after(470,next)}
 function knock(reply){
  const b=button(scene,'pknock',5,()=>{
   b.remove();
   const fist=el(scene,'img','hh-fist');fist.src='assets/details/knock.webp';fist.alt='';
   const base=bg.style.transform;
   actor.style.visibility='hidden';
   bg.style.transform='scale(1.95)';
   after(230,()=>{
    sound('knock');
    after(320,()=>{
     sound('knock');
     after(330,()=>{
      fist.remove();bg.style.transform=base||'';actor.style.visibility='';
      if(!reply){after(240,next);return}
      say(9);hint.textContent=t(66);after(1350,next)
     })
    })
   })
  },true)
 }
 function drag(b,drop){
  let origin;
  b.onpointerdown=e=>{if(locked||e.button!==0||!e.isPrimary)return;origin=e;b.setPointerCapture(e.pointerId)};
  b.onpointermove=e=>{if(!origin||origin.pointerId!==e.pointerId)return;b.style.transform='translate('+(e.clientX-origin.clientX)+'px,'+(e.clientY-origin.clientY)+'px)'};
  b.onpointercancel=()=>{origin=null;b.style.transform=''};
  b.onpointerup=e=>{
   if(!origin||e.pointerId!==origin.pointerId)return;
   const moved=Math.hypot(e.clientX-origin.clientX,e.clientY-origin.clientY)>6;
   b.onpointercancel();if(!moved)return;
   const stop=ev=>{ev.stopImmediatePropagation();ev.preventDefault()};b.addEventListener('click',stop,{capture:true,once:true});setTimeout(()=>b.removeEventListener('click',stop,true),350);
   const r=scene.getBoundingClientRect();drop((e.clientX-r.left)/r.width,(e.clientY-r.top)/r.height)
  }
 }
 function pencil(x,y,fn){const b=button(scene,'ppencil',step===10?45:step===11?63:41,fn,true);b.style.left=x+'%';b.style.top=y+'%';el(b,'span','pstick');return b}
 const lines=['M20 50 L100 6 L180 50','M38 40 V114 H162 V40','M82 114 V70 H118 V114','M48 60 H70 V82 H48 Z M130 60 H152 V82 H130 Z'];
 function house(p,n){
  p.innerHTML='<svg class="part" viewBox="0 0 200 126" fill="none" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+lines.map((l,i)=>'<path d="'+l+'" '+(i<n?'stroke="#177b9a"':'stroke="#bba584" stroke-dasharray="4 8"')+'/>').join('')+'</svg>'
 }
 function draw(){
  HHPlace.put('h01',step,{side});
  d.scrollTop=0;body.replaceChildren();body.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,13))+' / '+num(13);meter.style.width=Math.min(100,(step+1)*100/13)+'%';
  switch(step){
   case 0:{
    tries=0;start('ajar',2,3);
    const kid=button(scene,'pperson',62,()=>choose(79),true);person(kid,50);
    function choose(x){side=x;kid.style.transition='left .4s';kid.style.left=x+'%';after(470,next)}
    for(const x of [21,79]){const b=button(scene,'pside',x===21?4:37,()=>choose(x),true);b.style.left=x+'%';b.textContent=x<50?'←':'→'}
    drag(kid,x=>{if(x<.38||x>.62)choose(x<.5?21:79);else wrong(62)});break
   }
   case 1:start('ajar',5,6,true);knock(false);break;
   case 2:start('ajar',7,8,true);pair(9,10,11,next);break;
   case 3:{
    start('ajar',12,66,true);
    const dots=el(scene,'div','psteps');
    function ask(){
     tries++;dots.replaceChildren();choices.replaceChildren();const talk=say(tries===1?9:16);
     for(let i=0;i<3;i++)el(dots,'i',i<tries?'filled':'');
     hint.textContent=t(66);after(1450,()=>{
      talk.remove();body.querySelector('h2').textContent=t(13);hint.textContent=t(tries===3?17:14);
      button(choices,'',15,leave);if(tries<3)button(choices,'',16,ask)
     })
    }
    ask();break
   }
   case 4:start('closed',18,19,true);knock(true);break;
   case 5:start('closed',21,22,true);say(20);pair(24,23,25,leave);break;
   case 6:start('closed',26,27,true);knock(true);break;
   case 7:{
    start('open',29,30,true);bg.src='assets/details/sister.webp';
    const leaf=el(scene,'div','hh-sister-door');leaf.setAttribute('aria-hidden','true');
    say(28);sound('turn');
    function enter(){actor.style.left='65%';actor.style.bottom='22%';actor.style.height='40%';sound('turn');after(650,next)}
    const door=button(scene,'pknock',31,enter,true);button(choices,'',31,enter);break
   }
   case 8:start('desk',32,33);pencil(48,50,()=>wrong(36));pair(35,34,36);break;
   case 9:{
    start('desk',38,68);
    const box=button(scene,'pcase',40,()=>wrong(42),true);
    Object.assign(box.style,{left:'17%',top:'15%',width:'28%',height:'25%',background:'transparent',border:'none'});
    pencil(48,53,next);pair(41,40,42);break
   }
   case 10:{
    start('desk',43,44);let n=0,ink=0,last;
    const paper=button(scene,'ppaper',45,paint,true);house(paper,0);
    const pen=pencil(76,80,paint);
    function paint(){
     if(n>=4||locked)return;
     house(paper,++n);sound('brush');const path=paper.querySelectorAll('path')[n-1];
     if(path){const len=path.getTotalLength();animate(path,[{strokeDasharray:len,strokeDashoffset:len},{strokeDasharray:len,strokeDashoffset:0}],360)}
     const [x,y]=[[72,43],[72,70],[54,70],[69,51]][n-1];pen.style.transition='left .36s,top .36s';pen.style.left=x+'%';pen.style.top=y+'%';
     if(n===4)after(700,next)
    }
    paper.onpointerdown=e=>{if(!e.isPrimary)return;last=e;ink=0;paper.setPointerCapture(e.pointerId)};
    paper.onpointermove=e=>{if(!last||last.pointerId!==e.pointerId||locked)return;ink+=Math.hypot(e.clientX-last.clientX,e.clientY-last.clientY);last=e;if(ink>paper.clientWidth*.55){ink=0;paint()}};
    paper.onpointerup=paper.onpointercancel=()=>{last=null};button(choices,'',45,paint);break
   }
   case 11:{
    start('desk',46,47);const picture=el(scene,'div','part');house(picture,4);
    const pot=button(scene,'ppot',63,put,true),pen=pencil(60,77,put);
    function put(){pot.remove();pen.style.transition='left .46s,top .46s,scale .46s,rotate .46s';Object.assign(pen.style,{left:'86%',top:'10%',rotate:'-55deg',scale:'.56'});sound('place');hint.textContent=t(48);after(940,()=>go(12))}
    drag(pen,(x,y)=>{if(x>.69&&x<1.06&&y<.34&&y>-.06)put();else wrong(47)});break
   }
   case 12:start('desk',49,50);el(scene,'div','pdiary');pair(51,52,53);break;
   case 13:{
    start('hall',who==='girl'?65:54,55);const child=person(scene,50);child.style.height='43%';child.style.bottom='14%';
    button(choices,'',onClose?0:58,()=>d.close());button(choices,'',57,()=>go(0));
    if(!finished){finished=true;if(!window.HUDHUDProgress.isCompleted('h01'))sound('reward');window.HUDHUDProgress.mark('h01');onComplete?.()}
   }
  }
 }
 const checkpoint=HHPlace.get('h01',12);
 if(checkpoint?.at){
   step=checkpoint.at;
   const data=checkpoint.data||{};
   if(Object.hasOwn(data,"side"))side=data.side;
   HHPlace.restart(d,lang,()=>{clearTimeout(timer);locked=false;side=79;tries=0;step=0;draw()});
 }
 draw();d.showModal()
}
window.HUDHUDH01={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#privacy')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
