(()=>{
const art=['orchard','hope'].map(k=>new URL('../assets/l18/'+k+'.webp',document.currentScript.src).href);
let cases;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
cases=("0 17 17\nخلف الباب|Hinter dem Tor|Behind the gate\nكان لقومٍ بستانٌ نضج ثمره. سمّاه القرآن «الجَنّة» هنا، أي البستان. وجعل الله هذه النعمة اختباراً لهم.|Mehreren Menschen gehörte ein Garten. Die Früchte waren reif. Mit dieser Gabe prüfte Allah die Besitzer.|Some people owned a garden. Its fruit was ripe. Allah tested the owners through this gift.\n"+(isGirl?"المسي مقبض الباب لتكتشفي الثمر.":"المس مقبض الباب لتكتشف الثمر.")+"|Tippe auf den Griff und entdecke die Frucht.|Tap the handle to discover the fruit.\nهذه رُمّانة من خيال الرسّام. لم تحدّد الآيات نوع الثمر.|Der Granatapfel ist eine Bildidee. Die Verse nennen keine Fruchtsorte.|The artist chose a pomegranate. The verses do not name a fruit.\n\n2 17 18\nموعد القطاف|Zeit für die Ernte|Harvest time\nأقسم أصحاب البستان أن يقطفوا الثمار في الصباح. كانوا واثقين أن كلّ شيء سيكون كما خطّطوا، ولم يقولوا إن شاء الله.|Die Besitzer schworen, am Morgen zu ernten. Sie hielten ihren Plan für sicher und sagten nicht „So Allah will“.|The owners swore to pick the fruit in the morning. They felt certain of their plan and did not say “if Allah wills”.\nما معنى «لَيَصْرِمُنَّهَا»؟/ليقطفنّ ثمارها/ليسقوا أشجارها/ليبنوا سورها|Was wollten sie tun?/Die Früchte pflücken/Die Bäume gießen/Eine Mauer bauen|What did they plan to do?/Pick the fruit/Water the trees/Build a wall\nأعدّوا خطتهم للقطاف. فماذا جرى في الليل؟|Die Ernte war geplant. Was geschah in der Nacht?|They had planned the harvest. What happened at night?\n\n3 19 19\nوهم نائمون|Während sie schliefen|While they slept\nنام أصحاب البستان. وأصاب بستانهم بلاءٌ من عند الله وهم لا يشعرون.|Die Besitzer schliefen. Ein Unheil von Allah traf ihren Garten, ohne dass sie es merkten.|As the owners slept, a calamity from Allah struck their garden without their knowledge.\n"+(isGirl?"المسي القمر لتري البستان ليلاً.":"المس القمر لترى البستان ليلاً.")+"|Tippe auf den Mond und schau in den Garten.|Tap the moon to look at the garden at night.\nلم يرَ أصحاب البستان ما حدث. لننظر ماذا بقي عند الفجر.|Sie sahen es nicht. Was war bei Tagesanbruch übrig?|They did not see it. What was left at dawn?\n\n4 19 20\nما الذي تغيّر؟|Was hat sich verändert?|What changed?\nأصبح البستان كالصّريم. ذهب ثمره، وكأنّه قُطع كلّه.|Am Morgen waren die Früchte fort, als hätte man alles abgeerntet.|By morning the fruit was gone, as though it had all been cut away.\n"+(isGirl?"حرّكي الفاصل أو المسي «الفجر». ماذا فُقد؟":"حرّك الفاصل أو المس «الفجر». ماذا فُقد؟")+"/الثمر/الجبال/باب البستان|Schiebe den Regler oder tippe auf „Morgen“. Was fehlt?/Die Früchte/Die Berge/Das Tor|Move the slider or tap “Dawn”. What is gone?/The fruit/The mountains/The gate\nبقي المكان نفسه، لكن لم يبقَ ثمرٌ يقطفونه.|Es war derselbe Ort. Doch es gab nichts mehr zu ernten.|It was the same place, but there was nothing left to pick.\n\n6 21 22\nنداء الصباح|Der Ruf am Morgen|The morning call\nنادى بعضهم بعضاً أن يخرجوا مبكّرين للقطاف. لم يكونوا يعلمون ما أصاب بستانهم.|Sie riefen einander früh zur Ernte. Sie wussten noch nichts vom Unglück im Garten.|They called each other to set out early for the harvest. They still did not know what had happened.\n"+(isGirl?"رتّبي ما حدث حتى الآن.":"رتّب ما حدث حتى الآن.")+"/أقسموا أن يقطفوا الثمر/هلك الثمر وهم نائمون/تنادوا في الصباح|Was geschah zuerst?/Sie schworen zu ernten/Im Schlaf verloren sie die Ernte/Sie riefen einander am Morgen|Put the events in order./They swore to harvest/The crop was lost as they slept/They called each other at dawn\nنحن نعرف ما حدث في الليل. وهم ما زالوا يتوقّعون حصاداً وفيراً.|Wir wissen, was nachts geschah. Sie erwarten noch eine reiche Ernte.|We know what happened that night. They still expect a plentiful harvest.\n\n7 23 25\nسرّ في الطريق|Ein Geheimnis unterwegs|A secret on the way\nخرجوا يتهامسون، وعزموا ألّا يدخل البستانَ ذلك اليوم أيُّ مسكين. وظنّوا أنّهم قادرون على ذلك.|Unterwegs flüsterten sie. Sie waren fest entschlossen, heute keinen armen Menschen in den Garten zu lassen. Sie glaubten, das könnten sie bestimmen.|They whispered on their way. They were determined to keep anyone in need out of the garden that day. They thought they could do it.\nما الخطأ في خطّتهم؟/تعمدوا حرمان المحتاج/خرجوا باكراً/تحدّثوا بصوت خافت|Was war an ihrem Plan falsch?/Sie wollten Bedürftige ausschließen/Sie gingen früh los/Sie sprachen leise|What was wrong with their plan?/They meant to keep people in need out/They left early/They spoke quietly\nالخطأ في قصدهم حرمان المسكين. أمّا الخروج باكراً فلا حرج فيه.|Sie wollten nichts abgeben. Früh aufzubrechen war in Ordnung.|They meant to deny others a share. Leaving early was fine.\n\n8 26 27\nهل أخطأنا الطريق؟|Sind wir falsch?|Are we lost?\nحين رأوا البستان ظنّوا أوّلاً أنّهم أخطؤوا الطريق. ثم أدركوا أنّه بستانهم، وأنّهم حُرموا ثمره.|Zuerst dachten sie, sie hätten sich verirrt. Dann erkannten sie ihren Garten. Sie selbst hatten die Ernte verloren.|At first they thought they had taken a wrong turn. Then they recognised their garden. They themselves had lost the harvest.\n"+(isGirl?"افتحي المزلاج، ثم اختاري ما فهموه أخيراً.":"افتح المزلاج، ثم اختر ما فهموه أخيراً.")+"/هذا بستاننا وقد فَقَدنا ثمره/هذا بستان آخر/سبقنا المساكين إلى القطاف|Öffne den Riegel. Was erkannten sie zuletzt?/Unser Garten hat keine Früchte mehr/Das ist ein anderer Garten/Arme Menschen haben schon geerntet|Open the latch. What did they finally realise?/Our garden has lost its fruit/This is a different garden/People in need picked it first\nأرادوا أن يمنعوا غيرهم، فإذا هم المحرومون.|Sie wollten anderen nichts geben. Nun standen sie selbst mit leeren Händen da.|They meant to deny others a share and ended up empty-handed.\n\n10 28 29\nصوت النصيحة|Ein guter Rat|A wise reminder\nذكّرهم أعدلهم رأياً بتسبيح الله. فسبّحوا ربّهم واعترفوا بأنهم ظلموا.|Der Verständigste erinnerte sie daran, Allah zu preisen. Sie priesen ihren Herrn und gaben ihr Unrecht zu.|The wisest among them reminded them to glorify Allah. They glorified their Lord and admitted their wrongdoing.\nما الذي يدلّ على اعترافهم؟/«إِنَّا كُنَّا ظَالِمِينَ»/«إِنَّا لَضَالُّونَ»/«بَلْ نَحْنُ مَحْرُومُونَ»|Womit gaben sie ihr Unrecht zu?/Wir haben Unrecht getan/Wir haben uns verirrt/Wir haben die Ernte verloren|Which words admit fault?/We did wrong/We lost our way/We lost the harvest\nأستطيع أن أقول «أخطأتُ» ثم أبحث عن طريقة لإصلاح خطئي.|Ich kann meinen Fehler zugeben und ihn wiedergutmachen.|I can admit a mistake and find a way to make it right.\n\n12 30 31\nمن اللوم إلى الندم|Vom Vorwurf zur Reue|From blame to regret\nأخذ بعضهم يلوم بعضاً. ثم ندموا واعترفوا جميعاً بأنهم تجاوزوا الحدّ.|Sie machten einander Vorwürfe. Dann bereuten sie ihren Plan und gaben zu, zu weit gegangen zu sein.|They blamed each other. Then they regretted their plan and admitted they had gone too far.\nلو شاركتُ في خطأ، ماذا أقول؟/أنا أيضاً أخطأتُ، فلنُصلح ما فعلنا/كلّ الذنب على صديقي/سأُخفي ما حدث|Was sage ich, wenn ich beteiligt war?/Auch ich habe einen Fehler gemacht. Wir bringen das in Ordnung/Mein Freund ist an allem schuld/Ich verrate nichts|What can I say if I helped cause a problem?/I made a mistake too. Let’s fix it/It is all my friend’s fault/I will hide what happened\nأبدأ بنفسي، حتى لو أخطأ غيري أيضاً.|Ich beginne bei mir, auch wenn andere Fehler gemacht haben.|I start with my part, even if others made mistakes too.\n\n13 32 32\nباب الرجاء|Hoffnung|Hope\nرجعوا إلى الله ورجوا أن يُبدلهم خيراً من بستانهم.|Sie wandten sich wieder Allah zu und hofften, dass Er ihnen etwas Besseres geben würde.|They turned back to Allah and hoped He would give them something better in return.\nماذا تخبرنا الآية؟/رجوا من الله خيراً منه/عاد الثمر في الغد/أخذوا بستانين|Was sagt der Vers?/Sie hofften auf etwas Besseres von Allah/Am nächsten Tag war das Obst wieder da/Sie bekamen zwei Gärten|What does the verse tell us?/They hoped for something better from Allah/The fruit grew back the next day/They received two gardens\nالآية تنقل رجاءهم، ولا تخبرنا ماذا حصلوا عليه بعد ذلك.|Der Vers nennt ihre Hoffnung. Was sie danach bekamen, steht dort nicht.|The verse tells us what they hoped for. It does not say what they received next.\n\n14 33 33\nماذا تعلّمتُ؟|Was lerne ich daraus?|What can I learn?\n"+(isGirl?"تختم الآيات بتحذير من العقاب، وتذكّري بأنّ عذاب الآخرة أكبر. أتعلّم أن أشكر الله وأحسن إلى المحتاج.":"تختم الآيات بتحذير من العقاب، وتذكّر بأنّ عذاب الآخرة أكبر. أتعلّم أن أشكر الله وأحسن إلى المحتاج.")+"|Zum Schluss warnen die Verse vor der Strafe und erinnern daran, dass die Strafe im Jenseits größer ist. Ich will Allah danken und Bedürftigen helfen.|The verses end with a warning that the punishment of the Hereafter is greater. I can thank Allah and help people in need.\nخسر جارنا محصوله. كيف أتصرف؟/أساعده ولا أحكم عليه/أتّهمه بالبخل/أقول إنني أعرف سبب مصيبته|Unser Nachbar verliert seine Ernte. Was tue ich?/Ich helfe ihm, ohne ihn zu verurteilen/Ich nenne ihn geizig/Ich behaupte, den Grund zu kennen|Our neighbour loses his harvest. What should I do?/Help without judging him/Call him selfish/Claim I know why it happened\nلا أعرف سبب مصيبة غيري. أستطيع أن أقف إلى جانبه.|Ich weiß nicht, warum ihm das passiert ist. Ich kann ihm beistehen.|I do not know why this happened to him. I can stand by him.\n\n15 17 33\nدوري الآن|Jetzt bin ich dran|My turn\nموقف من حياتي بعد القصة. وافقت أسرتي أن نشارك جيراننا بعض الثمر. كيف أجهّز لهم سلّة تحفظ كرامتهم؟|Eine Aufgabe aus meinem Alltag. Meine Familie möchte Obst mit den Nachbarn teilen. Wie bereite ich das Geschenk respektvoll vor?|An activity from my life after the story. My family wants to share fruit with our neighbours. How can I do it respectfully?\n"+(isGirl?"رتّبي خطوات الهدية.":"رتّب خطوات الهدية.")+"/أختار ثمراً طيّباً/أضعه في سلّة نظيفة/أقدّمه بلطف دون إحراج|Ordne die Schritte./Gutes Obst auswählen/In einen sauberen Korb legen/Unauffällig und freundlich schenken|Put the steps in order./Choose good fruit/Pack it in a clean basket/Offer it kindly and discreetly\nصار عندنا سلّتان. واحدة لبيتنا وأخرى نهديها لجيراننا.|Jetzt haben wir zwei Körbe. Einen für uns und einen für die Nachbarn.|Now we have two baskets. One for home and one for our neighbours.\n").trim().split('\n\n').map(s=>s.split('\n'));
});

function open(o={}){return HUDHUDResources.use("quran",()=>present(o),o.onClose,o.lang)}
function present({lang='ar',onClose,onComplete}={}){
if(document.querySelector('.tale63'))return;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)]||s.split('|')[0],N=i=>i.toLocaleString(lang==='ar'?'ar-EG':'en');
function E(p,tag,c='',s=''){let e=document.createElement(tag);e.className=c;e.textContent=s;p.append(e);return e}
function B(p,s,f,c=''){let b=E(p,'button',c,s);b.type='button';b.onclick=f;return b}
function mix(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function picture(p,i){let e=E(p,'div','art');e.style.backgroundImage='url("'+art[Math.floor(i/9)]+'")';e.style.backgroundPosition=(i%3*50)+'% '+(Math.floor(i%9/3)*50)+'%';return e}
const d=E(document.body,'dialog','tale63');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.showModal();d.onclose=()=>{d.remove();onClose?.()};
const title=t('أصحاب البستان|Die Gartenbesitzer|The Owners of the Garden'),key='hh-story63',audio=new Audio();
let main,R,L,pic,note,i=0,reached=0,player;
try{reached=Math.min(12,Math.max(0,parseInt(localStorage.getItem(key))||0))}catch{}
function save(){try{localStorage.setItem(key,reached)}catch{}}
function stop(){if(player){player.textContent=player.dataset.txt;player=null}audio.onended=audio.onerror=null;audio.pause();audio.removeAttribute('src');audio.load()}
d.onclose=()=>{stop();d.remove();onClose?.()};
function frame(label,count,back){
stop();d.replaceChildren();let top=E(d,'header');B(top,back?t('الفهرس|Inhalt|Contents'):t('خروج|Zurück|Exit'),back||(()=>d.close()),'back');E(top,'strong','',label);E(top,'span','',count);
main=E(d,'section');d.scrollTop=0;d.oncancel=back?e=>{e.preventDefault();back()}:null
}
function layout(img){let g=E(main,'div','split');L=E(g,'div','left');pic=picture(L,img);R=E(g,'div','right');note=E(R,'div','note');note.setAttribute('role','status')}
function swap(j){pic.remove();pic=picture(L,j);L.prepend(pic)}
function menu(){
frame(title,N(reached)+' / '+N(12));
let hero=E(main,'div','hero');picture(hero,0);let block=E(hero,'div');
E(block,'small','',t('سورة القلم · ١٧–٣٣|Sure al-Qalam · 17–33|Surah Al-Qalam · 17–33'));
E(block,'h2','',t('أين ذهب الثمر؟|Wo sind die Früchte?|Where did the fruit go?'));
E(block,'p','',t('وعدوا أنفسهم بحصاد الصباح. ماذا وجدوا عند الباب؟|Sie planten die Ernte. Was fanden sie am Morgen vor?|They planned a harvest. What did they find at dawn?'));
B(block,t(reached===12?(window.HUDHUDPlayer.address("رتّب القصة","رتّبي القصة")+"|Geschichte ordnen|Order the story"):reached?'أتابع الحكاية|Weiterlesen|Continue':'أفتح الحكاية|Buch öffnen|Open story'),()=>page(reached),'primary start');
let cards=E(main,'div','chapters');
cases.forEach((c,j)=>{let b=B(cards,'',()=>page(j),'tile');picture(b,+c[0].split(' ')[0]);E(b,'span','',(j<reached?'✓ ':N(j+1)+' · ')+t(c[1]));b.disabled=j>reached});
E(main,'small','',t('الرسوم للتخيّل. النص القرآني في تبويب الآيات.|Die Bilder sind Illustrationen. Den Korantext findest du unter Verse.|The pictures are illustrations. Open Verses for the Quran text.'))
}
/* Tanzil Quran Text (Simple 1.0.2) · https://tanzil.net/
https://github.com/rizaumami/quran-epub/blob/master/src/quran/quran-simple.txt
Git blob 5fef7cd38d506248be7b1a3db379e7611a7a4b3f
# PLEASE DO NOT REMOVE OR CHANGE THIS COPYRIGHT BLOCK
#====================================================================
#
#  Tanzil Quran Text (Simple, version 1.0.2)
#  Copyright (C) 2008-2010 Tanzil.net
#  License: Creative Commons Attribution 3.0
#
#  This copy of quran text is carefully produced, highly 
#  verified and continuously monitored by a group of specialists 
#  at Tanzil project.
#
#  TERMS OF USE:
#
#  - Permission is granted to copy and distribute verbatim copies 
#    of this text, but CHANGING IT IS NOT ALLOWED.
#
#  - This quran text can be used in any website or application, 
#    provided its source (Tanzil.net) is clearly indicated, and 
#    a link is made to http://tanzil.net to enable users to keep
#    track of changes.
#
#  - This copyright notice shall be included in all verbatim copies 
#    of the text, and shall be reproduced appropriately in all files 
#    derived from or containing substantial portion of this text.
#
#  Please check updates at: http://tanzil.net/updates/
# 
#====================================================================
 */
const simpleVerses=Object.freeze({
  "17": "إِنَّا بَلَوْنَاهُمْ كَمَا بَلَوْنَا أَصْحَابَ الْجَنَّةِ إِذْ أَقْسَمُوا لَيَصْرِمُنَّهَا مُصْبِحِينَ",
  "18": "وَلَا يَسْتَثْنُونَ",
  "19": "فَطَافَ عَلَيْهَا طَائِفٌ مِنْ رَبِّكَ وَهُمْ نَائِمُونَ",
  "20": "فَأَصْبَحَتْ كَالصَّرِيمِ",
  "21": "فَتَنَادَوْا مُصْبِحِينَ",
  "22": "أَنِ اغْدُوا عَلَى حَرْثِكُمْ إِنْ كُنْتُمْ صَارِمِينَ",
  "23": "فَانْطَلَقُوا وَهُمْ يَتَخَافَتُونَ",
  "24": "أَنْ لَا يَدْخُلَنَّهَا الْيَوْمَ عَلَيْكُمْ مِسْكِينٌ",
  "25": "وَغَدَوْا عَلَى حَرْدٍ قَادِرِينَ",
  "26": "فَلَمَّا رَأَوْهَا قَالُوا إِنَّا لَضَالُّونَ",
  "27": "بَلْ نَحْنُ مَحْرُومُونَ",
  "28": "قَالَ أَوْسَطُهُمْ أَلَمْ أَقُلْ لَكُمْ لَوْلَا تُسَبِّحُونَ",
  "29": "قَالُوا سُبْحَانَ رَبِّنَا إِنَّا كُنَّا ظَالِمِينَ",
  "30": "فَأَقْبَلَ بَعْضُهُمْ عَلَى بَعْضٍ يَتَلَاوَمُونَ",
  "31": "قَالُوا يَا وَيْلَنَا إِنَّا كُنَّا طَاغِينَ",
  "32": "عَسَى رَبُّنَا أَنْ يُبْدِلَنَا خَيْرًا مِنْهَا إِنَّا إِلَى رَبِّنَا رَاغِبُونَ",
  "33": "كَذَلِكَ الْعَذَابُ وَلَعَذَابُ الْآخِرَةِ أَكْبَرُ لَوْ كَانُوا يَعْلَمُونَ"
});
function verses(a,z){
let box=E(L,'details','verses');E(box,'summary','',t('آيات القصة وتلاوة الحصري|Verse und Rezitation von Al-Husary|Verses and Al-Husary recitation')+' · '+N(a)+(a===z?'':'–'+N(z)));
box.ontoggle=()=>{if(!box.open){stop();return}box.scrollIntoView({block:'nearest'})};
for(let k=a;k<=z;k++){
let p=E(box,'p','ayah hh-sacred',simpleVerses[k]+' ﴿'+k.toLocaleString('ar-EG')+'﴾');p.dir='rtl';p.lang='ar';
let b=B(box,t((window.HUDHUDPlayer.address("استمع للآية","استمعي للآية")+"|Vers hören|Play verse"))+' '+N(k),()=>{let same=player===b;stop();if(same)return;
player=b;b.textContent=t('إيقاف|Stopp|Stop');status.textContent='';
const fail=()=>{if(player!==b)return;stop();status.textContent=t((window.HUDHUDPlayer.address("تعذّر الصوت. تابع القراءة أو تحقّق من الاتصال.","تعذّر الصوت. تابعي القراءة أو تحقّقي من الاتصال.")+"|Ton fehlt. Lies weiter oder prüfe die Verbindung.|Audio unavailable. Read on or check the connection."))};
audio.onended=stop;audio.onerror=fail;audio.src='https://everyayah.com/data/Husary_64kbps/0680'+k+'.mp3';audio.play().catch(e=>{if(e.name!=='AbortError')fail()})
},'listen');b.dataset.txt=b.textContent;let status=E(box,'small')
}
const link=E(box,'a','verse-credit','Tanzil.net · Simple');link.href='https://tanzil.net/';link.target='_blank';link.rel='noopener noreferrer';
return box
}
function done(s){
if(R.querySelector('.next'))return;
note.textContent=s;note.className='note good';R.querySelectorAll('button').forEach(b=>b.disabled=true);
let b=B(R,t(i===11?(window.HUDHUDPlayer.address("رتّب القصة","رتّبي القصة")+"|Geschichte ordnen|Order the story"):'الصفحة التالية|Weiter|Turn page'),()=>{reached=Math.max(reached,i+1);save();page(i+1)},'primary next');
b.scrollIntoView({block:'nearest'})
}
function order(labels,finish){
let list=E(R,'div','order'),count=0;
mix(labels.map((_,j)=>j)).forEach(j=>{let b=B(list,labels[j],()=>{
if(j!==count){note.textContent=t((window.HUDHUDPlayer.address("حدث شيء قبل ذلك. جرّب مجدداً.","حدث شيء قبل ذلك. جرّبي مجدداً.")+"|Was geschah davor? Versuch es noch einmal.|Something happened first. Try again."));return}
note.textContent='';b.disabled=true;b.classList.add('picked');list.insertBefore(b,list.children[count]);b.textContent=N(++count)+' · '+labels[j];if(count===labels.length)finish()
},'event')})
}
function page(j){
HHPlace.put('l18',j);
i=j;if(i===12)return finale();
let [spec,label,story,question,answer]=cases[i],[img,a,z]=spec.split(' ').map(Number);
frame(title,N(i+1)+' / '+N(12),menu);layout(img);
let box=verses(a,z);
E(R,'small','',t('سورة القلم|Sure al-Qalam|Surah Al-Qalam')+' · '+N(a)+(a===z?'':'–'+N(z)));
E(R,'h2','',t(label));E(R,'p','story',t(story));
let [q,...opts]=t(question).split('/'),why=t(answer);
E(R,'strong','prompt',q);
function spot(x,y,action){
let btn=B(pic,'',()=>{btn.remove();action()},'spot');btn.style.left=x+'%';btn.style.top=y+'%';btn.setAttribute('aria-label',q.split('،')[0]);
}
if(i===0||i===2)return spot(...(i===0?[54,68]:[86,10]),()=>{swap(i===0?1:4);done(why)});
if(i===4||i===11)return order(opts,()=>{swap(i===4?7:16);done(why)});
function quiz(){
mix([0,1,2]).forEach(k=>{B(R,opts[k],b=>{
if(k){b.currentTarget.disabled=true;b.currentTarget.classList.add('miss');note.textContent=t((window.HUDHUDPlayer.address("ارجع إلى القصة أو استمع إلى الآية وجرّب من جديد.","ارجعي إلى القصة أو استمعي إلى الآية وجرّبي من جديد.")+"|Lies noch einmal oder hör den Vers und versuche es erneut.|Read again or listen to the verse, then try again."));return}
b.currentTarget.classList.add('picked');if(i===7)swap(11);if(i===9)swap(14);done(why)
},'opt')})
}
if(i===6)return spot(47,48,()=>{swap(9);R.querySelector('.prompt').textContent=t('ماذا فهموا أخيراً؟|Was erkannten sie zuletzt?|What did they finally realise?');quiz()});
if(i===3){
let after=picture(pic,5);after.classList.add('dawn');let seam=E(pic,'div','seam');
let bar=E(L,'div','slider');L.insertBefore(bar,box);
B(bar,t('الليل|Nacht|Night'),()=>set(0),'night');
let slider=E(bar,'input');slider.type='range';slider.setAttribute('aria-label',t((window.HUDHUDPlayer.address("قارن الليل بالفجر","قارني الليل بالفجر")+"|Nacht und Morgen vergleichen|Compare night and dawn")));
B(bar,t('الفجر|Morgen|Dawn'),()=>set(100),'sunrise');
function set(v){slider.value=v;after.style.clipPath='inset(0 '+(100-v)+'% 0 0)';seam.style.left=v+'%';seam.hidden=v===100||!v;if(v>=50&&!R.querySelector('.opt'))quiz()}
slider.oninput=()=>set(+slider.value);set(34);
pic.style.touchAction='pan-y';
function slide(e){let r=pic.getBoundingClientRect();set(Math.max(0,Math.min(100,Math.round((e.clientX-r.left)*100/r.width))))}
pic.onpointerdown=e=>{if(e.isPrimary){pic.setPointerCapture(e.pointerId);slide(e)}};
pic.onpointermove=e=>{if(pic.hasPointerCapture(e.pointerId))slide(e)};
return
}
quiz()
}

function finale(){HHPlace.put('l18',cases.length);
frame(title,N(12)+' / '+N(12),menu);layout(0);E(R,'h2','',t('أروي الحكاية بالترتيب|Was geschah zuerst?|Retell the story in order'));
order(t('أقسموا على القطاف/هلك الثمر ليلاً/تنادوا صباحاً/تهامسوا في الطريق/رأوا البستان/اعترفوا ورجوا الخير|Sie schworen zu ernten/Die Ernte ging nachts verloren/Sie riefen einander morgens/Sie flüsterten unterwegs/Sie sahen den Garten/Sie gaben ihren Fehler zu und hofften auf Gutes|They swore to harvest/The crop was lost at night/They called each other at dawn/They whispered on the way/They saw the garden/They admitted fault and hoped for good').split('/'),()=>{
function finish(){if(!d.open)return;try{localStorage.removeItem(key)}catch{}d.close();window.HUDHUDProgress.mark('l18',false,{notes:Array.from(R.querySelectorAll('h1,h2,h3,blockquote,p'),e=>e.textContent)});onComplete?.()}
frame(title,'✓',finish);layout(17);E(R,'h2','',t('وسام ثمرة العطاء|Medaille des Teilens|Fruit of generosity medal'));
E(R,'p','',t('أشكر الله على نعمه، وأشارك غيري، وأعترف بخطئي وأُصلحه.|Ich danke Allah, teile mit anderen und mache meine Fehler wieder gut.|I thank Allah, share with others and make up for my mistakes.'));
if(window.HUDHUDFinish){finish();return}B(R,t('إنهاء|Fertig|Finish'),finish,'primary finish')
})
}
const checkpoint=HHPlace.get('l18',cases.length)||(!HHPlace.done('l18')&&reached?{at:reached}:null);
if(checkpoint){HHPlace.restart(d,lang,()=>{HHPlace.clear('l18');reached=0;save();page(0)});if(checkpoint.at===cases.length)finale();else page(checkpoint.at)}else menu()
}
window.HUDHUDL18={open};
if(location.hash==='#l18'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
