(()=>{
'use strict';
const text='أتوكّل على الله وآخذ بالأسباب|Ich vertraue auf Allah und tue meinen Teil|I put my trust in Allah and do my part';
let scenes;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
scenes=[
[0,'فكرة من كتاب|Eine Idee aus einem Buch|An idea from a book',
((isGirl?"وجدتُ في المكتبة كتاباً عن الطائرات الورقية. المسي صورة الطائرة.":"وجدتُ في المكتبة كتاباً عن الطائرات الورقية. المس صورة الطائرة.")+"|Ich habe ein Buch über Drachen gefunden. Tippe auf den Drachen im Buch.|I found a book about kites at the library. Tap the kite in the book."),
'سأصنع طائرة وأجرّبها مع أبي. من أين أبدأ؟|Ich baue einen Drachen und probiere ihn mit Papa aus. Wie fange ich an?|I’ll make a kite and try it with Dad. Where do I start?','book'],
[1,'أستعين بالله|Ich bitte Allah um Hilfe|I ask Allah for help',
((isGirl?"رتّبي كلمات دعائي.":"رتّب كلمات دعائي.")+"|Ordne die Worte meines Bittgebets.|Put my dua in order."),
'أدعو الله وأتوكّل عليه، ثم أبدأ العمل.|Ich bitte Allah um Hilfe, vertraue auf Ihn und fange an.|I ask Allah for help, trust Him and get started.','order',
['يا ربّ،|Mein Herr,|My Lord,','أعنّي|hilf mir|help me','ويسّر لي أمري.|und mach es mir leicht.|and make this easy for me.']],
[2,'أجهّز أدواتي|Was brauche ich?|What do I need?',
((isGirl?"المسي جسم الطائرة والذيل وبكرة الخيط. اتركي اللعبة الأخرى.":"المس جسم الطائرة والذيل وبكرة الخيط. اترك اللعبة الأخرى.")+"|Tippe auf den Drachen, den Schwanz und die Schnurrolle. Lass das andere Spielzeug liegen.|Tap the kite, its tail and the spool of string. Leave the other toy."),
'جهّزتُ ما أحتاج إليه. بقي أن أركّب القطع.|Alles liegt bereit. Jetzt setze ich die Teile zusammen.|Everything is ready. Now I can put the pieces together.','collect'],
[2,'أركّب طائرتي|Ich baue den Drachen|Building my kite',
((isGirl?"اسحبي الذيل إلى أسفل الطائرة أو المسيه.":"اسحب الذيل إلى أسفل الطائرة أو المسه.")+"|Zieh den Schwanz an die untere Spitze oder tippe ihn an.|Drag the tail to the bottom of the kite or tap it."),
'ثبتُّ الذيل وربطتُ الخيط. أتأكّد مع أبي من ثبات العقدة.|Schwanz und Schnur sind fest. Papa und ich prüfen den Knoten.|I attached the tail and string. Dad and I check the knot.','build'],
[4,'أين نجرّبها؟|Wo lassen wir ihn steigen?|Where shall we fly it?',
'خرجتُ مع أبي. أيّ مكان نختار؟|Papa und ich sind draußen. Welchen Ort wählen wir?|Dad and I are outside. Which spot shall we choose?',
'اخترنا ساحة واسعة بعيدة عن الطريق والأسلاك والأشجار.|Wir wählen eine freie Wiese fern von Straßen, Leitungen und Bäumen.|We choose a clear field away from roads, power lines and trees.',1,
['بجانب الطريق ليرانا أصحابي.|Am Straßenrand, damit mich alle sehen.|Beside the road so my friends can see.','في الساحة المفتوحة مع أبي.|Auf der freien Wiese mit Papa.|In the open field with Dad.'],
'أين نجد مساحة خالية من العوائق؟|Wo haben wir freien Platz?|Where is there space without obstacles?'],
[5,'أراقب الشريط|Ich beobachte das Band|Watch the ribbon',
((isGirl?"انظري إلى الشريط البرتقالي. ماذا تلاحظ؟":"انظر إلى الشريط البرتقالي. ماذا تلاحظ؟")+"|Schau dir das orange Band an. Was fällt dir auf?|Look at the orange ribbon. What do you notice?"),
'الشريط يتدلّى. الهواء ساكن تقريباً.|Das Band hängt herunter. Es ist fast windstill.|The ribbon hangs down. The air is almost still.',0,
['يتدلّى إلى أسفل.|Es hängt herunter.|It hangs down.','يرفرف في الهواء.|Es flattert im Wind.|It flutters in the wind.'],
((isGirl?"انظري إلى طرف الشريط الحرّ.":"انظر إلى طرف الشريط الحرّ.")+"|Schau auf das freie Ende.|Look at the loose end.")],
[9,'المحاولة الأولى|Der erste Versuch|The first try',
((isGirl?"ارفعي الطائرة بالسحب إلى أعلى أو المسيها. ماذا سيحدث؟":"ارفع الطائرة بالسحب إلى أعلى أو المسها. ماذا سيحدث؟")+"|Zieh den Drachen hoch oder tippe ihn an. Was passiert?|Slide the kite up or tap it. What happens?"),
'ارتفعت قليلاً ثم هبطت. حزنتُ، فقد تعبتُ في صنعها.|Er steigt kurz und sinkt wieder. Ich bin enttäuscht. Ich habe mir so viel Mühe gegeben.|It rose a little and came down. I’m disappointed. I worked so hard on it.','still'],
[6,'هل ضاع تعبي؟|War alles umsonst?|Was my work wasted?',
'دعوتُ الله واجتهدتُ، ولم تطر. ماذا أفعل الآن؟|Ich habe gebetet und mich bemüht. Der Drache fliegt noch nicht. Was nun?|I made dua and worked hard. My kite still won’t fly. What now?',
'الخيط سليم. سأرتاح مع أبي وأنتظر نسمة. تأخّر النتيجة لا يعني أن دعائي ضاع.|Die Schnur ist in Ordnung. Wir warten auf Wind. Mein Bittgebet war nicht umsonst.|The string is fine. We’ll rest and wait for a breeze. My dua wasn’t wasted.',1,
['لن أحاول بعد اليوم.|Ich versuche es nie wieder.|I’ll never try again.','أفحص الخيط وأنتظر النسيم.|Ich prüfe die Schnur und warte auf Wind.|I’ll check the string and wait for a breeze.'],
'ما الذي أستطيع فحصه بنفسي؟|Was kann ich selbst prüfen?|What can I check myself?'],
[7,'ما الذي بيدي؟|Was liegt in meiner Hand?|What can I control?',
((isGirl?"صنّفي كلّ عبارة. هل هذا بيدي؟":"صنّف كلّ عبارة. هل هذا بيدي؟")+"|Entscheide jedes Mal: Liegt das in meiner Hand?|For each action, decide if it’s up to me."),
'أستطيع أن أُحسن عملي. أمّا الريح فلا أملكها. أتوكّل على الله.|Ich kann sorgfältig arbeiten. Den Wind bestimme ich nicht. Ich vertraue auf Allah.|I can work carefully. I can’t control the wind. I put my trust in Allah.','sort',
['أنتبه للشريط.|Das Band beobachten.|Watch the ribbon.','أجعل الريح تهبّ الآن.|Jetzt Wind machen.|Make the wind blow now.','أصلح العقدة إن ارتخت.|Einen lockeren Knoten festziehen.|Fix a loose knot.','أضمن أن تطير طائرتي.|Garantieren, dass der Drache fliegt.|Guarantee my kite will fly.']],
[8,'تغيّر شيء!|Etwas ist anders!|Something changed!',
((isGirl?"المسي الشريط الذي كنّا نراقبه.":"المس الشريط الذي كنّا نراقبه.")+"|Tippe auf das Band, das wir beobachtet haben.|Tap the ribbon we were watching."),
'ها هو يرفرف! هبّت نسمة، ويمكننا أن نحاول من جديد.|Jetzt flattert es! Eine Brise kommt auf. Wir versuchen es noch einmal.|It’s fluttering! There’s a breeze. We can try again.','ribbon'],
[9,'أحاول من جديد|Noch ein Versuch|I try again',
((isGirl?"اسحبي الطائرة إلى أعلى أو المسيها لتطير.":"اسحب الطائرة إلى أعلى أو المسها لتطير.")+"|Zieh den Drachen hoch oder tippe ihn an.|Swipe the kite up or tap it to launch."),
'الحمد لله! طارت هذه المرّة. تعلّمتُ من محاولتي الأولى.|Alhamdulillah! Diesmal fliegt er. Ich habe aus dem ersten Versuch gelernt.|Alhamdulillah! It flew this time. I learned from my first try.','fly'],
[10,'وإن لم تطِر؟|Und wenn er nicht fliegt?|What if it hadn’t flown?',
'قال أبي «لو بقي الهواء ساكناً، هل يعني ذلك أنّنا لم نتوكّل على الله؟»|Papa fragt „Wenn es windstill geblieben wäre, hieße das, dass wir Allah nicht vertraut haben?“|Dad asks, “If the air had stayed still, would that mean we hadn’t trusted Allah?”',
'أتوكّل على الله في كلّ حال. قد أحاول مرّة أخرى في يوم آخر.|Ich vertraue immer auf Allah. Ich kann es an einem anderen Tag versuchen.|I trust Allah either way. I can try again another day.',0,
['لا، نبذل جهدنا والنتيجة بيد الله.|Nein. Wir tun unser Bestes. Das Ergebnis liegt bei Allah.|No. We do our best. The outcome is up to Allah.','نعم، يجب أن تنجح كلّ محاولة.|Ja, jeder Versuch muss klappen.|Yes, every try must work.'],
'هل أقدر على اختيار وقت هبوب الريح؟|Kann ich bestimmen, wann der Wind weht?|Can I decide when the wind blows?'],
[11,'وغداً في المدرسة؟|Und morgen in der Schule?|What about school tomorrow?',
'عندي اختبار غداً. أيّ خطّة تجمع التوكّل والعمل؟|Morgen schreibe ich einen Test. Wie verbinde ich Vertrauen und Handeln?|I have a test tomorrow. How can I trust Allah and do my part?',
'أراجع درسي وأسأل عمّا لم أفهمه، وأستعين بالله.|Ich lerne, frage nach und bitte Allah um Hilfe.|I study, ask about what I don’t understand and seek Allah’s help.',1,
['أدعو الله وأترك الكتاب مغلقاً.|Ich bete und lasse das Buch zu.|I make dua and leave my book closed.','أستعين بالله وأراجع درسي.|Ich bitte Allah um Hilfe und lerne.|I ask Allah for help and study.'],
'ما الخطوة التي تساعدني على الفهم؟|Was hilft mir beim Verstehen?|What helps me understand?'],
[0,'أحمل معي من المكتبة|Das nehme ich mit|What I take home',
((isGirl?"اختاري عملاً تطبّق فيه التوكّل اليوم.":"اختر عملاً تطبّق فيه التوكّل اليوم.")+"|Wähle etwas, das du heute mit Vertrauen auf Allah tun möchtest.|Choose one way to put trust into practice today."),
'أستعين بالله، وأبذل جهدي، وأرضى بما يقدّره الله.|Ich bitte Allah um Hilfe, tue mein Bestes und nehme an, was Allah bestimmt.|I ask Allah for help, do my best and accept what Allah decrees.','plan',
['أدعو الله وأتدرّب على القراءة.|Ich bete und übe das Lesen.|I make dua and practise reading.','أستعين بالله وأحاول حلّ مسألة صعبة.|Ich bitte Allah um Hilfe und versuche eine schwere Aufgabe.|I ask Allah for help and try a hard problem.']]
];
});

let active;
function open({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)];
 const make=(p,tag,cls,label='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=label;p.append(el);return el};
 const button=(p,cls,label,fn)=>{const b=make(p,'button',cls,label);b.type='button';b.onclick=fn;return b};
 const sound=k=>window.HUDHUDSfx?.play(k,true);
 const d=active=make(document.body,'dialog','onlyOne kiteLesson');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(text));
 const head=make(d,'header','bar');button(head,'exit',t('معرفة الله|Zurück|Back'),()=>d.close());make(head,'strong','',t(text));
 const track=make(d,'div','track'),fill=make(track,'div','fill');
 const body=make(d,'div','lesson'),frame=make(body,'div','picture'),panel=make(body,'div','panel');
 const title=make(panel,'h2',''),hint=make(panel,'p','hint'),tools=make(panel,'div','tools'),note=make(panel,'p','note');
 note.setAttribute('aria-live','polite');title.tabIndex=-1;
 let i=0,passed=false;
 const next=button(panel,'forward','',()=>{
  if(!passed||!d.open)return;
  passed=false;
  if(i===scenes.length-1){window.HUDHUDProgress.mark('l03');onComplete?.();d.close();return}
  i++;sound('page');render()
 });
 function art(n){
  frame.style.backgroundImage='url("assets/l03/'+['start','park','sky'][Math.floor(n/4)]+'.webp")';
  frame.style.backgroundPosition=(n%2?'100%':'0%')+' '+(n%4>=2?'100%':'0%')
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const titles={sail:'الطائرة|Drachen|Kite',reel:'بكرة الخيط|Schnurrolle|Spool',tail:'الذيل|Schwanz|Tail',car:'السيارة|Auto|Car'};
 const file=k=>'assets/l03/'+k+'.webp';
 const put=(el,x,y,w,h)=>{Object.assign(el.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});return el};
 function part(k,x,y,w,h,fn){
  const el=fn?button(frame,'part','',fn):make(frame,'div','part');
  el.setAttribute('aria-label',t(titles[k]));el.dataset.part=k;
  const pic=make(el,'img','toy');pic.alt='';pic.draggable=false;pic.src=file(k);
  return put(el,x,y,w,h)
 }
 function render(){
  HHPlace.put('l03',i);
  const [img,name,instruction,feedback,mode,opts,tip]=scenes[i];
  d.dataset.step=String(i);title.textContent=t(name);hint.textContent=t(instruction);
  frame.replaceChildren();tools.replaceChildren();note.textContent='';note.className='note';next.hidden=true;
  const last=i===scenes.length-1;
  next.textContent=last?t('أنهي المرحلة|Abschließen|Finish'):t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"));
  fill.style.width=i/scenes.length*100+'%';art(img);d.scrollTop=0;title.focus({preventScroll:true});
  hint.id='kite-instruction';title.setAttribute('aria-describedby',hint.id);
  function retry(s){note.textContent=t(s);note.className='note retry';sound('tap')}
  function pass(extra=''){
   if(passed||!d.open)return;
   passed=true;fill.style.width=(i+1)/scenes.length*100+'%';tools.replaceChildren();note.textContent='';
   if(mode!=='collect')frame.replaceChildren();
   if(mode==='build')art(3);
   if(mode==='still')art(6);
   if(mode==='fly')art(10);
   hint.textContent=t(feedback);
   if(extra)make(tools,'strong','phrase',extra);
   if(last){
    const quote=make(tools,'div','source hh-sacred','﴿فَإِذَا عَزَمْتَ فَتَوَكَّلْ عَلَى اللَّهِ﴾');
    quote.dir='rtl';quote.lang='ar';
    make(tools,'small','',t('آل عمران، من الآية ١٥٩|Wenn du dich entschieden hast, vertraue auf Allah. · 3,159|Once you decide, put your trust in Allah. · 3:159'))
   }
   next.hidden=false;sound('place');next.focus({preventScroll:true});
   if(d.scrollHeight>d.clientHeight)next.scrollIntoView?.({block:'nearest'})
  }
  if(mode==='book'||mode==='ribbon'){
   const book=mode==='book',hit=button(frame,'spot','',()=>pass());
   hit.setAttribute('aria-label',book?t('صورة الطائرة|Drachenbild|Kite picture'):t('الشريط|Band|Ribbon'));
   put(hit,...(book?[60,42,25,32]:[56,33,73,23]));return
  }
  if(mode==='order'){
   const phrase=make(tools,'strong','phrase'),row=make(tools,'div','pieces');let n=0;
   for(const k of [1,2,0]){
    const b=button(row,'choice',t(opts[k]),()=>{
     if(k!==n)return retry(n?'أطلب العون أولاً.|Bitte zuerst um Hilfe.|Ask for help first.':'أبدأ بنداء ربّي.|Sprich zuerst deinen Herrn an.|Begin by calling on your Lord.');
     b.disabled=true;note.textContent='';phrase.textContent=opts.slice(0,++n).map(t).join(' ');
     if(n===3)pass(phrase.textContent);else sound('place')
    })
   }return
  }
  if(mode==='collect'){
   let n=0;
   for(const spec of [['sail',35,46,35,64],['tail',62,49,14,72],['reel',80,27,15,28],['car',80,75,22,22]]){
    const b=part(...spec,()=>{
     if(passed||b.disabled)return;
     if(spec[0]==='car')return retry('السيارة للعب، ماذا نحتاج للطيران؟|Was brauchen wir zum Fliegen?|What do we need for flying?');
     b.disabled=true;b.classList.add('picked');note.textContent=t(titles[spec[0]]);note.className='note';
     if(++n===3){for(const p of frame.querySelectorAll('button'))if(!p.disabled)p.remove();pass()}else sound('place')
    })
   }return
  }
  if(mode==='build'){
   part('sail',46,33,34,60);
   const target=put(make(frame,'div','attach'),46,75,15,29);
   const tail=part('tail',20,66,16,42,attach);
   const reel=part('reel',80,40,16,28,()=>{
    if(!tail.disabled)return retry('الذيل أولاً، ثمّ الخيط.|Erst der Schwanz, dann die Schnur.|Tail first, then string.');
    pass()
   });
   function attach(){
    if(tail.disabled)return;
    target.remove();tail.disabled=true;put(tail,45,80,10,37);
    hint.textContent=t((window.HUDHUDPlayer.address("المس البكرة لربط الخيط بالطائرة.","المسي البكرة لربط الخيط بالطائرة.")+"|Tippe auf die Rolle, um die Schnur zu befestigen.|Tap the spool to attach the string."));
    note.textContent='';sound('place');reel.classList.add('waiting')
   }
   tail.onpointerdown=e=>{if(e.isPrimary&&!tail.disabled){tail.setPointerCapture(e.pointerId);tail.dataset.drag='yes'}};
   tail.onpointermove=e=>{if(tail.dataset.drag!=='yes'||tail.disabled)return;
    const r=frame.getBoundingClientRect();put(tail,100*(e.clientX-r.left)/r.width,100*(e.clientY-r.top)/r.height,16,42)};
   tail.onpointerup=e=>{if(tail.dataset.drag!=='yes')return;tail.dataset.drag='';
    const r=frame.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;
    if(Math.abs(x-.46)<.18&&y>.47&&y<1.1)attach();
    else put(tail,20,66,16,42)};
   tail.onpointercancel=()=>{tail.dataset.drag='';if(!tail.disabled)put(tail,20,66,16,42)};return
  }
  if(mode==='still'||mode==='fly'){
   const windy=mode==='fly';
   const string=make(frame,'div','kiteString');
   const kite=part('sail',38,67,22,38,launch);
   const tail=make(kite,'img','streamer');tail.src=file('tail');tail.alt='';tail.draggable=false;
   let startY;
   function position(x,y,tilt){
    put(kite,x,y,22,38);kite.style.rotate=tilt+'deg';
    const dx=(x-12)*1.5,dy=y-101;
    string.style.width=Math.hypot(dx,dy)/1.5+'%';
    string.style.rotate=Math.atan2(dy,dx)+'rad'
   }
   position(38,67,0);
   kite.onpointerdown=e=>{if(e.isPrimary){startY=e.clientY;kite.setPointerCapture(e.pointerId)}};
   kite.onpointermove=e=>{if(startY!==undefined&&startY-e.clientY>16)launch()};
   kite.onpointerup=kite.onpointercancel=()=>{startY=undefined};
   function launch(){
    if(kite.disabled)return;
    kite.disabled=true;startY=undefined;sound('cloth');
    if(reduced)return pass();
    const start=performance.now();
    function glide(time){
     if(!d.open)return;
     const f=Math.min(1,(time-start)/1550),rise=Math.sin(Math.PI*f);
     if(windy)position(38+30*f+4*Math.sin(f*6),67-43*f-9*rise,14*rise);
     else position(38+13*f,67-32*rise+13*f,-24*f);
     if(f<1)requestAnimationFrame(glide);else pass()
    }
    requestAnimationFrame(glide)
   }return
  }
  if(mode==='sort'){
   let turn=0;
   const q=make(tools,'strong','phrase',t(opts[0]));q.setAttribute('aria-live','polite');
   ['أستطيع|Das kann ich|I can do this','ليس بيدي|Nicht in meiner Hand|Beyond my control'].forEach((label,k)=>button(tools,'choice',t(label),()=>{
    if(k!==turn%2)return retry('هل أختار هذا بنفسي، أم أتمنّى حدوثه؟|Kann ich das tun oder nur hoffen?|Can I do this myself or only hope for it?');
    if(++turn===opts.length)return pass();
    note.textContent='';q.textContent=t(opts[turn]);sound('place')
   }));return
  }
  opts.forEach((s,k)=>button(tools,'choice',t(s),()=>mode==='plan'?pass(t(s)):k===mode?pass():retry(tip)))
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()});
 d.showModal();
 i=HHPlace.get('l03',scenes.length-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{passed=false;i=0;render()});
 render()
}
window.HUDHUDL03={open};
if(location.hash==='#l03'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
