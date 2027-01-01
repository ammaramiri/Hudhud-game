'use strict';
(()=>{
const KEY='hudhud-m04-v1',BASE='assets/m04/';
const asset=name=>BASE+name+'-v'+(name==='mouth'?2:name==='nose'?3:['station','hands','feet','arms','ears'].includes(name)?2:1)+'.webp';
let L;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
L={
ar:{title:'كيف أتوضأ؟',back:'إلى موضع الوضوء',next:(isGirl?"أكملي":"أكمل"),finish:'أنهي التدريب',again:'أتدرب مجدداً',on:(isGirl?"افتحي الماء برفق":"افتح الماء برفق"),off:(isGirl?"أغلقي الماء":"أغلق الماء"),sound:'تشغيل الصوت',mute:'كتم الصوت',loading:'تحميل صور الوضوء…',retry:(isGirl?"أعيدي تحميل الصور":"أعد تحميل الصور"),failed:'تعذّر تحميل بعض الصور.',saved:'تعذّر الحفظ. يبقى تقدمك خلال هذه الزيارة.',hint:(isGirl?"المسي المناطق المحددة أو مرر إصبعك عليها. الأرقام مواضع تفاعل وليست عدد الغسلات.":"المس المناطق المحددة أو مرر إصبعك عليها. الأرقام مواضع تفاعل وليست عدد الغسلات."),need:(isGirl?"افتحي الماء أولاً.":"افتح الماء أولاً."),closeFirst:(isGirl?"أغلقي الماء بعد تبليل يديك، ثم امسحي.":"أغلق الماء بعد تبليل يديك، ثم امسح."),done:'أكملت التدريب على الوضوء',summary:'تعلمت الترتيب، وإتمام الغسل، والفرق بين الغسل والمسح.',practice:'هذا تدريب تعليمي. طبّق الوضوء الحقيقي مع أحد والديك.',once:'نتدرب على غسلة تستوعب العضو. ويجوز الغسل مرتين أو ثلاثاً؛ أما الرأس والأذنان فمسحة واحدة.',step:'المشهد',of:'من',good:'أتممت هذا الجزء.',wrong:(isGirl?"راجعي الشرح ثم جرّبي مجدداً.":"راجع الشرح ثم جرّب مجدداً."),bismillah:'بسم الله',intro:'أنوي الوضوء بقلبي، وأقول: بسم الله. أستعمل ماءً طهوراً، وأزيل ما يمنع وصوله إلى البشرة.',continuity:'في الوضوء الحقيقي أتبع الأعضاء بالترتيب دون فاصل طويل.',wet:'بلِّل اليدين بماء جديد',start:(isGirl?"ابدئي التدريب":"ابدأ التدريب"),question:'الرأس والأذنان…',answers:['أمسحهما مرة بيدين مبلولتين','أغسلهما مثل الذراعين'],groups:['أستعد','أغسل الكفين','المضمضة والاستنشاق','أغسل الوجه','أغسل اليدين مع المرفقين','أمسح الرأس والأذنين','أغسل الرجلين مع الكعبين','أتم الوضوء'],mouth:['أدير الماء في فمي ثم أخرجه','أستنشق الماء برفق إلى الأنف','أستنثر الماء من أنفي بيدي اليسرى'],mouthWrong:['أبتلع ماء المضمضة','أترك الأنف دون ماء','أحتفظ بالماء في الأنف'],notes:['أغسل باطن الكفين مع الأصابع.','أغسل ظاهر الكفين.','أوصل الماء بين الأصابع.','أتم غسل الكفين عند الرسغين.','آخذ الماء بيدي اليمنى، وأديره في فمي ثم أمجه دون بلعه.','أجذب الماء برفق إلى داخل الأنف، دون مبالغة؛ خاصة عند الصيام.','أخرج الماء من الأنف مستعيناً بيدي اليسرى. يمكن جمع المضمضة والاستنشاق من غرفة واحدة.','أغسل الوجه كله: من منابت الشعر المعتادة إلى الذقن، ومن الأذن إلى الأذن.','أبدأ باليمنى: من أطراف الأصابع إلى المرفق، مع غسل المرفق.','أتم غسل الجانب الآخر والمرفق.','ثم اليسرى: من أطراف الأصابع إلى المرفق، مع غسل المرفق.','أتم غسل الجانب الآخر والمرفق.','أبلل يدي بماء جديد، ثم أغلق الصنبور استعداداً للمسح.','أمسح بيدي المبلولتين من مقدم الرأس إلى مؤخره.','أعيد يدي إلى مقدم الرأس؛ الذهاب والعودة مسحة واحدة. لا أمسح الرقبة.','أمسح باطن الأذنين بالسبابتين وظاهرهما بالإبهامين، برفق ودون إدخال الأصابع عميقاً.','أبدأ بالرجل اليمنى: أغسل القدم مع الكعبين، وأوصل الماء بين الأصابع.','أتم غسل الجانبين وباطن القدم والعقب.','ثم الرجل اليسرى: أغسل القدم مع الكعبين، وأوصل الماء بين الأصابع.','أتم غسل الجانبين وباطن القدم والعقب.']},
en:{title:'How do I make wudu?',back:'To the wudu area',next:'Continue',finish:'Finish practice',again:'Practise again',on:'Turn water on gently',off:'Turn water off',sound:'Sound on',mute:'Mute',loading:'Loading wudu pictures…',retry:'Reload pictures',failed:'Some pictures could not load.',saved:'Saving unavailable. Progress stays for this visit.',hint:'Tap or trace the marked areas. Numbers mark targets, not wash counts.',need:'Turn the water on first.',closeFirst:'After wetting your hands, turn the tap off before wiping.',done:'Wudu practice complete',summary:'You practised the order, complete washing, and the difference between washing and wiping.',practice:'This is a learning activity. Practise real wudu with a parent.',once:'We practise one complete wash. Washing twice or three times is also allowed. The head and ears are wiped once.',step:'Scene',of:'of',good:'You completed this part.',wrong:'Read the explanation and try again.',bismillah:'Bismillah',intro:'I intend wudu in my heart and say Bismillah. I use purifying water and remove anything blocking water from reaching the skin.',continuity:'In real wudu, I follow the order without a long break between parts.',wet:'Wet hands with fresh water',start:'Begin practice',question:'For the head and ears…',answers:['Wipe once with wet hands','Wash them like the arms'],groups:['Get ready','Wash the hands','Rinse mouth and nose','Wash the face','Wash hands and arms, including elbows','Wipe head and ears','Wash feet, including ankles','Finish wudu'],mouth:['Swish water in the mouth, then spit it out','Draw water gently into the nose','Blow water out using the left hand'],mouthWrong:['Swallow the rinsing water','Leave the nose unrinsed','Keep the water in the nose'],notes:['Wash the palms and fingers.','Wash the backs of the hands.','Let water reach between the fingers.','Finish washing the hands at the wrists.','Take water in the right hand, swish it inside the mouth and spit it out without swallowing.','Draw water gently into the nose. Do not overdo it, especially when fasting.','Blow the water out, using the left hand. Mouth and nose rinsing can share one handful of water.','Wash the whole face: from the usual hairline to the chin, and from ear to ear.','Start with the right: wash from fingertips through the elbow, including the elbow.','Wash the other side and the elbow fully.','Then the left: wash from fingertips through the elbow, including the elbow.','Wash the other side and the elbow fully.','Wet your hands with fresh water, then turn off the tap before wiping.','Wipe with wet hands from the front of the head to the back.','Return your hands to the front. Forward and back count as one wipe. Do not wipe the neck.','Gently wipe inside both ears with index fingers and outside with thumbs. Do not insert fingers deeply.','Start with the right foot: wash the foot and both ankle bones, including between toes.','Wash the sides, sole and heel fully.','Then the left foot: wash the foot and both ankle bones, including between toes.','Wash the sides, sole and heel fully.']},
de:{title:'Wie mache ich Wudu?',back:'Zum Waschbereich',next:'Weiter',finish:'Übung abschließen',again:'Erneut üben',on:'Hahn leicht aufdrehen',off:'Hahn zudrehen',sound:'Ton an',mute:'Ton aus',loading:'Bilder werden geladen…',retry:'Bilder neu laden',failed:'Einige Bilder konnten nicht geladen werden.',saved:'Speichern nicht möglich. Der Fortschritt bleibt für diesen Besuch.',hint:'Berühre die markierten Bereiche. Zahlen markieren Ziele, nicht die Anzahl der Waschungen.',need:'Öffne zuerst das Wasser.',closeFirst:'Schließe nach dem Befeuchten der Hände den Hahn, bevor du streichst.',done:'Wudu-Übung abgeschlossen',summary:'Du hast Reihenfolge, vollständiges Waschen und den Unterschied zum Streichen geübt.',practice:'Dies ist eine Lernübung. Übe die echte Gebetswaschung mit einem Elternteil.',once:'Wir üben eine vollständige Waschung. Zweimal oder dreimal Waschen ist ebenfalls erlaubt. Kopf und Ohren werden einmal bestrichen.',step:'Szene',of:'von',good:'Diesen Teil hast du geschafft.',wrong:'Lies die Erklärung und versuche es erneut.',bismillah:'Bismillah',intro:'Ich beabsichtige Wudu im Herzen und sage Bismillah. Ich verwende reinigendes Wasser und entferne alles, was Wasser von der Haut abhält.',continuity:'Bei echtem Wudu halte ich die Reihenfolge ein, ohne lange Pausen zwischen den Körperteilen.',wet:'Hände mit frischem Wasser befeuchten',start:'Übung beginnen',question:'Kopf und Ohren…',answers:['Einmal mit feuchten Händen bestreichen','Wie die Arme waschen'],groups:['Vorbereiten','Hände waschen','Mund und Nase spülen','Gesicht waschen','Hände und Arme samt Ellenbogen waschen','Kopf und Ohren bestreichen','Füße samt Knöcheln waschen','Wudu abschließen'],mouth:['Wasser im Mund bewegen und ausspucken','Wasser sanft in die Nase ziehen','Wasser mit Hilfe der linken Hand ausschnauben'],mouthWrong:['Das Spülwasser schlucken','Die Nase nicht spülen','Wasser in der Nase behalten'],notes:['Wasche Handflächen und Finger.','Wasche die Handrücken.','Lasse Wasser zwischen die Finger gelangen.','Vervollständige das Waschen an den Handgelenken.','Nimm Wasser in die rechte Hand, bewege es im Mund und spucke es aus, ohne es zu schlucken.','Ziehe Wasser sanft in die Nase. Übertreibe nicht, besonders beim Fasten.','Schnaube das Wasser mit Hilfe der linken Hand aus. Mund und Nase können aus einer Handvoll Wasser gespült werden.','Wasche das ganze Gesicht: vom üblichen Haaransatz bis zum Kinn und von Ohr zu Ohr.','Beginne rechts: von den Fingerspitzen bis einschließlich Ellenbogen.','Wasche auch die andere Seite und den Ellenbogen vollständig.','Dann links: von den Fingerspitzen bis einschließlich Ellenbogen.','Wasche auch die andere Seite und den Ellenbogen vollständig.','Befeuchte die Hände mit frischem Wasser. Schließe dann den Hahn vor dem Streichen.','Streiche mit feuchten Händen vom vorderen Haaransatz bis zum Hinterkopf.','Führe die Hände wieder nach vorn. Hin und zurück zählt als einmal. Streiche nicht über den Nacken.','Bestreiche beide Ohren innen mit den Zeigefingern und außen mit den Daumen. Führe Finger nicht tief ein.','Beginne mit dem rechten Fuß: Wasche den Fuß samt beiden Knöcheln, auch zwischen den Zehen.','Wasche Seiten, Sohle und Ferse vollständig.','Dann den linken Fuß: Wasche den Fuß samt beiden Knöcheln, auch zwischen den Zehen.','Wasche Seiten, Sohle und Ferse vollständig.']}
};
// Short child-facing instructions; retain the fuller explanations behind an optional disclosure.
for(const t of Object.values(L)){t.details={intro:t.intro,once:t.once,notes:[...t.notes],continuity:t.continuity};}
Object.assign(L.ar,{back:'إلى موضع الوضوء',on:'أفتح الماء قليلاً',off:(isGirl?"أغلقي الماء":"أغلق الماء"),hint:'الدوائر مواضع للغسل، والأرقام لا تعني عدد الغسلات.',good:'',more:'شرح أكثر',intro:'أنوي الوضوء بقلبي. أقول: بسم الله.',summary:'تعلمت الوضوء بالترتيب.',practice:'أتدرب مع أحد والديَّ.',wet:'أبلّل يديَّ',question:'كيف أمسح الرأس والأذنين؟',answers:['بيدين مبلولتين، مرة واحدة','أغسلهما مثل الذراعين'],groups:['أستعد للوضوء','أغسل كفّيَّ','أغسل فمي وأنفي','أغسل وجهي','أغسل ذراعيَّ','أمسح رأسي وأذنيَّ','أغسل قدميَّ','أحافظ على الماء'],notes:['أغسل باطن كفّيَّ وأصابعي.','أغسل ظهر كفّيَّ.','أغسل بين الأصابع.','أغسل كفّيَّ حتى الرسغين.','أحرّك الماء في فمي ثم أخرجه.','أُدخل الماء في أنفي برفق.','أُخرج الماء من أنفي بيدي اليسرى.','أغسل وجهي من الشعر إلى الذقن، ومن الأذن إلى الأذن.','أغسل يدي اليمنى حتى المرفق، وأغسل المرفق أيضاً.','أغسل الجانب الآخر مع المرفق.','أغسل يدي اليسرى حتى المرفق، وأغسل المرفق أيضاً.','أغسل الجانب الآخر مع المرفق.','أبلّل يديَّ بماء جديد قبل المسح.','أمسح رأسي من الأمام إلى الخلف.','أعيد يديَّ إلى الأمام. هذه مسحة واحدة.','أمسح أذنيَّ: الداخل بالسبابتين، والخارج بالإبهامين.','أغسل قدمي اليمنى مع الكعبين وبين الأصابع.','أغسل الجانبين وباطن القدم والعَقِب.','أغسل قدمي اليسرى مع الكعبين وبين الأصابع.','أغسل الجانبين وباطن القدم والعَقِب.']});
Object.assign(L.en,{back:'To the wudu area',on:'Turn on a little water',off:'Turn off the water',hint:'Numbers mark places to wash, not how many times.',good:'',more:'Learn more',intro:'I intend wudu in my heart. I say Bismillah.',summary:'I learnt wudu in order.',practice:'I practise with a parent.',wet:'Wet my hands',question:'How do I wipe my head and ears?',answers:['Once, with wet hands','Wash them like my arms'],groups:['Get ready','Wash my hands','Rinse mouth and nose','Wash my face','Wash my arms','Wipe head and ears','Wash my feet','Save water'],notes:['Wash my palms and fingers.','Wash the backs of my hands.','Wash between my fingers.','Wash my hands up to the wrists.','Swish water in my mouth, then spit it out.','Draw water gently into my nose.','Blow it out using my left hand.','Wash my face from hairline to chin, and ear to ear.','Wash my right hand and arm, including the elbow.','Wash the other side and the elbow.','Wash my left hand and arm, including the elbow.','Wash the other side and the elbow.','Wet my hands with fresh water before wiping.','Wipe from the front of my head to the back.','Bring my hands forwards again. That is one wipe.','Wipe inside my ears with index fingers, outside with thumbs.','Wash my right foot, ankles and between the toes.','Wash the sides, sole and heel.','Wash my left foot, ankles and between the toes.','Wash the sides, sole and heel.']});
Object.assign(L.de,{back:'Zum Waschbereich',on:'Hahn leicht aufdrehen',off:'Hahn zudrehen',hint:'Die Zahlen zeigen Stellen, keine Wiederholungen.',good:'',more:'Mehr erfahren',intro:'Ich nehme mir Wudu im Herzen vor. Ich sage Bismillah.',summary:'Ich habe Wudu in der richtigen Reihenfolge geübt.',practice:'Ich übe mit meinen Eltern.',wet:'Hände befeuchten',question:'Wie bestreiche ich Kopf und Ohren?',answers:['Einmal mit feuchten Händen','Ich wasche sie wie die Arme'],groups:['Ich bereite mich vor','Ich wasche die Hände','Mund und Nase spülen','Ich wasche mein Gesicht','Ich wasche die Arme','Kopf und Ohren bestreichen','Ich wasche die Füße','Wasser sparen'],notes:['Ich wasche Handflächen und Finger.','Ich wasche die Handrücken.','Ich wasche zwischen den Fingern.','Ich wasche bis zu den Handgelenken.','Wasser im Mund bewegen und ausspucken.','Wasser sanft in die Nase ziehen.','Mit der linken Hand ausschnauben.','Gesicht vom Haaransatz bis zum Kinn und von Ohr zu Ohr waschen.','Rechte Hand und Arm waschen, auch den Ellenbogen.','Auch die andere Seite und den Ellenbogen waschen.','Linke Hand und Arm waschen, auch den Ellenbogen.','Auch die andere Seite und den Ellenbogen waschen.','Hände vor dem Streichen mit frischem Wasser befeuchten.','Von vorn bis zum Hinterkopf streichen.','Die Hände wieder nach vorn führen. Das zählt als einmal.','Ohren innen mit Zeigefingern, außen mit Daumen bestreichen.','Rechten Fuß samt Knöcheln und zwischen den Zehen waschen.','Seiten, Sohle und Ferse waschen.','Linken Fuß samt Knöcheln und zwischen den Zehen waschen.','Seiten, Sohle und Ferse waschen.']});
Object.assign(L.ar,{watch:['أتمضمض','أستنشق برفق','أستنثر'],replayMotion:'أشاهد مرة أخرى',motion:['آخذ قليلاً من الماء','أحرّك الماء في فمي','أُخرج الماء إلى الحوض','أُدخل قليلاً من الماء برفق','أُخرج الماء بيدي اليسرى']});
Object.assign(L.en,{watch:['Rinse my mouth','Rinse my nose gently','Blow the water out'],replayMotion:'Watch again',motion:['Take a little water','Swish the water in my mouth','Spit the water into the basin','Draw a little water in gently','Blow it out using my left hand']});
Object.assign(L.de,{watch:['Mund ausspülen','Nase sanft spülen','Wasser ausschnauben'],replayMotion:'Noch einmal ansehen',motion:['Etwas Wasser nehmen','Wasser im Mund bewegen','Wasser ins Becken ausspucken','Etwas Wasser sanft einziehen','Mit der linken Hand ausschnauben']});

});
// A segment is a view inside one of eight scenes, never a separate map stage.
const S=[
{g:0,kind:'intro'},
{g:1,kind:'hands',sheet:'hands',frame:2,note:0,points:[[50,53]]},
...[0,1,2].map(i=>({g:2,sheet:i===0?'mouth':'nose',frame:i===2?2:0,note:4+i,kind:'mouth',choice:i})),
{g:3,sheet:'head',frame:0,note:7,points:[[47,20],[30,40],[66,40],[48,56]]},
...[0,1,2,3].map((frame,i)=>({g:4,sheet:'arms',frame,note:8+i,points:i<2?[[25,70],[53,48],[80,25]]:[[74,71],[49,48],[22,25]]})),
{g:5,sheet:'head',frame:3,note:12,kind:'wet'},
{g:5,sheet:'head',frame:1,note:13,kind:'wipe',points:[[50,24],[50,50],[50,74]]},
{g:5,sheet:'head',frame:1,note:14,kind:'wipe',points:[[50,74],[50,50],[50,24]]},
{g:5,sheet:'ears',frame:0,note:15,points:[[45,42],[49,44],[53,35],[51,39]],kind:'ears'},
...[0,3,2,1].map((frame,i)=>({g:6,sheet:'feet',frame,note:16+i,points:i%2===0?[[50,34],[50,58],[50,79]]:(frame===1?[[23,56],[53,66],[78,65]]:[[77,56],[47,66],[22,65]])})),
{g:7,kind:'finish'}];
const fresh=()=>({version:1,handRevision:2,segment:0,marks:[],answer:false,water:false,excess:false,wet:false,complete:false,mistakes:0,bestStars:0});
let state=fresh(),dialog,opts={},lang='ar',muted=true,loaded=false,busy=false,failed=false,storageOK=true,message='',epoch=0,oldFocus,audio,frameBox,observer,playing=false,motionFrame=0;
const c=()=>L[lang],current=()=>S[state.segment];
function syncWater(){const a=current();if(a.g>0&&a.g<7)state.water=a.g!==5||(a.kind==='wet'&&!state.wet);}
let earned=false;
function save(){earned ||= state.complete;state.earsRevision=2;try{localStorage.setItem(KEY,JSON.stringify({...state,earned}));}catch{storageOK=false;}}
function read(){try{const d=JSON.parse(localStorage.getItem(KEY)||'null');if(d?.version===1&&d.handRevision!==2&&Number.isInteger(d.segment)){if(d.segment>4)d.segment-=3;else if(d.segment>0){d.segment=1;d.marks=[];}d.handRevision=2;}if(!d||d.version!==1||!Number.isInteger(d.segment)||d.segment<0||d.segment>=S.length||!Array.isArray(d.marks))return;for(const k of ['answer','water','wet','complete'])if(typeof d[k]!=='boolean')return;for(const k of ['mistakes','bestStars'])if(!Number.isInteger(d[k])||d[k]<0||d[k]>(k==='bestStars'?3:1000))return;const n=S[d.segment].points?.length||0;if(d.marks.some(x=>!Number.isInteger(x)||x<0||x>=n)||new Set(d.marks).size!==d.marks.length)return;if(d.segment>10&&!d.wet)return;if(d.complete&&(d.segment!==S.length-1||d.water||!d.answer))return;state={...fresh(),...d};if(S[state.segment].kind==='ears'&&d.earsRevision!==2)state.marks=[];syncWater();}catch{storageOK=false;}}
function el(tag,cls,txt){const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;}
function btn(cls,txt,fn){const b=el('button',cls,txt);b.type='button';b.onclick=fn;return b;}
function ping(){}
function ready(){if(playing)return false;const a=current();if(a.kind==='intro')return state.water&&!state.excess;if(a.kind==='finish')return !state.water&&state.answer;if(a.kind==='wet')return state.wet&&!state.water;if(a.kind==='mouth')return state.answer;return state.marks.length===(a.points?.length||0);}
function change(){save();ping();render();}
function mark(i){const a=current();if(!loaded||playing||state.complete||!a.points||state.marks.includes(i))return;if(a.kind==='hands'){animate('hands',()=>{state.marks.push(i);message='';advance();},i);return;}if(a.g===5&&!state.wet){message=c().closeFirst;render();return;}if((a.kind==='wipe'||a.kind==='ears')&&i!==state.marks.length)return;state.marks.push(i);message='';save();ping();if(a.kind==='ears'){render();return;}updateTargets();}
function updateTargets(){if(!dialog)return;dialog.querySelectorAll('.m04-target').forEach((b,i)=>{b.disabled=state.marks.includes(i);b.classList.toggle('is-done',b.disabled);b.setAttribute('aria-pressed',String(b.disabled));});const n=dialog.querySelector('.m04-next');if(n)n.disabled=!ready();const p=dialog.querySelector('.m04-status');if(p)p.textContent=ready()?c().good:message;}
function choose(ok){if(state.answer)return;if(ok){state.answer=true;message='';}else{state.mistakes++;message=c().wrong;}change();}
function animate(kind,commit,target=0){
 if(playing||!loaded||!dialog?.open)return;playing=true;const token=epoch,box=frameBox;
 const next=dialog.querySelector('.m04-next');if(next)next.disabled=true;
 const play=dialog.querySelector('.m04-demonstrate');if(play)play.disabled=true;
 box.setAttribute('aria-busy','true');
 const caption=el('p','m04-action-caption');caption.setAttribute('role','status');
 if(kind!=='hands')box.append(caption);
 const layer=el('div','m04-motion-water');box.append(layer);const drops=[];
 if(kind!=='hands')for(let i=0;i<20;i++){const n=el('span','m04-droplet');layer.append(n);drops.push(n);}
 const reduced=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
 const duration=kind==='mouth'?4600:kind==='hands'?1100:2400;
 let start;
 function picture(i){box.style.backgroundPosition=(i%2*100)+'% '+(Math.floor(i/2)*100)+'%';}
 function frame(now){
  if(token!==epoch||!dialog.open)return;
  start??=now;const t=Math.min(1,(now-start)/duration);let visible=true;
  if(kind==='mouth'){
   if(t<.23){picture(0);caption.textContent=c().motion[0];}
   else if(t<.65){picture(reduced?1:(Math.floor((t-.23)*12)%2?3:1));caption.textContent=c().motion[1];visible=false;}
   else if(t<.93){picture(2);caption.textContent=c().motion[2];}
   else{picture(3);caption.textContent=c().motion[2];visible=false;}
  }else if(kind==='inhale'){picture(t<.4?0:1);caption.textContent=c().motion[3];visible=t>.18&&t<.85;}
  else if(kind==='exhale'){picture(t<.88?2:3);caption.textContent=c().motion[4];visible=t>.15&&t<.85;}
  drops.forEach((n,i)=>{
   const phase=reduced?i/20:((t*3+i/20)%1),side=i%2?-1:1;
   let x,y;
   if(kind==='mouth'&&t<.23){x=50+Math.sin(i)*3;y=39-phase*15;}
   else if(kind==='mouth'){
    const q=phase;x=(1-q)*(1-q)*50+2*(1-q)*q*79+q*q*80;y=(1-q)*(1-q)*26+2*(1-q)*q*28+q*q*87;
   }else if(kind==='inhale'){x=55+Math.sin(i)*2*(1-phase);y=51-phase*13;}
   else{x=53+Math.sin(i*1.7)*phase*5;y=40+phase*phase*49;}
   n.style.left=x+'%';n.style.top=y+'%';n.style.opacity=visible?String((1-phase)*.85):'0';
  });
  if(t<1)motionFrame=requestAnimationFrame(frame);
  else{playing=false;commit();if(kind!=='hands'){ping();render();}}
 }
 motionFrame=requestAnimationFrame(frame);
}
function advance(){if(!loaded||!ready()||state.complete)return;if(state.segment===S.length-1){state.complete=true;state.bestStars=Math.max(state.bestStars,state.mistakes===0?3:state.mistakes<4?2:1);save();opts.onComplete?.({stars:state.mistakes===0?3:state.mistakes<4?2:1,bestStars:state.bestStars});}else{state.segment++;syncWater();state.marks=[];state.answer=false;message='';save();}render();dialog.querySelector('.m04-title')?.focus({preventScroll:true});}
function fit(){if(!frameBox)return;const scene=frameBox.parentElement;if(!scene)return;const r=scene.getBoundingClientRect(),a=current();let ratio=1;const w=Math.min(r.width,r.height*ratio);frameBox.style.width=w+'px';frameBox.style.height=(w/ratio)+'px';}
// Coordinates in a 627 px square. The tap ends at (315,179) on hands-v2 cell 2.
// Draw only the wet region, with a refracted strip sampled from the photo.
function runningWater(box,hands,strong=false){
 const sheet=new Image();sheet.src=asset(hands?'hands':'station');
 const layer=el('canvas',hands?'m04-hand-flow':'m04-stream'+(strong?' strong-flow':''));
 const x=hands?315:313.5,top=hands?177:249,hit=hands?249:432,r=hands?10:strong?12:5.8;
 const left=210,y0=top-3,w=210,h=(hands?554:471)-y0;
 layer.width=w*2;layer.height=h*2;
 Object.assign(layer.style,{left:left/6.27+'%',top:y0/6.27+'%',width:w/6.27+'%',height:h/6.27+'%'});
 layer.setAttribute('aria-hidden','true');box.append(layer);
 const ctx=layer.getContext('2d'),still=matchMedia('(prefers-reduced-motion: reduce)').matches;
 ctx.setTransform(2,0,0,2,-2*left,-2*y0);
 const tau=Math.PI*2;
 function oval(a,b,rx,ry,c,angle=0){
  ctx.fillStyle=c;ctx.beginPath();ctx.ellipse(a,b,rx,ry,angle,0,tau);ctx.fill();
 }
 function bead(a,b,size,tilt){
  oval(a,b,size,size*1.52,'rgba(39,70,72,.25)',tilt);
  oval(a,b-.35,size*.9,size*1.35,'rgba(222,248,255,.52)',tilt);
  oval(a-size*.32,b-size*.6,size*.42,size*.52,'rgba(255,255,255,.95)');
 }
 let last=-100;
 function paint(now){
  if(!layer.isConnected||!dialog.open)return;
  if(!still)requestAnimationFrame(paint);
  if(now-last<32)return;last=now;
  const t=still ? 0.23 : now/1000;
  ctx.clearRect(left,y0,w,h);
  const height=hit-top;
  const mid=y=>x+Math.sin(y*.15-t*24)*.45*y/height;
  const radius=y=>r/Math.pow(1+y/55,.22)+.38*Math.sin(.19*y-25*t);
  ctx.save();ctx.beginPath();
  for(let y=0;y<=height;y++)ctx.lineTo(mid(y)-radius(y),top+y);
  for(let y=height;y>=0;y--)ctx.lineTo(mid(y)+radius(y),top+y);
  ctx.closePath();ctx.clip();
  if(sheet.naturalWidth){
   const mul=hands?1:2;
   ctx.globalAlpha=.76;
   for(let j=0;j<height;j+=2){
    const shift=4*Math.sin(j*.12-21*t);
    ctx.drawImage(sheet,(x-2*r+shift)*mul,(top+j)*mul+(hands?627:0),4*r*mul,2*mul,x-r-1,top+j,2*r+2,2.2);
   }
   ctx.globalAlpha=1;
  }
  const shade=ctx.createLinearGradient(x-r,0,x+r,0);
  for(const [a,c] of [[0,'#fcffffed'],[.11,'#5e868f9c'],[.24,'#f1ffffc9'],[.36,'#d7f0f359'],[.58,'#6ba1b55c'],[.74,'#ffffff97'],[.9,'#51758380'],[1,'#ffffffd9']])shade.addColorStop(a,c);
  ctx.fillStyle=shade;ctx.fillRect(x-2*r,top,4*r,height);
  for(const a of [-.96,-.63,.19,.76,.98]){
   ctx.beginPath();
   for(let j=0;j<=height;j+=2)ctx.lineTo(mid(j)+radius(j)*a+.45*Math.sin(j*.21-t*23+a),top+j);
   ctx.strokeStyle=Math.abs(a)>.9?'#ffffffd9':'#ffffff88';ctx.lineWidth=1.1;ctx.stroke();
  }
  for(let i=0;i<22;i++){
   const u=(t*320/height+i*.618)%1,j=height*u*(.68+.32*u);
   oval(mid(j)+.8*radius(j)*Math.sin(i*12.1),top+j,.55,2+3*u,'#ffffff9a');
  }
  ctx.restore();
  const mist=ctx.createRadialGradient(x,hit,0,x,hit,r*2.35);
  mist.addColorStop(0,'#f4ffffcc');mist.addColorStop(1,'#e1faff00');
  oval(x,hit,r*2.35,r*2.35,mist);
  for(let i=0;i<28;i++){
   const u=(t*(2.2+i%4*.25)+i*.38196)%1,s=i%2?1:-1;
   const dx=s*(r*.35+u*(8+i%6*5)),dy=(16+i%4*3)*u*u-(i%7*4+10)*u;
   ctx.globalAlpha=1-u*u;bead(x+dx,hit+dy,1.05+i%4*.34,s*u);ctx.globalAlpha=1;
  }
  if(hands){
   // Rivulets follow the fingers, then fall vertically through the gap between wrists.
   for(let i=0;i<8;i++){
    const u=(t*1.65+i*.37)%1,s=i%2?1:-1;
    const px=x+s*(6+u*30+6*Math.sin(i+u*5)),py=hit+u*113;
    ctx.globalAlpha=.88*(1-u);bead(px,py,1.65,-s*.4);ctx.globalAlpha=1;
   }
   for(let i=0;i<5;i++){
    const u=(t*1.85+i*.21)%1;
    ctx.globalAlpha=.8*(1-u*u);bead(316+Math.sin(i*3.4)*7,421+u*u*100,1.6,0);ctx.globalAlpha=1;
   }
  }else{
   for(let i=0;i<2;i++){
    const u=(t*1.8+i*.5)%1;
    ctx.beginPath();ctx.ellipse(x,hit+1,9+u*32,3+u*7,0,0,tau);
    ctx.strokeStyle='rgba(245,255,255,'+(.78*(1-u))+')';ctx.lineWidth=1.25;ctx.stroke();
   }
  }
 }
 paint(performance.now());
}

function render(){if(!dialog?.open)return;observer?.disconnect();const t=c(),a=current();dialog.replaceChildren();dialog.dir=lang==='ar'?'rtl':'ltr';dialog.lang=lang;const header=el('header','m04-header');header.append(btn('m04-back',t.back,()=>dialog.close()),el('strong','',t.title));dialog.append(header);
if(!loaded){const n=el('div','m04-loading');n.append(el('p','',failed?t.failed:t.loading));if(failed)n.append(btn('m04-retry',t.retry,load));dialog.append(n);return;}
const layout=el('div','m04-layout'),scene=el('div','m04-scene'),dock=el('section','m04-dock');layout.append(scene,dock);dialog.append(layout);frameBox=el('div','m04-frame');scene.append(frameBox);if(a.sheet&&!state.complete){frameBox.style.backgroundImage='url("'+asset(a.sheet)+'")';frameBox.style.backgroundSize='200% 200%';const shown=a.kind==='ears'?Math.min(state.marks.length,3):a.kind==='mouth'&&state.answer?(a.choice===1?1:3):a.frame;frameBox.style.backgroundPosition=(shown%2*100)+'% '+(Math.floor(shown/2)*100)+'%';}else{frameBox.classList.add('m04-station');if(state.water)runningWater(frameBox,false,state.excess);}

if(a.kind==='intro'&&window.HUDHUDM31&&!state.water)dock.append(btn('m04-sunnah',({ar:'سنن الوضوء · اختياري',de:'Sunna beim Wudu · freiwillig',en:'Wudu Sunnah · optional'})[lang],()=>window.HUDHUDM31.open({lang})));
if(a.kind==='hands'&&!state.complete)runningWater(frameBox,true);
const heading=el('h2','m04-title',state.complete?t.done:a.sheet==='feet'?({ar:['القدم اليمنى','القدم اليسرى'],de:['Rechter Fuß','Linker Fuß'],en:['Right foot','Left foot']})[lang][a.note<18?0:1]:a.kind==='mouth'?({ar:['المضمضة','الاستنشاق','الاستنثار'],en:['Rinsing the mouth','Drawing water into the nose','Clearing the nose'],de:['Mund ausspülen','Wasser in die Nase ziehen','Nase ausschnauben']})[lang][a.choice]:t.groups[a.g]);heading.tabIndex=-1;dock.append(el('p','m04-progress',t.step+' '+(a.g+1)+' '+t.of+' 8'),heading);
if(state.complete){dock.append(el('p','',t.summary),el('p','m04-stars','★'.repeat(state.mistakes===0?3:state.mistakes<4?2:1)),el('p','',t.practice),duaText(),btn('m04-return',t.back,()=>dialog.close()),btn('m04-replay',t.again,()=>{const best=state.bestStars;state=fresh();state.bestStars=best;message='';change();}));window.HUDHUDChallenges?.finishButton(dock,'m04',lang);}else{
const earLabels={ar:['أمسح داخل أذني اليمنى بالسبابة.','أمسح خلف أذني اليمنى بالإبهام.','أمسح داخل أذني اليسرى بالسبابة.','أمسح خلف أذني اليسرى بالإبهام.','مسحت أذنيَّ من الداخل والخارج.'],en:['Wipe inside my right ear with my index finger.','Wipe behind my right ear with my thumb.','Wipe inside my left ear with my index finger.','Wipe behind my left ear with my thumb.','Both ears are wiped, inside and outside.'],de:['Innen im rechten Ohr mit dem Zeigefinger streichen.','Hinter dem rechten Ohr mit dem Daumen streichen.','Innen im linken Ohr mit dem Zeigefinger streichen.','Hinter dem linken Ohr mit dem Daumen streichen.','Beide Ohren sind innen und außen bestrichen.']};const explanation=a.kind==='hands'?({ar:window.HUDHUDPlayer.address("المس الكفّين مرة واحدة لغسلهما حتى الرسغين وبين الأصابع.","المسي الكفّين مرة واحدة لغسلهما حتى الرسغين وبين الأصابع."),de:'Tippe einmal auf die Hände. Wasche sie bis zu den Handgelenken und zwischen den Fingern.',en:'Tap once to wash both hands up to the wrists and between the fingers.'})[lang]:a.kind==='ears'?earLabels[lang][state.marks.length]:a.kind==='intro'?t.intro:a.kind==='finish'?t.continuity:t.notes[a.note];if(a.kind!=='finish')dock.append(el('p','m04-explanation',explanation));

if(a.kind==='intro'){
 const [high,lower,hint,enough]={
  ar:['أفتح كثيراً','أخفّف الماء','الماء أكثر مما أحتاج. أخفّف التدفّق.','هذا يكفي لغسل يديّ.'],
  de:['Hahn ganz aufdrehen','Wasser reduzieren','Das ist zu viel Wasser. Dreh den Hahn etwas zu.','Das reicht zum Händewaschen.'],
  en:['Open fully','Reduce the flow','Too much water. Turn the tap down.','That is enough to wash my hands.']
 }[lang];
 const flow=strong=>{state.water=true;state.excess=strong;message=strong?hint:enough;change()};
 if(!state.water||state.excess){
  const controls=el('div','m04-water-controls');HUDHUDQuiz.mix(controls,'button');
  controls.append(btn('m04-tap',state.excess?lower:t.on,()=>flow(false)));
  if(!state.water)controls.append(btn('m04-strong',high,()=>flow(true)));
  dock.append(controls);
 }
}
if(a.kind==='finish'&&state.water)dock.append(btn('m04-tap',t.off,()=>{state.water=false;message='';change()}));
if(a.kind==='wet'&&!state.wet)dock.append(btn('m04-wet',({ar:'أبلّل يديّ وأغلق الصنبور',en:'Wet my hands and close the tap',de:'Hände befeuchten und Hahn schließen'})[lang],()=>{state.wet=true;state.water=false;message='';change();}));
if(a.kind==='mouth'){dock.append(btn('m04-demonstrate',state.answer?t.replayMotion:t.watch[a.choice],()=>animate(a.choice===0?'mouth':a.choice===1?'inhale':'exhale',()=>{state.answer=true;message='';save();})));}
if(a.kind==='finish'){const choices=el('div','m04-choices');HUDHUDQuiz.mix(choices,'button');const positive=a.kind==='mouth'?t.mouth[a.choice]:t.answers[0],negative=a.kind==='mouth'?t.mouthWrong[a.choice]:t.answers[1];if(a.kind==='finish')dock.append(el('p','',t.question));for(const ok of (state.segment%2?[false,true]:[true,false])){const b=btn('m04-choice',ok?positive:negative,()=>choose(ok));b.disabled=state.answer;choices.append(b);}dock.append(choices);}
if(a.points){if(a.kind==='hands'){frameBox.onclick=()=>mark(0);frameBox.style.cursor='pointer';}a.points.forEach(([x,y],i)=>{if(a.kind==='ears'&&i!==state.marks.length)return;const b=btn('m04-target','',()=>mark(i));b.style.left=x+'%';b.style.top=y+'%';b.dataset.target=String(i);b.setAttribute('aria-label',a.kind==='hands'?heading.textContent:t.hint+' '+(i+1));b.disabled=state.marks.includes(i);b.classList.toggle('is-done',b.disabled);frameBox.append(b);});frameBox.addEventListener('pointerdown',e=>{if(a.kind==='hands')return;if(a.kind!=='ears')frameBox.setPointerCapture?.(e.pointerId);scan(e);});frameBox.addEventListener('pointermove',e=>{if(e.buttons)scan(e);});}
const help=el('details','m04-help');help.append(el('summary','',t.more));help.append(el('p','',a.kind==='intro'?t.details.intro+' '+t.details.once:a.kind==='finish'?t.details.continuity:t.details.notes[a.note]));dock.append(help);
const status=el('p','m04-status',message||(ready()?t.good:''));status.setAttribute('role','status');status.setAttribute('aria-live','polite');dock.append(status);const next=btn('m04-next',a.kind==='finish'?t.finish:t.next,advance);next.disabled=!ready();if(a.kind!=='hands')dock.append(next);if(!storageOK)dock.append(el('p','m04-small',t.saved));}
if(typeof ResizeObserver!=='undefined'){observer=new ResizeObserver(fit);observer.observe(scene);}fit();}
function duaText(){const n=el('p','m04-dua');const words=el('span','prayer-arabic hh-sacred','أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمداً عبده ورسوله.');
words.lang='ar';words.dir='rtl';n.append(words);
const meaning={
 en:'I bear witness that none is worthy of worship except Allah alone, with no partner, and that Muhammad is His servant and Messenger.',
 de:'Ich bezeuge, dass niemand außer Allah anbetungswürdig ist, Er allein und ohne Teilhaber, und dass Muhammad Sein Diener und Gesandter ist.'
}[lang];
if(meaning)n.append(el('span','prayer-meaning',meaning));
return n;}
function scan(e){const a=current();if(!a.points||a.kind==='ears')return;const r=frameBox.getBoundingClientRect();if(!r.width)return;const x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;for(let i=0;i<a.points.length;i++){const p=a.points[i];if(Math.hypot(x-p[0],y-p[1])<10)mark(i);}}
let preloaded;
function prepareArt(){
 preloaded??=Promise.all(['station','hands','arms','head','feet','mouth','nose','ears'].map(async name=>{
  const image=new Image();image.src=asset(name);await image.decode();return image;
 })).catch(error=>{preloaded=null;throw error;});
 return preloaded;
}
async function load(){if(busy)return;busy=true;failed=false;render();const id=epoch;try{await prepareArt();if(id!==epoch)return;loaded=true;}catch{if(id===epoch)failed=true;}finally{if(id===epoch){busy=false;render();}}}
async function open(options={}){opts=options;lang=L[options.lang]?options.lang:'ar';muted=options.muted!==false;message='';read();earned ||= !!state.earned || state.complete || state.bestStars>0;if(earned||HHPlace.done('m04'))state={...fresh(),bestStars:state.bestStars};else if(state.answer)state.answer=false;oldFocus=document.activeElement;if(!dialog){dialog=el('dialog','m04-dialog');document.body.append(dialog);dialog.addEventListener('close',()=>{save();observer?.disconnect();epoch++;cancelAnimationFrame(motionFrame);playing=false;busy=false;opts.onClose?.();oldFocus?.focus?.({preventScroll:true});});}dialog.setAttribute('aria-label',c().title);if(!dialog.open)dialog.showModal();render();if(!loaded)await load();if(dialog?.open&&(state.segment||state.marks.length||state.water))HHPlace.restart(dialog,lang,()=>{state={...fresh(),bestStars:state.bestStars};message='';save();render()});}
window.addEventListener?.('resize',()=>{if(dialog?.open)fit();});
window.HUDHUDM04={open,preload:()=>prepareArt().catch(()=>{}),getState:()=>JSON.parse(JSON.stringify(state))};
})();

