/* Кликабельная карта сайта. Адреса после # соответствуют вкладке «Карта сайта». */
const pages = [
  {path:'/perevozki/', title:'Перевозки', intro:'Выберите тип перевозки или расскажите о грузе. Мы проверим маршрут, условия и подготовим предложение.', children:['/perevozki/po-rossii/','/perevozki/spb-i-oblast/','/perevozki/mezhdunarodnye/','/perevozki/negabaritnye/','/perevozki/sbornye/','/perevozki/gruzy/']},
  {path:'/perevozki/po-rossii/', parent:'/perevozki/', title:'Автомобильные перевозки грузов по России', intro:'Организуем доставку по маршруту, который подходит вашему грузу и срокам. Работаем с разовыми отправками и задачами, где нужны дополнительные условия погрузки, оформления или страхования.', detail:'Для расчёта сообщите пункт отправления и доставки, тип груза, вес и габариты, дату готовности, способ погрузки и разгрузки.'},
  {path:'/perevozki/spb-i-oblast/', parent:'/perevozki/', title:'Грузоперевозки по Санкт-Петербургу и Ленинградской области', intro:'Организуем доставку груза по городу и области. Для расчёта сообщите адреса, параметры груза, желаемое время подачи и условия погрузки.', detail:'Подберём транспорт и согласуем стоимость до рейса.'},
  {path:'/perevozki/mezhdunarodnye/', parent:'/perevozki/', title:'Международные перевозки под ваш маршрут', intro:'Расскажите, откуда и куда нужно доставить груз. Мы проверим возможность перевозки по выбранному направлению, требования к отправлению и комплекту документов, затем предложим условия.', detail:'Географию и сроки конкретного рейса подтверждаем после изучения заявки.'},
  {path:'/perevozki/negabaritnye/', parent:'/perevozki/', title:'Перевозка негабаритных и тяжеловесных грузов', intro:'Поможем спланировать перевозку оборудования, конструкций и других грузов, которым нужен отдельный подбор транспорта и маршрута.', detail:'Для расчёта подготовьте чертёж или фото груза, длину, ширину, высоту и массу, адреса, точки крепления и условия погрузки. Сроки и необходимость разрешений определяются после проверки маршрута.'},
  {path:'/perevozki/sbornye/', parent:'/perevozki/', title:'Доставка сборных грузов', intro:'Когда для отправления не нужен отдельный автомобиль, можно обсудить перевозку в составе сборного груза.', detail:'Сообщите маршрут, вес, габариты и дату готовности партии. Проверим возможность консолидации и согласуем условия.'},
  {path:'/perevozki/gruzy/', parent:'/perevozki/', title:'Перевозки по видам груза', intro:'Характеристики груза влияют на выбор транспорта, крепления, маршрута и условия погрузки.', children:['/perevozki/gruzy/oborudovanie/','/perevozki/gruzy/metall/','/perevozki/gruzy/stroymaterialy/']},
  {path:'/perevozki/gruzy/oborudovanie/', parent:'/perevozki/gruzy/', title:'Перевозка оборудования', intro:'Для подбора транспорта важны масса, габариты, упаковка, точки крепления и условия погрузки.', detail:'Пришлите спецификацию или фото оборудования — проверим маршрут и предложим способ доставки.'},
  {path:'/perevozki/gruzy/metall/', parent:'/perevozki/gruzy/', title:'Перевозка металла', intro:'Организуем перевозку металлопроката и других металлических грузов после проверки длины, массы, упаковки и способа крепления.', detail:'Условия рейса и тип транспорта согласуем по заявке.'},
  {path:'/perevozki/gruzy/stroymaterialy/', parent:'/perevozki/gruzy/', title:'Перевозка строительных материалов', intro:'Укажите вид материалов, объём, вес, адреса и особенности разгрузки.', detail:'Подберём транспорт и согласуем время подачи, маршрут и стоимость.'},
  {path:'/napravleniya/', title:'Маршруты перевозок БТК', intro:'Работаем с отправлениями из Санкт-Петербурга, Москвы и других регионов. Выберите исходный город или отправьте маршрут на расчёт.', children:['/napravleniya/iz-sankt-peterburga/','/napravleniya/iz-moskvy/','/napravleniya/regiony/']},
  {path:'/napravleniya/iz-sankt-peterburga/', parent:'/napravleniya/', title:'Перевозки из Санкт-Петербурга по России', intro:'Отправьте адрес погрузки, город доставки и параметры груза. Мы проверим маршрут и предложим вариант перевозки.', detail:'Для адресной доставки и дополнительных работ согласуем условия отдельно.'},
  {path:'/napravleniya/iz-moskvy/', parent:'/napravleniya/', title:'Перевозки из Москвы по России', intro:'Организуем перевозку из Москвы по согласованным направлениям. Стоимость зависит от маршрута, параметров груза и требований к транспорту.', detail:'Пришлите исходные данные, чтобы получить расчёт.'},
  {path:'/napravleniya/regiony/', parent:'/napravleniya/', title:'Перевозки между регионами России', intro:'Если маршрут не начинается в Санкт-Петербурге или Москве, отправьте его нам.', detail:'Проверим доступность перевозки и условия по вашей задаче.'},
  {path:'/spectehnika/', title:'Аренда спецтехники под вашу задачу', intro:'Подберём доступную технику под грузоподъёмность, место работы и продолжительность смены.', detail:'Укажите тип работ, адрес, дату, требуемые параметры и ограничения площадки. Мы уточним наличие, стоимость и условия подачи.'},
  {path:'/klientam/', title:'Информация для клиентов', intro:'Здесь собраны порядок работы, стоимость, документы и ответы на вопросы о перевозке.', children:['/klientam/kak-rabotaem/','/klientam/stoimost/','/klientam/oplata-i-dokumenty/','/klientam/strahovanie/','/klientam/faq/']},
  {path:'/klientam/kak-rabotaem/', parent:'/klientam/', title:'Как мы работаем', intro:'От заявки до передачи документов: заранее согласуем маршрут, условия и стоимость перевозки.', detail:'Расскажите о грузе → получите предложение → согласуйте договор → отправьте груз → получите закрывающие документы.'},
  {path:'/klientam/stoimost/', parent:'/klientam/', title:'Как рассчитывается стоимость перевозки', intro:'Чтобы подготовить предложение, нам нужны маршрут, вес и габариты груза, дата отправки, условия погрузки и разгрузки.', detail:'На цену также влияют необходимость спецтранспорта, страхования и дополнительных работ. Итоговую ставку согласуем после уточнения заявки.'},
  {path:'/klientam/oplata-i-dokumenty/', parent:'/klientam/', title:'Оплата и документы', intro:'Условия оплаты фиксируем в договоре и счёте. После перевозки передаём документы по согласованной схеме.', detail:'Если для вашей бухгалтерии нужен определённый комплект, укажите это при заявке — согласуем заранее.'},
  {path:'/klientam/strahovanie/', parent:'/klientam/', title:'Страхование груза', intro:'Страхование можно обсудить при оформлении перевозки. Уточним условия и покрытие для вашего груза до отправки.', detail:'Условия, покрытие и стоимость согласуются до отправки и фиксируются в договоре.'},
  {path:'/klientam/faq/', parent:'/klientam/', title:'Вопросы и ответы', intro:'Короткие ответы на вопросы, которые помогают подготовить заявку.', detail:'Как запросить перевозку? Укажите маршрут, параметры груза и контакт для связи. Можно ли застраховать груз? Да, условия согласуются отдельно. Когда станет известна цена? После уточнения груза, маршрута и дополнительных работ.'},
  {path:'/o-kompanii/', title:'БТК: перевозки и спецтехника с 2008 года', intro:'«Большая Транспортная Компания» работает в Санкт-Петербурге и организует грузоперевозки по России. На сайте представлены также международные направления, негабаритные перевозки, страхование и аренда спецтехники.', children:['/o-kompanii/otzyvy/','/o-kompanii/partneram/','/o-kompanii/materialy/']},
  {path:'/o-kompanii/otzyvy/', parent:'/o-kompanii/', title:'Отзывы и рекомендации', intro:'Рекомендательные письма и истории перевозок помогают оценить опыт компании.', detail:'В опубликованной версии здесь следует разместить только подтверждённые материалы с разрешением клиентов.'},
  {path:'/o-kompanii/partneram/', parent:'/o-kompanii/', title:'Партнёрам', intro:'Здесь можно ознакомиться с партнёрскими материалами компании и обсудить сотрудничество по перевозкам и аренде спецтехники.', detail:'Логотипы и упоминания партнёров публикуются после проверки фактов и согласования прав. Для предложения о сотрудничестве опишите направление работы и оставьте контакт.'},
  {path:'/o-kompanii/materialy/', parent:'/o-kompanii/', title:'Новости и статьи', intro:'Материалы о компании, перевозках и практических вопросах отправки грузов.', detail:'В рабочей версии здесь размещаются актуальные публикации и архив существующих материалов.'},
  {path:'/kontakty/', title:'Свяжитесь с БТК', intro:'Опишите задачу, и мы свяжемся с вами, чтобы уточнить детали.', detail:'Санкт-Петербург, ул. Ворошилова, д. 2, офис 512. Пн–пт, 09:00–18:00.'},
];

const byPath=new Map(pages.map(page=>[page.path,page]));
const home=document.querySelector('main#top');
const detailView=document.createElement('main');
detailView.id='page-view';
detailView.className='inner-page';
detailView.hidden=true;
home.after(detailView);

function crumb(page){
  const items=[];
  for(let current=page;current;current=current.parent?byPath.get(current.parent):null)items.unshift(current);
  return '<a href="#/">Главная</a> / '+items.map((item,i)=>i===items.length-1?item.title:`<a href="#${item.path}">${item.title}</a>`).join(' / ');
}
function renderRoute(){
  const hash=decodeURIComponent(location.hash.slice(1));
  const page=hash.startsWith('/')&&hash!=='/'?byPath.get(hash):null;
  if(!page){
    home.hidden=false;detailView.hidden=true;document.title='БТК — прототип новой главной';
    if(hash&&!hash.startsWith('/'))requestAnimationFrame(()=>document.getElementById(hash)?.scrollIntoView());
    else if(hash==='/')window.scrollTo(0,0);
    return;
  }
  home.hidden=true;detailView.hidden=false;
  const children=(page.children||[]).map(path=>byPath.get(path)).filter(Boolean);
  const links=children.length?`<div class="route-list">${children.map(item=>`<a href="#${item.path}"><span>${item.title}</span><span aria-hidden="true">↗</span></a>`).join('')}</div>`:`<div class="text-block"><p>${page.detail||''}</p></div>`;
  const side=page.path==='/kontakty/'?'<div class="info-box"><h3>Контакты</h3><div class="contact-links"><a href="tel:+78123314580">+7 (812) 331-45-80</a><a href="mailto:info@btk.spb.ru">info@btk.spb.ru</a></div><p>Санкт-Петербург, ул. Ворошилова, д. 2, офис 512<br>Пн–пт, 09:00–18:00</p></div>':'<div class="info-box"><h3>Начать перевозку</h3><p>Для расчёта сообщите:</p><ul><li>маршрут и дату отправки</li><li>тип груза, вес и габариты</li><li>условия погрузки и разгрузки</li></ul><a class="button" href="#/kontakty/">Запросить расчёт ↗</a></div>';
  detailView.innerHTML=`<div class="wrap"><p class="crumb">${crumb(page)}</p><h1>${page.title}</h1><p class="lead">${page.intro}</p><div class="inner-grid"><section><h2>${children.length?'Выберите раздел':'Что важно знать'}</h2>${links}</section>${side}</div><p class="route-caption">Концептуальный прототип. Коммерческие условия и факты требуют проверки перед публикацией.</p></div>`;
  document.title=`${page.title} — БТК, прототип`;
  window.scrollTo(0,0);
}
window.addEventListener('hashchange',renderRoute);
renderRoute();

const header = document.querySelector('.design-nav');
const menuToggle = header.querySelector('.nav-toggle');

function setMenuOpen(open) {
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menuToggle.addEventListener('click', () => setMenuOpen(menuToggle.getAttribute('aria-expanded') === 'false'));
document.addEventListener('click', event => {
  if (!header.contains(event.target) || event.target.closest('a')) setMenuOpen(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenuOpen(false);
    menuToggle.focus();
  }
});
window.addEventListener('hashchange', () => setMenuOpen(false));
window.matchMedia('(max-width: 1023px)').addEventListener('change', () => setMenuOpen(false));
