(()=>{
'use strict';
const base=new URL('../assets/mushaf/',document.currentScript.src).href;
const art=k=>base+k+'.webp';
const title='أكتشف مصحفي|Ich entdecke meinen Koran|Explore my Quran';
let steps;
window.HUDHUDPlayer.bindInstructions(isGirl=>{
steps=[
[((isGirl?"المسي اسم السورة الأولى أعلى الصفحة.":"المس اسم السورة الأولى أعلى الصفحة.")+"|Tippe oben auf den Namen der ersten Sure.|Tap the name of the first surah at the top."),
'الفاتحة أول سورة في المصحف. فيها سبع آيات.|Al-Fatiha ist die erste Sure. Sie hat sieben Verse.|Al-Fatihah is the first surah. It has seven verses.'],
[((isGirl?"المسي الرقم ٢ في نهاية الآية الثانية.":"المس الرقم ٢ في نهاية الآية الثانية.")+"|Tippe auf die Zahl ٢ am Ende des zweiten Verses.|Tap the number ٢ at the end of the second verse."),
'الرقم داخل الزخرفة يدلّ على رقم الآية وينتهي عنده نصّها.|Die Zahl im Kreis steht am Ende des Verses und zeigt seine Nummer.|The number in the circle marks the end of the verse and tells you its number.'],
[((isGirl?"المسي كلمات الآية الثالثة من الفاتحة بين الرقمين ٢ و٣.":"المس كلمات الآية الثالثة من الفاتحة بين الرقمين ٢ و٣.")+"|Tippe auf die Wörter des dritten Verses zwischen ٢ und ٣.|Tap the words of verse 3 between ٢ and ٣."),
'تلوّنت الآية كاملة من أوّل كلمة حتى رقمها.|Der ganze Vers ist jetzt markiert, vom ersten Wort bis zur Nummer.|The entire verse is highlighted, from the first word to its number.'],
[((isGirl?"اقلبي إلى الصفحة ٢ باستخدام زرّ التالية.":"اقلب إلى الصفحة ٢ باستخدام زرّ التالية.")+"|Gehe mit „Weiterblättern“ zu Seite 2.|Use “Next page” to turn to page 2."),
'نقرأ المصحف من اليمين إلى اليسار. هنا تبدأ سورة جديدة.|Wir lesen von rechts nach links. Hier beginnt eine neue Sure.|We read from right to left. A new surah begins here.'],
[((isGirl?"المسي اسم السورة التي تأتي بعد الفاتحة.":"المس اسم السورة التي تأتي بعد الفاتحة.")+"|Tippe auf den Namen der Sure nach Al-Fatiha.|Tap the name of the surah after Al-Fatihah."),
'هذه سورة البقرة. يبدأ ترقيم الآيات من جديد مع كل سورة.|Das ist Al-Baqara. Die Versnummern beginnen in jeder Sure von vorn.|This is Al-Baqarah. Verse numbering starts again in each surah.'],
[((isGirl?"المصحف مقسّم إلى ٣٠ جزءاً. افتحي الفهرس واختاري الأجزاء ثم الجزء ٣٠.":"المصحف مقسّم إلى ٣٠ جزءاً. افتح الفهرس واختر الأجزاء ثم الجزء ٣٠.")+"|Der Koran hat 30 Teile. Öffne das Verzeichnis und wähle unter „Teile“ Teil 30.|The Quran has 30 parts. Open the index, choose Parts, then part 30."),
'هنا يبدأ جزء عمّ بسورة النبأ. يضمّ الجزء الواحد أحياناً سوراً كثيرة.|Teil 30 beginnt mit An-Naba. Ein Teil kann mehrere Suren enthalten.|Part 30 begins with An-Naba. A part can contain many surahs.'],
[((isGirl?"افتحي فهرس السور وابحثي عن سورة الإخلاص، رقم ١١٢.":"افتح فهرس السور وابحث عن سورة الإخلاص، رقم ١١٢.")+"|Suche im Verzeichnis die Sure Al-Ikhlas, Nummer 112.|In the surah index, find Al-Ikhlas, number 112."),
'وصلت إلى الصفحة ٦٠٤. تضمّ الإخلاص والفلق والناس.|Auf Seite 604 stehen Al-Ikhlas, Al-Falaq und An-Nas.|Page 604 contains Al-Ikhlas, Al-Falaq and An-Nas.'],
[((isGirl?"المسي الآية الثالثة من سورة الإخلاص.":"المس الآية الثالثة من سورة الإخلاص.")+"|Tippe auf Vers 3 von Al-Ikhlas.|Tap verse 3 of Al-Ikhlas."),
'هذا موضع قراءتك. لنضع فاصلاً لنعود إليه.|Hier bist du jetzt. Setze gleich ein Lesezeichen.|This is your place. Let’s mark it so we can return.'],
[((isGirl?"اضغطي «ضعي الفاصل» عند الآية المحدّدة.":"اضغط «ضع الفاصل» عند الآية المحدّدة.")+"|Tippe auf „Markieren“, um diesen Vers zu speichern.|Tap “Set bookmark” to mark this verse."),
'حفظنا السورة والآية معاً. يمكنك العودة إلى الموضع نفسه.|Sure und Vers sind markiert. Du kannst genau hierher zurückkehren.|The surah and verse are marked so you can return to this spot.'],
[((isGirl?"المسي اسم آخر سورة في المصحف أسفل الصفحة.":"المس اسم آخر سورة في المصحف أسفل الصفحة.")+"|Tippe unten auf den Namen der letzten Sure.|Tap the name of the last surah near the bottom of the page."),
'سورة الناس هي السورة ١١٤ والأخيرة في المصحف.|An-Nas ist die 114. und letzte Sure.|An-Nas is the 114th and final surah.'],
[((isGirl?"عُدنا إلى البداية. اضغطي «إلى الفاصل» لتجدي موضعك.":"عُدنا إلى البداية. اضغط «إلى الفاصل» لتجد موضعك.")+"|Wir sind wieder am Anfang. Tippe auf „Zum Zeichen“.|Back at the beginning. Tap “My bookmark” to return."),
'ها هي الآية الثالثة من الإخلاص من جديد.|Hier ist wieder Vers 3 von Al-Ikhlas.|Here is verse 3 of Al-Ikhlas again.'],
[((isGirl?"تحدّي البحث. افتحي سورة الكوثر من الفهرس ثم المسي الآية الثانية.":"تحدّي البحث. افتح سورة الكوثر من الفهرس ثم المس الآية الثانية.")+"|Suche Al-Kawthar im Verzeichnis und tippe auf Vers 2.|Find Al-Kawthar in the index, then tap verse 2."),
'وجدتَ السورة والآية بنفسك. يمكنك الآن تصفّح المصحف وحفظ موضعك.|Du hast Sure und Vers selbst gefunden. Jetzt kannst du selbst blättern und deine Stelle markieren.|You found the surah and verse yourself. You can now browse and save your place.']
];
});

let active;
function open(o={}){return HUDHUDResources.use("quran",()=>present(o),o.onClose,o.lang)}
function present({lang='ar',onClose,onComplete}={}){
 if(active?.open)return;
 const {n,v,p,j}=window.HHMushafData;
 const t=x=>x.split('|')[{ar:0,de:1,en:2}[lang]??0],ar=i=>String(i).replace(/\d/g,c=>'٠١٢٣٤٥٦٧٨٩'[c]),num=i=>lang==='ar'?ar(i):i;
 const el=(parent,tag,cls='',str='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=str;parent.append(e);return e};
 const btn=(parent,str,fn,cls='')=>{const b=el(parent,'button',cls,str);b.type='button';b.onclick=fn;return b};
 const d=active=el(document.body,'dialog','mg54');d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t(title));
 const key='hudhud-mushaf-place-v1';
 let saved=0,free=false,mark=0,step=0,done=false,page=1,selected=0,zoom=0,tab=0;
 try{const id=Number(localStorage.getItem(key));if(Number.isInteger(id)&&v[id])saved=id}catch{}
 const pageOf=id=>p.findIndex(x=>x>id)-1, part=id=>j.findIndex(x=>x>id)-1;
 const name=s=>n[s-1][lang==='ar'?0:1],ref=id=>name(v[id][0])+' · '+num(v[id][1]);
 const header=el(d,'header');btn(header,t('الجناح|Zurück|Exit'),()=>d.close());el(header,'strong','',t(title));const counter=el(header,'bdi');
 const body=el(d,'div','mgBody');
 d.addEventListener('close',()=>{sound?.dispose();active=null;d.remove();onClose?.()},{once:true});d.showModal();
 function player(panel,tip,msg,jump,sheet){
  const readers=['Husary_64kbps','Minshawy_Murattal_128kbps','Alafasy_128kbps'];
  const labels=['محمود خليل الحصري|Mahmoud Al-Husary|Mahmoud Al-Husary','محمد صديق المنشاوي|Muhammad Al-Minshawi|Muhammad Al-Minshawi','مشاري راشد العفاسي|Mishary Alafasy|Mishary Alafasy'].map(t);
  const audio=new Audio(),now=()=>selected||p[page],sur=()=>v[now()][0],first=s=>n[s-1][2],last=s=>s===114?6236:first(s+1)-1;
  let reader=place.r,mode=1,count=1,echo=false,beg,end,round=1,id=0,epoch=0,timer,url,paused=false,waiting=false,job,dead=false;
  const pad=x=>String(x).padStart(3,'0'),src=(r,i)=>'https://everyayah.com/data/'+readers[r]+'/'+pad(v[i][0])+pad(v[i][1])+'.mp3';

  const db=new Promise(resolve=>{
   try{
    const req=indexedDB.open('hud-hud-mushaf55',1);
    req.onupgradeneeded=()=>req.result.createObjectStore('surahs');
    req.onsuccess=()=>{if(dead)req.result.close();resolve(req.result)};
    req.onerror=req.onblocked=()=>resolve(null)
   }catch{resolve(null)}
  });
  async function store(op,key,data){
   const b=await db;if(!b||dead)throw Error();
   return new Promise((ok,no)=>{
    const tx=b.transaction('surahs',op==='put'||op==='delete'?'readwrite':'readonly'),os=tx.objectStore('surahs');
    const req=op==='put'?os.put(data,key):op==='getAllKeys'?os.getAllKeys():os[op](key);
    tx.oncomplete=()=>ok(req.result);tx.onabort=tx.onerror=()=>no(Error())
   })
  }
  const bar=el(panel,'div','sound55');panel.classList.add('listen55');panel.insertBefore(bar,tip);
  const guide=el(bar,'div','guide55',t((window.HUDHUDPlayer.address("المس كلمات الآية لسماعها أو رقمها لتحديدها.","المسي كلمات الآية لسماعها أو رقمها لتحديدها.")+"|Text zum Hören antippen, Nummer zum Markieren.|Tap the words to listen or the number to select.")));
  const nav=el(bar,'div','row55');nav.dir='ltr';
  const btn55=(txt,fn,cls,label)=>{let b=btn(nav,txt,fn,cls);b.title=t(label);b.setAttribute('aria-label',b.title);return b};
  const before=btn55('‹',()=>skip(-1),'before55','الآية السابقة|Voriger Vers|Previous verse');
  const play=btn(nav,'',toggle,'prime play55');play.dir=d.dir;
  const after=btn55('›',()=>skip(1),'after55','الآية التالية|Nächster Vers|Next verse');
  const config=btn(bar,'',options,'config55');
  const modes=['آية|Vers|Verse','سورة|Sure|Surah','صفحة|Seite|Page','حتى نهاية المصحف|Bis zum Ende|To the end','مقطع|Abschnitt|Range'].map(t);
  let from=1,to=1,rangeSur=0;
  function refresh(){
   guide.hidden=!!id;before.disabled=now()===1;after.disabled=now()===6236;
   play.textContent=id&&!paused?t('إيقاف مؤقت|Pause|Pause'):paused?t('متابعة|Weiter|Resume'):t((window.HUDHUDPlayer.address("استمع","استمعي")+"|Anhören|Listen"));
   config.textContent=t('الخيارات والتنزيل|Optionen & Download|Options & download')+'  ›';
   tip.textContent=labels[reader]+' · '+modes[mode]+(count>1?' ×'+num(count):'')+(echo?' · '+t('أردّد|Nachsprechen|Echo'):'')
  }
  function stop(){
   ++epoch;clearTimeout(timer);audio.onended=audio.onerror=audio.onplaying=null;
   audio.pause();audio.removeAttribute('src');audio.load();if(url)URL.revokeObjectURL(url);url=null;
   id=0;paused=waiting=false;msg.textContent='';refresh()
  }
  function skip(by){if(mode===4)mode=0;begin(now()+by)}
  function begin(i){
   if(!v[i])return;
   const s=v[i][0];
   if(mode===4&&s!==rangeSur)mode=1;
   beg=mode===4?first(s)+from-1:i;
   end=[i,last(s),p[pageOf(i)+1]-1,6236,first(s)+to-1][mode];
   round=1;load(beg)
  }
  function toggle(){
   if(!id)return begin(now());
   if(!paused){paused=true;audio.pause();clearTimeout(timer);refresh();return}
   paused=false;refresh();if(waiting)pauseForChild();else if(audio.hasAttribute('src'))run(epoch)
  }
  function fail(k){
   if(k!==epoch)return;
   stop();msg.textContent=t((window.HUDHUDPlayer.address("تعذّر التشغيل. تحقّق من الاتصال واضغط استمع.","تعذّر التشغيل. تحقّقي من الاتصال واضغطي استمعي.")+"|Verbindung prüfen und erneut starten.|Check your connection and tap Listen again."))
  }
  function run(k){audio.play().catch(()=>{if(!paused)fail(k)})}
  function advanceAudio(){
   if(id<end)load(id+1);
   else if(round<count){round++;load(beg)}
   else{stop();msg.textContent=t('انتهت التلاوة|Wiedergabe beendet|Playback complete')}
  }
  function pauseForChild(){
   waiting=true;msg.textContent=t((window.HUDHUDPlayer.address("الآن دورك، ردّد الآية","الآن دورك، ردّدي الآية")+"|Jetzt bist du dran|Your turn, repeat the verse"));
   timer=setTimeout(advanceAudio,Math.max(2500,(audio.duration||4)*1100))
  }
  async function load(i){
   stop();const k=epoch;id=i;jump(i);refresh();
   msg.textContent=t('جاري التحميل…|Lädt…|Loading…');
   const s=sur(),clip=await store('get',reader+'-'+s).then(a=>a?.clips[i-first(s)]).catch(()=>null);
   if(k!==epoch)return;
   audio.onerror=()=>fail(k);
   audio.onplaying=()=>{
    if(k!==epoch)return;
    place={r:reader,i};try{localStorage.setItem('hh55-listen',JSON.stringify(place))}catch{}
    msg.textContent=ref(i)+(count>1?' · '+num(round)+' / '+num(count):'')+(clip?' · '+t('محلي|Offline|Offline'):'')
   };
   audio.onended=()=>{if(k===epoch&&!paused)echo?pauseForChild():advanceAudio()};
   audio.src=clip?(url=URL.createObjectURL(clip)):src(reader,i);if(!paused)run(k)
  }
  function options(){
   stop();
   const box=el(d,'div','directory audioOpts'),card=el(box,'div','aCard');
   body.inert=header.inert=true;
   const top=el(card,'div','tabs');el(top,'strong','',t('التلاوة|Rezitation|Recitation'));
   const close=()=>{box.remove();body.inert=header.inert=false;refresh();config.focus()};
   const exit=btn(top,'×',close,'close');exit.setAttribute('aria-label',t('إغلاق|Schließen|Close'));exit.focus();
   function pick(title,list,val,change){
    const row=el(card,'label');el(row,'span','',t(title));const sel=el(row,'select');
    list.forEach((s,i)=>sel.add(new Option(s,i)));sel.selectedIndex=val;sel.onchange=()=>change(sel.selectedIndex);return sel
   }
   const s=sur(),size=last(s)-first(s)+1;
   pick('القارئ|Rezitator|Reciter',labels,reader,x=>{reader=x;show()});
   const scope=pick('من الآية المختارة|Ab gewähltem Vers|From selected verse',modes,mode,x=>{mode=x;range.hidden=x!==4});
   if(rangeSur!==s){rangeSur=s;from=v[now()][1];to=Math.min(size,from+2)}
   const range=el(card,'div','range55');range.hidden=mode!==4;
   const nums=Array.from({length:size},(_,i)=>num(i+1));
   const a=pick('من|Von|From',nums,from-1,x=>{from=x+1;if(to<from){to=from;b.selectedIndex=x}});
   const b=pick('إلى|Bis|To',nums,to-1,x=>{to=x+1;if(from>to){from=to;a.selectedIndex=x}});
   range.append(a.parentElement,b.parentElement);
   const times=[1,3,5,10];pick('مرات التشغيل|Durchgänge|Plays',times.map(num),times.indexOf(count),x=>count=times[x]);
   pick('بعد كل آية|Nach jedem Vers|After each verse',[(window.HUDHUDPlayer.address("تابع","تابعي")+"|Weiter|Continue"),'مهلة لأردّد|Nachsprechen|Time to repeat'].map(t),+echo,x=>echo=!!x);
   btn(card,t((window.HUDHUDPlayer.address("استمع","استمعي")+"|Anhören|Listen")),()=>{close();begin(now())},'prime start55');
   const dl=el(card,'div','download55');
   el(dl,'strong','',t('دون إنترنت|Offline hören|Listen offline'));
   el(dl,'small','',t((window.HUDHUDPlayer.address("اترك المصحف مفتوحاً حتى يكتمل التنزيل. تُحفظ السورة في هذا المتصفح فقط.","اتركي المصحف مفتوحاً حتى يكتمل التنزيل. تُحفظ السورة في هذا المتصفح فقط.")+"|Lass den Koran beim Laden geöffnet. Die Sure bleibt in diesem Browser.|Keep the Quran open until the download finishes. Saved in this browser only.")));
   const info=el(dl,'small');info.setAttribute('role','status');
   const action=btn(dl,'',download,'dl55'),list=el(dl,'div');
   el(card,'small','', 'Quran Foundation · Every Ayah');
   let rev=0;
   async function show(){
    const token=++rev;
    info.textContent=name(s)+' · '+labels[reader];action.hidden=true;list.replaceChildren();
    try{
     const keys=await store('getAllKeys');if(token!==rev)return;
     action.hidden=keys.includes(reader+'-'+s)&&!job;
     action.textContent=job?t('إلغاء التنزيل|Abbrechen|Cancel download'):t('تنزيل السورة|Sure herunterladen|Download surah');
     if(job)info.textContent=job.progress;
     for(const key of keys){
      const [r,h]=key.split('-').map(Number),item=await store('get',key);if(token!==rev)return;
      if(!item)continue;
      const line=el(list,'div','cached55');
      btn(line,name(h)+' · '+labels[r]+' · '+(item.bytes/1048576).toFixed(2)+' MB',()=>{reader=r;mode=1;close();begin(first(h))});
      btn(line,t('حذف|Löschen|Delete'),async()=>{try{await store('delete',key);show()}catch{info.textContent=t('تعذّر الحذف|Löschen fehlgeschlagen|Could not delete')}})
     }
    }catch{info.textContent=t('التخزين المحلي غير متاح.|Lokaler Speicher nicht verfügbar.|Device storage unavailable.')}
   }
   async function download(){
    if(job){job.ctrl.abort();return}
    if(location.protocol==="https:"||location.hostname==="127.0.0.1"||location.hostname==="localhost")navigator.serviceWorker?.ready.then(r=>r.active?.postMessage('reader55')).catch(()=>{});
    const r=reader,ctrl=new AbortController(),clips=[];let bytes=0;
    job={ctrl,progress:''};action.textContent=t('إلغاء التنزيل|Abbrechen|Cancel download');
    let error='';
    try{
     for(let i=first(s);i<=last(s);i++){
      job.progress=info.textContent=name(s)+' · '+num(clips.length)+' / '+num(size);
      const timeout=setTimeout(()=>ctrl.abort('timeout'),45000);
      try{
       const res=await fetch(src(r,i),{signal:ctrl.signal,cache:'no-store',credentials:'omit'});
       const blob=await res.blob();
       if(!res.ok||blob.size<256||!blob.type.startsWith('audio/')||res.status!==200||(res.headers.get('content-length')&&Number(res.headers.get('content-length'))!==blob.size))throw Error();
       clips.push(blob);bytes+=blob.size
      }finally{clearTimeout(timeout)}
     }
     if(!ctrl.signal.aborted)await store('put',r+'-'+s,{clips,bytes})
    }catch{
     if(!ctrl.signal.aborted||ctrl.signal.reason==='timeout')error=t((window.HUDHUDPlayer.address("لم يكتمل التنزيل. راجع الاتصال والمساحة.","لم يكتمل التنزيل. راجعي الاتصال والمساحة.")+"|Verbindung und Speicherplatz prüfen.|Download failed. Check connection and space."))
    }finally{job=null;if(!dead){if(!box.isConnected&&!id)msg.textContent=error||(clips.length===size?t('اكتمل التنزيل|Heruntergeladen|Download complete'):'');await redraw();if(error&&box.isConnected)info.textContent=error}}
   }
   redraw=show;show()
  }
  let redraw=()=>{};
  refresh();
  return {stop,refresh,resume(){begin(now())},choose(i){begin(i)},dispose(){dead=true;job?.ctrl.abort();stop();db.then(b=>b?.close())}}
 }

 let sound,place={r:0,i:0};
 try{const x=JSON.parse(localStorage.getItem('hh55-listen'));if([0,1,2].includes(x?.r)&&Number.isInteger(x.i)&&v[x.i])place=x}catch{}
 function intro(){
  sound?.dispose();sound=null;
 
  body.replaceChildren();body.className='mgBody intro';counter.textContent='';
  const image=el(body,'img');image.src=art('cover');image.alt=t(title);
  const c=el(body,'section');el(c,'h2','',t('أين توقّفتُ؟|Wo war ich noch mal?|Where was I?'));
  el(c,'p','',t((window.HUDHUDPlayer.address("اعثر على سورة وآية، ثم ضع فاصلاً لتعود إلى موضعك.","اعثري على سورة وآية، ثم ضعي فاصلاً لتعودي إلى موضعك.")+"|Finde eine Sure und einen Vers. Setze ein Lesezeichen und finde die Stelle wieder.|Find a surah and a verse. Mark your place and find it again.")));
  btn(c,t((window.HUDHUDPlayer.address("ابدأ الاكتشاف","ابدئي الاكتشاف")+"|Entdeckung starten|Start exploring")),()=>start(false),'prime');
  btn(c,t('أقرأ وأستمع|Lesen & hören|Read & listen'),()=>start(true));
  if(place.i)btn(c,t('أتابع الاستماع|Weiterhören|Resume listening')+' · '+ref(place.i),()=>{start(true,place.i);sound.resume()},'resume55');
  if(saved)btn(c,t((window.HUDHUDPlayer.address("تابع من","تابعي من")+"|Weiter bei|Resume at"))+' '+ref(saved),()=>start(true,saved),'resume');
  el(c,'small','',t('١١٤ سورة · ٣٠ جزءاً · ٦٠٤ صفحات|114 Suren · 30 Teile · 604 Seiten|114 surahs · 30 parts · 604 pages'))
 }
 function start(read,id=0,cp=null){
  free=read;step=0;done=false;mark=free?saved:0;page=id?pageOf(id):1;selected=id;tab=0;
  if(!read&&cp?.at&&cp.data&&Number.isInteger(cp.data.page)&&p[cp.data.page]&&cp.data.page<=604){
    step=cp.at;page=cp.data.page;tab=cp.data.tab===1?1:0;
    selected=v[cp.data.selected]?cp.data.selected:0;mark=v[cp.data.mark]?cp.data.mark:0;
    HHPlace.restart(d,lang,()=>{HHPlace.clear('mushafGuide');start(false)});
  }
  body.className='mgBody';body.replaceChildren();
  const panel=el(body,'section','panel'),desk=el(body,'div','desk');
  const tip=el(panel,'div','tip'),msg=el(panel,'div','notice');msg.setAttribute('role','status');
  const advance=btn(panel,'',()=>{
   if(!done)return;
   if(step===11){done=false;window.HUDHUDProgress.mark('mushafGuide');onComplete?.();d.close();return}
   step++;mistakes=0;done=false;msg.textContent='';
   if(step===10){page=1;selected=0;render()}
   if(step===9)scrollToVerse(6231);
   task()
  },'prime');
  const tools=el(panel,'div','tools');
  const index=btn(tools,t('الفهرس|Verzeichnis|Index'),()=>directory(),'idx');
  const save=btn(tools,t((window.HUDHUDPlayer.address("ضع الفاصل","ضعي الفاصل")+"|Markieren|Set bookmark")),()=>{
   if(!selected)return hint(t((window.HUDHUDPlayer.address("المس آية أولاً.","المسي آية أولاً.")+"|Tippe zuerst auf einen Vers.|Tap a verse first.")));
   if(!free&&(step!==8||selected!==6224))return retry();
   mark=selected;
   if(free||!saved){try{localStorage.setItem(key,mark);saved=mark}catch{hint(t('الفاصل لهذه الجلسة فقط.|Nur für diese Sitzung.|Saved for this session only.'));render();if(!free)pass();return}}
   render();scrollToVerse(mark);if(!free)pass();else hint(t('حُفظ الفاصل|Gespeichert|Saved')+' · '+ref(mark))
  },'save');
  const back=btn(tools,t('إلى الفاصل|Zum Zeichen|My bookmark'),()=>{
   if(!mark)return retry();
   sound?.stop();jump(mark);sound?.refresh();if(!free&&step===10)pass()
  },'return');
  const size=btn(tools,'A +',()=>{zoom=(zoom+1)%3;size.textContent=zoom===2?'A −':'A +';render();if(selected)scrollToVerse(selected)},'zoom');
  size.setAttribute('aria-label',t('حجم الخط|Schriftgröße|Text size'));
  if(free)btn(panel,t('إلى البداية|Zum Start|Start menu'),intro,'home');
  let mistakes=0;const sheet=el(desk,'div','paper');sheet.dir='rtl';sheet.lang='ar';sheet.tabIndex=0;
  const foot=el(desk,'footer');foot.dir='rtl';
  const prev=btn(foot,t('السابقة|Zurückblättern|Previous page'),()=>turn(-1),'prev');
  const folio=el(foot,'bdi');
  const next=btn(foot,t('التالية|Weiterblättern|Next page'),()=>turn(1),'next');
  function task(){
   if(!free&&!done)HHPlace.put('mushafGuide',step,{page,mark,selected,tab});
   counter.textContent=free?t('قراءة|Lesen|Reading'):num(step+1)+' / '+num(12);
   tip.textContent=free?t((window.HUDHUDPlayer.address("المس آية لتحدّدها، ثم ضع الفاصل.","المسي آية لتحدّديها، ثم ضعي الفاصل.")+"|Tippe auf einen Vers und setze ein Lesezeichen.|Tap a verse, then set a bookmark.")):t(steps[step][done?1:0]);
   advance.hidden=!done;advance.textContent=step===11?t('إنهاء|Fertig|Finish'):t((window.HUDHUDPlayer.address("أكمل","أكملي")+"|Weiter|Continue"));
   for(const b of [index,save,back,prev,next])b.disabled=!free&&done;
   prev.disabled||=page===1;next.disabled||=page===604;back.disabled||=!mark;
   index.classList.toggle('guide',!free&&!done&&[5,6,11].includes(step));
   save.classList.toggle('guide',!free&&!done&&step===8);back.classList.toggle('guide',!free&&!done&&step===10);
   next.classList.toggle('guide',!free&&!done&&step===3);
   panel.classList.toggle('won',done)
  }
  function hint(s){msg.textContent=s}
  function retry(){
   if(free||done)return;
   hint(t((window.HUDHUDPlayer.address("جرّب مرة أخرى.","جرّبي مرة أخرى.")+"|Versuch es noch einmal.|Try again.")));
   if(++mistakes>=2){
    const target={0:'.titleS',1:'[data-v="2"] .number',2:'[data-v="3"] .words',4:'.titleS',7:'[data-v="6224"]',9:'[data-s="114"]',11:'[data-v="6206"]'}[step];
    const part=target&&sheet.querySelector(target);
    if(part){part.classList.add('help54');part.scrollIntoView({block:'center',behavior:'instant'})}
   }
  }
  function pass(){if(done||free)return;sheet.querySelectorAll(".help54").forEach(e=>e.classList.remove("help54"));done=true;hint('');task();window.HUDHUDSfx?.play('correct',true)}
  function scrollToVerse(id){const a=sheet.querySelector('[data-v="'+id+'"]');if(a)sheet.scrollTop+=a.getBoundingClientRect().top-sheet.getBoundingClientRect().top-sheet.clientHeight*.32}
  function jump(id){page=pageOf(id);selected=id;render();scrollToVerse(id);sound?.refresh()}
  // Transparent hit regions are measured per line, never across wrap gaps.
  function nearestVersePart(x,y){
   let best=null,score=Infinity;
   for(const node of sheet.querySelectorAll('.number,.words')){
    for(const r of node.getClientRects()){
     if(!r.width||!r.height)continue;
     const dx=Math.abs(x-(r.left+r.right)/2),dy=Math.abs(y-(r.top+r.bottom)/2);
     if(dx>Math.max(24,r.width/2)||dy>Math.max(24,r.height/2))continue;
     const distance=dx*dx+dy*dy;
     if(distance<score){score=distance;best=node}
    }
   }
   return best
  }
  sheet.addEventListener('click',e=>{
   if(!e.detail||e.defaultPrevented||e.target.closest('.titleS,.pageTop,.basmala,a,input')||window.getSelection()?.isCollapsed===false)return;
   const hit=nearestVersePart(e.clientX,e.clientY);
   if(!hit||hit.contains(e.target))return;
   e.preventDefault();e.stopPropagation();hit.click()
  },true);
  let finger;
  sheet.addEventListener('touchstart',e=>{finger=e.touches.length===1?e.touches[0]:null},{passive:true});
  sheet.addEventListener('touchend',e=>{
   if(!finger)return;
   const end=e.changedTouches[0],dx=end.clientX-finger.clientX,dy=end.clientY-finger.clientY;finger=null;
   if(Math.abs(dx)>60&&Math.abs(dx)>2*Math.abs(dy)){
    if(e.cancelable)e.preventDefault();
    const button=dx>0?next:prev;if(!button.disabled)button.click()
   }
  },{passive:false});
  function turn(by){
   if(!free&&!(step===3&&by===1)&&step!==11)return retry();
   sound?.stop();page+=by;selected=0;render();sound?.refresh();hint('');if(!matchMedia('(prefers-reduced-motion: reduce)').matches)sheet.animate([{transform:'perspective(1000px) rotateY('+by*9+'deg)',opacity:.78},{transform:'none',opacity:1}],{duration:210});if(!free&&step===3)pass()
  }
  function choose(id,type){
   if(done)return;
   const s=v[id][0],a=v[id][1];
   if(!free&&!((step===0&&type==='s'&&s===1)||(step===1&&type==='n'&&id===2)||(step===2&&type==='v'&&id===3)||(step===4&&type==='s'&&s===2)||(step===7&&id===6224&&type!=='s')||(step===9&&s===114&&type==='s')||(step===11&&s===108&&a===2&&type!=='s'))){
    retry();return
   }
   if(free&&type==='s'){sound.stop();selected=id;sound.refresh()}
   if(type==='s'){sheet.querySelectorAll('.titleS').forEach(e=>e.classList.toggle('lit',e.dataset.s==s));if(free)hint(name(s)+' · '+num(n[s]?.[2]-id||6237-id)+' '+t('آيات|Verse|verses'))}
   else{selected=id;sheet.querySelectorAll('[data-v]').forEach(e=>e.classList.toggle('lit',e.dataset.v==id));if(free){sound.stop();sound.refresh();hint(ref(id));if(type==='v')sound.choose(id)}}
   if(!free)pass()
  }
  function render(){
   sheet.replaceChildren();sheet.style.setProperty('--sz',[24,30,36][zoom]+'px');
   const start=p[page],end=p[page+1];
   el(sheet,'div','pageTop','الجزء '+ar(part(start))+'  ·  '+n[v[start][0]-1][0]);
   for(let id=start;id<end;id++){
    const [s,a,words]=v[id];
    if(id!==start&&j.includes(id))el(sheet,'div','pageTop','الجزء '+ar(part(id)));
    if(a===1){
     const label=btn(sheet,'سورة '+n[s-1][0],()=>choose(id,'s'),'titleS');label.dataset.s=s;
     if(s!==1&&s!==9)el(sheet,'div','basmala',v[1][2])
    }
    const wrap=el(sheet,'span','verse'+(selected===id?' lit':'')+(mark===id?' marked':''));wrap.dataset.v=id;
    const phrase=el(wrap,'span','words',words);phrase.setAttribute('role','button');phrase.tabIndex=0;
    if(s===2 && a===72){
     const token=words.match(/[^ ]*\u2009[^ ]*/u);
     if(token){
      const unit=document.createElement('span');
      unit.style.whiteSpace='nowrap';
      unit.textContent=token[0];
      phrase.replaceChildren(words.slice(0,token.index),unit,words.slice(token.index+token[0].length));
     }
    }
    phrase.onclick=()=>choose(id,'v');phrase.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();phrase.click()}};
    wrap.append('\u00a0');const number=btn(wrap,ar(a),()=>choose(id,'n'),'number');number.setAttribute('aria-label','الآية '+ar(a));sheet.append(' ')
   }
   sheet.scrollTop=0;folio.textContent=num(page)+' / '+num(604);task()
  }
  function directory(){
   sound?.stop();
   if(!free&&![5,6,11].includes(step))return retry();
   const box=el(d,'div','directory'),head=el(box,'div','tabs');
   header.inert=true;body.inert=true;
   const closeIndex=()=>{box.remove();header.inert=false;body.inert=false;index.focus({preventScroll:true})};
   const tabs=['السور|Suren|Surahs','الأجزاء|Teile|Parts','الصفحات|Seiten|Pages'].map((l,k)=>btn(head,t(l),()=>{tab=k;field.value='';list()}));
   btn(head,'×',closeIndex,'close').setAttribute('aria-label',t('إغلاق|Schließen|Close'));
   const field=el(box,'input');field.type='search';field.dir='auto';field.autocomplete='off';
   field.placeholder=t((window.HUDHUDPlayer.address("ابحث بالاسم أو الرقم","ابحثي بالاسم أو الرقم")+"|Name oder Nummer|Name or number"));field.setAttribute('aria-label',field.placeholder);
   const answer=el(box,'div','notice');answer.setAttribute('role','status');
   const grid=el(box,'div','results');
   function pick(k){
    if(!free&&((step===5&&(tab!==1||k!==30))||(step===6&&(tab!==0||k!==112)))){
     answer.textContent=t(steps[step][0]);return
    }
    const id=[n[k-1]?.[2],j[k],p[k]][tab];closeIndex();jump(id);
    selected=0;sheet.querySelectorAll('.lit').forEach(e=>e.classList.remove('lit'));
    if(tab===0){const heading=sheet.querySelector('[data-s="'+k+'"]');heading.classList.add('lit');sheet.scrollTop+=heading.getBoundingClientRect().top-sheet.getBoundingClientRect().top-10}
    if(tab===1&&id!==p[page])sheet.querySelector('[data-v="'+id+'"]').classList.add('lit');
    hint('');if(!free&&step!==11)pass()
   }
   const norm=x=>x.toLowerCase().replace(/[أإآٱ]/g,'ا').replace(/[٠-٩]/g,c=>c.charCodeAt(0)-1632).replace(/[\s'’\u064b-\u065f-]/g,'');
   function list(){
    tabs.forEach((b,k)=>b.classList.toggle('prime',k===tab));grid.replaceChildren();grid.scrollTop=0;
    answer.textContent=free?'':t(steps[step][0]);
    const q=norm(field.value);
    for(let k=1;k<=[114,30,604][tab];k++){
     if(q&&!(''+k).startsWith(q)&&(tab||!n[k-1].slice(0,2).some(x=>norm(x).includes(q))))continue;
     const b=btn(grid,'',()=>pick(k));b.dataset.k=k;
     el(b,'bdi','',num(k));
     if(!tab){el(b,'bdi','',n[k-1][0]);if(lang!=='ar')el(b,'small','',name(k))}
     if(tab===1)el(b,'small','',ref(j[k]))
    }
    if(!grid.children.length)answer.textContent=t((window.HUDHUDPlayer.address("جرّب رقماً أو اسماً آخر.","جرّبي رقماً أو اسماً آخر.")+"|Suche eine andere Nummer oder einen Namen.|Try another number or name."))
   }
   field.oninput=list;list();tabs[tab].focus()
  }
  render();if(selected)scrollToVerse(selected);if(free)sound=player(panel,tip,msg,jump,sheet)
 }
 d.oncancel=e=>{const box=d.querySelector('.directory');if(box){e.preventDefault();box.querySelector('.close').click()}};
 const resume=HHPlace.get('mushafGuide',11);
 if(resume?.at)start(false,0,resume);else intro()
}
window.HUDHUDMUSHAFGUIDE={open};
if(location.hash==='#mushafGuide'){
 const param=new URLSearchParams(location.search).get('lang');
 let profile={},prefs={};try{profile=JSON.parse(localStorage.getItem('hudhud-home-profile-v1'))||{};prefs=JSON.parse(localStorage.getItem('hudhud-home-settings-v1'))||{}}catch{}
 const lang=['ar','en','de'].includes(param)?param:profile.language||'ar';
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 window.dispatchEvent(new CustomEvent('hudhud:resume',{detail:{character:'boy',name:'',...profile,language:lang,muted:prefs.muted!==false}}));
 open({lang,onClose:()=>document.getElementById('world-view').focus({preventScroll:true})})
}
})();
