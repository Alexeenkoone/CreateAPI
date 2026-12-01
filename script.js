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
function renderProject(d,service){activeService=service||d.name;document.getElementById('demo-tag').textContent=d.tag;
 content.innerHTML=`<div class="mini-site"><div class="demo-nav">${d.nav.map(x=>`<span>${x}</span>`).join('')}</div><section class="demo-hero"><span class="eyebrow">${d.tag}</span><h2>${d.title}</h2><p>${d.sub}</p><button class="demo-cta" id="demoAction">Обсудить такой сайт ↗</button></section><div class="mini-intro"><span class="eyebrow">СТРУКТУРА ПРОЕКТА</span><h3>Всё важное — в правильной последовательности</h3><p>Каждый раздел отвечает на вопрос посетителя и помогает ему перейти к следующему шагу.</p></div><div class="demo-features">${d.cards.map((c,i)=>`<div class="demo-feature"><b>0${i+1} / ${c[0]}</b><span>${c[1]}</span></div>`).join('')}</div><section class="mini-benefits"><div><b>Адаптивная подача</b><span>Интерфейс рассчитан на смартфоны, планшеты и большие экраны.</span></div><div><b>Продуманная структура</b><span>Содержание и навигация подстраиваются под аудиторию и задачу.</span></div><div><b>Путь к обращению</b><span>Посетитель видит понятный следующий шаг и удобный способ связаться.</span></div></section><p class="demo-note">Это авторская концепция студии. Финальный дизайн, тексты и функциональность формируются под ваш проект.</p><button class="demo-cta mini-bottom-cta" id="demoActionBottom">Заказать похожий сайт ↗</button></section>`;
 openModal();document.getElementById('demoAction').addEventListener('click',()=>showRequest(activeService));document.getElementById('demoActionBottom').addEventListener('click',()=>showRequest(activeService));
}
function openService(key){const d=services[key];if(d)renderProject(d,d.name);}
function openProject(key){const d=projects[key];if(d)renderProject(d,d.name);}
document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>openService(b.dataset.demo)));
document.querySelectorAll('[data-project]').forEach(b=>b.addEventListener('click',()=>openProject(b.dataset.project)));
document.getElementById('close').addEventListener('click',closeDemo);
document.getElementById('back').addEventListener('click',closeDemo);
document.querySelector('.modal-backdrop').addEventListener('click',closeDemo);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDemo();});
document.getElementById('contactOpen').addEventListener('click',()=>showRequest('Общий запрос'));
