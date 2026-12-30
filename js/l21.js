(()=>{
'use strict';
const src=new URL('../assets/l21/scenes.webp',document.currentScript.src).href;
const title='صبر أيوب عليه السلام|Die Geduld von Ayyub|The patience of Ayyub';
const dua=['أَنِّي','مَسَّنِيَ الضُّرُّ','وَأَنْتَ','أَرْحَمُ الرَّاحِمِينَ'];
let pages;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
pages=[
[0,'على مائدتي|Auf meinem Tisch|At my table',((isGirl?"في صباح عادي نِعَم كثيرة. المسي الماء والفاكهة والخبز في الصورة.":"في صباح عادي نِعَم كثيرة. المس الماء والفاكهة والخبز في الصورة.")+"|Entdecke drei Gaben Allahs. Tippe auf Wasser, Obst und Brot.|Find three gifts from Allah. Tap the water, fruit and bread."),'find','الحمد لله على ما نأكل ونشرب، وعلى العافية.|Alhamdulillah für Essen, Wasser und Gesundheit.|Alhamdulillah for food, water and health.'],
[1,'حين اشتدّ الألم|Als es schwer wurde|When life was hard','أصاب نبيَّ الله أيوبَ عليه السلام ضرٌّ شديد. أثنى الله على صبره. ماذا فعل أيوب حين تألّم؟|Der Prophet Ayyub litt sehr. Allah lobte seine Geduld. Was tat Ayyub in seinem Schmerz?|Prophet Ayyub suffered greatly. Allah praised his patience. What did Ayyub do in his pain?',
'دعا ربّه ورجا رحمته/ظنّ أن الصبر يمنعه من الدعاء|Er bat Allah um Erbarmen/Er dachte, mit Geduld dürfe er nicht beten|He called on Allah for mercy/He thought patience meant he could not pray',
'دعا أيوب ربّه وذكر له ما يؤلمه. نستطيع أن ندعو الله ونحن نتألّم.|Ayyub sagte Allah, was ihm wehtat. Auch wir dürfen das tun.|Ayyub told Allah about his pain. We can do that too.'],
[2,'دعاء أيوب|Ayyubs Bittgebet|Ayyub’s prayer',((isGirl?"اقرئي الدعاء، ثم اختاري عباراته بالترتيب. يمكنك إظهاره من جديد.":"اقرأ الدعاء، ثم اختر عباراته بالترتيب. يمكنك إظهاره من جديد.")+"|Lies das Gebet. Ordne dann die arabischen Teile. Du kannst es erneut ansehen.|Read the prayer, then put the Arabic phrases in order. You can look again."),'dua','ذكر أيوبُ ألمه ورجا رحمة الله.|Sinngemäß bedeutet es „Mich hat Leid getroffen, und Du bist der Barmherzigste aller Barmherzigen.“|It means “Harm has touched me, and You are the most merciful of those who show mercy.”'],
[3,'ماء بارد|Kühles Wasser|Cool water',((isGirl?"أمر الله أيوب أن يضرب الأرض برجله. المسي موضع خروج الماء بين الصخور.":"أمر الله أيوب أن يضرب الأرض برجله. المس موضع خروج الماء بين الصخور.")+"|Allah wies Ayyub an, mit dem Fuß auf den Boden zu stampfen. Tippe auf die Quelle zwischen den Steinen.|Allah told Ayyub to strike the ground with his foot. Tap the spring between the rocks."),'spring','جعل الله لأيوب ماءً بارداً يغتسل به ويشرب منه.|Allah gab Ayyub kühles Wasser zum Waschen und Trinken.|Allah gave Ayyub cool water to wash with and drink.'],
[3,'ماذا ذُكر في الآية؟|Was steht im Vers?|What does the verse say?',((isGirl?"اختاري الأمرين اللذين ذُكرا مع الماء.":"اختر الأمرين اللذين ذُكرا مع الماء.")+"|Wähle die beiden Dinge, für die das Wasser bestimmt war.|Choose the two uses of water mentioned in the verse."),
'الاغتسال/الشرب/سقي الشجر/غسل الثياب|Sich waschen/Trinken/Bäume gießen/Wäsche waschen|Washing himself/Drinking/Watering trees/Washing clothes',
'كان هذا من رحمة الله بأيوب عليه السلام.|So zeigte Allah Ayyub Seine Barmherzigkeit.|This was part of Allah’s mercy to Ayyub.'],
[4,'بعد الشدّة|Nach der Not|After hardship','استجاب الله لأيوب وكشف عنه الضرّ، وآتاه أهله ومثلهم معهم رحمةً منه. بمَ وصف الله أيوب؟|Allah erhörte Ayyub, nahm sein Leid und gab ihm seine Familie und noch einmal so viele dazu. Wie beschrieb Allah ihn?|Allah answered Ayyub, lifted his hardship and gave him his family and as many more out of mercy. How did Allah describe him?',
'كان صابراً/كان لا يشعر بالألم|Er war geduldig/Er spürte keinen Schmerz|He was patient/He felt no pain',
'إِنَّا وَجَدْنَاهُ صَابِرًا|Allah fand ihn geduldig.|Allah found him patient.'],
[0,'أشكر الله|Ich danke Allah|Giving thanks','عدنا إلى مائدتنا. بقي خبز طازج بعد الفطور. كيف أشكر الله على هذه النعمة؟|Zurück am Tisch. Vom Frühstück ist frisches Brot übrig. Wie zeige ich Dankbarkeit?|Back at our table, there is fresh bread left after breakfast. How can I show gratitude?',
'أحمد الله وأحفظه لوقت لاحق/آخذ المزيد وأتركه يفسد|Ich danke Allah und hebe es auf/Ich nehme mehr und lasse es verderben|I thank Allah and save it for later/I take more and let it go to waste',
'من الشكر أن أحافظ على النعمة.|Dankbarkeit zeigt sich auch im sorgsamen Umgang mit Essen.|Taking care of food is one way to show thanks.'],
[1,'عندما أمرض|Wenn ich krank bin|When I feel ill',((isGirl?"أشعر بألم في بطني وأريد أن أصبر. اختاري شيئين أستطيع فعلهما.":"أشعر بألم في بطني وأريد أن أصبر. اختر شيئين أستطيع فعلهما.")+"|Mein Bauch tut weh. Wähle zwei Dinge, die ich tun kann.|My tummy hurts. Choose two things I can do while being patient."),
'أخبر شخصاً كبيراً أثق به/أدعو الله أن يشفيني/أخفي ألمي عن أهلي/آخذ دواءً وحدي|Einem vertrauten Erwachsenen davon erzählen/Allah um Heilung bitten/Den Schmerz verheimlichen/Allein Medikamente nehmen|Tell an adult I trust/Ask Allah to heal me/Hide the pain from my family/Take medicine by myself',
'أطلب المساعدة وأدعو الله، حتى لو طال الانتظار.|Ich darf Hilfe holen und beten, auch wenn es länger dauert.|I can ask for help and pray, even if it takes time.'],
[5,'في المدرسة|In der Schule|At school','أخطأت في المسألة مرتين. ما خطوتي التالية؟|Zweimal habe ich falsch gerechnet. Was mache ich jetzt?|I got the maths problem wrong twice. What can I do next?',
'أراجع خطوة وأطلب شرحاً/أنسخ الجواب/أمزّق الصفحة|Ich prüfe einen Schritt und frage nach/Ich schreibe ab/Ich zerreiße das Blatt|Check one step and ask for help/Copy the answer/Tear up the page',
'أصبر بأن أحاول من جديد وأتعلّم من الخطأ.|Geduld heißt auch, es noch einmal zu versuchen.|Trying again is one way to practise patience.'],
[5,'في البيت|Zu Hause|At home','أخذ أخي قلمي دون أن يستأذن. كيف أتصرف؟|Mein Bruder hat meinen Stift ungefragt genommen. Was tue ich?|My brother took my pencil without asking. What can I do?',
'أطلبه بهدوء وأشرح أنني أحتاجه/أكسر قلمه/أصرخ في وجهه|Ich frage ruhig danach und sage, dass ich ihn brauche/Ich zerbreche seinen Stift/Ich schreie ihn an|Ask calmly and explain I need it/Break his pencil/Shout at him',
'أستطيع أن أطلب حقّي بهدوء.|Ich kann ruhig für mich einstehen.|I can stand up for myself calmly.'],
[4,'أروي القصة|Ich erzähle die Geschichte|Retell the story',((isGirl?"اختاري الأحداث من الأوّل إلى الأخير.":"اختر الأحداث من الأوّل إلى الأخير.")+"|Wähle die Ereignisse der Reihe nach.|Choose the events from first to last."),'order','دعا أيوب ربّه، فأكرمه الله برحمته.|Ayyub betete zu Allah, der ihm Barmherzigkeit schenkte.|Ayyub called on Allah, who showed him mercy.']
];
});

const order='أصاب أيوب الضرّ/دعا ربّه/أمره الله أن يضرب الأرض برجله/كان له ماء للاغتسال والشرب/كشف الله عنه الضرّ|Ayyub litt/Er rief Allah an/Allah befahl ihm, mit dem Fuß aufzustampfen/Er bekam Wasser zum Waschen und Trinken/Allah nahm sein Leid|Ayyub suffered/He prayed to Allah/Allah told him to strike the ground with his foot/He received water to wash with and drink/Allah lifted his hardship';
function open({lang='ar',onClose,onComplete}={}){
if(document.querySelector('.ay67'))return;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)]||s.split('|')[0];
const num=i=>i.toLocaleString(lang==='ar'?'ar-EG':lang);
const d=document.createElement('dialog');d.className='ay67';d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(title));document.body.append(d);
d.onclose=()=>{d.remove();onClose?.()};
function el(parent,tag,txt='',cls=''){let e=document.createElement(tag);e.className=cls;e.textContent=txt;parent.append(e);return e}
function btn(parent,txt,fn,cls=''){let b=el(parent,'button',txt,cls);b.type='button';b.onclick=()=>fn(b);return b}
el(d,'style',`
dialog.ay67{margin:auto;inset:0;box-sizing:border-box;padding:0;width:min(94vw,900px);max-width:98vw;max-height:96dvh;overflow:auto;background:#fff9ed;color:#362a20;border:0;border-radius:22px;box-shadow:0 12px 60px #31231355;font:600 clamp(17px,2.1vw,21px)/1.52 "Baloo Bhaijaan 2",Tahoma,sans-serif;text-align:center}
.ay67::backdrop{background:#281d13ac}
.ay67 .top67{display:flex;align-items:center;justify-content:space-between;padding:8px 3%;gap:8px;color:#146457;background:#fff1d7}
.ay67 button{font:inherit;line-height:1.38;color:#294941;background:white;border:2px solid #d6ccae;border-radius:15px;min-height:46px;padding:8px 15px;cursor:pointer;touch-action:manipulation;box-shadow:0 2px 0 #e7dcc6;max-width:100%;height:auto;white-space:normal}
.ay67 button:focus-visible{outline:3px solid #df9330}
.ay67 .main67,.ay67 .yes67{background:#12685b;color:white;border-color:#12685b;opacity:1}
.ay67 .main67{width:100%;margin-top:10px}
.ay67 .scene67{position:relative;aspect-ratio:2.25;background-size:201% 302%;border-radius:16px;overflow:hidden;width:100%}
.ay67 .box67{padding:2.6%;display:grid;align-items:center;gap:18px}
.ay67 .body67{min-width:0}
.ay67 h2{color:#116356;font-weight:700;line-height:1.35;font-size:1.35em;margin:0}
.ay67 p{font:inherit;margin:8px 0}
.ay67 .opts67{display:flex;flex-wrap:wrap;gap:9px;justify-content:center;margin:10px 0}
.ay67 .opts67 button{flex:1 1 200px}
.ay67 .hot67{position:absolute;background:transparent;box-shadow:none;border:0;padding:0;display:grid;place-items:center}
.ay67 .hot67 span{background:#fffaf0;border:3px solid white;box-shadow:0 1px 5px #48270088;border-radius:50%;width:21px;height:21px;color:transparent;background-color:#16685699}
.ay67 .hot67.yes67 span{width:auto;height:auto;border-radius:12px;padding:3px 8px;background:#12685b;color:white;font-size:16px}
.ay67 .note67{color:#136253}
.ay67 .verse67{font:normal 1.28em/1.9 serif;background:#f8edd3;padding:6px;border-radius:12px;margin:6px 0;color:#43301b}
.ay67 .verse67:empty{display:none}
.ay67 .bar67{height:5px;background:#168276}
@media(min-width:780px) and (orientation:landscape){.ay67 .box67{grid-template-columns:1fr 1fr}.ay67 .scene67{aspect-ratio:2.25}.ay67 .opts67 button{flex-basis:160px}}
@media(max-width:500px){.ay67 .box67{padding:4%;gap:12px}.ay67 .top67{font-size:16px}.ay67 .opts67 button{flex-basis:135px}}
`);
const top=el(d,'div','','top67');
btn(top,t('خروج|Zurück|Exit'),()=>d.close());el(top,'b',t(title));let count=el(top,'b');count.dir='ltr';
const bar=el(d,'div','','bar67'),box=el(d,'div','','box67'),pic=el(box,'div','','scene67'),body=el(box,'div','','body67');
pic.style.backgroundImage='url("'+src+'")';
function show(i){
      HHPlace.put('l21',i);
d.scrollTop=0;pic.replaceChildren();body.replaceChildren();
const [scene,name,story,task,why]=pages[i]||[4,'تعلّمت الصبر|Geduld gelernt|Learning patience','أدعو الله عند الشدّة، وأطلب المساعدة، وأحاول من جديد. الحمد لله على نعمه.|Ich bete zu Allah, bitte um Hilfe und versuche es erneut. Alhamdulillah für Seine Gaben.|I pray to Allah, ask for help and try again. Alhamdulillah for His gifts.'];
pic.style.backgroundPosition=(scene%2)*100+'% '+Math.floor(scene/2)*50+'%';
count.textContent=num(Math.min(i+1,pages.length))+' / '+num(pages.length);bar.style.width=100*i/pages.length+'%';
el(body,'h2',t(name));el(body,'p',t(story));
if(!task){
 if(window.HUDHUDFinish){d.close();window.HUDHUDProgress.mark('l21');onComplete?.();return}
 btn(body,t('إنهاء|Fertig|Finish'),()=>d.close(),'main67');return
}
const verse=s=>{let v=el(body,'div',s,'verse67');v.dir='rtl';v.lang='ar';return v};
if(i===4)verse('ارْكُضْ بِرِجْلِكَ ۖ هَٰذَا مُغْتَسَلٌ بَارِدٌ وَشَرَابٌ');
let seq=task==='dua'||task==='order',line=seq?verse(''):null;
if(task==='order'){line.dir=d.dir;line.lang=lang;line.className='note67'}
if(task==='dua'){
 line.textContent=dua.join(' ');
 btn(body,t('أخفي الدعاء|Gebet ausblenden|Hide prayer'),b=>{
 const hide=b.dataset.hidden!=='1';b.dataset.hidden=hide?'1':'0';
 line.textContent=hide?dua.slice(0,n).join(' '):dua.join(' ');
 b.textContent=hide?t((window.HUDHUDPlayer.address("أظهر الدعاء","أظهري الدعاء")+"|Gebet anzeigen|Show prayer")):t('أخفي الدعاء|Gebet ausblenden|Hide prayer')
 },'hint67')
}
const opts=el(body,'div','','opts67'),note=el(body,'div','','note67');note.setAttribute('role','status');
let n=0;
function done(){
 opts.remove();body.querySelector('.hint67')?.remove();note.textContent=t(why);
 const next=btn(body,i===10?t('ماذا تعلّمت؟|Was habe ich gelernt?|What did I learn?'):t('التالي|Weiter|Next'),()=>show(i+1),'main67');
 next.scrollIntoView({block:'nearest'})
}
if(task==='find'||task==='spring'){
 let gifts=i===0?t('الماء/الفاكهة/الخبز|Wasser/Obst/Brot|Water/Fruit/Bread').split('/'):[t('النبع|Quelle|Spring')];
 gifts.forEach((g,k)=>{
 const b=btn(pic,'',b=>{b.disabled=true;b.classList.add('yes67');b.firstChild.textContent=g;if(++n===gifts.length)done()},'hot67');
 el(b,'span');b.setAttribute('aria-label',g);
 b.style.cssText='left:'+(i===0?[5,34,70][k]:36)+'%;width:'+(i===0?[28,35,28][k]:30)+'%;top:'+(i===0&&k===2?49:16)+'%;bottom:14%'
 });return
}
const words=task==='dua'?dua:t(task==='order'?order:task).split('/'),need=seq?words.length:[4,7].includes(i)?2:1;
let keys=words.map((_,k)=>k);for(let j=keys.length-1;j>0;j--){let r=Math.floor(Math.random()*(j+1));[keys[j],keys[r]]=[keys[r],keys[j]]}
if(seq&&keys.every((v,k)=>v===k))keys.reverse();
keys.forEach(k=>{
 let b=btn(opts,words[k],b=>{
 if(seq?k!==n:k>=need){note.textContent=seq?t((window.HUDHUDPlayer.address("ما العبارة التالية؟ جرّب من جديد.","ما العبارة التالية؟ جرّبي من جديد.")+"|Was kommt als Nächstes? Versuche es erneut.|Which part comes next? Try again.")):HUDHUDQuiz.hint(note,i===1?"patience":"blessing",t((window.HUDHUDPlayer.address("فكّر في الموقف وجرّب اختياراً آخر.","فكّري في الموقف وجرّبي اختياراً آخر.")+"|Denk noch einmal nach. Wähle etwas anderes.|Think it over and try another choice.")),lang,i);return}
 n++;b.disabled=true;b.classList.add('yes67');note.textContent='';
 if(seq){line.textContent=words.slice(0,n).join(task==='dua'?' ':' · ');b.remove();let h=body.querySelector('.hint67');if(h){h.dataset.hidden='1';h.textContent=t((window.HUDHUDPlayer.address("أظهر الدعاء","أظهري الدعاء")+"|Gebet anzeigen|Show prayer"))}}
 if(n===need)done()
 });
 if(task==='dua'){b.lang='ar';b.dir='rtl'}
})
}
d.showModal();const cp=HHPlace.get('l21',pages.length-1);
    if(cp?.at)HHPlace.restart(d,lang,()=>show(0));
    show(cp?.at||0)
}
window.HUDHUDL21={open};
if(location.hash==='#l21'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
