(()=>{
'use strict';
// Each row contains an illustration, title, prompt, discovery, interaction and optional hint.
// In a choice list, * marks each required answer. A wrong choice never consumes a turn.
let rows;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
rows=[
['library','ماذا يخبرنا القرآن؟|Was sagt der Koran?|What does the Quran tell us?',
((isGirl?"المسي المصحف لتكتشفي ركناً من أركان الإيمان.":"المس المصحف لتكتشف ركناً من أركان الإيمان.")+"|Tippe auf den Koran und entdecke eine Säule des Glaubens.|Tap the Quran to discover a pillar of faith."),
'أؤمن بالملائكة وإن كنت لا أراهم. أخبرنا الله عنهم في القرآن.|Ich glaube an die Engel, auch wenn ich sie nicht sehe. Allah erzählt uns im Koran von ihnen.|I believe in angels even though I cannot see them. Allah tells us about them in the Quran.','book'],
['library','مِن أيّ شيء؟|Woraus?|What were they made from?',
((isGirl?"أخبرنا النبي ﷺ أن الله خلق الملائكة من نور. اختاري الكلمة المناسبة.":"أخبرنا النبي ﷺ أن الله خلق الملائكة من نور. اختر الكلمة المناسبة.")+"|Der Prophet ﷺ sagte uns, dass Allah die Engel aus Licht erschaffen hat. Wähle das passende Wort.|The Prophet ﷺ told us Allah created angels from light. Pick the matching word."),
'خلق الله الملائكة من نور. لا نحتاج إلى رسمهم كي نؤمن بهم.|Allah hat die Engel aus Licht erschaffen. Wir müssen sie nicht zeichnen, um an sie zu glauben.|Allah created angels from light. We do not need to draw them to believe in them.',
['طين|Lehm|Clay','*نور|Licht|Light','ماء|Wasser|Water'],((isGirl?"اقرئي الجملة الأولى مرّة أخرى.":"اقرأ الجملة الأولى مرّة أخرى.")+"|Lies den ersten Satz noch einmal.|Read the first sentence again.")],
['valley','بماذا وصفهم الله؟|Was tun die Engel?|What do angels do?',
((isGirl?"الملائكة عباد الله. اختاري ما يفعلونه عندما يأمرهم الله بأمر.":"الملائكة عباد الله. اختر ما يفعلونه عندما يأمرهم الله بأمر.")+"|Die Engel dienen Allah. Was tun sie, wenn Allah ihnen einen Auftrag gibt?|Angels are servants of Allah. What do they do when Allah gives them a command?"),
'يطيعون الله ويفعلون ما يأمرهم به.|Sie gehorchen Allah und tun, was er ihnen aufträgt.|They obey Allah and carry out His commands.',
['*يطيعون الله|Sie gehorchen Allah|They obey Allah','يختارون ما يعجبهم فقط|Nur was ihnen gefällt|Only what they like'],((isGirl?"لا يعصون الله. جرّبي من جديد.":"لا يعصون الله. جرّب من جديد.")+"|Sie widersetzen sich Allah nie. Versuch es noch einmal.|They never disobey Allah. Try again.")],
['valley','مَن نزل بالقرآن؟|Wer überbrachte den Koran?|Who brought the Quran?',
((isGirl?"أرسل الله مَلَكاً بالقرآن إلى نبيّنا محمد ﷺ. افتحي البطاقة لتعرفي اسمه.":"أرسل الله مَلَكاً بالقرآن إلى نبيّنا محمد ﷺ. افتح البطاقة لتعرف اسمه.")+"|Allah sandte einen Engel mit dem Koran zu unserem Propheten Muhammad ﷺ. Decke die Karte auf.|Allah sent an angel with the Quran to our Prophet Muhammad ﷺ. Turn over the card to learn his name."),
'نزل جبريل عليه السلام بالقرآن على قلب النبي محمد ﷺ بإذن الله.|Dschibril überbrachte dem Propheten Muhammad ﷺ den Koran mit Allahs Erlaubnis.|Jibril brought the Quran to Prophet Muhammad ﷺ by Allah’s permission.','flip'],
['notes','أرتّب الكلمات|Ich ordne die Wörter|Put the words in order',
((isGirl?"ابدئي باسم المَلَك، ثم أكملي الجملة بالترتيب.":"ابدأ باسم المَلَك، ثم أكمل الجملة بالترتيب.")+"|Beginne mit dem Namen des Engels. Bilde dann den Satz.|Start with the angel’s name, then complete the sentence."),
'جبريل عليه السلام مَلَك من ملائكة الله.|Dschibril ist einer von Allahs Engeln.|Jibril is one of Allah’s angels.',
'order',((isGirl?"ابدئي بالاسم ثم الفعل. تبقى الكلمات الصحيحة في مكانها.":"ابدأ بالاسم ثم الفعل. تبقى الكلمات الصحيحة في مكانها.")+"|Erst der Name, dann das Verb. Richtige Wörter bleiben stehen.|Name first, then the verb. Correct words stay in place.")],
['notes','حتى كلماتي؟|Auch meine Worte?|Even my words?',
((isGirl?"المسي القلم لتقرئي ما أخبرنا الله عن الملائكة الكاتبين.":"المس القلم لتقرأ ما أخبرنا الله عن الملائكة الكاتبين.")+"|Tippe auf den Stift. Was sagt Allah über die Engel, die mitschreiben?|Tap the pencil. What does Allah tell us about the angels who record our deeds?"),
'من الملائكة مَن يكتب أقوالنا وأعمالنا. أتأنّى قبل أن أتكلّم.|Engel schreiben unsere Worte und Taten auf. Ich denke nach, bevor ich spreche.|Some angels record our words and actions. I think before I speak.','pen'],
['blocks','سقط البرج!|Der Turm ist umgefallen!|The tower fell!',
'اصطدمتُ ببرج صديقي دون قصد، ولم يرني أحد. ماذا أقول؟|Ich stoße aus Versehen den Turm um. Niemand sieht es. Was sage ich?|I knocked over my friend’s tower by accident. Nobody saw me. What do I say?',
'قلتُ الحقيقة واعتذرتُ. والآن أستطيع أن أُصلح ما حدث.|Ich habe die Wahrheit gesagt und mich entschuldigt. Jetzt kann ich helfen.|I told the truth and apologised. Now I can help.',
['سقط وحده!|Er ist von allein umgefallen!|It fell by itself!','*أنا أسقطتُه، أعتذر.|Das war ich. Tut mir leid.|I knocked it over. I’m sorry.'],((isGirl?"تذكّري ما حدث فعلاً، واختاري كلاماً صادقاً.":"تذكّر ما حدث فعلاً، واختر كلاماً صادقاً.")+"|Was ist wirklich passiert? Sag es ehrlich.|What really happened? Tell the truth.")],
['blocks','نبنيه معاً|Wir bauen zusammen|Let’s rebuild it',
((isGirl?"اختاري القاعدة العريضة، ثم المكعّب، ثم السقف.":"اختر القاعدة العريضة، ثم المكعّب، ثم السقف.")+"|Wähle zuerst die breite Basis, dann den Würfel und zuletzt das Dach.|Choose the wide base, then the cube, then the roof."),
'ساعدتُ صديقي. الكلمة الطيّبة والعمل الطيّب كلاهما مهمّ.|Ich habe geholfen. Gute Worte und gute Taten zählen beide.|I helped my friend. Kind words and helpful actions both matter.','build',((isGirl?"انظري إلى شكل القطعة التالية في البرج.":"انظر إلى شكل القطعة التالية في البرج.")+"|Schau auf die Form des nächsten Bausteins.|Look at the shape of the next piece.")],
['mosque','موعدان في اليوم|Zwei Gebetszeiten|Two prayer times',
((isGirl?"تجتمع ملائكة الليل وملائكة النهار في صلاتَي الفجر والعصر. اختاريهما.":"تجتمع ملائكة الليل وملائكة النهار في صلاتَي الفجر والعصر. اخترهما.")+"|Die Engel der Nacht und des Tages treffen sich beim Fadschr- und beim Asr-Gebet. Wähle beide.|The angels of night and day meet at Fajr and Asr prayers. Find both."),
'الفجر في أول النهار، والعصر بعد الظهر وقبل المغرب.|Fadschr ist in der Morgendämmerung und Asr am Nachmittag.|Fajr is at dawn and Asr is in the afternoon.',
['*الفجر|Fadschr|Fajr','الظهر|Dhuhr|Dhuhr','*العصر|Asr|Asr','المغرب|Maghrib|Maghrib','العشاء|Ischa|Isha'],((isGirl?"ابحثي عن صلاة عند الفجر وأخرى بعد الظهر وقبل المغرب.":"ابحث عن صلاة عند الفجر وأخرى بعد الظهر وقبل المغرب.")+"|Suche das Gebet bei Tagesanbruch und das am Nachmittag.|Look for the dawn and afternoon prayers.")],
['library','مَن أنا؟|Wen suche ich?|Who am I looking for?',
'مَلَك نزل بالقرآن بإذن الله. ما اسمه؟|Welcher Engel überbrachte mit Allahs Erlaubnis den Koran?|Which angel brought the Quran by Allah’s permission?',
'جبريل عليه السلام هو الذي نزل بالقرآن.|Dschibril überbrachte den Koran.|Jibril brought the Quran.',
['ميكائيل|Mikail|Mikail','*جبريل|Dschibril|Jibril'],((isGirl?"تذكّري الاسم الذي رتّبنا به الجملة.":"تذكّر الاسم الذي رتّبنا به الجملة.")+"|Denk an den Namen am Satzanfang.|Remember the name at the start of our sentence.")],
['notes','ماذا يُكتَب؟|Was wird aufgeschrieben?|What gets recorded?',
((isGirl?"قلتُ لصديقي كلمة طيّبة وساعدته في بناء البرج. اختاري كلّ ما تكتبه الملائكة من ذلك.":"قلتُ لصديقي كلمة طيّبة وساعدته في بناء البرج. اختر كلّ ما تكتبه الملائكة من ذلك.")+"|Ich war freundlich und half beim Bauen. Was schreiben die Engel auf? Wähle alles aus.|I spoke kindly and helped rebuild the tower. Select everything the angels record from this story."),
'كلامي ومساعدتي لصديقي. أحرص على الخير حتى عندما لا يراني أحد.|Meine Worte und meine Hilfe. Ich tue Gutes, auch wenn niemand zuschaut.|My words and my help. I try to do good even when no one sees me.',
['*كلمتي الطيّبة|Meine netten Worte|My kind words','*مساعدتي لصديقي|Meine Hilfe|My help']],
['page','صفحة في كتابي|Eine Seite für mein Buch|A page for my book',
((isGirl?"المسي الريشة لتجمعي ما تعلّمته.":"المس الريشة لتجمع ما تعلّمته.")+"|Tippe auf die Feder. Was hast du gelernt?|Tap the feather to review what you learnt."),
'أؤمن بملائكة الله. منهم جبريل، ومنهم مَن يكتب أقوالنا وأعمالنا. أختار الصدق وأفعل الخير.|Ich glaube an Allahs Engel. Zu ihnen gehören Dschibril und die Engel, die unsere Worte und Taten aufschreiben. Ich sage die Wahrheit und tue Gutes.|I believe in Allah’s angels, including Jibril and those who record our words and deeds. I tell the truth and do good.','page']
];
});

const title='الإيمان بالملائكة|Der Glaube an die Engel|Belief in angels';
const alt={library:'مصحف على حامل|Koran auf einem Ständer|Quran on a stand',valley:'وادٍ بين الجبال|Ein Tal im Gebirge|A mountain valley',notes:'دفتر وقلم|Heft und Stift|Notebook and pencil',blocks:'مكعّبات اللعب|Bausteine|Building blocks',mosque:'مسجد|Moschee|Mosque',page:'ريشة على غلاف كتاب|Feder auf dem Buch|Feather on a book'};
let active;
function open({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 const t=s=>s.split('|')[{ar:0,de:1,en:2}[lang]??0],num=n=>new Intl.NumberFormat(lang==='ar'?'ar-u-nu-arab':lang).format(n);
 const add=(parent,tag,c,label='')=>{let e=document.createElement(tag);e.className=c;e.textContent=label;parent.append(e);return e};
 const btn=(p,c,s,f)=>{const b=add(p,'button',c,s);b.type='button';b.dataset.sfx='custom';b.onclick=f;return b};
 const sound=k=>window.HUDHUDSfx?.play(k,true);
 const d=active=add(document.body,'dialog','a6');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(title));
 const header=add(d,'header','a6bar');
 btn(header,'a6exit',t('خروج|Zurück|Exit'),()=>d.close());add(header,'strong','',t(title));
 const count=add(header,'b','a6count'),track=add(d,'div','a6track'),bar=add(track,'div','');
 const main=add(d,'div','a6main'),pic=add(main,'div','a6pic'),panel=add(main,'div','a6panel'),h=add(panel,'h2',''),p=add(panel,'p','a6p'),tools=add(panel,'div','a6tools'),note=add(panel,'div','a6note');
 note.setAttribute('aria-live','polite');h.tabIndex=-1;
 let i=0,passed=false;
 const next=btn(panel,'a6next',t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue")),()=>{
  if(!passed||!d.open)return;passed=false;
  if(i===rows.length-1){window.HUDHUDProgress.mark('l06');onComplete?.();d.close();return}
  i++;sound('page');draw()
 });
 function draw(){
  HHPlace.put('l06',i);
  const [art,name,ask,answer,mode,hint]=rows[i];passed=false;next.disabled=true;
  count.textContent=num(i+1)+' / '+num(rows.length);bar.style.width=100*(i+1)/rows.length+'%';
  h.textContent=t(name);p.textContent=t(ask);p.hidden=false;note.textContent='';note.className='a6note';tools.replaceChildren();pic.replaceChildren();
  const img=add(pic,'img','a6art');img.alt=t(alt[art]);img.src='assets/l06/'+art+'.webp';
  function ok(k='place'){passed=true;next.disabled=false;p.hidden=true;note.className='a6note good';note.textContent=t(answer);sound(k);tools.querySelectorAll('button').forEach(b=>b.disabled=true);next.focus({preventScroll:true})}
  function miss(b){note.textContent=HUDHUDQuiz.hint(note,(i===1?'angel':'look'),t(hint),lang,i);b.classList.remove('oops');void b.offsetWidth;b.classList.add('oops');sound('tap')}
  if(Array.isArray(mode)){HUDHUDQuiz.mix(tools,'.a6choice');
   let left=mode.filter(x=>x.startsWith('*')).length;
   for(const a of mode){
    const b=btn(tools,'a6choice',t(a.replace(/^\*/,'')),()=>{
     if(a[0]!=='*')return miss(b);
     b.disabled=true;b.classList.add('chosen');b.textContent='✓ '+b.textContent;
     if(!--left)return ok();
     note.textContent=t('بقي اختيار واحد.|Noch eine Antwort.|One more to find.');sound('tap')
    })
   }
  }else if(mode==='order'||mode==='build'){
   const build=mode==='build',words=build?['قاعدة|Basis|Base','مكعّب|Würfel|Cube','سقف|Dach|Roof']:['جبريل|Dschibril|Jibril','نزل|überbrachte|brought','بالقرآن|den Koran|the Quran'];
   const board=add(pic,'div',build?'a6tower':'a6line');
   let n=0;
   const slots=words.map((s,j)=>add(board,'span',build?'piece pc'+j:'gap',build?'':num(j+1)));
   for(const j of [2,0,1]){
    let b=btn(tools,'a6choice','',()=>{
     if(j!==n)return miss(b);note.textContent='';b.disabled=true;b.classList.add('chosen');
     if(!build)slots[n].textContent=t(words[j]);
     slots[n++].classList.add('set');if(n===3)ok();else sound('place')
    });
    if(build)add(b,'i','piece pc'+j);add(b,'span','',t(words[j]))
   }
  }else{
   const hit=btn(pic,'a6hit '+mode,mode==='flip'?t((window.HUDHUDPlayer.address("اقلب البطاقة","اقلبي البطاقة")+"|Karte umdrehen|Turn card")):'',()=>{
    hit.disabled=true;hit.classList.add('found');
    if(mode==='flip')hit.textContent=t('جبريل عليه السلام|Dschibril|Jibril');
    else{hit.textContent='✓';if(mode==='pen')add(pic,'div','a6ink',t('أقول الخير|Ich spreche freundlich|I speak kindly'))}
    ok('page')
   });hit.setAttribute('aria-label',mode==='flip'?hit.textContent:t(alt[art]))
  }
  h.focus({preventScroll:true});d.scrollTop=panel.scrollTop=0
 }
 d.addEventListener('close',()=>{d.remove();if(active===d)active=null;onClose?.()});
 d.showModal();
 i=HHPlace.get('l06',12-1)?.at||0;
 if(i)HHPlace.restart(d,lang,()=>{passed=false;i=0;draw()});
 draw()
}
window.HUDHUDL06={open};
if(location.hash==='#l06'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
