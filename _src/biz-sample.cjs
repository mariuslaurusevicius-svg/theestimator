// Darbo pavyzdys: buto elektros sąmata, brėžiniai ir 3D (/contractors/electrical-estimate-example/).
// Butas sugalvotas. Failai – pavyzdys/elektra/, šaltinis – Desktop/Samatos/pavyzdinis-butas/_src. Skaičiai čia turi sutapti su sąmatos failu.
const F = '/pavyzdys/elektra/';
const pics = (l, t) => `<div class="two">${t.map((x, i) => `<a href="${F}breziniai-${l}.pdf#page=${i + 1}" target="_blank" rel="noopener" style="text-decoration:none"><img src="${F}b${i + 1}-${l}.webp" width="1600" height="1131" loading="lazy" decoding="async" alt="${x}" style="display:block;width:100%;height:auto;border:1px solid var(--line);border-radius:8px;background:#fff"><span class="note">${x}</span></a>`).join('')}</div>`;
const table = (h, rows) => `<table><thead><tr><th>${h[0]}</th><th class="n">${h[1]}</th></tr></thead><tbody>${rows.map(([a, b, s]) => `<tr><td>${s ? `<b>${a}</b>` : a}</td><td class="n">${s ? `<b>${b}</b>` : b}</td></tr>`).join('')}</tbody></table>`;
const btn = (href, t, pri, dl) => `<a class="btn${pri ? ' pri' : ''}" href="${href}"${dl ? ' download' : /pdf$/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`;
module.exports = {
  en: { electrical: {
    title: 'Electrical estimate example with drawings and 3D view', desc: 'Sample electrical estimate for a 54 m² apartment: drawings with dimensions, cable lengths, prices and a 3D view of the wiring. Download PDF and Excel.',
    h1: 'Electrical estimate example: drawings, prices and 3D view', card: '54 m² apartment: estimate, 6 drawings and wiring in 3D',
    alt: '3D view of an apartment with transparent walls and coloured electrical cables', cap: 'The 3D view is built from the same model as the drawings and the estimate.',
    lead: 'See what the electrics of a 54 m² one-bedroom apartment look like once they are counted: where the sockets go, how much cable is needed and what it costs. The apartment is made up, not a client\'s home.',
    top: `<div class="cta">${btn(F + '3d-en.html', 'Open the 3D view', 1)}${btn(F + 'samata-en.pdf', 'Estimate (PDF)')}${btn(F + 'samata-en.xlsx', 'Estimate (Excel)', 0, 1)}${btn(F + 'breziniai-en.pdf', '6 drawings (PDF)')}</div>`,
    secs: [
      ['What the estimate shows', table(['Quantities', 'Total'], [['Cable, without allowance', '316 m'], ['Power sockets', '30'], ['Switches', '13'], ['Lights', '22'], ['LED strip', '6.35 m'], ['Circuits in the distribution board', '12']]) + '<div style="height:20px"></div>' + table(['Price, Lithuanian market, December 2026', 'EUR'], [['Labour', '3,416.78'], ['Materials, incl. sundries', '1,090.45'], ['Contingency, 10%', '450.72'], ['Total excl. VAT', '4,957.95', 1], ['Total incl. 21% VAT', '5,999.12', 1]]) + '<p class="note">Not included: the lights, LED strips and drivers themselves, underfloor heating, supply to the apartment, electrical tests, filling and painting over the chases. Price sources are listed in the Excel file.</p>'],
      ['Drawings with dimensions', pics('en', ['Floor plan with dimensions', 'Sockets and outlets', 'Lights and switches', 'Cable routes']) + '<p>The PDF also has the lighting cable routes and the distribution board diagram.</p>'],
      ['How to use the 3D view', '<ul class="list"><li>Press “Lay the cables” and watch every circuit appear, with the metres adding up.</li><li>Choose one circuit to see only its cables and length.</li><li>Make the walls solid, turn on the lights, rotate and zoom with a mouse or your fingers.</li></ul>'],
      ['What we need for your job', '<ul class="list"><li>A floor plan with dimensions, or the designer\'s drawings in PDF.</li><li>Where you want sockets, switches, lights and appliances, if it is not on the plan.</li><li>Wall material and ceiling height.</li><li>Your own rates, if you want them used.</li></ul><p>If the drawings contradict each other or something is missing, we send you a list of questions.</p>']
    ],
    faq: [
      ['How much does it cost?', 'An estimate for an apartment up to 70 m² is €79 excl. VAT (€95.59 incl. VAT). Drawings with cable routes and a 3D view are priced separately: send us the plan and we will tell you the price before you pay.'],
      ['Is this an electrical design?', 'No. It is a layout for counting quantities and prices. A certified electrician must check it before work starts. If your job needs an official electrical design, order it from a certified designer.'],
      ['Can I get it in another language?', 'Yes. This sample is in English, Lithuanian and Russian. Tell us in the order if you need another language.'],
      ['Do the prices apply in my country?', 'The sample uses Lithuanian prices. For your job we use your own rates or the market rates of the place where the work is done.']
    ] } },
  lt: { electrical: {
    title: 'Buto elektros sąmata: pavyzdys su brėžiniais ir 3D', desc: 'Elektros darbų sąmatos pavyzdys 54 m² butui: brėžiniai su matmenimis, kabelių ilgiai, kainos ir erdvinis vaizdas. Atsisiųskite PDF ir Excel.',
    h1: 'Buto elektros sąmata: pavyzdys su brėžiniais ir erdviniu vaizdu', card: '54 m² butas: sąmata, 6 brėžiniai ir kabeliai erdviniame vaizde',
    alt: 'Erdvinis buto vaizdas: permatomos sienos ir spalvoti elektros kabeliai', cap: 'Erdvinis vaizdas padarytas iš to paties modelio kaip brėžiniai ir sąmata.',
    lead: 'Pažiūrėkite, kaip atrodo suskaičiuota 54 m² dviejų kambarių buto elektra: kur bus lizdai, kiek reikės kabelio ir kiek tai kainuos. Butas sugalvotas, ne kliento.',
    top: `<div class="cta">${btn(F + '3d-lt.html', 'Atidaryti erdvinį vaizdą', 1)}${btn(F + 'samata-lt.pdf', 'Sąmata (PDF)')}${btn(F + 'samata-lt.xlsx', 'Sąmata (Excel)', 0, 1)}${btn(F + 'breziniai-lt.pdf', '6 brėžiniai (PDF)')}</div>`,
    secs: [
      ['Kas matyti sąmatoje', table(['Kiekiai', 'Iš viso'], [['Kabeliai, be atsargos', '316 m'], ['Kištukiniai lizdai', '30'], ['Jungikliai', '13'], ['Šviestuvai', '22'], ['LED juosta', '6,35 m'], ['Skydelio grandinės', '12']]) + '<div style="height:20px"></div>' + table(['Kaina, Lietuvos rinka, 2026 m. gruodis', 'EUR'], [['Darbai', '3 416,78'], ['Medžiagos, su smulkiomis', '1 090,45'], ['Rezervas, 10 %', '450,72'], ['Suma be PVM', '4 957,95', 1], ['Suma su 21 % PVM', '5 999,12', 1]]) + '<p class="note">Neįskaičiuota: patys šviestuvai, LED juostos ir maitinimo šaltiniai, grindų šildymas, įvadas iki buto, varžų matavimai, vagų užtaisymas ir dažymas. Kainų šaltiniai surašyti Excel faile.</p>'],
      ['Brėžiniai su matmenimis', pics('lt', ['Planas su matmenimis', 'Lizdai ir išvadai', 'Šviesa ir jungikliai', 'Kabelių keliai']) + '<p>PDF faile dar yra šviesos kabelių keliai ir skydelio schema.</p>'],
      ['Ką galima daryti erdviniame vaizde', '<ul class="list"><li>Paspauskite „Tiesti kabelius“ ir žiūrėkite, kaip atsiranda kiekviena grandinė ir skaičiuojami metrai.</li><li>Pasirinkite vieną grandinę ir matysite tik jos kabelius ir ilgį.</li><li>Sienas galima padaryti nepermatomas, įjungti šviestuvus, butą sukti ir didinti pele ar pirštais.</li></ul>'],
      ['Ko reikia jūsų darbui', '<ul class="list"><li>Plano su matmenimis arba dizainerio brėžinių PDF.</li><li>Kur norite lizdų, jungiklių, šviestuvų ir prietaisų, jei plane to nėra.</li><li>Sienų medžiagos ir lubų aukščio.</li><li>Jūsų įkainių, jei norite skaičiuoti pagal juos.</li></ul><p>Jei brėžiniai vienas kitam prieštarauja ar kažko trūksta, atsiunčiame klausimų sąrašą.</p>']
    ],
    faq: [
      ['Kiek tai kainuoja?', 'Buto iki 70 m² sąmata – 79 € be PVM (95,59 € su PVM). Brėžinių su kabelių keliais ir erdvinio vaizdo kaina – atskira: atsiųskite planą ir kainą pasakysime prieš apmokėjimą.'],
      ['Ar tai elektros projektas?', 'Ne. Tai schema kiekiams ir kainoms suskaičiuoti. Prieš darbus ją turi patikrinti atestuotas elektrikas. Jei jūsų darbui reikia elektros projekto, jį rengia atestuotas projektuotojas.'],
      ['Ar galima gauti kita kalba?', 'Taip. Šis pavyzdys yra lietuvių, anglų ir rusų kalbomis. Jei reikia kitos kalbos, parašykite užsakyme.'],
      ['Ar kainos tinka mano miestui ar šaliai?', 'Pavyzdyje – Lietuvos kainos. Jūsų darbui imame jūsų įkainius arba tos vietos, kur vyks darbai, rinkos kainas.']
    ] } },
  ru: { electrical: {
    title: 'Смета на электрику квартиры: пример с чертежами и 3D', desc: 'Пример сметы на электрику квартиры 54 м²: чертежи с размерами, длина кабеля, цены и трёхмерный вид проводки. Скачайте PDF и Excel.',
    h1: 'Смета на электрику квартиры: пример с чертежами и 3D', card: 'Квартира 54 м²: смета, 6 чертежей и кабели в 3D',
    alt: 'Трёхмерный вид квартиры: прозрачные стены и цветные электрические кабели', cap: 'Трёхмерный вид построен по той же модели, что чертежи и смета.',
    lead: 'Посмотрите, как выглядит рассчитанная электрика двухкомнатной квартиры 54 м²: где будут розетки, сколько нужно кабеля и сколько это стоит. Квартира придуманная, не клиентская.',
    top: `<div class="cta">${btn(F + '3d-ru.html', 'Открыть 3D', 1)}${btn(F + 'samata-ru.pdf', 'Смета (PDF)')}${btn(F + 'samata-ru.xlsx', 'Смета (Excel)', 0, 1)}${btn(F + 'breziniai-ru.pdf', '6 чертежей (PDF)')}</div>`,
    secs: [
      ['Что видно в смете', table(['Объёмы', 'Всего'], [['Кабель, без запаса', '316 м'], ['Розетки', '30'], ['Выключатели', '13'], ['Светильники', '22'], ['Светодиодная лента', '6,35 м'], ['Группы в щитке', '12']]) + '<div style="height:20px"></div>' + table(['Цена, рынок Литвы, декабрь 2026', 'EUR'], [['Работы', '3 416,78'], ['Материалы, включая мелкие', '1 090,45'], ['Резерв, 10 %', '450,72'], ['Сумма без НДС', '4 957,95', 1], ['Сумма с НДС 21 %', '5 999,12', 1]]) + '<p class="note">Не включено: сами светильники, светодиодные ленты и блоки питания, тёплый пол, ввод в квартиру, замеры сопротивления, заделка штроб и покраска. Источники цен указаны в файле Excel.</p>'],
      ['Чертежи с размерами', pics('ru', ['План с размерами', 'Розетки и выводы', 'Свет и выключатели', 'Трассы кабеля']) + '<p>В PDF также есть трассы кабеля для света и схема щитка.</p>'],
      ['Что можно делать в 3D', '<ul class="list"><li>Нажмите «Проложить кабели» и смотрите, как появляется каждая группа и растёт число метров.</li><li>Выберите одну группу, чтобы увидеть только её кабели и длину.</li><li>Стены можно сделать непрозрачными, включить свет, вращать и приближать квартиру мышью или пальцами.</li></ul>'],
      ['Что нужно для вашей работы', '<ul class="list"><li>План с размерами или чертежи дизайнера в PDF.</li><li>Где нужны розетки, выключатели, светильники и техника, если этого нет на плане.</li><li>Материал стен и высота потолка.</li><li>Ваши расценки, если хотите считать по ним.</li></ul><p>Если чертежи противоречат друг другу или чего-то не хватает, мы пришлём список вопросов.</p>']
    ],
    faq: [
      ['Сколько это стоит?', 'Смета на квартиру до 70 м² – 79 € без НДС (95,59 € с НДС). Чертежи с трассами кабеля и 3D оцениваются отдельно: пришлите план, и мы назовём цену до оплаты.'],
      ['Это проект электроснабжения?', 'Нет. Это схема для расчёта объёмов и цен. Перед работами её должен проверить аттестованный электрик. Если для вашей работы нужен проект, его готовит аттестованный проектировщик.'],
      ['Можно получить на другом языке?', 'Да. Этот пример есть на русском, литовском и английском. Если нужен другой язык, напишите об этом в заказе.'],
      ['Подходят ли цены для моей страны?', 'В примере – цены Литвы. Для вашей работы берём ваши расценки или рыночные цены того места, где будут идти работы.']
    ] } }
};
