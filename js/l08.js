/* L08 */
(()=>{
'use strict';
const base=new URL('../assets/l08/',document.currentScript.src).href;
const art=k=>base+k+'.webp';
const title='الإيمان باليوم الآخر|Der Jüngste Tag|The Last Day';
const labels={
 time:'ساعة رملية|Sanduhr|Hourglass',dry:'أرض جافة|Trockene Erde|Dry soil',green:'نبتة بعد المطر|Keimling nach dem Regen|Sprout after rain',
 twig:'غصن في الممر|Zweig auf dem Weg|Branch on the path',clear:'ممر خالٍ|Freier Weg|Clear path',broken:'أصيص مكسور|Zerbrochener Blumentopf|Broken flowerpot',bloom:'زهرة في أصيص جديد|Blume im neuen Topf|Flower in a new pot',journal:'دفتر في المكتبة|Heft in der Bibliothek|Library notebook'
};
let lessons;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
lessons=[
 ['time','حين تنزل آخر حبّة رمل|Wenn der Sand durchgelaufen ist|When the sand runs out',
 ((isGirl?"يمكنني أن أقلب الساعة وأبدأ من جديد. فهل تنتهي حياتنا عند الموت؟ المسي الساعة.":"يمكنني أن أقلب الساعة وأبدأ من جديد. فهل تنتهي حياتنا عند الموت؟ المس الساعة.")+"|Ich kann die Sanduhr umdrehen. Aber endet unser Leben mit dem Tod? Tippe auf die Uhr.|I can turn the hourglass over. But does our life end at death? Tap the hourglass."),
 'open','لا، يبعثنا الله بعد الموت يوم القيامة. والله وحده يعلم متى يأتي ذلك اليوم.|Nein. Allah erweckt uns am Jüngsten Tag wieder zum Leben. Nur Allah weiß, wann dieser Tag kommt.|No. Allah will raise us to life after death on the Last Day. Only Allah knows when that day will come.'],
 ['dry','ماذا يحدث بعد المطر؟|Was passiert nach dem Regen?|What happens after rain?',
 ((isGirl?"كانت الأرض جافّة. المسي التربة لتري ما حدث بعد أن أنزل الله المطر.":"كانت الأرض جافّة. المس التربة لترى ما حدث بعد أن أنزل الله المطر.")+"|Die Erde war trocken. Berühre sie und sieh, was nach dem Regen geschah.|The soil was dry. Tap it to see what happened after Allah sent rain."),
 'open','نبتت بذرة! الله الذي أحيا الأرض قادر على أن يحيي الموتى.|Ein Keimling! Allah macht die Erde lebendig. Er kann auch die Toten wieder zum Leben erwecken.|A seed sprouted! Allah brings the earth to life. He can also bring the dead back to life.'],
 ['green','ما البعث؟|Was ist die Auferstehung?|What is resurrection?',
 'أخبرك صديق أنه سمع كلمة «البعث». كيف تشرحها له؟|Ein Freund fragt dich, was Auferstehung bedeutet. Was sagst du?|A friend asks what resurrection means. How would you explain it?',
 ['أن نستيقظ من النوم|Wir wachen morgens auf.|We wake up in the morning.','أن يحيينا الله بعد الموت|Allah macht uns nach dem Tod wieder lebendig.|Allah brings us back to life after death.'],1,
 'هذا هو البعث. يحيي الله الناس بعد موتهم.|Genau. Allah erweckt die Menschen nach dem Tod zum Leben.|Yes. Allah brings people back to life after death.',
 ((isGirl?"نستيقظ كلّ صباح. تذكّري ما يحدث بعد الموت.":"نستيقظ كلّ صباح. تذكّر ما يحدث بعد الموت.")+"|Wir wachen jeden Morgen auf. Denk an die Zeit nach dem Tod.|We wake up every morning. Think about what happens after death.")],
 ['journal','مَن يجتمع يوم القيامة؟|Wer kommt an diesem Tag zusammen?|Who will gather on that day?',
 'بعد البعث يجمع الله الناس. نسمّي هذا الحشر. مَن يشمله؟|Nach der Auferstehung versammelt Allah die Menschen. Wen versammelt er?|After the resurrection, Allah gathers people together. Who will be there?',
 ['الناس جميعاً|Alle Menschen|Everyone','مَن نعرفهم فقط|Nur Menschen, die wir kennen|Only people we know','مَن عاشوا في زمننا فقط|Nur Menschen aus unserer Zeit|Only people who lived in our time'],0,
 'يجمع الله الأوّلين والآخرين، فلا ينسى أحداً.|Allah versammelt die Menschen aller Zeiten. Niemand fehlt.|Allah gathers people from every time. No one is left out.',
 ((isGirl?"فكّري في الناس الذين عاشوا قبلنا أيضاً.":"فكّر في الناس الذين عاشوا قبلنا أيضاً.")+"|Denk auch an die Menschen, die vor uns lebten.|Think of the people who lived before us, too.")],
 ['journal','هل يضيع الخير الصغير؟|Zählt auch eine kleine Tat?|Does a small kindness count?',
 'أعطيت زميلي قلماً ولم يرَنا أحد. هل يعلم الله بما فعلت؟|Ich leihe jemandem einen Stift. Niemand sieht uns. Weiß Allah davon?|I lend a classmate a pencil. No one sees us. Does Allah know?',
 ['فقط إذا أخبرتُ أحداً|Nur wenn ich es erzähle.|Only if I tell someone.','نعم، ولو لم يرَني أحد|Ja, auch wenn mich niemand sieht.|Yes, even if nobody sees me.'],1,
 'يوم الحساب يحاسبنا الله على أعمالنا بالعدل. لا يظلم أحداً ولا يضيع عنده خير، ولو كان صغيراً.|Am Tag der Abrechnung beurteilt Allah unsere Taten gerecht. Keine gute Tat geht verloren, auch die kleinste nicht.|On the Day of Judgement, Allah judges our deeds fairly. Even the smallest good deed counts.',
 'هل يحتاج الله أن يخبره أحد؟|Muss jemand Allah davon erzählen?|Does Allah need someone to tell Him?'],
 ['twig','في طريقي إلى المدرسة|Auf dem Schulweg|On the way to school',
 ((isGirl?"هذا غصن صغير قد يتعثّر به أحد. الطريق آمن. المسي الغصن لتُبعديه.":"هذا غصن صغير قد يتعثّر به أحد. الطريق آمن. المس الغصن لتُبعده.")+"|Jemand könnte über den kleinen Zweig stolpern. Hier ist es sicher. Tippe auf den Zweig, um ihn wegzuräumen.|Someone might trip over this little branch. It is safe here. Tap the branch to clear the path."),
 'open',((isGirl?"أصبح الممرّ آمناً. قد يمرّ شخص لا تعرفينه فيستفيد من عملك.":"أصبح الممرّ آمناً. قد يمرّ شخص لا تعرفه فيستفيد من عملك.")+"|Der Weg ist frei. Vielleicht hilfst du so jemandem, den du gar nicht kennst.|The path is clear. You may have helped someone you have never met.")],
 ['broken','لم يرَني أحد|Niemand hat es gesehen|No one saw me',
 'لعبتُ بالكرة في الصفّ رغم التحذير، فانكسر الأصيص. ماذا أفعل؟|Trotz der Warnung spiele ich im Klassenraum Ball. Der Topf zerbricht. Was tue ich?|I played ball in class after being told not to. The pot broke. What do I do?',
 ['أخفي ما حدث|Ich verheimliche es.|Hide what happened.','أجمع القطع الحادّة بيدي|Ich sammle die Scherben mit der Hand auf.|Pick up the sharp pieces by hand.','أبتعد عن القطع وأخبر المعلّم بالحقيقة|Ich halte Abstand und sage dem Lehrer die Wahrheit.|Step away from the pieces and tell the teacher the truth.'],2,
 ((isGirl?"أخبرتُ المعلّم واعتذرتُ. أبعدي المعلّم القطع الحادّة، وساعدتُه في نقل الزهرة إلى أصيص جديد.":"أخبرتُ المعلّم واعتذرتُ. أبعد المعلّم القطع الحادّة، وساعدتُه في نقل الزهرة إلى أصيص جديد.")+"|Ich entschuldige mich. Der Lehrer entfernt die Scherben. Gemeinsam pflanzen wir die Blume um.|I apologise. The teacher clears away the sharp pieces. Together we replant the flower."),
 ((isGirl?"اتركي القطع لشخص بالغ. مَن يستطيع مساعدتك إذا أخبرتَه بالحقيقة؟":"اترك القطع لشخص بالغ. مَن يستطيع مساعدتك إذا أخبرتَه بالحقيقة؟")+"|Lass die Scherben liegen. Wem kannst du ehrlich sagen, was passiert ist?|Leave the pieces for an adult. Who can help if you tell the truth?")],
 ['bloom','أعود إلى الله|Ich bitte Allah um Vergebung|Turning back to Allah',
 'ندمتُ على مخالفة التعليمات. كيف أتوب؟|Es tut mir leid, dass ich die Regel missachtet habe. Wie kann ich es besser machen?|I am sorry I broke the rule. How can I turn back to Allah?',
 ['أستغفر الله وأعزم ألّا أعود وأصلح ما أستطيع|Ich bitte Allah um Vergebung, will es nicht wieder tun und mache es gut.|Ask Allah to forgive me, decide not to repeat it and make things right.','أقول آسف وأخطّط للعب هنا غداً|Ich sage „Entschuldigung“ und plane, morgen hier weiterzuspielen.|Say sorry and plan to play here again tomorrow.'],0,
 'أترك الخطأ وأرجو رحمة الله. إذا أخطأتُ فلا أيأس من مغفرته.|Ich höre damit auf und hoffe auf Allahs Barmherzigkeit. Ich darf ihn immer um Vergebung bitten.|I stop doing what was wrong and hope for Allah’s mercy. I can always ask Him for forgiveness.',
 'ما الذي ستغيّره في المرّة القادمة؟|Was machst du beim nächsten Mal anders?|What will you change next time?'],
 ['time','الجزاء|Lohn und Strafe|Reward and punishment',
 'نؤمن بالجنّة والنار. نسأل الله الجنّة ونعوذ به من النار. كيف نستعدّ لليوم الآخر؟|Wir glauben an das Paradies und das Höllenfeuer. Wir bitten Allah um das Paradies und um Schutz vor dem Feuer. Wie bereiten wir uns vor?|We believe in Paradise and Hell. We ask Allah for Paradise and seek His protection from the Fire. How do we prepare for the Last Day?',
 ['أحاول تحديد موعده|Ich versuche, den Tag zu berechnen.|Try to work out its date.','أعبد الله وأعمل الخير اليوم|Ich bete Allah an und tue heute Gutes.|Worship Allah and do good today.'],1,
 'أرجو رحمة الله وأحرص على الخير وأبتعد عن الشرّ.|Ich hoffe auf Allahs Barmherzigkeit, tue Gutes und meide Schlechtes.|I hope for Allah’s mercy, do good and stay away from wrong.',
 'لا نعرف موعده. ماذا نستطيع أن نفعل الآن؟|Wir kennen das Datum nicht. Was können wir jetzt tun?|We do not know the date. What can we do now?'],
 ['journal','أرتّب ما تعلّمت|Was kommt zuerst?|What comes first?',
 ((isGirl?"المسي الكلمات بالترتيب. ابدئي بإحياء الناس بعد الموت.":"المس الكلمات بالترتيب. ابدأ بإحياء الناس بعد الموت.")+"|Tippe in der richtigen Reihenfolge. Beginne damit, dass Allah die Toten wieder lebendig macht.|Tap in order. Start with Allah bringing people back to life."),
 'phrase','يبعثنا الله، ثم يجمعنا، ثم يحاسبنا على أعمالنا.|Allah erweckt uns zum Leben, versammelt uns und beurteilt unsere Taten.|Allah raises us, gathers us and judges our deeds.'],
 ['clear','خير أفعله اليوم|Heute tue ich etwas Gutes|A kindness for today',
 ((isGirl?"اختاري عملاً يمكنك القيام به اليوم. كلّ هذه الأعمال خير.":"اختر عملاً يمكنك القيام به اليوم. كلّ هذه الأعمال خير.")+"|Was kannst du heute tun? Wähle eine gute Tat aus.|Choose one good deed you can do today. All three are good choices."),
 'plan','أفعل الخير لله ولو لم يرَني أحد.|Ich tue Gutes für Allah, auch wenn mich niemand sieht.|I do good for Allah even if no one sees me.'],
 ['journal','أكمل صفحة دفتري|Mein Merksatz|My journal',
 ((isGirl?"رتّبي الكلمات لتكملي الجملة.":"رتّب الكلمات لتكمل الجملة.")+"|Setze den Satz zusammen.|Put the sentence in order."),
 'phrase','أؤمن باليوم الآخر، وأستعدّ له بعمل الخير.|Ich glaube an den Jüngsten Tag und bereite mich mit guten Taten darauf vor.|I believe in the Last Day and prepare for it by doing good.']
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
 const d=active=el(document.body,'dialog','day8');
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
   if(i===lessons.length-1){window.HUDHUDProgress.mark('l08');onComplete?.();d.close();return}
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
  HHPlace.put('l08',i);
  const [k,name,ask,mode,right,ok,no]=lessons[i];
  next.disabled=true;actions.replaceChildren();note.textContent='';note.className='note7';
  picture.replaceChildren();picture.style.backgroundImage='url("'+art(k)+'")';
  function show(key){
   picture.style.backgroundImage='url("'+art(key)+'")';
   picture.setAttribute('aria-label',t(labels[key]))
  }
  show(k);
  next.textContent=i===lessons.length-1?t('أُنهي الدرس|Abschließen|Finish'):t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"));
  count.textContent=num(i+1)+' / '+num(lessons.length);bar.style.width=100*(i+1)/lessons.length+'%';
  h.textContent=t(name);text.textContent=t(ask);
  if(mode==='open'){
   const label={time:'أكتشف الإجابة|Antwort entdecken|Find out',dry:'بعد المطر|Nach dem Regen|After rain',twig:'أُبعد الغصن|Zweig wegräumen|Clear the branch'}[k];
   btn(picture,t(label),()=>{picture.replaceChildren();if(k!=='time')show(k==='dry'?'green':'clear');pass(right)},'hit7')
  }else if(mode==='plan'){
   ['أساعد في ترتيب البيت|Ich helfe beim Aufräumen.|I will help tidy up.','أقول كلمة طيبة|Ich sage etwas Freundliches.|I will say something kind.','أسقي نبتة تحتاج إلى الماء|Ich gieße eine trockene Pflanze.|I will water a thirsty plant.'].forEach((label,j)=>{
    const choice=btn(actions,t(label),()=>{choice.classList.add('found');plan=t(label);show(['journal','clear','bloom'][j]);pass(right)})
   })
  }else if(mode==='phrase'){
   if(plan)text.textContent=t('اخترتُ اليوم|Mein Plan für heute|My plan today')+' «'+plan+'» '+t(ask);
   const parts=t(i===9?'البعث،الحشر،الحساب|Auferstehung،Versammlung،Abrechnung|Resurrection،Gathering،Judgement':'أؤمن،باليوم الآخر،وأعمل الخير|Ich glaube،an den Jüngsten Tag،und tue Gutes|I believe،in the Last Day،and do good').split('،');
   const line=el(actions,'div','line7');let pos=0;
   for(const j of [2,0,1]){
    const b=btn(actions,parts[j],()=>{
     if(j!==pos)return feedback(t((window.HUDHUDPlayer.address("ابدأ بـ","ابدئي بـ")+"|Weiter mit|Next part"))+' «'+parts[pos]+'»',true);
     b.disabled=true;b.hidden=true;line.textContent=parts.slice(0,++pos).join(i===9?' · ':' ');note.textContent='';
     if(pos===parts.length)pass(right);else fx('place')
    })
   }
  }else{
   HUDHUDQuiz.mix(actions);mode.forEach((label,j)=>{
    const a=btn(actions,t(label),()=>{
     if(j!==right)return feedback(t(no),true);
     a.classList.add('found');if(k==='broken')show('bloom');pass(ok)
    })
   })
  }
  h.focus({preventScroll:true});d.scrollTop=0
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()},{once:true});
 d.showModal();
 i=HHPlace.get('l08',12-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{passed=false;i=0;draw()});
 draw()
}
window.HUDHUDL08={open};
if(location.hash==='#l08'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
