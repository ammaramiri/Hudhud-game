(() => {
  'use strict';
  const content = {
    ar: ['رمضان والصيام', 'إلى ساحة المواسم', 'قيد الإعداد', [
      ['لماذا نصوم؟', 'ساحة المواسم', 'أتعرف إلى رمضان وإلى معنى الصوم عبادةً لله.'],
      ['من السحور إلى الإفطار', 'المطبخ والمائدة', 'أرتب السحور والفجر والإفطار عند الغروب.'],
      ['صيامي في يوم المدرسة', 'المدرسة', 'أتدرّب على مواقف الصيام في يوم الدراسة.'],
      ['رمضان وحسن التعامل', 'ساحة الألعاب', 'أحفظ لساني وأتدرّب على التصرف بهدوء عند الخلاف.'],
      ['من رمضان إلى عيد الفطر', 'ساحة المواسم', 'أتعرف إلى زكاة الفطر والاستعداد لصلاة العيد.']
    ]],
    de: ['Ramadan und Fasten', 'Zum Festzeiten-Hof', 'In Vorbereitung', [
      ['Warum fasten wir?', 'Festzeiten-Hof', 'Ich lerne den Ramadan und die Bedeutung des Fastens kennen.'],
      ['Vom Suhur zum Iftar', 'Küche und Esstisch', 'Ich ordne Suhur, Morgendämmerung und Iftar bei Sonnenuntergang.'],
      ['Fasten an einem Schultag', 'Schule', 'Ich übe Situationen aus dem Schulalltag im Ramadan.'],
      ['Gutes Miteinander im Ramadan', 'Spielplatz', 'Ich achte auf meine Worte und bleibe bei einem Streit ruhig.'],
      ['Vom Ramadan zum Fastenbrechenfest', 'Festzeiten-Hof', 'Ich lerne die Zakat al-Fitr und die Vorbereitung auf das Festgebet kennen.']
    ]],
    en: ['Ramadan and fasting', 'Back to the seasonal courtyard', 'In preparation', [
      ['Why do we fast?', 'Seasonal courtyard', 'I learn about Ramadan and why we fast for Allah.'],
      ['From suhoor to iftar', 'Kitchen and dining', 'I put suhoor, dawn and iftar at sunset in order.'],
      ['Fasting on a school day', 'School', 'I practise situations that come up at school in Ramadan.'],
      ['Good manners in Ramadan', 'Playground', 'I watch what I say and practise staying calm during a disagreement.'],
      ['From Ramadan to Eid al-Fitr', 'Seasonal courtyard', 'I learn about zakat al-fitr and getting ready for Eid prayer.']
    ]]
  };

  function node(tag, label, className) {
    const element = document.createElement(tag);
    if (label) element.textContent = label;
    if (className) element.className = className;
    return element;
  }

  window.HUDHUDRamadan = {open(lang) {
    if (document.querySelector('.ramadan-path[open]')) return;
    const [title, back, status, steps] = content[lang] || content.ar;
    const dialog = node('dialog', '', 'm09-hall-dialog ramadan-path');
    dialog.dir = lang === 'ar' ? 'rtl' : 'ltr';
    dialog.lang = lang;
    dialog.setAttribute('aria-label', title);
    const header = node('header', '', 'm09-hall-head');
    const close = node('button', back);
    close.type = 'button';
    close.addEventListener('click', () => dialog.close());
    header.append(close, node('h2', title));
    const list = node('ol', '', 'm09-hall-list');
    for (const [label, place, description] of steps) {
      const item = node('li');
      const detail = node('details');
      detail.append(node('summary', label), node('p', place + ' · ' + status), node('p', description));
      item.append(detail);
      list.append(item);
    }
    dialog.append(header, list);
    dialog.addEventListener('close', () => dialog.remove(), {once:true});
    document.body.append(dialog);
    dialog.showModal();
  }};
})();
