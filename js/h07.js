/* One kitchen story, shared by all three recipes. */
(()=>{
'use strict';
const recipes=[
 ['fried','egg','tomato','cucumber'],
 ['salad','apple','banana','berry'],
 ['toast','bread','cheese','tomato','cucumber']
];
const labels={
 ar:'المطبخ|أُعِدّ وجبةً لأسرتي|بيض مقليّ مع الخضار|سلطة الفواكه|شطائر الجبن|خبز|جبن|خيار|طماطم|تفاح|موز|فراولة|طبق|كوب ماء|علبة|غطاء|فوطة|سلّة|أكمل|وجبة أخرى|إلى المطبخ',
 de:'Küche|Essen für meine Familie|Spiegelei mit Gemüse|Obstsalat|Käsebrote|Brot|Käse|Gurke|Tomate|Apfel|Banane|Erdbeere|Teller|Wasser|Dose|Deckel|Tuch|Korb|Weiter|Noch ein Gericht|Zur Küche',
 en:'Kitchen|A family meal|Fried eggs with vegetables|Fruit salad|Cheese sandwiches|Bread|Cheese|Cucumber|Tomato|Apple|Banana|Strawberry|Plate|Water|Box|Lid|Cloth|Basket|Next|Another meal|Back to kitchen'
};
const names='exit title fried salad toast bread cheese cucumber tomato apple banana berry plate water box lid cloth basket next replay back'.split(' ');
const story=[
 ['ماذا نُحضّر اليوم؟','Was machen wir heute?','What shall we make?'],
 ['أختار وجبةً بعد غسل يديّ.','Hände gewaschen? Wähle ein Gericht.','Hands washed? Choose a meal.'],
 ['أجمع المكوّنات','Ich sammle die Zutaten','I gather the ingredients'],
 ['أفتح الثلاجة','Kühlschrank öffnen','Open the fridge'],
 ['أسحب المكوّنات إلى السلّة أو ألمسها.','Tippe die Zutaten von der Liste an.','Tap the foods on the list to fill the basket.'],
 ['نترك هذا لوجبة أخرى. ابحث عن الصور الملوّنة.','Das bleibt für später. Suche die bunten Zutaten.','Save that for later. Find the pictures still in colour.'],
 ['كم حصة نحتاج؟','Wie viele Portionen?','How many portions?'],
 ['لكلّ واحد منّا طبق. أختار عدد الحصص.','Ein Teller pro Person. Zähle die Teller.','One plate each. Count the plates.'],
 ['بقي طبق فارغ. جرّب عدّ الأطباق.','Ein Teller ist noch leer. Zähle noch einmal.','A plate is still empty. Count again.'],
 ['هذا أكثر ممّا نحتاج. أعدّ الأطباق.','Das ist zu viel. Zähle die Teller.','That is more than we need. Count the plates.'],
 ['أغسل الفواكه','Ich wasche die Zutaten','I wash the produce'],
 ['أسحب كلّ ثمرة تحت الماء أو ألمسها.','Ziehe jede Zutat zum Wasser oder tippe sie an.','Drag each item under the water or tap it.'],
 ['أُحضّر الوجبة','Ich bereite das Essen vor','I prepare the meal'],
 ['ساعدني كبير في التقطيع. أضع المكوّنات في الطبق.','Beim Schneiden half ein Erwachsener. Lege alles auf den Teller.','A grown-up helped cut the food. Put it on the plate.'],
 ['أُجهّز المائدة','Ich decke den Tisch','I set the table'],
 ['أوزّع الأطباق، ثمّ أضع كوب ماء لكلّ شخص.','Erst die Teller, dann ein Glas Wasser für jeden.','Set the plates, then give everyone water.'],
 ['أُقدّم الطعام','Ich verteile das Essen','I serve the food'],
 ['لكلّ شخص حصة. ألمس طبقاً فارغاً.','Für jeden eine Portion. Tippe auf einen leeren Teller.','One serving each. Tap an empty plate.'],
 ['اجتمعنا على المائدة','Alle sind am Tisch','Together at the table'],
 ['بعد الوجبة','Nach dem Essen','After the meal'],
 ['أحفظ ما بقي','Ich hebe etwas auf','I save leftovers'],
 ['بقيت ثمار نظيفة لم نُقدّمها. أضعها في العلبة.','Diese Zutaten wurden nicht serviert. Lege sie in die Dose.','We did not serve these. Put them in the box.'],
 ['أغلق العلبة','Ich schließe die Dose','I close the box'],
 ['أسحب الغطاء إلى العلبة أو ألمسه.','Ziehe den Deckel auf die Dose oder tippe ihn an.','Drag the lid onto the box or tap it.'],
 ['أُعيد العلبة إلى الثلاجة','Ab in den Kühlschrank','Into the fridge'],
 ['أضع العلبة على الرفّ المضيء.','Stelle die Dose auf das helle Fach.','Put the box on the glowing shelf.'],
 ['أرفع الأطباق والأكواب','Ich räume ab','I clear the table'],
 ['ألمس كلّ طبق وكوب لآخذه إلى الحوض.','Tippe Teller und Gläser an und bringe sie zur Spüle.','Tap the plates and glasses to take them to the sink.'],
 ['أمسح المائدة','Ich wische den Tisch ab','I wipe the table'],
 ['أمرّر الفوطة فوق الفتات أو ألمس الفتات.','Wische mit dem Tuch über die Krümel oder tippe sie an.','Drag the cloth over the crumbs or tap each spot.'],
 ['شكراً لمساعدتك!','Danke für deine Hilfe!','Thank you for helping!'],
 ['أطعمنا الأسرة وحفظنا ما بقي وتركنا المائدة نظيفة.','Alle haben gegessen. Die Reste sind kühl und der Tisch ist sauber.','Everyone ate. The leftovers are in the fridge and the table is clean.'],
 ['جاهزة للتقديم','Fertig zum Servieren','Ready to serve'],
 ['المائدة جاهزة','Der Tisch ist gedeckt','The table is set'],
 ['كلّ شيء نظيف','Alles sauber','All clean'],
 ['امسح هنا','Hier wischen','Wipe here'],
 ['أعد المحاولة عند المكان المحدّد.','Versuche es im markierten Bereich.','Try the marked area.']
];
let active;
function open({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 if(!Object.hasOwn(labels,lang))lang='ar';
 const L=Object.fromEntries(labels[lang].split('|').map((s,i)=>[names[i],s]));
 const t=i=>story[i][['ar','de','en'].indexOf(lang)], num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const say=(ar,de,en)=>({ar,de,en})[lang],fx=cue=>window.HUDHUDSfx?.play(cue,true);
 Object.assign(L,{egg:say('بيض','Eier','Eggs'),slices:say('شرائح الخيار','Gurkenscheiben','Cucumber slices'),halves:say('قطع الفراولة','Erdbeerstücke','Strawberry pieces')});
 L['greens-closed']=L['berries-closed']=L.box;
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const pic=(p,k)=>{const a=el(p,'img');a.alt=L[k]||'';a.draggable=false;a.src='assets/h07/'+k+'.webp';return a};
 const d=active=el(document.body,'dialog');d.id='family7';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
 const head=el(d,'div','fhead'),btn=(p,c,s,fn)=>{const b=el(p,'button',c,s);b.type='button';b.onclick=()=>{if(!busy&&d.open&&b.isConnected)fn()};return b};
 const leave=()=>d.close();
 if(!onClose)L.exit=L.back=({ar:'إغلاق',de:'Schließen',en:'Close'})[lang];
 let busy=false,step=0,r,n,food,items,done,scene,tray,hint,finished=false;
 if(window.Image)for(const k of ['greens-open','greens-closed','berries-open','berries-closed','cooked','skillet','oak','crumbs','slices','halves']){const preload=new Image();preload.src='assets/h07/'+k+'.webp'}
 const back=btn(head,'',L.exit,leave);back.onclick=leave;
 el(head,'b','',L.title);const count=el(head,'bdi','fnum'),bar=el(el(d,'div','fmeter'),'div'),main=el(d,'div','fmain');
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function wait(ms,fn){busy=true;const end=()=>{busy=false;if(d.open)fn()};if(reduced)end();else setTimeout(end,ms)}
 function place(e,x,y,w,h){Object.assign(e.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});return e}
 function item(k,x,y,w,h,fn,cls=''){
  const c='fitem '+cls,b=place(fn?btn(scene,c,'',fn):el(scene,'div',c),x,y,w,h);
  if(k)pic(b,k);return b
 }
 function row(p,list){const b=el(p,'div','fmini');return list.map(k=>pic(b,k))}
 function title(i,j){const h=el(main,'div');el(h,'h2','',t(i));hint=el(h,'div','fhint',t(j));hint.setAttribute('role','status')}
 function bg(k){scene=el(main,'div','fscene');scene.style.backgroundImage='url("assets/h07/'+k+'.webp")';tray=el(main,'div','ftray')}
 function next(){step++;draw()}
 function ready(i,s=L.next){hint.textContent=t(i);tray.replaceChildren();btn(tray,'fgo',s,next)}
 function pop(e){if(!reduced)e.animate([{scale:.78},{scale:1.07},{scale:1}],{duration:340})}
 function move(b,target,fn,ms=370){
  if(!reduced){const a=b.getBoundingClientRect(),z=target.getBoundingClientRect();
   const x=z.left+z.width/2-a.left-a.width/2,y=z.top+z.height/2-a.top-a.height/2;
   b.style.zIndex=8;b.animate([{translate:'0 0'},{translate:x/2+'px '+(y/2-25)+'px',rotate:'-10deg',offset:.48},{translate:x+'px '+y+'px',scale:step===6?Math.min(1.7,z.width/a.width):.85}],{duration:ms,fill:'forwards'})}
  wait(ms,fn)
 }
 // Pointer movement uses a floating copy so a drag can cross the scene boundary.
 function drag(b,target,fn,scrub){
  let start,ghost,skip=false;
  b.classList.add('fdrag');
  b.onclick=e=>{if(skip&&e?.detail){skip=false;return}if(!busy&&d.open&&b.isConnected)fn()};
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
   if(scrub||busy||e.type==='pointercancel'||!d.open||!b.isConnected)return;
   const z=target.getBoundingClientRect();
   if(e.clientX>=z.left-16&&e.clientX<=z.right+16&&e.clientY>=z.top-16&&e.clientY<=z.bottom+16)fn();
   else hint.textContent=t(36)
  }
 }
 function tool(k,z,fn){
  const b=btn(tray,'','',()=>{});b.setAttribute('data-sfx','custom');pic(b,k);drag(b,z,()=>move(b,z,()=>{b.remove();if(k!=='egg'&&k!=='lid'&&step!==9&&step!==3)fx('place');fn()}));return b
 }
 function seats(fn){
  const xy=n===2?[[25,48],[66,48]]:n===3?[[46,27],[25,64],[66,64]]:[[25,27],[66,27],[25,64],[66,64]];
  xy.forEach(([x,y],i)=>fn(x,y,i))
 }
 function plateSize(y){return n===2?34:y<40?26:29}
 function cooking(){
  const pan=item('skillet',52,48,76,96);
  hint.textContent=say('أعطي شخصاً بالغاً بيضتين. هو يقليهما.','Gib einem Erwachsenen zwei Eier zum Braten.','Give two eggs to a grown-up to fry.');
  for(let i=0;i<2;i++){
   const b=tool('egg',pan,()=>{
    fx('crack');pop(item('egg',35+done*18,48,16,27));
    if(++done!==2)return;
    hint.textContent=say('أنتظر بعيداً عن الموقد.','Ich warte in Abstand zum Herd.','I wait away from the stove.');
    wait(420,()=>{
     scene.replaceChildren();fx('sizzle');item('cooked',52,48,76,96,null,'fhot');
     wait(1550,()=>{
      scene.replaceChildren();item('cooked',28,50,47,70);const plate=item('plate',73,50,41,60);
      hint.textContent=say('البيض جاهز. أُضيف الخيار والطماطم.','Die Eier sind fertig. Lege Gurken und Tomaten dazu.','The eggs are ready. Add cucumber and tomato.');
      let sides=0;
      for(const [k,x] of [['slices',65],['tomato',81]])tool(k,plate,()=>{
       pop(item(k,x,50,16,23));if(++sides===2)wait(330,showMeal)
      })
     })
    })
   });b.setAttribute('aria-label',L.egg+' '+num(i+1))
  }
 }
 function showMeal(){scene.replaceChildren();pop(item(r,50,48,63,90));fx('place');ready(32)}
 function draw(){
  main.replaceChildren();main.className='fmain';main.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,12))+' / '+num(12);bar.style.width=(Math.min(12,step+1)/12*100)+'%';
  done=0;
  if(step===0){
   main.classList.add('fpick');title(0,1);
   recipes.forEach(([key,...list],i)=>{
    const b=btn(main,'frow','',()=>{r=key;n=i+2;food=list;items=food.filter(k=>!['bread','cheese','egg'].includes(k));next()});
    pic(b,key).alt='';row(el(b,'span','',L[key]),list)
   });return
  }
  if(step===1){
   title(2,3);bg('fridge');
   const door=btn(scene,'fdoor',t(3),()=>{if(!reduced)door.animate([{transform:'perspective(650px) rotateY(0)'},{transform:'perspective(650px) rotateY(-100deg)'}],{duration:410});wait(400,stock)});
   const checklist=row(tray,food);
   function stock(){
    door.remove();hint.textContent=t(4);
    const basket=item('basket',85,82,25,32);
    const choices=[...food,...['apple','tomato','berry','cheese','cucumber','banana'].filter(k=>!food.includes(k))].slice(0,6);
    [2,4,0,5,1,3].forEach((j,i)=>{
     const k=choices[j],a=food.indexOf(k),b=item(k,31+21*(i%3),i<3?26:67,18,26,()=>{});
     drag(b,basket,()=>{if(a<0){hint.textContent=t(5);pop(b);return}
      move(b,basket,()=>{b.remove();checklist[a].className='got';pop(basket);hint.textContent=t(4);if(++done===food.length)wait(220,next)})})
    })
   }
  }else if(step===2){
   title(6,7);bg('oak');seats((x,y)=>item('plate',x,y,plateSize(y),plateSize(y)*1.32));
   for(const v of [1,2,3,4])btn(tray,'fcount',num(v),()=>{if(v===n)next();else hint.textContent=t(v<n?8:9)})
  }else if(step===3){
   title(10,11);if(r!=='salad'&&lang==='ar'){main.querySelector('h2').textContent='أغسل الخضار';hint.textContent='أغسل الخيار والطماطم تحت الماء.'}bg('sink');const area=item('',49,65,41,43,null,'fwash');
   items.forEach(k=>tool(k,area,()=>{
    fx('water');const a=item(k,49,65,29,35),jet=el(scene,'div','fjet');
    const drops=Array.from({length:8},(_,i)=>{const b=el(scene,'div','fdrop');b.style.left=(38+i*3)+'%';b.style.top=(73+i%3*5)+'%';b.style.animationDelay=i*.07+'s';return b});
    wait(920,()=>{jet.remove();drops.forEach(b=>b.remove());a.remove();item(k,19+done*17,82,16,21);if(++done===items.length)ready(34)})
   }))
  }else if(step===4){
   title(12,13);bg('board');
   if(r==='fried'){cooking();return}
   const plate=item('plate',51,50,57,79);
   food.forEach((k,i)=>tool(k==='cucumber'?'slices':k==='berry'?'halves':k,plate,()=>{
    const fruit=r==='salad';
    pop(item(k==='cucumber'?'slices':k==='berry'?'halves':k,fruit?[40,61,51][i]:41+i%2*19,fruit?[42,42,61][i]:39+Math.floor(i/2)*23,18,24));
    if(++done===food.length)wait(390,showMeal)
   }))
  }else if(step===5){
   title(14,15);bg('oak');
   const slots=[];seats((x,y)=>slots.push([x,y]));let z;
   function set(){tray.replaceChildren();
    const cup=done>=n,[x,y]=slots[done%n],k=cup?'water':'plate';
    const X=x+(cup?18:0),Y=y-(cup?7:0),w=plateSize(y);
    z=item('',X,Y,cup?12:w,cup?20:w*1.32,null,'ftarget');
    tool(k,z,()=>{z.remove();pop(item(k,X,Y,cup?10:w,cup?20:w*1.32));if(++done===2*n)ready(33);else set()});
    el(tray,'strong','fnum',num(done%n)+' / '+num(n))
   }
   set()
  }else if(step===6){
   title(16,17);bg('oak');const portions=row(tray,Array(n).fill(r));
   tray.querySelector('.fmini').className='fportions';
   seats((x,y,i)=>{
    const w=plateSize(y);
    const b=item('plate',x,y,w,w*1.32,()=>move(portions[done],b,()=>{
     b.remove();portions[done].style.visibility='hidden';fx('place');
     pop(item(r,x,y-1,w*1.09,w*1.36,null,'fserved'));
     if(++done===n)ready(18,t(19))
    }));
    b.setAttribute('aria-label',L.plate+' '+num(i+1));item('water',x+18,y-7,10,20)
   })
  }else if(step===7){
   title(20,21);bg('board');const box=item('box',67,52,48,71);item('plate',24,52,35,48);
   const k=r==='salad'?'halves':'slices',b=item(k,24,51,26,34,()=>{});
   drag(b,box,()=>move(b,box,()=>{
    b.remove();box.remove();fx('place');item(r==='salad'?'berries-open':'greens-open',67,52,52,77);
    wait(780,next)
   }))
  }else if(step===8){
   title(22,23);bg('board');const kind=r==='salad'?'berries':'greens';
   const box=item(kind+'-open',50,50,58,87);
   const target=item('',50,41,56,52);
   tool('lid',target,()=>{
    box.remove();const closed=item(kind+'-closed',50,50,58,87);
    fx('snap');if(!reduced)closed.animate([{scale:'1 1'},{scale:'1.01 .965'},{scale:'1 1'}],{duration:230});
    wait(820,next)
   })
  }else if(step===9){
   title(24,25);bg('fridge');const spot=item('',51,25,34,31,null,'ftarget');
   const kind=r==='salad'?'berries-closed':'greens-closed';
   tool(kind,spot,()=>{spot.remove();item(kind,51,24,26,38);fx('place');wait(670,next)});
  }else if(step===10){
   title(26,27);bg('oak');const sink=el(tray,'div');sink.style.height='68px';pic(sink,'sink').style.borderRadius='14px';
   seats((x,y)=>{for(const k of ['plate','water']){
    const c=k==='water',b=item(k,x+(c?18:0),y-(c?7:0),c?10:plateSize(y),c?20:plateSize(y)*1.32,()=>{});
    drag(b,sink,()=>move(b,sink,()=>{b.remove();pop(sink);if(++done===2*n)next()}))
   }})
  }else if(step===11){
   title(28,29);bg('oak');const crumbs=new Set(),cloth=item('cloth',49,80,25,28,()=>{});
   function wipe(z){if(!crumbs.delete(z))return;fx('cloth');z.remove();if(!crumbs.size)wait(380,next)}
   function sweep(z){if(!z)return;move(cloth,z,()=>{cloth.getAnimations?.().forEach(a=>a.cancel());cloth.style.left=z.style.left;cloth.style.top=z.style.top;wipe(z)},245)}
   for(const [x,y] of [[22,38],[51,24],[76,43],[33,62],[67,70]]){
    const b=item('',x,y,14,21,()=>sweep(b));b.setAttribute('aria-label',t(35));const flecks=pic(b,'crumbs');flecks.style.transform='rotate('+x*5+'deg) scale('+(x%2?.74:.93)+')';crumbs.add(b)
   }
   drag(cloth,scene,()=>sweep([...crumbs][0]),e=>{for(const b of crumbs){const z=b.getBoundingClientRect();if(Math.hypot(e.clientX-z.left-z.width/2,e.clientY-z.top-z.height/2)<z.width*.84)wipe(b)}});
   el(tray,'span','',L.cloth)
  }else{
   title(30,31);bg('oak');pop(item(r,50,41,49,67));el(scene,'div','fmedal',L[r]);
   btn(tray,'fgo',L.back,leave);btn(main,'',L.replay,()=>{step=0;draw()});
   if(!finished){finished=true;window.HUDHUDProgress?.mark('h07');onComplete?.()}
  }
 }
 draw();d.showModal()
}
window.HUDHUDH07={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#family-meal')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
