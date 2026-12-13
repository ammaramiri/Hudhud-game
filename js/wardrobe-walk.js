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
    const width = image.naturalWidth || image.width;
    const height = image.naturalHeight || image.height;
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

  // These four looks share the original boy's cut, haircut and satchel.
  // Recolour the actual animation cells, preserving both the poses and alpha.
  const dailyColors = [
    {top:[232,199,151], trousers:[148,146,91], shoes:[213,170,121]},
    {top:[148,157,107], shoes:[160,91,53]},
    {top:[162,209,221]},
    {top:[239,218,183], trousers:[77,58,42], shoes:[130,127,81]}
  ];

  async function originalDaily(index) {
    const source = await loadImage('assets/walk-directional/boy-smooth-v1.webp?v=0.38.0');
    const atlas = document.createElement('canvas');
    atlas.width = source.naturalWidth;
    atlas.height = source.naturalHeight;
    const width = atlas.width / 8;
    const height = atlas.height / 5;
    const ctx = atlas.getContext('2d', {willReadFrequently:true});
    ctx.drawImage(source,0,0);
    const pixels = ctx.getImageData(0,0,atlas.width,atlas.height);
    const colors = dailyColors[index];
    const data = pixels.data;
    for (let y=0;y<atlas.height;y++) {
      const rowY=(y%height)/height;
      for(let x=0;x<atlas.width;x++){
        const i=(y*atlas.width+x)*4;
        if(!data[i+3])continue;
        const r=data[i],g=data[i+1],b=data[i+2];
        const teal=Math.min(g,b)-r;
        const light=(r+g+b)/3;
        let color, scale, mix;
        if(teal>12&&rowY>.34&&rowY<.83){
          color=colors.top;scale=(g+b)/340;mix=Math.min(1,(teal-12)/17);
        }else if(colors.shoes&&rowY>.855&&r-g>30&&g-b>8){
          color=colors.shoes;scale=light/143;mix=.9;
        }else if(colors.trousers&&rowY>.685&&rowY<.877&&r>168&&g>134&&r-g<41&&g-b>8){
          color=colors.trousers;scale=light/204;mix=.96;
        }
        if(!color)continue;
        scale=Math.max(.48,Math.min(1.33,scale));
        for(let c=0;c<3;c++)data[i+c]=data[i+c]*(1-mix)+color[c]*scale*mix;
      }
    }
    ctx.putImageData(pixels,0,0);
    return {
      draw(canvas,facing,phase,moving,turn){
        if(canvas.width!==width)canvas.width=width;
        if(canvas.height!==height)canvas.height=height;
        const index=directions.indexOf(facing);
        const row=moving?index:4, column=moving?phase:turn;
        const target=canvas.getContext('2d');
        target.clearRect(0,0,width,height);
        target.drawImage(atlas,column*width,row*height,width,height,0,0,width,height);
      }
    };
  }

  function clearLegMatte(image,direction) {
    if(direction!=='front'&&direction!=='back')return image;
    const canvas=document.createElement('canvas');
    const w=canvas.width=image.naturalWidth,h=canvas.height=image.naturalHeight;
    const ctx=canvas.getContext('2d',{willReadFrequently:true});
    ctx.drawImage(image,0,0);
    const data=ctx.getImageData(0,0,w,h);
    // Flat cream pixels in the narrow central gap are leftover background.
    for(let y=Math.floor(h*.745);y<h;y++){
      for(let x=Math.floor(w*.463);x<Math.ceil(w*.537);x++){
        const i=(y*w+x)*4;
        const r=data.data[i],g=data.data[i+1],b=data.data[i+2];
        if(r>=243&&g>=231&&b>=209&&r-g<=21&&g-b<=30)data.data[i+3]=0;
      }
    }
    ctx.putImageData(data,0,0);
    return canvas;
  }

  async function prepare(wardrobe, character) {
    const sources = directions.map(direction => wardrobe.walkArt(character, direction));
    if (sources.some(source => !source)) return null;
    const daily = /boy-daily-([1-4])-front\.webp$/.exec(sources[0].split('?')[0]);
    if (daily) return originalDaily(Number(daily[1])-1);
    const longHem = /-(?:robe|cloak)-/.test(sources[0]);
    const portraits = await Promise.all(sources.map(loadImage));
    const images = portraits.map((image,index)=>longHem?image:clearLegMatte(image,directions[index]));

    const frames = images.map((image, index) => buildFrames(image, directions[index], longHem));
    return {
      draw(canvas, facing, phase, moving) {
        const index = directions.indexOf(facing);
        const frame = moving ? frames[index][phase] : images[index];
        const width = images[index].naturalWidth || images[index].width;
        const height = images[index].naturalHeight || images[index].height;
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
