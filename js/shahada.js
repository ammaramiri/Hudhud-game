(()=>{
'use strict';
const text='أفهم الشهادتين|Ich verstehe das Glaubensbekenntnis|I understand the two testimonies';
const first='أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا اللَّهُ';
const second='وَأَشْهَدُ أَنَّ مُحَمَّداً رَسُولُ اللَّهِ';
const meanings=[
'أُقِرُّ بأنّ الله وحده يستحقّ العبادة.|Ich bezeuge, dass nur Allah Anbetung verdient.|I bear witness that only Allah deserves worship.',
'وأُقِرُّ بأنّ محمداً ﷺ رسولٌ أرسله الله إلينا.|Und ich bezeuge, dass Muhammad ﷺ Allahs Gesandter ist.|And I bear witness that Muhammad ﷺ is the Messenger of Allah.'
];
let scenes;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
scenes=[
[0,'دفتر له شريطان|Ein Buch mit zwei Bändern|Two ribbons, one book',
((isGirl?"في جناح الإسلام والإيمان وجدتُ دفتراً له شريطان. المسي الغلاف لتفتحيه.":"في جناح الإسلام والإيمان وجدتُ دفتراً له شريطان. المس الغلاف لتفتحه.")+"|Im Regal steht ein Buch mit zwei Bändern. Tippe auf den Einband.|I found a book with two ribbons. Tap the cover to open it."),
'يقودني كلّ شريط إلى شهادة. والشهادتان معاً أوّل أركان الإسلام.|Jedes Band führt zu einem Teil des Glaubensbekenntnisses. Zusammen bilden sie die erste Säule des Islam.|Each ribbon leads to one testimony. Together they form the first pillar of Islam.','open'],
[1,'أقرأ الشهادتين|Ich lese beide Teile|I read both testimonies',
((isGirl?"المسي كلّ سطر واقرئيه بهدوء لتكتشفي معناه.":"المس كلّ سطر واقرأه بهدوء لتكتشف معناه.")+"|Tippe auf beide Zeilen und entdecke ihre Bedeutung.|Tap each line and read what it means."),
'تبدأ كلّ شهادة بكلمة «أشهد». ماذا تعني؟|Beide Teile enthalten „Ich bezeuge“. Was heißt das?|Both parts say “I bear witness”. What does that mean?','read'],
[2,'ماذا تعني «أشهد»؟|Was heißt „Ich bezeuge“?|What does “I bear witness” mean?',
'يسألني سامي «عندما تقول أشهد، ماذا تفعل؟»|Sami fragt „Was tust du, wenn du sagst, dass du etwas bezeugst?“|Sami asks, “What do you do when you say you bear witness?”',
'أشهدُ أي أُقِرُّ بما أعلم أنّه حقّ. أؤمن به بقلبي وأقوله بلساني.|Ich bezeuge etwas, das ich als wahr erkenne. Ich glaube es im Herzen und spreche es aus.|I declare what I know to be true. I believe it in my heart and say it aloud.',1,
['أكرّر كلمات سمعتُها فقط.|Ich sage nur nach, was ich höre.|I only repeat what I hear.','أقول بصدق ما أؤمن به.|Ich sage ehrlich, was ich glaube.|I sincerely say what I believe.'],
'هل يوافق ما أقوله ما في قلبي؟|Stimmen meine Worte mit meinem Herzen überein?|Do my words match what I believe?'],
[4,'الشهادة الأولى|Der erste Teil|The first testimony',
'الشمس تضيء لنا. من خلقها؟|Die Sonne schenkt uns Licht. Wer hat sie erschaffen?|The sun gives us light. Who created it?',
'الله خلق الشمس وخلقنا. نعبده وحده، ولا نعبد شيئاً من خلقه.|Allah hat die Sonne und uns erschaffen. Wir beten nur Ihn an, nichts von dem, was Er erschaffen hat.|Allah created the sun and us. We worship Him alone, never anything He created.',0,
['الله خلقها.|Allah hat sie erschaffen.|Allah created it.','صنعتْ نفسها.|Sie hat sich selbst gemacht.|It made itself.'],
((isGirl?"فكّري في خالق السماوات والأرض.":"فكّر في خالق السماوات والأرض.")+"|Denk an den Schöpfer von Himmel und Erde.|Think of the Creator of the heavens and earth.")],
[3,'مَن أعبد؟|Wen bete ich an?|Whom do I worship?',
'أيّ عبارة تشرح «لا إله إلا الله»؟|Was bedeutet „Lā ilāha illā Allāh“?|What does “La ilaha illa Allah” mean?',
'«لا إله إلا الله» تعني أنّ الله وحده يستحقّ عبادتي. له أصلّي وله أسجد.|Niemand verdient Anbetung außer Allah. Darum bete ich allein Ihn an.|No one deserves worship except Allah. So I worship Him alone.',1,
['أعرف أنّ الله خلقني، وهذا كلّ المعنى.|Es bedeutet nur, dass Allah mich erschaffen hat.|It only means that Allah made me.','لا أحد يستحقّ العبادة إلا الله.|Nur Allah verdient Anbetung.|Only Allah deserves worship.'],
'الله خالقي. لمن أصلّي وأسجد؟|Allah hat mich erschaffen. Vor wem werfe ich mich im Gebet nieder?|Allah created me. To whom do I bow in prayer?'],
[5,'في دعائي|Mein Bittgebet|My dua',
'غداً أوّل يوم لي في صفّ جديد. أريد أن أدعو الله. أيّ عبارة أختار؟|Morgen bin ich in einer neuen Klasse. Was sage ich im Bittgebet?|Tomorrow I start in a new class. Which words are a dua?',
'أوجّه دعائي إلى الله وحده. وأستطيع أن أطلب من أبي أن يرافقني.|Mein Bittgebet richte ich nur an Allah. Papa kann ich bitten, mich zu begleiten.|I direct my dua to Allah alone. I can also ask Dad to walk with me.',0,
['يا ربّ، يسّر لي يومي.|Mein Herr, mach mir den Tag leicht.|My Lord, make my day easy.','أبي، هل ترافقني إلى المدرسة؟|Papa, begleitest du mich zur Schule?|Dad, will you walk me to school?'],
'هذه مساعدة أطلبها من أبي. أين الدعاء؟|Das ist eine Bitte an Papa. Wo ist das Bittgebet?|That asks Dad for help. Which words are a dua?'],
[6,'الشريط الثاني|Das zweite Band|The second ribbon',
((isGirl?"وجدتُ كتاباً عن سيرة النبيّ ﷺ. المسي الكتاب البارز من الرفّ.":"وجدتُ كتاباً عن سيرة النبيّ ﷺ. المس الكتاب البارز من الرفّ.")+"|Tippe auf das vorstehende Buch über das Leben des Propheten ﷺ.|Tap the book sticking out from the shelf. It tells the life of the Prophet ﷺ."),
'أرسل الله محمداً ﷺ ليبلّغنا رسالته ويعلّمنا كيف نعبد الله.|Allah sandte Muhammad ﷺ mit Seiner Botschaft. Er lehrte uns, wie wir Allah anbeten.|Allah sent Muhammad ﷺ to deliver His message and teach us how to worship Him.','volume'],
[7,'ماذا يعني رسول الله؟|Was bedeutet Gesandter Allahs?|What does Messenger of Allah mean?',
'أيّ جملة تبيّن معنى الشهادة الثانية؟|Was sagt der zweite Teil aus?|What does the second testimony tell us?',
'محمّد ﷺ عبد الله ورسوله. نحبّه ونصدّقه ونتّبعه، ونعبد الله وحده.|Muhammad ﷺ ist Allahs Diener und Gesandter. Wir lieben ihn, glauben ihm und folgen ihm. Wir beten nur Allah an.|Muhammad ﷺ is Allah’s servant and Messenger. We love him, believe him and follow him. We worship Allah alone.',0,
['أرسل الله محمداً ﷺ إلينا.|Allah hat Muhammad ﷺ zu uns gesandt.|Allah sent Muhammad ﷺ to us.','تعني فقط أنّني أعرف اسمه.|Es heißt nur, dass ich seinen Namen kenne.|It only means I know his name.'],
'مَن أرسله ليعلّمنا ديننا؟|Wer sandte ihn zu uns?|Who sent him to us?'],
[1,'كيف أتّبع النبيّ ﷺ؟|Wie folge ich dem Propheten ﷺ?|How do I follow the Prophet ﷺ?',
((isGirl?"افتحي البطاقات الثلاث. تحت كلّ بطاقة مثال.":"افتح البطاقات الثلاث. تحت كلّ بطاقة مثال.")+"|Öffne alle drei Karten. Jede zeigt ein Beispiel.|Open all three cards to discover an example under each."),
'أصدّقه فيما أخبر، وأطيعه فيما أمر، وأجتنب ما نهى عنه.|Ich glaube seinen Worten, tue, was er geboten hat, und meide, was er verboten hat.|I believe what he told us, obey his instructions and avoid what he forbade.','cards'],
[8,'على المائدة|Am Tisch|At the table',
'دعاني أبي إلى التمر. كيف أبدأ كما علّمنا النبيّ ﷺ؟|Papa bietet mir Datteln an. Wie beginne ich nach dem Vorbild des Propheten ﷺ?|Dad offers me dates. How do I begin as the Prophet ﷺ taught us?',
'أقول «بِسْمِ اللَّهِ» في أول الطعام. هكذا أذكر الله وأتّبع رسوله ﷺ.|Vor dem Essen sage ich „Bismillāh“. So denke ich an Allah und folge Seinem Gesandten ﷺ.|I say “Bismillah” before eating. I remember Allah and follow His Messenger ﷺ.',1,
['أنتظر حتى أنتهي لأقول بسم الله.|Erst nach dem Essen sage ich Bismillāh.|I wait until I finish to say Bismillah.','أقول بسم الله قبل أن آكل.|Ich sage vor dem Essen Bismillāh.|I say Bismillah before eating.'],
'ماذا أقول قبل اللقمة الأولى؟|Was sage ich vor dem ersten Bissen?|What do I say before the first bite?'],
[9,'بأيّ يد؟|Mit welcher Hand?|Which hand?',
((isGirl?"اليدان كما أراهما أمامي. المسي اليد اليمنى.":"اليدان كما أراهما أمامي. المس اليد اليمنى.")+"|Du siehst deine Hände von oben. Tippe auf die rechte Hand.|These are your hands seen from above. Tap the right hand."),
'أقول بسم الله، وآكل بيميني.|Ich sage Bismillāh und esse mit der rechten Hand.|I say Bismillah and eat with my right hand.','hand'],
[10,'آكل ممّا يليني|Was liegt vor mir?|What is closest to me?',
((isGirl?"أتشارك الطبق مع أسرتي. المسي التمرة الأقرب إليّ.":"أتشارك الطبق مع أسرتي. المس التمرة الأقرب إليّ.")+"|Wir teilen den Teller. Tippe auf die Dattel, die dir am nächsten liegt.|We share the plate. Tap the date nearest to you."),
'أخذتُ ممّا يليني، ولم أمدّ يدي أمام غيري. هذا من هدي النبيّ ﷺ.|Ich nehme, was vor mir liegt, ohne vor andere zu greifen. So lehrte uns der Prophet ﷺ.|I take what is near me without reaching across others. This is what the Prophet ﷺ taught us.','date'],
[12,'تمزّقت صفحة!|Eine Seite ist eingerissen!|A torn page!',
'تمزّقت صفحة من كتاب المكتبة وأنا أقلّبها. ماذا أفعل؟|Beim Umblättern ist eine Seite eingerissen. Was tue ich?|I tore a page while turning it. What do I do?',
'أخبرتُ أمينة المكتبة بما حدث، وساعدتُها في الإصلاح بإذنها. أتّبع النبيّ ﷺ في الصدق.|Ich habe es der Bibliothekarin gesagt. Mit ihrer Erlaubnis half ich bei der Reparatur. Ich folge dem Propheten ﷺ und sage die Wahrheit.|I told the librarian and helped mend it with her permission. I follow the Prophet ﷺ by telling the truth.',1,
['أقول إنّها كانت ممزّقة من قبل.|Ich sage, sie war schon kaputt.|I say it was already torn.','أقول ما حدث وأعرض المساعدة.|Ich erzähle, was geschah, und biete Hilfe an.|I say what happened and offer to help.'],
'لم يرني أحد. هل يتغيّر ما حدث؟|Niemand hat es gesehen. Ändert das die Wahrheit?|No one saw me. Does that change the truth?'],
[14,'أجمع المعنيين|Beides gehört zusammen|Putting both together',
'أختار لكلّ جملة السؤال الذي تجيب عنه.|Welche Frage beantwortet der Satz?|Which question does each sentence answer?',
'أعبد الله وحده، وأتّبع نبيّه محمداً ﷺ. وعندما أصلّي لله كما علّمني النبيّ أجمع المعنيين.|Ich bete nur Allah an und folge Muhammad ﷺ. Wenn ich so zu Allah bete, wie der Prophet es lehrte, verbinde ich beides.|I worship Allah alone and follow Muhammad ﷺ. When I pray to Allah as the Prophet taught, I put both meanings into practice.','match'],
[15,'أشرح لسامي|Ich erkläre es Sami|Explaining it to Sami',
'سألني سامي «كيف أعمل بالشهادتين في صلاتي؟»|Sami fragt „Wie lebe ich beide Teile im Gebet?“|Sami asks, “How do I live by both testimonies in my prayer?”',
'هذه صفحة دفتري. أقرأ الشهادتين وأشرح معناهما بكلماتي.|Ich lese beide Teile und erkläre sie mit eigenen Worten.|I read both testimonies and explain them in my own words.',0,
['أصلّي لله وحده كما علّمني رسوله ﷺ.|Ich bete nur zu Allah, wie Sein Gesandter ﷺ es lehrte.|I pray to Allah alone as His Messenger ﷺ taught.','يكفيني أن أحفظ اسميهما.|Es reicht, die Überschriften zu kennen.|Just knowing their titles is enough.'],
((isGirl?"فكّري فيمن تعبدينه وممّن تتعلّمين الصلاة.":"فكّر فيمن تعبده وممّن تتعلّم الصلاة.")+"|Wen betest du an und wer zeigte uns das Gebet?|Whom do you worship and who taught us to pray?")]
];
});

let active;
function open({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)];
 const make=(p,tag,cls,label='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=label;p.append(el);return el};
 const button=(p,cls,label,fn)=>{const b=make(p,'button',cls,label);b.type='button';b.onclick=fn;return b};
 const sound=k=>window.HUDHUDSfx?.play(k,true);
 const d=active=make(document.body,'dialog','onlyOne shahadaLesson');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(text));
 const head=make(d,'header','bar');button(head,'exit',t('الإسلام والإيمان|Zurück|Back'),()=>d.close());make(head,'strong','',t(text));
 const track=make(d,'div','track'),fill=make(track,'div','fill');
 const body=make(d,'div','lesson'),frame=make(body,'div','picture'),panel=make(body,'div','panel');
 const title=make(panel,'h2',''),hint=make(panel,'p','hint'),tools=make(panel,'div','tools'),note=make(panel,'p','note');
 note.setAttribute('aria-live','polite');title.tabIndex=-1;
 let i=0,passed=false;
 const next=button(panel,'forward','',()=>{
  if(!passed||!d.open)return;
  passed=false;
  if(i===scenes.length-1){window.HUDHUDProgress.mark('shahada');onComplete?.();d.close();return}
  i++;sound('page');render()
 });
 function art(n){
  frame.style.backgroundImage='url("assets/shahada/'+['book','path','meal','story'][Math.floor(n/4)]+'.webp")';
  frame.style.backgroundPosition=(n%2?'100%':'0%')+' '+(n%4>=2?'100%':'0%')
 }
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 function render(){
  HHPlace.put('shahada',i);
  const [img,name,instruction,feedback,mode,opts,tip]=scenes[i];
  d.dataset.step=i;d.dataset.mode=mode;d.scrollTop=0;passed=false;
  title.textContent=t(name);hint.textContent=t(instruction);note.textContent='';note.className='note';
  frame.replaceChildren();tools.replaceChildren();art(img);next.hidden=true;
  next.textContent=i===14?t('أنهي المرحلة|Abschließen|Finish'):t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"));
  fill.style.width=(100*(i+1)/scenes.length)+'%';
  function reveal(n){
   art(n);
   if(!reduced)frame.animate?.([{opacity:.55},{opacity:1}],{duration:380})
  }
  function line(s,fn){
   const el=fn?button(tools,'ribbon',s,fn):make(tools,'div','ribbon',s);
   el.lang='ar';el.dir='rtl';if(fn){el.replaceChildren();make(el,'span','hh-sacred',s)}else el.classList.add('hh-sacred');return el
  }
  function pass(n){
   if(passed)return;
   passed=true;frame.replaceChildren();tools.replaceChildren();
   if(n!=null)reveal(n);
   if(i===10)make(frame,'div','rightHand');
   hint.textContent=t(feedback);note.textContent='';note.className='note';
   if(i===0||i===14){line(first);line(second)}
   if(i===6)line(second);
   sound('page');next.hidden=false;next.focus({preventScroll:true});d.scrollTop=0
  }
  function retry(s){note.className='note retry';note.textContent=t(s)}
  function target(x,y,w,h,label,fn){
   const b=button(frame,'hit','',fn);b.setAttribute('aria-label',t(label));
   Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})
  }
  if(typeof mode==='number'){
   HUDHUDQuiz.mix(tools,".choice");opts.forEach((s,j)=>button(tools,'choice',t(s),()=>j===mode?pass(i===12?13:null):retry(tip)))
  }else if(mode==='open')target(51,50,54,83,name,()=>pass(1));
  else if(mode==='volume')target(60,47,18,57,instruction,()=>pass(7));
  else if(mode==='hand'){
   target(30,53,32,63,'اليسرى|Links|Left',()=>retry((window.HUDHUDPlayer.address("هذه اليسرى. جرّب اليد الأخرى.","هذه اليسرى. جرّبي اليد الأخرى.")+"|Das ist links. Versuche die andere Hand.|That is the left hand. Try the other one.")));
   target(70,53,32,63,'اليمنى|Rechts|Right',()=>pass())
  }else if(mode==='date'){
   for(const x of [30,69])target(x,33,27,34,x===30?'التمرة اليسرى|Linke Dattel|Left date':'التمرة اليمنى|Rechte Dattel|Right date',()=>retry((window.HUDHUDPlayer.address("تخيّل أنّك تجلس أسفل الطبق. أيّ تمرة تليك؟","تخيّلي أنّك تجلسين أسفل الطبق. أيّ تمرة تليك؟")+"|Du sitzt unten am Teller. Welche Dattel ist näher?|You sit at the bottom of the plate. Which date is closer?")));
   target(49,73,33,29,'التمرة السفلى|Untere Dattel|Bottom date',()=>pass(11))
  }else if(mode==='read'||mode==='cards'){
   const read=mode==='read',seen=new Set();
   const labels=read?[first,second]:['أصدّقه|Glauben|Believe','أطيعه|Gehorchen|Obey','أجتنب|Meiden|Avoid'];
   const examples=read?meanings:[
    'أخبرنا النبيّ ﷺ عن الجنّة، فأؤمن بأنّها حقّ.|Der Prophet ﷺ erzählte uns vom Paradies. Ich glaube, dass es wirklich existiert.|The Prophet ﷺ told us about Paradise. I believe it is real.',
    'علّمني أن أذكر الله قبل الأكل، فأقول «بسم الله».|Er lehrte mich, vor dem Essen Bismillāh zu sagen. Das tue ich.|He taught me to say Bismillah before eating, so I do.',
    'نهاني عن الكذب، فأقول الصدق ولو خفتُ من اللوم.|Er verbot das Lügen. Ich sage die Wahrheit, auch wenn ich Angst vor Ärger habe.|He forbade lying. I tell the truth even when I fear getting into trouble.'];
   if(!read)tools.className='tools three';
   labels.forEach((s,j)=>{
    const choose=()=>{
     seen.add(j);b.setAttribute('aria-pressed','true');note.textContent=t(examples[j]);sound('page');
     if(seen.size===labels.length){passed=true;hint.textContent=t(feedback);next.hidden=false}
    };
    const b=read?line(s,choose):button(tools,'study',t(s),choose);b.setAttribute('aria-pressed','false')
   })
  }else if(mode==='match'){
   const tasks=[
    [0,'لا أسجد إلا لله.|Ich werfe mich nur vor Allah nieder.|I prostrate only to Allah.'],
    [1,'آكل بيميني اقتداءً بالنبيّ ﷺ.|Ich esse mit rechts wie der Prophet ﷺ.|I eat with my right hand like the Prophet ﷺ.'],
    [1,'أتعلّم صلاتي من رسول الله ﷺ.|Ich lerne vom Propheten ﷺ, wie ich bete.|I learn how to pray from the Prophet ﷺ.'],
    [0,'أدعو الله وحده.|Ich richte mein Bittgebet nur an Allah.|I call upon Allah alone in dua.']];
   let step=0;
   const cue=make(tools,'div','phrase',t(tasks[0][1]));cue.setAttribute('aria-live','polite');
   ['مَن أعبد؟|Wen bete ich an?|Whom do I worship?','مَن أتّبع؟|Wem folge ich?|Whom do I follow?'].forEach((q,j)=>button(tools,'choice',t(q),()=>{
    if(tasks[step][0]!==j)return retry((window.HUDHUDPlayer.address("هل تتحدّث الجملة عمّن تعبده أم عمّن علّمك؟","هل تتحدّث الجملة عمّن تعبدينه أم عمّن علّمك؟")+"|Geht es um Anbetung oder um dein Vorbild?|Is this about whom you worship or whose example you follow?"));
    if(++step===tasks.length)return pass();
    sound('page');note.textContent='';note.className='note';cue.textContent=t(tasks[step][1]);reveal([9,3,5][step-1])
   }))
  }
  if(mode!=='cards')tools.className='tools';
  title.focus({preventScroll:true})
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()});
 d.showModal();
 i=HHPlace.get('shahada',scenes.length-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{passed=false;i=0;render()});
 render()
}
window.HUDHUDShahada={open};
if(location.hash==='#shahada'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
