"""Собирает HTML-страницы: python3 build.py"""
S='https://ramiestudio.ru'; T='https://static.tildacdn.com/'
LOGO=T+'tild6162-3637-4231-b933-356236303564/noroot.png'
P=[('Дюна','кольцо','9 500','stor6665-3763-4232-a437-313439383136/9d342225fd5afbb26c6a6e17660b1d75.jpg','753675047852-dyuna'),
('Связь (большое)','','25 000','stor3664-6562-4533-a338-313163396163/d79d20680ad63124916bb3b4dbf1ba50.jpg','580958410033-svyaz-bolshoe'),
('Морская ракушка','','8 900','stor3138-3034-4261-b336-393139643838/de77ab9ca71cf312c0abcd375a45ffab.jpg','302638647422-morskaya-rakushka'),
('Волна','','7 500','stor6564-3363-4135-a161-393761666236/5027574a7822be12221f2f63396d8ddb.jpg','482600790912-volna'),
('Кафф-кольцо','кольцо','7 000','stor6566-3438-4536-b265-353864306130/63e14a8b06118eddc56c54fefafbe945.jpg','208391152853-kaff-koltso')]
NAV=[('catalog','Каталог'),('about','О бренде'),('workshop','Мастерская'),('info','Информация')]
def card(i,p):
    n,c,price,img,slug=p
    return f'''<a class="card" data-cat="{c}" href="{S}/catalog/tproduct/741562656-{slug}" target="_blank" rel="noopener">
<figure><img src="{T+img}" alt="{n}" loading="lazy"></figure><span class="no">находка № {i:02}</span><h3>{n}</h3><p>{price} ₽</p></a>'''
CARDS=''.join(card(i,p) for i,p in enumerate(P,1))
def page(name,title,body,cls=''):
    links=''.join(f'<a href="{k}.html"{" aria-current=page" if k==name else ""}>{v}</a>' for k,v in NAV)
    logo=f'<a class="logo" href="index.html"><img src="{LOGO}" alt="RåMИ" onerror="this.parentNode.textContent=\'RåMИ\'"></a>'
    html=f'''<!doctype html><html lang="ru"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title>{title}</title>
<link rel="icon" href="assets/favicon.svg" type="image/svg+xml"><link rel="icon" href="assets/favicon-32.png" sizes="32x32"><link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;1,300&family=Manrope:wght@300;400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css?v=2"></head><body class="{cls}">
<header>{logo}<button class="burger" aria-expanded="false">меню</button><nav>{links}</nav></header>
<main>{body}</main>
<footer><p class="big">RåMИ</p><p>Бренд аутентичных украшений</p>
<div class="cols"><nav>{links}</nav>
<div><a href="https://wa.me/79283249180">WhatsApp</a><a href="https://t.me/Cherrisphoto">Telegram</a><a href="https://www.instagram.com/my.ramiestudio">Instagram</a></div>
<div><a href="tel:+79283249180">+7 928 324-91-80</a><a href="mailto:ramiestudio@mail.ru">ramiestudio@mail.ru</a><a href="{S}/info">Политика и оферта</a></div></div>
<small>ИП Черкасова К. С. · Черновик нового дизайна</small></footer>
<script src="script.js?v=2"></script></body></html>'''
    open(name+'.html','w').write(html)

page('index','RåMИ — аутентичные украшения',f'''
<section class="hero"><div class="media"><video autoplay muted loop playsinline poster="assets/hero-poster.jpg"><source src="assets/hero.mp4" type="video/mp4"></video></div>
<div class="copy"><p class="eyebrow">ручная работа · Пятигорск</p><h1>Украшения,<br><em>будто найденные</em><br>во времени</h1>
<a class="btn" href="catalog.html">Смотреть находки</a></div></section>

<section class="manifest reveal"><p>Наскальные рисунки, окаменелости, этнические знаки. Неидеальные формы, в каждой из которых есть свой смысл.</p></section>

<section class="dig"><div class="stage"><img src="assets/key.jpg" alt="Серебряный ключ с цветком на фоне мака"><canvas aria-hidden="true"></canvas></div>
<div class="text reveal"><p class="eyebrow">раскопки</p><h2>Проведите<br>и найдите</h2><p>Сотрите слой времени курсором или пальцем: под ним скрыто украшение.</p><button class="link" id="clear">Показать сразу</button></div></section>

<section class="pin"><div class="sticky"><div class="head"><h2>Коллекция находок</h2><a class="link" href="catalog.html">весь каталог</a></div><div class="track">{CARDS}</div></div></section>

<section class="split"><figure class="reveal"><img src="assets/butterfly.jpg" alt="Коллаж: бабочка и подвески с изображением глаза" loading="lazy"></figure>
<div class="reveal"><p class="eyebrow">о бренде</p><h2>Личная история<br>в металле</h2><p>RåMИ основала Кристина. Она оставила работу фотографа и открыла мастерскую, чтобы передавать через украшения чувства, любовь и энергию.</p><a class="btn" href="about.html">Читать дальше</a></div></section>

<section class="shop"><div class="head reveal"><p class="eyebrow">мастерская</p><h2>Где рождаются вещи</h2></div>
<div class="marquee"><div>{''.join(f'<img src="{s}" alt="" loading="lazy">' for s in ['assets/hands.jpg',T+P[0][3],'assets/amulets.jpg',T+P[2][3],T+P[3][3],T+P[4][3]]*2)}</div></div>
<a class="btn" href="workshop.html">Прийти в мастерскую</a></section>''','home')

page('catalog','Каталог — RåMИ',f'''<section class="title"><p class="eyebrow">каталог</p><h1>Находки</h1>
<div class="filters"><button class="on" data-f="">Все</button><button data-f="кольцо">Кольца</button><a href="{S}/catalog">Подвески и серьги на текущем сайте ↗</a></div></section>
<section class="grid">{CARDS}</section>
<p class="note">Чего нет в наличии, можно изготовить на заказ, это примерно 3–5 недель.</p>''')

page('about','О бренде — RåMИ','''<section class="title"><p class="eyebrow">о бренде</p><h1>RåMИ</h1></section>
<section class="split"><figure class="reveal"><img src="assets/butterfly.jpg" alt="Коллаж: бабочка и подвески"></figure><div class="reveal"><h2>Кристина</h2>
<p>В 2023 году я оставила работу фотографа и открыла мастерскую. Ремеслу училась сама: смотрела, как работают местные ювелиры, разбирала уроки и пробовала.</p>
<p>Ювелирное дело пришло ко мне вместе с духовным поиском. Каждое украшение отражает главу моей жизни.</p></div></section>
<section class="manifest reveal"><p>Не вещь в один клик с маркетплейса, а предмет с характером и своей историей.</p></section>
<section class="split flip"><figure class="reveal"><img src="assets/key.jpg" alt="Коллаж: ключ и мак" loading="lazy"></figure><div class="reveal"><h2>Откуда смыслы</h2>
<p>Этнические мотивы, наскальные рисунки, окаменелости. Несовершенные формы, линии и символы, в которые вложено значение.</p><p>Рами — это травянистое растение из Восточной Азии. Его имя стало именем бренда.</p><a class="btn" href="catalog.html">В каталог</a></div></section>''')

page('workshop','Мастерская — RåMИ','''<section class="title"><p class="eyebrow">Пятигорск</p><h1>Мастерская</h1></section>
<section class="photos"><div class="ph">Фото мастерской 1</div><div class="ph">Фото мастерской 2</div><div class="ph">Фото мастерской 3</div></section>
<section class="split"><figure class="reveal"><img src="assets/hands.jpg" alt="Руки в серебряных кольцах"></figure><div class="reveal"><h2>Приходите примерить</h2>
<p>Можно выбрать украшение из наличия или забрать заказ. О визите договоритесь заранее.</p>
<p>ул. Гоголя, 1, бывшая гостиница «Эрмитаж», кабинет 211: от входа налево и до конца коридора.</p><a class="btn" href="https://wa.me/79283249180">Договориться о визите</a></div></section>''')

page('info','Информация и контакты — RåMИ',f'''<section class="title"><p class="eyebrow">информация</p><h1>Как заказать</h1></section>
<section class="rows"><article><h2>Оплата</h2><p>Банковская карта, ЮMoney или телефон через ЮKassa, а также частями от Т-Банка.</p></article>
<article><h2>Доставка</h2><p>Отправляем после оплаты Почтой России, 1 классом. Срок и стоимость зависят от региона и веса, трек-номер придёт на почту.</p></article>
<article><h2>Самовывоз</h2><p>Из мастерской в Пятигорске по договорённости.</p></article>
<article><h2>Связаться</h2><p><a href="https://wa.me/79283249180">WhatsApp</a> · <a href="https://t.me/Cherrisphoto">Telegram</a> · <a href="mailto:ramiestudio@mail.ru">ramiestudio@mail.ru</a></p></article></section>''')
