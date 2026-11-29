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
  function fromProfile(event) {
    active = valid(event.detail?.character) ? event.detail.character : undefined;
  }
  window.addEventListener('hudhud:profile-ready', fromProfile);
  window.addEventListener('hudhud:resume', fromProfile);
  window.HUDHUDPlayer = {resolve};
})();
