/* S03 — visual conversation and turn-taking. No audio and no clock-based scoring. */
(()=>{'use strict';
let C;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
C={ar:{title:'أستمع ولا أقاطع',back:'إلى الصف',training:'',challenge:'تحدّي',next:(isGirl?"أكملي":"أكمل"),replay:'ألعب مرة أخرى',resume:'أكمل رحلتي',restart:'أبدأ من جديد',watch:'زميلي يتحدث. ماذا أفعل؟',wait:'أتابع كلامه',ask:'أطلب دوري',interrupt:'أتكلم فوق كلامه',queued:(isGirl?"طلبت دورك. تابعيه حتى ينتهي.":"طلبت دورك. تابعه حتى ينتهي."),retry:(isGirl?"دعيه يكمل، ثم شاركي.":"دعه يكمل، ثم شارك."),end:'انتهى زميلي. الآن أطلب دوري.',myturn:'حان دورك. عن ماذا تحدث زميلك؟',wrong:(isGirl?"راجعي الصورة التي عرضها، ثم اختاري.":"راجع الصورة التي عرضها، ثم اختر."),review:'أرى الصورة مرة أخرى',pass:(isGirl?"انتهيت. أعطي الدور لزميلك.":"انتهيت. أعطِ الدور لزميلك."),give:'تفضّل، دورك',keep:'أحتفظ بالدور',passHint:(isGirl?"أنهيت مشاركتك. دعي غيرك يشارك.":"أنهيت مشاركتك. دع غيرك يشارك."),good:'تابعت زميلي، وشاركت في دوري.',done:'أتممت المرحلة',ending:'أتابع من يتحدث، وأطلب دوري، وأترك لغيري فرصة.',stars:'نجوم التحدّي',best:'أفضل نتيجة',save:'تعذّر الحفظ. يمكنك متابعة اللعب الآن.',speaker:'دور زميلي',you:'دوري',requested:'طلب الدور مسجّل',rule:'ثلاث جولات جديدة. نجمة لكل جولة دون خطأ أو تلميح.',house:'بيت',tree:'شجرة',boat:'قارب',flowers:'أزهار',show:['صنعت بيتاً صغيراً.','زرعت شجرة.','صنعت قارباً.','اعتنيت بالأزهار.'],more:['له باب وسقف.','لها جذع وأوراق.','له شراع كبير.','سقيتها بقدر حاجتها.'],finishTalk:'انتهيت، تفضّلوا.',respect:'أحسنت متابعة الحديث.',lesson:'أطلب دوري، وأنتظر حتى ينتهي.'},
en:{title:'I listen without interrupting',back:'Classroom',training:'',challenge:'Challenge',next:'Continue',replay:'Play again',resume:'Continue my journey',restart:'Start again',watch:'My classmate is speaking. What do I do?',wait:'Follow their explanation',ask:'Ask for my turn',interrupt:'Talk over them',queued:'Your turn is requested. Let them finish.',retry:'Let them finish, then join in.',end:'My classmate has finished. I ask for my turn.',myturn:'Your turn. What did your classmate talk about?',wrong:'Look at their picture again, then choose.',review:'See the picture again',pass:'You have finished. Give your classmate a turn.',give:'Your turn, please',keep:'Keep the turn',passHint:'You have finished. Let someone else join in.',good:'I followed my classmate and spoke in my turn.',done:'Activity complete',ending:'I pay attention, ask for my turn, and let others take part.',stars:'Challenge stars',best:'Personal best',save:'Saving is unavailable. You can keep playing now.',speaker:'Classmate’s turn',you:'My turn',requested:'Turn requested',rule:'Three new rounds. Earn a star for each round without interrupting or hints.',house:'House',tree:'Tree',boat:'Boat',flowers:'Flowers',show:['I made a little house.','I planted a tree.','I made a boat.','I cared for the flowers.'],more:['It has a door and a roof.','It has a trunk and leaves.','It has a big sail.','I gave them the water they needed.'],finishTalk:'I have finished. Your turn.',respect:'You followed the explanation.',lesson:'Everyone gets a chance to speak. Asking for a turn is not interrupting.'},
de:{title:'Ich höre zu und unterbreche nicht',back:'Zum Klassenzimmer',training:'',challenge:'Aufgabe',next:'Weiter',replay:'Noch einmal spielen',resume:'Meine Reise fortsetzen',restart:'Neu anfangen',watch:'Mein Mitschüler spricht. Was tue ich?',wait:'Seiner Erklärung folgen',ask:'Mich melden',interrupt:'Dazwischenreden',queued:'Du hast dich gemeldet. Lass ihn ausreden.',retry:'Lass ihn ausreden. Danach bist du dran.',end:'Mein Mitschüler ist fertig. Ich melde mich.',myturn:'Du bist dran. Wovon hat dein Mitschüler erzählt?',wrong:'Sieh dir sein Bild noch einmal an und wähle.',review:'Das Bild noch einmal ansehen',pass:'Du bist fertig. Gib den anderen das Wort.',give:'Bitte, du bist dran',keep:'Weiter allein reden',passHint:'Du bist fertig. Lass andere mitmachen.',good:'Ich habe zugehört und in meinem Zug gesprochen.',done:'Aufgabe geschafft',ending:'Ich höre zu, melde mich und lasse andere zu Wort kommen.',stars:'Sterne der Aufgabe',best:'Bestes Ergebnis',save:'Speichern nicht möglich. Du kannst weiterspielen.',speaker:'Mein Mitschüler ist dran',you:'Ich bin dran',requested:'Du hast dich gemeldet',rule:'Drei neue Runden. Ein Stern pro Runde ohne Unterbrechen oder Hinweise.',house:'Haus',tree:'Baum',boat:'Boot',flowers:'Blumen',show:['Ich habe ein kleines Haus gebaut.','Ich habe einen Baum gepflanzt.','Ich habe ein Boot gebaut.','Ich habe die Blumen gepflegt.'],more:['Es hat eine Tür und ein Dach.','Er hat einen Stamm und Blätter.','Es hat ein großes Segel.','Ich habe sie passend gegossen.'],finishTalk:'Ich bin fertig. Ihr seid dran.',respect:'Du bist der Erklärung gefolgt.',lesson:'Alle dürfen sprechen. Sich zu melden ist kein Unterbrechen.'}};
});


const MANNERS={
ar:[
 ['زميلتي تشرح كيف زرعت الشجرة.','كيف أُظهر اهتمامي؟','أتابعها وأترك اللعب','ألعب وهي تتحدث','أتابع من يتحدث حتى أفهم.','tree'],
 ['لم أفهم كيف يتحرك القارب.','انتهى زميلي. ماذا أقول؟','هل تشرح لي، من فضلك؟','شرحك سيئ!','أطلب التوضيح بكلمة لطيفة.','boat'],
 ['زميلتي تحب الأزهار. وأنا أحب الأشجار.','كيف أعبّر عن رأيي؟','أنا أحب الأشجار أيضاً','اختيارك خطأ!','يمكن أن نختلف باحترام.','flowers'],
 ['زميلي يبحث عن كلمة ليكمل حديثه.','ماذا أفعل؟','أتركه يكمل بهدوء','أكمل الكلام بدلاً منه','أعطي زميلي فرصة ليعبّر.','house'],
 ['انتهى زميلي من شرح فكرته.','كيف أختم الحديث؟','شكراً، فهمت فكرتك','أتجاهل كلامه','أشكره على مشاركته.','boat']
],
en:[['My classmate explains planting a tree.','How do I pay attention?','Put my toy aside and follow','Play while they talk','Pay attention to understand.','tree'],['I did not understand how the boat moves.','My classmate finished. What do I say?','Please explain it again','Your explanation is bad!','Ask for help kindly.','boat'],['She likes flowers. I like trees.','How do I share my opinion?','I like trees too','Your choice is wrong!','We can disagree kindly.','flowers'],['My classmate is looking for a word.','What do I do?','Let them finish calmly','Finish their sentence for them','Give others time to express themselves.','house'],['My classmate has explained the idea.','How do I finish?','Thank you, I understand','Ignore the explanation','Thank others for sharing.','boat']],
de:[['Mein Mitschüler erklärt das Pflanzen.','Wie passe ich auf?','Spielzeug weglegen und aufpassen','Beim Zuhören spielen','Aufpassen hilft beim Verstehen.','tree'],['Ich verstehe das Boot noch nicht.','Mein Mitschüler ist fertig. Was sage ich?','Erklärst du es bitte noch einmal?','Du erklärst schlecht!','Freundlich nachfragen.','boat'],['Sie mag Blumen. Ich mag Bäume.','Wie sage ich meine Meinung?','Ich mag auch Bäume','Deine Wahl ist falsch!','Andere Meinungen sind erlaubt.','flowers'],['Mein Mitschüler sucht ein Wort.','Was tue ich?','Ihn in Ruhe ausreden lassen','Seinen Satz selbst beenden','Gib anderen Zeit zum Erzählen.','house'],['Mein Mitschüler hat seine Idee erklärt.','Wie beende ich das Gespräch?','Danke, ich verstehe deine Idee','Seine Erklärung ignorieren','Bedanke dich für den Beitrag.','boat']]
};

let TRY;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
TRY={ar:(isGirl?"جرّبي التحدّي":"جرّب التحدّي"),en:'Try the challenge',de:'Herausforderung starten'};
});

const ITEMS=['house','tree','boat','flowers'],KEY='hudhud-s03-v1';let d,st,lang,opts,player,mem={},failed=false,feedback='',reviewing=false;
const t=()=>C[lang];function el(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n}
function btn(id,text,fn){const b=el('button','',text);b.type='button';b.dataset.action=id;b.onclick=fn;return b}
function pic(name){const n=el('img');n.src='assets/s03/'+name+'.webp';n.alt=t()[name];return n}
function read(){try{return JSON.parse(localStorage.getItem(KEY)||'{}')}catch{return mem}}
function save(){mem={...st};try{localStorage.setItem(KEY,JSON.stringify(st))}catch{failed=true}}
function initialState(){const previous=read();return {round:0,phase:0,queued:false,mistakes:[],stars:0,best:Math.max(0,Number(previous?.best)||0),baseDone:!!previous?.baseDone};}
function fresh(){st=initialState();feedback='';reviewing=false;save();render()}
function wrong(key){if(!st.mistakes.includes(st.round))st.mistakes.push(st.round);feedback=t()[key];save();render()}
function advance(){st.phase++;feedback='';reviewing=false;save();render();d.querySelector('h1')?.focus({preventScroll:true})}
function request(){st.queued=true;feedback=t().queued;save();render()}
function challenge(){st.round=1;st.phase=0;st.queued=false;st.stars=0;st.mistakes=[];st.baseDone=true;st.offer=false;feedback='';save();render()}
function close(){save();d.close();d.remove();d=null;opts.onClose?.()}
function render(){d.replaceChildren();d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';const header=el('header','s03-header');header.append(btn('close',t().back,close),el('strong','',t().title));d.append(header);
if(st.offer){const end=el('section','s03-end');end.append(el('h1','',t().done),pic('house'),el('p','',t().ending),btn('challenge',TRY[lang],challenge),btn('close',t().back,close),btn('replay',t().replay,fresh));d.append(end);return;}
if(st.round===4){st.best=Math.max(st.best,st.stars);save();const end=el('section','s03-end');end.append(el('h1','',t().done),pic('flowers'),el('p','',t().ending),el('p','s03-score',t().stars+': '+st.stars+' / 3'),el('p','',t().best+': '+st.best+' / 3'),btn('close',t().back,close),btn('replay',t().replay,fresh));d.append(end);return}
const body=el('div','s03-body'),scene=el('section','s03-scene'),panel=el('section','s03-panel');const frame=el('div','s03-frame'),caption=el('div','s03-caption');caption.dir=lang==='ar'?'rtl':'ltr';scene.append(frame,caption);const bg=el('img','s03-bg');bg.src='assets/s03/presentation-v2.webp';bg.alt='';frame.append(bg);scene.dataset.phase=String(st.phase);
const board=el('div','s03-board');caption.append(el('span','s03-turn',st.phase<3?t().speaker:t().you));if(st.phase<2||reviewing)board.append(pic(ITEMS[st.round]));else board.append(el('p','',st.phase===2?t().finishTalk:t().you));frame.append(board);
const person=el('img','s03-person');person.src='assets/HUDHUD_HOME_'+(st.round%2?'GIRL':'BOY')+'_CUTOUT_v001.webp'+window.HHAssetQuery;person.alt=t().speaker;frame.append(person);
const bubble=el('p','s03-bubble',st.phase===0?t().show[st.round]:st.phase===1?t().more[st.round]:t().finishTalk);caption.append(bubble);if(st.queued&&st.phase<3)caption.append(el('span','s03-requested',t().requested));
if(st.phase>=3)scene.classList.add('is-my-turn');
const me=el('img','s03-me');me.src='assets/HUDHUD_HOME_'+player.toUpperCase()+'_CUTOUT_v001.webp'+window.HHAssetQuery;me.alt=t().you;frame.append(me);
if(st.round>0)panel.append(el('p','s03-progress',t().challenge+' '+st.round+' / 3'));const title=el('h1','',st.phase<2?t().watch:st.phase===2?t().end:st.phase===3?t().myturn:st.phase===4?t().pass:t().good);title.tabIndex=-1;panel.append(title);
if(st.round===0&&st.phase===0)panel.append(el('p','s03-note',t().lesson));if(st.round===1&&st.phase===0)panel.append(el('p','s03-note',t().rule));
const actions=el('div','s03-actions');HUDHUDQuiz.mix(actions,'button:not([data-action=manner-next])');
if(st.phase<2){actions.append(btn('wait',t().wait,advance));const ask=btn('ask',st.queued?t().requested:t().ask,request);ask.disabled=st.queued;actions.append(ask,btn('interrupt',t().interrupt,()=>wrong('retry')))}
if(st.phase===2)actions.append(btn('take-turn',st.queued?t().you:t().ask,advance));
if(st.phase===3){const cards=el('div','s03-cards');HUDHUDQuiz.mix(cards,'button');[...ITEMS.slice(st.round),...ITEMS.slice(0,st.round)].reverse().forEach(name=>{const b=btn(name,'',()=>name===ITEMS[st.round]?advance():wrong('wrong'));b.append(pic(name),el('span','',t()[name]));cards.append(b)});actions.append(cards,btn('review',t().review,()=>{reviewing=true;wrong('wrong')}))}
if(st.phase===4)actions.append(btn('give',t().give,advance),btn('keep',t().keep,()=>wrong('passHint')));
if(st.phase===5)actions.append(btn('next',t().next,()=>{if(st.round===0){st.phase=6;st.mannerSolved=false;feedback='';save();render();return;}if(st.round>0&&!st.mistakes.includes(st.round))st.stars++;st.round++;st.phase=0;st.queued=false;feedback='';save();render();if(st.round===4)opts.onComplete?.({stars:st.stars,bestStars:st.best,challenge:opts.retryChallenge});}));

if(st.round===0&&st.phase>=6){
 const m=MANNERS[lang][st.phase-6];
 title.textContent=m[1];caption.querySelector('.s03-turn')?.remove();bubble.textContent=m[0];board.replaceChildren(pic(m[5]));
 panel.querySelectorAll('.s03-note').forEach(n=>n.remove());
 panel.prepend(el('p','s03-progress',(lang==='ar'?'آداب الصف':lang==='de'?'Klassenregeln':'Classroom manners')+' '+(st.phase-5)+' / 5'));
 const choices=[2,3];if(st.phase%2===0)choices.reverse();
 choices.forEach(i=>{const a=btn('manner-'+i,m[i],()=>{if(i===2){st.mannerSolved=true;feedback=({ar:'أحسنت! ',de:'Richtig! ',en:'Well done! '})[lang]+m[4];save();render()}else{feedback=({ar:'لنحاول مجدداً. ',de:'Versuch es noch einmal. ',en:'Try again. '})[lang]+m[4];save();render()}});a.disabled=!!st.mannerSolved;actions.append(a)});
 const next=btn('manner-next',t().next,()=>{if(st.phase===10){st.baseDone=true;st.offer=true;save();render();opts.onComplete?.({challenge:opts.retryChallenge})}else{st.phase++;st.mannerSolved=false;feedback='';save();render()}});next.disabled=!st.mannerSolved;actions.append(next);
}
const status=el('p','s03-feedback',feedback);status.setAttribute('role','status');panel.append(actions,status);if(failed)panel.append(el('p','s03-note',t().save));body.append(scene,panel);d.append(body)}
function open(o={}){if(d)return;opts=o;player=window.HUDHUDPlayer.resolve(o.character);lang=C[o.lang]?o.lang:'ar';st=initialState();feedback='';reviewing=false;d=el('dialog','s03-dialog');d.setAttribute('aria-label',t().title);document.body.append(d);d.oncancel=e=>{e.preventDefault();close()};d.showModal();if(o.challenge)return challenge();
const old=read();
if(!st.baseDone&&!HHPlace.done('s03')&&old?.round===0&&Number.isInteger(old.phase)&&(old.phase>0||old.queued)&&old.phase>=0&&old.phase<=10){
 st.phase=Math.min(10,old.phase+Number(old.mannerSolved===true));st.queued=!!old.queued;
 if(Array.isArray(old.mistakes))st.mistakes=old.mistakes;
 HHPlace.restart(d,lang,fresh)
}
render()}
window.HUDHUDS03={open,version:'0.31.3'};
})();
