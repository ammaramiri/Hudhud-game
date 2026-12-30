(() => {
  'use strict';

  let active;
  const valid = value => value === 'boy' || value === 'girl';
  function resolve(requested) {
    if (valid(requested)) return requested;
    if (valid(active)) return active;
    try {
      const saved = JSON.parse(localStorage.getItem('hudhud-home-profile-v1') || 'null');
      if (valid(saved?.character)) return saved.character;
    } catch {}
    return 'boy';
  }
  // Lesson authors supply complete alternatives only for player instructions.
  const bindings = new Set();
  function address(boy, girl) { return resolve() === 'girl' ? girl : boy; }
  function bindInstructions(load) {
    load(resolve() === 'girl');
    bindings.add(load);
  }
  function fromProfile(event) {
    active = valid(event.detail?.character) ? event.detail.character : undefined;
    for (const load of bindings) load(resolve() === "girl");
  }
  window.addEventListener('hudhud:profile-ready', fromProfile, true);
  window.addEventListener('hudhud:resume', fromProfile, true);
  window.HUDHUDPlayer = {resolve, address, bindInstructions};
})();
