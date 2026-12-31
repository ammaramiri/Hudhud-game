(()=>{
'use strict';
let pages;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
pages=[
[0,'صباح جديد|Ein neuer Morgen|A new morning',((isGirl?"افتحي الستارتين لنكتشف نِعَم الله.":"افتح الستارتين لنكتشف نِعَم الله.")+"|Öffne beide Vorhänge und entdecke Allahs Gaben.|Open both curtains to discover Allah’s gifts."),'أرى ضوء الصباح وألوان التلال.|Ich sehe das Licht und die grünen Hügel.|I see morning light and green hills.'],
[1,'نعمة البصر|Sehen|Sight',((isGirl?"أين التفاحة الحمراء؟ المسيها.":"أين التفاحة الحمراء؟ المسها.")+"|Tippe auf den roten Apfel.|Find and tap the red apple."),'الحمد لله، ببصري أميّز الألوان.|Allah sei Dank! Ich kann Farben unterscheiden.|Praise be to Allah! I can tell colours apart.'],
[2,'نعمة السمع|Hören|Hearing',((isGirl?"جرّبي الجرس والخشب. هل يختلف الصوتان؟":"جرّب الجرس والخشب. هل يختلف الصوتان؟")+"|Probiere Glocke und Holz aus. Klingen sie gleich?|Try the bell and the wood. Do they sound alike?"),'للجرس رنين وللخشب طَقّة. الحمد لله على السمع.|Die Glocke klingt, Holz klopft. Danke, Allah, für mein Gehör.|A ring and a knock! Thank You, Allah, for hearing.'],
[3,'أصغي لصديقي|Ich höre zu|I listen','صديقي يروي قصة المطر. ماذا أفعل؟|Ein Freund erzählt vom Regen. Was tue ich?|My friend is telling a rain story. What do I do?','أشكر الله على السمع حين أُحسن الاستماع.|Ich zeige Allah meinen Dank, indem ich gut zuhöre.|Listening kindly is one way to thank Allah.'],
[4,'ماء للشرب|Trinkwasser|Drinking water',((isGirl?"ضعي الكوب تحت الصنبور بلمسة.":"ضع الكوب تحت الصنبور بلمسة.")+"|Tippe, um den Becher unter den Hahn zu stellen.|Tap to put the glass under the tap."),'الماء نعمة من الله. أحتاج إلى قليل منه.|Wasser ist ein Geschenk Allahs. Ich brauche nur wenig.|Water is a gift from Allah. I need just a little.'],
[5,'آخذ حاجتي|Nur so viel wie nötig|Just enough',((isGirl?"افتحي الصنبور ثم أغلقيه عند الخط.":"افتح الصنبور ثم أغلقه عند الخط.")+"|Dreh den Hahn auf und am Strich wieder zu.|Turn the tap on, then off at the line."),'حفظت الماء. آخذ ما أحتاج إليه.|Ich spare Wasser und nehme, was ich brauche.|I saved water by taking just enough.'],
[6,'نبتتي عطشى|Meine Pflanze hat Durst|My thirsty plant',((isGirl?"بقي ماء نظيف. المسي المرشّة لتسقي التربة.":"بقي ماء نظيف. المس المرشّة لتسقي التربة.")+"|Sauberes Wasser ist übrig. Tippe auf die Gießkanne.|There’s clean water left. Tap the can to water the soil."),'ومع العناية، أزهرت النبتة بعد أيام.|Nach einigen Tagen Pflege blüht sie.|After days of care, my plant blooms.'],
[8,'أتقاسم الطعام|Ich teile das Essen|Sharing food',((isGirl?"ضعي تفاحة وخبزة في كل طبق. المسي الطبقين.":"ضع تفاحة وخبزة في كل طبق. المس الطبقين.")+"|Gib jedem Teller einen Apfel und ein Brötchen. Tippe auf beide Teller.|Give each plate an apple and a roll. Tap each plate."),'لكلٍّ منّا نصيب. الحمد لله على الطعام.|Für jeden ist etwas da. Allah sei Dank für das Essen.|We both have a share. Praise be to Allah for food.'],
[9,'أحفظ ما بقي|Ich hebe etwas auf|Saving the rest',((isGirl?"شبعتُ. ضعي البرتقالة في العلبة لوقت لاحق.":"شبعتُ. ضع البرتقالة في العلبة لوقت لاحق.")+"|Ich bin satt. Lege die Orange für später in die Dose.|I’m full. Put the orange in the box for later."),'أحفظ الطعام بدلاً من رميه.|Ich hebe Essen auf, statt es wegzuwerfen.|I keep food instead of wasting it.'],
[11,'نعمة العافية|Gesundheit|Good health',((isGirl?"اختاري الحذاء للمشي أو البساط للتمدد.":"اختر الحذاء للمشي أو البساط للتمدد.")+"|Wähle die Schuhe zum Gehen oder die Matte zum Dehnen.|Choose shoes to walk or the mat to stretch."),'أشكر الله بالحركة التي أستطيعها.|Ich danke Allah und bewege mich, wie ich kann.|I thank Allah by moving in a way I can.'],
[10,'أساعد بيديّ|Ich helfe mit|Helping hands',((isGirl?"أعيدي الكرتين إلى السلة باللمس أو السحب.":"أعد الكرتين إلى السلة باللمس أو السحب.")+"|Bringe beide Bälle zum Korb. Tippe oder ziehe.|Tap or drag both balls into the basket."),'استخدمت يديّ لأجعل الطريق آمناً.|Mit meinen Händen habe ich den Weg frei gemacht.|I used my hands to clear the path.'],
[7,'شكري اليوم|Mein Dank heute|Gratitude today',((isGirl?"أيّ عمل تختارين اليوم لشكر الله؟":"أيّ عمل تختار اليوم لشكر الله؟")+"|Wie möchtest du Allah heute danken?|How will you thank Allah today?"),'الحمد لله على نِعَمه. أشكره بلساني وعملي.|Allah sei Dank! Ich danke ihm mit Worten und Taten.|Praise be to Allah! I thank Him with words and actions.']
];
});

function open({lang='ar',onClose,onComplete}={}){
 const T=x=>x.split('|')[['ar','de','en'].indexOf(lang)],d=document.createElement('dialog');
 d.className='gift01';d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';
 const el=(p,k,c,v)=>{const a=document.createElement(k);a.className=c;if(v)a.textContent=T(v);p.append(a);return a};
 const btn=(p,c,v,fn)=>{const a=el(p,'button',c,v);a.type='button';a.onclick=fn;return a};
 const body=el(d,'div','gBody'),head=el(body,'header','gHead');
 btn(head,'gExit','إلى الجناح|Zum Raum|Back to room',()=>d.close());
 el(head,'b','','أكتشف نعم الله|Allahs Gaben|Allah’s gifts');
 const num=el(head,'b',''),track=el(body,'progress','');track.max=pages.length;
 const main=el(body,'div','gMain'),title=el(main,'h2',''),view=el(main,'div','gView'),hint=el(main,'p',''),tools=el(main,'div','gTools');
 hint.setAttribute('aria-live','polite');title.tabIndex=-1;
 let i=0,done=false,timer,context;
 const sound=k=>window.HUDHUDSfx?.play(k,true);
 const next=btn(body,'gNext','',()=>{if(!done)return;if(++i<pages.length)render();else{window.HUDHUDProgress.mark('l01');onComplete?.();d.close()}});
 function art(n){view.style.backgroundImage='url("assets/l01/'+['senses','care','share'][Math.floor(n/4)]+'.webp")';view.style.backgroundPosition=(n%2?'100%':'0%')+' '+(n%4>=2?'100%':'0%')}
 function render(){
  HHPlace.put('l01',i);
  clearInterval(timer);done=false;next.disabled=true;tools.replaceChildren();view.replaceChildren();
  const [n,h,p,msg]=pages[i];title.textContent=T(h);hint.textContent=T(p);hint.className='';art(n);
  num.textContent=(i+1)+' / '+pages.length;track.value=i;
  next.textContent=T(i===11?'أنهي المرحلة|Abschließen|Finish':(window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"));
  title.focus({preventScroll:true});
  function win(){if(done)return;done=true;next.disabled=false;track.value=i+1;hint.className='gGood';hint.textContent=T(msg);sound('correct')}
  function fail(v){if(done)return;hint.textContent=T(v);hint.className='gTry';sound('retry')}
  function hot(x,y,w,label,fn,c=''){
   const a=btn(view,'gHot '+c,'',()=>{if(!done)fn(a)});a.setAttribute('aria-label',T(label));a.dataset.sfx='custom';
   Object.assign(a.style,{left:x+'%',top:y+'%',width:w+'%'});return a
  }
  function item(id,x,y,w){const a=el(view,'span','gItem');Object.assign(a.style,{left:x+'%',top:y+'%',width:w+'%',backgroundPosition:(id%3*50)+'% '+(id>2?100:0)+'%'});return a}
  function pair(a){if(a.disabled)return;a.disabled=true;a.classList.add('gHit');if(++count===2)win()}
  let count=0;
  function choices(labels,bad=-1){labels.forEach((v,j)=>btn(tools,'',v,()=>{if(done)return;if(j===bad)return fail('إذا قاطعته، فهل أسمع نهاية قصته؟|Wenn ich unterbreche, höre ich das Ende?|Will I hear the ending if I interrupt?');tools.children[j].classList.add('gChosen');win()}))}
  function move(a,x,y,tx,ty,accept){
   let start;
   a.onpointerdown=e=>{if(done||a.disabled)return;start=[e.clientX,e.clientY];a.setPointerCapture(e.pointerId)};
   const set=(x,y)=>{a.style.left=x+'%';a.style.top=y+'%'};
   const coords=e=>{let b=view.getBoundingClientRect();return [(e.clientX-b.left)*100/b.width,(e.clientY-b.top)*100/b.height]};
   a.onpointermove=e=>{if(start)set(...coords(e))};
   a.onpointercancel=()=>{start=null;set(x,y)};
   a.onpointerup=e=>{if(!start)return;let [u,v]=coords(e),tap=Math.hypot(e.clientX-start[0],e.clientY-start[1])<8;start=null;
    if(tap||Math.hypot(u-tx,(v-ty)*.7)<21)accept(a);else{set(x,y);fail((window.HUDHUDPlayer.address("قرّبها أكثر أو المسها.","قرّبيها أكثر أو المسيها.")+"|Zieh näher heran oder tippe.|Move closer or tap it."))}};
   a.onclick=e=>{if(!e.detail&&!a.disabled&&!done)accept(a)}
  }
  switch(i){
   case 0:[25,75].forEach((x,j)=>hot(x,50,50,j?'الستارة اليمنى|Rechts|Right curtain':'الستارة اليسرى|Links|Left curtain',a=>{a.style.left=j?'119%':'-19%';sound('cloth');pair(a)},'gCurtain'));break;
   case 1:[[28,25],[60,55],[86,37],[27,74]].forEach(([x,y],j)=>hot(x,y,18,'تفاحة|Apfel|Apple',a=>{if(j!==1)return fail((window.HUDHUDPlayer.address("هذه خضراء. ابحث عن الحمراء.","هذه خضراء. ابحثي عن الحمراء.")+"|Der ist grün. Suche den roten.|That one is green. Find the red one."));a.classList.add('gHit');win()}));break;
   case 2:{
    const mute=document.getElementById('mute');
    const soundLabel=()=>mute?.getAttribute('aria-pressed')==='false'?'كتم الصوت|Ton aus|Mute':'تشغيل الصوت|Ton an|Sound on';
    if(mute)btn(tools,'',soundLabel(),e=>{mute.click();e.currentTarget.textContent=T(soundLabel())});
    [28,76].forEach((x,j)=>hot(x,j?72:50,31,j?'خشب|Holz|Wood':'جرس|Glocke|Bell',a=>{
     if(j)sound('knock');else if(document.getElementById('mute')?.getAttribute('aria-pressed')==='false'&&window.AudioContext){
      context??=new AudioContext();const o=context.createOscillator(),g=context.createGain();o.frequency.value=980;g.gain.value=.09;g.gain.exponentialRampToValueAtTime(.0001,context.currentTime+.55);o.connect(g);g.connect(context.destination);o.start();o.stop(context.currentTime+.56)}
     a.textContent=T(j?'طَقّ|Klopf|Knock':'رَنِين|Ding|Ring');pair(a)}));break}
   case 3:choices(['أقاطعه بقصتي|Ich unterbreche|Interrupt','أسمع حتى ينتهي|Ich höre zu Ende|Listen to the end'],0);break;
   case 4:hot(50,74,25,'أضع الكوب|Becher hinstellen|Place glass',a=>{art(5);a.remove();win()},'gCup');break;
   case 5:{
    const fill=el(view,'span','gFill'),line=el(view,'span','gLine'),stream=el(view,'span','gStream');
    let level=0;
    const tap=hot(65,20,19,'الصنبور|Hahn|Tap',a=>{
     if(!timer){stream.hidden=false;sound('water');hint.textContent=T((window.HUDHUDPlayer.address("أغلقه عندما يصل الماء إلى الخط.","أغلقيه عندما يصل الماء إلى الخط.")+"|Am Strich schließen.|Stop at the line."));timer=setInterval(()=>{level=Math.min(80,level+4);fill.style.height=level*.14+'%';if(level===80){clearInterval(timer);stream.hidden=true;hint.textContent=T((window.HUDHUDPlayer.address("وصل الماء إلى الخط. أغلق الصنبور.","وصل الماء إلى الخط. أغلقي الصنبور.")+"|Jetzt zudrehen.|Close the tap now."))}},90)}
     else{clearInterval(timer);timer=null;stream.hidden=true;sound('shut');if(level>=80){a.disabled=true;win()}else fail((window.HUDHUDPlayer.address("لم يصل الماء إلى الخط. افتحه من جديد.","لم يصل الماء إلى الخط. افتحيه من جديد.")+"|Noch etwas Wasser. Öffne wieder.|A little more. Turn it on again."))}
    });stream.hidden=true;timer=null;break}
   case 6:{const a=hot(79,35,31,'أسقي|Gießen|Water',b=>{b.classList.add('gPour');sound('water');b.disabled=true;timer=setTimeout(()=>{b.remove();art(7);win()},950)},'gSprite');a.style.backgroundPosition='0% 100%';break}
   case 7:[27,73].forEach(x=>hot(x,53,35,'طبق|Teller|Plate',a=>{item(0,x-6,43,20);item(1,x+6,63,22);sound('place');pair(a)}));break;
   case 8:case 10:{
    const ball=i===10;
    if(ball){
     // Exact same scene layer as the background: front weave occludes the balls.
     const rim=el(view,'span','gBasketFront');
     Object.assign(rim.style,{position:'absolute',inset:'0',pointerEvents:'none',zIndex:'3',backgroundImage:'inherit',backgroundSize:'inherit',backgroundPosition:'inherit',backgroundRepeat:'no-repeat',clipPath:'polygon(82.1% 49.3%,83.4% 51%,86.1% 52.1%,89.5% 52.5%,92.4% 52%,95.1% 50.8%,96.5% 49.1%,96.7% 66.8%,81.8% 66.8%)'});
    }
    (ball?[4,5]:[2]).forEach((id,j)=>{
     let x=ball?24+j*32:12,y=ball?82:54,tx=ball?89:52,ty=ball?51:68;
     let label=ball?'كرة|Ball|Ball':'برتقالة|Orange|Orange';
     const a=hot(x,y,ball?8.5:22,label,()=>{},ball?'gBall':'gSprite');
     const sprite=ball?el(a,'span','gSprite'):a;
     sprite.style.backgroundPosition=(id%3*50)+'% '+(ball?100:0)+'%';
     move(a,x,y,tx,ty,b=>{b.disabled=true;b.classList.add('gMove');Object.assign(b.style,{left:(tx+(ball?j*5.2-2.6:0))+'%',top:(ty+(ball?j*.4:0))+'%',width:ball?'8.5%':'22%',...(ball?{zIndex:'2',filter:'none',pointerEvents:'none'}:{})});sound('place');if(++count===(ball?2:1))win()})
    });break}
   case 9:[31,76].forEach((x,j)=>hot(x,67,31,j?'أتمدد|Dehnen|Stretch':'أمشي|Gehen|Walk',a=>{a.classList.add('gHit');win();hint.textContent=T(j?'أتمدّد برفق وأحمد الله على العافية.|Ich dehne mich sanft und danke Allah.|I stretch gently and thank Allah.':'أمشي مع أسرتي وأحمد الله على العافية.|Ich gehe mit meiner Familie und danke Allah.|I walk with my family and thank Allah.')}));break;
   case 11:choices(['أصغي|Zuhören|Listen','أشارك|Teilen|Share','أساعد|Helfen|Help']);break
  }
 }
 d.oncancel=e=>{e.preventDefault();d.close()};
 d.onclose=()=>{clearTimeout(timer);clearInterval(timer);context?.close();d.remove();onClose?.()};
 document.body.append(d);d.showModal();
 i=HHPlace.get('l01',12-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{clearTimeout(timer);done=false;i=0;render()});
 render()
}
window.HUDHUDL01={open};
if(['#l01','#library','#quran'].includes(location.hash)){
 const start=location.hash==='#l01',param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 if(start)open({lang,onClose:()=>window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:document.getElementById('mute')?.getAttribute('aria-pressed')!=='false'}}))});
}
})();
