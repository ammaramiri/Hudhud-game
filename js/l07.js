/* L07 • Books and messengers. All activity state belongs to this play-through. */
(()=>{
'use strict';
const base=new URL('../assets/l07/',document.currentScript.src).href;
const art=k=>base+k+'.webp';
const title='الإيمان بالكتب والرسل|Bücher und Gesandte|Books and messengers';
const books=[
 ['التوراة|Tora|Torah','موسى|Musa|Musa'],
 ['الزَّبور|Zabur|Zabur','داود|Dawud|Dawud'],
 ['الإنجيل|Indschil|Injil','عيسى|Isa|Isa'],
 ['القرآن الكريم|Koran|Quran','محمد ﷺ|Muhammad ﷺ|Muhammad ﷺ']
];
let lessons;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
lessons=[
 ['desk','دفتر الاكتشاف|Mein Entdeckerheft|My discovery journal',
 ((isGirl?"في دفتري أربع علامات. أيّ كتاب أَنزل الله على كلّ رسول من هؤلاء الأربعة؟ المسي الدفتر لنبدأ.":"في دفتري أربع علامات. أيّ كتاب أَنزل الله على كلّ رسول من هؤلاء الأربعة؟ المس الدفتر لنبدأ.")+"|Vier Lesezeichen warten auf dich. Welches Buch bekam welcher Gesandte von Allah? Tippe auf das Heft.|Four bookmarks are waiting. Which book did Allah reveal to each of these messengers? Tap the journal."),
 'open','أؤمن بكلّ الكتب التي أنزلها الله وبجميع رسله.|Ich glaube an alle Bücher, die Allah offenbart hat, und an alle seine Gesandten.|I believe in all the books Allah revealed and all His messengers.'],
 ['path','من هو الرسول؟|Was ist ein Gesandter?|Who is a messenger?',
 'اختار الله من البشر رسلاً. ما مهمّتهم؟|Allah wählte Menschen als Gesandte aus. Was war ihre Aufgabe?|Allah chose people as messengers. What was their task?',
 ['أن يرسموا طرق السفر|Reisewege aufzeichnen|To draw travel maps','أن يبلّغوا الناس ما أوحى الله إليهم|Den Menschen Allahs Botschaft überbringen|To tell people what Allah revealed to them'],1,
 'دعا الرسل أقوامهم إلى عبادة الله وحده.|Die Gesandten riefen dazu auf, Allah allein anzubeten.|The messengers called people to worship Allah alone.',
 ((isGirl?"فكّري في كلمة «رسالة». ماذا يفعل الرسول بها؟":"فكّر في كلمة «رسالة». ماذا يفعل الرسول بها؟")+"|Denk an eine Botschaft. Was macht ein Gesandter damit?|Think of a message. What does a messenger do with it?")],
 ['desk','علامات الكتب الأربع|Vier Lesezeichen|Four bookmarks',
 ((isGirl?"أنزل الله كتباً لهداية الناس. افتحي كلّ علامة لتعرفي على مَن أُنزل الكتاب.":"أنزل الله كتباً لهداية الناس. افتح كلّ علامة لتعرف على مَن أُنزل الكتاب.")+"|Allah offenbarte Bücher, um den Menschen den Weg zu zeigen. Öffne jedes Lesezeichen.|Allah revealed books to guide people. Open each bookmark to find out who received the book."),
 'explore','هذه أربعة من كتب الله. أؤمن أيضاً بما لم أعرف اسمه منها.|Das sind vier von Allahs Büchern. Ich glaube auch an die Bücher, deren Namen ich nicht kenne.|These are four of Allah’s books. I also believe in those whose names I do not know.'],
 ['path','رسالة واحدة|Eine gemeinsame Botschaft|One shared message',
 'عاش الرسل في أزمنة مختلفة. إلى ماذا دعوا جميعاً؟|Die Gesandten lebten zu verschiedenen Zeiten. Wozu riefen sie alle auf?|The messengers lived at different times. What did they all call people to do?',
 ['أن نعبد الله وحده|Nur Allah anzubeten|Worship Allah alone','أن نتكلّم لغة واحدة|Dieselbe Sprache zu sprechen|Speak the same language','أن نسكن في بلد واحد|Im selben Land zu leben|Live in one country'],0,
 'اختلفت لغاتهم، ودعوتهم إلى توحيد الله واحدة.|Ihre Sprachen waren verschieden. Alle lehrten, nur Allah anzubeten.|They spoke different languages and all taught people to worship Allah alone.',
 ((isGirl?"تذكّري ما بلّغه الرسل عن عبادة الله.":"تذكّر ما بلّغه الرسل عن عبادة الله.")+"|Denk daran, wen wir anbeten.|Think about whom we worship.")],
 ['desk','أصل كلّ كتاب برسوله|Was gehört zusammen?|Find the pairs',
 ((isGirl?"المسي اسم الكتاب ثم اسم الرسول الذي أُنزل عليه. يمكنك البدء بأيّ كتاب.":"المس اسم الكتاب ثم اسم الرسول الذي أُنزل عليه. يمكنك البدء بأيّ كتاب.")+"|Tippe auf ein Buch und dann auf den Gesandten, dem es offenbart wurde.|Tap a book, then the messenger it was revealed to. Start with any book."),
 'pairs',((isGirl?"جمعتِ الأزواج الأربعة. بقي أن نعرف كيف نعمل بما تعلّمناه.":"جمعتَ الأزواج الأربعة. بقي أن نعرف كيف نعمل بما تعلّمناه.")+"|Alle vier Paare stimmen. Wie setzen wir das Gelernte um?|All four pairs match. How can we put what we learned into practice?")],
 ['quran','القرآن الكريم|Der Koran|The Quran',
 'أنزل الله القرآن على محمد ﷺ، خاتم النبيين. ماذا تعني «خاتم النبيين»؟|Allah offenbarte Muhammad ﷺ den Koran. Er ist der letzte Prophet. Was bedeutet das?|Allah revealed the Quran to Muhammad ﷺ, the final prophet. What does “final prophet” mean?',
 ['هو أوّل نبيّ|Er ist der erste Prophet.|He is the first prophet.','هو النبيّ الوحيد|Er ist der einzige Prophet.|He is the only prophet.','لا نبيّ بعده|Nach ihm kommt kein Prophet mehr.|No prophet comes after him.'],2,
 'محمد ﷺ آخر الأنبياء. نؤمن به وبجميع الرسل قبله.|Muhammad ﷺ ist der letzte Prophet. Wir glauben an ihn und an alle Gesandten vor ihm.|Muhammad ﷺ is the last prophet. We believe in him and all the messengers before him.',
 'الخاتم هنا يعني الأخير.|Das Wort bedeutet hier „der Letzte“.|Final means last.'],
 ['quran','من القراءة إلى العمل|Lesen und handeln|Read and act',
 ((isGirl?"في القرآن يأمرنا الله أن نردّ الأمانات إلى أصحابها. المسي المصحف لتكتشفي معنى الأمانة.":"في القرآن يأمرنا الله أن نردّ الأمانات إلى أصحابها. المس المصحف لتكتشف معنى الأمانة.")+"|Im Koran fordert Allah uns auf, Anvertrautes zurückzugeben. Tippe auf den Koran, um ein Beispiel zu sehen.|In the Quran, Allah tells us to return what we are entrusted with. Tap the Quran for an example."),
 'open','إذا ترك صديقي شيئاً عندي، أحفظه وأردّه إليه.|Wenn mir jemand etwas anvertraut, passe ich darauf auf und gebe es zurück.|If a friend leaves something with me, I keep it safe and return it.'],
 ['case','مقلمة يزن|Yazans Mäppchen|Yazan’s pencil case',
 ((isGirl?"ترَك يزن مقلمته عندك. انتهى الدرس، وهو يبحث عنها. ماذا تفعلين؟":"ترَك يزن مقلمته عندك. انتهى الدرس، وهو يبحث عنها. ماذا تفعل؟")+"|Yazan hat dir sein Mäppchen anvertraut. Nach dem Unterricht sucht er es. Was tust du?|Yazan left his pencil case with you. After class he is looking for it. What do you do?"),
 ['أتركها على المقعد وأخرج|Ich lasse es auf dem Tisch liegen und gehe.|Leave it on the desk and go.','أنادي يزن وأُعيدها إليه|Ich rufe Yazan und gebe es ihm zurück.|Call Yazan and give it back.','آخذها إلى البيت لأردّها غداً|Ich nehme es mit und gebe es morgen zurück.|Take it home and return it tomorrow.'],1,
 'رددتُ الأمانة إلى صاحبها. هكذا أعمل بما تعلّمتُ من القرآن.|Ich habe Yazan sein Mäppchen zurückgegeben. So handle ich nach dem Koran.|I returned the pencil case to Yazan. That is how I follow what I learned from the Quran.',
 'يزن هنا ويحتاج مقلمته الآن.|Yazan ist hier und braucht es jetzt.|Yazan is here and needs it now.'],
 ['path','هل أعرف جميع الرسل؟|Kenne ich alle Gesandten?|Do I know all the messengers?',
 'أعرف أسماء بعض الرسل فقط. بمَن أؤمن؟|Ich kenne nur einige Gesandte mit Namen. An wen glaube ich?|I only know some messengers by name. Which ones do I believe in?',
 ['بجميع رسل الله|An alle Gesandten Allahs|All of Allah’s messengers','بمَن أعرف أسماءهم فقط|Nur an die, deren Namen ich kenne|Only those whose names I know'],0,
 'أؤمن بجميع رسل الله، مَن عرفتُ أسماءهم ومَن لم أعرف.|Ich glaube an alle Gesandten Allahs, auch wenn ich nicht alle Namen kenne.|I believe in all of Allah’s messengers, even those whose names I do not know.',
 'هل معرفتي بالأسماء شرط للإيمان بهم؟|Muss ich alle Namen kennen, um an sie zu glauben?|Do I need to know their names to believe in them?'],
 ['desk','أكمل صفحة دفتري|Meine letzte Heftseite|Finish my journal page',
 ((isGirl?"رتّبي الكلمات لتتذكّري ما آمنتِ به اليوم.":"رتّب الكلمات لتتذكّر ما آمنتَ به اليوم.")+"|Setze den Satz aus den Teilen zusammen.|Put the parts of the sentence in order."),
 'phrase','أقرأ القرآن، وأعمل به، وأتّبع رسول الله محمداً ﷺ.|Ich lese den Koran, handle danach und folge dem Gesandten Muhammad ﷺ.|I read the Quran, act on it and follow the Messenger Muhammad ﷺ.']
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
 const d=active=el(document.body,'dialog','books7');
 d.dir=lang==='ar'?'rtl':'ltr';d.lang=lang;d.setAttribute('aria-label',t(title));
 const header=el(d,'header'),exit=btn(header,t('إلى الجناح|Zum Bereich|Back'),()=>d.close(),'exit');
 el(header,'strong','',t(title));const count=el(header,'bdi');
 const track=el(d,'div','track7'),bar=el(track,'div'),main=el(d,'div','layout7');
 const picture=el(main,'div','art7'),panel=el(main,'section'),h=el(panel,'h2'),text=el(panel,'p'),actions=el(panel,'div','actions7'),note=el(panel,'div','note7');
 h.tabIndex=-1;note.setAttribute('role','status');
 let i=0,passed=false;
 const next=btn(panel,t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue")),()=>{
   if(!passed||!d.open)return;
   passed=false;next.disabled=true;
   if(i===lessons.length-1){window.HUDHUDProgress.mark('l07');onComplete?.();d.close();return}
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
  HHPlace.put('l07',i);
  const [k,name,ask,mode,right,ok,no]=lessons[i];
  next.disabled=true;actions.replaceChildren();note.textContent='';note.className='note7';
  picture.replaceChildren();picture.style.backgroundImage='url("'+art(k)+'")';
  picture.setAttribute('aria-label',t({desk:'دفتر|Heft|Journal',path:'طريق بين الأشجار|Weg durch Olivenbäume|Path through olive trees',quran:'مصحف|Koran|Quran',case:'مقلمة|Mäppchen|Pencil case'}[k]));
  count.textContent=num(i+1)+' / '+num(lessons.length);bar.style.width=100*(i+1)/lessons.length+'%';
  h.textContent=t(name);text.textContent=t(ask);
  if(mode==='open'){
   const hit=btn(picture,t(k==='desk'?'أفتح دفتري|Heft öffnen|Open journal':'مثال|Beispiel|Example'),()=>{hit.remove();pass(right)},'hit7')
  }else if(mode==='explore'){
   const seen=new Set(),grid=el(actions,'div','tabs7');
   books.forEach(([book,who],j)=>{
    const a=btn(grid,t(book),()=>{
     if(seen.has(j))return;
     seen.add(j);a.disabled=true;a.classList.add('found');el(a,'small','',t(who));
     if(seen.size===4)pass(right);
     else feedback(t('أنزل الله '+t(book)+' على '+t(who)+(j===3?'':' عليه السلام')+'.|Allah offenbarte '+t(who)+(j===3?'':' (Friede sei mit ihm)')+' '+['die Tora','den Zabur','das Indschil','den Koran'][j]+'.|Allah revealed the '+t(book)+' to '+t(who)+(j===3?'':' (peace be upon him)')+'.'))
    },'tab7')
   })
  }else if(mode==='pairs'){
   const grid=el(actions,'div','pairs7'),left=el(grid,'div'),other=el(grid,'div');
   let sel=null,matched=0,mistakes=0;
   const keys=books.map(([book],j)=>btn(left,t(book),()=>{
    if(sel!==j)mistakes=0;sel=j;keys.forEach((b,n)=>b.setAttribute('aria-pressed',String(n===j)));
    feedback(t((window.HUDHUDPlayer.address("اختر اسم الرسول.","اختاري اسم الرسول.")+"|Wähle den Gesandten.|Choose the messenger.")));
   }));
   [2,3,1,0].forEach(j=>{
    const a=btn(other,t(books[j][1]),()=>{
     if(sel===null)return feedback(t((window.HUDHUDPlayer.address("اختر كتاباً أولاً.","اختاري كتاباً أولاً.")+"|Wähle zuerst ein Buch.|Choose a book first.")),true);
     if(sel!==j)return feedback(++mistakes>=2?t(books[sel][0])+' — '+t(books[sel][1]):t((window.HUDHUDPlayer.address("جرّب اسماً آخر.","جرّبي اسماً آخر.")+"|Versuche einen anderen Namen.|Try another name.")),true);
     const b=keys[j];b.removeAttribute('aria-pressed');sel=null;mistakes=0;matched++;
     for(const z of [a,b]){z.disabled=true;z.classList.add('found');el(z,'bdi','pairNum',num(matched))}
     if(matched===4)pass(right);else feedback(t(books[j][0])+' — '+t(books[j][1]))
    })
   })
  }else if(mode==='phrase'){
   const parts=t('أؤمنُ،بكتبِ الله،ورُسُلِه جميعاً|Ich glaube،an alle Bücher Allahs،und an alle seine Gesandten|I believe،in all of Allah’s books،and all His messengers').split('،');
   const line=el(actions,'div','line7');let pos=0;
   for(const j of [2,0,1]){
    const b=btn(actions,parts[j],()=>{
     if(j!==pos)return feedback(t((window.HUDHUDPlayer.address("ابدأ بـ","ابدئي بـ")+"|Weiter mit|Next part"))+' «'+parts[pos]+'»',true);
     b.disabled=true;b.hidden=true;line.textContent=parts.slice(0,++pos).join(' ');note.textContent='';
     if(pos===parts.length)pass(right);else fx('place')
    })
   }
  }else{
   HUDHUDQuiz.mix(actions);mode.forEach((label,j)=>{
    const a=btn(actions,t(label),()=>{
     if(j!==right)return feedback(HUDHUDQuiz.hint(note,(i===1?'messenger':'look'),t(no),lang,i),true);
     a.classList.add('found');pass(ok)
    })
   })
  }
  h.focus({preventScroll:true});d.scrollTop=0
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()},{once:true});
 d.showModal();
 i=HHPlace.get('l07',10-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{passed=false;i=0;draw()});
 draw()
}
window.HUDHUDL07={open};
if(location.hash==='#l07'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
