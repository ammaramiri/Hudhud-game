(()=>{
'use strict';
const cover=new URL('../assets/signs/cover.webp',document.currentScript.src).href;
let factory;function init(){
const {n,v}=window.HHMushafData,units=[],cards=[];
for(const line of ("#أقرأ الحركات|Vokalzeichen|Vowel signs\n80:1 1 عَ|الفتحة|Fatḥa|Fatḥah|"+window.HUDHUDPlayer.address("خط صغير فوق الحرف. افتح فمك قليلاً واقرأ عَ في أول عَبَسَ.","خط صغير فوق الحرف. افتحي فمك قليلاً واقرئي عَ في أول عَبَسَ.")+"|Ein Strich über dem Buchstaben. Sprich ein kurzes a am Anfang von ʿabasa.|A stroke above the letter. Hear a short a at the start of ʿabasa.\n112:1 1 قُ|الضمة|Ḍamma|Ḍammah|مثل واو صغيرة فوق الحرف. ضمّ شفتيك قليلاً مع القاف في قُلْ.|Ein kleines Wāw oben. Runde die Lippen für das kurze u in qul.|A tiny wāw above. Round your lips for the short u in qul.\n1:1 1 بِ|الكسرة|Kasra|Kasrah|"+window.HUDHUDPlayer.address("خط صغير تحت الباء. اسمع صوت «بِ» القصير في بداية البسملة.","خط صغير تحت الباء. اسمعي صوت «بِ» القصير في بداية البسملة.")+"|Ein Strich unter dem Bāʾ. Höre das kurze i in bismi.|A stroke below bāʾ. Hear short i at the start of bismi.\n112:1 1 لۡ|السكون|Sukūn|Sukūn|فوق اللام رأس خاء صغير بلا نقطة. قُلْ تنتهي بلام لا نضيف بعدها حركة.|Das kleine Zeichen über dem l bedeutet hier, dass nach l kein Vokal folgt.|The tiny curl above l means there is no vowel after the l in qul.\n108:3 1 نَّ|الشدّة|Schadda|Shaddah|أسنان صغيرة فوق النون. النون هنا نونان، الأولى ساكنة والثانية مفتوحة.|Das kleine Zeichen mit Zacken verdoppelt n. Erst ohne Vokal, dann mit a.|The small teeth above n double it. The first n has no vowel, the second has a.\n105:3 3 رً|تنوين الفتح|Fatḥatān|Double fatḥah|"+window.HUDHUDPlayer.address("فتحتان. في طَيْرًا أَبَابِيلَ اسمع نوناً عند الوصل. إذا وقفت على طيراً فتمدّ الألف حركتين.","فتحتان. في طَيْرًا أَبَابِيلَ اسمعي نوناً عند الوصل. إذا وقفت على طيراً فتمدّين الألف حركتين.")+"|Zwei Striche oben. Verbunden hörst du an. Beim Stopp auf ṭayran hörst du langes ā.|Two strokes above. Hear an when joining. When stopping on ṭayran say a long ā.\n112:1 4 دٌ|تنوين الضم|Ḍammatān|Double ḍammah|"+window.HUDHUDPlayer.address("تنوين فوق الدال. عند الوقف على أَحَدٌ تسكن الدال، فلا تسمع نون التنوين.","تنوين فوق الدال. عند الوقف على أَحَدٌ تسكن الدال، فلا تسمعين نون التنوين.")+"|Tanwīn über d. Beim Stopp auf aḥad hörst du kein abschließendes n.|Tanwīn above d. When stopping on aḥad, you hear no final n.\n103:2 4 رٍ|تنوين الكسر|Kasratān|Double kasrah|كسرتان تحت الراء. التنوين نون تُسمع عند الوصل وفق حكمها، وتسقط عند الوقف.|Zwei Striche unten. Das n folgt beim Verbinden den Leseregeln und entfällt beim Stopp.|Two strokes below. The n follows the recitation rules when joining and disappears at a stop.\n#أقف أم أصل؟|Anhalten oder weiterlesen?|Stop or continue?\n36:76 3 مـ|أقف للفصل بين المعنيين|Zum Trennen anhalten|Stop to separate meanings|"+window.HUDHUDPlayer.address("ميم صغيرة فوق آخر «قولهم». قف هنا حتى لا يلتبس كلامهم بما بعده. يسمّى الوقف اللازم.","ميم صغيرة فوق آخر «قولهم». قفي هنا حتى لا يلتبس كلامهم بما بعده. يسمّى الوقف اللازم.")+"|Das kleine Mīm am Ende von qawluhum markiert einen nötigen Halt. So bleiben die Aussagen getrennt.|The small mīm at the end of qawluhum marks a necessary stop. Keep the two statements separate.\n50:1 1 ج|يجوز الوجهان بالتساوي|Beides gleich gut|Either is equally good|الجيم الصغيرة تعني الوقف الجائز. يمكنك أن تقف أو تواصل دون ترجيح.|Das kleine Dschīm lässt dir die Wahl. Anhalten und Weiterlesen sind gleichwertig.|The small jīm gives you a choice. Neither stopping nor continuing is preferred.\n37:9 1 صلى|الوصل أولى|Weiterlesen ist besser|Better to continue|"+window.HUDHUDPlayer.address("اقرأها كتذكير بكلمة صِلْ. يَحسن أن تتابع، ويجوز أن تقف.","اقرئيها كتذكير بكلمة صِلْ. يَحسن أن تتابعي، ويجوز أن تقفي.")+"|Das Zeichen empfiehlt Weiterlesen. Ein Halt ist auch möglich.|Continuing is preferred. Stopping is also allowed.\n3:163 4 قلى|الوقف أولى|Anhalten ist besser|Better to stop|"+window.HUDHUDPlayer.address("تذكّر القاف في قِفْ. الوقف هنا أفضل، والوصل جائز.","تذكّري القاف في قِفْ. الوقف هنا أفضل، والوصل جائز.")+"|Das Qāf erinnert an qif. Ein Halt ist besser, Weiterlesen ist möglich.|The qāf recalls qif. Stopping is preferred, continuing is allowed.\n0:0 0 لا|لا أتعمد الوقف هنا|Nicht absichtlich anhalten|Avoid a deliberate stop|"+window.HUDHUDPlayer.address("هذه علامة فوق السطر في بعض الطبعات. إذا انقطع نفسك فقف وابدأ من موضع يستقيم به المعنى. لا تخلطها بكلمة «لا» في الآية.","هذه علامة فوق السطر في بعض الطبعات. إذا انقطع نفسك فقفي وابدئي من موضع يستقيم به المعنى. لا تخلطيها بكلمة «لا» في الآية.")+"|In manchen Ausgaben steht dies über der Zeile. Wenn du Luft brauchst, halte und beginne an einer sinnvollen Stelle neu. Verwechsle es nicht mit dem Wort lā.|Some editions put this above the line. If you need breath, pause and restart where the meaning is clear. It is different from the word lā.\n#وقفان وسكتة|Zwei Stellen und eine Pause|Paired stops and sakt\n2:2 4-5 ۛ|وقف التعانق|Paarzeichen|Paired stops|"+window.HUDHUDPlayer.address("ثلاث نقاط هنا وثلاث هناك. لك الوقف على واحدة منهما أو وصلهما معاً. إذا وقفت على الأولى فصِل الثانية.","ثلاث نقاط هنا وثلاث هناك. لك الوقف على واحدة منهما أو وصلهما معاً. إذا وقفت على الأولى فصِلي الثانية.")+"|Zwei Gruppen mit je drei Punkten. Halte an einer oder lies über beide hinweg. Halte nicht an beiden.|Two sets of three dots. Stop at one or pass both. If you stop at the first, continue past the second.\n75:27 2 س|سكت بلا تنفّس|Kurze Pause ohne Atemzug|Brief break without breath|"+window.HUDHUDPlayer.address("سين صغيرة فوق النون. اقطع الصوت لحظة دون أخذ نفس، ثم اقرأ رَاقٍ. لا تدمج النون في الراء.","سين صغيرة فوق النون. اقطعي الصوت لحظة دون أخذ نفس، ثم اقرئي رَاقٍ. لا تدمجي النون في الراء.")+"|Ein kleines Sīn über n. Unterbrich kurz ohne Einatmen und sprich dann rāq. Das n bleibt hörbar.|A small sīn over n. Break briefly without breathing in, then say rāq. Keep the n clear.\n83:14 2 لۡۜ|سكت على اللام|Sakt nach Lām|Sakt on lām|"+window.HUDHUDPlayer.address("بعد بَلْ نسكت قليلاً بلا تنفّس، ثم نبدأ رَانَ. هل سمعتَ اللام منفصلة عن الراء؟","بعد بَلْ نسكت قليلاً بلا تنفّس، ثم نبدأ رَانَ. هل سمعتِ اللام منفصلة عن الراء؟")+"|Nach bal kurz ohne Einatmen unterbrechen. Höre das l getrennt vom r in rāna.|Pause briefly after bal without breathing in. Hear the l separately from r in rāna.\n#الحروف الصغيرة|Kleine Buchstaben|Small letters\n1:4 1 مَٰ|الألف الخنجرية|Kleines Alif|Dagger alif|"+window.HUDHUDPlayer.address("الخط القائم الصغير فوق الميم ألف تُقرأ. اسمع طول الصوت في مَٰلِكِ.","الخط القائم الصغير فوق الميم ألف تُقرأ. اسمعي طول الصوت في مَٰلِكِ.")+"|Der kleine senkrechte Strich ist ein gesprochenes Alif. Höre das lange ā.|The tiny upright stroke is a pronounced alif. Listen for long ā.\n101:9 1 هُۥ|الواو الصغيرة|Kleines Wāw|Small wāw|عند وصل فَأُمُّهُ بما بعدها نصل الهاء بواو مدّية حركتين. إذا وقفنا على الهاء سقطت الصلة.|Beim Verbinden hörst du nach hu ein langes ū für zwei Schläge. Beim Stopp entfällt es.|When joining, the hāʾ has a long ū for two beats. The link drops at a stop.\n80:35 1 هِۦ|الياء الصغيرة|Kleines Yāʾ|Small yāʾ|"+window.HUDHUDPlayer.address("بعد هاء أُمِّهِ ياء صغيرة. عند الوصل اسمع صوت الياء حركتين. لا نمدّها عند الوقف على الهاء.","بعد هاء أُمِّهِ ياء صغيرة. عند الوصل اسمعي صوت الياء حركتين. لا نمدّها عند الوقف على الهاء.")+"|Nach hi steht ein kleines Yāʾ. Verbunden hörst du ī für zwei Schläge. Beim Stopp entfällt es.|Small yāʾ follows hi. When joining, hear ī for two beats. The link drops at a stop.\n1:2 1 ٱ|همزة الوصل|Verbindungs-Hamza|Joining hamzah|فوق الألف رأس صاد صغير. عند البدء بالحمد نلفظ الهمزة مفتوحة. تسقط عند وصلها بما قبلها.|Ein kleiner Ṣād-Kopf auf dem Alif. Beginne al-ḥamdu mit a. Beim Anschließen entfällt die Hamza.|A small ṣād head on alif. Start al-ḥamdu with a. The hamzah drops when joined to a preceding word.\n108:1 2 أَ|همزة القطع|Feste Hamza|Permanent hamzah|"+window.HUDHUDPlayer.address("تظهر الهمزة فوق الألف هنا. اسمعها في أَعْطَيْنَاكَ حتى عند وصلها بإِنَّا.","تظهر الهمزة فوق الألف هنا. اسمعيها في أَعْطَيْنَاكَ حتى عند وصلها بإِنَّا.")+"|Diese Hamza hörst du auch, wenn du nach innā weiterliest.|You hear this hamzah even when joining from innā.\n26:115 2 ا۠|الصفر المستطيل|Längliche Null|Upright oval|فوق الألف الأخيرة في أَنَا. عند وصلها بإلّا لا نمدّ الألف. عند الوقف نُثبتها.|Über dem letzten Alif von anā. Beim Verbinden entfällt das lange ā. Beim Stopp bleibt es.|Above the last alif of anā. Drop the long ā when joining and keep it when stopping.\n2:6 3 اْ|الصفر المستدير|Runde Null|Round zero|"+window.HUDHUDPlayer.address("الدائرة فوق الألف بعد واو الجماعة في كَفَرُوا. هذه الألف لا تُنطق عند الوصل ولا الوقف. قارنها بالسكون في قُلْ.","الدائرة فوق الألف بعد واو الجماعة في كَفَرُوا. هذه الألف لا تُنطق عند الوصل ولا الوقف. قارنيها بالسكون في قُلْ.")+"|Der Kreis über dem letzten Alif in kafarū zeigt ein stummes Alif, auch beim Stopp. Vergleiche mit dem Sukūn in qul.|The circle marks the silent final alif in kafarū. It stays silent even at a stop. Compare with the sukūn in qul.\n#علامات في الصفحة|Zeichen auf der Seite|Page symbols\n110:1 2 آ|علامة المدّ|Madd-Zeichen|Madd sign|موجة صغيرة فوق الألف في جَاءَ. هنا الهمزة في الكلمة نفسها. نمدّ عند الوصل أربعاً أو خمساً في طريق الشاطبية. للمدود الأخرى مقادير مختلفة.|Die Welle steht über ā. Hier folgt Hamza im selben Wort. Verbunden vier oder fünf Schläge. Andere Fälle haben andere Längen.|The wave is above ā. Here hamzah follows in the same word. When joining use four or five beats. Other cases differ.\n81:9 2 نۢ|ميم الإقلاب|Mīm der Umwandlung|Mīm of iqlāb|هذه الميم فوق النون قبل الباء داخل الكلمة. نُخفي ميماً مع غنة حركتين ونواصل. ميم الوقف تأتي في نهاية كلمة للفصل.|Kleines Mīm über n vor b. Lies ein verborgenes m mit zwei Schlägen Nasenklang. Das Stopp-Mīm trennt Aussagen.|Small mīm over n before b. Read a concealed m with two nasal beats. The stop mīm separates statements.\n96:19 5 ۩|سجدة التلاوة|Niederwerfung|Recitation prostration|"+window.HUDHUDPlayer.address("الرسم عند نهاية الآية ينبهك إلى موضع سجود التلاوة. انظر أيضاً إلى الخط فوق كلمة وَاسْجُدْ. لا تنطق الرمز.","الرسم عند نهاية الآية ينبهك إلى موضع سجود التلاوة. انظري أيضاً إلى الخط فوق كلمة وَاسْجُدْ. لا تنطقي الرمز.")+"|Das Symbol am Versende weist auf eine Niederwerfung hin. Beachte auch die Linie über wa-sjud. Lies das Symbol nicht mit.|The end symbol marks a place of recitation prostration. Notice the line above wa-sjud too. Do not read the symbol aloud.\n70:19 1 ۞|علامة ربع الحزب|Viertelzeichen|Quarter marker|نجمة التقسيم تدلّ على بداية ربع من أرباع الحزب. تساعدني في تنظيم قراءتي، ولا تُنطق.|Der Stern zeigt einen Viertelabschnitt des Ḥizb. Er hilft beim Einteilen und wird nicht gesprochen.|The star marks a quarter division of a ḥizb. Use it to plan reading. It is silent.\n78:1 1 ٣٠|رقم الجزء|Nummer des Dschuzʾ|Juz number|المصحف ثلاثون جزءاً. يبدأ الجزء الثلاثون بسورة النبأ. رقم الجزء يدلّني على مكان القراءة، ولا أقرؤه مع الآية.|Der Koran hat 30 Teile. Teil 30 beginnt mit an-Nabaʾ. Die Zahl dient der Orientierung.|The Quran has 30 parts. Part 30 begins with an-Nabaʾ. The number guides you and is not recited.\n78:1 1 ٦٠|عدد الأحزاب|Anzahl der Ḥizb|Total ḥizb divisions|كل جزء حزبان، وكل حزب أربعة أرباع. في المصحف ستّون حزباً. يبدأ الجزء الثلاثون بالحزب التاسع والخمسين.|Jeder Teil hat zwei Ḥizb mit je vier Vierteln. Insgesamt 60. Teil 30 beginnt mit Ḥizb 59.|Each part has two ḥizbs of four quarters each. There are 60 in all. Part 30 starts with ḥizb 59.\n112:3 4 ٣|رقم الآية|Versnummer|Verse number|الرقم بعد يُولَدْ يخبرني أن الآية الثالثة انتهت. لا أنطقه. رقم الصفحة شيء آخر.|Die Zahl nach yūlad zeigt das Ende von Vers drei. Lies sie nicht mit. Die Seitenzahl ist etwas anderes.|The number after yūlad marks the end of verse three. Do not read it aloud. The page number is separate.\n#أبحث في المصحف|Im Koran suchen|Find it in the Quran\n2:5 5 ۖ|الوصل أولى|Weiterlesen ist besser|Better to continue|فوق آخر رَبِّهِم علامة صِلى. الوصل أفضل، ويجوز الوقف.|Über rabbihim steht Ṣilā. Weiterlesen wird empfohlen.|Ṣilā above rabbihim recommends continuing.\n3:34 4 ۗ|الوقف أولى|Anhalten ist besser|Better to stop|"+window.HUDHUDPlayer.address("عند بَعْضٍ الثانية قلى. قف إن شئت، فالوقف أفضل.","عند بَعْضٍ الثانية قلى. قفي إن شئت، فالوقف أفضل.")+"|Beim zweiten baʿḍ steht Qilā. Der Halt ist besser.|Qilā at the second baʿḍ favours stopping.\n54:6 2 ۘ|الوقف اللازم|Nötiger Halt|Necessary stop|الميم الصغيرة بعد عَنْهُمْ تدعونا للوقف حتى يتضح المعنى.|Das Mīm nach ʿanhum trennt die Aussagen.|The mīm after ʿanhum separates the statements.\n104:4 2 ۢ|ميم الإقلاب|Mīm der Umwandlung|Mīm of iqlāb|هذه الميم فوق نون قبل الباء. نواصل مع غنة.|Kleines Mīm vor b. Mit Nasenklang weiterlesen.|Small mīm before b. Continue with ghunnah.\n109:4 2 ۠|الصفر المستطيل|Längliche Null|Upright oval|فوق ألف أَنَا. تسقط هذه الألف وصلاً وتثبت وقفاً.|Über anā. Das letzte Alif bleibt nur beim Halt.|The final alif of anā is heard only at a stop.\n97:1 1 ٓ|علامة المدّ|Madd-Zeichen|Madd sign|الموجة في إِنَّا، وبعدها همزة في أول الكلمة التالية.|Die Welle in innā steht vor der Hamza des nächsten Wortes.|The wave in innā precedes hamzah in the next word.\n53:62 3 ۩|علامة السجدة|Zeichen der Niederwerfung|Prostration sign|وجدت علامة السجدة في آخر سورة النجم.|Das Zeichen steht am Ende von an-Naǧm.|The sign comes at the end of an-Najm.\n2:2 4-5 ۛ|موضعا التعانق|Beide Paarzeichen|Both paired stops|رَيْبَ وفِيهِ. نحدّد الموضعين، لكننا لا نقف عليهما معاً.|Markiere beide Stellen. Halte jedoch nicht an beiden.|Find both locations, but do not stop at both.\n").trim().split('\n')){
 if(line[0]==='#'){units.push({name:line.slice(1),rows:[]});continue}
 const [key,...text]=line.split('|'),[ref,span,...letters]=key.split(' '),[s,a]=ref.split(':').map(Number),[lo,hi=lo]=span.split('-').map(Number);
 const row={s,a,lo,hi,letters:letters.join(' '),words:s?v[n[s-1][2]+a-1][2].split(' '):[],title:text.slice(0,3).join('|'),desc:text.slice(3).join('|'),i:cards.length};
 units.at(-1).rows.push(row);cards.push(row)
}
const shuffle=items=>{const out=items.slice();for(let i=out.length-1;i;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out};
let live=false;
function present({lang='ar',onClose,onComplete}={}){
 if(live)return;live=true;
 const t=x=>x.split('|')[{ar:0,de:1,en:2}[lang]??0],num=x=>String(x).replace(/\d/g,c=>lang==='ar'?'٠١٢٣٤٥٦٧٨٩'[c]:c);
 const E=(p,k,c='',txt='')=>{const e=document.createElement(k);e.className=c;e.textContent=txt;p.append(e);return e};
 const B=(p,l,f,c='')=>{const b=E(p,'button',c,l);b.type='button';b.onclick=f;return b};
 const ar=(p,c,x)=>{const a=E(p,'div',c,x);a.lang='ar';a.dir='rtl';return a};
 const d=E(document.body,'dialog','tj56 signs58');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';
 const title=t('ألاحظ علامات التلاوة|Ich entdecke Rezitationszeichen|Recitation signs');d.setAttribute('aria-label',title);
 const head=E(d,'header'),back=B(head,t('خروج|Zurück|Exit'),()=>d.close()),banner=E(head,'strong','',title);
 const progress=E(head,'bdi'),body=E(d,'div','tjBody');
 const session='hh-signs-hafs58',audio=new Audio();
 let viewed=new Set(),answered=new Set(),won=new Set(),u=0,k=0,mode='menu',quiz=[],round=0,generation=0,url,repeat=0,source=null,db;
 try{const state=JSON.parse(localStorage.getItem(session));if(state?.version===1){viewed=new Set(state.v.filter(i=>cards[i]));answered=new Set((state.a||state.v).filter(i=>cards[i]));won=new Set(state.w.filter(i=>units[i]))}}catch{}
 function persist(){try{localStorage.setItem(session,JSON.stringify({version:1,v:[...viewed],a:[...answered],w:[...won]}))}catch{}}
 function stop(){generation++;audio.onended=audio.onerror=audio.onplaying=null;audio.pause();audio.removeAttribute('src');audio.load();if(url)URL.revokeObjectURL(url);url=source=null}
 d.onclose=()=>{stop();db?.close();live=false;d.remove();onClose?.()};
 d.oncancel=e=>{if(mode!=='menu'){e.preventDefault();menu()}};
 d.showModal();
 function reset(m){
  stop();mode=m;body.replaceChildren();body.scrollTop=0;body.className='tjBody '+m;
  back.textContent=m==='menu'?t('خروج|Zurück|Exit'):t('الدروس|Übersicht|Lessons');
  back.onclick=m==='menu'?()=>d.close():menu;banner.textContent=m==='menu'?title:t(units[u].name);
  progress.textContent=num(won.size)+' / '+num(units.length);
 }
 function verse(p,r,show){
  const block=ar(p,'verse56','');r.words.forEach((w,i)=>{E(block,show&&i+1>=r.lo&&i+1<=r.hi?'mark':'span','',w);block.append(' ')});
  requestAnimationFrame(()=>{const mark=block.querySelector('mark');if(mark&&block.isConnected&&block.scrollHeight>block.clientHeight)block.scrollTop=mark.getBoundingClientRect().top-block.getBoundingClientRect().top+block.scrollTop-block.clientHeight/3});
  E(p,'small','ref56',(lang==='ar'?n[r.s-1][0]:n[r.s-1][1])+' · '+num(r.a));
 }
 function local(r){
  return new Promise(resolve=>{
   try{
    const req=indexedDB.open('hud-hud-mushaf55',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('surahs');
    req.onerror=req.onblocked=()=>resolve();
    req.onsuccess=()=>{const b=req.result;if(!d.open){b.close();resolve();return}
     db?.close();db=b;const q=b.transaction('surahs').objectStore('surahs').get('0-'+r.s);
     q.onsuccess=()=>resolve(q.result?.clips[r.a-1]);q.onerror=()=>resolve()
    }
   }catch{resolve()}
  })
 }
 function listen(p,r){
  const row=E(p,'div','row56'),play=B(row,'',()=>toggle(1),'play56'),again=B(row,t((window.HUDHUDPlayer.address("كرّر ٣ مرات","كرّري ٣ مرات")+"|3-mal|Repeat 3×")),()=>toggle(3),'again56');
  const status=E(p,'small','status56');status.setAttribute('role','status');
  function label(){play.textContent=t((window.HUDHUDPlayer.address("استمع للآية","استمعي للآية")+"|Vers hören|Hear verse"));status.textContent=t('الحصري|Al-Husary|Al-Husary')}
  label();
  async function toggle(times){
   if(source&&!audio.paused&&times===1){audio.pause();play.textContent=t((window.HUDHUDPlayer.address("تابع","تابعي")+"|Weiter|Resume"));return}
   if(source&&audio.paused&&times===1){audio.play().catch(()=>error(generation));return}
   stop();const g=generation;repeat=times;
   status.textContent=t('جارٍ التحميل…|Lädt…|Loading…');
   let blob=await local(r);if(g!==generation)return;
   const pad=x=>String(x).padStart(3,'0');
   source=blob?(url=URL.createObjectURL(blob)):'https://everyayah.com/data/Husary_64kbps/'+pad(r.s)+pad(r.a)+'.mp3';
   audio.onplaying=()=>{play.textContent=t((window.HUDHUDPlayer.address("توقّف","توقّفي")+"|Pause|Pause"));status.textContent=t('الحصري|Al-Husary|Al-Husary')+' · '+num(times-repeat+1)+' / '+num(times)};
   audio.onerror=()=>error(g);audio.onended=()=>{if(--repeat){audio.currentTime=0;audio.play().catch(()=>error(g))}else{stop();label()}};
   audio.src=source;audio.play().catch(()=>error(g))
  }
  function error(g){if(g===generation){stop();label();status.textContent=t((window.HUDHUDPlayer.address("راجع الاتصال أو نزّل السورة بصوت الحصري من المصحف.","راجعي الاتصال أو نزّلي السورة بصوت الحصري من المصحف.")+"|Verbindung prüfen oder Sure mit Al-Husary herunterladen.|Check connection or download this surah with Al-Husary in the reader."))}}
 }
 const pageOf=id=>pages.findIndex(x=>x>id)-1,pages=window.HHMushafData.p;
 const vid=r=>n[r.s-1][2]+r.a-1;
 const syms=['عَ','قُ','بِ','لۡ','نَّ','رً','دٌ','رٍ','مـ','ج','صلى','قلى','لا','∴   ∴','س','لۡۜ','مَٰ','هُۥ','هِۦ','ٱ','أَ','ا۠','اْ','آ','نۢ','۩','۞','٣٠','٦٠','٣'];
 function menu(){
  reset('menu');
  const intro=E(body,'div','tjIntro'),image=E(intro,'img');image.src=cover;image.alt='';
  const desc=E(intro,'div');E(desc,'small','',t('مصحف هدهد • حفص عن عاصم|Ḥafṣ nach ʿĀṣim|Ḥafṣ from ʿĀṣim'));
  E(desc,'h2','',t('ما هذه العلامة؟|Was bedeutet das Zeichen?|What does this sign mean?'));
  E(desc,'p','',t((window.HUDHUDPlayer.address("كبّر الكلمة، واستمع إلى الآية. ثم جرّب أن تجد العلامة بنفسك.","كبّري الكلمة، واستمعي إلى الآية. ثم جرّبي أن تجدي العلامة بنفسك.")+"|Vergrößere das Wort und höre den Vers. Finde dann das Zeichen selbst.|Enlarge the word and listen to the verse. Then find the sign yourself.")));
  B(desc,t(viewed.size?(window.HUDHUDPlayer.address("تابع","تابعي")+"|Weiter|Continue"):(window.HUDHUDPlayer.address("ابدأ","ابدئي")+"|Start|Start")),()=>enter(Math.max(0,units.findIndex((a,i)=>!won.has(i)))),'main56');
  const list=E(body,'div','units56');
  units.forEach((unit,i)=>{
   const b=B(list,'',()=>enter(i),'tile56');E(b,'b','',won.has(i)?'✓':num(i+1));
   const text=E(b,'div');E(text,'strong','',t(unit.name));const done=unit.rows.filter(r=>viewed.has(r.i)).length;
   E(text,'small','',num(done)+' / '+num(unit.rows.length)+' · '+t('تمارين|Übungen|Activities'));
   const meter=E(text,'progress');meter.max=unit.rows.length;meter.value=done;
  });
  E(body,'small','credits56',t('قد تختلف العلامات بين الطبعات. التلاوة للحصري.|Zeichen können je nach Ausgabe abweichen. Al-Husary.|Signs may vary by edition. Al-Husary.')+' · Quran Foundation / Every Ayah')
 }
 function enter(i){u=i;const unread=units[i].rows.findIndex(x=>!viewed.has(x.i));k=Math.max(0,unread);if(i===5||(unread<0&&!won.has(i)))startQuiz();else learn()}
 function learn(){
  reset('study');const rows=units[u].rows,r=rows[k];
  const tabs=E(body,'div','tabs56');
  rows.forEach((item,i)=>{const b=B(tabs,syms[item.i],()=>{k=i;learn()},i===k?'chosen56':'');b.lang='ar';b.dir='rtl';b.setAttribute('aria-label',t(item.title));b.setAttribute('aria-pressed',String(i===k))});
  const grid=E(body,'div','grid56'),left=E(grid,'div','example56'),right=E(grid,'div','teach56');
  if(r.s){
   verse(left,r,true);
   const detail=B(left,'',()=>{detail.classList.toggle('big58');detail.setAttribute('aria-pressed',String(detail.classList.contains('big58')))},'focus58');
   detail.dir='rtl';detail.lang='ar';detail.textContent=r.i===29?'﴿٣﴾':r.i>=27?syms[r.i]:r.words.slice(r.lo-1,r.hi).join(' ');
   detail.setAttribute('aria-label',t((window.HUDHUDPlayer.address("كبّر أو صغّر","كبّري أو صغّري")+"|Größe ändern|Toggle zoom")));
   E(left,'small','',t((window.HUDHUDPlayer.address("المس للتكبير","المسي للتكبير")+"|Zum Vergrößern antippen|Tap to zoom")));
   listen(left,r)
  }else{
   ar(left,'alone58','لا');E(left,'strong','',t('رمز للمقارنة فقط|Nur zum Vergleich|For comparison only'));
   E(left,'p','',t((window.HUDHUDPlayer.address("لن تجد هذه العلامة في نص مصحف هدهد.","لن تجدي هذه العلامة في نص مصحف هدهد.")+"|Dieses Zeichen fehlt in unserer Textausgabe.|This sign is absent in our text edition.")))
  }
  E(right,'small','',num(k+1)+' / '+num(rows.length));
  E(right,'h2','',t(r.title));E(right,'p','',t(r.desc));
  if(r.i===13){
   E(right,'strong','',t((window.HUDHUDPlayer.address("جرّب اختيار موضع الوقف","جرّبي اختيار موضع الوقف")+"|Wähle eine Haltestelle|Choose where to pause")));
   const box=E(right,'div','row56 pair58');box.dir='rtl';
   const hint=E(right,'small','');hint.setAttribute('role','status');
   let picked=-1;
   [r.words[3],r.words[4],t('أصل الموضعين|Weiterlesen|Continue through both')].forEach((label,i)=>{
    const btn=B(box,label,()=>{
     const both=picked>=0&&picked<2&&i<2&&picked!==i;
     if(both){
      hint.textContent=t((window.HUDHUDPlayer.address("لا نقف على الاثنين. اختر الوصل لتبدأ من جديد.","لا نقف على الاثنين. اختاري الوصل لتبدئي من جديد.")+"|Nicht zweimal anhalten. Wähle Weiterlesen für einen neuen Versuch.|Do not pause at both. Choose Continue through both to reset."));return
     }
     picked=i;
     [...box.children].forEach((el,j)=>el.setAttribute('aria-pressed',String(j===i)));
     hint.textContent=t([(window.HUDHUDPlayer.address("وقفتَ عند رَيْبَ. صِلْ فِيهِ بما بعدها.","وقفتِ عند رَيْبَ. صِلي فِيهِ بما بعدها.")+"|Nach رَيْبَ anhalten, nach فِيهِ weiterlesen.|Pause after رَيْبَ and continue through فِيهِ."),(window.HUDHUDPlayer.address("صِلْ رَيْبَ بما بعدها، ثم قف عند فِيهِ.","صِلي رَيْبَ بما بعدها، ثم قفي عند فِيهِ.")+"|Lies über رَيْبَ hinweg und halte nach فِيهِ an.|Continue through رَيْبَ and pause after فِيهِ."),(window.HUDHUDPlayer.address("يجوز وصلهما. جرّب الآن الوقف عند أحدهما.","يجوز وصلهما. جرّبي الآن الوقف عند أحدهما.")+"|Beides verbinden geht auch. Probiere jetzt eine Pause.|You can read through both. Now try pausing once.")][i])
    });
    if(i<2){btn.lang='ar';btn.dir='rtl'}
    btn.setAttribute('aria-pressed','false')
   })
  }
  const controls=E(right,'div','row56');
  if(k)B(controls,t('السابق|Zurück|Back'),()=>{k--;learn()});
  B(controls,t(k===rows.length-1?'اختبرني|Zum Test|Test me':'التالي|Weiter|Next'),()=>{viewed.add(rows[k].i);persist();if(k<rows.length-1){k++;learn()}else startQuiz()},'main56');
  if(k<rows.length-1)B(right,t('إلى الاختبار|Direkt zum Test|Skip to quiz'),startQuiz,'plain56')
 }
 function startQuiz(){
  const rows=units[u].rows,openRows=rows.filter(q=>!answered.has(q.i));
  quiz=shuffle(!won.has(u)&&openRows.length?openRows:rows);round=0;ask()
 }
 function ask(){
  reset('quiz');const r=quiz[round],grid=E(body,'div','grid56'),left=E(grid,'div','example56'),right=E(grid,'div','teach56');
  E(right,'small','',num(round+1)+' / '+num(quiz.length));
  let locked=false,tries=0;
  const question=E(right,'h2'),choices=E(right,'div','choice56'),feedback=E(right,'p','feedback56');feedback.setAttribute('role','status');
  function correct(){
   if(locked)return;locked=true;viewed.add(r.i);answered.add(r.i);persist();
   feedback.textContent=t('صحيح. |Richtig. |Correct. ')+t(r.desc);
   const next=B(right,t(round+1===quiz.length?'أتمّ التدريب|Abschließen|Finish practice':'السؤال التالي|Weiter|Next question'),()=>{if(++round<quiz.length)ask();else finish()},'main56');next.scrollIntoView({block:'nearest'})
  }
  function wrong(){
   feedback.textContent=++tries>=2?t(r.desc):t((window.HUDHUDPlayer.address("جرّب ثانية. انتبه إلى مكان العلامة وشكلها.","جرّبي ثانية. انتبهي إلى مكان العلامة وشكلها.")+"|Schau noch einmal auf Form und Stelle.|Try again. Check the shape and position."));
  }
  function answers(labels){
   shuffle(labels.map((label,j)=>({label,j}))).forEach(({label,j})=>{
    const b=B(choices,t(label),()=>{if(locked)return;if(j===0){b.classList.add('correct56');correct()}else wrong();b.disabled=true})
   })
  }
  if(u===5){
   grid.classList.add('hunt58');const id=vid(r),pg=pageOf(id);
   question.textContent=t((window.HUDHUDPlayer.address("ابحث عن","ابحثي عن")+"|Suche|Find"))+' '+t(r.title);
   E(right,'p','task58',t(r.lo===r.hi?(window.HUDHUDPlayer.address("المس الكلمة التي تحمل العلامة في الآية المحددة.","المسي الكلمة التي تحمل العلامة في الآية المحددة.")+"|Tippe im markierten Vers auf das Wort mit dem Zeichen.|Tap the word with this sign in the indicated verse."):(window.HUDHUDPlayer.address("المس الكلمتين اللتين تحملان النقط الثلاث.","المسي الكلمتين اللتين تحملان النقط الثلاث.")+"|Tippe auf beide Wörter mit den drei Punkten.|Tap both words with three dots.")));
   E(left,'strong','',t('صفحة|Seite|Page')+' '+num(pg)+' · '+(lang==='ar'?n[r.s-1][0]:n[r.s-1][1])+' · '+num(r.a));
   const paper=ar(left,'paper58','');let target,hits=0;
   for(let j=pages[pg];j<pages[pg+1];j++){
    const [s,a,words]=v[j];
    if(a===1){E(paper,'div','heading58','سورة '+n[s-1][0]);if(s!==1&&s!==9)E(paper,'div','',v[1][2])}
    if(j!==id)paper.append(words);
    else{
     target=E(paper,'span','target58');
     words.split(' ').forEach((word,index)=>{
      const b=B(target,word,()=>{
       if(locked||b.disabled)return;
       if(index+1>=r.lo&&index+1<=r.hi){b.disabled=true;b.classList.add('hit58');if(++hits===r.hi-r.lo+1)correct();else feedback.textContent=t('بقيت واحدة|Noch eine|One more')}
       else{wrong();if(tries>=2)target.children[r.lo-1].classList.add('help58')}
      });b.lang='ar';target.append(' ')
     })
    }
    E(paper,'bdi','no58',' '+String(a).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c])+' ');paper.append(' ')
   }
   function center(){paper.scrollTop+=target.getBoundingClientRect().top-paper.getBoundingClientRect().top-paper.clientHeight*.28}
   document.fonts.ready.then(()=>requestAnimationFrame(center));listen(right,r);return
  }
  if(r.s){verse(left,r,true);listen(left,r)}else ar(left,'alone58','لا');
  if(r.i===13){
   question.textContent=t('وقفتُ على «رَيْبَ». ماذا أفعل عند «فِيهِ»؟|Ich hielt bei rayba. Was mache ich bei fīhi?|I stopped at rayba. What next at fīhi?');
   answers(['أصلها بما بعدها|Weiterlesen|Continue past it','أقف مرة ثانية|Wieder anhalten|Stop again','أتنفّس عند كل نقطة|Bei jedem Punkt atmen|Breathe at every dot'])
  }else if(r.i===14||r.i===15){
   question.textContent=t('ماذا تعني السين الصغيرة؟|Was bedeutet das kleine Sīn?|What does the small sīn mean?');
   answers(['سكتة بلا تنفّس|Kurze Pause ohne Atemzug|Brief break without breath','أتوقّف لأتنفّس|Zum Atmen anhalten|Stop to breathe','أنطق حرف السين|Sīn aussprechen|Say the letter sīn'])
  }else if(r.i>=27){
   question.textContent=t(['بأيّ جزء تبدأ سورة النبأ؟|In welchem Teil beginnt an-Nabaʾ?|Which part starts with an-Nabaʾ?','كم حزباً في المصحف؟|Wie viele Ḥizb gibt es?|How many ḥizbs are there?','ما رقم هذه الآية من سورة الإخلاص؟|Welche Versnummer in al-Ichlāṣ?|Which verse number in al-Ikhlāṣ?'][r.i-27]);
   if(r.i===29)left.querySelector('.ref56').remove();
   answers([[30,29,28],[60,30,4],[3,2,4]][r.i-27].map(a=>Array(3).fill(num(a)).join('|')))
  }else{
   question.textContent=t(u===1?'كيف أقرأ هنا؟|Wie lese ich hier?|How do I read here?':'ما هذه العلامة؟|Welches Zeichen ist das?|Which sign is this?');
   ar(right,'letters56',syms[r.i]);
   const others=units[u].rows.filter(c=>c!==r&&c.i<27);
   const distractors=shuffle(others).slice(0,2);if(r.i===24)distractors[0]=cards[8];if(r.i===8)distractors[0]=cards[24];
   answers([r,...distractors].map(c=>c.title))
  }
  B(right,t((window.HUDHUDPlayer.address("راجع الشرح","راجعي الشرح")+"|Erklärung ansehen|Review lesson")),()=>{k=units[u].rows.indexOf(r);learn()},'plain56')
 }
 function finish(){
  won.add(u);persist();reset('end56');const all=won.size===units.length;
  const card=E(body,'div','final56');E(card,'div','seal56','✓');E(card,'h2','',t(all?'أتممت علامات التلاوة|Alle Lektionen geschafft|All lessons complete':'أتممت التدريب|Übung geschafft|Practice complete'));
  E(card,'p','',t((window.HUDHUDPlayer.address("طبّق ما تعلّمته واقرأ على معلّمك ليتأكّد من نطقك.","طبّقي ما تعلّمته واقرئي على معلّمك ليتأكّد من نطقك.")+"|Lies deiner Lehrkraft vor und lass deine Aussprache prüfen.|Read to your teacher for feedback on pronunciation.")));
  if(all){const complete=()=>{if(!d.open)return;d.oncancel=null;localStorageSafe();d.close();window.HUDHUDProgress.mark('recitationSigns',false,{notes:Array.from(card.querySelectorAll('h1,h2,h3,blockquote,p'),e=>e.textContent)});onComplete?.()};if(window.HUDHUDFinish){complete();return}back.onclick=complete;d.oncancel=e=>{e.preventDefault();complete()};B(card,t('إنهاء|Fertig|Finish'),complete,'main56')}
  else B(card,t('الدرس التالي|Nächste Lektion|Next lesson'),()=>enter(units.findIndex((a,i)=>!won.has(i))),'main56');
  if(!all)B(card,t('أعيد التدريب|Wiederholen|Try again'),startQuiz);
  function localStorageSafe(){try{localStorage.removeItem(session)}catch{}}
 }
 menu()
}

return present}
function open(o={}){return HUDHUDResources.use("quran",()=>{factory=init();return factory(o)},o.onClose,o.lang)}
window.HUDHUDRECITATIONSIGNS={open};

if(location.hash==='#recitationSigns'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
