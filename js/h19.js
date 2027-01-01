(()=>{
'use strict';
let active;
function open({lang='ar',character,muted=false,onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)],num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const L={title:t('أختلف وأُصلح خطئي|Streiten und Fehler wiedergutmachen|I disagree and make amends'),exit:t('غرفة الأسرة|Familienzimmer|Family room'),next:t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue")),car:t('السيارة|Auto|Car'),clock:t('الساعة الرملية|Sanduhr|Hourglass'),cup:t('الكوب|Becher|Cup'),cube:t('المكعب|Würfel|Cube'),beam:t('القطعة الطويلة|Langer Stein|Long block'),roof:t('السقف|Dach|Roof'),train:t('قطار|Zug|Train'),cloth:t('منديل|Tuch|Cloth')};
 let timer,route,fresh,apart;
 const sound=k=>{if(!muted)window.HUDHUDSfx?.play(k)};
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const pic=(p,k)=>{const a=el(p,'img');a.alt=L[k]||'';a.draggable=false;a.src=['beam','cube','roof'].includes(k)?'assets/room71/'+k+'.svg':(k==='train'?'assets/parents/':k==='cloth'?'assets/h07/':'assets/h19/')+k+'.webp'+(['car','beam','cube','roof'].includes(k)?''+window.HHAssetQuery:'');return a};
 const d=active=el(document.body,'dialog');d.id='mend19';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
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
 function bg(k){scene=el(main,'div','fscene');scene.style.backgroundImage='url("assets/h19/'+k+'.webp")';tray=el(main,'div','ftray');HUDHUDQuiz.mix(tray,'.answer');}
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
  function reset(){ghost?.remove();ghost=null;start=null;b.style.opacity=1}
  b.addEventListener('lostpointercapture',reset);
  b.addEventListener('pointercancel',reset);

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
  function frame(i){img.src='assets/walk-directional/'+who+'-back-'+i+'.webp'}
  frame(0);
  function aim(){
   const p=points.shift();
   if(!p)return ready('ابتعدتُ قليلاً. أستطيع أن أتمهّل.|Jetzt habe ich Platz zum Nachdenken.|Now I have room to pause.');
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
 const say=s=>{hint.textContent=t(s)};
 function road(x){
  const c=item('car',x,48,28,25);
  for(const [a,b] of [[15,'أخي|Bruder|Brother'],[85,'أنا|Ich|Me']])item(null,a,71,26,13,null,'owner').textContent=t(b);
  return c
 }
 function run(back){
  const from=back?85:15,to=100-from,c=road(from);c.remove();
  const z=item(null,to,48,27,25,null,'zone'),car=tag(item('car',from,48,28,25,()=>{}),'car',L.car);
  if(back)car.querySelector('img').style.scale='-1 1';
  drag(car,z,()=>{
   if(route===2&&back){const train=scene.querySelector('.swapTrain');train.style.transition=reduced?'none':'left .8s';train.style.left='80%'}
   car.disabled=true;z.remove();sound('turn');car.style.left=to+'%';
   wait(830,()=>ready(back?'عاد الدور إلى أخي.|Mein Bruder ist wieder dran.|It’s my brother’s turn again.':'وصلت السيارة إليّ!|Jetzt habe ich das Auto!|The car reached me!'))
  })
 }
 const tower=[['beam',50,81,22,17],['cube',50,65.6,13,19],['roof',50,51.25,17,15]];
 const fallen=[['beam',53,81,22,17],['cube',32,80,13,19],['roof',77,77,17,15]];
 function pile(parts){return parts.map(a=>item(...a))}
 function build(){
  let stage=0,target;
  const prompts=['أبدأ بقاعدة طويلة.|Zuerst der lange Stein.|Start with a long base.','الآن أضع المكعب.|Jetzt kommt der Würfel.|Now add the cube.','أضع السقف في الأعلى.|Zum Schluss das Dach.|Put the roof on top.'];
  function slot(){say(prompts[stage]);target=item(null,...tower[stage].slice(1),null,'zone')}
  slot();
  const pieces=(apart?['roof','beam','cube']:['roof','beam']).map(k=>{const b=tag(item(...(k==='beam'?['beam',17,79,22,17]:k==='cube'?['cube',34,78,13,19]:fallen[2]),()=>{},'block71'),k,L[k]);return [k,b]});
  function bind(){for(const [k,b] of pieces)drag(b,target,()=>{
   if(k!==tower[stage][0]){pop(b);say(prompts[stage]);return}
   move(b,target,()=>{b.remove();target.remove();sound('place');pop(item(...tower[stage++]));if(stage===1&&!apart){
      say('أخي يضع المكعب، وأنا أضع السقف.|Mein Bruder setzt den Würfel auf. Ich lege das Dach darauf.|My brother adds the cube. I’ll add the roof.');
      const cube=item('cube',31,78,...tower[1].slice(3));
      if(!reduced)cube.animate([{left:'31%',top:'78%'},{left:'41%',top:'48%'},{left:'50%',top:tower[1][2]+'%'}],{duration:790,fill:'forwards'});
      else place(cube,...tower[1].slice(1));
      wait(920,()=>{stage++;slot();bind()});
     }else if(stage<3){slot();bind()}else ready('عاد البرج من جديد!|Der Turm steht wieder!|The tower is back up!')})
  })}
  bind()
 }
 function paint(mode){
  const parts=[['sun',30,29,14,21],['house',58,54,30,41],['grass',47,77,58,8],['sky',47,47,66,65]];
  return parts.map(([k,...box],i)=>{
    const part=item(null,...box,null,'crayon '+k);el(part,'i');if(k==='sky')scene.prepend(part);
    if(mode==='wet'&&i!==2)part.classList.add('blurred');
    if(mode==='blank'||(mode==='dry'&&i!==2))part.classList.add('faint');
    return part
  })
 }
 function spill(){
  const c=item('cup',84,52,18,26,null,'tipped71');c.querySelector('img').style.scale='-1 1';
  if(step===11&&!reduced)c.animate([{left:'90%',top:'41%',rotate:'90deg'},{left:'84%',top:'52%',rotate:'0deg'}],{duration:280,easing:'ease-in'});
  item(null,71,52,17,5,null,'runoff71');
  return [[59,46],[34,33],[46,62]].map(([x,y])=>item(null,x,y,26,24,null,'water'))
 }
 function draw(){
  if(step>=2&&step<=4&&![0,1,2].includes(route))step=1;
  HHPlace.put('h19',step,{route,fresh,apart});
  d.querySelectorAll('.ffly').forEach(copy=>copy.remove());
  main.replaceChildren();d.scrollTop=0;main.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,18))+' / '+num(18);
  bar.style.width=Math.min(100,(step+1)*100/18)+'%';
  const chapter=step<5?'١ · السيارة|1 · Das Auto|1 · The car':step<11?'٢ · البرج|2 · Der Turm|2 · The tower':'٣ · الرسمة|3 · Das Bild|3 · The drawing';
  if(step<18)el(main,'div','chapter',t(chapter));
  switch(step){
   case 0:{
    show('road','سيارة واحدة نريدها معاً|Ein Auto für zwei|One car for two','أريد السيارة وأخي يلعب بها. ألمسها لأعرف رأيه.|Ich möchte das Auto. Tippe darauf, um meinen Bruder zu fragen.|I want the car. Tap it to ask my brother.');
    road(15).remove();
    const c=tag(item('car',15,48,28,25,()=>{c.disabled=true;sound('tap');ready('قال أخي «لم أنتهِ من اللعب بعد».|„Ich bin noch nicht fertig“, sagt mein Bruder.|My brother says, “I’m still playing.”')}),'listen',L.car);break}
   case 1:
    show('road','كيف نتّفق؟|Wie einigen wir uns?|What could work for us both?','أخي ما زال يلعب. ماذا أقترح؟|Mein Bruder spielt noch. Was schlage ich vor?|My brother is still playing. What could I suggest?');road(15);
    choice('turn','نتناوب بالساعة الرملية.|Wir wechseln uns mit der Sanduhr ab.|Take turns with a sand timer.',()=>{route=0;next()});
    choice('grab','آخذها من يده.|Ich nehme sie ihm weg.|Take it from him.',()=>say('أخي لم يوافق. أطلب أن ألعب بعده أو أقترح لعبة معاً.|Er ist nicht einverstanden. Finde eine Lösung für beide.|He hasn’t agreed. Find a way for us both to play.'));
    choice('team','نلعب معاً.|Wir spielen zusammen.|Play together.',()=>{route=1;next()});
    choice('swap','أعرض عليه قطاري مقابل السيارة.|Ich biete meinen Zug zum Tausch an.|Offer to swap my train for the car.',()=>{route=2;next()});break;
   case 2:{
    show('road','وافق أخي!|Mein Bruder ist dabei!|My brother agrees!',[
     (window.HUDHUDPlayer.address("اقلب الساعة بلمسة. لأخي الدور الأول.","اقلبي الساعة بلمسة. لأخي الدور الأول.")+"|Tippe auf die Sanduhr. Mein Bruder beginnt.|Tap to flip the timer. My brother goes first."),
     (window.HUDHUDPlayer.address("نبني محطة. انقل السقف إلى العلامة أو المسه.","نبني محطة. انقلي السقف إلى العلامة أو المسيه.")+"|Wir bauen eine Station. Zieh das Dach aufs Feld oder tippe darauf.|Let’s build a station. Drag the roof to the mark or tap it."),
     (window.HUDHUDPlayer.address("قال «أحب القطار!» اسحبه إليه أو المسه.","قال «أحب القطار!» اسحبيه إليه أو المسيه.")+"|„Gern!“ Zieh den Zug zu ihm oder tippe darauf.|“Yes, please!” Drag the train to him or tap it.")][route]);
    road(15);
    if(!route){
     const clock=tag(item('clock',50,74,20,39,()=>{clock.disabled=true;sound('turn');
      if(!reduced)clock.animate([{rotate:'0deg'},{rotate:'180deg'}],{duration:480,fill:'forwards'});
      const strip=item(null,50,94,34,4,null,'sand');if(!reduced)strip.animate([{scale:'1 1'},{scale:'0 1'}],{duration:1900,fill:'forwards'});
      wait(1900,()=>{strip.remove();ready('انتهى دور أخي. الآن دوري.|Jetzt bin ich dran.|My turn now.')})
     }),'clock',L.clock)
    }else if(route===1){item('cube',50,29,13,19);deliver('roof',[55,79,21,24],[50,13.2,16,14],'نرسل السيارة من بيت إلى بيت.|Wir schicken das Auto von Haus zu Haus.|Let’s send the car from house to house.')}
    else deliver('train',[80,23,20,25],[18,23,20,25],'أعطيتُ أخي القطار برضاه.|Wir haben den Tausch vereinbart.|We agreed to trade toys.');break}
   case 3:case 4:{
    const back=step===4;
    show('road',back?['أحفظ دوري ودوره|Wir wechseln uns ab|We take turns','نعيد السيارة معاً|Zurück geht’s|Back we go','انتهى التبادل|Wir tauschen zurück|We swap back'][route]:'دوري الآن|Jetzt bin ich dran|My turn',back?(window.HUDHUDPlayer.address("أُعيد السيارة لأخي. اسحبها أو المسها.","أُعيد السيارة لأخي. اسحبيها أو المسيها.")+"|Bring das Auto zurück. Ziehen oder antippen.|Drag or tap the car to return it."):(window.HUDHUDPlayer.address("حرّك السيارة نحوي بالسحب أو اللمس.","حرّكي السيارة نحوي بالسحب أو اللمس.")+"|Zieh das Auto zu mir oder tippe es an.|Drag the car to me or tap it."));
    if(route===1){item('cube',50,29,13,19);item('roof',50,13.2,16,14)}
    if(route===2)item('train',18,23,20,25,null,'swapTrain');
    if(route===0)item('clock',50,77,15,30);
    run(back);break}
   case 5:{
    show('rug','بنيتُ برجاً|Mein Turm|My tower',(window.HUDHUDPlayer.address("دفع أخي السيارة نحو البرج. المس السيارة لترى ما حدث.","دفع أخي السيارة نحو البرج. المسي السيارة لتري ما حدث.")+"|Mein Bruder hat das Auto angestoßen. Tippe darauf.|My brother pushed the car. Tap it to see what happened."));
    const blocks=pile(tower),car=tag(item('car',13,84,17,13,()=>{
     car.disabled=true;car.style.left='32.7%';wait(500,()=>{
      sound('place');car.style.left='14%';
      blocks.forEach((b,i)=>{const [,x,y,w,h]=fallen[i];place(b,x,y,w,h);
       if(!reduced){
        const end={left:x+'%',top:y+'%',rotate:'0deg'};
        const frames=i===0?[{left:'50%'},{left:x+'%'}]:[
         {left:'50%',top:tower[i][2]+'%',rotate:'0deg'},
         {left:(50+x)/2+'%',top:(tower[i][2]-5)+'%',rotate:(i===1?-30:35)+'deg',offset:.33},
         {...end,offset:.77},{...end,top:(y-2)+'%',rotate:(i===1?4:-5)+'deg',offset:.89},end];
        b.animate(frames,{duration:[220,610,755][i],easing:'ease-in-out'})
       }});
      wait(800,()=>ready('سقط برجي. أشعر بالغضب!|Mein Turm ist umgefallen. Ich bin wütend!|My tower fell. I feel angry!'))
     })
    }),'bump',L.car);break}
   case 6:
    show('rug','أتوقّف قبل أن أردّ|Erst mal Abstand|I pause before replying',(window.HUDHUDPlayer.address("المس الدائرة لأبتعد عن البرج قليلاً.","المسي الدائرة لأبتعد عن البرج قليلاً.")+"|Tippe auf den Kreis für etwas Abstand.|Tap the circle to step away."));pile(fallen);walk([15,97,40],[[18,65,33]]);break;
   case 7:{
    show('calm','أستعيذ بالله|Ich suche Schutz bei Allah|I seek refuge in Allah','أقول بهدوء، ثم آخذ وقتي.|Ich spreche in Ruhe und lasse mir Zeit.|I say these words and take my time.');
    el(tray,'div','verse hh-sacred','أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ').lang='ar';
    if(lang!=='ar')el(tray,'div','',t('|Ich suche bei Allah Schutz vor dem verfluchten Satan.|I seek refuge in Allah from the accursed Satan.'));
    choice('pause','أحتاج لحظة أخرى.|Ich brauche noch Zeit.|I need a moment.',()=>{say('لا بأس، أتكلم حين أكون مستعدّاً.|Ich darf mir Zeit lassen.|I can take my time.');pop(scene)});
    choice('talk','يمكنني الكلام الآن.|Jetzt kann ich reden.|I can talk now.',next,'fgo');break}
   case 8:
    show('rug','أصف ما أزعجني|Was hat mich geärgert?|What upset me?','أقول لأخي ما حدث دون إهانة.|Ich sage, was passiert ist, ohne zu beleidigen.|I tell my brother what happened without insults.');pile(fallen);
    choice('accuse','أنت تفسد كل شيء دائماً!|Du machst immer alles kaputt!|You always ruin everything!',()=>say('أصف ما حدث وما شعرتُ به. لا أعرف بعد ما قصده أخي.|Ich kenne seine Absicht noch nicht. Wie fühle ich mich?|I don’t know what he meant to do. How do I feel?'));
    choice('feel','غضبتُ حين سقط برجي. ماذا حدث؟|Ich war wütend, als der Turm fiel. Was ist passiert?|I felt angry when my tower fell. What happened?',next);
    choice('request','حزنتُ على برجي. هل نُبعِد السيارة؟|Das macht mich traurig. Können wir das Auto wegstellen?|I’m sad about my tower. Could we move the car away?',next);break;
   case 9:
    show('rug','أسمع أخي|Ich höre zu|I listen','قال «آسف، لم أقصد ذلك. هل أبني معك؟»|„Tut mir leid, das war keine Absicht. Darf ich mitbauen?“|“I’m sorry. It was an accident. May I help rebuild?”');pile(fallen);
    choice('together','نعم، لنَبْنِه معاً.|Ja, lass uns zusammen bauen.|Yes, let’s build together.',()=>{apart=false;next()});
    choice('space','شكراً، أريد أن أبنيه بنفسي الآن.|Danke, ich möchte jetzt allein bauen.|Thank you. I’d like to build alone now.',()=>{apart=true;next()});break;
   case 10:
    show('rug',apart?'أعيد بناء البرج|Ich baue wieder auf|I rebuild':'نبني معاً|Wir bauen zusammen|We build together',(window.HUDHUDPlayer.address("اسحب القطع أو المسها.","اسحبي القطع أو المسيها.")+"|Ziehen oder antippen.|Drag or tap the blocks."));build();break;
   case 11:{
    show('paper','رسمة أختي|Das Bild meiner Schwester|My sister’s picture',(window.HUDHUDPlayer.address("اصطدمتُ بالكوب وأنا وحدي. المسه لترى ما حدث.","اصطدمتُ بالكوب وأنا وحدي. المسيه لتري ما حدث.")+"|Ich bin allein und stoße den Becher um. Tippe darauf.|I’m alone and knock over the cup. Tap it to see what happened."));
    const art=paint('good'),cup=tag(item('cup',90,41,18,26,()=>{
     cup.remove();sound('cloth');spill().forEach(b=>pop(b));art.filter((_,i)=>i!==2).forEach(b=>b.classList.add('blurred'));ready('ابتلّت الورقة! أُجفّفها بسرعة.|Das Papier ist nass! Schnell trocknen.|The paper is wet! I’ll dry it quickly.')
    }),'cup',L.cup);cup.style.rotate='-90deg';break}
   case 12:{
    show('paper','أُجفّف الورقة|Vorsichtig trocknen|I blot the paper',(window.HUDHUDPlayer.address("المس كل بقعة أو اسحب المنديل إليها.","المسي كل بقعة أو اسحبي المنديل إليها.")+"|Tippe auf jeden Fleck oder zieh das Tuch darauf.|Tap each wet spot or drag the cloth onto it."));
    paint('wet');const drops=spill();let pending=3;
    const cloth=tag(btn(tray,'','',()=>{}),'cloth',L.cloth);pic(cloth,'cloth');
    function blot(b){if(b.used||busy)return;b.used=true;move(cloth,b,()=>{
     cloth.getAnimations?.().forEach(a=>a.cancel());b.remove();sound('cloth');
     if(!--pending)ready('جفّت الورقة، لكن الألوان سالت.|Das Papier ist trocken, die Farben sind verwischt.|The paper is dry, but the colors ran.')
    },240)}
    for(const [i,b] of drops.entries()){
     const spot=tag(item(null,...[[59,46],[34,33],[46,62]][i],24,22,()=>{spot.remove();blot(b)},'wetSpot'),'spot'+i,t('بقعة ماء|Wasserfleck|Wet spot')+' '+num(i+1));
     b.spot=spot
    }
    function wipe(b){if(b&&!b.used&&!busy){b.spot.remove();blot(b)}}
    drag(cloth,scene,()=>wipe(drops.find(b=>!b.used)),e=>{for(const b of drops){if(b.used)continue;const r=b.getBoundingClientRect();if(e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){wipe(b);break}}});break}
   case 13:
    show('paper','لم يرني أحد|Niemand hat es gesehen|Nobody saw me','عادت أختي. سألتني «ماذا حدث لرسمتي؟»|Meine Schwester kommt zurück. „Was ist passiert?“|My sister comes back. “What happened to my picture?”');paint('wet');
    choice('hide','أضع الرسمة في الدرج وأصمت.|Ich verstecke das Bild.|I hide the picture.',()=>say('ستبحث أختي عن رسمتها. ماذا حدث فعلاً؟|Sie wird ihr Bild suchen. Was ist passiert?|She’ll look for her picture. What happened?'));
    choice('truth','صدمتُ الكوب فانسكب الماء. جفّفتُ الورقة.|Ich habe den Becher umgestoßen und das Blatt getrocknet.|I knocked over the cup and dried the paper.',next);
    choice('blame','ربما فعلها أخي.|Vielleicht war es mein Bruder.|Maybe my brother did it.',()=>say('أنا من صدم الكوب. لا أتّهم أخي.|Ich war es. Ich beschuldige ihn nicht.|I did it. I won’t blame him.'));break;
   case 14:
    show('paper','أعتذر لأختي|Ich entschuldige mich|I apologise','قالت «تعبتُ كثيراً في رسمها».|„Ich habe mir so viel Mühe gegeben.“|“I worked so hard on that picture.”');paint('wet');
    choice('sorry','أعتذر لأنني أفسدتُ رسمتك. كيف أساعدك؟|Es tut mir leid, dass ich dein Bild beschädigt habe. Wie kann ich helfen?|I’m sorry I spoiled your picture. How can I help?',next);
    choice('small','إنها ورقة فقط!|Das ist doch nur Papier!|It’s only paper!',()=>say('الرسمة مهمّة لها. أُقدّر جهدها.|Ihr Bild ist ihr wichtig.|Her work matters to her.'));break;
   case 15:
    show('paper','أستأذن قبل الإصلاح|Ich frage zuerst|I ask first','قالت «أريد أن نرسم معاً». ماذا أقترح؟|„Ich möchte mit dir malen.“ Was schlage ich vor?|“I’d like us to draw together.” What could I suggest?');paint('wet');
    choice('fix','هل نُعيد تلوين رسمتك؟|Malen wir die Farben nach?|Shall we restore the colors?',()=>{fresh=false;next()});
    choice('new','هل نبدأ على ورقة جديدة؟|Nehmen wir ein neues Blatt?|Shall we start on fresh paper?',()=>{fresh=true;next()});break;
   case 16:{
    show('paper',fresh?'قالت «نعم، ورقة جديدة».|„Ja, ein neues Blatt.“|“Yes, fresh paper.”':'قالت «نعم، نلوّنها».|„Ja, malen wir nach.“|“Yes, let’s restore it.”',(window.HUDHUDPlayer.address("أعِد ألوان الرسمة الأصلية. اختر لوناً ثم المس الشكل.","أعيدي ألوان الرسمة الأصلية. اختاري لوناً ثم المسي الشكل.")+"|Gib dem Bild seine ursprünglichen Farben zurück. Wähle eine Farbe und tippe auf die Form.|Restore the drawing’s original colors. Pick a color, then tap the shape."));
    const pieces=paint(fresh?'blank':'dry'),colors=['#f7ad12','#db6124','#208577','#4f9ecc'];
    let ink=null,left=fresh?4:3;
    const swatches=['أصفر|Gelb|Yellow','برتقالي|Orange|Orange','أخضر|Grün|Green','أزرق|Blau|Blue'].map((s,i)=>{
     const b=choice('ink'+i,s,()=>{ink=colors[i];swatches.forEach(x=>x.setAttribute('aria-pressed',String(x===b)));say((window.HUDHUDPlayer.address("الآن المس الشكل المنقّط.","الآن المسي الشكل المنقّط.")+"|Tippe auf eine gestrichelte Form.|Tap an outlined shape."))},'swatch');b.style.borderBottom='9px solid '+colors[i];return b
    });
    ['الشمس|Sonne|Sun','البيت|Haus|House','العشب|Gras|Grass','السماء|Himmel|Sky'].forEach((label,i)=>{if(!fresh&&i===2)return;
     const b=tag(item(null,...[[30,29,19,27],[58,49,32,45],[47,78,56,13],[60,23,30,15]][i],()=>{
      if(!ink){say((window.HUDHUDPlayer.address("اختر لوناً أولاً.","اختاري لوناً أولاً.")+"|Wähle erst eine Farbe.|Choose a color first."));return}
      if(ink!==colors[i]){
        say(['الشمس صفراء.|Die Sonne ist gelb.|The sun is yellow.','البيت برتقالي.|Das Haus ist orange.|The house is orange.','العشب أخضر.|Das Gras ist grün.|The grass is green.','السماء زرقاء.|Der Himmel ist blau.|The sky is blue.'][i]);return
      }
      pieces[i].style.setProperty('--ink19',ink);pieces[i].classList.remove('faint');b.remove();pop(pieces[i]);sound('place');
      if(!--left)ready('أكملنا رسمتنا معاً.|Wir sind fertig!|We finished our picture together!')
     },'paintHere'),'part'+i,t(label))
    });break}
   case 17:
    show('listening','أترك لها وقتاً|Ich gebe ihr Zeit|I give her time','قالت «شكراً لمساعدتك. ما زلتُ حزينة وأريد بعض الوقت».|„Danke. Ich bin noch traurig und brauche Zeit.“|“Thank you. I’m still sad and need some time.”');
    choice('force','اعتذرتُ، سامحيني الآن!|Ich habe mich entschuldigt. Verzeih mir sofort!|I said sorry. Forgive me now!',()=>say('يمكنها أن تحتاج إلى وقت، حتى بعد اعتذاري.|Sie darf sich Zeit lassen.|She can take her time, even after I apologise.'));
    choice('respect','خذي وقتك، أنا هنا حين تريدين الكلام.|Lass dir Zeit. Ich bin da, wenn du reden möchtest.|Take your time. I’m here when you want to talk.',next);break;
   case 18:
    show('rug','أصلحتُ خطئي|Ich habe es wiedergutgemacht|I made amends',fresh?'اتفقنا على اللعب، وبنينا البرج ورسمنا رسمة جديدة.|Wir haben uns geeinigt, gebaut und neu gemalt.|We agreed on a game, rebuilt and drew a new picture.':'اتفقنا على اللعب وعاد البرج وأصلحنا الرسمة.|Wir haben uns geeinigt, gebaut und das Bild gerettet.|We agreed on a game, rebuilt and restored the picture.');
    pile(tower);item('car',17,79,22,20);item('clock',83,70,15,32);
    btn(tray,'fgo',L.exit,leave);choice('again','أجرّب حلاً آخر|Anders spielen|Try another solution',()=>{step=0;draw()});
    if(!finished){finished=true;sound('reward');window.HUDHUDProgress?.mark('h19');onComplete?.()}break
  }
 }
 const checkpoint=HHPlace.get('h19',17);
 if(checkpoint?.at){
   step=checkpoint.at;
   const data=checkpoint.data||{};
   if(Object.hasOwn(data,"route"))route=data.route;if(Object.hasOwn(data,"fresh"))fresh=data.fresh;if(Object.hasOwn(data,"apart"))apart=data.apart;
   HHPlace.restart(d,lang,()=>{clearTimeout(timer);route=fresh=apart=undefined;busy=false;step=0;draw()});
 }
 draw();d.showModal()
}
window.HUDHUDH19={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#make-amends')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
