/* Reuse the map's stride clock for every wardrobe look. The directional
   portraits share a foot anchor. Build moving limbs once per selected look. */
(() => {
  'use strict';
  const directions = ['front', 'right', 'back', 'left'];
  const swing = [0, 0.72, 1, 0.72, 0, -0.72, -1, -0.72];

  async function loadImage(url) {
    const image = new Image();
    image.src = url;
    await image.decode();
    return image;
  }

  function buildFrames(image, direction, longHem) {
    const width = image.naturalWidth;
    const height = image.naturalHeight;
    const side = direction === 'left' || direction === 'right';
    const sign = direction === 'left' ? -1 : 1;
    const joint = Math.round(height * (longHem ? 0.88 : 0.76));
    const legHeight = height - joint;
    const middle = Math.floor(width / 2);
    const reach = width * (longHem ? 0.07 : 0.11);
    return swing.map((stride, phase) => {
      const frame = document.createElement('canvas');
      frame.width = width;
      frame.height = height;
      const ctx = frame.getContext('2d');
      const bob = phase % 4 === 2 ? -2 : 0;
      const drift = side ? 0 : Math.round(stride * 2);
      const left = {x: 0, width: middle};
      const right = {x: middle, width: width - middle};

      function leg(part, travel, distant) {
        const lift = Math.round(Math.max(0, travel) * (longHem ? 5 : 10));
        const dx = side ? travel * reach * sign : travel * 2;
        ctx.save();
        ctx.globalAlpha = distant ? 0.91 : 1;
        // Anchor at the garment, then lean the lower leg towards the step.
        ctx.translate(part.x + drift, joint + bob);
        ctx.transform(1, 0, dx / legHeight, 1, 0, 0);
        ctx.drawImage(image, part.x, joint, part.width, legHeight,
          0, 0, part.width, legHeight - lift);
        ctx.restore();
      }

      if (side) {
        const full = {x: 0, width};
        leg(full, -stride, true);
        leg(full, stride, false);
      } else {
        leg(left, stride, false);
        leg(right, -stride, false);
      }
      ctx.drawImage(image, 0, 0, width, joint + 1, drift, bob, width, joint + 1);
      return frame;
    });
  }

  async function prepare(wardrobe, character) {
    const sources = directions.map(direction => wardrobe.walkArt(character, direction));
    if (sources.some(source => !source)) return null;
    const images = await Promise.all(sources.map(loadImage));
    const longHem = /-(?:robe|cloak)-/.test(sources[0]);
    const frames = images.map((image, index) => buildFrames(image, directions[index], longHem));
    return {
      draw(canvas, facing, phase, moving) {
        const index = directions.indexOf(facing);
        const frame = moving ? frames[index][phase] : images[index];
        const width = images[index].naturalWidth;
        const height = images[index].naturalHeight;
        if (canvas.width !== width) canvas.width = width;
        if (canvas.height !== height) canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, width, height);
        ctx.drawImage(frame, 0, 0);
      }
    };
  }

  window.HUDHUDWardrobeWalk = {prepare};
})();
