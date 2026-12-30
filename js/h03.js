(()=>{
'use strict';
let active;
function open({lang='ar',character,muted=false,onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const L={title:t('أدخل بيتي وأخرج منه|Kommen und Gehen|Coming and going'),exit:t('إلى المدخل|Zum Flur|Hallway'),next:t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue")),bag:t('حقيبة|Rucksack|Backpack'),shoe:t('حذاء|Schuh|Shoe'),ball:t('كرة|Ball|Ball'),hat:t('قبعة|Hut|Hat'),book:t('كتاب|Buch|Book'),water:t('ماء|Wasser|Water')};
 let park=false,timer;
 const sound=k=>{if(!muted)window.HUDHUDSfx?.play(k)};
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const pic=(p,k)=>{const a=el(p,'img');a.alt=L[k]||'';a.draggable=false;a.src='assets/h03/'+k+'.webp'+(k==='../h01/hall'?''+window.HHAssetQuery:''+window.HHAssetQuery);return a};
 const d=active=el(document.body,'dialog');d.id='trip3';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
 const head=el(d,'div','fhead'),btn=(p,c,s,fn)=>{const b=el(p,'button',c,s);b.type='button';b.onclick=()=>{if(!busy&&d.open)fn()};return b};
 const leave=()=>d.close();
 if(!onClose)L.exit=L.back=({ar:'إغلاق',de:'Schließen',en:'Close'})[lang];
 let busy=false,step=0,r,n,food,items,done,scene,tray,hint,finished=false;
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
 function bg(k){scene=el(main,'div','fscene');scene.style.backgroundImage='url("assets/h03/'+k+'.webp")';tray=el(main,'div','ftray')}
 function next(){step++;draw()}
 function ready(i,s=L.next){hint.textContent=t(i);tray.replaceChildren();btn(tray,'fgo',s,next)}
 function pop(e){if(!reduced)e.animate([{scale:.78},{scale:1.07},{scale:1}],{duration:340})}
 function move(b,target,fn,ms=370){
  if(!reduced){const a=b.getBoundingClientRect(),z=target.getBoundingClientRect();
   const x=z.left+z.width/2-a.left-a.width/2,y=z.top+z.height/2-a.top-a.height/2;
   b.style.zIndex=8;b.animate([{translate:'0 0'},{translate:x/2+'px '+(y/2-25)+'px',rotate:'-10deg',offset:.48},{translate:x+'px '+y+'px',scale:.78}],{duration:ms,fill:'forwards'})}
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
  frame(0);pic(actor,'bag');
  function aim(){
   const p=points.shift();
   if(!p)return ready(step===7?'وصلتُ إلى بيتي.|Ich bin zu Hause.|I’m home!':ok);
   const target=tag(item(null,p[0],p[1],13,19,()=>{
    target.remove();sound('tap');let i=0;
    if(!reduced)timer=setInterval(()=>frame(++i%4),95);
    place(actor,...box(p));wait(740,()=>{clearInterval(timer);frame(0);aim()})
   },'target'),'walk',hint.textContent);
   target.textContent='◎';pop(target)
  }aim()
 }
 function shoes(off){
  const sides=[t('يسار|Links|Left'),t('يمين|Rechts|Right')];
  let right=!off,remaining=2;
  const prompt=()=>right?(window.HUDHUDPlayer.address("المس الحذاء الأيمن.","المسي الحذاء الأيمن.")+"|Tippe auf den rechten Schuh.|Tap the right shoe."):(window.HUDHUDPlayer.address("المس الحذاء الأيسر.","المسي الحذاء الأيسر.")+"|Tippe auf den linken Schuh.|Tap the left shoe.");
  show('steps',off?'أخلع حذائي|Ich ziehe die Schuhe aus|Shoes off':'ألبس حذائي|Ich ziehe die Schuhe an|Shoes on',prompt());
  scene.style.backgroundImage='none';scene.classList.add('mat29');
  
  [25,75].forEach((x,i)=>{
   const leg=el(scene,'div','leg29');
   leg.style.left=(i*50)+'%';if(i===1)leg.style.transform='scaleX(-1)';
   const pose=n=>leg.style.backgroundPosition=n*50+'% 50%';
   pose(off?2:0);
   const b=tag(item(null,x,off?68:31,37,60,()=>{
    if(right!==!!i){hint.textContent=HUDHUDQuiz.hint(hint,'shoe',t(prompt()),lang,remaining);pop(leg);return}
    b.disabled=true;sound('cloth');
    if(!reduced)leg.animate([{transformOrigin:'50% 100%',scale:1},{scale:1.04},{scale:1}],{duration:480});
    wait(145,()=>{pose(1);wait(230,()=>{
     pose(off?0:2);right=!right;
     if(--remaining)hint.textContent=t(prompt());
     else ready('ألبس باليمين وأخلع باليسار أولاً.|Anziehen zuerst rechts, ausziehen zuerst links.|Right first to put them on, left first to take them off.')
    })})
   },'shoe29'),i?'right':'left',sides[i]);
   el(scene,'span','side',sides[i]).style[i?'right':'left']='2%';
  })
 }
 function say(k,a,b,words,label){
  show(k,a,b);const verse=el(tray,'div','verse',words);verse.lang='ar';
  btn(tray,'fgo',t(label),next)
 }
 function draw(){
  HHPlace.put('h03',step,{park});
  main.replaceChildren();d.scrollTop=0;main.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,13))+' / '+num(13);bar.style.width=Math.min(100,(step+1)*100/13)+'%';
  switch(step){
   case 0:
    show('exit','إلى أين أذهب؟|Wohin geht’s?|Where am I going?',(window.HUDHUDPlayer.address("أخبر أهلي بوجهتي. اختر رحلة.","أخبر أهلي بوجهتي. اختاري رحلة.")+"|Ich sage zu Hause Bescheid. Wähle ein Ziel.|I tell my family where I’m going. Pick a trip."));
    ['book','ball'].forEach((k,i)=>{const s=t(i?'الحديقة|Park|Park':'المدرسة|Schule|School'),b=tag(btn(tray,'route','',()=>{park=!!i;next()}),k,s);pic(b,k);el(b,'div','',s)});break;
   case 1:{
    show('bench',park?'حقيبة الحديقة|Für den Park|Park bag':'حقيبة المدرسة|Für die Schule|School bag',(window.HUDHUDPlayer.address("اسحب أغراضي إلى الحقيبة أو المسها.","اسحبي أغراضي إلى الحقيبة أو المسيها.")+"|Zieh die Sachen in den Rucksack oder tippe sie an.|Drag my things into the bag or tap them."));
    const bag=item('openbag',50,42,46,68.54,null,'pack29');
    const ks=park?['ball','water','hat']:['book','water'];
    const pocket=el(bag,'div','pocket29');
    const slots={book:[42,49,49,47],water:[69,49,19,49],ball:[39,45,43,43],hat:[53,56,47,30]};
    let packed=0;
    ks.forEach(k=>{
     const b=tag(btn(tray,'','',()=>{}),k,L[k]);pic(b,k);
     drag(b,bag,()=>{
      if(b.disabled||busy)return;
      b.disabled=true;
      const [x,y,w,h]=slots[k],obj=place(pic(pocket,k),x,y,w,h);
      obj.style.zIndex=k==='hat'?3:k==='water'?2:1;
      if(!reduced){
       const from=b.getBoundingClientRect(),to=obj.getBoundingClientRect();
       const dx=from.left+from.width/2-to.left-to.width/2,dy=from.top+from.height/2-to.top-to.height/2;
       const flight=b.querySelector('img');flight.style.animation='none';
       flight.animate([{translate:'0 0'},{translate:dx+'px '+(dy-to.height*.7)+'px',scale:.84,offset:.82},{opacity:0,translate:dx+'px '+(dy-to.height*.5)+'px',scale:.8}],{duration:355,fill:'forwards'});
       obj.animate([{top:'-12%',opacity:0},{top:'12%',opacity:1,offset:.3},{top:(y+3)+'%'},{top:y+'%'}],{delay:274,duration:355,fill:'both',easing:'ease-out'});
      }
      wait(635,()=>{
       b.remove();sound('place');if(++packed!==ks.length)return;
       const closed=pic(bag,'bag');closed.className='closed29';
       if(!reduced)closed.animate([{clipPath:'inset(100% 0 0)'},{clipPath:'inset(0 0 0)'}],{delay:430,duration:375,fill:'both'});
       wait(810,()=>{bag.replaceChildren(closed);sound('shut');ready('حقيبتي جاهزة.|Mein Rucksack ist gepackt.|My bag is packed.')})
      })
     })
    });break}
   case 2:case 10:shoes(step===10);break;
   case 3:say('exit','دعاء الخروج|Beim Verlassen des Hauses|Leaving home','أستعين بالله وأتوكل عليه.|Ich bitte Allah um Hilfe und vertraue Ihm.|I ask Allah for help and trust Him.','بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ.','قلتُ الدعاء|Ich habe das Bittgebet gesprochen|I said the prayer');break;
   case 4:show('exit','أخرج من بيتي|Ich gehe hinaus|I step outside',(window.HUDHUDPlayer.address("المس الدائرة لأخرج من الباب.","المسي الدائرة لأخرج من الباب.")+"|Tippe auf den Kreis an der Tür.|Tap the circle to walk out."));walk([45,99,51],[[46,48,25]]);break;
   case 5:show('path',park?'إلى الحديقة|Zum Park|To the park':'إلى المدرسة|Zur Schule|To school',(window.HUDHUDPlayer.address("المس الدوائر لأمشي معك.","المسي الدوائر لأمشي معك.")+"|Tippe auf die Kreise. Ich gehe mit!|Tap the circles to guide me."));walk([41,99,40],[[56,71,31],[60,56,24],park?[75,55,22]:[52,42,16]]);break;
   case 6:{
    show(park?'path':'../h01/desk',park?'ألعب بالكرة|Ballzeit|Ball time':'وقت الدرس|Unterricht|Class time',park?(window.HUDHUDPlayer.address("اسحب الكرة إلى الدائرة أو المسها.","اسحبي الكرة إلى الدائرة أو المسيها.")+"|Zieh den Ball zum Kreis oder tippe ihn an.|Drag the ball to the circle or tap it."):(window.HUDHUDPlayer.address("ضع الكتاب على الطاولة بالسحب أو اللمس.","ضعي الكتاب على الطاولة بالسحب أو اللمس.")+"|Zieh das Buch auf den Tisch oder tippe es an.|Drag the book to the desk or tap it."));
    const k=park?'ball':'book',x=park?75:50,y=park?54:63,z=item(null,x,y,17,25,null,'target');
    send(k,park?[32,82,21,30]:null,z,()=>{z.remove();pop(item(k,x,y,park?12:28,park?18:37));ready('حان وقت العودة.|Zeit für den Heimweg.|Time to go home.')});break}
   case 7:show('house','أعود إلى بيتي|Wieder zu Hause|Back home',(window.HUDHUDPlayer.address("المس باب بيتي.","المسي باب بيتي.")+"|Tippe auf die Haustür.|Tap my front door."));walk([44,99,48],[[50,65,30]]);break;
   case 8:say('house','أذكر الله عند الدخول|Beim Eintreten|Entering home','عندما أدخل أقول|Beim Eintreten sage ich|As I enter I say','بِسْمِ اللَّهِ','دخلتُ باسم الله|Im Namen Allahs trete ich ein|I enter in Allah’s name');break;
   case 9:say('../h01/hall','أسلّم على أهلي|Ich grüße meine Familie|I greet my family','أقول لأهلي بصوت لطيف|Ich sage freundlich|I say gently','السَّلَامُ عَلَيْكُمْ وَرَحْمَةُ اللَّهِ وَبَرَكَاتُهُ','ألقيتُ السلام|Ich habe gegrüßt|I greeted my family');break;
   case 11:{
    show('rack','أرتّب حذائي|Schuhe aufräumen|I put my shoes away',(window.HUDHUDPlayer.address("ضع الحذاءين على الرفّ بالسحب أو اللمس.","ضعي الحذاءين على الرفّ بالسحب أو اللمس.")+"|Zieh beide Schuhe aufs Regal oder tippe sie an.|Drag both shoes onto the shelf or tap them."));
    scene.style.aspectRatio='2';let n=0;
    [40,55].forEach((x,i)=>send('shoe',[37+i*22,79,18,33],item(null,48,17,70,34),()=>{pop(item('shoe',x,17,15,27));if(++n===2)ready(ok)}));break}
   case 12:{
    show('bench','أعلّق حقيبتي|Rucksack aufhängen|I hang up my bag',(window.HUDHUDPlayer.address("اسحب الحقيبة إلى العلّاقة أو المسها.","اسحبي الحقيبة إلى العلّاقة أو المسيها.")+"|Zieh den Rucksack zum Haken oder tippe ihn an.|Drag the bag to the hook or tap it."));
    const hook=item(null,24,10,13,18,null,'target');
    send('bag',[69,43,34,48],hook,()=>{hook.remove();pop(item('bag',24,31,34,48));ready('المدخل مرتّب الآن.|Der Flur ist aufgeräumt.|The hallway is tidy.')});break}
   case 13:{
    show('bench','عدتُ بالسلامة|Wieder da!|Home again!','ذكرتُ الله وسلّمتُ على أهلي ورتّبتُ أغراضي.|Ich habe an Allah gedacht, gegrüßt und aufgeräumt.|I remembered Allah, greeted my family and tidied up.');
    item('bag',24,31,34,48);
    btn(tray,'fgo',L.exit,leave);btn(main,'again',t('رحلة أخرى|Noch ein Ausflug|Another trip'),()=>{step=0;draw()});
    if(!finished){finished=true;sound('reward');window.HUDHUDProgress?.mark('h03');onComplete?.()}break}
  }
 }
 const checkpoint=HHPlace.get('h03',12);
 if(checkpoint?.at){
   step=checkpoint.at;
   const data=checkpoint.data||{};
   if(Object.hasOwn(data,"park"))park=data.park;
   HHPlace.restart(d,lang,()=>{clearTimeout(timer);park=false;busy=false;step=0;draw()});
 }
 draw();d.showModal()
}
window.HUDHUDH03={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#home-trip')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
