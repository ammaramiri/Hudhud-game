/* L09 */(()=>{
'use strict';
const base=new URL('../assets/l09/',document.currentScript.src).href;
const art=k=>base+k+'.webp';
const title='الإيمان بالقدر خيره وشرّه|Allahs Bestimmung|Belief in Allah’s decree';
const labels={paper:'ورق وعصوان وخيط|Papier, Stäbe und Schnur|Paper, sticks and string',frame:'هيكل الطائرة|Drachengerüst|Kite frame',ready:'طائرتي قرب النافذة|Drachen am Fenster|Kite by the window',rain:'مطر خلف النافذة|Regen am Fenster|Rain outside',boat:'قارب ورقي|Papierboot|Paper boat',drawing:'رسم الطائرة|Drachenbild|Kite drawing',knot:'خيط متشابك|Verwickelte Schnur|Tangled string',sky:'طائرتي تحلّق|Mein Drachen fliegt|My kite in flight'};
let lessons;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
lessons=[
 ['paper','طائرتي الأولى|Mein erster Drachen|My first kite',
 ((isGirl?"أريد أن أطير بطائرتي اليوم. أستعين بالله وأبدأ بيديّ. المسي العصوين لتثبيتهما على الورق.":"أريد أن أطير بطائرتي اليوم. أستعين بالله وأبدأ بيديّ. المس العصوين لتثبيتهما على الورق.")+"|Heute möchte ich meinen Drachen steigen lassen. Ich bitte Allah um Hilfe und lege los. Tippe auf die beiden Stäbe.|I want to fly my kite today. I ask Allah for help and get to work. Tap the two sticks to attach them."),
 'touch','ثبتُّ العصوين. بقي أن أربط الخيط في الوسط وأضيف الذيل.|Die Stäbe halten. Jetzt fehlen noch die Schnur in der Mitte und der Schwanz.|The sticks are in place. Now I need to attach the string in the middle and add the tail.'],
 ['frame','أين أربط الخيط؟|Wo befestige ich die Schnur?|Where does the string go?',
 ((isGirl?"المسي نقطة التقاء العصوين لتربطي الخيط وتُكملي الطائرة.":"المس نقطة التقاء العصوين لتربط الخيط وتُكمل الطائرة.")+"|Tippe auf die Stelle, an der sich die Stäbe kreuzen. So machst du den Drachen fertig.|Tap where the sticks cross to tie the string and finish the kite."),
 'touch','جهزت طائرتي! بذلت جهدي، فهل أضمن أن تطير اليوم؟|Fertig! Ich habe mir Mühe gegeben. Fliegt mein Drachen heute ganz bestimmt?|Ready! I did my best. Does that mean my kite will definitely fly today?'],
 ['ready','ما الذي أستطيع فعله؟|Was kann ich selbst tun?|What can I do?',
 ((isGirl?"اختاري الأمرين اللذين تستطيعين فعلهما قبل الخروج.":"اختر الأمرين اللذين تستطيع فعلهما قبل الخروج.")+"|Wähle zwei Dinge, die du vor dem Ausflug selbst tun kannst.|Choose two things you can do before going out."),
 'two','أفحص طائرتي وأسأل عن الطقس. أبذل جهدي وأتوكل على الله.|Ich prüfe den Drachen und frage nach dem Wetter. Ich tue mein Bestes und vertraue auf Allah.|I check my kite and ask about the weather. I do my best and trust Allah.'],
 ['ready','قبل أن نخرج|Kurz vor dem Ausflug|Just before we leave',
 ((isGirl?"سمعتُ نقرات على الزجاج. المسي النافذة لنرى ما تغيّر.":"سمعتُ نقرات على الزجاج. المس النافذة لنرى ما تغيّر.")+"|Es klopft leise an der Scheibe. Tippe auf das Fenster. Was hat sich verändert?|I hear a tapping sound. Tap the window to see what has changed."),
 'touch','هطل مطر غزير فتأجّل خروجنا. لم أعرف أن المطر سيهطل، لكنّ الله كان يعلم.|Es regnet stark. Wir verschieben den Ausflug. Ich wusste nichts von dem Regen. Allah wusste es schon.|Heavy rain! We put off our outing. I did not know it would rain, but Allah knew.'],
 ['rain','ما معنى القدر؟|Was bedeutet Allahs Bestimmung?|What is Allah’s decree?',
 'الله يعلم كلّ شيء وكتب ما سيحدث. كلّ شيء يحدث بمشيئته، وهو خالق كلّ شيء. فماذا يشمل القدر؟|Allah weiß alles. Er hat aufgeschrieben, was geschehen wird. Alles geschieht nach seinem Willen. Er hat alles erschaffen. Was umfasst seine Bestimmung?|Allah knows everything and has written what will happen. Everything happens by His will. He created all things. What does His decree include?',
 ['ما يفرحني فقط|Nur was mich freut|Only what makes me happy','ما يفرحني وما يحزنني|Was mich freut und was mich traurig macht|What makes me happy and what makes me sad'],1,
 'أؤمن بالقدر خيره وشرّه، حتى إذا لم أفهم الحكمة ممّا حدث.|Ich glaube an Allahs Bestimmung im Guten wie im Schlechten, auch wenn ich nicht alles verstehe.|I believe in Allah’s decree, both good and bad, even when I do not understand why something happened.',
 'هل كان المطر خارج علم الله؟|Wusste Allah auch vom Regen?|Did Allah know about the rain too?'],
 ['rain','كنت أتمنّى أن أطير بها|Ich hatte mich so gefreut|I was so excited',
 'حزنتُ لتأجيل الرحلة. ماذا يمكنني أن أقول؟|Ich bin traurig, weil wir zu Hause bleiben. Was kann ich sagen?|I feel sad about staying home. What could I say?',
 ['حزنتُ، وسأصبر وأحاول في يوم آخر|Ich bin traurig. Ich bleibe geduldig und versuche es ein anderes Mal.|I feel sad. I can be patient and try another day.','إذا حزنتُ فلا أكون صابراً أبداً|Wenn ich traurig bin, kann ich nicht geduldig sein.|If I feel sad, I cannot be patient.'],0,
 'يمكن أن أحزن وأصبر معاً. أقول «قَدَرُ اللهِ، وما شاءَ فَعَلَ».|Ich kann traurig und geduldig zugleich sein. Allah hat es bestimmt und getan, was er wollte.|I can be sad and patient at the same time. Allah decreed it and did what He willed.',
 'الصبر لا يعني أن أخفي حزني.|Geduld heißt nicht, dass ich meine Traurigkeit verstecken muss.|Patience does not mean hiding my sadness.'],
 ['rain','خطّة للمساء|Ein Plan für den Abend|A plan for the evening',
 ((isGirl?"بقي ورق ملوّن على الطاولة. ماذا تحبّين أن تصنعي؟":"بقي ورق ملوّن على الطاولة. ماذا تحبّ أن تصنع؟")+"|Auf dem Tisch liegt noch buntes Papier. Was möchtest du machen?|There is coloured paper left on the table. What would you like to make?"),
 'plan',''],
 ['knot','خيط أخي|Die Schnur meines Bruders|My brother’s string',
 'استعرتُ بكرة أخي ولعبتُ بالخيط حتى تشابك. هل أقول «هذا قدر الله» وأعيدها هكذا؟|Ich habe mit der geliehenen Schnur meines Bruders gespielt. Jetzt ist sie verknotet. Darf ich sie so zurückgeben und sagen, Allah hat es bestimmt?|I played with the string I borrowed from my brother and tangled it. Can I give it back like this and say Allah decreed it?',
 ['نعم، فلا مسؤولية عليّ|Ja, ich bin nicht verantwortlich.|Yes, I am not responsible.','لا، أعتذر وأساعد في فكّ الخيط|Nein. Ich entschuldige mich und helfe beim Entwirren.|No. I apologise and help untangle it.'],1,
 'أنا مسؤول عن اختياري. لا أحتجّ بالقدر لأترك إصلاح خطئي.|Ich bin für meine Entscheidungen verantwortlich. Allahs Bestimmung ist keine Ausrede.|I am responsible for my choices. Allah’s decree is no excuse for leaving my mistake unfixed.',
 ((isGirl?"هل اخترتِ اللعب بالخيط؟ فكّري في حقّ أخيك.":"هل اخترتَ اللعب بالخيط؟ فكّر في حقّ أخيك.")+"|Wer hat mit der Schnur gespielt? Denk an deinen Bruder.|Who chose to play with the string? Think of your brother.")],
 ['knot','نُصلحها معاً|Wir schaffen das zusammen|Let’s fix it together',
 ((isGirl?"اعتذرتُ لأخي. رتّبي خطواتنا، وابدئي بالبحث عن طرف الخيط.":"اعتذرتُ لأخي. رتّب خطواتنا، وابدأ بالبحث عن طرف الخيط.")+"|Ich habe mich entschuldigt. Ordne die Schritte. Suche zuerst das Schnurende.|I apologised. Put our steps in order, starting with finding the end of the string."),
 'phrase','فككنا الخيط معاً وأعدتُ البكرة لأخي. شكراً لمساعدتك!|Wir haben die Schnur entwirrt und ich habe die Spule zurückgegeben. Danke für deine Hilfe!|We untangled the string and I returned the spool. Thanks for helping!'],
 ['ready','يوم جديد|Ein neuer Tag|Another day',
 ((isGirl?"اليوم الجوّ مناسب. اخترنا معاً مكاناً مفتوحاً في الحديقة. المسي الطائرة لنجرّب من جديد.":"اليوم الجوّ مناسب. اخترنا معاً مكاناً مفتوحاً في الحديقة. المس الطائرة لنجرّب من جديد.")+"|Heute passt das Wetter. Gemeinsam haben wir eine freie Wiese gefunden. Tippe auf den Drachen für einen neuen Versuch.|The weather is good today. Together we found an open field. Tap the kite to try again."),
 'touch','حلّقت طائرتي! أفرح وأقول الحمد لله، وأشكر من ساعدني.|Mein Drachen fliegt! Ich freue mich, sage Alhamdulillah und danke allen, die mir geholfen haben.|My kite is flying! I say Alhamdulillah and thank everyone who helped me.'],
 ['sky','ولو لم تُحلّق؟|Und wenn er nicht fliegt?|What if it had not flown?',
 ((isGirl?"تخيّلي أن الريح سكنت وبقيت الطائرة على الأرض. هل ضاع جهدك؟":"تخيّل أن الريح سكنت وبقيت الطائرة على الأرض. هل ضاع جهدك؟")+"|Stell dir vor, der Wind hätte aufgehört und der Drachen wäre am Boden geblieben. War deine Mühe umsonst?|Imagine the wind stopped and the kite stayed on the ground. Was your effort wasted?"),
 ['لا، تعلّمتُ صنعها وأستطيع المحاولة مجدّداً|Nein, ich kann jetzt einen Drachen bauen und es wieder versuchen.|No. I learned to build a kite and can try again.','نعم، فالنجاح مضمون إذا اجتهدتُ|Ja, wenn ich mich anstrenge, muss es klappen.|Yes. Working hard guarantees success.'],0,
 'أبذل ما أستطيع، والنتيجة بيد الله. أشكر عند الفرح وأصبر عند الشدّة.|Ich gebe mein Bestes. Das Ergebnis liegt bei Allah. Ich bin dankbar, wenn es gut läuft, und geduldig, wenn es schwer wird.|I do my best and leave the outcome to Allah. I give thanks in good times and stay patient in hard times.',
 'هل نستطيع أن نأمر الريح أن تهبّ؟|Können wir dem Wind befehlen zu wehen?|Can we make the wind blow?'],
 ['sky','ما الذي سأتذكّره؟|Was merke ich mir?|What will I remember?',
 ((isGirl?"رتّبي الجملة بدءاً بالإيمان بالقدر.":"رتّب الجملة بدءاً بالإيمان بالقدر.")+"|Beginne den Satz mit dem Glauben an Allahs Bestimmung.|Build the sentence starting with belief in Allah’s decree."),
 'phrase','أؤمن بالقدر خيره وشرّه. أستعين بالله وأفعل ما ينفعني.|Ich glaube an Allahs Bestimmung im Guten wie im Schlechten. Ich bitte Allah um Hilfe und tue, was mir nützt.|I believe in Allah’s decree, both good and bad. I ask Allah for help and do what benefits me.']
];
});

let active;
function open({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[{ar:0,de:1,en:2}[lang]];
 const num=i=>i.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
 const el=(p,tag,cls='',str='')=>{const a=document.createElement(tag);a.className=cls;a.textContent=str;p.append(a);return a};
 const btn=(p,label,fn,cls='')=>{const a=el(p,'button',cls,label);a.type='button';a.onclick=fn;a.dataset.sfx='custom';return a};
 const fx=s=>window.HUDHUDSfx?.play(s,true);
 const d=active=el(document.body,'dialog','kite9');
 d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',t(title));
 const header=el(d,'header'),exit=btn(header,t('إلى الجناح|Zum Bereich|Back'),()=>d.close(),'exit');
 el(header,'strong','',t(title));const count=el(header,'bdi');
 const track=el(d,'div','track7'),bar=el(track,'div'),main=el(d,'div','layout7');
 const picture=el(main,'div','art7'),panel=el(main,'section'),h=el(panel,'h2'),text=el(panel,'p'),actions=el(panel,'div','actions7'),note=el(panel,'div','note7');
 h.tabIndex=-1;note.setAttribute('role','status');
 let plan='',i=0,passed=false;
 const next=btn(panel,t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue")),()=>{
   if(!passed||!d.open)return;
   passed=false;next.disabled=true;
   if(i===lessons.length-1){window.HUDHUDProgress.mark('l09');onComplete?.();d.close();return}
   i++;fx('page');draw()
 },'next7');
 const feedback=(s,err=false)=>{note.textContent=s;note.classList.toggle('retry',err);fx(err?'retry':'place')};
 function pass(s){
   if(passed)return;
   passed=true;next.disabled=false;feedback(t(s));fx('correct');
   actions.querySelectorAll('button').forEach(b=>b.disabled=true);
   next.focus({preventScroll:true});
   if(next.getBoundingClientRect().bottom>d.getBoundingClientRect().bottom)next.scrollIntoView({block:'nearest'});
 }
 function draw(){
  HHPlace.put('l09',i);
  const [k,name,ask,mode,right,ok,no]=lessons[i];
  next.disabled=true;actions.replaceChildren();note.textContent='';note.className='note7';
  picture.onclick=null;picture.replaceChildren();picture.style.backgroundImage='url("'+art(k)+'")';
  function show(key){
   picture.style.backgroundImage='url("'+art(key)+'")';
   picture.setAttribute('aria-label',t(labels[key]))
  }
  show(k);
  next.textContent=i===lessons.length-1?t('أُنهي الدرس|Abschließen|Finish'):t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"));
  count.textContent=num(i+1)+' / '+num(lessons.length);bar.style.width=100*(i+1)/lessons.length+'%';
  h.textContent=t(name);text.textContent=t(ask);
  if(mode==='touch'){
   const [x,y,w,height,after,word]={
    paper:[14,53,28,66,'frame','أثبّت العصوين|Stäbe befestigen|Attach sticks'],
    frame:[50,45,28,28,'ready','أربط الخيط|Schnur anbinden|Tie string'],
    ready:i===3?[24,36,47,63,'rain','أنظر من النافذة|Hinausschauen|Look outside']:[70,36,45,54,'sky','أطيّرها|Fliegen lassen|Fly my kite']
   }[k];
   const hit=btn(picture,t(word),()=>{picture.replaceChildren();show(after);pass(right)},'spot9');
   Object.assign(hit.style,{left:x+'%',top:y+'%',width:w+'%',height:height+'%'});
   picture.onclick=e=>{if(e.target===picture&&!passed){hit.classList.add('help9');feedback(t(word),true)}}
  }else if(mode==='two'){
   let done=0;
   ['أفحص الخيط|Die Schnur prüfen|Check the string','أُغيّر اتجاه الريح|Die Windrichtung ändern|Change the wind direction','أسأل عن الطقس|Nach dem Wetter fragen|Ask about the weather'].forEach((label,j)=>{
    const choice=btn(actions,t(label),()=>{
     if(j===1)return feedback(t('أستطيع ملاحظة الريح، لكن لا أتحكّم بها.|Ich spüre den Wind, aber ich lenke ihn nicht.|I can feel the wind, but I cannot control it.'),true);
     choice.disabled=true;choice.classList.add('picked9');choice.textContent='✓ '+t(label);
     if(++done===2)pass(right);else feedback(t('بقي اختيار واحد.|Noch eine Möglichkeit.|One more choice.'))
    })
   })
  }else if(mode==='plan'){
   ['أطوي قارباً ورقيّاً|Ich falte ein Papierboot.|Fold a paper boat.','أرسم طائرتي|Ich male meinen Drachen.|Draw my kite.'].forEach((label,j)=>{
    const choice=btn(actions,t(label),()=>{choice.classList.add('found');plan=j?'drawing':'boat';show(plan);pass(j?'رسمتُ طائرتي في السماء. تغيّرت خطّتي واستمتعتُ بالرسم.|Auf meinem Bild fliegt der Drachen schon. Das Malen hat Spaß gemacht!|My kite is already flying in my picture. I enjoyed drawing it!':'صار الورق قارباً! تغيّرت خطّتي وتعلّمتُ شيئاً جديداً.|Aus Papier wurde ein Boot! Mein Plan hat sich geändert und ich habe etwas gelernt.|The paper became a boat! My plan changed and I learned something new.')})
   })
  }else if(mode==='phrase'){
   if(i===11)show(plan);
   const parts=t(i===8?'أجد الطرف،أفكّ العقد،ألفّ الخيط|Ende finden،Knoten lösen،Schnur aufwickeln|Find the end،Undo the knots،Wind the string':'أؤمن بالقدر،خيره وشرّه،وأبذل جهدي|Ich glaube an Allahs Bestimmung،im Guten wie im Schlechten،und gebe mein Bestes|I believe in Allah’s decree,،both good and bad,،and I do my best').split('،');
   const line=el(actions,'div','line7');let pos=0;
   for(const j of [2,0,1]){
    const b=btn(actions,parts[j],()=>{
     if(j!==pos)return feedback(t((window.HUDHUDPlayer.address("اختر الآن","اختاري الآن")+"|Weiter mit|Next part"))+' «'+parts[pos]+'»',true);
     b.disabled=true;b.hidden=true;line.textContent=parts.slice(0,++pos).join(i===8?' · ':' ');note.textContent='';
     if(pos===parts.length){if(i===8)show('ready');pass(right)}else fx('place')
    })
   }
  }else{
   HUDHUDQuiz.mix(actions);mode.forEach((label,j)=>{
    const a=btn(actions,t(label),()=>{
     if(j!==right)return feedback(t(no),true);
     a.classList.add('found');pass(ok)
    })
   })
  }
  h.focus({preventScroll:true});d.scrollTop=0
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()},{once:true});
 d.showModal();
 i=HHPlace.get('l09',12-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{passed=false;i=0;draw()});
 draw()
}
window.HUDHUDL09={open};
if(location.hash==='#l09'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
