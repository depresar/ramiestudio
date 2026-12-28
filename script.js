document.documentElement.classList.add('js');
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const header=$('header'),burger=$('.burger'),up=$('.up');
const menu=o=>{header.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);if(o)header.classList.add('solid');else scrolled()};
let last=scrollY;
function scrolled(){const y=Math.max(0,scrollY),open=header.classList.contains('open');
  header.classList.toggle('solid',open||y>(($('.hero')?.offsetHeight-90)||20));
  // цвет полос Safari у часов и внизу: тёмный на обложке, светлый дальше
  if($('.hero'))document.documentElement.classList.toggle('top',y<$('.hero').offsetHeight-90);
  if(Math.abs(y-last)>6){header.classList.toggle('hide',!open&&y>last&&y>120);last=y}
  up.classList.toggle('show',y>innerHeight*.9)}
// текст проступает из дымки слово за словом по мере скролла
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
function split(node){[...node.childNodes].forEach(c=>{
  if(c.nodeType===1)return split(c);
  if(c.nodeType!==3)return;
  c.replaceWith(...c.textContent.split(/(\s+)/).filter(Boolean).map(t=>{
    if(!t.trim())return t;
    const s=document.createElement('span');s.className='w';s.textContent=t;s.style.opacity=0;return s}))})}
const blocks=still?[]:$$('.mist').flatMap(e=>e.matches('h1,h2,p')?[e]:[...e.querySelectorAll('h1,h2,p')])
  .map(e=>{split(e);return{e,words:[...e.querySelectorAll('.w')]}});
function mist(){const end=document.documentElement.scrollHeight-scrollY-innerHeight<4;
  blocks.forEach(({e,words})=>{const p=end?1:Math.min(1,Math.max(0,(innerHeight*.94-e.getBoundingClientRect().top)/(innerHeight*.42))),
    front=p*(words.length+3);
    words.forEach((w,i)=>{const k=Math.min(1,Math.max(0,(front-i)/3));
      w.style.opacity=k;w.style.filter=k<1?`blur(${(1-k)*9}px)`:'none'})})}
burger.onclick=()=>menu(!header.classList.contains('open'));
// плавный скролл колесом на компьютере; на телефонах остаётся родной
const lenis=window.Lenis&&!still&&matchMedia('(hover:hover) and (pointer:fine)').matches?new Lenis({lerp:.085,autoRaf:true}):null;
up.onclick=()=>lenis?lenis.scrollTo(0,{duration:1.4}):scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{if(header.classList.contains('open'))menu(false);scrolled();mist()},{passive:true});
addEventListener('resize',mist);scrolled();mist();
const io=new IntersectionObserver(l=>l.forEach(e=>e.isIntersecting&&e.target.classList.add('in')),{threshold:.15});
$$('.reveal').forEach(e=>io.observe(e));
const filter=f=>{$$('.filters button').forEach(x=>x.classList.toggle('on',x.dataset.f===f));
  $$('.title~.grid .card').forEach(c=>c.hidden=!!f&&c.dataset.cat!==f)};
if($('.filters')){$$('.filters button').forEach(b=>b.onclick=()=>filter(b.dataset.f));filter(new URLSearchParams(location.search).get('cat')||'')}
// корзина, поиск, кабинет
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch{return d}},save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
const rub=v=>v.toLocaleString('ru-RU')+' ₽',byId=id=>PRODUCTS.find(p=>p.id===id);
const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
let cart=load('rami-cart',[]).filter(l=>byId(l.id));
function drawCart(){const n=cart.reduce((s,l)=>s+l.qty,0);$('#count').textContent=n;$('#count').hidden=!n;
  const box=$('#cart .items');box.replaceChildren();if(!n){box.append(el('p',{textContent:'Пока пусто.'}));return}
  cart.forEach((l,i)=>{const p=byId(l.id),step=d=>()=>{l.qty+=d;if(l.qty<1)cart.splice(i,1);update()};
    box.append(el('div',{className:'line'},el('img',{src:p.img,alt:''}),el('div',{},el('p',{textContent:p.name+(l.size?', размер '+l.size:'')}),el('p',{textContent:rub(p.price)}),
      el('button',{textContent:'−',ariaLabel:'Меньше',onclick:step(-1)}),el('span',{textContent:l.qty}),el('button',{textContent:'+',ariaLabel:'Больше',onclick:step(1)}))))});
  const sum=cart.reduce((s,l)=>s+l.qty*byId(l.id).price,0);
  box.append(el('p',{className:'total'},el('span',{textContent:'Итого'}),el('span',{textContent:rub(sum)})),
    el('button',{className:'btn',textContent:'Оформить в WhatsApp',onclick:()=>order(sum)}))}
function order(sum){const u=load('rami-user',{}),lines=cart.map(l=>`${byId(l.id).name}${l.size?' (размер '+l.size+')':''} × ${l.qty}`);
  const text=['Здравствуйте! Хочу заказать:',...lines,'Итого: '+rub(sum),u.name,u.phone,u.address].filter(Boolean).join('\n');
  save('rami-orders',[{date:new Date().toLocaleDateString('ru-RU'),text:lines.join(', '),sum},...load('rami-orders',[])].slice(0,20));
  drawOrders();open('https://wa.me/79283249180?text='+encodeURIComponent(text),'_blank')}
function update(){save('rami-cart',cart);drawCart()}
const panel=id=>{$$('.panel').forEach(p=>p.classList.toggle('open',p.id===id));document.body.style.overflow=id?'hidden':'';id?lenis?.stop():lenis?.start()};
$$('[data-open]').forEach(b=>b.onclick=()=>{menu(false);panel(b.dataset.open);if(b.dataset.open==='search')$('#search input').focus()});
$$('[data-close]').forEach(b=>b.onclick=()=>panel(''));
addEventListener('keydown',e=>{if(e.key==='Escape'){panel('');menu(false)}});
$$('[data-add]').forEach(f=>f.onsubmit=e=>{e.preventDefault();const id=f.dataset.add,size=f.elements.size?.value.trim()||'';
  const l=cart.find(x=>x.id===id&&x.size===size);l?l.qty++:cart.push({id,size,qty:1});update();panel('cart')});
const PAGES=[['О бренде','about.html','кристина история смыслы философия'],['Мастерская','workshop.html','адрес визит примерка гоголя'],['Доставка и оплата','info.html','почта самовывоз юkassa контакты информация'],['Личный кабинет','account.html','заказы данные']];
function find(){const q=$('#search input').value.trim().toLowerCase().replaceAll('ё','е'),box=$('#search .results');
  const hit=t=>t.toLowerCase().replaceAll('ё','е').includes(q);
  const goods=PRODUCTS.filter(p=>hit(p.name+' '+p.cat)).map(p=>el('a',{href:`item-${p.id}.html`},el('img',{src:p.img,alt:''}),el('span',{textContent:p.name+' · '+rub(p.price)})));
  const pages=q?PAGES.filter(([t,,k])=>hit(t+' '+k)).map(([t,h])=>el('a',{href:h,textContent:t})):[];
  box.replaceChildren(...goods,...pages);if(!box.children.length)box.append(el('p',{textContent:'Ничего не нашлось.'}))}
$('#search input').oninput=find;find();
function drawOrders(){const box=$('#orders');if(!box)return;const o=load('rami-orders',[]);
  box.replaceChildren(...(o.length?o.map(x=>el('p',{textContent:`${x.date}: ${x.text} — ${rub(x.sum)}`})):[el('p',{textContent:'Заказов пока нет.'})]))}
const form=$('#profile');
if(form){const u=load('rami-user',{});[...form.elements].forEach(i=>{if(i.name)i.value=u[i.name]||''});
  form.onsubmit=e=>{e.preventDefault();save('rami-user',Object.fromEntries(new FormData(form)));$('.saved').textContent='Сохранено на этом устройстве'}}
drawCart();drawOrders();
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
