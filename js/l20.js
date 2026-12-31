(()=>{
const art=['cave','home','trust'].map(k=>new URL('../assets/l20/'+k+'.webp',document.currentScript.src).href);
let cases;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
cases=("0\nمع حلول الليل|Bei Einbruch der Nacht|As night fell\nحكى لنا النبي ﷺ عن ثلاثة رجال ممّن عاشوا قبلنا. كانوا في سفر، ولمّا حلّ الليل دخلوا غاراً ليبيتوا فيه.|Der Prophet ﷺ erzählte von drei Männern aus früherer Zeit. Auf ihrer Reise suchten sie bei Einbruch der Nacht in einer Höhle Schutz.|The Prophet ﷺ told of three men who lived long ago. Night fell on their journey, so they went into a cave to sleep.\n"+(isGirl?"أين مدخل الغار؟ المسيه.":"أين مدخل الغار؟ المسه.")+"|Tippe auf den Höhleneingang.|Tap the entrance to the cave.\nدخل الثلاثة معاً. والغار تجويف في الجبل.|Alle drei gingen hinein. Eine Höhle ist ein Hohlraum im Berg.|All three went inside. A cave is a hollow space in the mountain.\n\n2\nصخرة على الجبل|Ein Fels am Berg|A boulder above\nبينما كانوا في الغار، انحدرت صخرة عظيمة من الجبل.|Als sie in der Höhle waren, rollte ein großer Felsbrocken vom Berg herab.|While they were inside, a huge boulder rolled down the mountain.\n"+(isGirl?"المسي الصخرة لتري ما حدث.":"المس الصخرة لترى ما حدث.")+"|Tippe auf den Felsbrocken. Was geschah dann?|Tap the boulder to see what happened.\nسدّت الصخرة باب الغار، فلم يستطيعوا الخروج.|Der Fels versperrte den Eingang. Sie saßen fest.|The boulder blocked the entrance. They were trapped.\n\n3\nإلى مَن يلجؤون؟|An wen wenden sie sich?|Who could help?\nاتّفقوا أن يدعو كلّ واحد منهم الله، ويذكر عملاً صالحاً فعله ابتغاء وجه الله. هذا هو التوسّل إلى الله بالعمل الصالح.|Jeder wollte Allah um Hilfe bitten und dabei eine gute Tat nennen, die er allein für Allah getan hatte.|Each man would ask Allah for help and mention a good deed he had done for Allah alone.\nما معنى الإخلاص هنا؟/أن أقصد بعملي رضا الله/أن أطلب مديح الناس/أن أتفوّق على أصحابي|Was heißt Aufrichtigkeit hier?/Ich möchte Allah gefallen/Ich möchte gelobt werden/Ich möchte die anderen übertreffen|What does sincerity mean here?/I want to please Allah/I want people to praise me/I want to beat my friends\nدعا الرجال الله وحده. لنسمع حكاية كلّ واحد منهم.|Sie baten Allah allein um Hilfe. Jeder hatte seine eigene Geschichte.|They called upon Allah alone. Each had a story to tell.\n\n9\nلبن الوالدين|Milch für die Eltern|Milk for his parents\nكان للأول أبوان كبيران في السنّ. اعتاد أن يقدّم لهما لبن المساء قبل سائر أهل بيته. وفي يومٍ ابتعد بحثاً عن المرعى فتأخّر.|Der erste Mann gab seinen alten Eltern abends immer zuerst Milch. Eines Tages suchte er weit entfernt nach Weideland und kam spät zurück.|The first man always served his elderly parents their evening milk first. One day he went far to find pasture and came home late.\n"+(isGirl?"المسي عصا الراعي لتكتشفي ما أعدّه.":"المس عصا الراعي لتكتشف ما أعدّه.")+"|Tippe auf den Hirtenstab. Was bereitete er vor?|Tap the shepherd’s staff to see what he prepared.\nحلب اللبن لوالديه، ثم وجدهما نائمين.|Er bereitete die frische Milch vor. Seine Eltern schliefen schon.|He got fresh milk ready for his parents, but they were already asleep.\n\n11\nليلة الانتظار|Eine lange Nacht|A night of waiting\nلم يُرِد أن يوقظهما، ولا أن يقدّم اللبن لغيرهما قبلهما. فظلّ واقفاً والقدح في يده حتى طلع الفجر.|Er wollte sie weder wecken noch jemand anderem zuerst einschenken. Mit dem Becher in der Hand wartete er bis zum Morgengrauen.|He did not want to wake them or serve anyone else first. He stood holding the cup until dawn.\n"+(isGirl?"رتّبي أحداث تلك الليلة.":"رتّب أحداث تلك الليلة.")+"/وجد والديه نائمين/انتظر والقدح في يده/استيقظا وشربا|Ordne die Ereignisse./Die Eltern schliefen/Er wartete mit dem Becher/Sie wachten auf und tranken|Put the events in order./He found his parents asleep/He waited with the cup/They woke and drank\nاستيقظ والداه وشربا اللبن. هكذا عبّر عن برّه بهما.|Als sie aufwachten, tranken sie die Milch. So zeigte er seine Fürsorge.|His parents woke and drank the milk. He had shown them great care.\n\n3\nالدعاء الأول|Die erste Bitte|The first prayer\nذكر الأول برّه بوالديه وسأل الله أن يفرّج عنهم إن كان قد فعل ذلك خالصاً له.|Der erste Mann erwähnte seine Fürsorge für die Eltern. Er bat Allah um Rettung, wenn er dies allein für Ihn getan hatte.|The first man spoke of caring for his parents. He asked Allah to relieve their distress if he had done it for Him alone.\nماذا حدث بعد دعائه؟|Was geschah nach seiner Bitte?|What happened after his prayer?\nتحرّكت الصخرة قليلاً، وبقي الممرّ أضيق من أن يخرجوا.|Der Fels bewegte sich ein wenig. Der Spalt war noch zu eng.|The rock moved a little. The gap was still too narrow to get out.\n\n14\nعام الشدّة|Ein schweres Jahr|A year of hardship\nكان الثاني يحبّ ابنة عمّه. أراد منها أمراً حرّمه الله خارج الزواج، فرفضت. ومرّ بها عام شحّ فيه الطعام، فجاءت تطلب مساعدته.|Der zweite Mann liebte seine Cousine. Er wollte etwas von ihr, das Allah außerhalb der Ehe verboten hat. Sie lehnte ab. Als das Essen knapp wurde, bat sie ihn um Hilfe.|The second man loved his cousin. He wanted something Allah forbids outside marriage. She refused. Later, when food was scarce, she came to him for help.\n"+(isGirl?"المسي السنابل اليابسة لتري أثر الشدّة.":"المس السنابل اليابسة لترى أثر الشدّة.")+"|Tippe auf die trockenen Ähren.|Tap the dry wheat to see what hardship meant.\nاحتاجت إلى المال. لا يجوز أن نستغلّ حاجة أحد لنضغط عليه.|Sie brauchte Geld. Wir dürfen niemanden wegen seiner Not unter Druck setzen.|She needed money. We must never use someone’s need to pressure them.\n\n16\nشرطٌ ظالم|Eine falsche Bedingung|An unfair condition\nأعطاها مئة وعشرين ديناراً بشرط أن توافق على طلبه. فوافقت من شدّة حاجتها، ثم ذكّرته بأنّ ما يريده لا يحلّ له.|Er gab ihr 120 Dinar, wenn sie seinem Wunsch zustimmte. Aus Not gab sie nach. Dann erinnerte sie ihn daran, dass es ihm nicht erlaubt war.|He gave her 120 dinars on condition that she agree to his request. In hardship she agreed, then reminded him that what he wanted was forbidden.\nما الواجب عليه؟/أن يتوقّف ويحترم رفضها/أن يضغط عليها بالمال/أن يتجاهل كلامها|Was muss er tun?/Aufhören und ihr Nein achten/Sie mit Geld unter Druck setzen/Ihre Worte ignorieren|What should he do?/Stop and respect her refusal/Use money to pressure her/Ignore her words\nتذكّر أمر الله فتوقّف، مع أنّه كان شديد التعلّق بها.|Er dachte an Allahs Gebot und hielt inne, obwohl er sie sehr liebte.|He remembered Allah’s command and stopped, even though he loved her dearly.\n\n17\nترك الحرام|Er verzichtet auf das Verbotene|He turned away from wrong\nابتعد عنها وترك لها الدنانير التي أعطاها. جوهر عمله أنّه كفّ عن الحرام خوفاً من الله.|Er ging fort und ließ ihr die Dinar. Aus Ehrfurcht vor Allah verzichtete er auf das Verbotene.|He left and let her keep the dinars. Out of reverence for Allah he gave up what was forbidden.\n"+(isGirl?"المسي ما تركه لها في الصورة.":"المس ما تركه لها في الصورة.")+"|Tippe auf das, was er ihr ließ.|Tap what he left for her.\nبقي المال معها. وكان الصواب أن يساعدها منذ البداية دون شرطٍ ظالم.|Sie behielt das Geld. Richtig wäre gewesen, von Anfang an ohne Druck zu helfen.|She kept the money. From the start, he should have helped without pressure.\n\n4\nالدعاء الثاني|Die zweite Bitte|The second prayer\nذكر الثاني كيف ترك الحرام، وسأل الله أن يفرّج عنهم إن كان قد تركه ابتغاء وجهه.|Der zweite Mann erzählte, wie er auf das Verbotene verzichtet hatte. Er bat Allah um Hilfe, wenn er aus Ehrfurcht vor Ihm gehandelt hatte.|The second man spoke of turning away from wrongdoing. He asked Allah for relief if he had done so for His sake.\nهل أصبح الممرّ واسعاً بما يكفي؟|War der Weg nun breit genug?|Was there enough room now?\nاتّسعت الفتحة أكثر، لكنّهم ما زالوا لا يستطيعون الخروج.|Der Spalt wurde größer. Noch immer konnten sie nicht hinaus.|The gap grew wider, but they still could not get out.\n\n18\nأجرة لم تُقبض|Ein Lohn bleibt zurück|Uncollected wages\nاستأجر الثالث عمّالاً وأعطاهم أجورهم. وذهب واحد منهم قبل أن يأخذ أجرته، وهي حقّه مقابل عمله.|Der dritte Mann beschäftigte mehrere Arbeiter und bezahlte sie. Einer ging fort, ohne seinen Lohn mitzunehmen.|The third man hired several workers and paid them. One left without taking the wages he had earned.\nلمن بقي الحقّ في الأجرة؟/للعامل الذي غادر/لصاحب العمل/لأوّل مَن يجدها|Wem stand der Lohn zu?/Dem Arbeiter, der ging/Dem Arbeitgeber/Dem Finder|Who was entitled to the wages?/The worker who left/The employer/Whoever found them first\nلم يسقط حقّ العامل بغيابه.|Auch nach seiner Abreise stand ihm der Lohn zu.|The wages were still his even though he was away.\n\n19\nماذا صار بالأجرة؟|Was wurde aus dem Lohn?|What became of the wages?\nنمّى الرجل أجرة العامل حتى صارت مالاً كثيراً، منه إبل وبقر وغنم. وبعد مدّة عاد العامل يطلب أجرته.|Der Mann ließ den Lohn wachsen. Daraus entstand ein großes Vermögen mit Kamelen, Rindern und Schafen. Später kehrte der Arbeiter zurück und verlangte seinen Lohn.|The man invested the wages until they grew into great wealth, including camels, cattle and sheep. Later the worker returned for his pay.\n"+(isGirl?"المسي الكيس ثم افتحي بوابة الحظيرة.":"المس الكيس ثم افتح بوابة الحظيرة.")+"|Tippe auf den Beutel und öffne dann das Gatter.|Tap the pouch, then open the gate.\nأخبره الرجل أنّ كلّ ما يراه من ذلك المال له. ظنّ العامل أنّه يسخر منه!|Der Mann sagte, das alles gehöre ihm. Der Arbeiter dachte, er mache sich über ihn lustig!|The man said all that wealth belonged to him. The worker thought he was being mocked!\n\n20\nالحقّ كاملاً|Alles zurückgegeben|Everything returned\nأكّد له الرجل أنّه لا يسخر منه، فاستاق العامل كلّ ما نَما من أجرته ولم يترك شيئاً.|Der Mann versicherte, dass er es ernst meinte. Der Arbeiter nahm alles mit, was aus seinem Lohn geworden war.|The man assured him he was serious. The worker took everything that had grown from his wages and left nothing behind.\n"+(isGirl?"رتّبي قصة الأجير.":"رتّب قصة الأجير.")+"/غادر دون أجرته/نَمَت الأجرة في غيابه/عاد فأخذها مع ما نَمَا منها|Ordne die Geschichte./Er ging ohne Lohn/Sein Lohn vermehrte sich/Er bekam alles zurück|Put the events in order./He left without his pay/His wages grew/He returned and received it all\nهذه أمانة. وفي حياتي أحفظ مال غيري ولا أتصرّف فيه دون إذنه.|Das war Ehrlichkeit. Ich bewahre fremdes Geld sicher auf und verwende es nur mit Erlaubnis.|That was honesty. I keep other people’s money safe and do not use it without permission.\n\n5\nالدعاء الثالث|Die dritte Bitte|The third prayer\nذكر الثالث أنّه أعطى الأجير حقّه كاملاً، وسأل الله أن يفرّج عنهم إن كان فعل ذلك طلباً لرضاه.|Der dritte Mann hatte dem Arbeiter alles gegeben. Er bat Allah um Rettung, wenn er das allein für Ihn getan hatte.|The third man described giving the worker everything due to him. He asked Allah for relief if he had done so to please Him.\nماذا حدث هذه المرّة؟|Was geschah diesmal?|What happened this time?\nفرّج الله عنهم. انزاحت الصخرة وانفتح الطريق للخروج.|Allah befreite sie. Der Fels rückte zur Seite und der Weg war frei.|Allah relieved their distress. The rock moved aside and the way was clear.\n\n6\nخرجوا يمشون|Wieder im Freien|Free at last\nخرج الرجال الثلاثة يمشون. اختلفت أعمالهم، واجتمعوا على دعاء الله بما عملوا ابتغاء رضاه.|Die drei Männer gingen hinaus. Ihre Taten waren verschieden. Alle drei hatten Allah um Hilfe gebeten und dabei ihre aufrichtigen Taten genannt.|The three men walked out. Their deeds differed, but each had asked Allah for help by mentioning a deed done for His sake.\n"+(isGirl?"طابقي كلّ صورة بالعمل الذي تذكّرك به.":"طابق كلّ صورة بالعمل الذي تذكّرك به.")+"/برّ الوالدين/ترك الحرام/أداء الأمانة|Was zeigt das Bild?/Für die Eltern sorgen/Auf Verbotenes verzichten/Anvertrautes zurückgeben|Match each picture with its deed./Caring for parents/Turning away from wrong/Returning what was entrusted\nثلاثة أعمال مختلفة جمعها الإخلاص لله.|Drei Taten, verbunden durch Aufrichtigkeit gegenüber Allah.|Three deeds united by sincerity towards Allah.\n\n24\nخدمة صغيرة|Eine kleine Hilfe|A small kindness\nعاد أبي متعباً وطلب ماءً. أنا ألعب، ويمكنني أن أتوقّف قليلاً.|Mein Vater ist müde und bittet um Wasser. Ich kann mein Spiel kurz unterbrechen.|My father is tired and asks for water. I can pause my game for a moment.\n"+(isGirl?"المسي ما يحتاج إليه أبي.":"المس ما يحتاج إليه أبي.")+"|Tippe auf das, was mein Vater braucht.|Tap what my father needs.\nأقدّم له الماء بلطف. أستطيع أن أبرّ والديّ بأعمال صغيرة كلّ يوم.|Ich bringe ihm Wasser. Jeden Tag kann ich meinen Eltern mit kleinen Dingen helfen.|I bring him water kindly. Small everyday actions can show my care for my parents.\n\n25\nمساعدة بلا ضغط|Helfen ohne Druck|Helping without pressure\nنسي زميلي قلمه، ومعي قلم إضافي. فكّرت أن أشترط عليه أن يسمح لي بنسخ واجبه.|Mein Mitschüler hat seinen Stift vergessen. Ich habe einen übrig. Soll ich dafür verlangen, seine Hausaufgaben abschreiben zu dürfen?|My classmate forgot his pencil. I have a spare. I thought about asking to copy his homework in return.\nماذا أفعل؟/أُعيره القلم وأحلّ واجبي بنفسي/أستغلّ حاجته لأنقل واجبه/أُحرجه أمام الصفّ|Was tue ich?/Ich leihe ihm den Stift und arbeite selbst/Ich verlange, abschreiben zu dürfen/Ich stelle ihn vor der Klasse bloß|What do I do?/Lend him the pencil and do my own work/Insist he let me copy/Embarrass him in class\nأتراجع عن الفكرة الخاطئة، وأساعد دون أن أطلب شيئاً محرّماً.|Ich verwerfe die falsche Idee und helfe, ohne etwas Verbotenes zu verlangen.|I give up the wrong idea and help without asking anyone to do wrong.\n\n26\nمحفظة في الصفّ|Ein Fund im Klassenraum|A wallet in class\nتركت زميلتي محفظتها في عهدتي حتى تعود. أحتاج إلى ثمن وجبة، وهي غائبة.|Eine Mitschülerin hat mir ihre Geldbörse anvertraut. Ich brauche Geld für einen Imbiss und sie ist gerade weg.|My classmate asked me to look after her wallet. I need money for a snack and she is away.\nكيف أحفظ الأمانة؟/أعيدها كاملة ولا آخذ منها شيئاً/أقترض دون إذنها/أفتّشها بدافع الفضول|Was ist ehrlich?/Ich gebe alles unberührt zurück/Ich leihe mir ungefragt Geld/Ich durchsuche sie aus Neugier|How do I keep her trust?/Return it all without taking anything/Borrow without asking/Search it out of curiosity\nما استُؤمنت عليه أُعيده إلى صاحبه كاملاً، ولو لم يرني أحد.|Ich gebe alles zurück, auch wenn niemand zusieht.|I return everything entrusted to me, even when nobody is watching.\n").trim().split('\n\n').map(s=>s.split('\n'));
});

function open({lang='ar',onClose,onComplete}={}){
if(document.querySelector('.tale65'))return;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)]||s.split('|')[0],N=i=>i.toLocaleString(lang==='ar'?'ar-EG':'en');
function E(p,tag,c='',s=''){let e=document.createElement(tag);e.className=c;e.textContent=s;p.append(e);return e}
function B(p,s,f,c=''){let b=E(p,'button',c,s);b.type='button';b.onclick=f;return b}
function mix(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function picture(p,i){let e=E(p,'div','art');e.style.backgroundImage='url("'+art[Math.floor(i/9)]+'")';e.style.backgroundPosition=(i%3*50)+'% '+(Math.floor(i%9/3)*50)+'%';return e}
const d=E(document.body,'dialog','tale65');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.showModal();d.onclose=()=>{d.remove();onClose?.()};
const title=t('أصحاب الغار|Die Männer in der Höhle|The men in the cave'),key='hh-story65';
let main,R,L,pic,note,i=0,reached=0,player;
try{reached=Math.min(18,Math.max(0,parseInt(localStorage.getItem(key))||0))}catch{}
function save(){try{localStorage.setItem(key,reached)}catch{}}

d.onclose=()=>{d.remove();onClose?.()};
function frame(label,count,back){
d.replaceChildren();let top=E(d,'header');B(top,back?t('الفهرس|Inhalt|Contents'):t('خروج|Zurück|Exit'),back||(()=>d.close()),'back');E(top,'strong','',label);E(top,'span','',count);
main=E(d,'section');d.scrollTop=0;d.oncancel=back?e=>{e.preventDefault();back()}:null
}
function layout(img){let g=E(main,'div','split');L=E(g,'div','left');pic=picture(L,img);R=E(g,'div','right');note=E(R,'div','note');note.setAttribute('role','status')}
function swap(j){pic.remove();pic=picture(L,j);L.prepend(pic)}
function menu(){
frame(title,N(reached)+' / '+N(18));
let hero=E(main,'div','hero');picture(hero,0);let block=E(hero,'div');
E(block,'small','',t('من حديث النبي ﷺ|Eine Überlieferung des Propheten ﷺ|A story told by the Prophet ﷺ'));
E(block,'h2','',t('ثلاثة رجال وصخرة|Drei Männer und ein Fels|Three men and a boulder'));
E(block,'p','',t('سدّت صخرة باب الغار. فبماذا دعا كلّ واحد منهم ربّه؟|Ein Fels versperrte den Ausgang. Worum bat jeder Allah?|A boulder blocked the exit. What did each man ask Allah?'));
B(block,t(reached===18?(window.HUDHUDPlayer.address("رتّب القصة","رتّبي القصة")+"|Geschichte ordnen|Order the story"):reached?'أتابع الحكاية|Weiterlesen|Continue':'أفتح الحكاية|Buch öffnen|Open story'),()=>page(reached),'primary start');
let cards=E(main,'div','chapters');
cases.forEach((c,j)=>{let b=B(cards,'',()=>page(j),'tile');picture(b,+c[0].split(' ')[0]);E(b,'span','',(j<reached?'✓ ':N(j+1)+' · ')+t(c[1]));b.disabled=j>reached});
E(main,'small','',t('الرسوم للتخيّل. آخر ثلاثة مواقف من حياتنا اليوم.|Die Bilder sind Illustrationen. Die letzten drei Aufgaben spielen heute.|These are illustrations. The last three activities take place today.'))
}
function done(s){
if(R.querySelector('.next'))return;
note.textContent=s;note.className='note good';R.querySelectorAll('button').forEach(b=>b.disabled=true);
let b=B(R,t(i===17?(window.HUDHUDPlayer.address("رتّب القصة","رتّبي القصة")+"|Geschichte ordnen|Order the story"):'الصفحة التالية|Weiter|Turn page'),()=>{reached=Math.max(reached,i+1);save();page(i+1)},'primary next');
b.scrollIntoView({block:'nearest'})
}
function order(labels,finish){
let list=E(R,'div','order'),count=0;
mix(labels.map((_,j)=>j)).forEach(j=>{let b=B(list,labels[j],()=>{
if(j!==count){note.textContent=t((window.HUDHUDPlayer.address("حدث شيء قبل ذلك. جرّب مجدداً.","حدث شيء قبل ذلك. جرّبي مجدداً.")+"|Was geschah davor? Versuch es noch einmal.|Something happened first. Try again."));return}
note.textContent='';b.disabled=true;b.classList.add('picked');list.insertBefore(b,list.children[count]);b.textContent=N(++count)+' · '+labels[j];if(i===4&&count===2)swap(12);if(count===labels.length)finish()
},'event')})
}
function page(j){
HHPlace.put('l20',j);
i=j;if(i===18)return finale();
let [img,label,story,question,answer]=cases[i];
frame(title,N(i+1)+' / '+N(18),menu);layout(+img);
let part=i<3?0:i<6?1:i<10?2:i<14?3:i===14?4:5;
E(R,'small','',t(['في الغار|In der Höhle|In the cave','الأول · برّ الوالدين|Der Erste · Fürsorge|The first man · Care','الثاني · العفّة|Der Zweite · Selbstbeherrschung|The second man · Self-restraint','الثالث · الأمانة|Der Dritte · Ehrlichkeit|The third man · Honesty','الفرج|Rettung|Rescue','من حياتي اليوم|Mein Alltag|My everyday life'][part]));
E(R,'h2','',t(label));E(R,'p','story',t(story));
let [q,...opts]=t(question).split('/'),why=t(answer);
E(R,'strong','prompt',q);
function spot(x,y,action){
let btn=B(pic,'',()=>{btn.remove();action()},'spot');btn.style.left=x+'%';btn.style.top=y+'%';btn.setAttribute('aria-label',q)
}
const targets={0:[75,56,1],1:[53,24,3],3:[24,41,10],6:[31,50,15],8:[31,65,16],15:[84,48,24]};
if(i in targets){let [x,y,j]=targets[i];return spot(x,y,()=>{if(j!==+img)swap(j);done(why)})}
if(i===11)return spot(46,45,()=>{swap(21);spot(52,48,()=>{swap(22);done(why)})});
if(i===4||i===12)return order(opts,()=>{swap(i===4?13:23);done(why)});
if([5,9,13].includes(i)){
let before=+img,after=before+1;
let controls=E(L,'div','compare'),steps=E(L,'div','stages');
function view(j){
 swap(j);pic.classList.add('light');
 old.setAttribute('aria-pressed',String(j===before));now.setAttribute('aria-pressed',String(j===after));
 steps.replaceChildren();for(let x=3;x<=6;x++)E(steps,'span',x<=j?'on':'');
}
let old=B(controls,t('قبل الدعاء|Davor|Before'),()=>view(before),'before');
let now=B(controls,t('بعد الدعاء|Danach|After'),()=>{view(after);done(why)},'after');
view(before);return
}

const retry=t((window.HUDHUDPlayer.address("تأمّل المشهد وجرّب من جديد.","تأمّلي المشهد وجرّبي من جديد.")+"|Schau noch einmal genau hin.|Look again and try once more."));
if(i===14){
let row=E(R,'div','order'),steps=mix([0,1,2]),n=0;
function match(){
let key=steps[n];swap([10,17,19][key]);row.replaceChildren();note.textContent='';
E(row,'small','',N(n+1)+' / '+N(3))
mix([0,1,2]).forEach(k=>{let b=B(row,opts[k],()=>{
if(k!==key){b.disabled=true;note.textContent=retry;return}
b.classList.add('picked');if(++n===3){swap(7);done(why)}else match()
},'opt')})
}
return match()
}
mix([0,1,2]).forEach(k=>{let b=B(R,opts[k],()=>{
if(k){b.disabled=true;b.classList.add('miss');note.textContent=retry;return}
b.classList.add('picked');
if(i===10)swap(19);done(why)
},'opt')})
}
function finale(){HHPlace.put('l20',cases.length);
frame(title,N(18)+' / '+N(18),menu);layout(6);E(R,'h2','',t('أروي الحكاية بالترتيب|Was geschah zuerst?|Retell the story in order'));
order(t('دخلوا الغار/سدّت الصخرة المخرج/دعا الأول ببرّ والديه/دعا الثاني بترك الحرام/دعا الثالث بأداء الأمانة/خرجوا يمشون|Sie betraten die Höhle/Der Fels versperrte den Weg/Der Erste erwähnte seine Eltern/Der Zweite erwähnte seinen Verzicht/Der Dritte erwähnte den Lohn/Sie gingen hinaus|They entered the cave/The boulder blocked the exit/The first mentioned caring for his parents/The second mentioned giving up wrongdoing/The third mentioned returning the wages/They walked out').split('/'),()=>{
function finish(){if(!d.open)return;try{localStorage.removeItem(key)}catch{}d.close();window.HUDHUDProgress.mark('l20',false,{notes:Array.from(R.querySelectorAll('h1,h2,h3,blockquote,p'),e=>e.textContent)});onComplete?.()}
frame(title,'✓',finish);layout(8);E(R,'h2','',t('وسام نور الغار|Licht der Höhle|Light of the cave medal'));
E(R,'p','',t('أبرّ والديّ، وأبتعد عن الحرام، وأؤدّي الأمانة، وأقصد بعملي رضا الله.|Ich sorge für meine Eltern, meide Verbotenes und bin ehrlich. Damit möchte ich Allah gefallen.|I care for my parents, avoid wrongdoing and return what others entrust to me to please Allah.'));
if(window.HUDHUDFinish){finish();return}B(R,t('إنهاء|Fertig|Finish'),finish,'primary finish')
})
}
const checkpoint=HHPlace.get('l20',cases.length)||(!HHPlace.done('l20')&&reached?{at:reached}:null);
if(checkpoint){HHPlace.restart(d,lang,()=>{HHPlace.clear('l20');reached=0;save();page(0)});if(checkpoint.at===cases.length)finale();else page(checkpoint.at)}else menu()
}
window.HUDHUDL20={open};
if(location.hash==='#l20'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
