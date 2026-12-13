(() => {
  'use strict';
  const copy = {
    ar:{
      title:'أرتّب سريري وأعتني بملابسي',back:'إلى غرفة النوم',next:'أكمل',end:'أنهي المرحلة',step:'الخطوة',
      labels:['معطف الشتاء','قميص خفيف','الكُمّ الأيسر','الكُمّ الأيمن','قميص نظيف','قميص عليه طين','أضعه في الخزانة','أنشره حتى يجفّ'],
      folds:['أسحب الكُمّ الأيسر إلى الداخل.','أطوي الكُمّ الآخر فوقه.','أرفع طرف الكنزة السفلي إلى أعلى.'],
      tap:'يمكنني أيضاً لمس الدائرة.',retry:'أحاول من جديد.',source:'سنن أبي داود ٤١٤١',source2:'آداب اللباس',
      pages:[
        ['أرتّب سريري','أسحب الوسادة إلى رأس السرير أو ألمسها.','سريري مرتّب. الآن أختار ملابسي.','أسحب الغطاء إلى أعلى أو ألمس الدائرة لفرده.'],
        ['ثلج خلف النافذة','سأخرج للعب في الثلج. ماذا ألبس فوق ملابسي؟','المعطف الدافئ يحميني من البرد.','القميص الخفيف وحده لا يكفي في الثلج.'],
        ['أرتدي معطفي','المعطف أمامي من الخلف. بأيّ كُمّ أبدأ؟','من السُّنّة أن أبدأ باليمين عند اللبس.','عند اللبس أبدأ بيدي اليمنى.'],
        ['عدتُ إلى البيت','أريد خلع المعطف. أيّ ذراع أُخرج أولاً؟','يُستحبّ أن أبدأ باليسار عند الخلع.','أُخرج ذراعي اليسرى أولاً.'],
        ['أفحص ملابسي','أيّ القميصين يحتاج إلى الغسل؟','وجدتُ بقع الطين على القميص.','هذا نظيف. أين بقع الطين؟'],
        ['سلّة الغسيل','أسحب القميص المتّسخ إلى السلّة أو ألمسه.','فصلتُ القميص المتّسخ عن الملابس النظيفة.'],
        ['بعد الغسيل','ما زال القميص رطباً. ماذا أفعل؟','أنتظر حتى يجفّ تماماً قبل طيّه.','قد تظهر رائحة غير طيّبة إذا طويتُه رطباً.'],
        ['أطوي كنزتي','','طويتُ الكُمّين ثم رفعتُ الطرف السفلي.'],
        ['لكلّ قطعة مكان','أسحب الكنزة إلى الرفّ الفارغ أو ألمسها.','صارت كنزتي في مكانها، ويسهل أن أجدها.'],
        ['خزانتي مرتّبة','أرتّب سريري، وأختار ما يناسب الطقس، وأفصل المتّسخ وأطوي النظيف الجاف.']
      ]
    },
    de:{
      title:'Mein Bett und meine Kleidung',back:'Zum Schlafzimmer',next:'Weiter',end:'Abschließen',step:'Schritt',
      labels:['Winterjacke','Dünnes T-Shirt','Linker Ärmel','Rechter Ärmel','Sauberes Shirt','Shirt mit Schlamm','In den Schrank legen','Zum Trocknen aufhängen'],
      folds:['Zieh den linken Ärmel nach innen.','Falte den anderen Ärmel darüber.','Falte den unteren Rand nach oben.'],
      tap:'Antippen geht auch.',retry:'Versuch es noch einmal.',source:'Abu Dawud 4141',source2:'Kleidung',
      pages:[
        ['Ich mache mein Bett','Zieh das Kissen ans Kopfende oder tippe es an.','Mein Bett ist fertig. Jetzt wähle ich meine Kleidung.','Zieh die Decke hoch oder tippe auf den Kreis.'],
        ['Schnee vor dem Fenster','Ich will draußen im Schnee spielen. Was ziehe ich über meine Kleidung?','Die warme Jacke schützt mich vor Kälte.','Ein dünnes T-Shirt reicht im Schnee nicht.'],
        ['Ich ziehe meine Jacke an','Ich sehe die Jacke von hinten. Mit welchem Ärmel fange ich an?','Beim Anziehen rechts anzufangen gehört zur Sunna.','Beim Anziehen beginne ich rechts.'],
        ['Wieder zu Hause','Ich ziehe die Jacke aus. Welchen Arm ziehe ich zuerst heraus?','Beim Ausziehen fange ich am besten links an.','Zuerst ziehe ich den linken Arm heraus.'],
        ['Genau hinschauen','Welches Shirt muss gewaschen werden?','Ich habe die Schlammflecken entdeckt.','Das ist sauber. Wo siehst du Flecken?'],
        ['In den Wäschekorb','Zieh das schmutzige Shirt in den Korb oder tippe es an.','Die Schmutzwäsche ist jetzt von der sauberen Kleidung getrennt.'],
        ['Nach dem Waschen','Das Shirt ist noch feucht. Was mache ich?','Ich warte, bis es ganz trocken ist.','Feucht zusammengelegt kann es muffig riechen.'],
        ['Ich falte meinen Pulli','','Erst beide Ärmel nach innen, dann den unteren Rand nach oben.'],
        ['Alles an seinen Platz','Zieh den Pulli ins leere Fach oder tippe ihn an.','So finde ich meinen Pulli leicht wieder.'],
        ['Alles aufgeräumt','Ich mache mein Bett, ziehe mich passend zum Wetter an und lege nur saubere, trockene Kleidung zusammen.']
      ]
    },
    en:{
      title:'My bed and my clothes',back:'To my room',next:'Continue',end:'Finish lesson',step:'Step',
      labels:['Winter coat','Light T-shirt','Left sleeve','Right sleeve','Clean T-shirt','Muddy T-shirt','Put it in the closet','Hang it up to dry'],
      folds:['Pull the left sleeve in.','Fold the other sleeve over it.','Fold the bottom edge up.'],
      tap:'You can also tap the circle.',retry:'Try again.',source:'Abu Dawud 4141',source2:'Dress etiquette',
      pages:[
        ['I make my bed','Drag the pillow to the head of the bed or tap it.','My bed is ready. Now I choose my clothes.','Pull the blanket up or tap the circle to spread it.'],
        ['Snow outside','I’m going out to play in the snow. What should I wear over my clothes?','A warm coat keeps me snug in the cold.','A light T-shirt is not enough in the snow.'],
        ['Putting on my coat','I see the back of the coat. Which sleeve do I start with?','Starting on the right when getting dressed is Sunnah.','I start with my right hand when dressing.'],
        ['Back home','Time to take off my coat. Which arm comes out first?','It is good to start on the left when undressing.','I take my left arm out first.'],
        ['Check my clothes','Which T-shirt needs a wash?','I spotted the mud stains.','This one is clean. Can you spot the mud?'],
        ['The laundry basket','Drag the muddy shirt to the basket or tap it.','I keep dirty laundry away from clean clothes.'],
        ['After the wash','My shirt is still damp. What should I do?','I wait until it is completely dry before folding it.','It can smell musty if I fold it while damp.'],
        ['Fold my sweater','','I folded both sleeves in, then folded the bottom up.'],
        ['A place for everything','Drag the sweater to the empty shelf or tap it.','Now I know where to find my sweater.'],
        ['All tidy','I make my bed, dress for the weather, separate dirty laundry and fold clean, dry clothes.']
      ]
    }
  };
  const rooms=['winter','bed','bed','floor','floor','bed','bed','closet','closet'];
  const node=(tag,cls='',text='')=>Object.assign(document.createElement(tag),{className:cls,textContent:text});
  const sound=cue=>window.HUDHUDSfx?.play(cue);
  function button(label,fn,cls=''){
    const b=node('button',cls,label);b.type='button';b.onclick=fn;return b;
  }
  function locate(el,x,y,width){
    el.style.left=x+'%';el.style.top=y+'%';if(width)el.style.width=width+'%';return el;
  }
  function pic(name,x=50,y=50,width=100,cls='cloth-piece'){
    const img=node('img',cls);
    img.alt='';img.draggable=false;img.src='assets/h12/'+name+'.webp';
    return locate(img,x,y,width);
  }
  function open({lang='ar',onClose,onComplete,preview=false}={}){
    if(document.querySelector('.cloth-care[open]'))return;
    if(!Object.hasOwn(copy,lang))lang='ar';
    const t=copy[lang],d=node('dialog','share-eid cloth-care');
    d.lang=lang;d.dir=lang==='ar'?'rtl':'ltr';d.setAttribute('aria-label',t.title);
    const head=node('header'),count=node('bdi'),track=node('progress'),main=node('main');
    count.dir='ltr';head.append(button(preview?{ar:'إلى اللعبة',en:'To the game',de:'Zum Spiel'}[lang]:t.back,()=>d.close()),node('h2','',t.title),count);
    track.max=t.pages.length;track.setAttribute('aria-label',t.step);
    d.append(head,track,main);d.addEventListener('close',()=>{d.remove();onClose?.()},{once:true});
    document.body.append(d);d.showModal();
    const num=x=>x.toLocaleString(lang==='ar'?'ar-u-nu-arab':lang);
    function show(step){
      const i=step-1; // The bed scene precedes the original clothing sequence.
      const [title,prompt,result,hint]=t.pages[step],last=step===t.pages.length-1;
      const frame=node('div','share-frame'),scene=node('div','cloth-scene'),side=node('section');
      const h=node('h3','',title),msg=node('p','',prompt);
      h.tabIndex=-1;msg.setAttribute('role','status');
      track.value=step+1;count.textContent=num(step+1)+' / '+num(track.max);
      const next=button(last?t.end:t.next,()=>{
        if(!last){sound('page');show(step+1);return}
        if(!window.HUDHUDProgress.isCompleted('h12'))sound('reward');
        window.HUDHUDProgress.mark('h12');onComplete?.();d.close();
      },'share-next');
      next.disabled=!last;
      scene.append(pic(step===0?'floor':rooms[i],50,50,100,'cloth-room'));frame.append(scene);side.append(h,msg);
      function done(){
        if(!next.disabled)return;
        msg.textContent=result;next.disabled=false;sound('cloth');next.focus({preventScroll:true});
      }
      function choose(k,correct,name,x,y,width){
        const label=t.labels[k],b=button('',()=>{
          if(!next.disabled)return;
          if(k!==correct){msg.textContent=hint;b.classList.add('miss');sound('retry');return}
          for(const el of scene.querySelectorAll('button'))el.disabled=true;
          b.classList.add('picked');done();
        },name?'cloth-item':'cloth-side');
        b.setAttribute('aria-label',label);
        if(name)b.append(pic(name,50,50,100,'cloth-icon'));
        else b.append(node('span','','•'));
        scene.append(locate(b,x,y,width));
      }
      // Coordinates are physical screen positions even in the Arabic interface.
      function drag(label,from,to,content,finish,move=()=>{}){
        const [x,y,width]=from,[tx,ty]=to;
        const goal=locate(node('span','cloth-goal'),tx,ty,to[2]);
        goal.setAttribute('aria-hidden','true');
        const b=locate(button('',activate,content?'cloth-item movable':'cloth-handle'),x,y,width);
        b.setAttribute('aria-label',label);
        b.append(content||node('span','',tx>x+10?'→':tx<x-10?'←':'↑'));
        scene.append(goal,b);
        let lock=false,active=null,skip=false;
        function activate(e){
          if(lock||(skip&&e?.detail))return;
          lock=true;b.disabled=true;goal.remove();locate(b,tx,ty);move(1,true);
          const settle=()=>{if(scene.isConnected){b.remove();finish()}};
          if(matchMedia('(prefers-reduced-motion: reduce)').matches)settle();
          else setTimeout(settle,205);
        }
        b.addEventListener('pointerdown',e=>{
          if(lock||active||e.button!==0||!e.isPrimary)return;
          skip=false;active={id:e.pointerId,x:e.clientX,y:e.clientY,moved:false};
          b.setPointerCapture(e.pointerId);
        });
        function pos(e){
          const box=scene.getBoundingClientRect();
          return [x+100*(e.clientX-active.x)/box.width,y+100*(e.clientY-active.y)/box.height];
        }
        b.addEventListener('pointermove',e=>{
          if(!active||active.id!==e.pointerId)return;
          if(Math.hypot(e.clientX-active.x,e.clientY-active.y)<5&&!active.moved)return;
          active.moved=true;b.classList.add('moving');
          const [a,c]=pos(e);
          move(Math.min(1,Math.max(0,((a-x)*(tx-x)+(c-y)*(ty-y))/((tx-x)**2+(ty-y)**2))));
          locate(b,...pos(e).map(n=>Math.max(7,Math.min(93,n))));
        });
        function release(e){
          if(!active||e.pointerId!==active.id)return;
          const [a,c]=pos(e);skip=active.moved;active=null;b.classList.remove('moving');
          if(e.type==='pointercancel'){move(0,true);locate(b,x,y);return}
          if(!skip){activate();return}
          if(Math.hypot(a-tx,c-ty)<20)activate();
          else {move(0,true);locate(b,x,y);msg.textContent=t.retry+' '+label;sound('retry')}
        }
        b.addEventListener('pointerup',release);b.addEventListener('pointercancel',release);
        return b;
      }
      if(step===0){
        scene.classList.add('bed-making');
        const quilt=pic('crumpled',50,74,52,'bed-quilt');
        scene.append(pic('mattress',50,50,100,'bed-base'),quilt);
        drag(prompt,[23,47,41],[50,25,26],pic('pillow',50,50,100,'cloth-icon'),()=>{
          scene.append(pic('pillow',50,25,41,'bed-cushion'));
          sound('cloth');msg.textContent=hint;
          const pull=drag(hint,[50,65,17],[50,37,17],null,()=>{
            quilt.src='assets/h12/duvet.webp';
            spread(1);done();
          },spread);
          function spread(fraction,settling){
            quilt.style.transition=settling&&!matchMedia('(prefers-reduced-motion: reduce)').matches?'top .19s,height .19s':'none';
            quilt.style.height=(32+26*fraction)+'%';
            quilt.style.top=(74-13*fraction)+'%';
          }
          pull.focus({preventScroll:true});
        });
      }
      if(i===0){choose(1,0,'clean',25,73,43);choose(0,0,'coat',73,73,46)}
      if(i===1||i===2){
        scene.append(pic('coat',50,50,84));
        choose(2,i===1?3:2,null,16,63,18);choose(3,i===1?3:2,null,84,63,18);
      }
      if(i===3){choose(5,5,'muddy',29,68,46);choose(4,5,'clean',75,68,44)}
      if(i===4){
        scene.append(pic('basket',73,66,50));
        drag(prompt,[26,68,43],[73,56,31],pic('muddy',50,50,100,'cloth-icon'),()=>{
          scene.append(pic('muddy',73,54,30),pic('basket',73,66,50,'cloth-piece basket-front'));done();
        });
      }
      if(i===5){
        scene.append(pic('clean',50,50,68));
        const options=node('div','share-choices');
        for(const k of [6,7])options.append(button(t.labels[k],()=>{
          if(k===6){msg.textContent=hint;sound('retry');return}
          options.remove();done();
        }));
        side.append(options);
      }
      if(i===6){
        const states=[['flat',50,50,89],['first',57.5,50,89],['both',50,50,85],['folded',55,50,90]];
        const pulls=[[[14,63,18],[53,57,18]],[[86,63,18],[46,57,18]],[[50,76,18],[50,41,18]]];
        function fold(n){
          const piece=pic(...states[n]);scene.append(piece);
          if(n===3){done();return}
          msg.textContent=num(n+1)+' / '+num(3)+' · '+t.folds[n]+' '+t.tap;
          // Keep the torso still. Only the fabric beyond this crease follows the finger.
          const flap=pic(...states[n]);
          const crease=['29% 42%','63% 42%','50% 54%'][n];
          piece.style.clipPath=['inset(0 0 0 28.8%)','inset(0 36.8% 0 0)','inset(0 0 45.8% 0)'][n];
          flap.style.clipPath=['inset(0 71% 0 0)','inset(0 0 0 63%)','inset(54% 0 0 0)'][n];
          flap.style.transformOrigin=crease;scene.append(flap);
          function bend(fraction,settling){
            if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
            flap.style.transition=settling?'transform .19s ease-out':'none';
            flap.style.transform='translate(-50%,-50%) perspective(900px) '+(n===2?'rotateX(': 'rotateY(')+(n===1?-1:1)*fraction*164+'deg)';
          }
          const handle=drag(t.folds[n],...pulls[n],null,()=>{
            flap.remove();piece.remove();if(n<2)sound('cloth');fold(n+1);
          },bend);
          if(n)handle.focus({preventScroll:true});
        }
        fold(0);
      }
      if(i>=7){
        const place=()=>scene.append(pic('folded',80,47,51));
        if(i===7)drag(prompt,[27,74,38],[77,47,25],pic('folded',50,50,100,'cloth-icon'),()=>{place();done()});
        else{
          place();
          const nav=node('nav');
          for(const [text,href] of [[t.source,'https://sunnah.com/abudawud:4141'],[t.source2,'https://www.islamweb.net/ar/library/content/14/1622/']]){
            nav.append(Object.assign(node('a','',text),{href,target:'_blank',rel:'noopener noreferrer'}));
          }
          side.append(nav);
        }
      }
      side.append(next);main.replaceChildren(frame,side);h.focus({preventScroll:true});
    }
    show(0);
  }
  window.HUDHUDH12={open};
  window.addEventListener('load',()=>{
    if(location.hash==='#clothes')open({preview:true,lang:new URLSearchParams(location.search).get('lang')||'ar'});
  },{once:true});
})();
