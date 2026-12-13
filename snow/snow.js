function AstroSnow(host,data,mode='fullscreen'){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 canvas.setAttribute('aria-hidden','true');
 canvas.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none';
 host.append(canvas);
 const media=matchMedia('(prefers-reduced-motion: reduce)');
 let w,h,frame,tiles=[],start=performance.now();
 function resize(){
  const ratio=Math.min(3,devicePixelRatio||1);
  w=host.clientWidth;h=host.clientHeight;
  canvas.width=Math.round(w*ratio);canvas.height=Math.round(h*ratio);
  ctx.setTransform(ratio,0,0,ratio,0,0);
  tiles=[];
  for(let col=0;col<Math.ceil(w/390);col++){
   for(const l of data.layers)for(const f of l.flakes){
    const x=(f.x+col*137)%390+col*390;
    let y=f.y+(col*127)%195-(mode==='banner'?300:0);
    if(col)y=(y-l.y)%(844+l.dy)+l.y;
    for(let row=0;row<Math.ceil(h/844);row++){
     const top=y+row*844;
     if(row&&y<0)continue;
     if(x<=w+18&&top<h+l.dy+8)tiles.push({f,x,top,dy:l.dy});
    }
   }
  }
  update(performance.now());
 }
 function update(now){
  cancelAnimationFrame(frame);
  const t=media.matches?0:((Math.max(0,now-start))/1000%data.duration)/data.duration;
  const phase=t*72,j=Math.min(71,Math.floor(phase)),blend=Math.max(0,(351*t-285)/66);
  ctx.clearRect(0,0,w,h);
  for(const {f,x,top,dy} of tiles){
   const px=x+f.dx[j]+(f.dx[j+1]-f.dx[j])*(phase-j);
   function dot(y,weight){
    if(y< -f.r||y>h+f.r||weight<=0)return;
    const g=ctx.createRadialGradient(px,y,0,px,y,f.r);
    g.addColorStop(0,'white');g.addColorStop(.55,'white');g.addColorStop(.82,'#ffffff99');g.addColorStop(1,'#ffffff00');
    ctx.fillStyle=g;ctx.globalAlpha=f.a*weight;
    ctx.fillRect(px-f.r, y-f.r,2*f.r,2*f.r);
   }
   dot(top+t*dy,1-blend);
   if(blend)dot(top+(t-1)*dy,blend);
  }
  if(!media.matches&&!document.hidden)frame=requestAnimationFrame(update);
 }
 const observer=new ResizeObserver(resize);observer.observe(host);
 media.addEventListener('change',resize);document.addEventListener('visibilitychange',resize);resize();
 return {destroy(){observer.disconnect();cancelAnimationFrame(frame);media.removeEventListener('change',resize);document.removeEventListener('visibilitychange',resize);canvas.remove()}};
}
