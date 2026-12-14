/* One kitchen story, shared by all three recipes. */
(()=>{
'use strict';
const recipes=[
 ['breakfast','bread','cheese','cucumber'],
 ['fruit','apple','banana','berry'],
 ['sandwich','bread','cheese','tomato','cucumber']
];
const labels={
 ar:'المطبخ|أُعِدّ وجبةً لأسرتي|فطور الأسرة|سلطة الفواكه|شطائر الجبن|خبز|جبن|خيار|طماطم|تفاح|موز|فراولة|طبق|كوب ماء|علبة|غطاء|فوطة|سلّة|أكمل|وجبة أخرى|إلى المطبخ',
 de:'Küche|Essen für meine Familie|Frühstück|Obstsalat|Käsebrote|Brot|Käse|Gurke|Tomate|Apfel|Banane|Erdbeere|Teller|Wasser|Dose|Deckel|Tuch|Korb|Weiter|Noch ein Gericht|Zur Küche',
 en:'Kitchen|A family meal|Family breakfast|Fruit salad|Cheese sandwiches|Bread|Cheese|Cucumber|Tomato|Apple|Banana|Strawberry|Plate|Water|Box|Lid|Cloth|Basket|Next|Another meal|Back to kitchen'
};
const names='exit title breakfast fruit sandwich bread cheese cucumber tomato apple banana berry plate water box lid cloth basket next replay back'.split(' ');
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
 ['أغسل الثمار','Ich wasche die Zutaten','I wash the produce'],
 ['أسحب كلّ ثمرة تحت الماء أو ألمسها.','Ziehe jede Zutat zum Wasser oder tippe sie an.','Drag each item under the water or tap it.'],
 ['أُحضّر الوجبة','Ich bereite das Essen vor','I prepare the meal'],
 ['ساعدني كبير في التقطيع. أضع المكوّنات في الطبق.','Beim Schneiden half ein Erwachsener. Lege alles auf den Teller.','A grown-up helped cut the food. Put it on the plate.'],
 ['أُجهّز المائدة','Ich decke den Tisch','I set the table'],
 ['أضع طبقاً ثمّ كوب ماء لكلّ شخص.','Erst die Teller, dann ein Glas Wasser für jeden.','Set the plates, then give everyone water.'],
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
 const el=(p,tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;p.append(e);return e};
 const pic=(p,k)=>{const a=el(p,'img');a.alt=L[k]||'';a.draggable=false;a.src='assets/h07/'+k+'.webp';return a};
 const d=active=el(document.body,'dialog');d.id='family7';d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',L.title);
 const head=el(d,'div','fhead'),btn=(p,c,s,fn)=>{const b=el(p,'button',c,s);b.type='button';b.onclick=()=>{if(!busy&&d.open)fn()};return b};
 const leave=()=>d.close();
 if(!onClose)L.exit=L.back=({ar:'إغلاق',de:'Schließen',en:'Close'})[lang];
 let busy=false,step=0,r,n,food,items,done,scene,tray,hint,finished=false;
 const back=btn(head,'',L.exit,leave);back.onclick=leave;
 el(head,'b','',L.title);const count=el(head,'span','fnum'),bar=el(el(d,'div','fmeter'),'div'),main=el(d,'div','fmain');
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
   else hint.textContent=t(36)
  }
 }
 function tool(k,z,fn){
  const b=btn(tray,'','',()=>{});pic(b,k);drag(b,z,()=>move(b,z,()=>{b.remove();fn()}));return b
 }
 function seats(fn){const xy=n===2?[[30,51],[68,51]]:n===3?[[49,25],[28,69],[68,69]]:[[30,27],[67,27],[30,71],[67,71]];xy.forEach(([x,y],i)=>fn(x,y,i))}
 function cover(x,y){item('box',x,y,34,41);item('lid',x,y-9,35,27)}
 function draw(){
  main.replaceChildren();main.className='fmain';main.setAttribute('data-step',step);
  count.textContent=num(Math.min(step+1,12))+' / '+num(12);bar.style.width=(Math.min(12,step+1)/12*100)+'%';
  done=0;
  if(step===0){
   main.classList.add('fpick');title(0,1);
   recipes.forEach(([key,...list],i)=>{
    const b=btn(main,'frow','',()=>{r=key;n=i+2;food=list;items=food.filter(k=>!['bread','cheese'].includes(k));next()});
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
   title(6,7);bg('table');seats((x,y)=>item('plate',x,y,30,39));
   for(const v of [1,2,3,4])btn(tray,'fcount',num(v),()=>{if(v===n)next();else hint.textContent=t(v<n?8:9)})
  }else if(step===3){
   title(10,11);bg('sink');const area=item('',50,68,40,47,null,'ftarget');
   items.forEach(k=>tool(k,area,()=>{
    const a=item(k,50,65,32,37),jet=el(scene,'div','fjet');
    const drops=Array.from({length:8},(_,i)=>{const b=el(scene,'div','fdrop');b.style.left=(35+i*4)+'%';b.style.top=(73+i%3*5)+'%';b.style.animationDelay=i*.07+'s';return b});
    wait(920,()=>{jet.remove();drops.forEach(b=>b.remove());a.remove();item(k,19+done*17,82,16,21);if(++done===items.length)ready(34)})
   }))
  }else if(step===4){
   title(12,13);if(r==='fruit')hint.textContent=({ar:'قطّع كبير الفواكه وأضاف الكيوي. أضع الباقي في الطبق.',de:'Ein Erwachsener hat Kiwi geschnitten. Gib das andere Obst dazu.',en:'A grown-up cut up a kiwi. Add the other fruit.'})[lang];bg('board');const plate=item('plate',51,50,57,79);
   food.forEach((k,i)=>tool(k,plate,()=>{
    pop(item(k,41+(i%2)*19,39+Math.floor(i/2)*23,17,23));
    if(++done===food.length)wait(390,()=>{scene.replaceChildren();pop(item(r,50,50,63,83));ready(32)})
   }))
  }else if(step===5){
   title(14,15);bg('table');
   const slots=[];seats((x,y)=>slots.push([x,y]));let z;
   function set(){tray.replaceChildren();
    const cup=done>=n,[x,y]=slots[done%n],k=cup?'water':'plate';
    const X=x+(cup?15:0),Y=y-(cup?10:0);
    z=item('',X,Y,cup?13:26,cup?23:35,null,'ftarget');
    tool(k,z,()=>{z.remove();pop(item(k,X,Y,cup?11:25,cup?22:34));if(++done===2*n)ready(33);else set()});
    el(tray,'strong','fnum',num(done%n)+' / '+num(n))
   }
   set()
  }else if(step===6){
   title(16,17);bg('table');const portions=row(tray,Array(n).fill(r));
   seats((x,y,i)=>{
    const b=item('plate',x,y,25,34,()=>move(portions[done],b,()=>{
     b.remove();if(r==='sandwich')item('plate',x,y,26,35);portions[done].style.visibility='hidden';pop(item(r,x,y,r==='sandwich'?20:27,r==='sandwich'?25:36));if(++done===n)ready(18,t(19))
    }));item('water',x+15,y-10,11,22)
   })
  }else if(step===7){
   title(20,21);bg('board');const box=item('box',65,55,47,63);item('plate',25,44,32,41);
   for(const i of [0,1]){
    const k=items.at(-1),b=item(k,24+i*3,37+i*15,18,18,()=>{});
    drag(b,box,()=>move(b,box,()=>{b.remove();item(k,59+i*11,47,15,19);if(++done===2)wait(420,next)}))
   }
  }else if(step===8){
   title(22,23);bg('board');const box=item('box',50,55,49,65);
   for(const x of [44,56])item(items.at(-1),x,49,16,21);
   tool('lid',box,()=>{pop(item('lid',50,43,51,43));wait(510,next)})
  }else if(step===9){
   title(24,25);bg('fridge');const spot=item('',51,25,41,31,null,'ftarget');
   const b=tool('box',spot,()=>{spot.remove();cover(51,25);wait(600,next)});
   b.style.position='relative';Object.assign(pic(b,'lid').style,{position:'absolute',height:'65%',top:'3%',left:0});
  }else if(step===10){
   title(26,27);bg('table');const sink=el(tray,'div');sink.style.height='68px';pic(sink,'sink').style.borderRadius='14px';
   seats((x,y)=>{for(const k of ['plate','water']){
    const c=k==='water',b=item(k,x+(c?15:0),y-(c?10:0),c?11:25,c?22:34,()=>{});
    drag(b,sink,()=>move(b,sink,()=>{b.remove();pop(sink);if(++done===2*n)next()}))
   }})
  }else if(step===11){
   title(28,29);bg('table');const crumbs=new Set(),cloth=item('cloth',49,80,25,28,()=>{});
   function wipe(z){if(!crumbs.delete(z))return;z.remove();if(!crumbs.size)wait(380,next)}
   function sweep(z){if(!z)return;move(cloth,z,()=>{cloth.getAnimations?.().forEach(a=>a.cancel());cloth.style.left=z.style.left;cloth.style.top=z.style.top;wipe(z)},245)}
   for(const [x,y] of [[22,38],[51,24],[76,43],[33,62],[67,70]]){
    const b=item('',x,y,14,21,()=>sweep(b));b.setAttribute('aria-label',t(35));place(el(b,'span','fitem fcrumb'),50,50,33,29);crumbs.add(b)
   }
   drag(cloth,scene,()=>sweep([...crumbs][0]),e=>{for(const b of crumbs){const z=b.getBoundingClientRect();if(Math.hypot(e.clientX-z.left-z.width/2,e.clientY-z.top-z.height/2)<z.width*.84)wipe(b)}});
   el(tray,'span','',L.cloth)
  }else{
   title(30,31);bg('table');pop(item(r,50,41,49,67));el(scene,'div','fmedal',L[r]);
   btn(tray,'fgo',L.back,leave);btn(main,'',L.replay,()=>{step=0;draw()});
   if(!finished){finished=true;window.HUDHUDProgress?.mark('h07');onComplete?.()}
  }
 }
 draw();d.showModal()
}
window.HUDHUDH07={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#family-meal')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
