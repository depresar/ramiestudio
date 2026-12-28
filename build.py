"""Собирает HTML-страницы: python3 build.py
Фото Кристины: assets/kristina.jpg. Фото мастерской: любые .jpg в assets/workshop/"""
import json, os, glob
T='https://static.tildacdn.com/'
LOGO='assets/logo.png'
V='?v=9'
P=[dict(id=i,name=n,cat=c,price=pr,img=f'assets/products/{i}.jpg') for i,n,c,pr,img in [
('dyuna','Дюна','Кольца',9500,'stor6665-3763-4232-a437-313439383136/9d342225fd5afbb26c6a6e17660b1d75.jpg'),
('svyaz','Связь (большое)','Кольца',25000,'stor3664-6562-4533-a338-313163396163/d79d20680ad63124916bb3b4dbf1ba50.jpg'),
('rakushka','Морская ракушка','Подвески',8900,'stor3138-3034-4261-b336-393139643838/de77ab9ca71cf312c0abcd375a45ffab.jpg'),
('volna','Волна','Кольца',7500,'stor6564-3363-4135-a161-393761666236/5027574a7822be12221f2f63396d8ddb.jpg'),
('kaff','Кафф-кольцо','Серьги',7000,'stor6566-3438-4536-b265-353864306130/63e14a8b06118eddc56c54fefafbe945.jpg')]]
CATS=['Подвески','Серьги','Кольца']
NAV=[('catalog','Каталог'),('about','О бренде'),('workshop','Мастерская'),('info','Информация')]
KR='assets/kristina.jpg'
portrait=f'<img src="{KR}" alt="Кристина, основательница РåМИ">' if os.path.exists(KR) else '<div class="ph">Здесь будет фото Кристины</div>'
shots=sorted(glob.glob('assets/workshop/*.jpg'))
def shot(i): return f'<img src="{shots[i]}" alt="Мастерская РåМИ">' if i<len(shots) else f'<div class="ph">Фото мастерской {i+1}</div>'
RUN=''.join(shot(i) for i in range(max(4,len(shots))))
def money(v): return f'{v:,}'.replace(',',' ')+' ₽'
def card(p):
    return f'''<a class="card" data-cat="{p['cat']}" href="item-{p['id']}.html"><figure><img src="{p['img']}" alt="{p['name']}" loading="lazy"></figure>
<span class="no">находка № {P.index(p)+1:02}</span><h3>{p['name']}</h3><p>{money(p['price'])}</p></a>'''
CARDS=''.join(map(card,P))
def icon(d): return f'<svg viewBox="0 0 24 24" aria-hidden="true">{d}</svg>'
SEARCH=icon('<circle cx="11" cy="11" r="6.5"/><path d="M16 16l5 5"/>')
USER=icon('<circle cx="12" cy="8" r="4"/><path d="M4.5 21c1-4.5 4-6.5 7.5-6.5s6.5 2 7.5 6.5"/>')
BAG=icon('<path d="M5 8h14l-1 13H6z"/><path d="M9 10V7a3 3 0 0 1 6 0v3"/>')
# прелоадер: только на главной и один раз за визит
LOADER='<div class="loader" aria-hidden="true">'+open('logo-paths.svg.part').read()+'</div><script>try{if(sessionStorage.getItem("rami-seen"))document.documentElement.classList.add("seen");sessionStorage.setItem("rami-seen",1)}catch(e){}</script>'
def page(name,title,body,cls=''):
    links=''.join(f'<a href="{k}.html"{" aria-current=page" if k==name else ""}>{v}</a>' for k,v in NAV)
    html=f'''<!doctype html><html lang="ru" class="{"top" if cls=="home" else ""}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="{"#0c0b0a" if cls=="home" else "#e8e5e0"}"><meta name="robots" content="noindex">
<title>{title}</title>
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="assets/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Manrope:wght@200;300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css{V}"></head><body class="{cls}">{LOADER if name=="index" else ""}
<header><a class="logo" href="index.html"><span class="cap"><img src="{LOGO}" alt="RåMИ"></span></a>
<nav id="menu">{links}</nav>
<div class="tools"><button class="icon" data-open="search" aria-label="Поиск">{SEARCH}</button><a class="icon" href="account.html" aria-label="Личный кабинет">{USER}</a>
<button class="icon" data-open="cart" aria-label="Корзина">{BAG}<b id="count" hidden></b></button>
<button class="burger" aria-label="Меню" aria-expanded="false" aria-controls="menu"><i></i><i></i></button></div></header>
<main>{body}</main>
<footer><div class="cols"><div class="brand"><span class="cap"><img class="mark" src="{LOGO}" alt="RåMИ"></span><p>Бренд аутентичных украшений</p></div>
<div><h4>Разделы</h4>{links}</div>
<div><h4>Мы в сети</h4><a href="https://wa.me/79283249180">WhatsApp</a><a href="https://t.me/Cherrisphoto">Telegram</a><a href="https://www.instagram.com/my.ramiestudio">Instagram</a></div>
<div><h4>Связаться</h4><a href="tel:+79283249180">+7 928 324-91-80</a><a href="mailto:ramiestudio@mail.ru">ramiestudio@mail.ru</a></div></div>
<small><span>ИП Черкасова К. С.</span><span>Черновик нового дизайна</span></small></footer>
<aside data-lenis-prevent class="panel" id="search" aria-label="Поиск"><button class="x" data-close>закрыть</button><input type="search" placeholder="Что найти?" aria-label="Поиск по сайту"><div class="results"></div></aside>
<aside data-lenis-prevent class="panel side" id="cart" aria-label="Корзина"><button class="x" data-close>закрыть</button><h2>Корзина</h2><div class="items"></div></aside>
<button class="up" aria-label="Наверх">{icon('<path d="M12 20V5M6 11l6-6 6 6"/>')}</button>
<script src="assets/lenis.min.js"></script><script src="products.js{V}"></script><script src="snow.js{V}"></script><script src="script.js{V}"></script></body></html>'''
    open(name+'.html','w').write(html)

open('products.js','w').write('const PRODUCTS='+json.dumps(P,ensure_ascii=False)+';\n')
def tile(c,img): return f'<a class="tile" href="catalog.html?cat={c}"><img src="{img}" alt="" loading="lazy"><span>{c}</span></a>'
TILES=tile('Подвески',P[2]['img'])+tile('Серьги',P[4]['img'])+tile('Кольца','assets/rings.jpg')

page('index','RåMИ — аутентичные украшения',f'''
<section class="hero"><div class="media"><video autoplay muted loop playsinline poster="assets/hero-poster.jpg"><source src="assets/hero.mp4" type="video/mp4"></video></div>
<div class="copy"><h1 class="rise">Украшения,<br><em>будто найденные</em><br>во времени</h1><a class="btn" href="catalog.html">Смотреть находки</a></div></section>

<section class="manifest"><p class="mist">Наскальные рисунки, окаменелости, этнические знаки. Неидеальные формы, в каждой из которых есть свой смысл.</p></section>

<section class="pin"><div class="sticky"><div class="head"><h2 class="mist">Коллекция находок</h2><a class="link" href="catalog.html">весь каталог</a></div><div class="track">{CARDS}</div></div></section>

<section class="cats"><h2 class="mist">Разделы</h2><div>{TILES}</div></section>

<section class="dig"><div class="stage"><img src="assets/key.jpg" alt="Серебряный ключ с цветком на фоне мака"><canvas aria-hidden="true"></canvas></div>
<div class="mist"><p class="eyebrow">раскопки</p><h2>Проведите<br>и найдите</h2><p>Сотрите слой времени курсором или пальцем: под ним скрыто украшение.</p><button class="link" id="clear">Показать сразу</button></div></section>

<section class="split"><figure class="reveal">{portrait}</figure>
<div class="mist"><p class="eyebrow">о бренде</p><h2>Личная история<br>в металле</h2><p>RåMИ основала Кристина. Она оставила работу фотографа и открыла мастерскую, чтобы передавать через украшения чувства, любовь и энергию.</p><a class="btn" href="about.html">Читать дальше</a></div></section>

<section class="shop"><div class="head mist"><p class="eyebrow">мастерская</p><h2>Где рождаются вещи</h2></div>
<div class="marquee"><div>{RUN*2}</div></div><a class="btn" href="workshop.html">Прийти в мастерскую</a></section>''','home')

page('catalog','Каталог — RåMИ',f'''<section class="title"><h1 class="mist">Каталог</h1>
<div class="filters"><button data-f="">Все</button>{''.join(f'<button data-f="{c}">{c}</button>' for c in CATS)}</div></section>
<section class="grid">{CARDS}</section><p class="note">Чего нет в наличии, можно изготовить на заказ, это примерно 3–5 недель.</p>''')

for p in P:
    size='<label>Размер кольца <input name="size" inputmode="decimal" placeholder="если знаете"></label>' if p['cat']=='Кольца' else ''
    other=''.join(card(q) for q in [x for x in P if x!=p][:3])
    page('item-'+p['id'],p['name']+' — RåMИ',f'''<section class="item"><figure><img src="{p['img']}" alt="{p['name']}"></figure>
<div><a class="link" href="catalog.html?cat={p['cat']}">← {p['cat']}</a><h1>{p['name']}</h1><p class="price">{money(p['price'])}</p>
<p>Ручная работа методом восковой модели, поэтому изделие может чуть отличаться от фото по форме, весу и толщине. Цена кольца может зависеть от размера.</p>
<p>В комплекте фирменная коробочка, салфетка и памятка по уходу.</p>
<form data-add="{p['id']}">{size}<button class="btn">В корзину</button></form></div></section>
<section class="more"><h2 class="mist">Ещё находки</h2><div class="grid">{other}</div></section>''')

page('about','О бренде — RåMИ',f'''<section class="title"><h1 class="mist">О бренде</h1></section>
<section class="split"><figure class="reveal">{portrait}</figure><div class="mist"><h2>Кристина</h2>
<p>В 2023 году я оставила работу фотографа и открыла мастерскую. Ремеслу училась сама: смотрела, как работают местные ювелиры, разбирала уроки и пробовала.</p>
<p>Ювелирное дело пришло ко мне вместе с духовным поиском. Каждое украшение отражает главу моей жизни.</p></div></section>
<section class="manifest"><p class="mist">Не вещь в один клик с маркетплейса, а предмет с характером и своей историей.</p></section>
<section class="split flip"><figure class="reveal"><img src="assets/butterfly.jpg" alt="Коллаж: бабочка и подвески" loading="lazy"></figure><div class="mist"><h2>Откуда смыслы</h2>
<p>Этнические мотивы, наскальные рисунки, окаменелости. Несовершенные формы, линии и символы, в которые вложено значение.</p><p>Рами — это травянистое растение из Восточной Азии. Его имя стало именем бренда.</p><a class="btn" href="catalog.html">В каталог</a></div></section>''')

page('workshop','Мастерская — RåMИ',f'''<section class="title"><h1 class="mist">Мастерская</h1><p>Можно прийти, примерить украшения и забрать заказ.</p></section>
<section class="photos">{''.join(shot(i) for i in range(len(shots)))}</section>
<section class="split"><figure class="reveal"><img src="assets/building.jpg" alt="Здание бывшей гостиницы «Эрмитаж», где находится мастерская" loading="lazy"></figure><div><h2>Как нас найти</h2>
<p>ул. Гоголя, 1, бывшая гостиница «Эрмитаж», кабинет 211: от входа налево и до конца коридора.</p><p>О визите договоритесь заранее.</p><a class="btn" href="https://wa.me/79283249180">Договориться о визите</a></div></section>''')

page('info','Информация и контакты — RåMИ','''<section class="title"><h1 class="mist">Как заказать</h1></section>
<section class="rows"><article><h2>Оплата</h2><p>Банковская карта, ЮMoney или телефон через ЮKassa, а также частями от Т-Банка.</p></article>
<article><h2>Доставка</h2><p>Отправляем после оплаты Почтой России, 1 классом. Срок и стоимость зависят от региона и веса, трек-номер придёт на почту.</p></article>
<article><h2>Самовывоз</h2><p>Из мастерской по договорённости.</p></article>
<article><h2>Связаться</h2><p><a href="https://wa.me/79283249180">WhatsApp</a> · <a href="https://t.me/Cherrisphoto">Telegram</a> · <a href="mailto:ramiestudio@mail.ru">ramiestudio@mail.ru</a></p></article></section>''')

page('account','Личный кабинет — RåMИ','''<section class="title"><h1 class="mist">Личный кабинет</h1><p>Сохраняются только в этом браузере и подставляются в заказ.</p></section>
<section class="rows"><article><h2>Получатель</h2><form id="profile"><label>Имя<input name="name" autocomplete="name"></label><label>Телефон<input name="phone" type="tel" autocomplete="tel"></label><label>Город и адрес<input name="address" autocomplete="street-address"></label><button class="btn">Сохранить</button><p class="saved" role="status"></p></form></article>
<article><h2>Мои заказы</h2><div id="orders"></div></article></section>''')
