// Darbo pavyzdys: virtuvės baldai – brėžiniai, detalių sąrašas, sąmata ir 3D (/contractors/kitchen-estimate-example/).
// Virtuvė sugalvota. Failai – pavyzdys/virtuve/, šaltinis – Desktop/Samatos/pavyzdine-virtuve/_src. Skaičiai čia turi sutapti su sąmatos failu.
const F = '/pavyzdys/virtuve/';
const pics = (l, t) => `<div class="two">${t.map(([n, x]) => `<a href="${F}breziniai-${l}.pdf#page=${n}" target="_blank" rel="noopener" style="text-decoration:none"><img src="${F}b${n}-${l}.webp" width="1600" height="1131" loading="lazy" decoding="async" alt="${x}" style="display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:8px;background:#fff"><span class="note">${x}</span></a>`).join('')}</div>`;
const table = (h, rows) => `<table><thead><tr><th>${h[0]}</th><th class="n">${h[1]}</th></tr></thead><tbody>${rows.map(([a, b, s]) => `<tr><td>${s ? `<b>${a}</b>` : a}</td><td class="n">${s ? `<b>${b}</b>` : b}</td></tr>`).join('')}</tbody></table>`;
const btn = (href, t, pri, dl) => `<a class="btn${pri ? ' pri' : ''}" href="${href}"${dl ? ' download' : /pdf$/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
const top = (l, t) => `<div class="cta">${btn(F + `3d-${l}.html`, t[0], 1)}${btn(F + `samata-${l}.pdf`, t[1])}${btn(F + `samata-${l}.xlsx`, t[2], 0, 1)}${btn(F + `breziniai-${l}.pdf`, t[3])}</div>`;
const img = (f, w, h, alt, cap) => `<figure class="photo"><img src="${F}${f}" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt}"><figcaption>${cap}</figcaption></figure>`;
const real = (alt, cap, p) => img('tikroviska-atidaryta.webp', 1344, 756, alt, cap) + `<p style="margin-top:16px">${p}</p>`;
const d3 = (alt, cap) => img('vaizdas-3d.webp', 1200, 675, alt, cap);
const gap = '<div style="height:20px"></div>';
module.exports = {
  en: { kitchen: {
    title: 'Kitchen cabinet estimate example: cut list and 3D', desc: 'Sample estimate for a 4.23 m fitted kitchen: drawings with dimensions, a cut list of 113 parts, prices and a 3D view with opening doors.',
    h1: 'Kitchen estimate example: drawings, cut list and 3D view', card: '4.23 m kitchen: 113 parts, 7 drawings, prices and doors that open in 3D',
    alt: 'Finished kitchen with oak base units, white wall units, a black oven and a window', cap: 'AI-generated image based on our 3D model.',
    lead: 'See a kitchen worked out down to the last panel: the size of every part, how the boards are cut and what it all costs. The kitchen is made up, not a client\'s.',
    top: top('en', ['Open the 3D view', 'Estimate (PDF)', 'Estimate and parts (Excel)', '7 drawings (PDF)']),
    secs: [
      ['How the kitchen would look', real('The same kitchen with a wall unit door and the drawer under the hob open', 'AI-generated image based on our 3D model.', 'The picture is made from the same 3D model, so the units, doors and handles are where the drawings show them. Exact sizes are in the drawings. The lighting under the wall units, the dishes and the plants are only in the picture, not in the estimate.')],
      ['What the estimate shows', table(['Quantities', 'Total'], [['Units and dishwasher front', '12'], ['Board parts', '113'], ['Sheets of board', '8'], ['Edging, without allowance', '115.7 m'], ['Doors, including the dishwasher', '13'], ['Drawers', '7']]) + gap + table(['Price, Lithuanian market, December 2026', 'EUR'], [['Boards and worktop', '593.42'], ['Hardware and sundries', '456.85'], ['Cutting, edging, drilling', '324.62'], ['Delivery and fitting', '671.96'], ['Contingency, 10%', '204.69'], ['Total excl. VAT', '2,251.54', 1], ['Total incl. 21% VAT', '2,724.36', 1]]) + '<p class="note">Not included: appliances, sink and tap, splashback, plumbing and electrical work, site measuring and the cabinet maker\'s mark-up. Price sources are listed in the Excel file.</p>'],
      ['Drawings with dimensions', pics('en', [[1, 'Kitchen plan'], [2, 'Front view'], [3, 'Carcasses without fronts'], [6, 'Cutting plan']]) + '<p>The PDF also has side sections, socket and water positions and the rest of the cutting plan.</p>'],
      ['How to use the 3D view', d3('3D view of a kitchen with oak base units, white wall units and open doors and drawers', 'The 3D view is built from the same model as the drawings and the parts list.') + '<ul class="list"><li>Click a door or a drawer to open it.</li><li>Press “Assemble the kitchen” and watch it go together part by part.</li><li>Choose one unit to see its parts and their sizes.</li><li>Turn on the dimensions, rotate and zoom with a mouse or your fingers.</li></ul>'],
      ['Check before cutting', '<p>The cabinet maker must measure the room on site before cutting the boards: walls are rarely straight. The appliance gaps must be checked against the instructions of the models you choose.</p>'],
      ['What we need for your kitchen', '<ul class="list"><li>Room dimensions: walls, ceiling height, window and door.</li><li>Positions of water, waste, sockets and ventilation.</li><li>A list of appliances, with models if you have chosen them.</li><li>A sketch, photo or the designer\'s drawings, and the materials you like.</li></ul>']
    ],
    faq: [
      ['How much does it cost?', 'It depends on the size of the kitchen and on whether you need drawings and a 3D view. Send us the dimensions and we will tell you the price before you pay.'],
      ['Can boards be ordered from this list?', 'Not straight away. The cabinet maker first measures the room, checks the appliance models and confirms the sizes. After that the parts list and the cutting plan can be used for ordering.'],
      ['Do you make the furniture?', 'No. We prepare the estimate, the drawings and the parts list. The kitchen is made by the cabinet maker you choose.'],
      ['Do the prices apply in my country?', 'The sample uses Lithuanian prices. For your job we use your own rates or the market rates of the place where the work is done.']
    ] } },
  lt: { kitchen: {
    title: 'Virtuvės baldų sąmata: detalės, brėžiniai ir 3D', desc: 'Virtuvės baldų sąmatos pavyzdys, 4,23 m: brėžiniai su matmenimis, 113 detalių sąrašas, kainos ir erdvinis vaizdas su atsidarančiomis durelėmis.',
    h1: 'Virtuvės baldų sąmata: pavyzdys su brėžiniais, detalėmis ir erdviniu vaizdu', card: '4,23 m virtuvė: 113 detalių, 7 brėžiniai, kainos ir atsidarančios durelės',
    alt: 'Užbaigta virtuvė: ąžuolo apatinės ir baltos viršutinės spintelės, juoda orkaitė, šalia langas', cap: 'DI sukurtas vaizdas pagal mūsų 3D modelį.',
    lead: 'Pažiūrėkite, kaip atrodo iki paskutinės detalės suskaičiuota virtuvė: kokio dydžio kiekviena detalė, kaip supjaustyti plokštes ir kiek viskas kainuoja. Virtuvė sugalvota, ne kliento.',
    top: top('lt', ['Atidaryti erdvinį vaizdą', 'Sąmata (PDF)', 'Sąmata ir detalės (Excel)', '7 brėžiniai (PDF)']),
    secs: [
      ['Kaip virtuvė atrodytų', real('Ta pati virtuvė: atidarytos viršutinės spintelės durelės ir stalčius po kaitlente', 'DI sukurtas vaizdas pagal mūsų 3D modelį.', 'Vaizdas padarytas pagal tą patį 3D modelį, todėl spintelės, durelės ir rankenėlės yra ten, kur brėžiniuose. Tikslūs matmenys – brėžiniuose. Apšvietimas po spintelėmis, indai ir augalai yra tik vaizde, į sąmatą jie neįskaičiuoti.')],
      ['Kas matyti sąmatoje', table(['Kiekiai', 'Iš viso'], [['Spintelės ir indaplovės fasadas', '12'], ['Plokščių detalės', '113'], ['Plokščių lapai', '8'], ['Briauna, be atsargos', '115,7 m'], ['Durelės, su indaplovės', '13'], ['Stalčiai', '7']]) + gap + table(['Kaina, Lietuvos rinka, 2026 m. gruodis', 'EUR'], [['Plokštės ir stalviršis', '593,42'], ['Furnitūra ir smulkios medžiagos', '456,85'], ['Pjovimas, briaunos, gręžimas', '324,62'], ['Pristatymas ir montavimas', '671,96'], ['Rezervas, 10 %', '204,69'], ['Suma be PVM', '2 251,54', 1], ['Suma su 21 % PVM', '2 724,36', 1]]) + '<p class="note">Neįskaičiuota: buitinė technika, plautuvė ir maišytuvas, sienelė tarp spintelių, vandens ir elektros darbai, matavimas vietoje ir baldininko antkainis. Kainų šaltiniai surašyti Excel faile.</p>'],
      ['Brėžiniai su matmenimis', pics('lt', [[1, 'Virtuvės planas'], [2, 'Vaizdas iš priekio'], [3, 'Korpusai be fasadų'], [6, 'Pjovimo planas']]) + '<p>PDF faile dar yra pjūviai iš šono, lizdų ir vandens vietos bei likęs pjovimo planas.</p>'],
      ['Ką galima daryti erdviniame vaizde', d3('Erdvinis virtuvės vaizdas: ąžuolo apatinės ir baltos viršutinės spintelės, dalis durelių ir stalčių atidaryta', 'Erdvinis vaizdas padarytas iš to paties modelio kaip brėžiniai ir detalių sąrašas.') + '<ul class="list"><li>Paspauskite dureles arba stalčių ir jie atsidarys.</li><li>Paspauskite „Surinkti virtuvę“ ir žiūrėkite, kaip ji surenkama po vieną detalę.</li><li>Pasirinkite vieną spintelę ir matysite jos detales su matmenimis.</li><li>Galima įjungti matmenis, virtuvę sukti ir didinti pele ar pirštais.</li></ul>'],
      ['Ką patikrinti prieš pjaunant', '<p>Prieš pjaudamas plokštes baldininkas turi išmatuoti patalpą vietoje: sienos retai būna tiesios. Technikos tarpus reikia patikrinti pagal pasirinktų modelių instrukcijas.</p>'],
      ['Ko reikia jūsų virtuvei', '<ul class="list"><li>Patalpos matmenų: sienų, lubų aukščio, lango ir durų.</li><li>Vandens, nuotekų, lizdų ir ventiliacijos vietų.</li><li>Technikos sąrašo, o jei jau išsirinkote – ir modelių.</li><li>Eskizo, nuotraukos arba dizainerio brėžinių ir patinkančių medžiagų.</li></ul>']
    ],
    faq: [
      ['Kiek tai kainuoja?', 'Priklauso nuo virtuvės dydžio ir nuo to, ar reikia brėžinių ir erdvinio vaizdo. Atsiųskite matmenis ir kainą pasakysime prieš apmokėjimą.'],
      ['Ar pagal šį sąrašą galima užsakyti plokštes?', 'Ne iš karto. Pirma baldininkas išmatuoja patalpą, patikrina technikos modelius ir patvirtina matmenis. Tada pagal detalių sąrašą ir pjovimo planą galima užsakyti.'],
      ['Ar jūs gaminate baldus?', 'Ne. Mes parengiame sąmatą, brėžinius ir detalių sąrašą. Virtuvę gamina jūsų pasirinktas baldininkas.'],
      ['Ar kainos tinka mano miestui ar šaliai?', 'Pavyzdyje – Lietuvos kainos. Jūsų darbui imame jūsų įkainius arba tos vietos, kur vyks darbai, rinkos kainas.']
    ] } },
  ru: { kitchen: {
    title: 'Смета на кухню: пример с деталями, чертежами и 3D', desc: 'Пример сметы на кухонную мебель 4,23 м: чертежи с размерами, список из 113 деталей, цены и трёхмерный вид с открывающимися дверцами.',
    h1: 'Смета на кухонную мебель: пример с чертежами, деталями и 3D', card: 'Кухня 4,23 м: 113 деталей, 7 чертежей, цены и открывающиеся дверцы в 3D',
    alt: 'Готовая кухня: нижние шкафы под дуб, верхние белые, чёрная духовка, рядом окно', cap: 'Изображение создано ИИ по нашей 3D-модели.',
    lead: 'Посмотрите на кухню, рассчитанную до последней детали: размер каждой детали, как раскроить плиты и сколько всё стоит. Кухня придуманная, не клиентская.',
    top: top('ru', ['Открыть 3D', 'Смета (PDF)', 'Смета и детали (Excel)', '7 чертежей (PDF)']),
    secs: [
      ['Как выглядела бы кухня', real('Та же кухня: открыты дверца верхнего шкафа и ящик под варочной панелью', 'Изображение создано ИИ по нашей 3D-модели.', 'Изображение сделано по той же 3D-модели, поэтому шкафы, дверцы и ручки стоят там же, где на чертежах. Точные размеры – на чертежах. Подсветка под шкафами, посуда и растения есть только на изображении, в смету они не входят.')],
      ['Что видно в смете', table(['Объёмы', 'Всего'], [['Шкафы и фасад посудомойки', '12'], ['Детали из плит', '113'], ['Листы плит', '8'], ['Кромка, без запаса', '115,7 м'], ['Дверцы, включая посудомойку', '13'], ['Ящики', '7']]) + gap + table(['Цена, рынок Литвы, декабрь 2026', 'EUR'], [['Плиты и столешница', '593,42'], ['Фурнитура и мелкие материалы', '456,85'], ['Распил, кромка, присадка', '324,62'], ['Доставка и монтаж', '671,96'], ['Резерв, 10 %', '204,69'], ['Сумма без НДС', '2 251,54', 1], ['Сумма с НДС 21 %', '2 724,36', 1]]) + '<p class="note">Не включено: техника, мойка и смеситель, фартук, сантехнические и электрические работы, замер на месте и наценка мебельщика. Источники цен указаны в файле Excel.</p>'],
      ['Чертежи с размерами', pics('ru', [[1, 'План кухни'], [2, 'Вид спереди'], [3, 'Корпуса без фасадов'], [6, 'План распила']]) + '<p>В PDF также есть боковые разрезы, места розеток и воды и остальной план распила.</p>'],
      ['Что можно делать в 3D', d3('Трёхмерный вид кухни: нижние шкафы под дуб, верхние белые, часть дверец и ящиков открыта', 'Трёхмерный вид построен по той же модели, что чертежи и список деталей.') + '<ul class="list"><li>Нажмите на дверцу или ящик, и они откроются.</li><li>Нажмите «Собрать кухню» и смотрите, как она собирается по одной детали.</li><li>Выберите один шкаф, чтобы увидеть его детали с размерами.</li><li>Можно включить размеры, вращать и приближать кухню мышью или пальцами.</li></ul>'],
      ['Что проверить перед распилом', '<p>Перед распилом плит мебельщик должен сделать замеры на месте: стены редко бывают ровными. Зазоры для техники нужно проверить по инструкциям выбранных моделей.</p>'],
      ['Что нужно для вашей кухни', '<ul class="list"><li>Размеры помещения: стены, высота потолка, окно и дверь.</li><li>Места воды, слива, розеток и вентиляции.</li><li>Список техники, а если уже выбрали – и модели.</li><li>Эскиз, фото или чертежи дизайнера и материалы, которые вам нравятся.</li></ul>']
    ],
    faq: [
      ['Сколько это стоит?', 'Зависит от размера кухни и от того, нужны ли чертежи и 3D. Пришлите размеры, и мы назовём цену до оплаты.'],
      ['Можно ли заказать плиты по этому списку?', 'Не сразу. Сначала мебельщик делает замеры, проверяет модели техники и подтверждает размеры. После этого по списку деталей и плану распила можно заказывать.'],
      ['Вы изготавливаете мебель?', 'Нет. Мы готовим смету, чертежи и список деталей. Кухню изготавливает мебельщик, которого вы выберете.'],
      ['Подходят ли цены для моей страны?', 'В примере – цены Литвы. Для вашей работы берём ваши расценки или рыночные цены того места, где будут идти работы.']
    ] } }
};
