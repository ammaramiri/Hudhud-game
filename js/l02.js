(()=>{
'use strict';
const text='أعبد الله وحده|Ich bete Allah allein an|I worship Allah alone';
let scenes;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
scenes=[
['كتاب في المكتبة|Ein Buch in der Bibliothek|A book in the library',
((isGirl?"المسي الغلاف لتفتح الكتاب عند سورة الفاتحة.":"المس الغلاف لتفتح الكتاب عند سورة الفاتحة.")+"|Tippe auf den Einband und öffne das Buch bei der Sure Al-Fātiha.|Tap the cover to open the book at Surah Al-Fatihah."),
'أقرأ في صلاتي من سورة الفاتحة، الآية ٥.|In meinem Gebet lese ich Al-Fātiha, Vers 5.|In my prayer I recite Al-Fatihah, verse 5.',[49,46,46,61],'فتح الكتاب|Buch öffnen|Open the book'],
['ماذا تعني لا إله إلا الله؟|Was bedeutet Lā ilāha illā Allāh?|What does Lā ilāha illā Allāh mean?',
'أشهد أن لا إله إلا الله، وأشهد أن محمداً رسول الله.|Ich bezeuge, dass nur Allah Anbetung verdient und dass Muhammad Allahs Gesandter ist.|I bear witness that only Allah deserves worship and that Muhammad is His Messenger.',
'لا معبود بحقّ إلا الله. وأتّبع رسوله ﷺ في عبادتي.|Nur Allah verdient Anbetung. Ich folge dabei Seinem Gesandten ﷺ.|Only Allah deserves worship. I follow His Messenger ﷺ in how I worship.',
['يكفي أن أعرف أن الله خلقني.|Es reicht zu wissen, dass Allah mich erschaffen hat.|Knowing Allah made me is enough.','الله وحده يستحقّ العبادة.|Nur Allah verdient Anbetung.|Only Allah deserves worship.'],1,
'الله خلقني، فمَن أعبد؟|Allah hat mich erschaffen. Wen bete ich an?|Allah made me. Whom do I worship?'],
['حان وقت الصلاة|Zeit zum Beten|Time for prayer',
'أصلّي وحدي في البيت. لمن أصلّي؟|Ich bete zu Hause. Für wen bete ich?|I’m praying at home. Who is my prayer for?',
'أصلّي لله سواء رآني الناس أم لم يروني.|Ich bete für Allah, auch wenn mich niemand sieht.|I pray for Allah whether anyone sees me or not.',
['أصلّي لله وحده.|Ich bete allein für Allah.|I pray for Allah alone.','أصلّي ليمدحني الناس.|Damit die Leute mich loben.|So people will praise me.'],0,
'ماذا أنوي حين لا يراني أحد؟|Wofür bete ich, wenn mich keiner sieht?|What if no one sees me pray?'],
['دعائي|Mein Bittgebet|My dua',
'أرتّب الكلمات لأدعو الله قبل القراءة.|Ordne die Wörter zu einem Bittgebet vor dem Lesen.|Put the words in order to make a dua before reading.',
'الدعاء عبادة. أدعو الله وحده.|Das Bittgebet ist Anbetung. Ich richte es nur an Allah.|Dua is worship. I direct it to Allah alone.',
['يا الله،|O Allah,|O Allah,','أعنّي|hilf mir|help me','على الفهم.|zu verstehen.|understand.'],'order'],
['أين كتاب القارب؟|Wo ist das Buch mit dem Boot?|Where’s the boat book?',
((isGirl?"وعدتُ سامياً أن نقرأ معاً. المسي الكتاب الأزرق على الرفّ.":"وعدتُ سامياً أن نقرأ معاً. المس الكتاب الأزرق على الرفّ.")+"|Sami und ich wollen zusammen lesen. Tippe auf das blaue Buch im Regal.|Sami and I plan to read together. Tap the blue book on the shelf."),
'وجدتُه! لكنّ الرفّ عالٍ، ولا أصل إليه.|Da ist es! Aber ich komme nicht so hoch.|There it is! But I can’t reach that high.',[68,13,16,24],'كتاب القارب|Buch mit Boot|Boat book'],
['أطلب المساعدة|Ich bitte um Hilfe|Asking for help',
'أمينة المكتبة بجانبي. ماذا أقول لها؟|Die Bibliothekarin steht neben mir. Was sage ich?|The librarian is beside me. What do I say?',
'يجوز أن أطلب منها ما تقدر عليه. هذا تعاون.|Ich darf sie um etwas bitten, das sie tun kann. So helfen wir einander.|I can ask her to do something she can do. That’s helping each other.',
['لو سمحتِ، هل تناولينني الكتاب؟|Kannst du mir bitte das Buch geben?|Could you please pass me the book?','لا أطلب المساعدة من أحد أبداً.|Ich darf nie jemanden um Hilfe bitten.|I must never ask anyone for help.'],0,
'هل تستطيع أن تناولني الكتاب بيدها؟|Kann sie mir das Buch reichen?|Can she reach the book for me?'],
['المقعد الفارغ|Der leere Stuhl|The empty chair',
((isGirl?"هذه حقيبة سامي، فأين هو؟ المسي الحقيبة لأعرف الخبر.":"هذه حقيبة سامي، فأين هو؟ المس الحقيبة لأعرف الخبر.")+"|Da ist Samis Rucksack. Wo ist er? Tippe auf den Rucksack.|That’s Sami’s backpack. Where is he? Tap the bag to find out."),
'قالت أمينة المكتبة إنّ سامياً مرض وعاد إلى البيت مع أبيه.|Die Bibliothekarin sagt, Sami ist krank und mit seinem Vater nach Hause gegangen.|The librarian says Sami felt ill and went home with his dad.',[77,73,23,39],'حقيبة سامي|Samis Rucksack|Sami’s bag'],
['أتمنّى له الشفاء|Gute Besserung|Get well soon',
'أيّ عبارة هي دعاء لسامي بالشفاء؟|Mit welchen Worten bitte ich Allah um Heilung für Sami?|Which words are a dua for Sami to get better?',
'أسأل الله أن يشفي سامياً. وأستطيع أيضاً أن أُفرحه.|Ich bitte Allah, Sami gesund zu machen. Ich kann ihm auch eine Freude machen.|I ask Allah to heal Sami. I can cheer him up too.',
['يا سامي، هل أحضر لك كتابك؟|Sami, soll ich dir dein Buch bringen?|Sami, shall I bring your book?','اللهمّ اشفِ صديقي سامياً.|O Allah, mach meinen Freund Sami gesund.|O Allah, heal my friend Sami.'],1,
((isGirl?"عرضُ المساعدة جميل. ابحثي عن العبارة التي أخاطب فيها الله.":"عرضُ المساعدة جميل. ابحث عن العبارة التي أخاطب فيها الله.")+"|Hilfe anzubieten ist gut. Wann spreche ich zu Allah?|Offering help is kind. Which words do I say to Allah?")],
['بطاقة لسامي|Eine Karte für Sami|A card for Sami',
((isGirl?"يحبّ سامي شجرة البرتقال في ساحتنا. مرّري إصبعك على الورقة أو المسيها لترسميها.":"يحبّ سامي شجرة البرتقال في ساحتنا. مرّر إصبعك على الورقة أو المسها لترسمها.")+"|Sami mag unseren Orangenbaum. Wische über das Blatt oder tippe darauf, um ihn zu malen.|Sami loves our orange tree. Swipe across the paper or tap it to paint the tree."),
'رسمتُ الشجرة. بقي أن أختار كلمات البطاقة.|Der Baum ist fertig. Jetzt fehlen noch die Worte.|The tree is ready. Now I need a message.',[50,55,42,45],'أرسم الشجرة|Baum malen|Paint the tree'],
['ماذا أكتب؟|Was schreibe ich?|What shall I write?',
'أختار لسامي دعاءً وكلمةً تُفرحه.|Wähle ein Bittgebet und liebe Worte für Sami.|Choose a dua and a kind message for Sami.',
'دعوتُ له، وأخبرتُه أنّني أفتقده.|Ich habe für ihn gebetet und ihm gesagt, dass er mir fehlt.|I prayed for him and told him I miss him.',
['شفاك الله يا سامي، اشتقتُ إليك!|Möge Allah dich heilen, Sami. Du fehlst mir!|May Allah heal you, Sami. I miss you!','سأنهي القصّة من دونك.|Ich lese die Geschichte ohne dich zu Ende.|I’ll finish the story without you.'],0,
'كيف أُشعره بأنّني أتذكّره في دعائي؟|Wie merkt Sami, dass ich für ihn bete?|How can I tell Sami I’m praying for him?'],
['أهدي بطاقتي|Mein Geschenk|My gift',
((isGirl?"أذِنَ أهل سامي بالزيارة. المسي البطاقة لتُهديها إليه.":"أذِنَ أهل سامي بالزيارة. المس البطاقة لتُهديها إليه.")+"|Samis Familie hat dem Besuch zugestimmt. Tippe auf die Karte, um sie ihm zu schenken.|Sami’s family agreed to a visit. Tap the card to give it to him."),
'قال سامي «شكراً! نقرأ قصّة القارب معاً حين أتحسّن».|Sami sagt „Danke! Wenn es mir besser geht, lesen wir zusammen.“|Sami says, “Thank you! Let’s read together when I feel better.”',[52,46,38,44],'إهداء البطاقة|Karte schenken|Give the card'],
['ماذا تعلّمتُ؟|Was habe ich gelernt?|What did I learn?',
'أختار لكلّ عبارة معناها.|Was passt zu jedem Satz?|Match each sentence to its meaning.',
'أعبد الله وحده وأدعوه، وأطلب من الناس المساعدة فيما يقدرون عليه.|Ich bete nur Allah an und bitte Ihn im Bittgebet. Menschen darf ich um Hilfe bitten, die sie geben können.|I worship Allah alone and make dua to Him. I can ask people for help they can give.',
['دعاء لله|Bittgebet an Allah|Dua to Allah','طلب مساعدة من إنسان|Bitte an einen Menschen|Asking a person for help'],'match']
];
});

const prompts=['أبي، هل تساعدني في حمل الصندوق؟|Papa, hilfst du mir, die Kiste zu tragen?|Dad, can you help me carry the box?','يا ربّ، اغفر لي.|Mein Herr, vergib mir.|My Lord, forgive me.','اللهمّ احفظ أسرتي.|O Allah, beschütze meine Familie.|O Allah, protect my family.','هل تُعيرني قلمك يا سامي؟|Sami, leihst du mir deinen Stift?|Sami, may I borrow your pencil?'];
let active;
function open({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)];
 const make=(p,tag,cls,label='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=label;p.append(el);return el};
 const button=(p,cls,label,fn)=>{const b=make(p,'button',cls,label);b.type='button';b.onclick=fn;return b};
 const sound=k=>window.HUDHUDSfx?.play(k,true);
 const d=active=make(document.body,'dialog','onlyOne');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(text));
 const head=make(d,'header','bar');button(head,'exit',t('معرفة الله|Zurück|Back'),()=>d.close());make(head,'strong','',t(text));
 const track=make(d,'div','track'),fill=make(track,'div','fill');
 const body=make(d,'div','lesson'),frame=make(body,'div','picture'),panel=make(body,'div','panel');
 const title=make(panel,'h2',''),hint=make(panel,'p','hint'),tools=make(panel,'div','tools'),note=make(panel,'p','note');
 note.setAttribute('aria-live','polite');title.tabIndex=-1;
 let i=0,passed=false;
 const next=button(panel,'forward','',()=>{
  if(!passed||!d.open)return;
  passed=false;
  if(i===11){window.HUDHUDProgress.mark('l02');onComplete?.();d.close();return}
  i++;sound('page');render()
 });
 function art(n){
  frame.style.backgroundImage='url("assets/l02/'+['faith','shelf','gift'][Math.floor(n/4)]+'.webp")';
  frame.style.backgroundPosition=(n%2?'100%':'0%')+' '+(n%4>=2?'100%':'0%')
 }
 function render(){
  HHPlace.put('l02',i);
  const [name,instruction,feedback,opts,mode,tip]=scenes[i];
  d.dataset.step=String(i);title.textContent=t(name);hint.textContent=t(instruction);
  frame.replaceChildren();tools.replaceChildren();note.textContent='';note.className='note';next.hidden=true;
  next.textContent=i===11?t('أنهي المرحلة|Abschließen|Finish'):t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"));
  fill.style.width=i/12*100+'%';art(i===5?4:i);d.scrollTop=0;title.focus({preventScroll:true});
  title.setAttribute('aria-describedby','only-instruction');hint.id='only-instruction';
   function verseOnPage(){
    const verse=make(frame,'div','verse hh-sacred','إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ');verse.dir='rtl';verse.lang='ar';
    if(lang!=='ar')make(verse,'small','',t('|Dir allein dienen wir, und Dich allein bitten wir um Hilfe.|You alone we worship, and You alone we ask for help.')).lang=lang
   }
  if(i===1)verseOnPage();
  function retry(s){note.textContent=t(s);note.className='note retry';sound('tap')}
  function pass(){
   if(passed)return;
   passed=true;fill.style.width=(i+1)/12*100+'%';tools.replaceChildren();frame.replaceChildren();
   if(i===0||i===5||i===8)art(i===5?5:i+1);
   if(i===0||i===1)verseOnPage();
   if((i===0||i===5||i===8||i===10)&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    frame.animate?.([{opacity:.55},{opacity:1}],{duration:340});
   }
   if(i===3)make(tools,'strong','phrase',opts.map(t).join(' '));
   hint.textContent=t(feedback);note.textContent='';next.hidden=false;sound(i===0?'page':'place');next.focus({preventScroll:true});
   if(d.scrollHeight>d.clientHeight)next.scrollIntoView?.({block:'nearest'})
  }
  if(typeof mode==='string'&&mode.includes('|')){
   const [x,y,w,h]=opts,spot=button(frame,'spot', '',()=>{
    if(i===8&&spot.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
     spot.disabled=true;
     const ink=spot.querySelector('.ink');
     ink.animate([{clipPath:ink.style.clipPath||'inset(0 100% 0 0)'},{clipPath:'inset(0 0 0 0)'}],{duration:570,fill:'forwards'}).onfinish=()=>{if(d.open&&i===8)pass()};
    }else pass()
   });spot.setAttribute('aria-label',t(mode));
   Object.assign(spot.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'});
   if(i===8){
    spot.classList.add('sheet');
    const ink=make(spot,'span','ink');let start;
    spot.onpointerdown=e=>{if(e.isPrimary){start=e.clientX;spot.setPointerCapture(e.pointerId)}};
    spot.onpointermove=e=>{if(start===undefined||!e.isPrimary)return;
     const part=Math.min(1,Math.abs(e.clientX-start)/spot.getBoundingClientRect().width*1.6);
     ink.style.clipPath='inset(0 '+(100-100*part)+'% 0 0)';if(part===1)pass()};
    spot.onpointercancel=spot.onpointerup=()=>{start=undefined}
   }
  }else if(mode==='order'){
   const phrase=make(tools,'strong','phrase');let count=0;
   const pieces=make(tools,'div','pieces');
   for(const k of [2,0,1]){
    const b=button(pieces,'choice',t(opts[k]),()=>{
     if(k!==count)return retry(count?'أطلب العون ثمّ أذكر ما أحتاج إليه.|Bitte um Hilfe und sage dann, wofür.|Ask for help, then say what you need.':'أبدأ بنداء الله.|Rufe zuerst Allah an.|Start by calling on Allah.');
     b.disabled=true;note.textContent='';phrase.textContent=opts.slice(0,++count).map(t).join(' ');if(count===3)pass();else sound('place')
    })
   }
  }else{
   let turn=0;
   const prompt=mode==='match'?make(tools,'strong','phrase',t(prompts[0])):null;
   HUDHUDQuiz.mix(tools,".choice");opts.forEach((s,k)=>button(tools,'choice',t(s),()=>{
    if(mode!=='match')return k===mode?pass():retry(tip);
    if(k!==[1,0,0,1][turn])return retry('مَن أخاطب في هذه الجملة؟|Mit wem spreche ich hier?|Who am I speaking to?');
    if(++turn===prompts.length)return pass();
    note.textContent='';prompt.textContent=t(prompts[turn]);sound('place')
   }))
  }
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()});
 d.showModal();
 i=HHPlace.get('l02',12-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{passed=false;i=0;render()});
 render()
}
window.HUDHUDL02={open};
if(location.hash==='#l02'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
