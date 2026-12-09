/* HUDHUD H06 — Table manners, v0.23.1. No external dependencies. */
(()=>{'use strict';
const base=new URL('../assets/h06/',document.currentScript.src).href;
const words={
ar:{title:'آداب الطعام والشراب',back:'إلى المطبخ',next:'أكمل',start:'نبدأ',again:'ألعب من جديد',done:'أنهيت المرحلة',loading:'نجهّز المائدة…',error:'لم تظهر الصور. حاول مرة أخرى.',retry:'أعد المحاولة',near:'الطعام القريب',far:'الطعام البعيد',side:'الطعام على الجانب',right:'يميني',left:'يساري',no:'لا، شكراً',rude:'هذا طعام سيّئ!',tryRight:'اختر يدك اليمنى.',tryNear:'خذ من أمامك.',goodRight:'آكل بيميني.',goodNear:'آكل ممّا يليني.',goodNo:'أعتذر بأدب، ولا أعيب الطعام.',tryNo:'اختر عبارة لطيفة.',steps:[['نجلس إلى المائدة','أقول: بسم الله.'],['بأيّ يد آكل؟','اختر اليد اليمنى.'],['آكل ممّا يليني','المس اللقمة القريبة منك.'],['لا أرغب في هذا الطعام','ماذا أقول؟'],['آدابي على المائدة','الحمد لله.']],rules:['آكل بيميني','آكل ممّا يليني','لا أعيب الطعام']},
en:{title:'Table manners',back:'Kitchen',next:'Continue',start:'Start',again:'Play again',done:'Finished',loading:'Setting the table…',error:'The pictures did not load. Please retry.',retry:'Retry',near:'Food nearest to me',far:'Food far from me',side:'Food at the side',right:'My right hand',left:'My left hand',no:'No, thank you',rude:'This food is bad!',tryRight:'Choose your right hand.',tryNear:'Take food from in front of you.',goodRight:'I eat with my right hand.',goodNear:'I eat from what is nearest to me.',goodNo:'I decline politely. I do not criticise food.',tryNo:'Choose kind words.',steps:[['At the table','I say: Bismillah.'],['Which hand do I use?','Choose your right hand.'],['Food nearest to me','Tap the bite closest to you.'],['I do not want this food','What can I say?'],['My table manners','Alhamdulillah.']],rules:['I eat with my right hand','I eat from what is nearest to me','I do not criticise food']},
de:{title:'Tischmanieren',back:'Zur Küche',next:'Weiter',start:'Start',again:'Noch einmal',done:'Geschafft',loading:'Wir decken den Tisch…',error:'Die Bilder fehlen. Bitte versuche es erneut.',retry:'Erneut versuchen',near:'Essen direkt vor mir',far:'Essen weit weg',side:'Essen an der Seite',right:'Meine rechte Hand',left:'Meine linke Hand',no:'Nein, danke',rude:'Das Essen ist schlecht!',tryRight:'Wähle deine rechte Hand.',tryNear:'Nimm das Essen direkt vor dir.',goodRight:'Ich esse mit rechts.',goodNear:'Ich esse, was direkt vor mir liegt.',goodNo:'Ich lehne freundlich ab und beschimpfe das Essen nicht.',tryNo:'Wähle freundliche Worte.',steps:[['Am Tisch','Ich sage: Bismillah.'],['Welche Hand nehme ich?','Wähle deine rechte Hand.'],['Direkt vor mir','Tippe auf das Essen vor dir.'],['Das möchte ich nicht essen','Was sage ich?'],['Meine Tischmanieren','Alhamdulillah.']],rules:['Ich esse mit rechts','Ich esse, was direkt vor mir liegt','Ich beschimpfe das Essen nicht']}}
const drinks={
 ar:{steps:[['أشرب وأنا جالس','اختر الصورة التي تجلس فيها الشخصية.'],['أشرب على ثلاث دفعات','أُبعِد الكأس عن فمي لأتنفّس بين الدفعات.']], seated:'جالس',standing:'قائم',sip:'آخذ دفعة',pause:'أُبعِد الكأس وأتنفّس',retry:'اختر صورة الشرب جلوساً.',done:'شربت على ثلاث دفعات.'},
 en:{steps:[['I sit to drink','Choose the picture where the child is sitting.'],['I drink in three sips','I move the cup away to breathe between sips.']], seated:'Sitting',standing:'Standing',sip:'Take a sip',pause:'Lower the cup and breathe',retry:'Choose the picture of sitting to drink.',done:'I drank in three sips.'},
 de:{steps:[['Ich trinke im Sitzen','Wähle das Bild, auf dem das Kind sitzt.'],['Ich trinke in drei Schlucken','Zwischen den Schlucken setze ich den Becher ab und atme.']], seated:'Sitzend',standing:'Stehend',sip:'Einen Schluck trinken',pause:'Becher absetzen und atmen',retry:'Wähle das Bild, auf dem das Kind im Sitzen trinkt.',done:'Ich habe in drei Schlucken getrunken.'}
};
let current=null, prepared;
const tableArt=(name,suffix='')=>base+name+'.webp?v=0.23.1'+suffix;
function prepareTable(suffix=''){
 const load=()=>Promise.all(['table','food','hand'].map(async name=>{
  const image=new Image();image.src=tableArt(name,suffix);await image.decode();return image;
 }));
 if(suffix)return load();
 prepared??=load().catch(error=>{prepared=null;throw error;});
 return prepared;
}
function open(options={}){if(current)current.close();const lang=words[options.lang]?options.lang:'ar',t=words[lang],drink=drinks[lang],steps=[...t.steps.slice(0,-1),...drink.steps,t.steps.at(-1)],last=steps.length-1,character=window.HUDHUDPlayer?.resolve(options.character)||'boy';let step=0,ready=false,busy=false,closed=false,epoch=0,complete=false,animations=[];const opener=document.activeElement;
const d=document.createElement('dialog');d.className='h06-dialog';d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t.title);
d.innerHTML=`<div class="h06-shell"><header><button data-back>${t.back}</button><strong>${t.title}</strong></header><div class="h06-scene"><div class="h06-progress" aria-label="${t.title}"></div><div class="h06-food" aria-hidden="true"></div><div class="h06-hand" aria-hidden="true"><div class="h06-bite"></div></div><div class="h06-targets"></div><div class="h06-hand-picks"></div><div class="h06-rules"></div><div class="h06-drink-art"></div></div><section class="h06-panel"><div class="h06-heading"><h2 tabindex="-1"></h2></div><p class="h06-instruction"></p><div class="h06-choices"></div><p class="h06-feedback" role="status" aria-live="polite"></p><button data-next></button></section></div>`;
const q=s=>d.querySelector(s),scene=q('.h06-scene'),food=q('.h06-food'),hand=q('.h06-hand'),bite=q('.h06-bite'),next=q('[data-next]');
scene.style.backgroundImage=`url("${base}table.webp?v=0.23.1")`;for(const el of [food,bite])el.style.backgroundImage=`url("${base}food.webp?v=0.23.1")`;hand.style.backgroundImage=`url("${base}hand.webp?v=0.23.1")`;
function feedback(msg){q('.h06-feedback').textContent=msg;}
function close(){if(closed)return;closed=true;observer.disconnect();epoch++;animations.forEach(a=>a.cancel());d.close();d.remove();current=null;options.onClose?.();if(opener?.isConnected)opener.focus({preventScroll:true});}
current={close,getState:()=>({step,ready,busy,complete,lang})};
q('[data-back]').onclick=close;d.addEventListener('cancel',e=>{e.preventDefault();close();});
function btn(label,action,cls=''){const b=document.createElement('button');b.type='button';b.textContent=label;b.className=cls;b.onclick=action;return b;}
function allow(msg){ready=true;next.disabled=false;feedback(msg);}
async function animate(el,frames,duration){const a=el.animate(frames,{duration:matchMedia('(prefers-reduced-motion: reduce)').matches?100:duration,fill:'forwards',easing:'ease-in-out'});animations.push(a);try{await a.finished;}catch{}return a;}
async function scoop(target){if(busy||ready)return;busy=true;window.HUDHUDSfx?.play('scoop');scene.classList.add('is-eating');next.disabled=true;const token=epoch;const sr=scene.getBoundingClientRect(),hr=hand.getBoundingClientRect(),tr=target.getBoundingClientRect();const dx=tr.left+tr.width/2-(hr.left+hr.width*.22),dy=tr.top+tr.height/2-(hr.top+hr.height*.23);const at=`translate(${dx}px,${dy}px) rotate(-8deg)`;const a=await animate(hand,[{transform:'translate(0,0)'},{transform:at}],850);if(closed||token!==epoch)return;bite.style.opacity='1';food.classList.add('eaten');await animate(hand,[{transform:at},{transform:`translate(${dx}px,${dy+12}px) rotate(-3deg)`},{transform:`translate(${sr.width*.08}px,${sr.height*.52}px) rotate(8deg) scale(1.12)`}],1300);if(closed||token!==epoch)return;bite.style.opacity='0';await animate(hand,[{transform:`translate(${sr.width*.08}px,${sr.height*.52}px) rotate(8deg) scale(1.12)`},{transform:'translate(0,0)'}],600);if(closed||token!==epoch)return;animations.forEach(x=>x.cancel());animations=[];busy=false;scene.classList.remove('is-eating');allow(t.goodNear);}
function layout(){const r=scene.getBoundingClientRect();const size=Math.min(r.width*(step===3?.76:.84),r.height*.95);food.style.width=size+'px';food.style.left=(r.width-size)/2+'px';const top=Math.max(12,Math.min(r.height*.23,r.height-size*.9-16));food.style.top=top+'px';for(const b of q('.h06-targets').children){const xy=b.classList.contains('near')?[.5,.72]:b.classList.contains('far')?[.5,.34]:[.24,.52];b.style.left=((r.width-size)/2+size*xy[0])+'px';b.style.top=(top+size*xy[1])+'px';}}
function setDrink(img,pose){
 const src=base+'drink-'+character+'-'+pose+'.webp?v=0.37.11';
 if(window.HUDHUDLessonLook)window.HUDHUDLessonLook.set(img,src,character);else img.src=src;
}
function drinkImage(pose){
 const img=document.createElement('img');
 setDrink(img,pose);
 img.alt='';
 return img;
}
function drinkSequence(){
 const area=q('.h06-drink-art');
 const picture=drinkImage('pause');
 const action=btn(drink.sip,takeSip);
 action.dataset.sfx='custom';
 let count=0,pausing=false;
 function takeSip(){
  if(pausing){window.HUDHUDSfx?.play('pause');pausing=false;setDrink(picture,'pause');action.textContent=drink.sip;return;}
  window.HUDHUDSfx?.play('sip');
  setDrink(picture,'seated');
  count++;
  feedback(new Intl.NumberFormat(lang).format(count)+' / '+new Intl.NumberFormat(lang).format(3));
  if(count===3){action.disabled=true;allow(drink.done);return;}
  pausing=true;action.textContent=drink.pause;
 }
 area.append(picture);q('.h06-choices').append(action);
}
const observer=new ResizeObserver(layout);observer.observe(scene);
function render(){epoch++;scene.classList.remove('is-eating');ready=step===0||step===last;busy=false;animations.forEach(a=>a.cancel());animations=[];scene.classList.toggle('is-drinking',step===4||step===5);q('.h06-drink-art').replaceChildren();food.className='h06-food';hand.style.display=step===2?'block':'none';bite.style.opacity='0';q('.h06-targets').replaceChildren();q('.h06-hand-picks').replaceChildren();q('.h06-choices').replaceChildren();q('.h06-rules').replaceChildren();q('.h06-feedback').textContent='';q('h2').textContent=steps[step][0];q('.h06-instruction').textContent=steps[step][1];next.textContent=step===0?t.start:step===last?t.done:t.next;next.disabled=!ready;q('.h06-progress').replaceChildren(...steps.map((_,i)=>{const s=document.createElement('span');s.className=i<=step?'active':'';return s;}));
if(step===1){for(const side of ['left','right']){const b=btn(t[side],()=>{if(ready)return;if(side==='right'){b.classList.add('selected');allow(t.goodRight);}else feedback(t.tryRight);},'h06-pick '+side);const img=document.createElement('img');img.src=base+'hand.webp?v=0.23.1';img.alt='';b.prepend(img);q('.h06-hand-picks').append(b);}}
if(step===2){for(const pos of ['near','far','side']){const b=btn('',()=>{if(busy||ready)return;if(pos==='near')scoop(b);else {window.HUDHUDSfx?.play('retry');feedback(t.tryNear);}},'h06-target '+pos+(pos==='near'?' guided':''));b.dataset.sfx='custom';b.setAttribute('aria-label',t[pos]);q('.h06-targets').append(b);}}
if(step===3){food.classList.add('vegetables');q('.h06-choices').append(btn(t.no,async()=>{if(ready||busy)return;busy=true;const token=epoch;await animate(food,[{transform:'translateX(0)'},{transform:'translateX(70%)',opacity:.3}],700);if(closed||token!==epoch)return;busy=false;allow(t.goodNo);}),btn(t.rude,()=>{if(!ready&&!busy)feedback(t.tryNo);}));}
if(step===4){
 for(const pose of ['standing','seated']){
  const choice=btn(drink[pose],()=>{if(ready)return;if(pose==='seated'){choice.classList.add('selected');allow(drink.seated);}else feedback(drink.retry);},'h06-drink-option');
  choice.prepend(drinkImage(pose));q('.h06-drink-art').append(choice);
 }
}
if(step===5)drinkSequence();
if(step===last){window.HUDHUDChallenges?.finishButton(q('.h06-choices'),'h06',lang);food.classList.add('eaten');q('.h06-rules').replaceChildren(...t.rules.map(s=>{const p=document.createElement('p');p.textContent=s;return p;}));q('.h06-choices').append(btn(t.again,()=>{step=0;render();}));if(!complete){complete=true;try{localStorage.setItem('hudhud-h06-v1',JSON.stringify({completed:true,date:new Date().toISOString()}));}catch{}options.onComplete?.();}}
layout();q('h2').focus({preventScroll:true});}
next.onclick=()=>{if(!ready||busy)return;if(step===last){close();return;}step++;render();};
let attempt=0;async function load(){attempt++;next.disabled=true;q('h2').textContent=t.loading;q('.h06-instruction').textContent='';q('.h06-choices').replaceChildren();const suffix=attempt>1?'&load='+attempt:'';try{await prepareTable(suffix);if(!closed){scene.style.backgroundImage=`url("${tableArt('table',suffix)}")`;food.style.backgroundImage=bite.style.backgroundImage=`url("${tableArt('food',suffix)}")`;hand.style.backgroundImage=`url("${tableArt('hand',suffix)}")`;render();}}catch{if(closed)return;q('h2').textContent=t.error;q('.h06-choices').append(btn(t.retry,load));}}
document.body.append(d);d.showModal();load();return current;
}
window.HUDHUDH06={open,preload:()=>prepareTable().catch(()=>{}),getState:()=>current?.getState()||null};
})();
