/* One kitchen story, shared by all three recipes. */
(()=>{
'use strict';
const recipes=[
 ['fried','egg','egg','tomato','cucumber'],
 ['salad','apple','banana','berry'],
 ['toast','bread','cheese','tomato','cucumber']
];
let labels;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
labels={
 ar:("المطبخ|أُعِدّ وجبةً لأسرتي|بيض مقليّ مع الخضار|سلطة الفواكه|شطائر الجبن|خبز|جبن|خيار|طماطم|تفاح|موز|فراولة|طبق|كوب ماء|علبة|غطاء|فوطة|سلّة|"+(isGirl?"أكملي":"أكمل")+"|وجبة أخرى|إلى المطبخ"),
 de:'Küche|Essen für meine Familie|Spiegelei mit Gemüse|Obstsalat|Käsebrote|Brot|Käse|Gurke|Tomate|Apfel|Banane|Erdbeere|Teller|Wasser|Dose|Deckel|Tuch|Korb|Weiter|Noch ein Gericht|Zur Küche',
 en:'Kitchen|A family meal|Fried eggs with vegetables|Fruit salad|Cheese sandwiches|Bread|Cheese|Cucumber|Tomato|Apple|Banana|Strawberry|Plate|Water|Box|Lid|Cloth|Basket|Next|Another meal|Back to kitchen'
};
});

const names='exit title fried salad toast bread cheese cucumber tomato apple banana berry plate water box lid cloth basket next replay back'.split(' ');
let story;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
story=[
 ['ماذا نُحضّر اليوم؟','Was machen wir heute?','What shall we make?'],
 ['أختار وجبةً بعد غسل يديّ.','Hände gewaschen? Wähle ein Gericht.','Hands washed? Choose a meal.'],
 ['أجمع المكوّنات','Ich sammle die Zutaten','I gather the ingredients'],
 ['أفتح الثلاجة','Kühlschrank öffnen','Open the fridge'],
 ['ألمس المكوّنات المطلوبة أو أسحبها إلى سطح العمل.','Tippe die Zutaten an oder ziehe sie auf die Arbeitsplatte.','Tap the listed foods or drag them to the counter.'],
 [(isGirl?"نترك هذا لوجبة أخرى. اختاري من القائمة.":"نترك هذا لوجبة أخرى. اختر من القائمة."),'Das bleibt für später. Schau auf die Liste.','Save that for later. Check your list.'],
 // Reserved indices for the removed counting screen.
 null,null,null,null,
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
 ['أضع العلبة على الرفّ العلويّ.','Stelle die Dose ins obere Fach.','Put the box on the top shelf.'],
 ['أرفع الأطباق والأكواب','Ich räume ab','I clear the table'],
 ['ألمس كلّ طبق وكوب لآخذه إلى الحوض.','Tippe Teller und Gläser an und bringe sie zur Spüle.','Tap the plates and glasses to take them to the sink.'],
 ['أمسح المائدة','Ich wische den Tisch ab','I wipe the table'],
 ['أمرّر الفوطة فوق الفتات أو ألمس الفتات.','Wische mit dem Tuch über die Krümel oder tippe sie an.','Drag the cloth over the crumbs or tap each spot.'],
 ['شكراً لمساعدتك!','Danke für deine Hilfe!','Thank you for helping!'],
 ['أطعمنا الأسرة وحفظنا ما بقي وتركنا المائدة نظيفة.','Alle haben gegessen. Die Reste sind kühl und der Tisch ist sauber.','Everyone ate. The leftovers are in the fridge and the table is clean.'],
 ['جاهزة للتقديم','Fertig zum Servieren','Ready to serve'],
 ['المائدة جاهزة','Der Tisch ist gedeckt','The table is set'],
 ['كلّ شيء نظيف','Alles sauber','All clean'],
 [(isGirl?"امسحي هنا":"امسح هنا"),'Hier wischen','Wipe here'],
 [(isGirl?"أعيدي المحاولة عند المكان المحدّد.":"أعد المحاولة عند المكان المحدّد."),'Versuche es im markierten Bereich.','Try the marked area.']
];
});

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
 if(window.Image)for(const k of ['cold45','apple','banana','berry','tomato','cucumber','cheese','bread','egg','board','lid','box','cloth','wash45','cut45-0','cut45-1','cut45-2','cut45-3','plate','water','greens-open','greens-closed','berries-open','berries-closed','cooked','skillet','oak','crumbs','slices','halves']){const preload=new Image();preload.src='assets/h07/'+k+'.webp'}
 const back=btn(head,'',L.exit,leave);back.onclick=leave;
 el(head,'b','',L.title);const count=el(head,'bdi','fnum'),bar=el(el(d,'div','fmeter'),'div'),main=el(d,'div','fmain');
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()});
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function wait(ms,fn){busy=true;const end=()=>{busy=false;if(d.open)fn()};if(reduced)end();else setTimeout(end,ms)}
 // Dimensions are fractions of one 3:2 work surface. A move changes position only.
 Object.assign(L,{'cut45-0':say('مكعبات التفاح','Apfelstücke','Diced apple'),'cut45-1':say('شرائح الموز','Bananenscheiben','Banana slices'),'cut45-2':say('شرائح الطماطم','Tomatenscheiben','Tomato slices'),'cut45-3':L.fried});
 const sizes={'cut45-0':12,'cut45-1':12,'cut45-2':11,'cut45-3':12,apple:12,banana:15,berry:9.5,cucumber:16,tomato:11,egg:13,bread:15,cheese:13,plate:23,water:10,cloth:16,crumbs:11,skillet:42,cooked:42,slices:11,halves:11,box:24,lid:23};
 
 function title(i,j){
   const h=el(main,'div','fcaption');el(h,'h2','',t(i));hint=el(h,'div','fhint',t(j));hint.setAttribute('role','status');
 }
 function bg(k){
   scene=el(main,'div','fscene');surface(k);tray=el(main,'div','ftray');
 }
 function surface(k){scene.dataset.surface=k;scene.style.backgroundImage='url("assets/h07/'+k+'.webp")'}
 function next(){step++;draw()}
 function ready(i,s=L.next){hint.textContent=t(i);tray.replaceChildren();btn(tray,'fgo',s,next)}
 function at(e,x,y){e.style.left=x+'%';e.style.top=y+'%';return e}
 function item(k,x,y,action=false,cls=''){
   const b=at(el(scene,action?'button':'div','fitem '+cls),x,y);
   b.style.width=(sizes[k]||25.5)+'%';b.dataset.item=k;
   if(action){b.type='button';b.setAttribute('aria-label',L[k]||L.box);b.dataset.sfx='custom'}
   pic(b,k).alt='';return b
 }
 function fill(b){pic(b,r).className='fmeal';b.dataset.full='true'}
 function target(x,y,w,h,cls=''){
   const a=at(el(scene,'div','ftarget '+cls),x,y);
   a.style.width=w+'%';a.style.height=h+'%';return a
 }
 function slide(b,x,y,fn,ms=245){
   const dx=parseFloat(b.style.left),dy=parseFloat(b.style.top);
   b.style.zIndex=6;
   if(!reduced)b.style.transition='left '+ms+'ms ease, top '+ms+'ms ease';
   b.getBoundingClientRect();at(b,x,y);
   wait(reduced?0:Math.min(ms,Math.hypot(dx-x,dy-y)<.2?0:ms),()=>{
     b.style.transition='';b.style.zIndex='';fn();
   })
 }
 function lock(b){b.disabled=true;b.classList.remove('fdrag');b.onclick=b.onpointerdown=b.onpointermove=b.onpointerup=b.onpointercancel=null}
 let held;
 function drag(b,zone,accept,scrub){
   let start,skip=false;
   b.classList.add('fdrag');
   b.onclick=e=>{if(skip&&e.detail){skip=false;return}if(!busy&&!held&&d.open&&b.isConnected)accept()};
   b.onpointerdown=e=>{
     if(!e.isPrimary||busy||held||e.button!==0)return;
     held=b;skip=false;start={id:e.pointerId,x:e.clientX,y:e.clientY,l:parseFloat(b.style.left),t:parseFloat(b.style.top),rect:scene.getBoundingClientRect()};
     b.setPointerCapture(e.pointerId)
   };
   b.onpointermove=e=>{
     const a=start;if(!a||e.pointerId!==a.id)return;
     const dx=e.clientX-a.x,dy=e.clientY-a.y;
     if(!a.moving&&Math.hypot(dx,dy)<5)return;
     a.moving=true;b.style.zIndex=9;
     const limit=(v,m)=>Math.min(100-m,Math.max(m,v)),m=parseFloat(b.style.width)/2;
     at(b,limit(a.l+dx*100/a.rect.width,m),limit(a.t+dy*100/a.rect.height,m*1.5));
     scrub?.(e)
   };
   b.onlostpointercapture=b.onpointerup=b.onpointercancel=e=>{
     const a=start;if(!a||e.pointerId!==a.id)return;
     start=held=null;b.style.zIndex='';
     if(!a.moving)return;skip=true;
     if(e.type!=='pointerup'||busy||!d.open){at(b,a.l,a.t);return}
     if(scrub)return;
     const q=b.getBoundingClientRect();
     const zones=Array.isArray(zone)?zone:[zone];
     const hit=(x,y)=>zones.find(target=>{
       const z=target.getBoundingClientRect();
       return x>=z.left-12&&x<=z.right+12&&y>=z.top-12&&y<=z.bottom+12
     });
     const landing=hit(e.clientX,e.clientY)||hit(q.left+q.width/2,q.top+q.height/2);
     if(landing)accept(landing);
     else{at(b,a.l,a.t);hint.textContent=say('يمكنك لمس العنصر لنقله.','Tippe zum Bewegen einfach auf den Gegenstand.','You can also tap the item to move it.')}
   }
 }
 function send(b,zone,x,y,fn){drag(b,zone,()=>{lock(b);slide(b,x,y,()=>fn(b))})}
 function seats(fn){
   const coords=n===2?[[27,46],[73,46]]:n===3?[[27,28],[27,64],[73,64]]:[[27,28],[73,28],[27,64],[73,64]];
   coords.forEach(([x,y],i)=>fn(x,y,i,x<50?x-15:x+15,y-5))
 }
 function stock(){
   hint.textContent=t(4);
   const choices=[...food,...['apple','tomato','berry','cheese','cucumber','banana'].filter(k=>!food.includes(k))].slice(0,6);
   const counter=target(50,82,100,29,'finvisible');
   [2,4,0,5,1,3].forEach((j,i)=>{
     const k=choices[j],a=j<food.length?j:-1;
     const foot={egg:.84,apple:.95,berry:.93,tomato:.98,banana:.88,bread:.86,cheese:.87,cucumber:.78};
     const b=item(k,25+25*(i%3),(i<3?31.5:55.5)-(foot[k]-.5)*sizes[k]*1.5,true);
     const x=50+(a-(food.length-1)/2)*21;
     drag(b,counter,()=>{
       if(a<0){hint.textContent=t(5);at(b,25+25*(i%3),(i<3?31.5:55.5)-(foot[k]-.5)*sizes[k]*1.5);return}
       lock(b);slide(b,x,82,()=>{fx('place');tray.children[a].classList.add('got');hint.textContent=t(4);if(++done===food.length)wait(520,next)})
     })
   })
 }
 function wash(){
   const area=target(50,54,34,44,'finvisible');
   const points=items.length===3?[[11,40],[21,60],[10,78]]:[[14,42],[19,70]];
   items.forEach((k,i)=>{
     const [x,y]=points[i],b=item(k,x,y,true);
     send(b,area,52.4,55,()=>{
       hint.textContent=t(11);fx('water');const jet=el(scene,'div','fjet');
       wait(780,()=>{jet.remove();slide(b,100-x,y,()=>{if(++done===items.length)ready(34)})})
     })
   })
 }
 function prepare(){
   if(r==='fried')return eggs();
   const fruit=r==='salad';
   const plate=item('plate',50,49);
   const px=50;
   function add(){
     const parts=fruit?['cut45-0','cut45-1','halves']:['bread','cheese','cut45-2','slices'];
     const xy=fruit?[[22,30],[22,68],[79,52]]:[[23,30],[23,68],[78,31],[78,66]];
     const dest=fruit?[[-4,-3],[3,0],[-1,4]]:[[0,1],[0,0],[3,-2],[-3,2]];
     const placed=[];
     parts.forEach((k,i)=>{
       const b=item(k,...xy[i],true);
       send(b,plate,px+dest[i][0],49+dest[i][1],()=>{
         fx('place');placed.push(b);b.style.zIndex=String(1+i);
         if(placed.length===parts.length)wait(300,()=>{
           placed.forEach(a=>a.remove());fill(plate);

           ready(32)
         })
       })
     })
   }
   add()
 }
 function eggs(){
   const pan=item('skillet',32,46), plates=[item('plate',75,28),item('plate',75,66)], frying=[];
   const spots=[[20,46],[33,46]];
   hint.textContent=say('أعطي شخصاً بالغاً بيضتين ليقليهما.','Gib einem Erwachsenen zwei Eier zum Braten.','Give two eggs to a grown-up to fry.');
   for(const x of [21,38]){
     const shell=item('egg',x,81,true);
     send(shell,pan,x===21?20:33,46,()=>{
       fx('crack');shell.remove();
       const egg=item('cut45-3',...spots[Number(x===38)],true,'fraw');
       egg.disabled=true;egg.setAttribute('aria-label',say('بيضة مقلية','Spiegelei','Fried egg'));
       frying.push(egg);
       if(frying.length===1){hint.textContent=say('أضيف البيضة الثانية.','Gib das zweite Ei dazu.','Add the second egg.');return}
       hint.textContent=say('أنتظر بعيداً عن الموقد.','Ich warte in Abstand zum Herd.','I wait away from the stove.');
       fx('sizzle');
       wait(1350,()=>{
         hint.textContent=say('أضع بيضة في كلّ طبق.','Lege auf jeden Teller ein Ei.','Put one egg on each plate.');
         const empty=plates.slice();
         for(const b of frying){
           b.classList.remove('fraw');b.disabled=false;
           drag(b,empty,(plate=empty[0])=>{
             empty.splice(empty.indexOf(plate),1);
             lock(b);
             slide(b,75,plate===plates[1]?70:32,()=>{
               fx('place');
               if(++done===1){
                 hint.textContent=say('بقيت بيضة للطبق الثاني.','Noch ein Ei für den zweiten Teller.','One egg left for the second plate.');
                 return
               }
               garnish()
             })
           })
         }
       })
     })
   }
   function garnish(){
     hint.textContent=say('أضيف الخيار والطماطم إلى الطبقين.','Gib Gurke und Tomate auf beide Teller.','Add cucumber and tomato to both plates.');
     let placed=0;const zone=target(75,47,25,72,'finvisible');
     ['slices','cut45-2'].forEach((k,i)=>{
       const b=item(k,28+i*19,82,true);
       send(b,zone,71+i*8,23,()=>{
         item(k,71+i*8,61);fx('place');
         if(++placed===2)wait(300,()=>{
           scene.querySelectorAll('[data-item="cut45-3"],[data-item="slices"],[data-item="cut45-2"]').forEach(a=>a.remove());
           plates.forEach(fill);ready(32)
         })
       })
     })
   }
 }
 function setTable(){
   const slots=[];seats((x,y,i,cx,cy)=>slots.push([x,y,cx,cy]));
   function put(){
     const cup=done>=n,[x,y,cx,cy]=slots[done%n],X=cup?cx:x,Y=cup?cy:y;
     const z=target(X,Y,cup?10:21,cup?14:28);
     const k=cup?'water':'plate',b=item(k,50,46,true);
     hint.textContent=(cup?say('أضع الأكواب','Gläser verteilen','Set out glasses'):say('أوزّع الأطباق','Teller verteilen','Set out plates'))+' · '+num(done%n+1)+' / '+num(n);
     tray.textContent=say('ألمس القطعة في الوسط أو أسحبها إلى مكانها.','Tippe auf das Teil in der Mitte oder ziehe es zum Platz.','Tap the item in the middle or drag it to its place.');
     send(b,z,X,Y,()=>{z.remove();fx('place');if(++done===2*n)ready(33);else put()})
   }
   put()
 }
 function serve(){
   seats((x,y,i,cx,cy)=>{
     const b=item('plate',x,y,true);
     b.setAttribute('aria-label',L.plate+' '+num(i+1));
     b.onclick=()=>{if(busy||b.disabled)return;lock(b);fill(b);fx('place');if(++done===n)ready(18,t(19));else tray.textContent=num(done)+' / '+num(n)};
     item('water',cx,cy)
   });tray.textContent=num(0)+' / '+num(n)
 }
 function clearTable(){
   hint.textContent=say('أجمع الأطباق في الوسط ثم الأكواب.','Sammle erst die Teller in der Mitte, dann die Gläser.','Collect plates in the middle, then glasses.');
   const cups=[],stack=[],z=target(50,46,21,28);
   function unload(){
     scene.replaceChildren();surface('wash45');
     for(let i=0;i<n;i++){
       item('plate',16,61-i*1.6);
       item('water',78+12*(i%2),43+22*Math.floor(i/2))
     }
     ready(26);hint.textContent=say('الأواني بجانب الحوض.','Das Geschirr steht neben der Spüle.','The dishes are beside the sink.')
   }
   function glasses(){
     z.remove();let j=0;
     const area=target(50,46,20,66,'finvisible');
     hint.textContent=say('أجمع الأكواب بجانب الأطباق.','Stelle die Gläser neben die Teller.','Set the glasses beside the plates.');
     cups.forEach(b=>{
       b.disabled=false;
       drag(b,area,()=>{
         lock(b);slide(b,44+12*(j%2),j<2?20:70,()=>{fx('place');if(++j===n){tray.replaceChildren();btn(tray,'fgo',say('إلى المجلى','Zur Spüle','To the sink'),unload)}})
       })
     })
   }
   seats((x,y,i,cx,cy)=>{
     const b=item('plate',x,y,true),g=item('water',cx,cy,true);g.disabled=true;cups.push(g);
     drag(b,z,()=>{lock(b);slide(b,50,48-stack.length*1.6,()=>{stack.push(b);scene.append(b);fx('place');if(stack.length===n)glasses()})})
   })
 }
 function clean(){
   const crumbs=new Set(),cloth=item('cloth',48,76,true);
   function wipe(z){if(!crumbs.delete(z))return;fx('cloth');z.remove();if(!crumbs.size)wait(330,next)}
   function sweep(z){if(!z||busy)return;slide(cloth,parseFloat(z.style.left),parseFloat(z.style.top),()=>wipe(z))}
   for(const [x,y] of [[22,38],[51,24],[76,43],[33,62],[67,66]]){
     const b=item('crumbs',x,y,true);b.onclick=()=>sweep(b);b.setAttribute('aria-label',t(35));
     b.firstChild.style.transform='rotate('+x*5+'deg)';crumbs.add(b)
   }
   drag(cloth,scene,()=>sweep([...crumbs][0]),e=>{for(const b of crumbs){const z=b.getBoundingClientRect();if(Math.hypot(e.clientX-z.left-z.width/2,e.clientY-z.top-z.height/2)<z.width*.94)wipe(b)}})
 }
 function draw(){
  HHPlace.put('h07',step,{r});
   main.replaceChildren();main.className='fmain';main.dataset.step=step;held=null;
   count.textContent=num(Math.min(step+1,11))+' / '+num(11);bar.style.width=(Math.min(11,step+1)/11*100)+'%';
   done=0;
   const kind=r==='salad'?'berries':'greens';
   if(step===0){
     main.classList.add('fpick');title(0,1);
     recipes.forEach(([key,...list],i)=>{
       const b=btn(main,'frow','',()=>{r=key;n=i+2;food=list;items=food.filter(k=>!['bread','cheese','egg'].includes(k));next()});
       pic(b,key).alt='';const desc=el(b,'span','',L[key]);el(desc,'small','',[...new Set(list)].map(k=>L[k]).join(' · '))
     });return
   }
   if(step===1){
     title(2,3);bg('cold45');
     const door=btn(scene,'fdoor',t(3),()=>{door.remove();stock()});
     for(const k of food)el(tray,'span','flist',k==='egg'?say('بيضة','Ei','Egg'):L[k])
   }else if(step===2){
     title(10,11);if(r!=='salad'&&lang==='ar')main.querySelector('h2').textContent='أغسل الخضار';
     bg('wash45');wash()
   }else if(step===3){
     title(12,13);bg('board');prepare()
   }else if(step===4){
     title(14,15);bg('oak');setTable()
   }else if(step===5){
     title(16,17);bg('oak');serve()
   }else if(step===6){
     title(20,21);bg('board');const box=item('box',67,52);item('plate',30,52);
     const b=item(r==='salad'?'halves':'slices',30,51,true);
     send(b,box,67,51,()=>{b.remove();box.remove();fx('place');item(kind+'-open',67,52);wait(600,next)})
   }else if(step===7){
     title(22,23);bg('board');const box=item(kind+'-open',67,52);
     const lid=item('lid',30,50,true);
     send(lid,box,67,46,()=>{box.remove();lid.remove();item(kind+'-closed',67,52);fx('snap');wait(610,next)})
   }else if(step===8){
     title(24,25);bg('cold45');const spot=target(50,20,78,26,'finvisible');
     const b=item(kind+'-closed',50,78,true);
     send(b,spot,50,19,()=>{spot.remove();fx('place');wait(620,next)})
   }else if(step===9){title(26,27);bg('oak');clearTable()}
   else if(step===10){title(28,29);bg('oak');clean()}
   else{
     title(30,31);bg('oak');el(scene,'div','fmedal',L[r]);
     btn(tray,'fgo',L.back,leave);btn(tray,'freplay',L.replay,()=>{step=0;draw()});
     if(!finished){finished=true;window.HUDHUDProgress?.mark('h07');onComplete?.()}
   }
 }
 const checkpoint=HHPlace.get('h07',10);
 if(checkpoint?.at){
   step=checkpoint.at;
   const data=checkpoint.data||{};
   if(Object.hasOwn(data,"r"))r=data.r;const recipe=recipes.findIndex(row=>row[0]===r);if(recipe<0)step=0;else{n=recipe+2;food=recipes[recipe].slice(1);items=food.filter(k=>!['bread','cheese','egg'].includes(k))}
   HHPlace.restart(d,lang,()=>{busy=false;step=0;draw()});
 }
 draw();d.showModal()
}
window.HUDHUDH07={open,close:()=>active?.close()};
window.addEventListener('load',()=>{if(location.hash==='#family-meal')open({lang:new URLSearchParams(location.search).get('lang')||'ar'})},{once:true})
})();
