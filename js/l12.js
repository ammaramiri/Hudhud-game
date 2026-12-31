(()=>{
const art=[0,1,2].map(i=>new URL('../assets/l12/'+i+'.webp',document.currentScript.src).href);
let data;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
data=("94 6 1 4 3 4\nلا أيأس|Ich gebe nicht auf|I keep trying\nالصعوبة والمشقّة|Not und Schwierigkeit|Hardship and difficulty\nسهولة وفرج|Erleichterung|Ease and relief\nمع الشدة يأتي التيسير من الله. أرجو الفرج ولو طال انتظاري.|Allah schenkt mit der Not Erleichterung. Ich hoffe darauf, auch wenn es dauert.|Allah brings ease with hardship. I can keep hoping even when it takes time.\nتعسّرت مسألة حساب. ماذا أفعل؟/أجرّب بالخرز/أطلب شرحاً/لن أنجح أبداً|Die Aufgabe ist schwer. Was nun?/Mit Perlen rechnen/Um Hilfe bitten/Ich schaffe das nie|This sum is hard. What now?/Try counting beads/Ask for help/I will never succeed\nأصبح بإمكاني حلّ خطوة واحدة، ثم أتابع.|Jetzt schaffe ich den ersten Schritt. Dann geht es weiter.|Now I can do the first step and keep going.\n"+(isGirl?"سقطت سلسلة الدراجة. رتّبي خطوات المحاولة مع شخص بالغ.":"سقطت سلسلة الدراجة. رتّب خطوات المحاولة مع شخص بالغ.")+"/أتوقّف عن الركوب/أستعين بشخص بالغ/أُناوله المفتاح المطلوب/نختبرها معاً قبل الركوب|Die Kette ist ab. Was kommt zuerst?/Absteigen/Einen Erwachsenen holen/Den passenden Schlüssel reichen/Gemeinsam vor der Fahrt prüfen|The chain came off. Put the steps in order./Stop riding/Get an adult/Pass the requested wrench/Test together before riding\nأخطأت في القراءة فطلبت المساعدة وحاولت من جديد.|Ich verlese mich, bitte um Hilfe und versuche es noch einmal.|I misread a word, asked for help and tried again.\n\n2 83 16 18 17 18\nكلامي الطيّب|Freundliche Worte|Kind words\nلكلّ الناس|Zu allen Menschen|To all people\nكلاماً طيّباً|Gute, freundliche Worte|Good, kind words\nمن الكلام الحسن أن نختار كلمات لطيفة وننصح برفق.|Wir sprechen freundlich und geben behutsam Rat.|We speak kindly and give advice gently.\nأسقط زميلي أقلامي سهواً. ماذا أقول؟/لنلتقطها معاً/انتبه من فضلك/أنت تفسد كل شيء|Meine Stifte fallen durch ein Versehen herunter. Was sage ich?/Sammeln wir sie zusammen auf/Bitte pass auf/Du machst alles kaputt|A friend knocked my pencils down by accident. What do I say?/Let’s pick them up together/Please be careful/You ruin everything\nعرف زميلي ما أزعجني دون أن أجرحه.|Mein Freund versteht mich, ohne dass ich ihn verletze.|My friend understands without being hurt.\nكسرتُ أصيصاً. كيف أعتذر وأصلح خطئي؟/أُخبر صاحب الأصيص/أقول آسف لأنني كسرته/أطلب مساعدة كبير لتنظيف المكان|Ich habe einen Topf zerbrochen. Was tue ich?/Den Besitzer informieren/Sagen, dass es mir leidtut/Beim Aufräumen einen Erwachsenen um Hilfe bitten|I broke a pot. Put my apology in order./Tell the owner/Say I am sorry I broke it/Ask an adult to help clean up\nلم أفهم شرح صديقي فقلت له بلطف هل تعيده من فضلك؟|Ich sage freundlich „Erklärst du es bitte noch einmal?“|I politely ask a friend to explain something again.\n\n2 195 10 14 10 14\nأُحسن عملي|Gutes tun|Doing good\nافعلوا الخير وأتقنوا العمل|Tut Gutes und gebt euch Mühe|Do good and take care in your work\nالذين يُحسنون|Menschen, die Gutes tun|Those who do good\nالله يحبّ المحسنين. أُحسن إلى الناس وأعتني بما أعمل.|Allah liebt Menschen, die Gutes tun. Ich helfe anderen und arbeite sorgfältig.|Allah loves those who do good. I help people and take care in my work.\nصنعتُ بيتاً للعصافير. كيف أتقنه؟/أتأكد من ثبات السقف/أطلب فحص الحواف/أترك السقف مفكوكاً|Ein Vogelhaus! Wie arbeite ich sorgfältig?/Dach auf festen Sitz prüfen/Kanten prüfen lassen/Das Dach locker lassen|How can I finish this birdhouse carefully?/Check the roof is secure/Ask for an edge check/Leave the roof loose\nصار البيت أكثر أماناً للعصافير.|Das Haus ist jetzt sicherer für die Vögel.|The house is safer for birds now.\n"+(isGirl?"أجهّز أدوات لزميل غاب. رتّبي العمل.":"أجهّز أدوات لزميل غاب. رتّب العمل.")+"/أجمع أدواته/أتأكّد أنّها كاملة/أربط الأقلام برفق/أسلّمه الأدوات|Material für ein fehlendes Kind vorbereiten./Alles sammeln/Prüfen, ob alles da ist/Stifte zusammenbinden/Material übergeben|Prepare supplies for an absent classmate./Gather the supplies/Check nothing is missing/Tie the pencils together/Hand over the supplies\nأعدتُ كتاباً مستعاراً بعد أن أصلحتُ غلافه بإذن صاحبه.|Mit Erlaubnis repariere ich den Buchumschlag vor der Rückgabe.|With permission, I fix a borrowed book’s cover before returning it.\n\n7 31 8 11 9 11\nآخذ حاجتي|Nur so viel wie nötig|Just enough\nاشربوا مما أحلّ الله|Trinkt, was Allah erlaubt|Drink what Allah permits\nتتجاوزوا الحدّ، وهنا نهانا الله عن ذلك|Über das Maß hinausgehen. Das sollen wir vermeiden.|Go beyond the limit. Here we are told not to do that.\nنأكل ونشرب دون إسراف. أستطيع أن أزيد إذا بقيت جائعاً.|Wir essen und trinken ohne Verschwendung. Bei Hunger darf ich nachnehmen.|We eat and drink without waste. I can take more if I am still hungry.\nأحتاج مغرفة أرز واحدة. كم أضع في صحني؟/مغرفة واحدة/ثلاث مغارف/كلّ الأرز|Ich brauche eine Kelle Reis. Wie viel nehme ich?/Eine Kelle/Drei Kellen/Den ganzen Reis|I need one scoop of rice. How much do I serve?/One scoop/Three scoops/All the rice\nبقي أرز نظيف في الوعاء. أغطّيه ونحفظه في البرّاد.|Ich decke den Rest ab. Wir stellen ihn in den Kühlschrank.|I cover what is left in the bowl and we refrigerate it.\n"+(isGirl?"املئي الكأس إلى الخط ثم أغلقي الحنفية.":"املأ الكأس إلى الخط ثم أغلق الحنفية.")+"/أفتح الحنفية/أغلق الحنفية/أشرب|Fülle das Glas bis zur Linie und drehe den Hahn zu./Hahn öffnen/Hahn schließen/Trinken|Fill to the line and turn the tap off./Turn on/Turn off/Drink\nأخذتُ قطعة خبز صغيرة وحفظت الباقي للغد.|Ich nehme ein Stück Brot und hebe den Rest für morgen auf.|I take a piece of bread and save the rest for tomorrow.\n\n17 23 7 8 7 8\nأبرّ والديّ|Meine Eltern ehren|Honouring my parents\nالأم والأب|Mutter und Vater|Mother and father\nالبرّ بالقول والفعل|Gutes in Wort und Tat|Kindness in words and deeds\nأمرنا الله أن نحسن إلى والدينا. أكلّمهما بلطف وأساعدهما.|Allah gebietet Güte zu den Eltern. Ich rede freundlich und helfe ihnen.|Allah tells us to be kind to our parents. I speak gently and help them.\nأمّي تطوي الغسيل. ماذا أقول؟/هل أطوي المناشف؟/أين أضع الملابس يا أمّي؟/أفّ، دائماً غسيل!|Mama faltet Wäsche. Was sage ich?/Soll ich die Handtücher falten?/Wohin mit der Wäsche, Mama?/Schon wieder Wäsche!|Mum is folding laundry. What do I say?/Shall I fold the towels?/Where shall I put these, Mum?/Ugh, laundry again!\nتقاسمنا العمل فارتاحت أمّي.|Wir teilen die Arbeit und Mama kann sich ausruhen.|We share the work and Mum can rest.\n"+(isGirl?"طلب أبي نظّارته. المسيها ثم اختاري كيف تقدّمها.":"طلب أبي نظّارته. المسها ثم اختر كيف تقدّمها.")+"/أجد النظارة/أحملها برفق/تفضّل يا أبي|Papa sucht seine Brille. Tippe sie an und hilf ihm./Brille finden/Vorsichtig aufheben/Hier, Papa|Dad needs his glasses. Tap them, then help him./Find glasses/Pick up gently/Here you are, Dad\nأخفض صوتي حين يستريح والداي.|Ich bin leise, wenn meine Eltern ruhen.|I keep my voice down while my parents rest.\n\n99 7 1 6 3 4\nخيرٌ صغير|Kleine gute Taten|Small good deeds\nوزن|Gewicht|Weight\nشيء صغير جداً|Etwas winzig Kleines|Something very tiny\nيرى الإنسان يوم القيامة جزاء الخير الذي عمله مهما كان صغيراً.|Am Jüngsten Tag sieht man den Lohn selbst für die kleinste gute Tat.|On Judgement Day we will see the reward even for the smallest good deed.\nتحت المقعد قلم مفقود. ماذا أفعل؟/أبحث عن صاحبه/أسلّمه للمعلّم/أحتفظ به لنفسي|Unter der Bank liegt ein verlorener Stift./Den Besitzer suchen/Der Lehrkraft geben/Selbst behalten|A lost pencil lies under the bench./Look for the owner/Give it to the teacher/Keep it for myself\nصار بوسع صاحبه أن يجده.|Jetzt kann das Kind seinen Stift wiederfinden.|Its owner can find it now.\n"+(isGirl?"حرّكي العدسة وابحثي عن خمس فرص للخير في الطريق.":"حرّك العدسة وابحث عن خمس فرص للخير في الطريق.")+"/أرفع الورقة/أعيد الكتاب/أسقي النبتة/أردّ القلم/أزيح الحصاة|Bewege die Lupe. Finde fünf gute Taten./Papier aufheben/Buch zurückgeben/Pflanze gießen/Stift zurückgeben/Stein wegräumen|Move the lens and find five ways to help./Pick up paper/Return book/Water plant/Return pencil/Move pebble\nوجدت زرّاً صغيراً سقط من معطف زميلي فرددته إليه.|Ich gebe einen verlorenen Mantelknopf zurück.|I return a tiny button that fell off a classmate’s coat.\n\n49 11 22 28 24 27\nأناديك باسمك|Dein Name zählt|I use your name\nتعيبوا غيركم|Andere herabsetzen|Find fault with others\nينادي بعضكم بعضاً بألقاب مكروهة|Andere mit verletzenden Namen rufen|Call each other hurtful names\nنهانا الله عن عيب الآخرين ومناداتهم بما يكرهون.|Allah verbietet, andere zu verspotten oder mit ungeliebten Namen zu rufen.|Allah tells us not to belittle others or use names they dislike.\nأخطأ سامر في رمي الكرة. ماذا أقول؟/حاول ثانية يا سامر/نتدرّب معاً يا سامر؟/يا ملك الإخفاق!|Samir verfehlt das Tor. Was sage ich?/Noch mal, Samir!/Üben wir zusammen, Samir?/Du König der Fehler!|Samir missed the goal. What do I say?/Try again, Samir/Let’s practise, Samir/King of mistakes!\nناديتُه باسمه وشجّعته على اللعب.|Ich benutze seinen Namen und mache ihm Mut.|I use his name and encourage him.\nلقّبت زميلي بسبب طعامه فتضايق. أصلح الموقف./أتوقّف عن اللقب/أعتذر له/أسأله عن الاسم الذي يحبّه/أدعوه باسمه للغداء|Mein Spitzname über sein Essen tut ihm weh. Wie mache ich es gut?/Spitznamen weglassen/Mich entschuldigen/Nach seinem Wunschnamen fragen/Ihn mit Namen zum Essen einladen|My nickname about his lunch upset him. Make things right./Stop using it/Apologise/Ask what he likes to be called/Invite him to lunch by name\nرفضت ترديد لقب يزعج زميلتي وناديتها باسمها.|Ich benutze ihren Namen statt eines Spitznamens, der sie stört.|I use her name instead of a nickname she hates.\n\n5 2 38 41 40 41\nنتعاون على الخير|Gemeinsam Gutes tun|Doing good together\nكلّ ما يحبّه الله من الخير|Alles Gute, das Allah liebt|All good that Allah loves\nطاعة الله واجتناب ما نهى عنه|Allah gehorchen und Verbotenes meiden|Obeying Allah and avoiding what He forbids\nيساعد بعضنا بعضاً على الخير، ولا نتعاون على ظلم أحد.|Wir helfen beim Guten und machen bei Unrecht nicht mit.|We help each other do good and refuse to join in wrongdoing.\nكتب المكتبة كثيرة. كيف نتعاون؟/أفرز وأنت ترتّب/نتقاسم الرفوف/أترك لك كلّ الصناديق|Viele Bücher! Wie teilen wir die Arbeit?/Ich sortiere, du räumst ein/Jeder nimmt ein Regal/Du machst alles|So many books! How can we share the work?/I sort and you shelve/Take a shelf each/Leave you all the boxes\nصار لكلّ منّا دور واضح.|Jetzt haben beide eine Aufgabe.|Now we each have a task.\nنزرع حديقة المدرسة. رتّبوا الأدوار./أجمع الأدوات/يجهّز زميلي التربة/أغرس الشتلات/نسقيها معاً|Wir bepflanzen den Schulgarten./Werkzeug holen/Erde vorbereiten/Setzlinge einpflanzen/Gemeinsam gießen|Plant our school garden in order./Gather tools/Prepare soil/Plant seedlings/Water together\nنظّمنا حملة خير. جمعتُ الملابس وفرزها أصدقائي.|Bei der Spendenaktion sammle ich Kleider, meine Freunde sortieren sie.|For a charity drive I collect clothes and my friends sort them.\n").trim().split('\n\n').map(s=>{let [a,...r]=s.split('\n');return [a.split(' ').map(Number),...r]});
});

function open(o={}){return HUDHUDResources.use("quran",()=>present(o),o.onClose,o.lang)}
function present({lang='ar',onClose,onComplete}={}){
if(document.querySelector('.ref59'))return;
const {n,v}=window.HHMushafData, t=s=>s.split('|')[['ar','de','en'].indexOf(lang)]||s.split('|')[0],N=i=>i.toLocaleString(lang==='ar'?'ar-EG':'en'),audio=new Audio();
function E(p,tag,c='',s=''){const e=document.createElement(tag);e.className=c;e.textContent=s;p.append(e);return e}
function B(p,s,f,c=''){let b=E(p,'button',c,s);b.type='button';b.onclick=f;return b}
function mix(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function picture(p,i,c=''){let e=E(p,'div','art '+c);e.style.backgroundImage='url("'+art[Math.floor(i/9)]+'")';e.style.backgroundPosition=(i%3*50)+'% '+(Math.floor(i%9/3)*50)+'%';return e}
const d=E(document.body,'dialog','ref59');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.showModal();
function stop(){audio.onended=audio.onerror=null;audio.pause();audio.removeAttribute('src');audio.load()}
d.onclose=()=>{stop();d.remove();onClose?.()};
const key='hh-reflect-59',title=t('أتدبّر معنى آية|Über einen Vers nachdenken|Reflect on a verse');
let stats=Array(9).fill(0);
try{let x=JSON.parse(localStorage.getItem(key));if(x?.length===9&&stats.every((_,j)=>Number.isInteger(x[j])&&x[j]>=0&&x[j]<=(j===8?8:5)))stats=x}catch{}
function save(){try{localStorage.setItem(key,JSON.stringify(stats))}catch{}}
let main,idx,step,L,R,photo,feedback;
function frame(label,count,back){
stop();d.replaceChildren();let top=E(d,'header');B(top,back?t('الرحلات|Reisen|Journeys'):t('خروج|Zurück|Exit'),back||(()=>d.close()),'back');E(top,'strong','',label);E(top,'span','',count);
main=E(d,'section');d.scrollTop=0;d.oncancel=back?e=>{e.preventDefault();back()}:null
}
function menu(){
let done=stats.slice(0,8).filter(x=>x===5).length;
frame(title,N(done)+' / '+N(8));
let intro=E(main,'div','intro');picture(intro,8);let text=E(intro,'div');E(text,'h2','',t('آية في يومي|Ein Vers in meinem Alltag|A verse in my day'));E(text,'p','',t((window.HUDHUDPlayer.address("اختر رحلة. اقرأ، ثم جرّب ما تعلّمته.","اختاري رحلة. اقرئي، ثم جرّبي ما تعلّمته.")+"|Wähle eine Reise. Lies und probiere es aus.|Choose a journey. Read, then put it into practice.")));
try{if(localStorage.getItem('hh-reflect-medal')){let m=B(text,t('وسام المتدبّر|Meine Medaille|Reflection medal'),()=>{let card=E(d,'dialog','award');picture(card,17);B(card,t('رجوع|Zurück|Back'),()=>card.close());card.onclose=()=>card.remove();card.showModal()});m.style.fontSize='.82em'}}catch{}
let cards=E(main,'div','cards');
data.forEach((r,i)=>{let b=B(cards,'',()=>enter(i),'tile');picture(b,i);let l=E(b,'div');E(l,'strong','',t(r[1]));E(l,'small','',stats[i]===5?'✓ '+t('أعيد الرحلة|Noch einmal|Play again'):ref(i));E(l,'progress').max=5;l.lastChild.value=stats[i]});
let rev=B(main,t('أيّ آية تذكّرني بالموقف؟|Welcher Vers passt dazu?|Which verse fits?')+'   ·   '+N(done===8?stats[8]:done)+' / '+N(8),()=>enter(8),'primary review');rev.disabled=done!==8;
if(done<8)E(main,'small','',t((window.HUDHUDPlayer.address("أكمل الرحلات الثماني لفتح المراجعة.","أكملي الرحلات الثماني لفتح المراجعة.")+"|Schließe alle acht Reisen ab, um zu üben.|Complete all eight journeys to unlock the review.")))
}
function ref(i){let [s,a]=data[i][0];return n[s-1][lang==='ar'?0:1]+' · '+N(a)}
function words(i){let [s,a]=data[i][0];return v[n[s-1][2]+a-1][2].split(' ')}
function piece(i){let [,,a,b]=data[i][0];return words(i).slice(a-1,b).join(' ')}
function play(i,b){
stop();let [s,a]=data[i][0],pad=x=>String(x).padStart(3,'0');
d.querySelectorAll('.playing').forEach(el=>{el.textContent=el.dataset.label;el.classList.remove('playing')});
if(b.dataset.active==='1'){b.dataset.active='';return}
d.querySelectorAll('[data-active]').forEach(x=>x.dataset.active='');
b.dataset.label=b.textContent;b.dataset.active='1';b.textContent=t('إيقاف|Stopp|Stop');b.classList.add('playing');
const end=()=>{b.dataset.active='';b.textContent=b.dataset.label;b.classList.remove('playing')};
const fail=()=>{end();feedback.textContent=t((window.HUDHUDPlayer.address("تعذّر الصوت. تحقّق من الاتصال أو تابع القراءة.","تعذّر الصوت. تحقّقي من الاتصال أو تابعي القراءة.")+"|Ton nicht verfügbar. Lies weiter oder prüfe die Verbindung.|Audio unavailable. Check your connection or keep reading."))};
audio.onended=end;audio.onerror=fail;audio.src='https://everyayah.com/data/Husary_64kbps/'+pad(s)+pad(a)+'.mp3';audio.play().catch(e=>{if(e.name!=='AbortError'&&b.isConnected)fail()})
}
function hear(p,i,short=false){let b=B(p,short?t((window.HUDHUDPlayer.address("استمع","استمعي")+"|Hören|Listen")):t((window.HUDHUDPlayer.address("استمع للآية كاملة · الحصري","استمعي للآية كاملة · الحصري")+"|Ganzer Vers · Al-Husary|Full verse · Al-Husary")),()=>play(i,b),'listen')}
function verse(p,i){
let [,,a,b]=data[i][0],w=words(i),part=w.length!==b-a+1;
E(p,'small','', (part?t('من آية|Auszug|Excerpt')+' · ':'')+ref(i));
let q=E(p,'div','q',piece(i));q.lang='ar';q.dir='rtl';
if(part){let details=E(p,'details');E(details,'summary','',t('الآية كاملة|Ganzer Vers|Full verse'));let v=E(details,'div','q');v.dir='rtl';v.lang='ar';w.forEach((s,j)=>E(v,j>=a-1&&j<b?'mark':'span','',s+' '))}
hear(p,i)
}
function enter(i){idx=i;step=i===8?stats[8]:stats[i]%5;render()}
function layout(img){
let g=E(main,'div','split');L=E(g,'div','left');photo=picture(L,img);R=E(g,'div','right');feedback=E(R,'div','note');feedback.setAttribute('role','status')
}
function go(label){
if(R.querySelector('.next'))return;
let b=B(R,label||t('التالي|Weiter|Next'),()=>{
step++;stats[idx]=Math.max(stats[idx],step);save();
if(idx===8&&step===8)medal();else if(idx!==8&&step===5)menu();else render()
},'next primary');b.scrollIntoView({block:'nearest'})
}
function result(ok,msg){
feedback.textContent=msg;feedback.className='note '+(ok?'good':'retry');
if(ok){R.querySelectorAll('.opt').forEach(b=>b.disabled=true);go(idx!==8&&step===4?t('أنهي الرحلة|Reise beenden|Finish journey'):idx===8&&step===7?t('وسامي|Meine Medaille|My medal'):null)}
}
function heading(s){E(R,'h2','',s)}
function render(){
if(idx===8)return review();
let row=data[idx],stages=t('أتلو/أكتشف الكلمات/أختار/أطبّق/أتذكّر|Lesen/Wörter entdecken/Auswählen/Ausprobieren/Erinnern|Read/Explore words/Choose/Practise/Recall').split('/');
frame(t(row[1]),N(step+1)+' / '+N(5),menu);
layout([idx,idx,idx===1?1:idx===5?23:idx===7?25:9+idx,idx===5?14:idx===7?16:idx+18,26][step]);
E(R,'small','kicker',stages[step]);
if(!step){verse(R,idx);E(R,'p','',t(row[4]));go();return}
if(step===1){
heading(t((window.HUDHUDPlayer.address("المس الكلمتين الملوّنتين","المسي الكلمتين الملوّنتين")+"|Tippe auf beide farbigen Wörter|Tap both coloured words")));
let [,,a,b,x,y]=row[0],p=E(R,'div','q');p.dir='rtl';p.lang='ar';let set=new Set();
words(idx).slice(a-1,b).forEach((w,j)=>{let k=[x,y].indexOf(j+a);if(k<0)E(p,'span','',w+' ');else{let z=B(p,w,()=>{z.classList.add('picked');if(!set.has(k)){set.add(k);let box=E(R,'div','definition');E(box,'b','',w).lang='ar';E(box,'span','',t(row[2+k]));if(set.size===2)go()}},'word')}});hear(R,idx);return}
if(step===2){
let [q,...opts]=t(row[5]).split('/');heading(q);
if(idx===3){
let note=E(R,'small','',t((window.HUDHUDPlayer.address("المس وعاء الأرز أولاً.","المسي وعاء الأرز أولاً.")+"|Tippe zuerst auf die Reisschüssel.|Tap the rice bowl first.")));
let rice=B(photo,'',()=>{rice.remove();note.remove();R.querySelectorAll('.opt').forEach(b=>b.disabled=false)},'point');rice.style.left='48%';rice.style.top='53%';rice.setAttribute('aria-label',t('وعاء الأرز|Reisschüssel|Rice bowl'));
}
mix([0,1,2]).forEach(j=>{let b=B(R,opts[j],()=>{
let ok=j===0||j===1&&idx!==3;b.classList.add(ok?'picked':'miss');if(ok&&idx===3)pictureSwap(3);
result(ok,ok?t(row[6]):t(row[4]))},'opt');if(idx===3)b.disabled=true});return}
if(step===3)return task();
verse(L,idx);heading(t('أيّ صورة تذكّرك بتطبيقنا؟|Welches Bild passt zu unserer Übung?|Which picture recalls our activity?'));photo.remove();
let choices=E(R,'div','choices');mix([idx,(idx+3)%8,(idx+5)%8]).forEach(i=>{let b=B(choices,'',()=>{b.classList.add(i===idx?'picked':'miss');result(i===idx,t(row[4]))},'opt');picture(b,i);E(b,'small','',t(data[i][1]))})
}
function pictureSwap(i){photo.remove();photo=picture(L,i)}
function task(){
let [q,...opts]=t(data[idx][7]).split('/');heading(q);
const meter=E(R,'progress');meter.max=opts.length;meter.value=0;
function advance(){meter.value++;if(meter.value===meter.max){if(idx===7){pictureSwap(7);E(L,'small','',t('بعد أسابيع من العناية|Nach einigen Wochen Pflege|After weeks of care'))};if(idx===4)pictureSwap(4);result(true,t(data[idx][4]))}}
function point(x,y,j,fn){let b=B(photo,'',fn,'point');b.style.left=x+'%';b.style.top=y+'%';b.setAttribute('aria-label',opts[j]);return b}
if(idx===5){
let lens=E(photo,'div','lens'),circle=E(lens,'div','inside'),zoom=picture(circle,14);
photo.style.touchAction='none';circle.setAttribute('aria-hidden','true');circle.inert=true;
function move(x,y){
let r=photo.getBoundingClientRect();
lens.style.left=x+'px';lens.style.top=y+'px';
zoom.style.width=r.width+'px';zoom.style.height=r.height+'px';zoom.style.left=circle.clientWidth/2-x*1.65+'px';zoom.style.top=circle.clientHeight/2-y*1.65+'px'
}
photo.onpointerdown=photo.onpointermove=e=>{let r=photo.getBoundingClientRect();move(e.clientX-r.left,e.clientY-r.top)};
function refresh(){zoom.replaceChildren(...[...photo.children].filter(b=>b!==lens).map(b=>{let clone=b.cloneNode(true);clone.className=clone.className.replace('point','replica');return clone}))}
requestAnimationFrame(()=>{refresh();move(photo.clientWidth*.44,photo.clientHeight*.28)})
let paths=[
'<path fill="#fff9dd" d="M7 12L37 4 44 31 16 42Z"/><path d="M15 16l18-6M17 22l16-6" stroke="#ad8c59"/>',
'<path fill="#f3d9a8" stroke="#81371a" d="M4 13L32 5 44 32 15 43Z"/><path fill="#b94822" d="M4 10L32 3 44 28 15 38Z"/><path d="M10 10l10 26" stroke="#ffe0a2" stroke-width="3"/>',
'<path fill="#b95424" d="M10 22H38L34 44H14Z"/><path fill="#5b7a24" d="M24 28Q22 6 6 8Q6 24 24 23Q44 21 41 2Q23 3 24 28"/>',
'<path fill="#147ba6" d="M4 36L35 6 42 13 11 43Z"/><path fill="#ffdd9b" d="M4 36L1 46 11 43Z"/><path fill="#dc7044" d="M35 6L40 1 47 8 42 13Z"/>',
'<path fill="#83634a" d="M3 32L9 19 29 11 43 23 45 34 22 39Z"/><path fill="#b49972" d="M3 32L9 19 29 11 34 25Z"/>'];
[[19,78],[78,70],[31,54],[56,87],[53,63]].forEach(([x,y],j)=>{
let item=E(R,'span','todo',opts[j]),b=point(x,y,j,()=>{item.classList.add('done');if(j===2){b.disabled=true;b.classList.add('watered')}else b.remove();refresh();advance()});b.classList.add('object');b.innerHTML='<svg viewBox="0 0 48 48">'+paths[j]+'</svg>'});return
}
let glass;
if(idx===3){glass=E(photo,'div','glass');E(glass,'div','level')}
let buttons=[],list=E(R,'div','steps');
function act(j){
if(meter.value!==j){feedback.textContent=t('ماذا نحتاج قبل هذه الخطوة؟|Was brauchen wir davor?|What needs to happen first?');return}
feedback.textContent='';let b=buttons[j];b.disabled=true;b.classList.add('picked');b.textContent=N(j+1)+' · '+opts[j];
list.insertBefore(b,list.children[j]);
if(idx===3){if(!j){glass.classList.add('full');photo.classList.add('running')}if(j===1)photo.classList.remove('running');if(j===2)glass.classList.remove('full')}
if(idx===7&&j===2)for(let x of [22,44,66]){let sprout=E(photo,'div','sprout');sprout.style.left=x+'%';sprout.style.top=(75-x*.25)+'%'}
advance()
}
mix(opts.map((_,j)=>j)).forEach(j=>buttons[j]=B(list,opts[j],()=>act(j),'opt'));
if(idx===0){
let wrench=point(82,91,2,()=>{if(meter.value===2)wrench.remove();act(2)});wrench.hidden=true;let prev=buttons[1].onclick;buttons[1].onclick=()=>{prev();if(meter.value===2){buttons[2].hidden=true;wrench.hidden=false;feedback.textContent=t((window.HUDHUDPlayer.address("المس المفتاح بجانب الدراجة.","المسي المفتاح بجانب الدراجة.")+"|Tippe auf den Schraubenschlüssel.|Tap the wrench beside the bike."))}};
wrench.style.height='14%';wrench.style.width='25%'
}
if(idx===4){let b=point(55,74,0,()=>{b.remove();buttons[0].hidden=false;act(0)});buttons[0].hidden=true}
}
function review(){
if(step===8)return medal();
let i=[3,0,6,7,4,2,1,5][step],row=data[i];
frame(t('أربط الآية بحياتي|Der Vers und mein Alltag|A verse in my life'),N(step+1)+' / '+N(8),menu);
layout(step%2?26:8);let options=mix([i,(i+2)%8,(i+5)%8]);
if(step%2){verse(L,i);heading(t('أيّ موقف يناسب الآية؟|Welche Situation passt?|Which situation fits?'))}
else{E(L,'p','',t(row[8]));heading(t('أيّ مقطع يناسب الموقف؟|Welcher Abschnitt passt?|Which passage fits?'))}
options.forEach(j=>{
let box=E(R,'div','option'),b=B(box,step%2?t(data[j][8]):piece(j),()=>{b.classList.add(j===i?'picked':'miss');result(j===i,t(row[4]))},'opt');
if(!(step%2)){b.dir='rtl';b.lang='ar';b.classList.add('arabic');hear(box,j,true)}
})
}
function medal(){
frame(title,N(8)+' / '+N(8),finish);layout(17);heading(t('وسام المتدبّر|Medaille fürs Nachdenken|Reflection medal'));E(R,'p','',t((window.HUDHUDPlayer.address("أنهيتَ الرحلات الثماني. أيّ عمل طيّب ستفعله اليوم؟","أنهيتِ الرحلات الثماني. أيّ عمل طيّب ستفعله اليوم؟")+"|Acht Reisen geschafft. Was Gutes tust du heute?|Eight journeys complete. What good deed will you do today?")));
if(window.HUDHUDFinish){finish();return}B(R,t('إنهاء|Fertig|Finish'),finish,'primary finish');
function finish(){if(!d.open)return;try{localStorage.removeItem(key);localStorage.setItem('hh-reflect-medal','1')}catch{}d.close();window.HUDHUDProgress.mark('l12',false,{notes:Array.from(R.querySelectorAll('h1,h2,h3,blockquote,p'),e=>e.textContent)});onComplete?.()}
}
if(stats[8]===8)medal();else menu()
}
window.HUDHUDL12={open};

if(location.hash==='#l12'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
