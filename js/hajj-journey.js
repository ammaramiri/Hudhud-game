(() => {
  'use strict';

  const copy = {
    ar:{
      title:'أتتبّع رحلة الحاج',back:'إلى مسار الحج',next:'أكمل',finish:'أنهي المرحلة',
      intro:'محطات الرحلة',opening:'اتبع ترتيب المحطات في هذا المثال المبسّط. بعض أعمال يوم النحر يجوز تقديمها أو تأخيرها.',
      move:'اسحب العلامة إلى الرقم المضيء أو المس العلامة.',position:'المحطة',retry:'اقرأ وصف المحطّة وحاول مرة أخرى.',
      recap:'تتبّعت رحلة الحاج',summary:'مررت بمكة ومِنى وعرفات ومزدلفة، وتعرّفت إلى أعمال الحاج في كل محطة.',
      sources:['صفة حجة النبي ﷺ · مسلم','رحلة الحج · نسك','طواف الوداع · البخاري'],
      stops:[
        ['مكة المكرّمة','نصل إلى مكة، وفيها الكعبة داخل المسجد الحرام. وقد تختلف أعمال الوصول بحسب نوع النسك.'],
        ['مِنى · ٨ ذو الحجة','في المثال الذي نتتبّعه، يتوجّه الحاج إلى مِنى يوم التروية ويبيت فيها قبل عرفة.'],
        ['عرفات · ٩ ذو الحجة','يقف الحاج بعرفات ويدعو الله. يكفي أن يكون داخل حدود عرفات، ولو كان جالساً.'],
        ['مزدلفة · بعد الغروب','بعد غروب شمس يوم عرفة، يتوجّه الحاج إلى مزدلفة ويبيت فيها.'],
        ['مِنى · يوم النحر','في مِنى تُرمى جمرة العقبة. يحلق الرجل أو يقصّر، وتقصّر المرأة. ويذبح الهدي من يلزمه.'],
        ['مكة · طواف الإفاضة','يطوف الحاج حول الكعبة سبعة أشواط في طواف الإفاضة، وهو من أركان الحج.'],
        ['مِنى · أيام التشريق','يعود الحاج إلى مِنى للمبيت ورمي الجمرات أيام التشريق.'],
        ['مكة · طواف الوداع','عند انتهاء المناسك وقبل مغادرة مكة، يكون طواف الوداع آخر عهد الحاج بالبيت إن كان عليه.']
      ],
      arafat:['هل لا بدّ من صعود الجبل؟','نعم، يجب صعوده','يكفي أن أكون داخل حدود عرفات'],
      ifadah:['أين أطوف طواف الإفاضة؟','حول الكعبة','حول خيام مِنى'],
      detailA:['أرى موضع المبيت','أعود إلى المشهد الواسع'],detailB:['أرى الحصى','أعود إلى الجمرات'],sai:['أرى المسعى','أعود إلى الطواف','السعي يكون بين الصفا والمروة. في هذا المثال يؤدّيه الحاج بعد طواف الإفاضة.']
    },
    en:{
      title:'Follow the Hajj journey',back:'Back to Hajj',next:'Continue',finish:'Finish lesson',
      intro:'Stops on the journey',opening:'Follow this simple example of a Hajj journey. Some Eid-day rites can be performed earlier or later.',
      move:'Drag the marker to the highlighted number, or tap the marker.',position:'Stop',retry:'Read the description and try again.',
      recap:'Journey complete',summary:'I visited Makkah, Mina, Arafat and Muzdalifah, and learnt what pilgrims do at each stop.',
      sources:['The Prophet’s Hajj · Muslim','Hajj journey · Nusuk','Farewell tawaf · Al-Bukhari'],
      stops:[
        ['Makkah','We reach Makkah, home to the Kaaba in Al-Masjid al-Haram. The arrival rites depend on the type of Hajj.'],
        ['Mina · 8 Dhul-Hijjah','In this example, the pilgrim goes to Mina on the eighth and stays the night before Arafat.'],
        ['Arafat · 9 Dhul-Hijjah','Pilgrims spend time within Arafat and ask Allah. They can do this sitting.'],
        ['Muzdalifah · after sunset','After sunset on the day of Arafat, pilgrims go to Muzdalifah and spend the night.'],
        ['Mina · Eid day','In Mina pilgrims stone Jamrat al-Aqabah. Men shave or trim their hair, women trim it. Those required to offer a sacrifice do so.'],
        ['Makkah · Tawaf al-Ifadah','Pilgrims circle the Kaaba seven times in Tawaf al-Ifadah, one of the pillars of Hajj.'],
        ['Mina · Days of Tashriq','Pilgrims return to Mina to stay overnight and stone the Jamarat.'],
        ['Makkah · Farewell tawaf','At the end of the rites, pilgrims who are required to do the farewell tawaf do it before leaving Makkah.']
      ],
      arafat:['Must I climb the hill?','Yes, I must climb it','I can stay anywhere within Arafat'],
      ifadah:['Where do I do Tawaf al-Ifadah?','Around the Kaaba','Around the tents in Mina'],
      detailA:['See the resting area','Return to the wide view'],detailB:['See the pebbles','Return to the Jamarat'],sai:['See Safa and Marwa','Back to tawaf','Sa’i is between Safa and Marwa. In this example the pilgrim does it after Tawaf al-Ifadah.']
    },
    de:{
      title:'Den Hadsch-Weg verfolgen',back:'Zurück zur Hadsch',next:'Weiter',finish:'Lektion abschließen',
      intro:'Stationen der Reise',opening:'Folge diesem vereinfachten Beispiel. Einige Riten am Festtag kann man vorziehen oder später tun.',
      move:'Ziehe die Markierung zur hervorgehobenen Zahl oder tippe sie an.',position:'Station',retry:'Lies die Beschreibung und versuche es noch einmal.',
      recap:'Die Reise ist geschafft',summary:'Ich kenne Mekka, Mina, Arafat und Muzdalifa und weiß, was Pilger an den Stationen tun.',
      sources:['Die Hadsch des Propheten · Muslim','Hadsch-Reise · Nusuk','Abschiedstawaf · Al-Buchari'],
      stops:[
        ['Mekka','Wir kommen in Mekka an. Die Kaaba steht in der Heiligen Moschee. Die Riten bei der Ankunft hängen von der Hadsch-Art ab.'],
        ['Mina · 8. Dhul-Hidscha','In diesem Beispiel gehen Pilger am achten Tag nach Mina und übernachten dort vor Arafat.'],
        ['Arafat · 9. Dhul-Hidscha','Pilger bleiben innerhalb von Arafat und bitten Allah. Das geht auch im Sitzen.'],
        ['Muzdalifa · nach Sonnenuntergang','Nach Sonnenuntergang am Tag von Arafat reisen Pilger nach Muzdalifa und übernachten dort.'],
        ['Mina · Festtag','In Mina bewirft man die Dschamrat al-Aqaba. Männer rasieren oder kürzen ihr Haar, Frauen kürzen es. Wer dazu verpflichtet ist, opfert.'],
        ['Mekka · Tawaf al-Ifada','Beim Tawaf al-Ifada umrunden Pilger die Kaaba siebenmal. Er ist eine der Säulen der Hadsch.'],
        ['Mina · Taschriq-Tage','Pilger übernachten wieder in Mina und bewerfen die Dschamarat.'],
        ['Mekka · Abschiedstawaf','Nach den Riten und vor der Abreise aus Mekka folgt der Abschiedstawaf für Pilger, für die er vorgeschrieben ist.']
      ],
      arafat:['Muss ich auf den Hügel steigen?','Ja, ich muss hinauf','Innerhalb von Arafat reicht es'],
      ifadah:['Wo mache ich den Tawaf al-Ifada?','Um die Kaaba','Um die Zelte in Mina'],
      detailA:['Den Rastplatz ansehen','Zur Übersicht zurück'],detailB:['Die Kieselsteine ansehen','Zurück zu den Dschamarat'],sai:['Safa und Marwa ansehen','Zurück zum Tawaf','Der Sa’i führt zwischen Safa und Marwa. In diesem Beispiel folgt er auf den Tawaf al-Ifada.']
    }
  };

  const art=['arrival','mina','arafat','muzdalifah','jamarat','ifadah','tashriq','farewell'];
  const points=[[14,29],[38,29],[62,29],[86,29],[86,71],[62,71],[38,71],[14,71]];
  const references=['https://sunnah.com/muslim:1218a','https://hajj.nusuk.sa/Journey','https://sunnah.com/bukhari:1755'];
  const element=(tag,text='',className='')=>Object.assign(document.createElement(tag),{textContent:text,className});
  const sound=cue=>window.HUDHUDSfx?.play(cue);
  function button(text,action,className) {
    const control=element('button',text,className);
    control.type='button';
    control.onclick=action;
    return control;
  }
  function picture(asset) {
    const art=element('img','','ramadan-fast-art');
    art.src='assets/ramadan/hajj-journey-'+asset+'.webp';
    art.alt='';
    return art;
  }
  function routeOverlay(scene,destination,numbers) {
    const line=element('span','','hajj-journey-line');
    line.setAttribute('aria-hidden','true');
    scene.append(line);
    for (const [index,[x,y]] of points.entries()) {
      const dot=element('span',numbers.format(index+1),'hajj-journey-dot');
      dot.setAttribute('aria-hidden','true');
      dot.style.left=x+'%';
      dot.style.top=y+'%';
      dot.classList.toggle('is-visited',index<destination);
      dot.classList.toggle('is-current',index===destination);
      scene.append(dot);
    }
  }

  window.HUDHUDHajjJourney={open(lang,onClose) {
    if (document.querySelector('.hajj-journey[open]')) return;
    if (!Object.hasOwn(copy,lang)) lang='ar';
    const t=copy[lang];
    const numbers=new Intl.NumberFormat(lang,{numberingSystem:lang==='ar'?'arab':'latn'});
    const dialog=element('dialog','','m09-hall-dialog ramadan-fast ramadan-breaks hajj-journey');
    dialog.lang=lang;
    dialog.dir=lang==='ar'?'rtl':'ltr';
    dialog.setAttribute('aria-label',t.title);
    const header=element('header','','m09-hall-head');
    header.append(button(t.back,()=>dialog.close(),''),element('h2',t.title));
    const main=element('main','','ramadan-main');
    dialog.append(header,main);
    dialog.addEventListener('close',()=>{dialog.remove();onClose?.();},{once:true});

    function render(progress,title,...contents) {
      const meter=element('progress');
      meter.max=art.length+2;
      meter.value=progress;
      meter.setAttribute('aria-label',t.title);
      const heading=element('h3',title);
      heading.tabIndex=-1;
      main.replaceChildren(meter,heading,...contents);
      if (dialog.open) heading.focus({preventScroll:true});
    }
    function intro() {
      render(1,t.intro,picture('arrival'),element('p',t.opening),button(t.next,()=>map(0),'m36-primary'));
    }
    function map(index) {
      const label=t.position+' '+numbers.format(index+1)+' · '+t.stops[index][0];
      const next=button(t.next,()=>station(index),'m36-primary');
      next.disabled=true;
      const scene=window.HUDHUDRamadanMotion({
        background:'hajj-journey-board',prop:'hajj-pin',label,
        from:index===0?[14,56]:points[index-1],to:points[index],width:12,
        onDone:()=>{
          const destination=scene.querySelector('.is-current');
          destination.classList.add('is-visited');
          sound('turn');
          next.disabled=false;
          next.focus({preventScroll:true});
        }
      });
      scene.classList.add('hajj-journey-board');
      routeOverlay(scene,index,numbers);
      render(index+2,label,scene,element('p',t.move),next);
    }
    function sai(){
      const [title,start,end,prompt,again,finish]={
        ar:['السعي في هذا المثال','الصفا','المروة','أبدأ من الصفا. كل انتقال شوط. إلى أين أتّجه؟','أتوجّه إلى الطرف الآخر.','سبعة أشواط من الصفا إلى المروة. الذهاب شوط والعودة شوط آخر.'],
        en:['Sa’i in this example','Safa','Marwa','Start at Safa. Each crossing counts once. Where next?','Go to the other end.','Seven crossings, starting at Safa and ending at Marwa. Each direction counts once.'],
        de:['Sa’i in diesem Beispiel','Safa','Marwa','Start bei Safa. Jeder Weg zählt einzeln. Wohin jetzt?','Gehe zum anderen Ende.','Sieben Wege von Safa bis Marwa. Hin- und Rückweg zählen jeweils einzeln.']
      }[lang];
      const status=element('p',prompt),choices=element('div','','ramadan-fast-actions');
      status.setAttribute('role','status');
      let n=0;
      const next=button(t.next,()=>map(6),'m36-primary');
      next.disabled=true;
      const ends=[start,end];
      const track=element('progress');
      track.max=7;track.value=0;track.setAttribute('aria-label',title);
      ends.forEach((label,k)=>{
        const b=button(label,()=>{
          if(n>=7)return;
          if(k===n%2){status.textContent=ends[k]+' · '+again;sound('retry');return}
          track.value=++n;sound(n===7?'correct':'place');
          status.textContent=n===7?finish:label+' · '+numbers.format(n)+' / '+numbers.format(7);
          if(n===7){choices.remove();next.disabled=false;next.focus({preventScroll:true})}
        },'m36-slot');
        choices.append(b);
      });
      const info=element('div');info.append(status,track);
      render(7,title,picture('sai'),info,choices,next);
    }
    function station(index) {
      const [title,description]=t.stops[index];
      const photo=picture(art[index]);
      const status=element('p',description);
      status.setAttribute('role','status');
      const next=button(t.next,index===5?sai:index+1<art.length?()=>map(index+1):recap,'m36-primary');
      const review=index===2?t.arafat:index===5?t.ifadah:null;
      const detail=index===3?t.detailA:index===4?t.detailB:null;
      function detailButton(labels,asset) {
        let focused=false;
        const toggle=button(labels[0],()=>{
          focused=!focused;
          photo.src='assets/ramadan/hajj-journey-'+(focused?asset:art[index])+'.webp';
          toggle.textContent=labels[Number(focused)];
          status.textContent=focused && labels[2]?labels[2]:description;
          sound('page');
        },'m36-slot');
        return toggle;
      }
      if (review) {
        const choices=element('div','','ramadan-fast-actions');
        const right=index===2?1:0;
        status.textContent=description+' '+review[0];
        next.disabled=true;
        for (const [choice,label] of review.slice(1).entries()) {
          choices.append(button(label,()=>{
            if (choice!==right) {
              status.textContent=review[0]+' '+t.retry;
              sound('retry');
              return;
            }
            status.textContent=description;
            choices.remove();
            next.disabled=false;
            sound('correct');
            next.focus({preventScroll:true});
          },'m36-slot'));
        }
        render(index+2,title,photo,status,choices,next);
      } else if (detail) {
        render(index+2,title,photo,status,detailButton(detail,index===3?'rest':'pebbles'),next);
      } else {
        render(index+2,title,photo,status,next);
      }
    }
    function recap() {
      const sources=element('div','','ramadan-breaks-sources');
      for (const [index,label] of t.sources.entries()) {
        const link=element('a',label);
        Object.assign(link,{href:references[index],target:'_blank',rel:'noopener'});
        sources.append(link);
      }
      const finish=button(t.finish,()=>{
        sound('reward');
        window.HUDHUDProgress?.mark('m45');
        dialog.close();
      },'m36-primary');
      render(art.length+2,t.recap,picture('recap'),element('p',t.summary),sources,finish);
    }

    intro();
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
