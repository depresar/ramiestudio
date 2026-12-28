// Зимний снег (перенесён с rakovar64.ru): летит туда, куда наклонён телефон, на ПК тянется за мышкой
(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cv=document.createElement('canvas');cv.id='snow';cv.setAttribute('aria-hidden','true');document.body.append(cv);
  const ctx=cv.getContext('2d');let W=0,H=0,DPR=1,flakes=[],sprites=[],wind=0,windT=0,lastY=scrollY,scrollV=0,raf=0,last=0;
  let tgx=0,tgy=1,gx=0,gy=1,gspd=1,tspd=1,hasTilt=false,mouseW=0,tMouseW=0;
  const iOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  function onMotion(e){const a=e.accelerationIncludingGravity;if(!a||a.x==null)return;
    const x=a.x/9.81,y=a.y/9.81,dx=iOS?x:-x,dy=iOS?-y:y,r=((screen.orientation&&screen.orientation.angle)||window.orientation||0)*Math.PI/180;
    const sx=dx*Math.cos(r)+dy*Math.sin(r),sy=-dx*Math.sin(r)+dy*Math.cos(r),m=Math.hypot(sx,sy),bm=Math.hypot(sx,sy+.12)||1;
    tgx=sx/bm;tgy=(sy+.12)/bm;tspd=.35+.65*Math.min(1,m);hasTilt=true}
  const listen=()=>addEventListener('devicemotion',onMotion);listen();
  if(window.DeviceMotionEvent&&typeof DeviceMotionEvent.requestPermission==='function'){
    // iPhone спрашивает разрешение на датчики только после касания
    const ask=()=>{document.removeEventListener('touchend',ask,true);document.removeEventListener('click',ask,true);
      if(!hasTilt)DeviceMotionEvent.requestPermission().then(s=>s==='granted'&&listen()).catch(()=>{})};
    document.addEventListener('touchend',ask,true);document.addEventListener('click',ask,true)}
  addEventListener('mousemove',e=>{if(!hasTilt&&W)tMouseW=(e.clientX/W-.5)*36},{passive:true});
  function sprite(kind,r){const s=document.createElement('canvas'),d=Math.ceil(r*2+4);s.width=s.height=d*DPR;
    const c=s.getContext('2d');c.scale(DPR,DPR);c.translate(d/2,d/2);
    if(!kind){const g=c.createRadialGradient(0,0,0,0,0,r);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.45,'rgba(225,235,248,.9)');g.addColorStop(1,'rgba(150,170,200,0)');
      c.fillStyle=g;c.beginPath();c.arc(0,0,r,0,6.2832);c.fill()}
    else{c.strokeStyle='rgba(248,251,255,.97)';c.lineCap='round';c.lineWidth=Math.max(1,r/7);
      // тень темнее, чем на Раковаре: иначе снежинки не видны на светлом фоне
      c.shadowColor='rgba(80,100,130,.75)';c.shadowBlur=r/2;
      for(let i=0;i<6;i++){c.save();c.rotate(i*Math.PI/3);c.beginPath();c.moveTo(0,0);c.lineTo(0,-r);
        c.moveTo(0,-r*.55);c.lineTo(-r*.28,-r*.78);c.moveTo(0,-r*.55);c.lineTo(r*.28,-r*.78);
        c.moveTo(0,-r*.3);c.lineTo(-r*.18,-r*.45);c.moveTo(0,-r*.3);c.lineTo(r*.18,-r*.45);c.stroke();c.restore()}}
    return{img:s,d}}
  function flake(x,y){const z=Math.random(),crystal=z>.78,si=crystal?3+Math.floor(Math.random()*3):Math.min(2,Math.floor(z*3.2));
    return{x,y,z,s:sprites[si],v:18+z*46+Math.random()*10,sw:10+Math.random()*22,ph:Math.random()*6.28,fr:.4+Math.random()*.9,
      rot:Math.random()*6.28,vr:(Math.random()-.5)*(crystal?1.2:0),a:.35+z*.55,crystal}}
  function respawn(){const ax=Math.abs(gx),ay=Math.abs(gy),M=30;
    return Math.random()*(ax+ay)<ay?flake(Math.random()*W,gy>0?-M:H+M):flake(gx>0?-M:W+M,Math.random()*H)}
  function resize(){DPR=Math.min(devicePixelRatio||1,2);W=innerWidth;H=innerHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);
    sprites=[sprite(0,2),sprite(0,3.2),sprite(0,4.5),sprite(1,6),sprite(1,8.5),sprite(1,11)];
    const n=Math.round(Math.min(W<700?30:55,W*H/(W<700?12000:22000)));flakes=Array.from({length:n},()=>flake(Math.random()*W,Math.random()*H))}
  function frame(t){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(t-(last||t))/1000);last=t;
    const k=Math.min(1,dt*3);gx+=(tgx-gx)*k;gy+=(tgy-gy)*k;gspd+=(tspd-gspd)*k;
    const gm=Math.hypot(gx,gy)||1,ux=gx/gm,uy=gy/gm;mouseW+=(tMouseW-mouseW)*Math.min(1,dt*1.5);
    windT+=dt;wind=(hasTilt?.35:1)*(Math.sin(windT*.13)*14+Math.sin(windT*.41)*6)+mouseW;
    scrollV+=((scrollY-lastY)-scrollV)*.2;lastY=scrollY;ctx.clearRect(0,0,W,H);
    flakes.forEach((f,i)=>{f.ph+=f.fr*dt;const sway=Math.sin(f.ph)*f.sw*.9,sp=f.v*gspd;
      f.x+=(ux*sp-uy*sway+wind*(.4+f.z))*dt;f.y+=(uy*sp+ux*sway)*dt-scrollV*(.15+f.z*.35);f.rot+=f.vr*dt;
      if(f.x<-40||f.x>W+40||f.y<-80||f.y>H+40){flakes[i]=respawn();return}
      ctx.globalAlpha=f.a;const h=f.s.d/2;
      if(f.crystal){ctx.save();ctx.translate(f.x,f.y);ctx.rotate(f.rot);ctx.drawImage(f.s.img,-h,-h,f.s.d,f.s.d);ctx.restore()}
      else ctx.drawImage(f.s.img,f.x-h,f.y-h,f.s.d,f.s.d)});
    ctx.globalAlpha=1}
  let rt,rw=innerWidth;
  // на телефоне высота прыгает вместе с панелью Safari: пересоздаём снег только при смене ширины
  addEventListener('resize',()=>{clearTimeout(rt);rt=setTimeout(()=>{if(innerWidth!==rw||Math.abs(innerHeight-H)>160){rw=innerWidth;resize()}},200)});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){last=0;raf=requestAnimationFrame(frame)}});
  resize();raf=requestAnimationFrame(frame);setTimeout(()=>cv.style.opacity='.75',300);
})();
