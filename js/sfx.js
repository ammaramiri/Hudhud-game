/* Short, original procedural effects. No music, speech or background loop. */
(() => {
  'use strict';
  const effects = {
    crack:[.19,4100,.46], snap:[.145,2500,.53], sizzle:[1.48,5700,.19],
    tap: [.055, 1050, .32], turn: [.12, 740, .35],
    water: [.42, 1550, .34], shut: [.09, 660, .38],
    cloth: [.17, 460, .34], brush: [.13, 1180, .30],
    sand: [.15, 850, .37], knock: [.085, 330, .52],
    flush: [.42, 760, .40], page: [.14, 1800, .31],
    place: [.09, 540, .42], sip: [.15, 1300, .30],
    reward: [.19, 1860, .36], rain: [.58, 2100, .26],
    seed: [.18, 620, .43], scoop: [.16, 940, .31],
    breeze: [.27, 530, .28], pause: [.09, 390, .24],
    correct: [.13, 1840, .36], retry: [.09, 460, .28]
  };
  let context, output, lastTime = -Infinity;
  const buffers = new Map();
  function muted() {
    return document.getElementById('mute')?.getAttribute('aria-pressed') !== 'false';
  }
  function play(name = 'tap', force = false) {
    if (muted()) return;
    const time = performance.now();
    if (!force && time - lastTime < 65) return;
    const spec = effects[name];
    const Audio = window.AudioContext || window.webkitAudioContext;
    if (!spec || !Audio) return;
    try {
      if (!context) {
        context = new Audio();
        output = context.createGain();
        output.gain.value = .32;
        output.connect(context.destination);
      }
      lastTime = time;
      output.gain.value = .32;
      context.resume().catch(()=>{});
      if (!buffers.has(name)) {
        const [seconds, cutoff, volume] = spec;
        const buffer = context.createBuffer(1,Math.ceil(seconds * context.sampleRate),context.sampleRate);
        const samples = buffer.getChannelData(0);
        const smoothing = Math.min(.9, cutoff * 2 * Math.PI / context.sampleRate);
        let sample = 0;
        for (let i=0; i<samples.length; i++) {
          const phase = i / samples.length;
          sample += (Math.random() * 2 - 1 - sample) * smoothing;
          const attack = Math.min(1,phase * 28);
          const decay = Math.pow(1 - phase,name === 'water' || name === 'flush' ? 1.4 : 3.2);
          const pulse = name === 'rain' ? .62 + .38 * Math.sin(phase * 130) :
            name === 'water' || name === 'flush' ? .7 + .3 * Math.sin(phase * 53) : 1;
          const knock = name === 'knock' ? Math.sin(i / context.sampleRate * 2 * Math.PI * 135) * .30 : 0;
          if(name==='sizzle'){
            const fizz=.42+.15*Math.sin(phase*43)+.12*Math.sin(phase*71);
            const pop=Math.random()<.003 ? (Math.random()-.5)*2 : 0;
            samples[i]=(sample*fizz+pop)*attack*Math.min(1,(1-phase)*6)*volume;
            continue;
          }
          if(name==='snap'||name==='crack'){
            const lid=name==='snap',t=i/context.sampleRate;
            const click=Math.exp(-phase*21)+(phase>.36?.74*Math.exp(-21*(phase-.36)):0);
            samples[i]=(sample+(lid?.45*Math.sin(2*Math.PI*320*t):0))*click*volume;
            continue;
          }
          samples[i] = (sample * pulse + knock) * attack * decay * volume;
        }
        buffers.set(name,buffer);
      }
      const source = context.createBufferSource();
      source.buffer = buffers.get(name);
      source.connect(output);
      source.start();
    } catch {}
  }

  window.HUDHUDSfx = {play};
  const cues = [
    ['.m08-dialog .m06-hotspot, .g01-pot','sand'],
    ['.m04-wet, .m04-target, .m04-demonstrate','water'],
    ['.m04-tap, .g01-tool','turn'],
    ['.l10-dialog button, .h11-reading-actions button, .l04-verse','page'],
    ['.m12-group, .m13-dialog .l05-back, .m14-picture-choice','place'],
    ['.mosque-stage-marker, .garden-region-marker, #world-go, #world-return','turn']
  ];
  document.addEventListener('click', event => {
    const target = event.target.closest?.('button, a.l04-verse, summary, [role="button"]');
    if (!target || target.disabled || target.closest('[inert]')) return;
    if (target.closest('#mute, #world-sound')) {
      queueMicrotask(()=>{
        if (muted() && output) output.gain.value = 0;
      });
      return;
    }
    if (!target.closest('dialog[open], #opening-screen, #world-screen, #game-shell')) return;
    if (target.dataset.sfx === 'custom') return;
    const match = cues.find(([selector])=>target.matches(selector));
    play(target.dataset.sfx || match?.[1] || 'tap');
  },true);
  window.addEventListener('hudhud:completion', event => {
    if (!event.detail?.quiet) play('reward',true);
  });
})();
