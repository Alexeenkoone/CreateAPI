const modal=document.getElementById('modal'),content=document.getElementById('demo-content');
const services={
business:{name:'Сайт-визитка специалиста',tag:'PERSONAL BRAND',title:'Покажите ценность.<br><em>Станьте заметнее.</em>',sub:'Персональный сайт, который за несколько секунд объясняет, кто вы, с какими задачами помогаете и как начать сотрудничество.',nav:['О специалисте','Услуги','Подход','Контакты'],cards:[['Первое впечатление','Позиционирование, специализация и сильное предложение без лишних слов.'],['Услуги и формат','Понятные направления работы, этапы, стоимость или варианты сотрудничества.'],['Доверие и контакт','Опыт, подтверждённые результаты, ответы на вопросы и удобная связь.']]},
corporate:{name:'Корпоративный сайт',tag:'CORPORATE WEBSITE',title:'Сильная команда.<br><em>Единый цифровой образ.</em>',sub:'Корпоративный сайт для компании, которой важно ясно представить направление работы, компетенции, команду и решения для клиентов.',nav:['Компания','Направления','Проекты','Связаться'],cards:[['О компании','История, миссия, принципы работы и факты, которые помогают понять масштаб.'],['Продукты и услуги','Логичная структура направлений с отдельными страницами и понятными преимуществами.'],['Партнёрство','Проекты, команда, ответы на вопросы и сценарии обращения для разных клиентов.']]},
shop:{name:'Интернет-магазин',tag:'ONLINE COMMERCE',title:'Выбор без сложностей.<br><em>Покупка в пару шагов.</em>',sub:'Магазин с продуманной категоризацией, информативными карточками, фильтрами и понятным сценарием оформления заказа.',nav:['Каталог','Коллекции','Доставка','Корзина'],cards:[['Каталог и поиск','Категории, фильтры и поиск помогают быстро находить нужные товары.'],['Карточка товара','Фотографии, описание, характеристики, наличие и сопутствующие предложения.'],['Путь к покупке','Корзина, контактные данные, доставка и подтверждение заказа.']]},
landing:{name:'Продающий лендинг',tag:'PRODUCT LANDING',title:'Одно предложение.<br><em>Чёткий следующий шаг.</em>',sub:'Посадочная страница для продукта, услуги или рекламной кампании. Выстраиваем последовательность аргументов от интереса до обращения.',nav:['Предложение','Преимущества','Как работает','Заявка'],cards:[['Сильный первый экран','Для кого продукт, какую задачу решает и что сделать дальше.'],['Аргументы и выгоды','Особенности, сценарии использования, ответы на сомнения и социальные доказательства.'],['Конверсионный сценарий','Заметные точки контакта и короткая форма без лишних полей.']]},
technology:{name:'Сайт технологического бизнеса',tag:'TECH & DIGITAL',title:'Сложная технология.<br><em>Понятная ценность.</em>',sub:'Сайт для IT-компании, SaaS-платформы или цифрового продукта: объясняем принцип работы, сценарии применения и пользу для бизнеса.',nav:['Продукт','Возможности','Интеграции','Запросить доступ'],cards:[['Объяснение продукта','Переводим технические возможности на язык задач и результатов пользователя.'],['Сценарии применения','Показываем рабочие процессы, роли, интеграции и варианты внедрения.'],['Доверие к технологии','Архитектура информации, безопасность, документация и контакт команды.']]},
custom:{name:'Индивидуальный цифровой проект',tag:'CUSTOM DIGITAL',title:'Нестандартная задача.<br><em>Продуманное решение.</em>',sub:'Проектируем цифровой продукт под конкретный процесс: от интерактивного сервиса и личного кабинета до специального интерфейса.',nav:['Задача','Архитектура','Функции','Обсудить'],cards:[['Погружение','Разбираем аудиторию, цели, ограничения и текущий процесс.'],['Структура и прототип','Определяем пользовательские сценарии, экраны, данные и интеграции.'],['Разработка и развитие','Проверяем ключевые сценарии, готовим запуск и планируем развитие.']]}
};
const projects={
expert:{...services.business,name:'Личный бренд эксперта'},
company:{...services.corporate,name:'Корпоративная платформа'},
commerce:{...services.shop,name:'Онлайн-магазин'},
launch:{...services.landing,name:'Продуктовый лендинг'},
tech:{...services.technology,name:'Технологический бизнес'},
custom:{...services.custom,name:'Индивидуальный цифровой проект'}
};
let activeService='Общий запрос';
function openModal(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeDemo(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function formMarkup(){return `<form class="request-form" id="requestForm" novalidate>
<div class="form-heading"><span class="eyebrow">CREATE-API · PROJECT REQUEST</span><h3>Обсудим ваш проект</h3><p>Расскажите, как с вами связаться и что нужно создать. Сейчас форма подготовит заявку на экране, но не отправит её — для доставки требуется подключить защищённый сервер.</p></div>
<input type="hidden" name="service" value="${activeService}">
<label for="clientName">Ваше имя</label><input id="clientName" name="name" autocomplete="name" placeholder="Как к вам обращаться?" maxlength="100" required>
<label for="contactMethod">Удобный способ связи</label><select id="contactMethod" name="method" required><option value="telegram">Telegram</option><option value="whatsapp">WhatsApp</option><option value="phone">Телефонный звонок</option></select>
<label for="contactValue" id="contactLabel">Ваш Telegram @username</label><input id="contactValue" name="contact" placeholder="@username" autocomplete="off" required maxlength="100">
<label for="comment">Комментарий к проекту</label><textarea id="comment" name="comment" rows="4" maxlength="2000" placeholder="Что нужно создать? Какие функции важны?"></textarea>
<button class="demo-cta form-submit" type="submit">Подготовить заявку ↗</button>
<p class="form-status" id="formStatus" role="status">Данные останутся в этом окне и не отправляются на сервер.</p></form>`;}
function wireForm(){
 const method=document.getElementById('contactMethod'),field=document.getElementById('contactValue'),label=document.getElementById('contactLabel');
 const update=()=>{field.setCustomValidity('');if(method.value==='telegram'){label.textContent='Ваш Telegram @username';field.placeholder='@username';field.type='text';}else if(method.value==='whatsapp'){label.textContent='Номер WhatsApp с кодом страны';field.placeholder='+31 6 12345678';field.type='tel';}else{label.textContent='Номер для телефонного звонка';field.placeholder='+31 6 12345678';field.type='tel';}};
 method.addEventListener('change',update);update();
 document.getElementById('requestForm').addEventListener('submit',e=>{
  e.preventDefault();const form=e.currentTarget, v=field.value.trim(), name=form.elements.name.value.trim();
  if(!name){form.elements.name.setCustomValidity('Укажите имя');form.elements.name.reportValidity();form.elements.name.setCustomValidity('');return;}
  if(method.value==='telegram'&&!/^@?[A-Za-z0-9_]{5,32}$/.test(v)){field.setCustomValidity('Введите Telegram username в формате @username');field.reportValidity();field.setCustomValidity('');return;}
  if(method.value!=='telegram'&&v.replace(/[+()\s.-]/g,'').length<7){field.setCustomValidity('Укажите номер с кодом страны');field.reportValidity();field.setCustomValidity('');return;}
  const status=document.getElementById('formStatus');
  status.textContent='Заявка заполнена и готова к передаче. Отправка пока не подключена: сайт не передавал ваши данные.';
  status.classList.add('is-ready');
 });
}
function showRequest(service){activeService=service||'Общий запрос';document.getElementById('demo-tag').textContent='ЗАЯВКА · '+activeService.toUpperCase();content.innerHTML=formMarkup();wireForm();openModal();}
const showcaseContent={
expert:{kicker:'PERSONAL BRAND / ПОРТФОЛИО ЭКСПЕРТА',headline:'Мария Волкова',subhead:'Карьерный консультант и наставник',intro:'Помогаю специалистам находить сильные стороны, уверенно проходить собеседования и строить карьеру осознанно.',stats:[['8 лет','практики'],['320+','консультаций'],['4.9/5','оценка клиентов']],section:'Экспертиза и услуги',items:[['Карьерная стратегия','План развития с конкретными шагами и измеримыми целями.'],['Подготовка к интервью','Репетиция собеседования, разбор ответов и обратная связь.'],['Профессиональное резюме','Структура и формулировки, которые раскрывают ваш опыт.']],closing:'Ваш следующий карьерный шаг начинается с разговора.'},
company:{kicker:'CORPORATE / NORTHLINE STUDIO',headline:'Создаём пространства, в которых хочется жить',subhead:'Архитектурное бюро полного цикла',intro:'Проектируем частные и общественные пространства — от первой идеи до авторского сопровождения реализации.',stats:[['12 лет','на рынке'],['86','проектов'],['6','городов']],section:'Направления работы',items:[['Архитектура','Концепция, проектирование и рабочая документация.'],['Интерьеры','Функциональные пространства с вниманием к деталям.'],['Сопровождение','Контроль реализации и взаимодействие с подрядчиками.']],closing:'Обсудим пространство, которое вам нужно.'},
commerce:{kicker:'ONLINE STORE / OBJECTS FOR HOME',headline:'Вещи, которые создают атмосферу',subhead:'Предметы для дома и повседневных ритуалов',intro:'Подборка лаконичных предметов с выразительной формой, натуральными материалами и продуманной функциональностью.',stats:[['24–48 ч','отправка'],['30 дней','на возврат'],['Бесплатно','от 8 000 ₽']],section:'Популярные товары',items:[['Керамическая ваза «Линия»','2 900 ₽ · Матовая глазурь, ручная работа.'],['Настольная лампа «Сфера»','7 500 ₽ · Тёплый свет и металлическое основание.'],['Плед «Север»','5 200 ₽ · Натуральная шерсть, мягкая фактура.']],closing:'Выберите предмет, который станет частью вашего дома.'},
launch:{kicker:'PRODUCT LANDING / FLOW',headline:'Больше порядка. Меньше рутины.',subhead:'Flow — пространство для управления задачами команды',intro:'Соберите проекты, сроки и обсуждения в одном месте. Команда видит приоритеты и понимает, что делать дальше.',stats:[['−30%','времени на координацию'],['1 экран','все приоритеты'],['14 дней','пробный период']],section:'Всё для ясной работы',items:[['Планирование','Задачи, сроки и ответственные в единой системе.'],['Командная работа','Комментарии, файлы и решения рядом с задачей.'],['Прозрачный прогресс','Статусы и обзор загрузки без лишних таблиц.']],closing:'Освободите время для работы, которая двигает бизнес.'},
tech:{kicker:'TECH PLATFORM / DATAWISE',headline:'Данные, на которые можно опереться',subhead:'Аналитическая платформа для растущего бизнеса',intro:'Объединяйте показатели из разных источников, замечайте изменения и принимайте решения на основе общей картины.',stats:[['20+','источников данных'],['Реальное время','обновление'],['Единый экран','аналитика']],section:'Инструменты платформы',items:[['Дашборды','Ключевые показатели в удобных визуальных отчётах.'],['Интеграции','Подключение CRM, рекламы и внутренних систем.'],['Доступы команды','Роли, права и единая версия данных.']],closing:'Посмотрите, что происходит в бизнесе — без догадок.'},
custom:{kicker:'CUSTOM DIGITAL / SMART SERVICE',headline:'Сервис, который упрощает каждый шаг',subhead:'Цифровая запись и личный кабинет клиента',intro:'Клиент выбирает услугу и время, получает подтверждение и управляет записями в личном кабинете. Команда видит расписание и обращения.',stats:[['24/7','онлайн-запись'],['2 минуты','до бронирования'],['Единый экран','для команды']],section:'Как устроен сервис',items:[['Выбор услуги','Понятное описание, стоимость и свободные интервалы.'],['Личный кабинет','История записей, перенос и отмена по правилам.'],['Панель специалиста','Расписание, карточки клиентов и уведомления.']],closing:'Опишите процесс — спроектируем решение под него.'}
};
function renderProject(d,service,key){
 activeService=service||d.name;
 const previewKey=({business:'expert',corporate:'company',shop:'commerce',landing:'launch',technology:'tech'})[key]||key;
 const s=showcaseContent[previewKey]||showcaseContent.custom;
 document.getElementById('demo-tag').textContent=d.tag;
 const isShop=previewKey==='commerce';
 content.innerHTML=`<div class="mini-site showcase-site">
 <header class="showcase-nav"><strong>${previewKey==='company'?'NORTHLINE':previewKey==='commerce'?'FORMA':previewKey==='launch'?'FLOW':previewKey==='tech'?'DATAWISE':previewKey==='custom'?'SMART SERVICE':'MARIA VOLKOVA'}</strong><nav>${['Главная','Возможности','О проекте','Контакты'].map((x,i)=>`<a href="#showcase-${i}">${x}</a>`).join('')}</nav><span class="showcase-mark">✦</span></header>
 <section class="showcase-hero" id="showcase-0"><div class="showcase-copy"><span class="showcase-kicker">${s.kicker}</span><h2>${s.headline}</h2><h3>${s.subhead}</h3><p>${s.intro}</p><button class="demo-cta" id="demoAction">Обсудить такой сайт ↗</button></div><div class="showcase-art showcase-art-${previewKey}"><span>${previewKey==='commerce'?'FORMA':previewKey==='tech'?'DATA':previewKey==='launch'?'FLOW':previewKey==='company'?'NORTH':previewKey==='custom'?'SMART':'MV'}</span><i></i><b></b></div></section>
 <div class="showcase-stats">${s.stats.map(x=>`<div><b>${x[0]}</b><span>${x[1]}</span></div>`).join('')}</div>
 <section class="showcase-section" id="showcase-1"><span class="showcase-kicker">WHAT YOU GET</span><h3>${s.section}</h3><div class="showcase-items">${s.items.map((x,i)=>`<article><span>0${i+1}</span><b>${x[0]}</b><p>${x[1]}</p>${isShop&&i===0?'<button type="button" class="showcase-small-action" data-cart="1">Добавить в корзину</button>':''}</article>`).join('')}</div><p class="showcase-interaction" id="showcaseFeedback" aria-live="polite">${isShop?'Нажмите «Добавить в корзину», чтобы проверить действие карточки товара.':'Структура и содержание адаптируются под задачи вашего бизнеса.'}</p></section>
 <section class="showcase-bottom" id="showcase-2"><div><span class="showcase-kicker">LET’S WORK TOGETHER</span><h3>${s.closing}</h3><p>Это авторская концепция Create-API. Состав, визуальный стиль и функции финального сайта согласуем под ваш бизнес.</p></div><button class="demo-cta" id="demoActionBottom">Заказать похожий сайт ↗</button></section>
 </div>`;
 openModal();
 document.querySelector('.modal-panel').scrollTop=0;
 document.getElementById('demoAction').addEventListener('click',()=>showRequest(activeService));
 document.getElementById('demoActionBottom').addEventListener('click',()=>showRequest(activeService));
 const cart=content.querySelector('[data-cart]');
 if(cart)cart.addEventListener('click',()=>{const f=document.getElementById('showcaseFeedback');f.textContent='Товар добавлен в корзину концептуального магазина. Для реального магазина подключим каталог, оплату и доставку.';cart.textContent='Добавлено ✓';cart.disabled=true;});
 content.querySelectorAll('.showcase-nav a').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();const target=content.querySelector(a.getAttribute('href'));if(target)target.scrollIntoView({behavior:'smooth',block:'start'});}));
}

function openService(key){const d=services[key];if(d)renderProject(d,d.name,key);}
function openProject(key){const d=projects[key];if(d)renderProject(d,d.name,key);}
document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>openService(b.dataset.demo)));
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.project)));
document.getElementById('close').addEventListener('click',closeDemo);
document.getElementById('back').addEventListener('click',closeDemo);
document.querySelector('.modal-backdrop').addEventListener('click',closeDemo);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDemo();});
document.getElementById('contactOpen').addEventListener('click',()=>showRequest('Общий запрос'));
