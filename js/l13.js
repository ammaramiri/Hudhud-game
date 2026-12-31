(()=>{
const art=new URL('../assets/l13/lab.webp',document.currentScript.src).href;
let cases;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
cases=("سواري المفضّل|Mein Armband|My bracelet\nلبستُ سواري وفزتُ بالسباق. هل السوار هو السبب؟|Ich gewann mit meinem Armband. Lag es am Band?|I won wearing my bracelet. Was the bracelet the reason?\n"+(isGirl?"الفوز مرّة واحدة لا يكفي. انظري إلى نتائج أربعة سباقات.":"الفوز مرّة واحدة لا يكفي. انظر إلى نتائج أربعة سباقات.")+"|Ein Sieg reicht als Beweis nicht. Vergleiche vier Rennen.|One win is not proof. Compare four races.\nماذا أستنتج؟/فزتُ مع السوار ومن دونه/السوار يضمن الفوز/من دونه أخسر دائماً|Was sehe ich?/Ich gewann mit und ohne Band/Das Band sichert den Sieg/Ohne Band verliere ich immer|What did I find?/I won both with and without it/It guarantees victory/I always lose without it\nأحبّ لونه وألبسه للزينة. أتدرّب وأستعين بالله، والفوز غير مضمون.|Ich mag die Farbe und trage es als Schmuck. Ich übe und bitte Allah um Hilfe. Ein Sieg ist nicht sicher.|I like its colour and wear it for decoration. I practise and ask Allah for help. Winning is never guaranteed.\nيقول صديقي إنّ حذاءه يجلب الفوز. ماذا أسأله؟/كيف تدرّبت للسباق؟/هل تعطيني حظّك؟/هل للحذاء يوم سحري؟|Ein Freund nennt seine Schuhe Glücksbringer. Was frage ich?/Wie hast du trainiert?/Gibst du mir dein Glück?/Haben sie einen Zaubertag?|A friend says his shoes bring luck. What do I ask?/How did you train?/Can I borrow your luck?/Do they have a magic day?\n\nسرّ البابين|Zwei Türen|Two doors\nقال صديق إنّ الباب رقم ١٣ يجلب النحس. هل يتغيّر القفل إذا بدّلنا الرقم؟|Ein Freund fürchtet die 13. Ändert eine andere Nummer das Schloss?|A friend fears door 13. Does a new number change the lock?\n"+(isGirl?"جرّبي المفتاح نفسه في البابين، ثم بدّلي اللوحتين وأعيدي المحاولة.":"جرّب المفتاح نفسه في البابين، ثم بدّل اللوحتين وأعد المحاولة.")+"|Teste denselben Schlüssel an beiden Türen. Tausche die Schilder und teste erneut.|Test the same key on both doors. Swap the numbers and try again.\nما الذي فتح الباب؟/المفتاح المطابق للقفل/الرقم ٧/تغيير اللوحة|Was öffnete die Tür?/Der passende Schlüssel/Die Sieben/Das neue Schild|What opened the door?/A key that fits/The number seven/A new sign\nالرقم يدلّني على الباب. لا يجلب لي خيراً أو ضرراً.|Die Nummer hilft mir, die Tür zu finden. Sie bringt weder Glück noch Unglück.|A number helps me find a door. It brings neither good nor bad luck.\nمقعدي في الحافلة رقمه ١٣. ماذا أفعل؟/أجلس وأربط حزامي/أرفض الرحلة خوفاً/أطلب رقماً يجلب الحظ|Ich habe Sitz 13 im Bus. Was tue ich?/Hinsetzen und anschnallen/Aus Angst nicht mitfahren/Eine Glückszahl verlangen|I have seat 13 on the bus. What now?/Sit down and buckle up/Skip the trip in fear/Demand a lucky number\n\nقلم النجاح|Mein Stift|My pencil\nأحبّ قلمي. هل يستطيع أن يحلّ المسألة عنّي؟|Ich mag meinen Stift. Kann er für mich rechnen?|I like my pencil. Can it solve a sum for me?\n"+(isGirl?"سنجرب القلم نفسه قبل التدريب وبعده. حرّكي الخرز لتجمعي العددين.":"سنجرب القلم نفسه قبل التدريب وبعده. حرّك الخرز لتجمع العددين.")+"|Wir nutzen denselben Stift vor und nach dem Üben. Zähle mit den Perlen.|Use the same pencil before and after practice. Count with beads.\nما دور القلم؟/أكتب به ما فهمت/يخبرني بالجواب/يضمن لي العلامة الكاملة|Wozu dient der Stift?/Meine Lösung aufschreiben/Er verrät die Antwort/Er garantiert volle Punkte|What is the pencil for?/Writing what I worked out/It tells me the answer/It guarantees full marks\nالقلم يساعدني في الكتابة، والتدريب يساعدني في الفهم. أستعين بالله وأحاول.|Der Stift hilft beim Schreiben, Üben beim Verstehen. Ich bitte Allah um Hilfe und versuche es.|A pencil helps me write. Practice helps me understand. I ask Allah for help and try.\nنسيتُ قلمي المفضّل قبل الاختبار./أستعير قلماً وأبدأ/أترك الورقة فارغة/أبحث عن لون يجلب النجاح|Mein Lieblingsstift fehlt beim Test./Einen Stift leihen und anfangen/Das Blatt leer lassen/Eine Glücksfarbe suchen|I forgot my favourite pencil for the test./Borrow a pencil and begin/Leave the page blank/Find a lucky colour\n\nظلّ في الطريق|Ein Schatten|A shadow\nمرّت قطة سوداء في الزقاق. بعد قليل تعثّرتُ. هل أتشاءم منها؟|Eine schwarze Katze lief vorbei. Kurz danach stolperte ich. War die Katze ein schlechtes Zeichen?|A black cat passed by. I tripped a moment later. Was the cat a bad sign?\n"+(isGirl?"حرّكي العدسة في الصورة. المسي ما قد يعرقل خطوتك.":"حرّك العدسة في الصورة. المس ما قد يعرقل خطوتك.")+"|Bewege die Lupe. Tippe auf das, worüber du stolpern könntest.|Move the lens. Tap what might trip you.\nأيّ شيء يستحقّ انتباهي؟/حجر بارز في الطريق/لون القطة/طول الظلّ|Worauf achte ich?/Einen Stein auf dem Weg/Die Fellfarbe/Die Länge des Schattens|What should I watch for?/A stone in my path/The cat’s colour/The length of a shadow\nوقوع شيء بعد آخر لا يعني أنّ الأول سبّبه. لا أتشاءم من القطة وأنتبه لخطواتي.|Was vorher geschah, muss nicht die Ursache sein. Die Katze bringt kein Unglück. Ich achte auf den Weg.|An earlier event need not be the cause. The cat brings no bad luck. I watch my step.\nمرّت القطة مجدداً وأنا في طريقي للمدرسة./أتركها بسلام وأتابع بحذر/أطردها/أرجع إلى البيت خوفاً|Die Katze ist wieder da./Sie in Ruhe lassen und achtsam weitergehen/Sie verjagen/Ängstlich umkehren|The cat passes again on my way to school./Leave it alone and watch my step/Chase it away/Go back home in fear\n\nالدواء والتميمة|Medizin und Amulett|Medicine and amulet\nالتميمة شيء يعلّقه بعض الناس ظنّاً أنه يدفع عنهم الأذى. هل تحميني من المرض؟|Manche tragen ein Amulett, weil sie sich Schutz davon erhoffen. Schützt es vor Krankheit?|An amulet is an object some wear hoping it will protect them. Can it keep illness away?\n"+(isGirl?"المسي كلّ غرض لتعرفي ما قيل عنه. لا نفتح العبوة.":"المس كلّ غرض لتعرف ما قيل عنه. لا نفتح العبوة.")+"|Tippe auf beide Dinge. Die Flasche bleibt zu.|Tap both objects to learn about them. Keep the bottle closed.\nشعرتُ بالتعب. ما أول خطوة؟/أخبر من يرعاني/أفتح عبوة وحدي/أعلّق تميمة|Ich fühle mich krank. Was zuerst?/Meiner Betreuungsperson erzählen/Allein die Flasche öffnen/Ein Amulett tragen|I feel ill. What comes first?/Tell my caregiver/Open a bottle myself/Wear an amulet\nالله هو الشافي. أدعوه وآخذ بالأسباب. الدواء المناسب قد ينفع بإذنه، ولا أتناوله وحدي.|Allah schenkt Heilung. Ich bete und hole Hilfe. Passende Medizin kann mit Allahs Erlaubnis helfen. Ich nehme sie nie allein.|Allah grants healing. I pray and seek help. Suitable medicine may help by His permission. I never take it on my own.\nأعطاني زميل دواءه وقال إنّه أفاده./أرفض وأخبر شخصاً بالغاً أثق به/أجرّبه وحدي/أخبّئه لأستعمله لاحقاً|Jemand bietet mir seine Medizin an./Ablehnen und einer Vertrauensperson sagen/Allein probieren/Für später verstecken|A friend offers me their medicine./Decline and tell a trusted adult/Try it alone/Hide it for later\n\nأستعدّ وأتوكّل|Mit Vertrauen lernen|Prepare and trust\nغداً اختبار. كيف أجمع بين الاجتهاد والتوكّل على الله؟|Morgen ist ein Test. Wie verbinde ich Lernen mit Vertrauen auf Allah?|I have a test tomorrow. How do I combine effort with trust in Allah?\n"+(isGirl?"اجمعي أربع خطوات نافعة ليوم الاختبار، بأيّ ترتيب.":"اجمع أربع خطوات نافعة ليوم الاختبار، بأيّ ترتيب.")+"|Wähle vier hilfreiche Schritte in beliebiger Reihenfolge.|Choose four helpful steps in any order.\nما معنى التوكّل هنا؟/أبذل جهدي وأعتمد على الله/أترك المراجعة/أعتمد على رقم المقعد|Was bedeutet Vertrauen hier?/Mein Bestes tun und auf Allah vertrauen/Gar nicht lernen/Der Sitznummer vertrauen|What does trust mean here?/Do my best and rely on Allah/Skip revision/Rely on my seat number\nأستعين بالله وأفعل ما ينفعني. إن أخطأتُ أتعلّم من خطئي.|Ich bitte Allah um Hilfe und tue, was mir nützt. Aus Fehlern lerne ich.|I ask Allah for help and do what benefits me. I learn from mistakes.\nاجتهدتُ ولم أحصل على النتيجة التي أردتها./أراجع أخطائي وأحاول من جديد/ألوم رقم الصفحة/أبحث عن سوار للحظ|Die Note ist schlechter als erhofft./Fehler prüfen und neu versuchen/Der Seitenzahl die Schuld geben/Ein Glücksband suchen|My grade was lower than I hoped./Review my mistakes and try again/Blame the page number/Find a lucky bracelet\n").trim().split('\n\n').map(s=>s.split('\n'));
});

function open({lang='ar',onClose,onComplete}={}){
if(document.querySelector('.lab60'))return;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)]||s.split('|')[0],N=i=>i.toLocaleString(lang==='ar'?'ar-EG':'en');
function E(p,tag,c='',s=''){let e=document.createElement(tag);e.className=c;e.textContent=s;p.append(e);return e}
function B(p,s,f,c=''){let b=E(p,'button',c,s);b.type='button';b.onclick=f;return b}
function mix(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function picture(p,i){let e=E(p,'div','art');e.style.backgroundImage='url("'+art+'")';e.style.backgroundPosition=(i%3*50)+'% '+(Math.floor(i/3)*50)+'%';return e}
const d=E(document.body,'dialog','lab60');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.showModal();d.onclose=()=>{d.remove();onClose?.()};
const key='hh-inquiry60',title=t('هل هذا يجلب الحظ؟|Bringt das Glück?|Does this bring luck?');
let stats=Array(7).fill(0),idx,step,main,R,L,photo,note;
try{let x=JSON.parse(localStorage.getItem(key));if(x?.length===7&&stats.every((_,j)=>Number.isInteger(x[j])&&x[j]>=0&&x[j]<=(j===6?6:4)))stats=x}catch{}
function frame(label,count,back){
d.replaceChildren();let top=E(d,'header');B(top,back?t('المختبر|Labor|Lab'):t('خروج|Zurück|Exit'),back||(()=>d.close()),'back');E(top,'strong','',label);E(top,'span','',count);
main=E(d,'section');d.scrollTop=0;d.oncancel=back?e=>{e.preventDefault();back()}:null
}
function menu(){
let done=stats.slice(0,6).filter(x=>x===4).length;
frame(title,N(done)+' / '+N(6));
let intro=E(main,'div','intro');picture(intro,6);let txt=E(intro,'div');E(txt,'h2','',t('مختبر المحقّق الصغير|Das Detektivlabor|The detective lab'));E(txt,'p','',t((window.HUDHUDPlayer.address("اختر لغزاً. جرّب، ثم أخبرني ما الدليل.","اختاري لغزاً. جرّبي، ثم أخبرني ما الدليل.")+"|Wähle ein Rätsel. Teste es und finde Beweise.|Pick a mystery. Test an idea and find the evidence.")));
let cards=E(main,'div','cards');
cases.forEach((r,i)=>{let b=B(cards,'',()=>enter(i),'tile');picture(b,i);let l=E(b,'div');E(l,'strong','',t(r[0]));E(l,'small','',stats[i]===4?t((window.HUDHUDPlayer.address("✓ أعد التجربة","✓ أعيدي التجربة")+"|✓ Wiederholen|✓ Replay")):stats[i]?t((window.HUDHUDPlayer.address("تابع","تابعي")+"|Weiter|Resume")):t('لغز|Fall|Case')+' '+N(i+1));let m=E(l,'progress');m.max=4;m.value=stats[i]});
let rev=B(main,t('تحدّي الدليل|Beweisrunde|Evidence challenge')+' · '+N(done===6?stats[6]:done)+' / '+N(6),()=>enter(6),'primary review');rev.disabled=done!==6;
if(done===6)rev.scrollIntoView({block:'nearest'});if(done<6)E(main,'small','',t((window.HUDHUDPlayer.address("أكمل الألغاز الستة لفتح التحدّي.","أكملي الألغاز الستة لفتح التحدّي.")+"|Löse alle sechs Fälle für die letzte Runde.|Solve all six cases to unlock the challenge.")))
}
function enter(i){idx=i;step=i===6?stats[i]:stats[i]%4;render()}
function layout(i){let grid=E(main,'div','split');L=E(grid,'div','left');photo=picture(L,i);R=E(grid,'div','right');note=E(R,'div','note');note.setAttribute('role','status')}
function say(s,ok=false){note.className='note '+(ok?'good':'retry');note.textContent=s}
function head(s){return E(R,'h2','',s)}
function next(label){
if(R.querySelector('.next'))return;
let b=B(R,label||t('التالي|Weiter|Next'),()=>{
step++;stats[idx]=Math.max(stats[idx],step);try{localStorage.setItem(key,JSON.stringify(stats))}catch{}
if(idx!==6&&step===4)menu();else render()
},'next primary');if(b.getBoundingClientRect().bottom>d.getBoundingClientRect().bottom)b.scrollIntoView({block:'nearest'})
}
function quiz(line,why,final=false){
let [q,...opts]=t(line).split('/');head(q);
mix([0,1,2]).forEach(j=>{let b=B(R,opts[j],()=>{
b.disabled=true;b.classList.add(j?'miss':'picked');say(t(why),!j);
if(!j){R.querySelectorAll('.opt').forEach(z=>z.disabled=true);next(final&&step===5?t('وسامي|Zur Medaille|My medal'):null)}
},'opt')})
}
function render(){
if(idx===6)return challenge();
let r=cases[idx];
frame(t(r[0]),N(step+1)+' / '+N(4),menu);layout(idx);
E(R,'small','kicker',t('أسأل/أجرّب/أستنتج/أطبّق|Fragen/Testen/Erkennen/Anwenden|Ask/Test/Conclude/Apply').split('/')[step]);
if(!step){head(t(r[1]));E(R,'p','',t(r[2]));next(t('أبدأ التجربة|Los geht’s|Start the test'));return}
if(step===1){head(t(r[2]));[race,doors,pencil,street,medicine,bag][idx]();return}
if(step===2){quiz(r[3],r[4]);return}
quiz(r[5],r[4]);
}
function hotspot(x,y,label,fn,c='pin'){
let b=B(photo,label,fn,c);b.style.left=x+'%';b.style.top=y+'%';return b
}
function race(){
let flags=t('مع السوار/دون السوار|Mit Band/Ohne Band|With bracelet/Without bracelet').split('/'),out=t('فوز/خسارة|Sieg/Niederlage|Win/Loss').split('/');
let i=0,grid=E(R,'div','results');let rows=flags.map(s=>{let row=E(grid,'div');E(row,'strong','',s);return row});
let btn=B(R,'',()=>{let g=[0,1,0,1][i],w=[0,1,1,0][i];E(rows[g],'span',w?'loss':'win',out[w]);i++;if(i===4){btn.remove();say(t('مع السوار ومن دونه، فزتُ مرّة وخسرتُ مرّة.|Mit und ohne Band je ein Sieg und eine Niederlage.|One win and one loss with the bracelet, and the same without it.'),true);next()}else label()},'primary try');
function label(){btn.textContent=t('اكشف نتيجة السباق|Zeige Rennen|Reveal race')+' '+N(i+1)+' · '+flags[i%2]}label()
}
function doors(){
let keyIcon=E(photo,'div','key60');
keyIcon.innerHTML='<svg viewBox="0 0 160 60" aria-hidden="true"><g fill="none" stroke="#7d4518" stroke-width="16"><circle cx="31" cy="30" r="20"/><path d="M51 30H148M136 30V51M113 30V46"/></g><g fill="none" stroke="#ffc55a" stroke-width="11"><circle cx="31" cy="29" r="20"/><path d="M51 29H148M136 29V50M113 29V45"/></g></svg>';
let swapped=false,seen=new Set(),pins=[0,1].map(i=>hotspot(i?69:32,39,'',()=>test(i),'plate'));
let log=E(R,'div','results'),swap=B(R,t((window.HUDHUDPlayer.address("بدّل الرقمين","بدّلي الرقمين")+"|Nummern tauschen|Swap numbers")),()=>{swapped=true;keyIcon.style.left='50%';keyIcon.style.top='91%';swap.remove();seen.clear();draw();say(t((window.HUDHUDPlayer.address("القفلان كما هما. أعد التجربة.","القفلان كما هما. أعيدي التجربة.")+"|Gleiche Schlösser. Teste erneut.|Same locks. Test again.")))},'primary swap');swap.disabled=true;
function draw(){pins.forEach((b,i)=>{b.textContent=N(Boolean(i)===swapped?13:7);b.disabled=false;b.className='plate'})}
function test(i){let b=pins[i];if(b.disabled)return;keyIcon.style.left=i?'72%':'28%';keyIcon.style.top='61%';b.disabled=true;b.classList.add(i?'locked':'unlocked');seen.add(i);
E(log,'span',i?'loss':'win',b.textContent+' · '+(i?t('مغلق|Zu|Locked'):t('يفتح|Offen|Opens')));
if(seen.size===2){if(!swapped)swap.disabled=false;else{say(t('فتح المفتاح الباب الفيروزي بالرقمين.|Die türkise Tür öffnete bei beiden Nummern.|The turquoise door opened with either number.'),true);next()}}}
draw();E(L,'small','',t((window.HUDHUDPlayer.address("المس رقم كلّ باب لتجرّب المفتاح.","المسي رقم كلّ باب لتجرّبي المفتاح.")+"|Tippe auf beide Nummern, um den Schlüssel zu testen.|Tap each number to try the key.")))
}
function pencil(){
let board=E(R,'div','board');let first;
function sum(after){
board.replaceChildren();E(board,'strong','',t(after?'بعد التدريب|Nach dem Üben|After practice':'قبل التدريب|Vor dem Üben|Before practice'));E(board,'div','sum',N(4)+' + '+N(3)+' = ?').dir='ltr';let opts=E(board,'div','nums');
mix([6,7,8]).forEach(n=>B(opts,N(n),()=>{if(!after){first=n;beads()}else if(n===7){opts.remove();say(first===7?t('حسبتَها بشكل صحيح في المرتين، وتحقّقت بالخرز.|Zweimal richtig. Die Perlen bestätigen es.|Correct both times. You checked with beads.'):t('صحّحت الناتج بالعدّ والقلم نفسه معك.|Du hast mit demselben Stift nachgezählt und verbessert.|Counting helped you correct it with the same pencil.'),true);next()}else say(t((window.HUDHUDPlayer.address("عُدّ الخرز من جديد.","عُدّي الخرز من جديد.")+"|Zähle noch einmal.|Count the beads again.")))},'answer'))
}
function beads(){board.replaceChildren();E(board,'p','',t((window.HUDHUDPlayer.address("أربع خرزات. المس كلّ خرزة ذهبية لإضافة ثلاث.","أربع خرزات. المسي كلّ خرزة ذهبية لإضافة ثلاث.")+"|Vier Perlen. Tippe auf die drei goldenen dazu.|Four beads. Tap each gold bead to add three.")));let strip=E(board,'div','beads');strip.dir='ltr';for(let j=0;j<4;j++)E(strip,'i');let total=4;let counter=E(board,'strong','sum',N(total));for(let j=0;j<3;j++){let b=B(strip,'',()=>{b.disabled=true;counter.textContent=N(++total);strip.insertBefore(b,strip.children[total-1]);if(total===7)B(board,t('أحسب مجدداً|Noch einmal|Try again'),()=>{L.append(strip);sum(true)},'primary count')},'bead');b.setAttribute('aria-label','+1')}}
sum(false)
}
function street(){
let glass=E(photo,'div','lens'),inside=E(glass,'div','inside'),zoom=picture(inside,3);
let rock=hotspot(73,81,'',()=>{rock.remove();glass.remove();photo.onpointermove=null;photo.style.touchAction='';say(t('أزحتُ الحجر. بقي ظلّ القطة والطريق سالك.|Stein weg, Schatten noch da. Der Weg ist frei.|Stone removed. The shadow remains and the path is clear.'),true);next()},'stone');
rock.setAttribute('aria-label',t('حجر|Stein|Stone'));rock.innerHTML='<svg viewBox="0 0 70 54"><path fill="#775443" d="M3 36L12 21 41 9 59 16 68 39 40 48 10 44Z"/><path fill="#bea182" d="M3 36L12 21 41 9 59 16 36 33Z"/><path fill="#98755e" d="M36 33L59 16 68 39 40 48Z"/></svg>';
let shadow=hotspot(48,72,'',()=>say(t((window.HUDHUDPlayer.address("الظلّ لا يعيق قدمي. ابحث عن شيء بارز.","الظلّ لا يعيق قدمي. ابحثي عن شيء بارز.")+"|Ein Schatten ist kein Hindernis. Was steht hervor?|A shadow cannot trip me. Look for something solid."))),'shadow');shadow.setAttribute('aria-label',t('ظل القطة|Katzenschatten|Cat shadow'));
rock.onclick=((fn)=>()=>{shadow.remove();fn()})(rock.onclick);
inside.inert=true;zoom.append(rock.cloneNode(true));photo.style.touchAction='none';
function move(x,y){glass.style.left=x+'px';glass.style.top=y+'px';zoom.style.width=photo.clientWidth+'px';zoom.style.left=inside.clientWidth/2-x*1.6+'px';zoom.style.top=inside.clientHeight/2-y*1.6+'px'}
photo.onpointermove=e=>{let r=photo.getBoundingClientRect();move(e.clientX-r.left,e.clientY-r.top)};move(photo.clientWidth*.44,photo.clientHeight*.69)
}
function medicine(){
let seen=new Set();
[t('دواء|Medizin|Medicine'),t('تميمة|Amulett|Amulet')].forEach((label,i)=>{let b=hotspot(i?72:26,i?87:74,label,()=>{
if(seen.has(i))return;seen.add(i);b.classList.add('picked');
E(R,'p','definition',i?t('التميمة لا تشفي ولا تدفع المرض.|Ein Amulett heilt nicht und wehrt keine Krankheit ab.|An amulet cannot heal or prevent illness.'):t('يختار المختصّ العلاج المناسب. لا أجرّب دواءً بنفسي.|Fachleute wählen die Behandlung. Ich probiere nie selbst Medikamente aus.|A professional chooses suitable care. I never try medicine on my own.'));if(seen.size===2)next()
})})
}
function bag(){
let opts=t('أراجع دروسي/أنام باكراً/أجهّز أدواتي/أدعو الله وأتوكّل عليه/أنتظر رقم الحظّ/أترك الدراسة وأكتفي بسوار|Lernen/Früh schlafen/Schultasche packen/Allah bitten und ihm vertrauen/Auf die Glückszahl warten/Armband statt Lernen|Revise my lessons/Sleep early/Pack my supplies/Pray and trust Allah/Wait for a lucky number/Skip revision for a bracelet').split('/');
let m=E(R,'progress');m.max=4;m.value=0;let list=E(R,'div','plan');
mix([0,1,2,3,4,5]).forEach(i=>{let b=B(list,opts[i],()=>{if(i>3){say(t('هل يساعدني هذا على الفهم أو الاستعداد؟|Hilft das beim Lernen oder Vorbereiten?|Does that help me learn or prepare?'));return}
b.disabled=true;b.classList.add('picked');say('');if(++m.value===4){list.querySelectorAll('button').forEach(x=>x.disabled=true);next()}},'planItem')})
}
function challenge(){
if(step===6){
function finish(){if(!d.open)return;try{localStorage.removeItem(key)}catch{}d.close();window.HUDHUDProgress.mark('l13',false,{notes:Array.from(R.querySelectorAll('h1,h2,h3,blockquote,p'),e=>e.textContent)});onComplete?.()}
frame(title,N(6)+' / '+N(6),finish);layout(8);head(t('وسام المحقّق الصغير|Detektivmedaille|Junior detective medal'));
E(R,'blockquote','',t('«احرص على ما ينفعك، واستعن بالله، ولا تعجز»|Setze dich für das ein, was dir nützt. Bitte Allah um Hilfe und gib nicht auf.|Pursue what benefits you, seek Allah’s help and do not give up.'));E(R,'p','',t('قبل أن أصدّق، أسأل كيف ينفعني هذا الشيء وما الدليل؟ آخذ بالأسباب وأتوكّل على الله.|Ich frage mich, wie etwas hilft und woher ich das weiß. Ich handle und vertraue auf Allah.|I ask how something helps and what the evidence is. I do my part and trust Allah.'));if(window.HUDHUDFinish){finish();return}B(R,t('إنهاء|Fertig|Finish'),finish,'primary finish');return}
let row="قالوا إن إناءً ذهبياً يجعل البذرة تنمو. كيف نختبر؟/نغيّر لون الإناء فقط ونثبّت باقي الظروف/نغيّر الماء والضوء واللون معاً/نجرّب إناءً واحداً فقط|Ein goldener Topf soll helfen. Wie testen wir das?/Nur die Farbe ändern/Wasser, Licht und Farbe ändern/Nur einen Topf testen|They say gold pots help seeds grow. How do we test it?/Change only the colour/Change water, light and colour/Test just one pot~نقارن بذوراً متشابهة في ظروف متشابهة ونكرّر التجربة.|Wir vergleichen ähnliche Samen unter gleichen Bedingungen mehrmals.|Compare similar seeds under the same conditions and repeat the test.\nأهدتني جدّتي سواراً. لماذا أحتفظ به؟/يذكّرني بجدّتي/يمنع كلّ حادث/يضمن لي النجاح|Oma schenkt mir ein Band. Warum behalte ich es?/Es erinnert mich an sie/Es verhindert Unfälle/Es garantiert Erfolg|Grandma gave me a bracelet. Why keep it?/It reminds me of her/It prevents accidents/It guarantees success~أحبّ الهدية ولا أعتقد أنّها تحميني.|Ich mag das Geschenk, ohne ihm Schutzkräfte zuzuschreiben.|I can cherish a gift without believing it protects me.\nخسر فريقي يوم الثلاثاء. هل نلغي مباراة الثلاثاء القادم؟/لا، نراجع أداءنا/نعم، اليوم يجلب النحس/نغيّر اسم اليوم|Wir verloren am Dienstag. Nächsten Dienstag absagen?/Nein, wir üben weiter/Ja, der Tag bringt Pech/Den Tag umbenennen|We lost on Tuesday. Cancel next Tuesday’s match?/No, review our play/Yes, Tuesday is unlucky/Rename the day~هزيمة واحدة لا تثبت أنّ يوماً يجلب النحس.|Eine Niederlage macht den Tag nicht zum Unglückstag.|One defeat does not make a day unlucky.\nسمعتُ صوتاً ثم انطفأ المصباح. ماذا أعرف؟/أعرف الترتيب وأحتاج دليلاً على السبب/الصوت هو السبب حتماً/الصوت يجلب النحس|Ein Geräusch, dann geht das Licht aus. Was weiß ich?/Die Reihenfolge, die Ursache ist offen/Das Geräusch war sicher schuld/Es bringt Pech|I heard a noise, then the light went out. What do I know?/The order, but I need evidence of the cause/The sound must have caused it/The sound brings bad luck~أسأل شخصاً بالغاً ولا ألمس الأسلاك.|Ich frage Erwachsene und fasse keine Kabel an.|I ask an adult and leave the wires alone.\nأيّ عبارة تصف فائدة حقيقية للمسطرة؟/تساعدني على رسم خط مستقيم/تضمن علامتي/تختار جوابي|Was kann mein Lineal?/Beim Zeichnen gerader Linien helfen/Die Note sichern/Für mich entscheiden|What can my ruler do?/Help draw a straight line/Guarantee my grade/Choose my answer~أعرف كيف تساعدني الأداة في عملي.|Ich kann erklären, wie das Werkzeug hilft.|I can explain how the tool helps.\nقال لي أبي قبل المسابقة «ستبذل جهدك». كيف أفهم كلامه؟/تشجيع يبعث الأمل/وعد أكيد بالفوز/لن أحتاج للتدريب|Papa sagt „Du gibst dein Bestes“. Was bedeutet das?/Das macht mir Mut/Ich gewinne sicher/Ich muss nicht üben|Dad says “You’ll do your best.” What does that mean?/His words encourage me/A guaranteed win/No need to practise~الكلمة الطيّبة تشجّعني. أواصل التدريب وأستعين بالله.|Gute Worte machen Mut. Ich übe und bitte Allah um Hilfe.|Kind words encourage me. I practise and seek Allah’s help.\n".trim().split('\n')[step].split('~');
frame(t('تحدّي الدليل|Beweisrunde|Evidence challenge'),N(step+1)+' / '+N(6),menu);layout([7,0,1,3,2,5][step]);quiz(row[0],row[1],true)
}
if(stats[6]===6){idx=6;step=6;challenge()}else menu()
}
window.HUDHUDL13={open};

if(location.hash==='#l13'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
