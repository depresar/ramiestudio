document.documentElement.classList.add('js');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
$('.burger').onclick=e=>e.target.setAttribute('aria-expanded',$('header').classList.toggle('open'));
const io=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});
$$('.reveal').forEach(e=>io.observe(e));
$$('.filters button').forEach(b=>b.onclick=()=>{$$('.filters button').forEach(x=>x.classList.toggle('on',x===b));
  $$('.grid .card').forEach(c=>c.hidden=!!b.dataset.f&&c.dataset.cat!==b.dataset.f)});
// горизонтальная галерея по скроллу
const pin=$('.pin'),track=$('.track');
if(pin){const sticky=$('.sticky');let target=0,x=0,frame=0;
  const draw=()=>{x+=(target-x)*.16;if(Math.abs(target-x)<.5)x=target;
    track.style.transform=`translate3d(${-x}px,0,0)`;frame=x===target?0:requestAnimationFrame(draw)};
  // высоты берём у самих блоков: innerHeight в Safari прыгает вместе с нижней панелью
  const move=()=>{const max=pin.offsetHeight-sticky.offsetHeight,p=Math.min(1,Math.max(0,-pin.getBoundingClientRect().top/max));
    target=p*Math.max(0,track.scrollWidth-sticky.clientWidth);if(!frame)frame=requestAnimationFrame(draw)};
  addEventListener('scroll',move,{passive:true});addEventListener('resize',move);move()}
// «раскопки»: стираем слой
const cv=$('.stage canvas');
if(cv){const c=cv.getContext('2d');let done=false,last;
  const paint=()=>{if(done)return;cv.width=cv.offsetWidth;cv.height=cv.offsetHeight;c.fillStyle='#b9b2a8';c.fillRect(0,0,cv.width,cv.height);
    for(let i=0;i<cv.width*cv.height/90;i++){c.fillStyle=Math.random()>.5?'#aaa298':'#c8c2b9';c.fillRect(Math.random()*cv.width,Math.random()*cv.height,2,2)}
    c.fillStyle='#4a4540';c.textAlign='center';c.font='italic 28px "Cormorant Garamond",serif';c.fillText('здесь что-то есть',cv.width/2,cv.height/2)};
  paint();let w=cv.offsetWidth;addEventListener('resize',()=>{if(cv.offsetWidth!==w){w=cv.offsetWidth;paint()}});
  cv.onpointermove=e=>{const r=cv.getBoundingClientRect(),p=[e.clientX-r.left,e.clientY-r.top];
    c.globalCompositeOperation='destination-out';c.lineWidth=90;c.lineCap='round';c.shadowBlur=30;c.shadowColor='#000';
    c.beginPath();c.moveTo(...(last||p));c.lineTo(p[0]+.1,p[1]);c.stroke();c.globalCompositeOperation='source-over';c.shadowBlur=0;last=p};
  cv.onpointerleave=cv.onpointercancel=cv.onpointerup=()=>last=null;
  $('#clear').onclick=()=>{done=true;cv.style.opacity=0;cv.style.pointerEvents='none'}}
