(()=>{
const art=['road','mercy'].map(k=>new URL('../assets/l19/'+k+'.webp',document.currentScript.src).href);
let cases;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
cases=("0\nخطوات على الطريق|Spuren auf dem Weg|Footprints on the path\nحكى النبي ﷺ عن رجلٍ كان يمشي في طريق، فاشتدّ به العطش.|Der Prophet ﷺ erzählte von einem Mann, der unterwegs großen Durst bekam.|The Prophet ﷺ told of a man who grew very thirsty as he walked along a road.\n"+(isGirl?"اتبعي الآثار المضيئة من أسفل الطريق إلى أعلاه.":"اتبع الآثار المضيئة من أسفل الطريق إلى أعلاه.")+"|Folge den leuchtenden Spuren von unten nach oben.|Follow the glowing tracks from bottom to top.\n"+(isGirl?"تخيّلي شدّة عطشه. ما الذي يحتاج إليه الآن؟":"تخيّل شدّة عطشه. ما الذي يحتاج إليه الآن؟")+"|Stell dir seinen Durst vor. Was braucht er jetzt?|Imagine his thirst. What does he need now?\n\n2\nبئر في الطريق|Ein Brunnen am Weg|A well on the way\nوجد الرجل بئراً. والبئر حفرة عميقة يصل الناس منها إلى الماء.|Der Mann fand einen Brunnen. Das ist ein tiefer Schacht, in dem man Wasser erreicht.|The man found a well, a deep hole that reaches water underground.\n"+(isGirl?"المسي صورة البئر لتكشفي الماء.":"المس صورة البئر لتكشف الماء.")+"|Tippe auf das Bild des Brunnens und entdecke das Wasser.|Tap the picture of the well to reveal the water.\nنزل الرجل فشرب ثم صعد. أنا أبقى بعيداً عن الآبار وأطلب الماء من شخص بالغ.|Der Mann stieg hinab, trank und kam wieder herauf. Ich bleibe von Brunnen fern und bitte Erwachsene um Wasser.|The man climbed down, drank and came back up. I stay away from wells and ask a grown-up for water.\n\n4\nمَن هناك؟|Wer ist da?|Who is there?\nخرج الرجل من البئر فرأى حيواناً. في الرسم آثار تساعدك على اكتشافه.|Als der Mann herauskam, sah er ein Tier. Die Spuren im Bild geben dir einen Hinweis.|When the man came out, he saw an animal. The tracks in the picture are a clue.\n"+(isGirl?"المسي أثر الكفّ الكبير.":"المس أثر الكفّ الكبير.")+"|Tippe auf den großen Pfotenabdruck.|Tap the large paw print.\nرأى كلباً يلهث ويأكل الثَّرى من شدّة العطش.|Er sah einen Hund. Er hechelte und fraß vor lauter Durst feuchte Erde.|He saw a dog panting and eating damp earth because it was so thirsty.\n\n6\nما معنى الثَّرى؟|Was bedeutet „ath-Tharā“?|What does “ath-tharā” mean?\nكان الكلب يلهث، أي يتنفّس بسرعة، ويأكل الثَّرى بحثاً عن الرطوبة.|Der Hund hechelte, atmete also schnell. Auf der Suche nach Feuchtigkeit fraß er etwas vom Boden.|The dog was panting, breathing quickly. Looking for moisture, it ate some of the ground beneath it.\nأيّ شيء هو الثَّرى؟/التراب النديّ/ورق الشجر/الحصى الجافّ|Was fraß der Hund?/Feuchte Erde/Blätter/Trockene Kiesel|What did the dog eat?/Damp earth/Leaves/Dry pebbles\nالثَّرى ترابٌ فيه رطوبة. كان الكلب بحاجة إلى الماء.|Das Wort bedeutet feuchte Erde. Der Hund brauchte Wasser.|The word means damp earth. The dog needed water.\n\n5\nتذكّر عطشه|Er erinnert sich|He remembered his thirst\nفكّر الرجل في حال الكلب. قبل قليل كان هو أيضاً يبحث عن الماء.|Der Mann dachte nach. Gerade eben hatte er selbst nach Wasser gesucht.|The man paused to think. A moment earlier, he too had been looking for water.\nما الذي فهمه عندما رأى الكلب؟/اشتدّ به العطش مثلي/يريد أن يلعب معي/يريد أن يدلّني على الطريق|Was verstand er?/Er ist so durstig wie ich es war/Er will mit mir spielen/Er will mir den Weg zeigen|What did he understand?/It is as thirsty as I was/It wants to play with me/It wants to show me the way\nتذكّر ما شعر به، ففهم حاجة الكلب وقرّر أن يسقيه.|Sein eigener Durst half ihm zu verstehen, was der Hund brauchte. Er wollte ihm Wasser geben.|Remembering his own thirst helped him understand the dog’s need. He decided to give it water.\n\n8\nوعاء غير متوقّع|Ein ungewöhnliches Gefäß|An unusual container\nعاد الرجل إلى البئر. واستعمل خُفّه، وهو ما يُلبس في القدم ويُصنع من الجلد، ليحمل الماء.|Der Mann ging zurück zum Brunnen. Als Gefäß nahm er seinen Chuff, einen weichen Lederschuh.|The man went back to the well. To carry water he used his khuff, a soft leather shoe.\n"+(isGirl?"المسي فتحة الخُفّ لتري كيف حمل الماء.":"المس فتحة الخُفّ لترى كيف حمل الماء.")+"|Tippe auf die Öffnung des Schuhs.|Tap the opening of the shoe to see how it held water.\nملأ خُفّه بالماء وأمسكه بفمه، ثم صعد.|Er füllte den Schuh mit Wasser, hielt ihn mit dem Mund fest und stieg hinauf.|He filled the shoe with water, held it in his mouth and climbed up.\n\n9\nحتى وصل الماء|Bis das Wasser ankam|Getting the water there\nالآن صار الماء في الخُفّ. كيف أوصله الرجل إلى الكلب؟|Nun war Wasser im Schuh. Wie brachte der Mann es zum Hund?|The shoe was full. How did the man bring the water to the dog?\n"+(isGirl?"رتّبي أفعال الرجل.":"رتّب أفعال الرجل.")+"/أمسك الخُفّ بفمه/صعد من البئر/سقى الكلب|Ordne die Schritte./Er hielt den Schuh mit dem Mund fest/Er stieg aus dem Brunnen/Er gab dem Hund Wasser|Put his actions in order./He held the shoe in his mouth/He climbed out of the well/He gave the dog water\nشرب الكلب. صارت رحمة الرجل عملاً نفع به مخلوقاً عطشاناً.|Der Hund trank. Aus Mitgefühl wurde eine Tat, die einem durstigen Tier half.|The dog drank. The man turned his compassion into help for a thirsty animal.\n\n10\nجزاء الرحمة|Der Lohn für Mitgefühl|The reward for mercy\nلم ينتهِ الحديث عند شرب الكلب. أخبرنا النبي ﷺ بما ناله الرجل من الله.|Die Erzählung endet nicht damit, dass der Hund trank. Der Prophet ﷺ berichtete, was Allah dem Mann schenkte.|The story did not end when the dog drank. The Prophet ﷺ told us what Allah granted the man.\nماذا كان جزاؤه؟/شكر الله له فغفر له/أعطاه أهل القرية مالاً/وجد كنزاً في الطريق|Was war sein Lohn?/Allah würdigte seine Tat und vergab ihm/Das Dorf gab ihm Geld/Er fand einen Schatz|What was his reward?/Allah appreciated his deed and forgave him/The village gave him money/He found treasure\n«فَشَكَرَ اللَّهُ لَهُ، فَغَفَرَ لَهُ». هكذا أخبرنا النبي ﷺ.|Allah nahm seine gute Tat an und vergab ihm.|Allah accepted his kind deed and forgave him.\n\n13\nسؤال الصحابة|Die Frage der Gefährten|The companions’ question\nسأل الصحابة النبي ﷺ عن الأجر في الإحسان إلى الحيوانات. وأوضح لهم أن الرحمة بكلّ كائن حيّ فيها أجر.|Die Gefährten fragten, ob es Lohn dafür gibt, Tieren Gutes zu tun. Der Prophet ﷺ antwortete, dass Güte gegenüber jedem Lebewesen belohnt wird.|The companions asked if caring for animals earns a reward. The Prophet ﷺ explained that there is a reward for kindness to every living creature.\nهل يقتصر الأجر على سقاية الكلاب؟/لا، أُحسن إلى سائر الحيوانات أيضاً/نعم، للكلاب وحدها/فقط إذا كان الحيوان ملكي|Gilt das nur für Hunde?/Nein, auch andere Tiere verdienen Fürsorge/Ja, nur für Hunde/Nur für meine eigenen Tiere|Is it only about giving dogs water?/No, I care for other animals too/Yes, only dogs/Only if I own the animal\nمن الرحمة أن أوفّر الماء للطيور أيضاً.|Auch Wasser für Vögel bereitzustellen ist eine gute Tat.|Leaving water for birds is a kind act too.\n\n7\nكلمات الحكاية|Wörter der Geschichte|Words from the story\nثلاث كلمات تساعدني على رواية الحديث بأسلوبي.|Drei Begriffe helfen mir, die Geschichte nachzuerzählen.|Three words help me retell the story.\n"+(isGirl?"اختاري الكلمة المناسبة لكل صورة.":"اختر الكلمة المناسبة لكل صورة.")+"/البئر/الثَّرى/الخُفّ|Welches Wort passt zum Bild?/Brunnen/Feuchte Erde/Lederschuh|Match each picture to a word./Well/Damp earth/Leather shoe\nعرفت الآن من أين جاء الماء، وماذا كان الكلب يأكل، وفيمَ حمل الرجل الماء.|Jetzt kennst du die Wasserquelle, die feuchte Erde und das Gefäß des Mannes.|Now you know where the water came from, what the dog ate and how the man carried water.\n\n14\nكلب بعيد عنّي|Ein Hund in der Ferne|A dog in the distance\nأنا في فناء البيت. أرى من بعيد كلباً لا أعرفه ويبدو عطشاناً.|Ich bin im Hof. In der Ferne sehe ich einen fremden Hund. Er wirkt durstig.|I am in the courtyard. Far away I see a dog I do not know. It looks thirsty.\nكيف أساعد بأمان؟/أبقى بعيداً وأخبر شخصاً بالغاً أثق به/أركض نحوه/أقترب لألمسه|Wie helfe ich sicher?/Ich halte Abstand und hole eine erwachsene Vertrauensperson/Ich renne zum Hund/Ich gehe hin und streichle ihn|How can I help safely?/Stay back and tell a trusted adult/Run towards it/Go closer to pet it\nأصف مكانه للشخص البالغ وأترك له اختيار الطريقة الآمنة للمساعدة.|Ich beschreibe den Ort. Die erwachsene Person entscheidet, wie sie sicher helfen kann.|I describe where the dog is. The adult decides how to help safely.\n\n15\nقطرة رحمة|Ein Tropfen Güte|A drop of kindness\nطلب منّي شخص بالغ أن أجهّز الماء هنا في الفناء. سيأخذ الوعاء بنفسه وأنا أبقى بعيداً عن الكلب.|Eine erwachsene Person bittet mich, im Hof Wasser vorzubereiten. Sie bringt die Schale selbst hinaus. Ich bleibe auf Abstand.|A grown-up asks me to prepare water here in the courtyard. They will take the bowl outside. I stay away from the dog.\n"+(isGirl?"اختاري ما تضعه في الوعاء النظيف.":"اختر ما تضعه في الوعاء النظيف.")+"/ماء نظيف/عصير/ماء فيه تراب|Was kommt in die saubere Schale?/Sauberes Wasser/Saft/Schmutziges Wasser|What goes in the clean bowl?/Clean water/Juice/Muddy water\nالماء جاهز. أترك للشخص البالغ حمل الوعاء، وأغسل يديّ.|Das Wasser ist bereit. Die erwachsene Person nimmt die Schale mit. Ich wasche meine Hände.|The water is ready. The adult takes the bowl and I wash my hands.\n").trim().split('\n\n').map(s=>s.split('\n'));
});

function open({lang='ar',onClose,onComplete}={}){
if(document.querySelector('.tale64'))return;
const t=s=>s.split('|')[['ar','de','en'].indexOf(lang)]||s.split('|')[0],N=i=>i.toLocaleString(lang==='ar'?'ar-EG':'en');
function E(p,tag,c='',s=''){let e=document.createElement(tag);e.className=c;e.textContent=s;p.append(e);return e}
function B(p,s,f,c=''){let b=E(p,'button',c,s);b.type='button';b.onclick=f;return b}
function mix(a){for(let i=a.length-1;i;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function picture(p,i){let e=E(p,'div','art');e.style.backgroundImage='url("'+art[Math.floor(i/9)]+'")';e.style.backgroundPosition=(i%3*50)+'% '+(Math.floor(i%9/3)*50)+'%';return e}
const d=E(document.body,'dialog','tale64');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.showModal();d.onclose=()=>{d.remove();onClose?.()};
const title=t('سقاية الكلب العطشان|Wasser für den durstigen Hund|Water for a thirsty dog'),key='hh-story64';
let main,R,L,pic,note,i=0,reached=0,player;
try{reached=Math.min(12,Math.max(0,parseInt(localStorage.getItem(key))||0))}catch{}
function save(){try{localStorage.setItem(key,reached)}catch{}}

d.onclose=()=>{d.remove();onClose?.()};
function frame(label,count,back){
d.replaceChildren();let top=E(d,'header');B(top,back?t('الفهرس|Inhalt|Contents'):t('خروج|Zurück|Exit'),back||(()=>d.close()),'back');E(top,'strong','',label);E(top,'span','',count);
main=E(d,'section');d.scrollTop=0;d.oncancel=back?e=>{e.preventDefault();back()}:null
}
function layout(img){let g=E(main,'div','split');L=E(g,'div','left');pic=picture(L,img);R=E(g,'div','right');note=E(R,'div','note');note.setAttribute('role','status')}
function swap(j){pic.remove();pic=picture(L,j);L.prepend(pic)}
function menu(){
frame(title,N(reached)+' / '+N(12));
let hero=E(main,'div','hero');picture(hero,5);let block=E(hero,'div');
E(block,'small','',t('من حديث النبي ﷺ|Eine Überlieferung des Propheten ﷺ|A story told by the Prophet ﷺ'));
E(block,'h2','',t('عطشٌ يعرفه|Ein vertrauter Durst|A familiar thirst'));
E(block,'p','',t('شرب الرجل وخرج من البئر. ما الذي جعله يعود إلى البئر؟|Der Mann hatte getrunken. Warum ging er zurück zum Brunnen?|The man had quenched his thirst. Why did he go back to the well?'));
B(block,t(reached===12?(window.HUDHUDPlayer.address("رتّب القصة","رتّبي القصة")+"|Geschichte ordnen|Order the story"):reached?'أتابع الحكاية|Weiterlesen|Continue':'أفتح الحكاية|Buch öffnen|Open story'),()=>page(reached),'primary start');
let cards=E(main,'div','chapters');
cases.forEach((c,j)=>{let b=B(cards,'',()=>page(j),'tile');picture(b,+c[0].split(' ')[0]);E(b,'span','',(j<reached?'✓ ':N(j+1)+' · ')+t(c[1]));b.disabled=j>reached});
E(main,'small','',t('الرسوم للتخيّل. آخر موقفين من حياتنا اليوم.|Die Bilder sind Illustrationen. Die letzten zwei Aufgaben spielen heute.|These are illustrations. The last two activities take place today.'))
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
HHPlace.put('l19',j);
i=j;if(i===12)return finale();
let [img,label,story,question,answer]=cases[i];
frame(title,N(i+1)+' / '+N(12),menu);layout(+img);
if(i===8){let v=E(L,'p','saying hh-sacred','«فِي كُلِّ كَبِدٍ رَطْبَةٍ أَجْرٌ»');v.dir='rtl';v.lang='ar'}
E(R,'small','',t(i>=10?'من حياتي اليوم|Mein Alltag|In my life today':i===9?'أراجع الكلمات|Wortspiel|Word game':'من الحديث الشريف|Aus dem Hadith|From the hadith'));
E(R,'h2','',t(label));E(R,'p','story',t(story));
let [q,...opts]=t(question).split('/'),why=t(answer);
E(R,'strong','prompt',q);
function spot(x,y,action){
let btn=B(pic,'',()=>{btn.remove();action()},'spot');btn.style.left=x+'%';btn.style.top=y+'%';btn.setAttribute('aria-label',q)
}
if(i===0)return spot(31,89,()=>spot(51,71,()=>spot(64,55,()=>{swap(1);done(why)})));
if(i===1)return spot(50,55,()=>{swap(3);done(why)});
if(i===2)return spot(51,72,()=>{swap(5);done(why)});
if(i===5)return spot(64,23,()=>{swap(9);done(why)});
if(i===6)return order(opts,()=>{swap(10);done(why)});
const retry=t((window.HUDHUDPlayer.address("تأمّل المشهد وجرّب من جديد.","تأمّلي المشهد وجرّبي من جديد.")+"|Schau noch einmal genau hin.|Look again and try once more."));
if(i===9){
let row=E(R,'div','order'),steps=mix([0,1,2]),n=0;
function match(){
let key=steps[n];swap([2,6,8][key]);row.replaceChildren();note.textContent='';
E(row,'small','',N(n+1)+' / '+N(3))
mix([0,1,2]).forEach(k=>{let b=B(row,opts[k],()=>{
if(k!==key){b.disabled=true;note.textContent=retry;return}
b.classList.add('picked');if(++n===3)done(why);else match()
},'opt')})
}
return match()
}
mix([0,1,2]).forEach(k=>{let b=B(R,opts[k],()=>{
if(k){b.disabled=true;b.classList.add('miss');note.textContent=retry;return}
b.classList.add('picked');
if(i===7)swap(11);
if(i===8)swap(12);
if(i===11){
R.querySelectorAll('.opt').forEach(x=>x.remove());note.textContent='';
let msg=t((window.HUDHUDPlayer.address("المس الوعاء لملئه بالماء.","المسي الوعاء لملئه بالماء.")+"|Tippe auf die Schale, um sie zu füllen.|Tap the bowl to fill it."));
R.querySelector('.prompt').textContent=q=msg;
spot(50,38,()=>{swap(16);done(why)});pic.scrollIntoView({block:'nearest'});return
}
done(why)
},'opt')})
}

function finale(){HHPlace.put('l19',cases.length);
frame(title,N(12)+' / '+N(12),menu);layout(5);E(R,'h2','',t('أروي الحكاية بالترتيب|Was geschah zuerst?|Retell the story in order'));
order(t('عطش الرجل/شرب من البئر/رأى الكلب/ملأ الخُفّ/سقى الكلب/غفر الله له|Der Mann wurde durstig/Er trank aus dem Brunnen/Er sah den Hund/Er füllte den Schuh/Er gab dem Hund Wasser/Allah vergab ihm|The man grew thirsty/He drank from the well/He saw the dog/He filled his shoe/He gave the dog water/Allah forgave him').split('/'),()=>{
function finish(){if(!d.open)return;try{localStorage.removeItem(key)}catch{}d.close();window.HUDHUDProgress.mark('l19',false,{notes:Array.from(R.querySelectorAll('h1,h2,h3,blockquote,p'),e=>e.textContent)});onComplete?.()}
frame(title,'✓',finish);layout(17);E(R,'h2','',t('وسام قطرة الرحمة|Medaille des Mitgefühls|Drop of mercy medal'));
E(R,'p','',t('أنتبه لحاجة الحيوان، وأساعده برحمة وأمان.|Ich achte darauf, was ein Tier braucht, und helfe sicher und mitfühlend.|I notice what an animal needs and help with kindness and care.'));
if(window.HUDHUDFinish){finish();return}B(R,t('إنهاء|Fertig|Finish'),finish,'primary finish')
})
}
const checkpoint=HHPlace.get('l19',cases.length)||(!HHPlace.done('l19')&&reached?{at:reached}:null);
if(checkpoint){HHPlace.restart(d,lang,()=>{HHPlace.clear('l19');reached=0;save();page(0)});if(checkpoint.at===cases.length)finale();else page(checkpoint.at)}else menu()
}
window.HUDHUDL19={open};
if(location.hash==='#l19'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
