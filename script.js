const modal=document.getElementById('modal'),content=document.getElementById('demo-content');
const demos={
business:{tag:'BUSINESS CARD WEBSITE',title:'Ваше имя.<br><em>Ваше дело.</em>',sub:'Персональный сайт специалиста: опыт, услуги, преимущества и простой способ записаться или задать вопрос.',nav:['О специалисте','Услуги','Отзывы','Контакты'],cards:[['Знакомство','Кто вы, чем занимаетесь и кому помогаете.'],['Услуги','Понятное описание предложений и форматов работы.'],['Доверие','Отзывы, примеры и ответы на частые вопросы.']]},
corporate:{tag:'CORPORATE WEBSITE',title:'Команда, которой<br><em>доверяют.</em>',sub:'Сайт компании с направлениями работы, преимуществами, командой и проектами — всё в единой системе.',nav:['Компания','Услуги','Проекты','Контакты'],cards:[['О компании','История, подход и ценности бизнеса.'],['Направления','Структурированная презентация услуг.'],['Результаты','Кейсы, отзывы и понятный следующий шаг.']]},
shop:{tag:'ONLINE STORE',title:'Покупать удобно.<br><em>Выбирать просто.</em>',sub:'Концепция интернет-магазина с каталогом, карточками товаров, фильтрами и сценарием оформления заказа.',nav:['Каталог','Новинки','Доставка','Корзина'],cards:[['Каталог','Категории товаров и удобная навигация.'],['Карточка товара','Фотографии, описание и характеристики.'],['Оформление','Понятный путь от выбора до заказа.']]},
landing:{tag:'LANDING PAGE',title:'Сильное предложение.<br><em>Ясное действие.</em>',sub:'Посадочная страница для отдельной услуги или продукта: аргументы, преимущества, ответы на вопросы и форма обращения.',nav:['Преимущества','Как это работает','Отзывы','Заявка'],cards:[['Первый экран','Чётко объясняет предложение и пользу.'],['Аргументы','Показывает выгоды и снимает сомнения.'],['Обращение','Помогает быстро оставить заявку.']]},
portfolio:{tag:'CREATIVE PORTFOLIO',title:'Работы, которые<br><em>говорят за вас.</em>',sub:'Портфолио с тематическими категориями, описанием задач и визуальной подачей проектов.',nav:['Работы','Обо мне','Навыки','Контакты'],cards:[['Галерея','Работы сгруппированы по направлениям.'],['Описание','Задачи, решения и особенности каждого проекта.'],['Контакт','Удобный способ обсудить сотрудничество.']]},
custom:{tag:'CUSTOM DIGITAL PROJECT',title:'Решение под<br><em>вашу задачу.</em>',sub:'Индивидуальный цифровой продукт, в котором структура и функции подбираются под конкретный процесс.',nav:['Задача','Решение','Этапы','Обсудить'],cards:[['Погружение','Уточняем цели, аудиторию и требования.'],['Планирование','Согласуем структуру и функциональность.'],['Запуск','Тестируем результат и готовим публикацию.']]}
};
const names={business:'Сайт-визитка',corporate:'Корпоративный сайт',shop:'Интернет-магазин',landing:'Продающий лендинг',portfolio:'Портфолио',custom:'Индивидуальный проект'};
let activeService='Общий запрос';
function openModal(){modal.classList.add('open');modal.setAttribute('aria-hidden','false');document.body.style.overflow='hidden';}
function closeDemo(){modal.classList.remove('open');modal.setAttribute('aria-hidden','true');document.body.style.overflow='';}
function formMarkup(){return `<form class="request-form" id="requestForm">
<div class="form-heading"><span class="eyebrow">CREATE-API · PROJECT REQUEST</span><h3>Обсудим ваш проект</h3><p>Оставьте контакт — мы сможем уточнить задачу и обсудить дальнейшие шаги.</p></div>
<input type="hidden" name="service" value="${activeService}">
<label for="clientName">Ваше имя</label><input id="clientName" name="name" autocomplete="name" placeholder="Как к вам обращаться?" required>
<label for="contactMethod">Удобный способ связи</label><select id="contactMethod" name="method" required><option value="telegram">Telegram</option><option value="whatsapp">WhatsApp</option><option value="phone">Телефонный звонок</option></select>
<label for="contactValue" id="contactLabel">Ваш Telegram @username</label><input id="contactValue" name="contact" placeholder="@username" autocomplete="off" required>
<label for="comment">Комментарий к проекту</label><textarea id="comment" name="comment" rows="4" placeholder="Что нужно создать? Какие функции важны?"></textarea>
<button class="demo-cta form-submit" type="submit">Подготовить заявку ↗</button>
<p class="form-status" id="formStatus" role="status">Форма пока работает в демонстрационном режиме: данные не отправляются и не сохраняются.</p></form>`;}
function wireForm(){
 const method=document.getElementById('contactMethod'),field=document.getElementById('contactValue'),label=document.getElementById('contactLabel');
 const update=()=>{if(method.value==='telegram'){label.textContent='Ваш Telegram @username';field.placeholder='@username';field.type='text';field.inputMode='text';}else if(method.value==='whatsapp'){label.textContent='Номер WhatsApp с кодом страны';field.placeholder='+31 6 12345678';field.type='tel';field.inputMode='tel';}else{label.textContent='Ваш номер телефона';field.placeholder='+31 6 12345678';field.type='tel';field.inputMode='tel';}};
 method.addEventListener('change',update);update();
 document.getElementById('requestForm').addEventListener('submit',e=>{
  e.preventDefault();const v=field.value.trim();
  if(method.value==='telegram'&&!/^@?[A-Za-z0-9_]{5,32}$/.test(v)){field.setCustomValidity('Введите корректный Telegram username');field.reportValidity();field.setCustomValidity('');return;}
  const status=document.getElementById('formStatus');
  status.textContent='Форма заполнена. Для реальной доставки заявки нужно подключить защищённый серверный обработчик и Telegram-бота.';
  status.classList.add('is-ready');
 });
}
function showRequest(service){activeService=service||'Общий запрос';document.getElementById('demo-tag').textContent='ЗАЯВКА · '+activeService.toUpperCase();content.innerHTML=formMarkup();wireForm();openModal();}
function openDemo(key){
 const d=demos[key];activeService=names[key];document.getElementById('demo-tag').textContent='LIVE PREVIEW';
 content.innerHTML=`<div class="demo-nav">${d.nav.map(x=>`<span>${x}</span>`).join('')}</div><section class="demo-hero"><span class="eyebrow">${d.tag}</span><h2>${d.title}</h2><p>${d.sub}</p><button class="demo-cta" id="demoAction">Обсудить такой сайт ↗</button></section><div class="demo-features">${d.cards.map((c,i)=>`<div class="demo-feature"><b>0${i+1} / ${c[0]}</b><span>${c[1]}</span></div>`).join('')}</div><p class="demo-note">Структура и содержание адаптируются под ваш бизнес, аудиторию и задачи.</p>`;
 openModal();document.getElementById('demoAction').addEventListener('click',()=>showRequest(activeService));
}
document.querySelectorAll('[data-demo]').forEach(b=>b.addEventListener('click',()=>openDemo(b.dataset.demo)));
document.getElementById('close').addEventListener('click',closeDemo);
document.getElementById('back').addEventListener('click',closeDemo);
document.querySelector('.modal-backdrop').addEventListener('click',closeDemo);
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeDemo();});
document.getElementById('contactOpen').addEventListener('click',()=>showRequest('Общий запрос'));
let lang='ru';
document.getElementById('lang').addEventListener('click',()=>{
 lang=lang==='ru'?'en':'ru';document.documentElement.lang=lang;document.getElementById('lang').textContent=lang==='ru'?'EN':'RU';
 document.querySelectorAll('[data-ru]').forEach(el=>{if(el.dataset[lang])el.innerHTML=el.dataset[lang];});
});
