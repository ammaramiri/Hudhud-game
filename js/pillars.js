(()=>{
'use strict';
const text='أركان الإسلام|Die fünf Säulen des Islam|The five pillars of Islam';
const pillars=['الشهادتان|Glaubensbekenntnis|Testimony of faith','إقام الصلاة|Gebet|Prayer','إيتاء الزكاة|Zakat|Zakat','صوم رمضان|Fasten im Ramadan|Fasting in Ramadan','حجّ البيت|Hadsch|Hajj'];
const prayers=['الفجر|Fadschr|Fajr','الظهر|Dhuhr|Dhuhr','العصر|Asr|Asr','المغرب|Maghrib|Maghrib','العشاء|Ischā|Isha'];
const scenes=[
[0,'سرّ الصندوق|Die geheimnisvolle Truhe|A mysterious chest','وجدتُ صندوقاً في المكتبة. المس قفله الذهبيّ.|In der Bibliothek steht eine Truhe. Tippe auf das goldene Schloss.|I found a chest in the library. Tap the golden lock.','بُنِيَ الإسلام على خمس. سنضيء معاً قوساً لكلّ ركن.|Der Islam hat fünf Säulen. Für jede bringen wir einen Bogen zum Leuchten.|Islam rests on five pillars. Let’s light one arch for each pillar.','lock'],
[2,pillars[0],'شهادتان وركن واحد. المس كلّ شهادة لتقرأ معناها.|Zwei Aussagen, eine Säule. Tippe auf beide, um ihre Bedeutung zu lesen.|Two statements, one pillar. Tap each to see what it means.','تجتمع الشهادتان في ركن واحد. أعبد الله وحده وأتّبع رسوله ﷺ.|Beide gehören zusammen. Ich bete nur Allah an und folge Seinem Gesandten ﷺ.|Both belong together. I worship Allah alone and follow His Messenger ﷺ.','read'],
[3,'مَن علّمني الصلاة؟|Von wem lerne ich zu beten?|Who taught me how to pray?','أيّ جملة تجمع معنى الشهادتين؟|Welcher Satz verbindet beide Aussagen?|Which sentence brings both parts together?','أصلّي لله وحده، وأتّبع في صلاتي النبيّ محمداً ﷺ.|Ich bete allein zu Allah, wie der Prophet Muhammad ﷺ es lehrte.|I pray to Allah alone as Prophet Muhammad ﷺ taught.',1,['أعرف اسم نبيّي فقط.|Ich kenne nur den Namen meines Propheten.|I only know my Prophet’s name.','أصلّي لله كما علّمني رسوله ﷺ.|Ich bete zu Allah, wie Sein Gesandter ﷺ es lehrte.|I pray to Allah as His Messenger ﷺ taught.'],'لمن أصلّي؟ ومَن علّمني كيف أصلّي؟|Zu wem bete ich? Wer zeigte mir, wie?|Whom do I worship? Who taught me how?'],
[20,pillars[1],'سمعتُ الأذان وأنا ألعب. المس ما أفرشه بعد الوضوء.|Beim Spielen höre ich den Gebetsruf. Was breite ich nach der Waschung aus? Tippe darauf.|I hear the call to prayer while playing. Tap what I spread out after washing for prayer.','أتوضأ وأستقبل القبلة وأصلّي في الوقت. أستطيع العودة إلى اللعب بعدها.|Ich wasche mich fürs Gebet, wende mich zur Kaaba und bete rechtzeitig. Danach spiele ich weiter.|I make wudu, face the Kaaba and pray on time. Then I can play again.','rug'],
[4,'يومٌ بخمس صلوات|Ein Tag mit fünf Gebeten|Five prayers in a day','ابدأ بالفجر. راقب السماء واختر الصلاة التالية.|Beginne mit Fadschr. Schau zum Himmel und wähle das nächste Gebet.|Start with Fajr. Watch the sky and choose the next prayer.','نحافظ على خمس صلوات في اليوم والليلة.|Wir beten fünfmal am Tag und in der Nacht.|We keep the five daily prayers.','times'],
[8,'بعد غروب الشمس|Nach Sonnenuntergang|After sunset','قال سامي «صلّيتُ المغرب. هل بقيت لي صلاة مفروضة اليوم؟»|Sami hat Maghrib gebetet. Welches Pflichtgebet fehlt ihm heute noch?|Sami prayed Maghrib. Which obligatory prayer is still to come tonight?','تبقى صلاة العشاء، ثمّ يبدأ يوم جديد بصلاة الفجر.|Es fehlt Ischā. Am nächsten Morgen beten wir Fadschr.|Isha comes next. The next morning we pray Fajr.',0,[prayers[4],prayers[0]],'الفجر يأتي في الصباح. فكّر في صلاة الليل.|Fadschr ist morgens. Denk an die Nacht.|Fajr comes in the morning. Think of nightfall.'],
[9,pillars[2],'قال أبي «وجبت الزكاة في مالي، وحسبتُ مقدارها». ماذا يفعل بها؟|Papa hat seine fällige Zakat berechnet. Was macht er damit?|Dad has worked out the zakat he owes. What should he do with it?','الزكاة حقّ واجب في المال بشروط، يُعطى لمستحقّيه، ومنهم الفقراء.|Zakat ist unter bestimmten Bedingungen Pflicht. Sie geht an Berechtigte, etwa an Arme.|Zakat is due when certain conditions are met. It goes to eligible people, including the poor.',1,['يشتري لي بها لعبة.|Er kauft mir ein Spielzeug.|Buy me a toy.','يعطيها لمَن يستحقّها.|Er gibt sie Berechtigten.|Give it to someone entitled to it.'],'لمن هذا الحقّ؟|Wem steht das Geld zu?|Who is entitled to that money?'],
[10,'ظرفٌ بأمانة|Ein Umschlag für eine Familie|A special envelope','أسرة مستحقّة تنتظرنا. المس الظرف لتسلّمه بهدوء.|Eine berechtigte Familie wartet. Tippe auf den Umschlag, um ihn diskret zu übergeben.|A family eligible for zakat is waiting. Tap the envelope to hand it over quietly.','سلّمنا الزكاة باحترام، وحفظنا خصوصية الأسرة.|Wir haben der Familie die Zakat überreicht und ihre Privatsphäre gewahrt.|We gave the family their zakat and respected their privacy.','give'],
[11,'من مصروفي|Von meinem Taschengeld|From my pocket money','تبرّعتُ طوعاً من مصروفي. هل كلّ عطاءٍ زكاة؟|Ich spende freiwillig Taschengeld. Ist jede Spende Zakat?|I freely give some pocket money. Is every donation zakat?','هذه صدقة تطوّع. أمّا الزكاة فلها شروط ومقدار ومستحقّون.|Das ist eine freiwillige Spende. Für Zakat gibt es Regeln zu Pflicht, Höhe und Empfängern.|This is voluntary charity. Zakat has rules about when, how much and to whom to give.',0,['هذه صدقة تطوّع.|Das ist eine freiwillige Spende.|This is voluntary charity.','كلّ هدية زكاة.|Jedes Geschenk ist Zakat.|Every gift is zakat.'],'تذكّر كيف حسب أبي زكاته.|Denk an Papas Berechnung.|Remember how Dad worked out his zakat.'],
[12,pillars[3],'تسحّرنا ونوينا الصيام لله. متى يبدأ الصوم؟|Wir haben vor, für Allah zu fasten, und essen Suhur. Wann beginnt das Fasten?|We intend to fast for Allah and eat suhoor. When does fasting start?','يبدأ الصوم بطلوع الفجر، قبل شروق الشمس.|Das Fasten beginnt mit der Morgendämmerung, vor Sonnenaufgang.|Fasting starts at dawn, before sunrise.',1,['عند شروق الشمس.|Bei Sonnenaufgang.|At sunrise.','عند طلوع الفجر.|Bei der Morgendämmerung.|At dawn.'],'يظهر ضوء الفجر قبل قرص الشمس.|Das erste Licht kommt vor der Sonne.|Dawn light appears before the sun rises.'],
[13,'من الفجر إلى الغروب|Von der Dämmerung bis zum Abend|From dawn to sunset','حرّك مؤشّر الوقت أو المس المحطات. متى يحين الإفطار؟|Bewege den Regler oder tippe die Bilder an. Wann ist Iftar?|Move the slider or tap the pictures. When is it time for iftar?','نصوم لله من طلوع الفجر إلى غروب الشمس، فنمتنع عن الطعام والشراب وسائر المفطّرات.|Für Allah verzichten wir von der Morgendämmerung bis Sonnenuntergang auf Essen, Trinken und alles, was das Fasten bricht.|For Allah we avoid food, drink and anything that breaks the fast from dawn until sunset.','sun'],
[15,'أحفظ لساني|Ruhig bleiben|Keeping calm','سخر طفل من رسمي وأنا صائم. ماذا أقول؟|Ein Kind lacht über mein Bild. Ich faste. Was sage ich?|Someone laughs at my drawing while I’m fasting. What do I say?','أحفظ لساني وأبتعد عن الشجار. الصوم يدرّبني على الصبر.|Ich achte auf meine Worte und meide Streit. Fasten übt Geduld.|I watch my words and avoid a fight. Fasting teaches patience.',0,['إنّي صائم. لن أتشاجر.|Ich faste. Ich streite nicht.|I’m fasting. I won’t argue.','سأسخر من رسمك أيضاً!|Ich lache auch über dein Bild!|I’ll laugh at your picture too!'],'تذكّر الصبر عند الغضب.|Denk an Geduld, wenn du wütend bist.|Remember patience when you feel angry.'],
[16,pillars[4],'جدّي يستعدّ للحجّ. إلى أين يسافر؟ اختر الصورة.|Opa bereitet sich auf den Hadsch vor. Wohin reist er? Wähle das Bild.|Grandpa is getting ready for Hajj. Where is he going? Choose a picture.','يحجّ المسلم إلى بيت الله الحرام في مكّة في وقت معلوم، ويؤدّي أعمالاً مخصوصة.|Beim Hadsch pilgern Muslime zu einer bestimmten Zeit zum Haus Allahs in Mekka und vollziehen die Riten.|Muslims make Hajj to the Sacred House in Makkah at a set time and perform specific rites.','place'],
[17,'مَن يجب عليه الحجّ؟|Wer muss pilgern?|Who must perform Hajj?','قال جدّي «الآن صرتُ أستطيع الحجّ». هل يجب الحجّ كلّ عام؟|Opa kann jetzt pilgern. Muss er jedes Jahr zum Hadsch?|Grandpa can now make the journey. Must he go every year?','يجب الحجّ مرّة في العمر على المسلم البالغ العاقل المستطيع.|Wer erwachsen, bei Verstand und dazu in der Lage ist, muss als Muslim einmal im Leben pilgern.|Hajj is required once in a lifetime for an adult Muslim of sound mind who is able to go.',1,['نعم، كلّ عام.|Ja, jedes Jahr.|Yes, every year.','مرّة في العمر لمن استطاع.|Einmal im Leben, wenn man kann.|Once in a lifetime for those able.'],'تذكّر شرط الاستطاعة. هل الحجّ مثل صوم كلّ رمضان؟|Ist der Hadsch jährlich wie das Fasten im Ramadan?|Is Hajj yearly like fasting in Ramadan?'],
[19,'صور من الحجّ|Bilder vom Hadsch|Pictures from Hajj','أرسل جدّي صوراً. المس كلّ صورة لتعرف المكان.|Opa hat Fotos geschickt. Tippe auf jedes Bild und erkunde den Ort.|Grandpa sent photos. Tap each to explore the place.','الطواف بالبيت والوقوف بعرفة من أعمال الحجّ. وهذه بعض مشاهد الرحلة.|Zum Hadsch gehören der Tawaf um die Kaaba und der Aufenthalt in Arafat. Das waren einige Eindrücke.|Circling the Kaaba and being at Arafat are part of Hajj. These are a few scenes from the journey.','tour'],
[21,'أزواج الصور|Bilderpaare|Picture pairs','اقلب بطاقتين وابحث عن صورتين متطابقتين لكلّ ركن.|Drehe zwei Karten um. Finde für jede Säule ein Paar.|Turn over two cards. Find a matching pair for each pillar.','وجدتَ الأزواج الخمسة. هل تعرف الركن الذي تدلّ عليه كلّ صورة؟|Alle fünf Paare sind da. Kennst du die Säulen dazu?|All five pairs found. Can you name the pillars they represent?','pairs'],
[21,'ذاكرة الأقواس|Das Bogenspiel|Arch challenge','أيّ ركن تصف الجملة؟ المس صورته.|Welche Säule passt zum Satz? Tippe auf das Bild.|Which pillar fits the clue? Tap its picture.','أضأتُ الأقواس الخمسة! أستطيع الآن أن أسمّي أركان الإسلام.|Alle fünf Bögen leuchten! Jetzt kann ich die fünf Säulen nennen.|All five arches shine! Now I can name the five pillars.','match'],
[22,'سرّ الأقواس الخمسة|Das Geheimnis der Bögen|The secret of the arches','سمِّ الأركان من ذاكرتك، ثمّ المس الأقواس لتراجعها.|Nenne die Säulen aus dem Gedächtnis. Tippe dann auf die Bögen zur Kontrolle.|Name the pillars from memory. Then tap the arches to check.','هذه أركان الإسلام الخمسة. أيّ ركن تستطيع أن تشرحه لأهلك اليوم؟|Das sind die fünf Säulen. Welche kannst du heute deiner Familie erklären?|These are the five pillars. Which one can you explain to your family today?','recap']
];
let active;
function open({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 if(!['ar','de','en'].includes(lang))lang='ar';
 const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)];
 const make=(p,tag,cls,label='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=label;p.append(el);return el};
 const button=(p,cls,label,fn)=>{const b=make(p,'button',cls,label);b.type='button';b.onclick=fn;return b};
 const sound=k=>window.HUDHUDSfx?.play(k,true);
 const d=active=make(document.body,'dialog','onlyOne pillarQuest');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(text));
 const head=make(d,'header','bar');button(head,'exit',t('الإسلام والإيمان|Zurück|Back'),()=>d.close());make(head,'strong','',t(text));
 const track=make(d,'div','track'),fill=make(track,'div','fill');
 const body=make(d,'div','lesson'),frame=make(body,'div','picture'),panel=make(body,'div','panel');
 const title=make(panel,'h2',''),hint=make(panel,'p','hint'),tools=make(panel,'div','tools'),note=make(panel,'p','note');
 note.setAttribute('aria-live','polite');title.tabIndex=-1;
 let i=0,passed=false;
 const next=button(panel,'forward','',()=>{
  if(!passed||!d.open)return;
  passed=false;
  if(i===scenes.length-1){window.HUDHUDProgress.mark('islamPillars');onComplete?.();d.close();return}
  i++;sound('page');render()
 });
 const arches=make(head,'span','arches');
 const lamps=pillars.map(s=>{const a=make(arches,'i','');a.title=t(s);return a});
 const ends=[2,5,8,11,14],files=['hall','time','give','fast','hajj','end'];
 function paint(el,n){
  el.style.backgroundImage='url("assets/pillars/'+files[n>>2]+'.webp")';
  el.style.backgroundPosition=(n%2?'100%':'0%')+' '+(n%4>=2?'100%':'0%');
  el.dataset.art=n
 }
 function light(){lamps.forEach((a,j)=>a.className=i>ends[j]||i===ends[j]&&passed?'on':'')}
 function render(){
  const [img,name,task,done,mode,opts,tip]=scenes[i];
  d.dataset.step=i;d.dataset.mode=mode;passed=false;next.hidden=true;light();
  fill.style.width=(100*i/scenes.length)+'%';d.scrollTop=0;title.textContent=t(name);hint.textContent=t(task);
  frame.replaceChildren();paint(frame,img);tools.replaceChildren();tools.className='tools';note.textContent='';note.className='note';title.focus({preventScroll:true});
  next.textContent=i===scenes.length-1?t('أنهي المرحلة|Abschließen|Finish'):t('أكمل|Weiter|Continue');
  function show(n){
   paint(frame,n);
   if(!matchMedia('(prefers-reduced-motion: reduce)').matches)frame.animate?.([{opacity:.55},{opacity:1}],{duration:280})
  }
  function msg(s){note.textContent=s?t(s):'';note.className=s?'note retry':'note'}
  function pass(n,keep=false){
   if(passed)return;
   passed=true;light();frame.replaceChildren();if(!keep){tools.replaceChildren();msg()}
   if(n!=null)show(n);hint.textContent=t(done);
   fill.style.width=(100*(i+1)/scenes.length)+'%';
   next.hidden=false;sound('page');d.scrollTop=0;
   if(!keep)next.focus({preventScroll:true})
  }
  function hit(x,y,w,h,fn,label=task){
   const b=button(frame,'find','',fn);b.setAttribute('aria-label',t(label));
   Object.assign(b.style,{left:x+'%',top:y+'%',width:w+'%',height:h+'%'})
  }
  function tile(p,n,s,fn){
   const b=button(p,'tile','',fn);b.setAttribute('aria-label',t(s));paint(b,n);return b
  }
  function row(){return make(tools,'div','tiles')}
  function choices(values,answer,ok,miss){
   const r=make(tools,'div','responses');
   values.forEach((s,j)=>button(r,'choice',t(s),()=>{if(j!==answer)return msg(miss);msg();r.remove();ok()}))
  }
  function explore(values,examples,pictures){
   const seen=new Set(),r=pictures?row():tools;
   values.forEach((s,j)=>{
    const choose=()=>{
     if(pictures)show(pictures[j]);msg(examples[j]);seen.add(j);b.setAttribute('aria-pressed','true');
     if(seen.size===values.length&&!passed)pass(null,true);else sound('tap')
    };
    const b=pictures?tile(r,pictures[j],s,choose):button(r,'ribbon',s,choose);
    if(!pictures){b.dir='rtl';b.lang='ar'}
    b.setAttribute('aria-pressed','false')
   })
  }
  if(typeof mode==='number')choices(opts,mode,()=>pass(),tip);
  if(mode==='lock')hit(53,58,43,43,()=>pass(1));
  if(mode==='read')explore(['أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللَّهُ','وَأَشْهَدُ أَنَّ مُحَمَّداً رَسُولُ اللَّهِ'],['الله وحده يستحقّ العبادة.|Nur Allah verdient Anbetung.|Only Allah deserves worship.','أشهد أنّ الله أرسل محمداً ﷺ إلينا، فأصدّقه وأتّبعه.|Ich bezeuge, dass Allah Muhammad ﷺ zu uns sandte. Ich glaube ihm und folge ihm.|I testify that Allah sent Muhammad ﷺ to us. I believe him and follow him.']);
  if(mode==='rug'){
   hit(17,61,32,49,()=>msg('أترك الكرة الآن وأبحث عن السجّادة.|Der Ball kann warten. Wo ist der Gebetsteppich?|The ball can wait. Where is the prayer mat?'),'الكرة|Ball|Ball');
   hit(45,76,23,30,()=>msg('أخلع حذائي. أين السجّادة؟|Ich ziehe meine Schuhe aus. Wo ist der Teppich?|I take off my shoes. Where is the mat?'),'الحذاء|Schuhe|Shoes');
   hit(81,43,37,41,()=>pass(3),'السجّادة|Gebetsteppich|Prayer mat')
  }
  if(mode==='times'){
   const clues=['ضوء الصباح قبل الشروق.|Erstes Licht vor Sonnenaufgang.|Dawn before sunrise.','مالت الشمس عن وسط السماء.|Die Sonne hat ihren Höchststand überschritten.|The sun has passed its highest point.','طالت الظلال بعد الظهر، ولم تغرب الشمس بعد.|Nach Dhuhr, vor Maghrib.|After Dhuhr, before Maghrib.','غربت الشمس الآن.|Die Sonne ist gerade untergegangen.|The sun has just set.','غاب الشفق وحلّ الليل.|Die Abenddämmerung ist vorbei.|Twilight has faded into night.'];
   let k=0;
   function step(){
    if(k===5){pass();make(tools,'div','phrase',prayers.map(t).join(' · '));return}
    const order=[[2,0,4],[1,3,0],[4,1,2],[0,3,2],[4,0,1]][k];
    show(4+k);if(k)hint.textContent=t(clues[k]);
    choices(order.map(j=>prayers[j]),order.indexOf(k),()=>{sound('tap');k++;step()},clues[k])
   }step()
  }
  if(mode==='give')hit(49,50,54,55,()=>pass(11));
  if(mode==='sun'){
   const captions=['الفجر، بدأ الصوم.|Morgendämmerung. Das Fasten beginnt.|Dawn. The fast begins.','النهار، ما زلنا صائمين.|Tag. Wir fasten noch.|Daytime. We are still fasting.','غربت الشمس، حان الإفطار.|Sonnenuntergang. Zeit für Iftar.|The sun has set. Time for iftar.'];
   const r=row(),slider=make(tools,'input','clock');slider.type='range';slider.min=0;slider.max=2;slider.step=1;slider.value=0;slider.setAttribute('aria-label',t(name));
   const cards=captions.map((s,j)=>tile(r,13+j,s,()=>select(j)));
   function select(j){slider.value=j;show(13+j);cards.forEach((b,k)=>b.setAttribute('aria-pressed',String(j===k)));msg(captions[j])}
   slider.oninput=()=>select(+slider.value);select(0);
   button(tools,'check',t('أفطر الآن|Jetzt das Fasten brechen|Break my fast now'),()=>+slider.value===2?pass(15):msg('لم تغرب الشمس بعد. حرّك المؤشّر.|Die Sonne ist noch nicht untergegangen. Bewege den Regler.|The sun has not set yet. Move the slider.'))
  }
  if(mode==='place'){
   const r=row();tile(r,5,'مسجد الحيّ|Moschee im Viertel|Local mosque',()=>msg('هذا مسجد حيّنا. ابحث عن الكعبة.|Das ist unsere Moschee. Suche die Kaaba.|That is our local mosque. Find the Kaaba.'));tile(r,17,'مكّة|Mekka|Makkah',()=>pass(17))
  }
  if(mode==='tour')explore(['الكعبة|Kaaba|Kaaba','عرفة|Arafat|Arafat','مِنى|Mina|Mina'],['مكّة. يطوف الحجّاج حول الكعبة.|Mekka. Die Pilger umrunden die Kaaba.|Makkah. Pilgrims circle the Kaaba.','عرفة. يقف الحجّاج بعرفة ويدعون الله. لا يلزم صعود الجبل.|In Arafat beten die Pilger zu Allah. Sie müssen den Berg nicht besteigen.|At Arafat pilgrims pray to Allah. They need not climb the hill.','مِنى. هذه خيام ينزل فيها الحجّاج.|Mina. Hier übernachten Pilger in Zelten.|Mina. Pilgrims stay in tents here.'],[17,18,19]);
  if(mode==='pairs'){
   const deck=[2,3,10,15,17,2,3,10,15,17];
   for(let j=deck.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[deck[k],deck[j]]=[deck[j],deck[k]]}
   let first=null,missed=[],pairs=0;
   const box=make(tools,'div','memory');
   deck.forEach((pic,k)=>{
    const label=pillars[[2,3,10,15,17].indexOf(pic)];
    const cover=()=>{b.className='backCard';b.style.backgroundImage='';b.setAttribute('aria-label',t('بطاقة مقلوبة|Verdeckte Karte|Hidden card')+' '+(k+1).toLocaleString(lang))};
    const b=button(box,'backCard','',()=>{
     if(first?.b===b||b.disabled)return;
     missed.forEach(fn=>fn());missed=[];msg();
     b.className='frontCard';paint(b,pic);b.setAttribute('aria-label',t(label));sound('tap');
     if(!first){first={b,pic,cover};return}
     if(first.pic!==pic){
      missed=[first.cover,cover];msg('تذكّر مكانهما، ثمّ المس بطاقة للمحاولة من جديد.|Merk dir die Bilder. Tippe für den nächsten Versuch auf eine Karte.|Remember both pictures. Tap a card to try again.')
     }else{
      first.b.disabled=b.disabled=true;msg(label);show(pic);pairs++;
      if(pairs===5)pass(22)
     }
     first=null
    });cover()
   })
  }
  if(mode==='match'){
   const clues=['أشهد أنّ الله وحده يستحقّ العبادة وأنّ محمداً رسول الله.|Nur Allah verdient Anbetung und Muhammad ist Sein Gesandter.|Only Allah deserves worship and Muhammad is His Messenger.','أؤدّيها خمس مرّات في اليوم والليلة.|Ich verrichte es fünfmal täglich.|I perform it five times a day.','حقّ في المال أؤدّيه لمستحقّيه.|Ich gebe den Berechtigten ihren Pflichtanteil am Vermögen.|I give those entitled their due share of wealth.','أمتنع عن المفطّرات من الفجر إلى الغروب لله.|Für Allah faste ich von der Morgendämmerung bis Sonnenuntergang.|I fast for Allah from dawn to sunset.','أقصد بيت الله وأقف بعرفة.|Ich reise zu Allahs Haus und verweile in Arafat.|I journey to the Sacred House and stand at Arafat.'];
   const order=[0,1,2,3,4];for(let j=4;j>0;j--){const k=Math.floor(Math.random()*(j+1));[order[j],order[k]]=[order[k],order[j]]}
   const r=row();let step=0;
   title.textContent=t('المس صورة الركن|Tippe auf das passende Bild|Tap the matching picture');const clue=()=>{hint.textContent=t(clues[order[step]]);hint.setAttribute('aria-live','polite')};clue();
   [2,3,10,15,17].forEach((n,j)=>{
    const b=tile(r,n,pillars[j],()=>{
     if(order[step]!==j){note.className='note retry';note.textContent=t(pillars[j])+' · '+t('جرّب صورة أخرى.|Versuch ein anderes Bild.|Try another picture.');return}
     sound('tap');b.disabled=true;show(n);note.textContent=t(pillars[j]);note.className='note retry';
     if(++step===5){title.textContent=t(name);pass(22)}else clue()
    })
   })
  }
  if(mode==='recap')hit(50,52,96,72,()=>{pass(23);make(tools,'div','phrase',pillars.map(t).join(' · '))})
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()});
 d.showModal();render()
}
window.HUDHUDPillars={open};
if(location.hash==='#pillars'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
