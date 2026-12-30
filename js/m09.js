/* HUDHUD M09 — أستعد للصلاة. Interactive preparation; no audio, no ritual simulation.
 * All imagery comes from approved soft-clay assets. Existing player avatars are reused.
 * Prayer mat is optional: a clean prayer place is sufficient. No fiqh-specific pose is taught.
 */
(()=>{'use strict';
if(window.HUDHUDM09)return;
const AS='assets/m09/', SAVE='hudhud-m09-v1', PHASES=[1, 0, 2, 4, 5, 7, 8, 9, 11, 12, 13], TOTAL=PHASES.length;
let words;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
words={
ar:{title:'أستعد للصلاة',back:'إلى قاعة الصلاة',next:(isGirl?"أكملي":"أكمل"),again:'ألعب مرة أخرى',end:'أصبحت مستعدّاً للصلاة',endDetail:'رتّبت أغراضي، وتحقّقت من الطهارة والوقت والمكان والقبلة. الآن أتهيّأ للعبادة بسكينة.',okay:'أحسنت. ',retry:(isGirl?"جرّبي تصرفاً آخر.":"جرّب تصرفاً آخر."),move:'المكان المناسب',tap:(isGirl?"المسي العنصر أو اسحبيه نحو المكان المناسب.":"المس العنصر أو اسحبه نحو المكان المناسب."),done:'تمّ الترتيب',steps:[
['أبدأ بترتيب حقيبتي','وصلت إلى قاعة الصلاة. أين أضع حقيبتي كي لا تعيق المصلّين؟','أضع الحقيبة على الرف، بعيداً عن موضع الصلاة.'],
['أرتّب حذائي','أين أضع الحذاء كي يبقى مدخل المسجد مرتباً؟','أضع الحذاء في مكان الأحذية، ولا أتركه في الممر.'],
['أبعد الألعاب عن موضع الصلاة',(isGirl?"هناك سيارة لعبة وكرة في الممر. أعيديهما واحدةً بعد الأخرى إلى السلة.":"هناك سيارة لعبة وكرة في الممر. أعدهما واحدةً بعد الأخرى إلى السلة."),'أُبقي ممرّ المصلّين خالياً من الألعاب.'],
['أرتّب قارورة الماء','أين أترك قارورة الماء حتى لا تعترض طريق أحد؟','أضعها على الرف قبل الصلاة.'],
['أتأكد من ثيابي','ما الخيار المناسب للصلاة؟','أختار ثياباً طاهرةً تستر ما يجب ستره.'],
['أتأكد من الطهارة','دخلت الخلاء وقضيت حاجتي. ماذا أفعل قبل أن أصلّي؟','أرجع إلى موضع الوضوء. فالطهارة شرط للصلاة.'],
['أنظّف مكان الصلاة',(isGirl?"وجدت ورقة على أرض القاعة. أبعديها عن الموضع النظيف.":"وجدت ورقة على أرض القاعة. أبعدها عن الموضع النظيف."),'أزيل الورقة وأترك المكان نظيفاً.'],
['هل السجادة الخاصة شرط؟','أرض المسجد نظيفة ومفروشة بالسجاد. هل أحتاج بالضرورة إلى سجادة خاصة؟','المكان الطاهر يكفي للصلاة، ولا تشترط سجادة شخصية.'],
['أختار مكاناً مناسباً','أين أقف حتى لا أغلق المدخل ولا أؤذي أحداً؟','أقف في موضع الصلاة، بعيداً عن الممر.'],
['أتحقق من جهة القبلة','يشير المحراب في هذه القاعة إلى جهة القبلة. ألمسه.','أعرف الآن اتجاه القبلة في القاعة.'],
['أبعد ما يشتّتني','أنهيت استخدام الهاتف. أضعه بعيداً قبل الصلاة.','أُبعد ما يشغلني لأتهيأ للصلاة بخشوع.'],
['أتحقق من دخول الوقت','كيف أعرف أن بإمكاني أداء الصلاة المفروضة الآن؟','أصلّي الفريضة بعد دخول وقتها، وأتحقق من وقت الصلاة بمصدر موثوق.'],
['أنوي الصلاة في قلبي','كيف أستحضر نيّتي قبل بدء الصلاة؟','النية محلّها القلب، ولا يلزمني التلفّظ بها بصوت مرتفع.'],
['مراجعة الاستعداد',(isGirl?"اختاري كل الأمور التي تتحققين منها قبل الصلاة.":"اختر كل الأمور التي تتحقق منها قبل الصلاة."),'جمعتُ أهم الاستعدادات. بداية الصلاة نفسها ستأتي في درس «أتعلّم الصلاة».']
],options:{clothes:['ثياب طاهرة مناسبة للصلاة','ثياب عليها نجاسة لم تُزل'],wudu:['أعود فأتوضأ','أصلّي دون طهارة'],mat:['يمكنني الصلاة على السجاد النظيف','لا تصحّ الصلاة إلا بسجادة خاصة'],time:['أتحقق من دخول وقت الصلاة','أختار أي وقت بلا تحقّق'],intent:['أنوي الصلاة في قلبي وأهدأ','يجب أن أصرخ بالنيّة كي تصحّ'],check:['طهارة الجسم والثياب','نظافة المكان','ستر مناسب','دخول وقت الصلاة','استقبال القبلة'],place:['وسط موضع الصلاة','أمام باب الدخول'],qibla:['المحراب','النافذة']},motion:[(isGirl?"ضعي الحقيبة على الرف":"ضع الحقيبة على الرف"),(isGirl?"ضعي الحذاء على الرف":"ضع الحذاء على الرف"),(isGirl?"أعيدي اللعبة إلى السلة":"أعد اللعبة إلى السلة"),(isGirl?"ضعي القارورة على الرف":"ضع القارورة على الرف"),'أزل الورقة من الأرض',(isGirl?"ضعي الهاتف بعيداً":"ضع الهاتف بعيداً")],feedback:(isGirl?"لاحظي ما يتغير في المشهد عند كل تصرّف.":"لاحظ ما يتغير في المشهد عند كل تصرّف.")},
de:{title:'Ich bereite mich auf das Gebet vor',back:'Zum Gebetssaal',next:'Weiter',again:'Noch einmal',end:'Gut auf das Gebet vorbereitet',endDetail:'Meine Sachen sind verstaut. Ich habe Reinheit, Zeit, Gebetsplatz und Gebetsrichtung geprüft.',okay:'Gut gemacht. ',retry:'Versuche etwas anderes.',move:'Richtiger Platz',tap:'Berühre den Gegenstand oder ziehe ihn an seinen Platz.',done:'Aufgeräumt',steps:[
['Meine Tasche aufräumen','Wo kann ich meine Tasche abstellen, ohne andere zu stören?','Die Tasche kommt in das Regal.'],['Meine Schuhe wegräumen','Wo sind meine Schuhe gut aufgehoben?','In das Schuhregal, nicht in den Durchgang.'],['Spielzeug wegräumen','Bringe das Auto und den Ball nacheinander in den Korb.','Der Durchgang bleibt frei.'],['Die Flasche abstellen','Wo steht die Trinkflasche sicher?','Auf dem Regal statt auf dem Weg.'],['Saubere Kleidung','Welche Kleidung ist passend?','Saubere, angemessen bedeckende Kleidung.'],['Reinheit prüfen','Ich war auf der Toilette. Was mache ich vor dem Gebet?','Vor dem Gebet erneuere ich die Gebetswaschung.'],['Platz reinigen','Auf dem Teppich liegt Papier. Räume es weg.','Der Platz wird sauber.'],['Brauche ich eine eigene Matte?','Der Moscheeteppich ist sauber. Brauche ich zwingend eine eigene Gebetsmatte?','Ein sauberer Gebetsplatz genügt.'],['Platz wählen','Wo kann ich stehen, ohne den Eingang zu blockieren?','Ich stehe im Gebetsbereich.'],['Richtung prüfen','Die Gebetsnische zeigt die Qibla an. Berühre sie.','Hier erkenne ich die Gebetsrichtung.'],['Ablenkung weglegen','Lege das Telefon vor dem Gebet beiseite.','So kann ich mich besser konzentrieren.'],['Gebetszeit prüfen','Wann beginne ich das Pflichtgebet?','Nach Beginn seiner Zeit.'],['Absicht fassen','Wie fasse ich meine Gebetsabsicht?','Die Absicht ist im Herzen.'],['Alles prüfen','Wähle alle wichtigen Vorbereitungen.','Die Vorbereitungen sind abgeschlossen.']
],options:{clothes:['Saubere, passende Kleidung','Nicht gereinigte, verunreinigte Kleidung'],wudu:['Erst die Gebetswaschung erneuern','Ohne Reinheit beten'],mat:['Sauberer Teppich reicht aus','Nur mit eigener Gebetsmatte ist es gültig'],time:['Zuverlässige Gebetszeit prüfen','Ohne Prüfung irgendwann anfangen'],intent:['Absicht im Herzen fassen','Die Absicht laut rufen müssen'],check:['Reinheit von Körper und Kleidung','Sauberer Gebetsplatz','Angemessene Bedeckung','Beginn der Gebetszeit','Qibla'],place:['Gebetsbereich','Im Eingang'],qibla:['Gebetsnische','Fenster']},motion:['Tasche ins Regal','Schuhe ins Regal','Spielzeug in den Korb','Flasche ins Regal','Papier aufheben','Telefon weglegen'],feedback:'Beobachte, was sich in der Szene verändert.'},
en:{title:'I prepare for prayer',back:'Back to prayer hall',next:'Continue',again:'Play again',end:'Ready for prayer',endDetail:'My belongings are put away. I checked purity, time, prayer space and direction, and can prepare to pray calmly.',okay:'Well done. ',retry:'Try another response.',move:'Right place',tap:'Tap the object or drag it to the right place.',done:'Tidied',steps:[
['Put away my backpack','Where should my backpack go so it does not block people?','I put it on the shelf.'],['Put away my shoes','Where should the shoes go?','In the shoe rack, not the passage.'],['Put away the toys','Move the toy car and ball into the basket, one by one.','The walkway stays clear.'],['Put down my water bottle','Where can I leave the bottle safely?','I put it on a shelf.'],['Choose clean clothes','What should I wear for prayer?','Clean clothing with appropriate covering.'],['Check purification','I used the toilet. What should I do before praying?','I renew my wudu before praying.'],['Clean the area','Pick up the paper from the prayer space.','The area is kept clean.'],['Is my own mat necessary?','The mosque carpet is clean. Must I have a personal prayer mat?','A clean prayer area is enough.'],['Choose a place','Where can I stand without blocking the doorway?','I stand in the prayer area.'],['Check prayer direction','The mihrab indicates the qibla. Touch it.','I can identify the direction here.'],['Put away distractions','Put away the phone before prayer.','I prepare to focus.'],['Check prayer time','When can I perform the obligatory prayer?','After its prescribed time begins.'],['Intention in my heart','How do I make an intention to pray?','The intention is in the heart.'],['Final review','Select everything I should check before prayer.','I have completed my preparation.']
],options:{clothes:['Clean, appropriately covering clothes','Clothes with impurity not removed'],wudu:['Renew my wudu first','Pray without purification'],mat:['A clean carpet is sufficient','Only a personal mat makes prayer valid'],time:['Confirm the prayer time from a reliable source','Start at any time without checking'],intent:['Make my intention quietly in my heart','Shout the intention aloud'],check:['Clean body and clothing','Clean prayer space','Appropriate covering','Prayer time has begun','Face the qibla'],place:['Prayer area','Entrance passage'],qibla:['Mihrab','Window']},motion:['Put backpack on shelf','Shoes onto rack','Toys into basket','Bottle on shelf','Pick up the paper','Put phone away'],feedback:'Watch the scene change as you make decisions.'}
};
});

const create=(tag,cls,txt)=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt!==undefined)el.textContent=txt;return el};
const button=(txt,fn,cls)=>{const el=create('button',cls,txt);el.type='button';el.onclick=fn;return el};
const img=(name,cls)=>{const i=create('img',cls);i.src=name.startsWith('assets/')?name:AS+name;i.alt='';i.draggable=false;return i};
let dlg=null, opts={},language='ar',phase=0,solved=false,complete=false,sub=0,character='girl',moving=false,status='',earned=false;
const txt=()=>words[language];
function cache(){try{localStorage.setItem(SAVE,JSON.stringify({phase,solved,complete:earned,sub}))}catch{}}
function hasEarned(){
 if(window.HUDHUDProgress?.isCompleted?.('m09'))return true;
 try{return JSON.parse(localStorage.getItem(SAVE)||'null')?.complete===true}catch{return false}
}
function report(s){status=s;const e=dlg?.querySelector('.m09-feedback');if(e)e.textContent=s}
function approve(){if(moving||solved)return;solved=true;cache();report(txt().okay+txt().steps[phase][2]);dlg?.querySelector('.m09-next')?.removeAttribute('disabled');dlg?.querySelector('.m09-stage')?.classList.add('is-done')}
function fail(){report(HUDHUDQuiz.hint(dlg,(phase===8?'space':'prep'),txt().retry,language,phase))}
function close(){if(!dlg)return;const d=dlg;dlg=null;d.close();d.remove();opts.onClose?.()}
function reset(){phase=PHASES[0];solved=false;complete=false;sub=0;status='';cache();draw()}
function advance(){if(!solved||moving)return;if(phase===PHASES.at(-1)){complete=earned=true;phase=TOTAL;cache();window.HUDHUDProgress?.mark?.('m09');opts.onComplete?.();draw();return}phase=PHASES[PHASES.indexOf(phase)+1];solved=false;sub=0;status='';cache();draw()}
function put(node,box,success){if(!node||moving||solved)return;moving=true;const current=dlg,a=node.getBoundingClientRect(),b=box.getBoundingClientRect();node.style.transition='transform .48s ease,opacity .48s ease';node.style.transform=`translate(${Math.round(b.left+b.width/2-a.left-a.width/2)}px,${Math.round(b.top+b.height/2-a.top-a.height/2)}px) scale(.48)`;node.style.opacity='.35';box.classList.add('m09-hit');setTimeout(()=>{if(dlg!==current)return;moving=false;success()},520)}
function prop(scene,file,cls,x,y,w){const n=img(file,'m09-prop '+cls);n.style.left=x+'%';n.style.top=y+'%';n.style.width=w+'%';scene.append(n);return n}
function marker(scene,x,y,label,cls){const n=button(label,()=>{},'m09-marker '+(cls||''));if((cls||'').includes('m09-destination')){n.dataset.label=label;n.setAttribute('aria-label',label);n.textContent=''}n.style.left=x+'%';n.style.top=y+'%';scene.append(n);return n}
function drag(node,target,success){node.tabIndex=0;node.setAttribute('role','button');node.setAttribute('aria-label',txt().motion[phase===6?4:phase]);let p=null,travelled=false;
node.addEventListener('pointerdown',e=>{if(moving||solved)return;p={id:e.pointerId,x:e.clientX,y:e.clientY};travelled=false;node.setPointerCapture?.(e.pointerId)});
node.addEventListener('pointermove',e=>{if(!p||e.pointerId!==p.id||moving)return;const dx=e.clientX-p.x,dy=e.clientY-p.y;travelled=travelled||Math.hypot(dx,dy)>6;node.style.transform=`translate(${dx}px,${dy}px)`});
node.addEventListener('pointerup',e=>{if(!p)return;p=null;node.style.transform='';if(travelled){const r=target.getBoundingClientRect();if(e.clientX>=r.left-42&&e.clientX<=r.right+42&&e.clientY>=r.top-42&&e.clientY<=r.bottom+42)put(node,target,success);else report(txt().tap);}else put(node,target,success)});
node.addEventListener('pointercancel',()=>{p=null;node.style.transform=''}) ;node.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();put(node,target,success)}});
}
function choices(panel,entries,correct){const list=create('div','m09-choices');HUDHUDQuiz.mix(list,'button');[0,1].map(i=>(phase%2?i:1-i)).forEach(i=>list.append(button(entries[i],()=>{if(solved||moving)return;i===correct?approve():fail()},'m09-choice')));panel.append(list)}
function startFinishButton(panel,n){const b=button(txt().next,advance,'m09-next');b.disabled=!solved;panel.append(b)}
function buildScene(host,panel){const s=create('div','m09-stage');host.append(s);s.append(img('hall-v1.webp','m09-art'));
const original=`assets/prayer-avatars/${character}-front.webp`;
const user=img(original,'m09-avatar');window.HUDHUDLessonLook?.set(user,original,character,'front');s.append(user);
function addAction(file,cls,x,y,w,tx,ty,text,after){const ob=prop(s,file,cls,x,y,w);const dest=marker(s,tx,ty,text,'m09-destination');const act=()=>put(ob,dest,after||approve);dest.onclick=act;drag(ob,dest,after||approve);panel.append(button(txt().motion[phase===6?4:phase],act,'m09-action'));}
s.dataset.phase=phase;
switch(phase){
 case 0:addAction('backpack-v1.webp','bag',43,65,16,84,45,txt().move);break;
 case 1:addAction('shoes-v1.webp','shoes',45,75,21,14,76,txt().move);break;
 case 2:{const target=marker(s,84,79,txt().move,'m09-destination');prop(s,'basket-v1.webp','basket',80,72,18);
  const items=[['toy-car-v1.webp',43,70,18],['toy-ball-v1.webp',62,69,12]];
  const ob=prop(s,items[sub][0],'toy',items[sub][1],items[sub][2],items[sub][3]);
  const putToy=()=>put(ob,target,()=>{if(sub===0){sub=1;cache();draw()}else approve()});target.onclick=putToy;drag(ob,target,()=>{if(sub===0){sub=1;cache();draw()}else approve()});panel.append(button(txt().motion[2]+' ('+(sub+1)+'/2)',putToy,'m09-action'));break;}
 case 3:addAction('bottle-v1.webp','bottle',52,71,12,84,43,txt().move);break;
 case 4:{prop(s,'clothes-v1.webp','clothes',49,57,38);choices(panel,txt().options.clothes,0);break;}
 case 5:{const tile=create('figure','m09-wudu-card');const station=img('assets/m04/station-wide-v1.webp','');station.alt='';tile.append(station,create('figcaption','',({ar:'مكان الوضوء',de:'Platz für Wudu',en:'Wudu area'})[language]));s.append(tile);choices(panel,txt().options.wudu,0);break;}
 case 6:{const paper=create('button','m09-paper','');paper.type='button';paper.style.left='55%';paper.style.top='72%';paper.append(create('span','m09-paper-surface'));s.append(paper);const target=marker(s,84,80,txt().move,'m09-destination');prop(s,'basket-v1.webp','basket',79,73,17);const action=()=>put(paper,target,approve);paper.onclick=action;drag(paper,target,approve);panel.append(button(txt().motion[4],action,'m09-action'));break;}
 case 7:{prop(s,'rug-rolled-v1.webp','rug',48,72,24);choices(panel,txt().options.mat,0);break;}
 case 8:{const correct=marker(s,43,63,txt().options.place[0],'m09-choice-marker');const wrong=marker(s,48,88,txt().options.place[1],'m09-choice-marker');correct.onclick=()=>{user.classList.add('m09-avatar-ready');approve()};wrong.onclick=fail;choices(panel,txt().options.place,0);break;}
 case 9:{const correct=marker(s,49,29,txt().options.qibla[0],'m09-choice-marker m09-qibla');const wrong=marker(s,79,25,txt().options.qibla[1],'m09-choice-marker');correct.onclick=approve;wrong.onclick=fail;choices(panel,txt().options.qibla,0);break;}
 case 11:{
  const names={
    ar:['جدول مواقيت المسجد','الفجر','الظهر','العصر','المغرب','العشاء'],
    en:['Mosque prayer timetable','Fajr','Dhuhr','Asr','Maghrib','Isha'],
    de:['Gebetszeiten der Moschee','Fadschr','Dhuhr','Asr','Maghrib','Ischa']
  }[language];
  const board=create('figure','m09-timetable'), list=create('ul','');
  board.append(create('figcaption','',names[0]),list);
  names.slice(1).forEach(name=>list.append(create('li','',name)));
  s.append(board);choices(panel,txt().options.time,0);break;
 }
 case 12:choices(panel,txt().options.intent,0);break;
 case 13:{const group=create('div','m09-checklist');const selected=new Set();txt().options.check.forEach((item,i)=>{const b=button(item,()=>{if(selected.has(i))return;selected.add(i);b.classList.add('checked');b.setAttribute('aria-pressed','true');cache();if(selected.size===5)approve()},'m09-check');b.setAttribute('aria-pressed','false');group.append(b)});panel.append(group);break;}
}
return s}
function stepCount(current,total,language){
 const number=new Intl.NumberFormat(language==='ar'?'ar-u-nu-arab':language);
 return number.format(current)+'/'+number.format(total);
}
function draw(){if(!dlg)return;dlg.replaceChildren();const t=txt();const head=create('header','m09-header');head.append(button(t.back,close,'m09-back'),create('strong','m09-title',t.title),create('span','m09-count',stepCount(complete?TOTAL:PHASES.indexOf(phase)+1,TOTAL,language)));dlg.append(head);
if(complete){const fin=create('section','m09-finish');fin.append(create('h2','',t.end),create('p','',t.endDetail),button(t.back,close,'m09-back'),button(t.again,reset,'m09-replay'));dlg.append(fin);return;}
const wrap=create('div','m09-layout'),view=create('div','m09-view'),panel=create('section','m09-panel');const [name,prompt]=t.steps[phase];panel.append(create('h2','m09-subtitle',name),create('p','m09-prompt',prompt));buildScene(view,panel);const feedback=create('p','m09-feedback',status);feedback.setAttribute('role','status');panel.append(feedback);startFinishButton(panel);wrap.append(view,panel);dlg.append(wrap);
if(solved){dlg.querySelector('.m09-next').disabled=false;dlg.querySelector('.m09-stage')?.classList.add('is-done');}
}
function open(options={}){if(dlg)close();opts=options;language=Object.hasOwn(words,options.lang)?options.lang:Object.hasOwn(words,document.documentElement.lang)?document.documentElement.lang:'ar';character=window.HUDHUDPlayer.resolve(options.character);earned=hasEarned();complete=false;phase=PHASES[0];sub=0;solved=false;status='';moving=false;dlg=create('dialog','m09-dialog');dlg.dir=language==='ar'?'rtl':'ltr';dlg.lang=language;dlg.setAttribute('aria-label',txt().title);dlg.addEventListener('cancel',e=>{e.preventDefault();close()});document.body.append(dlg);let old={};try{old=JSON.parse(localStorage.getItem(SAVE))||{}}catch{}
 if(!earned&&PHASES.includes(old.phase)){
   phase=PHASES[Math.min(TOTAL-1,PHASES.indexOf(old.phase)+Number(old.solved===true))];

   if(phase!==PHASES[0]||old.sub)HHPlace.restart(dlg,language,reset);
 }
 dlg.showModal();draw();return {phase,complete}}
window.HUDHUDM09={open,close,getState:()=>({phase,complete,solved,open:!!dlg}),version:'0.34.5'};
})();
