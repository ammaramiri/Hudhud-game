// Only lessons can opt a set of answer buttons into shuffling.
// Keep the original button nodes, their handlers and keyboard navigation order.
(() => {
  'use strict';
  const sessions = new WeakMap(), attempts = new WeakMap();
  function mix(row, selector='button', key='') {
    queueMicrotask(() => {
      const dialog=row.closest('dialog');
      if(!dialog || !row.isConnected) return;
      const buttons=[...row.children].filter(b=>b.matches(selector));
      if(buttons.length<2) return;
      const id=JSON.stringify([row.className,key,buttons.map(b=>b.getAttribute('aria-label')||b.textContent)]);
      if(!sessions.has(dialog))sessions.set(dialog,new Map());
      const session=sessions.get(dialog);
      if(!session.has(id)){
        const order=buttons.map((_,i)=>i);
        for(let i=order.length-1;i>0;i--){
          const j=Math.floor(Math.random()*(i+1));
          [order[i],order[j]]=[order[j],order[i]];
        }
        session.set(id,order);
      }
      const order=session.get(id);
      const slots=buttons.map(b=>{const slot=document.createComment('');b.replaceWith(slot);return slot});
      order.forEach((index,i)=>slots[i].replaceWith(buttons[index]));
    });
  }
  function hint(owner, id, first, lang, step=0){
    if(!owner)return first;
    const prev=attempts.get(owner);
    const key=id+'-'+step;
    const count=prev?.key===key?prev.count+1:1;
    attempts.set(owner,{key,count});
    if(count<2)return first;
    return clue(id,lang);
  }
  function clue(id,lang){return hints[id][{ar:0,de:1,en:2}[lang]??0];
  }
  const hints={
    entry: ["ما الذي أفعله عند دخول المسجد قبل الجلوس إذا لم تبدأ الفريضة؟", "Was tue ich vor dem Hinsetzen, wenn das Pflichtgebet noch nicht begonnen hat?", "What can I do before sitting down if the obligatory prayer has not started?"],
    door: ["هل أنا داخل المسجد أم خارجه؟ تختلف القدم التي أبدأ بها عند الدخول والخروج.", "Gehe ich hinein oder hinaus? Davon hängt ab, mit welchem Fuß ich beginne.", "Am I going in or out? That changes which foot I use first."],
    clean: ["هل سبق أن توضأت؟ وما الذي حدث بعد الوضوء؟", "Hatte ich schon Wudu? Was ist danach passiert?", "Did I already make wudu? What happened after that?"],
    break: ["هل أنا متأكد مما حدث بعد الوضوء أم هو مجرد شك؟", "Bin ich sicher, was nach dem Wudu passiert ist, oder zweifle ich nur?", "Am I sure what happened after wudu, or am I just in doubt?"],
    pray: ["هل غيّر هذا الفعل صلاتي، أم كان حركة صغيرة لحاجة؟", "Hat die Handlung mein Gebet unterbrochen oder war es eine kleine nötige Bewegung?", "Did this interrupt my prayer or was it a small necessary movement?"],
    space: ["أين يستطيع القادمون المرور من غير أن يعترض أحد طريقهم؟", "Wo können andere vorbeigehen, ohne dass jemand im Weg steht?", "Where can others pass without anyone blocking their way?"],
    prep: ["قبل الصلاة أتأكد من طهارتي وطهارة ثيابي ومكان صلاتي واتجاه القبلة.", "Vor dem Gebet prüfe ich meine Reinheit, Kleidung, den Platz und die Gebetsrichtung.", "Before praying, I check my cleanliness, clothes, prayer space and direction."],
    direction: ["ماذا يدلّ عليه المحراب؟ المصلّون يتّجهون إلى وجهة واحدة.", "Was zeigt die Gebetsnische an? Alle beten in dieselbe Richtung.", "What does the prayer niche show? Everyone faces the same direction."],
    units: ["لكل صلاة عدد من الركعات. كم مرة تكرّرت بطاقة الركعة مع اسم هذه الصلاة؟", "Wie viele Runden hast du bei diesem Gebet gezählt? Jede Karte steht für eine Gebetseinheit.", "How many rounds did you count for this prayer? Each card stands for one unit."],
    time: ["هل الشمس تشرق أم تغرب؟ لون السماء وموضع الشمس يساعدان على معرفة الوقت.", "Geht die Sonne auf oder unter? Die Farbe des Himmels und der Sonnenstand helfen dir.", "Is the sun rising or setting? The sky and the position of the sun give clues."],
    row: ["هل بقي فراغ بين المصلّين؟ كيف يمكن أن يكتمل الصفّ؟", "Gibt es eine Lücke zwischen den Betenden? Wie wird die Reihe vollständig?", "Is there a gap between the people praying? How can the row be completed?"],
    still: ["هل استقرّ الجسم في كل وضع قبل الانتقال إلى الحركة التالية؟", "Kommt der Körper in jeder Haltung zur Ruhe, bevor die nächste Bewegung beginnt?", "Does the body come to rest in each position before the next movement?"],
    pillars: ["كيف يظهر معنى الشهادة في عملي، إلى جانب ما أقوله بلساني؟", "Wie zeigt sich das Glaubensbekenntnis in meinem Handeln und nicht nur in meinen Worten?", "How do my actions show what I say in the testimony of faith?"],
    guest: ["كيف سأشعر لو سمع الآخرون ما يقال عن حاجتي؟ من الأدب حفظ كرامة الضيف.", "Wie wäre es, wenn andere von meiner Not hörten? Ein Gast soll sich respektiert fühlen.", "How would I feel if others heard about my need? A guest deserves respect."],
    neighbor: ["ما أثر تصرّفي على جاري؟ هل يشعر بالترحيب وهل يبقى طريقه آمناً وهادئاً؟", "Wie wirkt mein Verhalten auf den Nachbarn? Fühlt er sich willkommen und sicher?", "How does my neighbour feel about my actions? Will they feel welcome and safe?"],
    wood: ["ما المادة التي صنع منها النجار الطاولة؟ أين توجد هذه المادة في الطبيعة؟", "Woraus hat der Tischler den Tisch gebaut? Wo kommt dieses Material in der Natur vor?", "What did the carpenter use to make the table? Where does it come from in nature?"],
    creation: ["ما الذي كان موجوداً في الطبيعة قبل أن يصنع الإنسان هذا الشيء؟", "Was war schon in der Natur vorhanden, bevor ein Mensch diesen Gegenstand herstellte?", "What was already in nature before someone made this object?"],
    light: ["هذا المكان مظلّل. تحتاج النبتة إلى ضوء لتنمو. أين يصل ضوء الشمس؟", "Hier ist es schattig. Die Pflanze braucht Licht zum Wachsen. Wohin fällt Sonnenlicht?", "This spot is shady. The plant needs light to grow. Where does sunlight reach?"],
    wake: ["ما الذي أشكر الله عليه بعدما استيقظت من النوم؟", "Wofür danke ich Allah nach dem Aufwachen?", "What do I thank Allah for when I wake up?"],
    wash: ["كيف ينتقل الوضوء من الوجه والذراعين إلى مسح الرأس وغسل القدمين؟", "Was kommt beim Wudu nach Gesicht und Armen? Wann kommen Kopf und Füße dran?", "What follows the face and arms in wudu? When do the head and feet come in?"],
    sunna: ["هل كانت هذه السنّة تمهيداً للفريضة أم جاءت بعد إتمامها؟", "Bereitet dieses freiwillige Gebet auf das Pflichtgebet vor oder folgt es ihm?", "Does this voluntary prayer come before the obligatory prayer or follow it?"],
    fast: ["متى يبدأ الصيام ومتى ينتهي؟ العلامتان هما طلوع الفجر وغروب الشمس.", "Wann beginnt und endet das Fasten? Achte auf Morgendämmerung und Sonnenuntergang.", "When does fasting start and end? Think about dawn and sunset."],
    intent: ["هل حدث ذلك عمداً أم نسياناً أم من غير اختيار؟", "War es Absicht, Vergesslichkeit oder geschah es unwillkürlich?", "Was it intentional, forgotten or beyond the person's control?"],
    ease: ["هل في الموقف مرض أو سفر؟ وما أثر الصيام على هذا الشخص؟", "Ist die Person krank oder auf Reisen? Wie wirkt sich das Fasten auf sie aus?", "Is the person ill or travelling? How would fasting affect them?"],
    zakat: ["متى تحتاج الأسرة إلى طعام العيد حتى تشارك في فرحة يومه؟", "Wann braucht die Familie das Essen, damit sie am Fest teilhaben kann?", "When does the family need the food to share in the joy of Eid?"],
    share: ["من الذي أرجو رضاه بالعبادة حتى إن لم يرني أحد؟", "Wessen Wohlgefallen suche ich, auch wenn mich niemand sieht?", "Whom do I hope to please even when no one sees me?"],
    angel: ["ماذا أخبرنا النبي ﷺ عن خلق الملائكة؟ في الجملة فوق الخيارات كلمة تدلّ على ذلك.", "Was hat der Prophet über die Erschaffung der Engel berichtet? Der Satz oben enthält einen Hinweis.", "What did the Prophet tell us about the creation of angels? The sentence above has a clue."],
    messenger: ["ماذا يفعل من يحمل رسالة مؤتمن عليها حتى تصل إلى الناس؟", "Was tut jemand, dem eine Botschaft für andere anvertraut wurde?", "What does someone entrusted with a message do to make sure it reaches people?"],
    patience: ["هل يمنع الصبر أن أطلب العون من الله حين أتألّم؟", "Darf ich Allah auch dann um Hilfe bitten, wenn ich geduldig bin und Schmerzen habe?", "Can I ask Allah for help when I am patient and in pain?"],
    iqama: ["هل بدأت إقامة الفريضة؟ عند الإقامة يتغيّر ما أفعله قبل الجلوس.", "Hat der Ruf zum Beginn des Pflichtgebets schon begonnen? Davon hängt ab, was ich zuerst tue.", "Has the call to begin the obligatory prayer started? That changes what comes first."],
    blessing: ["ما النعمة في هذه القصة؟ كيف أستطيع شكر الله عليها في هذا الموقف؟", "Welches Geschenk kommt in der Geschichte vor? Wie kann ich Allah dafür danken?", "What blessing did the story mention? How could I thank Allah for it here?"],
    gift: ["ماذا يحتاج الشخص نفسه؟ من اللطف احترام اختياره وحفظ كرامته.", "Was wünscht sich die Person selbst? Es ist freundlich, ihre Wahl und Würde zu achten.", "What does the person want? Respect their choice and their dignity."],
    look: ["ما الذي تغيّر في الصورة؟ أي تفصيل يرتبط بالسؤال؟", "Was hat sich im Bild verändert? Welche Einzelheit passt zur Frage?", "What changed in the picture? Which detail matters for the question?"],
    shoe: ["اتجاه حذائي مثل اتجاه قدميّ وأنا واقف على السجادة.", "Die Schuhe zeigen in dieselbe Richtung wie meine Füße auf dem Teppich.", "The shoes point the same way as my feet on the rug."],
    quiet: ["ما أثر صوتي على من يصلّي بجانبي؟", "Wie wirkt meine Stimme auf Menschen, die neben mir beten?", "How does my voice affect people praying beside me?"],
    tidy: ["كيف أترك الساحة لمن يأتي بعدي؟", "Wie hinterlasse ich den Hof für die Nächsten?", "How should I leave the courtyard for the next person?"],
    journey: ["من أين تبدأ الرحلة؟ تذكّر المحطة التي تأتي قبل الوقوف بعرفة.", "Wo beginnt die Reise? Denk an die Station vor dem Aufenthalt in Arafat.", "Where does the journey start? Think about the stop before Arafat."],
    returning: ["بعد عرفة، أين يبيت الحجاج قبل عودتهم إلى مِنى؟", "Wo übernachten die Pilger nach Arafat, bevor sie nach Mina zurückkehren?", "After Arafat, where do pilgrims spend the night before returning to Mina?"],
  };
  window.HUDHUDQuiz={mix,hint,clue};
})();
