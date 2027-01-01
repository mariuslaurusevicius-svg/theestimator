// Darbo pavyzdys: sanmazgo santechnika – brėžiniai, vamzdžių sąrašas, sąmata ir 3D (/contractors/plumbing-estimate-example/).
// Sanmazgas sugalvotas. Failai – pavyzdys/santechnika/, šaltinis – Desktop/Samatos/pavyzdinis-sanmazgas/_src. Skaičiai čia turi sutapti su sąmatos failu.
const F = '/pavyzdys/santechnika/';
const pics = (l, t) => `<div class="two">${t.map(([n, x]) => `<a href="${F}breziniai-${l}.pdf#page=${n}" target="_blank" rel="noopener" style="text-decoration:none"><img src="${F}b${n}-${l}.webp" width="1600" height="1131" loading="lazy" decoding="async" alt="${x}" style="display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:8px;background:#fff"><span class="note">${x}</span></a>`).join('')}</div>`;
const table = (h, rows) => `<table><thead><tr><th>${h[0]}</th><th class="n">${h[1]}</th></tr></thead><tbody>${rows.map(([a, b, s]) => `<tr><td>${s ? `<b>${a}</b>` : a}</td><td class="n">${s ? `<b>${b}</b>` : b}</td></tr>`).join('')}</tbody></table>`;
const btn = (href, t, pri, dl) => `<a class="btn${pri ? ' pri' : ''}" href="${href}"${dl ? ' download' : /pdf$/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
const top = (l, t) => `<div class="cta">${btn(F + `3d-${l}.html`, t[0], 1)}${btn(F + `samata-${l}.pdf`, t[1])}${btn(F + `samata-${l}.xlsx`, t[2], 0, 1)}${btn(F + `breziniai-${l}.pdf`, t[3])}</div>`;
const img = (f, w, h, alt, cap) => `<figure class="photo"><img src="${F}${f}" width="${w}" height="${h}" loading="lazy" decoding="async" alt="${alt}"><figcaption>${cap}</figcaption></figure>`;
const real = (alt, cap, p) => img('vamzdziai.webp', 1344, 756, alt, cap) + `<p style="margin-top:16px">${p}</p>`;
const d3 = (alt, cap) => img('vaizdas-3d.webp', 1200, 675, alt, cap);
const gap = '<div style="height:20px"></div>';
const ul = a => `<ul class="list">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
module.exports = {
  en: { plumbing: {
    title: 'Plumbing estimate example: bathroom pipes and 3D', desc: 'Sample plumbing estimate for a 20.5 m² bathroom: 6 drawings with dimensions, 95.6 m of pipe, prices and a 3D view with every pipe visible.',
    h1: 'Plumbing estimate example: bathroom drawings, pipe list and 3D view', card: '20.5 m² bathroom: 95.6 m of pipe, 6 drawings, prices and a 3D view of every pipe',
    alt: 'Large finished bathroom with a freestanding bath, a glass shower, two basins, a toilet and a bidet', cap: 'AI-generated image based on our 3D model.',
    lead: 'See the plumbing of a large bathroom worked out pipe by pipe: where each one runs, how long it is and what it all costs. The bathroom is made up, not a client\'s.',
    top: top('en', ['Open the 3D view', 'Estimate (PDF)', 'Estimate and pipes (Excel)', '6 drawings (PDF)']),
    secs: [
      ['The pipes before the floor is poured', real('The same bathroom before finishing: red and blue water pipes on the floor, toilet and bidet frames, manifolds', 'AI-generated image based on our 3D model.', 'Each fixture has its own pipe from the manifold, so there are no joints in the floor and each one can be shut off separately. The shower drain is built into the wall. The large waste pipes are already under the floor and can only be seen in the drawings and the 3D view.')],
      ['What the estimate shows', table(['Quantities, without allowance', 'Total'], [['Water pipes', '75.5 m'], ['Waste pipes', '20.0 m'], ['Water lines from the manifolds', '11'], ['Waste outlets', '6'], ['Fixtures: bath, shower, two basins, toilet, bidet', '6']]) + gap + table(['Price, Lithuanian market, January 2027', 'EUR'], [['Pipes, fittings, manifolds, frames and sundries', '2,251.49'], ['Fixtures and mixers', '5,205.97'], ['Labour', '3,612.26'], ['Contingency, 10%', '1,106.97'], ['Total excl. VAT', '12,176.69', 1], ['Total incl. 21% VAT', '14,733.79', 1]]) + '<p class="note">Not included: digging and concreting, wall lining, tiling and waterproofing, underfloor heating, electrical work, pipes outside the room, the water heater and the mirror. Price sources are listed in the Excel file.</p>'],
      ['Drawings with dimensions', pics('en', [[1, 'Bathroom plan'], [2, 'Waste pipes'], [3, 'Water pipes'], [4, 'Left and right walls']]) + '<p>The PDF also has the back wall and the manifold diagram.</p>'],
      ['How to use the 3D view', d3('3D view of a bathroom with see-through walls: blue, red and brown pipes lead to the fixtures', 'The 3D view is built from the same model as the drawings and the pipe list.') + ul(['Press “Lay the pipes” and watch them go in while the metres add up.', 'Choose a fixture to see only its pipes and their length.', 'Show water or waste only.', 'Turn on the dimensions, hide the pipes behind solid walls, rotate and zoom.'])],
      ['Check before work starts', '<p>A plumber must check the pipe layout, slopes and heights on site and against the instructions of the fixtures you choose. This sample is for quantities and prices. It is not a building design.</p>'],
      ['What we need for your bathroom', ul(['Room dimensions: walls, ceiling height, window and door.', 'Where the water comes in and where the waste goes out.', 'A list of fixtures, with models if you have chosen them.', 'A sketch, photo or the designer\'s drawings.'])]
    ],
    faq: [
      ['How much does it cost?', 'It depends on the size of the job and on whether you need drawings and a 3D view. Send us the dimensions and we will tell you the price before you pay.'],
      ['Can a plumber work straight from these drawings?', 'Not straight away. The plumber first checks the site, the slopes and the chosen fixtures. After that the pipe list can be used for ordering.'],
      ['Do you do plumbing work?', 'No. We prepare the estimate, the drawings and the pipe list. The work is done by the plumber you choose.'],
      ['Do the prices apply in my country?', 'The sample uses Lithuanian prices. For your job we use your own rates or the market rates of the place where the work is done.']
    ] } },
  lt: { plumbing: {
    title: 'Santechnikos sąmata: sanmazgo pavyzdys ir 3D', desc: 'Santechnikos sąmatos pavyzdys, 20,5 m² sanmazgas: 6 brėžiniai su matmenimis, 95,6 m vamzdžių, kainos ir erdvinis vaizdas su visais vamzdžiais.',
    h1: 'Santechnikos sąmata: sanmazgo pavyzdys su brėžiniais, vamzdžiais ir erdviniu vaizdu', card: '20,5 m² sanmazgas: 95,6 m vamzdžių, 6 brėžiniai, kainos ir visi vamzdžiai erdviniame vaizde',
    alt: 'Didelis užbaigtas sanmazgas: laisvai pastatoma vonia, stiklinis dušas, du praustuvai, klozetas ir bidė', cap: 'DI sukurtas vaizdas pagal mūsų 3D modelį.',
    lead: 'Pažiūrėkite, kaip atrodo iki paskutinio vamzdžio suskaičiuotas didelis sanmazgas: kur eina kiekvienas vamzdis, kokio jis ilgio ir kiek viskas kainuoja. Sanmazgas sugalvotas, ne kliento.',
    top: top('lt', ['Atidaryti erdvinį vaizdą', 'Sąmata (PDF)', 'Sąmata ir vamzdžiai (Excel)', '6 brėžiniai (PDF)']),
    secs: [
      ['Vamzdžiai prieš betonuojant grindis', real('Tas pats sanmazgas prieš apdailą: raudoni ir mėlyni vandens vamzdžiai ant grindų, klozeto ir bidė rėmai, kolektoriai', 'DI sukurtas vaizdas pagal mūsų 3D modelį.', 'Kiekvienam prietaisui nuo kolektoriaus eina atskiras vamzdis, todėl grindyse nėra jungčių, o kiekvieną prietaisą galima uždaryti atskirai. Dušo latakas įleistas į sieną. Stori nuotekų vamzdžiai jau po grindimis, juos matysite brėžiniuose ir erdviniame vaizde.')],
      ['Kas matyti sąmatoje', table(['Kiekiai, be atsargos', 'Iš viso'], [['Vandens vamzdžiai', '75,5 m'], ['Nuotekų vamzdžiai', '20,0 m'], ['Vandens linijos nuo kolektorių', '11'], ['Nuotekų išvadai', '6'], ['Prietaisai: vonia, dušas, du praustuvai, klozetas, bidė', '6']]) + gap + table(['Kaina, Lietuvos rinka, 2027 m. sausis', 'EUR'], [['Vamzdžiai, jungtys, kolektoriai, rėmai ir smulkios medžiagos', '2 251,49'], ['Prietaisai ir maišytuvai', '5 205,97'], ['Darbai', '3 612,26'], ['Rezervas, 10 %', '1 106,97'], ['Suma be PVM', '12 176,69', 1], ['Suma su 21 % PVM', '14 733,79', 1]]) + '<p class="note">Neįskaičiuota: žemės darbai ir betonavimas, sienų apdaila, plytelės ir hidroizoliacija, grindų šildymas, elektros darbai, vamzdžiai už patalpos ribų, boileris ir veidrodis. Kainų šaltiniai surašyti Excel faile.</p>'],
      ['Brėžiniai su matmenimis', pics('lt', [[1, 'Sanmazgo planas'], [2, 'Nuotekų vamzdžiai'], [3, 'Vandens vamzdžiai'], [4, 'Kairė ir dešinė siena']]) + '<p>PDF faile dar yra galinė siena ir kolektorių schema.</p>'],
      ['Ką galima daryti erdviniame vaizde', d3('Erdvinis sanmazgo vaizdas permatomomis sienomis: mėlyni, raudoni ir rudi vamzdžiai veda į prietaisus', 'Erdvinis vaizdas padarytas iš to paties modelio kaip brėžiniai ir vamzdžių sąrašas.') + ul(['Paspauskite „Tiesti vamzdžius“ ir žiūrėkite, kaip jie tiesiami ir kaip auga metrai.', 'Pasirinkite prietaisą ir matysite tik jo vamzdžius ir jų ilgį.', 'Galima rodyti tik vandenį arba tik nuotekas.', 'Galima įjungti matmenis, paslėpti vamzdžius už sienų, vaizdą sukti ir didinti.'])],
      ['Ką patikrinti prieš darbus', '<p>Vamzdžių vietas, nuolydžius ir aukščius santechnikas turi patikrinti vietoje ir pagal pasirinktų prietaisų instrukcijas. Šis pavyzdys skirtas kiekiams ir kainoms, tai nėra statybos projektas.</p>'],
      ['Ko reikia jūsų sanmazgui', ul(['Patalpos matmenų: sienų, lubų aukščio, lango ir durų.', 'Kur ateina vanduo ir kur išeina nuotekos.', 'Prietaisų sąrašo, o jei jau išsirinkote – ir modelių.', 'Eskizo, nuotraukos arba dizainerio brėžinių.'])]
    ],
    faq: [
      ['Kiek tai kainuoja?', 'Priklauso nuo darbo dydžio ir nuo to, ar reikia brėžinių ir erdvinio vaizdo. Atsiųskite matmenis ir kainą pasakysime prieš apmokėjimą.'],
      ['Ar santechnikas gali iš karto dirbti pagal šiuos brėžinius?', 'Ne iš karto. Pirma jis patikrina vietą, nuolydžius ir pasirinktus prietaisus. Tada pagal vamzdžių sąrašą galima užsakyti medžiagas.'],
      ['Ar jūs atliekate santechnikos darbus?', 'Ne. Mes parengiame sąmatą, brėžinius ir vamzdžių sąrašą. Darbus atlieka jūsų pasirinktas santechnikas.'],
      ['Ar kainos tinka mano miestui ar šaliai?', 'Pavyzdyje – Lietuvos kainos. Jūsų darbui imame jūsų įkainius arba tos vietos, kur vyks darbai, rinkos kainas.']
    ] } },
  ru: { plumbing: {
    title: 'Смета на сантехнику: пример санузла с 3D', desc: 'Пример сметы на сантехнику санузла 20,5 м²: 6 чертежей с размерами, 95,6 м труб, цены и трёхмерный вид, где видна каждая труба.',
    h1: 'Смета на сантехнику: пример санузла с чертежами, трубами и 3D', card: 'Санузел 20,5 м²: 95,6 м труб, 6 чертежей, цены и все трубы в 3D',
    alt: 'Большой готовый санузел: отдельностоящая ванна, стеклянный душ, две раковины, унитаз и биде', cap: 'Изображение создано ИИ по нашей 3D-модели.',
    lead: 'Посмотрите на большой санузел, рассчитанный до последней трубы: где идёт каждая труба, какой она длины и сколько всё стоит. Санузел придуманный, не клиентский.',
    top: top('ru', ['Открыть 3D', 'Смета (PDF)', 'Смета и трубы (Excel)', '6 чертежей (PDF)']),
    secs: [
      ['Трубы до бетонирования пола', real('Тот же санузел до отделки: красные и синие водопроводные трубы на полу, рамы унитаза и биде, коллекторы', 'Изображение создано ИИ по нашей 3D-модели.', 'К каждому прибору от коллектора идёт отдельная труба, поэтому в полу нет соединений, а каждый прибор можно отключить отдельно. Трап душа встроен в стену. Толстые канализационные трубы уже под полом, их видно на чертежах и в 3D.')],
      ['Что видно в смете', table(['Объёмы, без запаса', 'Всего'], [['Водопроводные трубы', '75,5 м'], ['Канализационные трубы', '20,0 м'], ['Линии воды от коллекторов', '11'], ['Выводы канализации', '6'], ['Приборы: ванна, душ, две раковины, унитаз, биде', '6']]) + gap + table(['Цена, рынок Литвы, январь 2027', 'EUR'], [['Трубы, фитинги, коллекторы, рамы и мелкие материалы', '2 251,49'], ['Приборы и смесители', '5 205,97'], ['Работы', '3 612,26'], ['Резерв, 10 %', '1 106,97'], ['Сумма без НДС', '12 176,69', 1], ['Сумма с НДС 21 %', '14 733,79', 1]]) + '<p class="note">Не включено: земляные работы и бетонирование, отделка стен, плитка и гидроизоляция, тёплый пол, электрика, трубы за пределами помещения, бойлер и зеркало. Источники цен указаны в файле Excel.</p>'],
      ['Чертежи с размерами', pics('ru', [[1, 'План санузла'], [2, 'Канализационные трубы'], [3, 'Водопроводные трубы'], [4, 'Левая и правая стены']]) + '<p>В PDF также есть задняя стена и схема коллекторов.</p>'],
      ['Что можно делать в 3D', d3('Трёхмерный вид санузла с прозрачными стенами: синие, красные и коричневые трубы ведут к приборам', 'Трёхмерный вид построен по той же модели, что чертежи и список труб.') + ul(['Нажмите «Проложить трубы» и смотрите, как их прокладывают и как растут метры.', 'Выберите прибор, чтобы увидеть только его трубы и их длину.', 'Можно показать только воду или только канализацию.', 'Можно включить размеры, скрыть трубы за стенами, вращать и приближать вид.'])],
      ['Что проверить перед работами', '<p>Расположение труб, уклоны и высоты сантехник должен проверить на месте и по инструкциям выбранных приборов. Этот пример нужен для объёмов и цен, это не строительный проект.</p>'],
      ['Что нужно для вашего санузла', ul(['Размеры помещения: стены, высота потолка, окно и дверь.', 'Где заходит вода и куда уходит канализация.', 'Список приборов, а если уже выбрали – и модели.', 'Эскиз, фото или чертежи дизайнера.'])]
    ],
    faq: [
      ['Сколько это стоит?', 'Зависит от объёма работы и от того, нужны ли чертежи и 3D. Пришлите размеры, и мы назовём цену до оплаты.'],
      ['Может ли сантехник сразу работать по этим чертежам?', 'Не сразу. Сначала он проверяет место, уклоны и выбранные приборы. После этого по списку труб можно заказывать материалы.'],
      ['Вы выполняете сантехнические работы?', 'Нет. Мы готовим смету, чертежи и список труб. Работы выполняет сантехник, которого вы выберете.'],
      ['Подходят ли цены для моей страны?', 'В примере – цены Литвы. Для вашей работы берём ваши расценки или рыночные цены того места, где будут идти работы.']
    ] } }
};
