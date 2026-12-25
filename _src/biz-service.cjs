// Paslaugos puslapis /contractors/construction-estimating-services/ (EN, LT, RU), 2026-12-25.
// Kainos, terminai ir pažadai – tik tie, kurie yra pradžios puslapyje ir sąlygose (terms). Keičiant ten – keisti ir čia.
const N = {}; N.en = ['One room, up to about 40 m²', 'Apartment up to 70 m²', 'Apartment up to 100 m²', 'House, commercial job or tender', 'Check of your own estimate, up to 100 m²'];
N.lt = ['Viena patalpa, iki maždaug 40 m²', 'Butas iki 70 m²', 'Butas iki 100 m²', 'Namas, komercinės patalpos ar konkursas', 'Jūsų sąmatos patikra, iki 100 m²'];
N.ru = ['Одно помещение, примерно до 40 м²', 'Квартира до 70 м²', 'Квартира до 100 м²', 'Дом, коммерческий объект или тендер', 'Проверка вашей сметы, до 100 м²'];
const PRICE = [[49, '59.29', 0], [79, '95.59', 0], [99, '119.79', 0], [149, '180.29', 1], [49, '59.29', 0]];
const table = (th, names, l) => {
  const v = x => l === 'en' ? '€' + x : String(x).replace('.', ',') + ' €', from = { en: 'from ', lt: 'nuo ', ru: 'от ' }[l];
  return `<table><thead><tr>${th.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${names.map((n, i) => `<tr><td>${n}</td><td class="n">${PRICE[i][2] ? from : ''}${v(PRICE[i][0])}</td><td class="n">${PRICE[i][2] ? from : ''}${v(PRICE[i][1])}</td></tr>`).join('')}</tbody></table>`;
};
const ul = a => `<ul class="list">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const ol = a => `<ol class="gsteps">${a.map(([h, p]) => `<li><h3>${h}</h3><p>${p}</p></li>`).join('')}</ol>`;
const cta = (order, o, pdf, p) => `<div class="cta"><a class="btn pri" href="${order}">${o}</a><a class="btn" href="${pdf}">${p}</a></div>`;

const en = { service: {
  title: 'Construction Estimating Service for Contractors, from €49', card: 'Prices, turnaround and what you receive',
  desc: 'White-label construction estimating service for small contractors: quantities from your drawings, Excel and PDF in 1 business day. From €49 excl. VAT.',
  h1: 'Construction estimating service for contractors', alt: 'Contractor checking a printed floor plan next to a laptop in a flat under renovation',
  lead: 'Send the drawings or photos of the job and receive an itemised estimate in your company’s name within 1 business day of payment. Prices start at €49 excl. VAT (€59.29 incl. VAT).',
  top: cta('/#order', 'Order an estimate', '/pavyzdys/samata-en.pdf', 'See a sample (PDF)'),
  offers: N.en,
  secs: [
    ['What an estimate costs', table(['Estimate', 'Excl. VAT', 'Incl. 21% VAT'], N.en, 'en') + '<p>For houses, commercial jobs and tenders we confirm the exact price once we have seen the files. If you need several estimates a month, ask for a discount.</p>'],
    ['What you receive', ul(['<b>Quantities</b> measured from your drawings: walls, floors, ceilings and openings, room by room.', '<b>Every job on its own line</b>, with the material it uses, consumption and pack sizes.', '<b>Labour</b> at your rates. If you do not send a price list, we use current rates for the client’s area and mark them as such.', '<b>A contingency line</b> for work that cannot be seen in the drawings or photos.', '<b>Excel and PDF files</b> without our name or logo, in the language your client reads.'])],
    ['How it works', ol([['Send the job', 'Attach the drawings, photos and a list of the work to the <a href="/#order">order form</a>. A hand-drawn plan is fine if it shows lengths and ceiling height.'], ['Get a price', 'Within a few hours we tell you whether the material is enough and send a prepayment invoice.'], ['Receive the estimate', 'You get the files within 1 business day of payment. Larger jobs take as long as we agree in advance.'], ['Send it to your client', 'Add your company details and send it as your own document. We never contact your client.']])],
    ['Which jobs we price', '<p>Apartment and house renovation, bathrooms, new builds, groundworks and foundations, masonry, roofs, facades, plumbing, electrical work and external works. The job can be in any country.</p><p>For tenders we also prepare a <a href="/contractors/bill-of-quantities/">bill of quantities</a>.</p>'],
    ['What we do not do', ul(['We do not visit the site, so hidden defects are covered only by the contingency line.', 'We do not design structures. Rebar and structural quantities come from your engineer’s drawings.', 'We do not prepare estimates that a certified professional has to sign or that go with a building permit application.'])],
    ['When to order and when to do it yourself', '<p>A small job with two or three trades is quick to price with our free <a href="/contractors/estimate-template/">Excel template</a> and <a href="/tools/">material calculators</a>. Ordering makes sense when there are many rooms to measure, the client is waiting, or you are pricing work outside your own trade.</p>']
  ],
  faq: [
    ['Is this a white-label service?', 'Yes. The files carry no name or logo of ours, so you send the estimate as your own.'],
    ['How long does an estimate take?', 'One business day after payment, once we have all the material. For larger jobs we agree the time in advance.'],
    ['What if a quantity is wrong?', 'Tell us within 30 days of delivery. If the quantity does not match the documents you sent, we correct the estimate free of charge.'],
    ['Can I cancel?', 'Yes. If you cancel before we start, we refund the full amount. Once the estimate has been delivered, the payment is not refundable.'],
    ['Do you work with homeowners?', 'The service is meant for builders and contractors. Homeowners can use our free calculators and price pages.'],
    ['What happens to my drawings?', 'We use them only for your estimate, do not pass them to anyone and delete them within 6 months after the work is finished.']
  ]
} };

const lt = { service: {
  title: 'Sąmatų sudarymas rangovams pagal brėžinius, nuo 49 €', card: 'Kainos, terminas ir ką gaunate',
  desc: 'Remonto ir statybos sąmatų sudarymas rangovams: kiekiai iš brėžinių, „Excel“ ir PDF jūsų įmonės vardu per 1 darbo dieną. Nuo 49 € be PVM.',
  h1: 'Sąmatų sudarymas rangovams pagal brėžinius', alt: 'Rangovas remontuojamame bute peržiūri plano brėžinį, šalia – nešiojamasis kompiuteris',
  lead: 'Atsiųskite objekto brėžinius ar nuotraukas ir per 1 darbo dieną nuo apmokėjimo gausite išsamią sąmatą savo įmonės vardu. Kaina – nuo 49 € be PVM (59,29 € su PVM).',
  top: cta('/lt/#uzsakyti', 'Užsakyti sąmatą', '/pavyzdys/samata-lt.pdf', 'Sąmatos pavyzdys (PDF)'),
  offers: N.lt,
  secs: [
    ['Kiek kainuoja sąmata', table(['Sąmata', 'Be PVM', 'Su 21 % PVM'], N.lt, 'lt') + '<p>Namo, komercinių patalpų ar konkurso sąmatos tikslią kainą patvirtiname pamatę failus. Jei sąmatų reikia kelių per mėnesį, klauskite nuolaidos.</p>'],
    ['Ką gaunate', ul(['<b>Kiekius</b> iš jūsų brėžinių: sienos, grindys, lubos ir angos kiekvienoje patalpoje.', '<b>Kiekvieną darbą atskiroje eilutėje</b>, su jam reikalinga medžiaga, sąnaudomis ir pakuotėmis.', '<b>Darbo kainas</b> pagal jūsų įkainius. Jei kainoraščio neatsiunčiate, imame dabartinius kliento vietovės įkainius ir tai pažymime.', '<b>Rezervo eilutę</b> darbams, kurių brėžiniuose ir nuotraukose nesimato.', '<b>„Excel“ ir PDF failus</b> be mūsų vardo ir logotipo, jūsų klientui suprantama kalba.'])],
    ['Kaip tai vyksta', ol([['Atsiunčiate darbą', 'Prie <a href="/lt/#uzsakyti">užsakymo formos</a> prisegate brėžinius, nuotraukas ir darbų sąrašą. Tinka ir ranka nupieštas planas, jei jame yra ilgiai ir lubų aukštis.'], ['Gaunate kainą', 'Per kelias valandas atsakome, ar medžiagos pakanka, ir atsiunčiame išankstinę sąskaitą.'], ['Gaunate sąmatą', 'Failus atsiunčiame per 1 darbo dieną nuo apmokėjimo. Dėl didesnių darbų termino susitariame iš anksto.'], ['Siunčiate klientui', 'Įrašote savo įmonės duomenis ir siunčiate kaip savo dokumentą. Su jūsų klientu mes nesusisiekiame.']])],
    ['Kokius darbus skaičiuojame', '<p>Butų ir namų remontą, vonias, naują statybą, žemės darbus ir pamatus, mūrą, stogus, fasadus, santechniką, elektrą ir gerbūvį. Objektas gali būti bet kurioje šalyje.</p><p>Konkursams parengiame ir <a href="/lt/contractors/bill-of-quantities/">darbų kiekių žiniaraštį</a>.</p>'],
    ['Ko nedarome', ul(['Į objektą nevažiuojame, todėl paslėptus defektus dengia tik rezervo eilutė.', 'Konstrukcijų neprojektuojame. Armatūros ir konstrukcijų kiekius imame iš jūsų konstruktoriaus brėžinių.', 'Nerengiame sąmatų statybos leidimui ir tokių, kurias turi pasirašyti atestuotas specialistas.'])],
    ['Kada užsakyti, o kada skaičiuoti patiems', '<p>Nedidelį darbą su dviem ar trimis darbų rūšimis greitai suskaičiuosite patys: tam yra nemokamas <a href="/lt/contractors/estimate-template/">„Excel“ šablonas</a> ir <a href="/lt/tools/">medžiagų skaičiuoklės</a>. Užsakyti verta, kai reikia išmatuoti daug patalpų, klientas laukia arba skaičiuojate darbus, kurių patys nedarote.</p>']
  ],
  faq: [
    ['Ar klientas matys, kas sudarė sąmatą?', 'Ne. Failuose nėra mūsų vardo ir logotipo, todėl sąmatą siunčiate kaip savo.'],
    ['Per kiek laiko sudaroma sąmata?', 'Per 1 darbo dieną nuo apmokėjimo, kai turime visą medžiagą. Dėl didesnių darbų termino susitariame iš anksto.'],
    ['O jei kiekis neteisingas?', 'Parašykite per 30 dienų nuo sąmatos gavimo. Jei kiekis neatitinka jūsų atsiųstų dokumentų, sąmatą pataisysime nemokamai.'],
    ['Ar galiu atsisakyti užsakymo?', 'Taip. Jei atsisakysite, kol darbo nepradėjome, grąžinsime visą sumą. Už jau atsiųstą sąmatą pinigai negrąžinami.'],
    ['Ar sąmatą gali užsisakyti buto savininkas?', 'Paslauga skirta statybininkams ir rangovams. Savininkams tiks mūsų nemokamos skaičiuoklės ir darbų kainų puslapiai.'],
    ['Kas nutinka mano brėžiniams?', 'Naudojame juos tik jūsų sąmatai, niekam neperduodame ir ištriname per 6 mėnesius nuo darbo pabaigos.']
  ]
} };

const ru = { service: {
  title: 'Составление смет для подрядчиков по чертежам, от 49 €', card: 'Цены, сроки и что вы получаете',
  desc: 'Составление смет на ремонт и строительство для подрядчиков: объёмы по чертежам, Excel и PDF от имени вашей компании за 1 рабочий день. От 49 € без НДС.',
  h1: 'Составление смет по чертежам для подрядчиков', alt: 'Подрядчик в ремонтируемой квартире смотрит план, рядом ноутбук',
  lead: 'Пришлите чертежи или фотографии объекта и получите подробную смету от имени вашей компании за 1 рабочий день после оплаты. Цена — от 49 € без НДС (59,29 € с НДС).',
  top: cta('/ru/#zakaz', 'Заказать смету', '/pavyzdys/samata-ru.pdf', 'Пример сметы (PDF)'),
  offers: N.ru,
  secs: [
    ['Сколько стоит смета', table(['Смета', 'Без НДС', 'С НДС 21 %'], N.ru, 'ru') + '<p>Точную цену сметы на дом, коммерческий объект или тендер подтверждаем, когда увидим файлы. Если нужно несколько смет в месяц, спросите о скидке.</p>'],
    ['Что вы получаете', ul(['<b>Объёмы</b> по вашим чертежам: стены, полы, потолки и проёмы в каждом помещении.', '<b>Каждую работу отдельной строкой</b>, с нужным материалом, расходом и упаковками.', '<b>Стоимость работ</b> по вашим расценкам. Если прайс-листа нет, берём текущие расценки по месту объекта и отмечаем это.', '<b>Строку резерва</b> на работы, которых не видно на чертежах и фотографиях.', '<b>Файлы Excel и PDF</b> без нашего имени и логотипа, на языке вашего клиента.'])],
    ['Как это работает', ol([['Вы присылаете работу', 'Приложите чертежи, фотографии и список работ к <a href="/ru/#zakaz">форме заказа</a>. Подойдёт и план от руки, если на нём есть длины и высота потолка.'], ['Получаете цену', 'В течение нескольких часов отвечаем, достаточно ли материалов, и присылаем счёт на предоплату.'], ['Получаете смету', 'Файлы присылаем за 1 рабочий день после оплаты. Срок для больших объектов согласуем заранее.'], ['Отправляете клиенту', 'Впишите данные своей компании и отправьте как свой документ. С вашим клиентом мы не связываемся.']])],
    ['Какие работы считаем', '<p>Ремонт квартир и домов, ванные, новое строительство, земляные работы и фундаменты, кладку, крыши, фасады, сантехнику, электрику и благоустройство. Объект может быть в любой стране.</p><p>Для тендеров готовим и <a href="/ru/contractors/bill-of-quantities/">ведомость объёмов работ</a>.</p>'],
    ['Чего мы не делаем', ul(['Не выезжаем на объект, поэтому скрытые дефекты покрывает только строка резерва.', 'Не проектируем конструкции. Объёмы арматуры и конструкций берём из чертежей вашего конструктора.', 'Не готовим сметы для разрешения на строительство и сметы, которые должен подписать аттестованный специалист.'])],
    ['Когда заказать, а когда посчитать самому', '<p>Небольшую работу с двумя-тремя видами работ легко посчитать самому: для этого есть бесплатный <a href="/ru/contractors/estimate-template/">шаблон Excel</a> и <a href="/ru/tools/">калькуляторы материалов</a>. Заказать смету стоит, когда нужно обмерить много помещений, клиент ждёт или вы считаете работы не по своему профилю.</p>']
  ],
  faq: [
    ['Увидит ли клиент, кто составил смету?', 'Нет. В файлах нет нашего имени и логотипа, вы отправляете смету как свою.'],
    ['Сколько времени занимает смета?', 'Один рабочий день после оплаты, если у нас есть все материалы. Срок для больших объектов согласуем заранее.'],
    ['Что если объём указан неверно?', 'Напишите в течение 30 дней после получения. Если объём не совпадает с присланными документами, исправим смету бесплатно.'],
    ['Можно ли отменить заказ?', 'Да. Если вы отмените его до начала работы, вернём всю сумму. За уже отправленную смету деньги не возвращаются.'],
    ['Может ли смету заказать владелец квартиры?', 'Услуга рассчитана на строителей и подрядчиков. Владельцам подойдут наши бесплатные калькуляторы и страницы с ценами.'],
    ['Что происходит с моими чертежами?', 'Используем их только для вашей сметы, никому не передаём и удаляем в течение 6 месяцев после окончания работы.']
  ]
} };
module.exports = { en, lt, ru, PRICE };
