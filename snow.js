// Мелкий круглый снег: просто падает вниз и слегка покачивается
(()=>{
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const cv=document.createElement('canvas');cv.id='snow';cv.setAttribute('aria-hidden','true');document.body.append(cv);
  const ctx=cv.getContext('2d');let W=0,H=0,DPR=1,flakes=[],dot,raf=0,last=0,wind=0,t0=0;
  function sprite(){const s=document.createElement('canvas');s.width=s.height=32;const c=s.getContext('2d'),g=c.createRadialGradient(16,16,0,16,16,16);
    g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(235,242,252,.95)');g.addColorStop(.72,'rgba(130,148,175,.35)');g.addColorStop(1,'rgba(130,148,175,0)');
    c.fillStyle=g;c.fillRect(0,0,32,32);return s}
  const flake=(x,y)=>{const z=Math.random();return{x,y,z,d:3+z*4,v:16+z*30+Math.random()*8,sw:6+Math.random()*14,ph:Math.random()*6.28,fr:.4+Math.random()*.8,a:.45+z*.5}};
  function resize(){DPR=Math.min(devicePixelRatio||1,2);W=cv.clientWidth;H=cv.clientHeight;cv.width=W*DPR;cv.height=H*DPR;ctx.setTransform(DPR,0,0,DPR,0,0);
    const n=Math.round(Math.min(W<700?45:110,W*H/(W<700?7500:12000)));flakes=Array.from({length:n},()=>flake(Math.random()*W,Math.random()*H))}
  function frame(t){raf=requestAnimationFrame(frame);const dt=Math.min(.05,(t-(last||t))/1000);last=t;t0+=dt;wind=Math.sin(t0*.13)*9+Math.sin(t0*.41)*4;
    ctx.clearRect(0,0,W,H);
    flakes.forEach((f,i)=>{f.ph+=f.fr*dt;f.x+=(Math.sin(f.ph)*f.sw*.6+wind*(.4+f.z))*dt;f.y+=f.v*dt;
      if(f.y>H+10){flakes[i]=flake(Math.random()*W,-10);return}
      if(f.x<-10)f.x=W+10;else if(f.x>W+10)f.x=-10;
      ctx.globalAlpha=f.a;ctx.drawImage(dot,f.x-f.d/2,f.y-f.d/2,f.d,f.d)});
    ctx.globalAlpha=1}
  dot=sprite();resize();let w=innerWidth;addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth;resize()}});
  document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);raf=0}else if(!raf){last=0;raf=requestAnimationFrame(frame)}});
  raf=requestAnimationFrame(frame);setTimeout(()=>cv.style.opacity='.85',300);
})();
