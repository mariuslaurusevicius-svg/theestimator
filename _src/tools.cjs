// Skaičiuoklių puslapių generatorius: node _src/tools.cjs
// Sukuria tools/ (EN), lt/tools/, ru/tools/ – po sąrašą ir 4 skaičiuokles.
// Tekstus keisti čia, ne sugeneruotuose HTML. Aplankas _src į svetainę nepatenka (Jekyll praleidžia _ aplankus).
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const SITE = 'https://theestimator.eu';
const LANGS = ['en', 'lt', 'ru'];
const pre = l => (l === 'en' ? '' : '/' + l);
// Užsakymo formos inkaras kiekvienos kalbos pradžios puslapyje
const ORD = { en: 'order', lt: 'uzsakyti', ru: 'zakaz' };
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const COMMON = {
  en: {
    tools: 'Calculators', home: 'Home', back: 'Back to the site', order: 'Order an estimate', units: 'Units', metric: 'Metric (m, cm, kg, L)', imperial: 'Imperial (ft, in, lb, gal)',
    result: 'Result', how: 'How it is calculated', faq: 'FAQ', other: 'Other calculators', privacy: 'Privacy policy', terms: 'Terms of service',
    local: 'Everything is calculated in your browser – nothing you enter is sent anywhere.',
    ctaH: 'Need the whole job priced?', ctaP: 'Send the drawings and photos – we calculate every m², work item and material and send you a full estimate in Excel and PDF, in your company\'s name. Within 1 business day, from €49 excl. VAT.',
    seller: 'Service provided by MB Tomeris, company code 304221999, VAT code LT100021289416, Marių g. 16-209a, 52250 Kaunas, Lithuania', contact: 'Contact:',
    idxTitle: 'Free construction calculators – tiles, paint, drywall, plaster', idxDesc: 'Free building material calculators: tiles and grout, paint, drywall boards and studs, plaster and skim coat. Metric and imperial units, results instantly.',
    idxH1: 'Free construction material calculators', idxLead: 'Quick quantities for the most common finishing jobs. For a full job – every work item and material from the drawings – order an estimate.'
  },
  lt: {
    tools: 'Skaičiuoklės', home: 'Pradžia', back: 'Grįžti į svetainę', order: 'Užsakyti sąmatą', units: 'Vienetai', metric: '', imperial: '',
    result: 'Rezultatas', how: 'Kaip skaičiuojama', faq: 'DUK', other: 'Kitos skaičiuoklės', privacy: 'Privatumo politika', terms: 'Paslaugos sąlygos',
    local: 'Viskas skaičiuojama jūsų naršyklėje – įvesti duomenys niekur nesiunčiami.',
    ctaH: 'Reikia viso darbo sąmatos?', ctaP: 'Atsiųskite brėžinius ir nuotraukas – suskaičiuosime kiekvieną m², darbą ir medžiagą ir atsiųsime visą sąmatą Excel ir PDF formatu jūsų įmonės vardu. Per 1 darbo dieną, nuo 49 € be PVM.',
    seller: 'Paslaugą teikia MB Tomeris, įmonės kodas 304221999, PVM kodas LT100021289416, Marių g. 16-209a, 52250 Kaunas', contact: 'Kontaktai:',
    idxTitle: 'Statybinių medžiagų skaičiuoklės – plytelės, dažai, gipsas, glaistas', idxDesc: 'Nemokamos statybinių medžiagų skaičiuoklės: plytelės ir klijai, dažai, gipso kartono plokštės ir profiliai, tinkas ir glaistas. Rezultatas iškart.',
    idxH1: 'Nemokamos statybinių medžiagų skaičiuoklės', idxLead: 'Greiti kiekiai dažniausiems apdailos darbams. Visam darbui – kiekvienam darbui ir medžiagai pagal brėžinius – užsakykite sąmatą.'
  },
  ru: {
    tools: 'Калькуляторы', home: 'Главная', back: 'Вернуться на сайт', order: 'Заказать смету', units: 'Единицы', metric: '', imperial: '',
    result: 'Результат', how: 'Как считается', faq: 'Вопросы', other: 'Другие калькуляторы', privacy: 'Политика конфиденциальности', terms: 'Условия услуги',
    local: 'Всё считается в вашем браузере — введённые данные никуда не отправляются.',
    ctaH: 'Нужна смета на всю работу?', ctaP: 'Пришлите чертежи и фото — посчитаем каждый м², работу и материал и пришлём полную смету в Excel и PDF от имени вашей компании. За 1 рабочий день, от 49 € без НДС.',
    seller: 'Услугу оказывает MB Tomeris, код предприятия 304221999, код НДС LT100021289416, Marių g. 16-209a, 52250 Kaunas, Литва', contact: 'Контакты:',
    idxTitle: 'Строительные калькуляторы — плитка, краска, гипсокартон, штукатурка', idxDesc: 'Бесплатные калькуляторы строительных материалов: плитка и затирка, краска, гипсокартон и профили, штукатурка и шпаклёвка. Результат сразу.',
    idxH1: 'Бесплатные калькуляторы строительных материалов', idxLead: 'Быстрый расчёт для самых частых отделочных работ. Для всей работы — каждой работы и материала по чертежам — закажите смету.'
  }
};

// Laukas: [id, etiketė, numatyta reikšmė, dim (len|area|size|cov) arba '', papildomas užrašas]
const f = (id, label, val, dim, extra) => ({ id, label, val, dim, extra });
const u = d => (d ? ` <span data-u="${d}"></span>` : '');

const CALCS = {
  tile: {
    slug: 'tile-calculator',
    en: {
      title: 'Tile Calculator – tiles, boxes, adhesive and grout (m² / ft²)',
      desc: 'Free tile calculator: how many tiles and boxes you need for a floor or wall, plus tile adhesive and grout in kg. Joints, waste and openings included. Metric and imperial.',
      h1: 'Tile calculator', lead: 'How many tiles, boxes, how much adhesive and grout for a floor or a wall. Enter the surface, the tile size and the joint – the result updates as you type.',
      fields: [f('L', 'Surface length', '4', 'len'), f('W', 'Surface width (or wall height)', '3', 'len'), f('open', 'Minus openings and areas not tiled', '0', 'area'),
        f('tl', 'Tile length', '60', 'size'), f('tw', 'Tile width', '30', 'size'), f('joint', 'Joint width, mm', '3', ''), f('thick', 'Tile thickness, mm', '9', ''),
        f('waste', 'Cutting waste, %', '10', '', '10% straight lay, 15% diagonal or herringbone'), f('perbox', 'Tiles per box (optional)', '', ''), f('adh', 'Adhesive, kg per m²', '4', '', 'check the bag: usually 3–5 kg/m²')],
      out: [['o_area', 'Area to tile', 'area'], ['o_tiles', 'Tiles, incl. waste', ''], ['o_boxes', 'Boxes', ''], ['o_adh', 'Tile adhesive', 'mass'], ['o_grout', 'Grout', 'mass']],
      how: ['<b>Area</b> = length × width − openings.', '<b>Tiles</b> = area × (1 + waste %) ÷ area of one tile with its joint, rounded up.', '<b>Adhesive</b> = area × kg per m² from the bag (a 10 mm notched trowel uses about 4 kg/m²).', '<b>Grout, kg</b> = area × (A + B) ÷ (A × B) × tile thickness × joint width × 1.6, where A and B are the tile sides in mm – the formula grout manufacturers use.'],
      faq: [['How much extra tile should I buy?', 'About 10% for a straight lay and 15% for diagonal, herringbone or many cuts. Keep a few spare tiles from the same batch for future repairs.'],
        ['Does the calculator count the joints?', 'Yes. Each tile is counted with its joint, so wider joints mean slightly fewer tiles and more grout.'],
        ['How do I count a whole bathroom?', 'Count each wall and the floor separately (or add their areas) and subtract the door, the bath and anything not tiled. Or send us the drawings – we price the whole bathroom, including waterproofing and every layer.']]
    },
    lt: {
      title: 'Plytelių skaičiuoklė – plytelės, dėžės, klijai ir glaistas',
      desc: 'Nemokama plytelių skaičiuoklė: kiek plytelių ir dėžių reikia grindims ar sienai, kiek klijų ir siūlių glaisto kg. Su siūlėmis, atliekomis ir angomis.',
      h1: 'Plytelių skaičiuoklė', lead: 'Kiek plytelių, dėžių, klijų ir siūlių glaisto reikia grindims ar sienai. Įveskite paviršių, plytelės dydį ir siūlę – rezultatas keičiasi iškart.',
      fields: [f('L', 'Paviršiaus ilgis', '4', 'len'), f('W', 'Paviršiaus plotis (arba sienos aukštis)', '3', 'len'), f('open', 'Atimti angas ir neklijuojamas vietas', '0', 'area'),
        f('tl', 'Plytelės ilgis', '60', 'size'), f('tw', 'Plytelės plotis', '30', 'size'), f('joint', 'Siūlės plotis, mm', '3', ''), f('thick', 'Plytelės storis, mm', '9', ''),
        f('waste', 'Atraižos, %', '10', '', '10 % tiesiai, 15 % įstrižai ar eglute'), f('perbox', 'Plytelių dėžėje (nebūtina)', '', ''), f('adh', 'Klijai, kg/m²', '4', '', 'žr. maišą: dažniausiai 3–5 kg/m²')],
      out: [['o_area', 'Klijuojamas plotas', 'area'], ['o_tiles', 'Plytelių su atraižomis', ''], ['o_boxes', 'Dėžių', ''], ['o_adh', 'Plytelių klijai', 'mass'], ['o_grout', 'Siūlių glaistas', 'mass']],
      how: ['<b>Plotas</b> = ilgis × plotis − angos.', '<b>Plytelės</b> = plotas × (1 + atraižų %) ÷ vienos plytelės su siūle plotas, apvalinama į didesnę pusę.', '<b>Klijai</b> = plotas × kg/m² nuo maišo (10 mm dantyta mentele – apie 4 kg/m²).', '<b>Siūlių glaistas, kg</b> = plotas × (A + B) ÷ (A × B) × plytelės storis × siūlės plotis × 1,6; A ir B – plytelės kraštinės mm. Tokią formulę naudoja glaisto gamintojai.'],
      faq: [['Kiek plytelių pirkti atsargai?', 'Apie 10 % klojant tiesiai ir 15 % – įstrižai, eglute ar kai daug pjovimų. Kelias plyteles iš tos pačios partijos pasilikite remontui.'],
        ['Ar skaičiuoklė įvertina siūles?', 'Taip. Kiekviena plytelė skaičiuojama su siūle, todėl platesnė siūlė – šiek tiek mažiau plytelių ir daugiau glaisto.'],
        ['Kaip suskaičiuoti visą vonios kambarį?', 'Skaičiuokite kiekvieną sieną ir grindis atskirai (arba sudėkite jų plotus), atimkite duris, vonią ir neklijuojamas vietas. Arba atsiųskite brėžinius – suskaičiuosime visą vonią su hidroizoliacija ir kiekvienu sluoksniu.']]
    },
    ru: {
      title: 'Калькулятор плитки — плитка, коробки, клей и затирка',
      desc: 'Бесплатный калькулятор плитки: сколько плитки и коробок нужно на пол или стену, сколько плиточного клея и затирки в кг. С учётом швов, подрезки и проёмов.',
      h1: 'Калькулятор плитки', lead: 'Сколько плитки, коробок, клея и затирки нужно на пол или стену. Введите поверхность, размер плитки и шов — результат меняется сразу.',
      fields: [f('L', 'Длина поверхности', '4', 'len'), f('W', 'Ширина поверхности (или высота стены)', '3', 'len'), f('open', 'Минус проёмы и места без плитки', '0', 'area'),
        f('tl', 'Длина плитки', '60', 'size'), f('tw', 'Ширина плитки', '30', 'size'), f('joint', 'Ширина шва, мм', '3', ''), f('thick', 'Толщина плитки, мм', '9', ''),
        f('waste', 'Запас на подрезку, %', '10', '', '10 % — прямая укладка, 15 % — диагональ или ёлочка'), f('perbox', 'Плиток в коробке (необязательно)', '', ''), f('adh', 'Клей, кг/м²', '4', '', 'см. мешок: обычно 3–5 кг/м²')],
      out: [['o_area', 'Площадь укладки', 'area'], ['o_tiles', 'Плиток с запасом', ''], ['o_boxes', 'Коробок', ''], ['o_adh', 'Плиточный клей', 'mass'], ['o_grout', 'Затирка', 'mass']],
      how: ['<b>Площадь</b> = длина × ширина − проёмы.', '<b>Плитка</b> = площадь × (1 + запас %) ÷ площадь одной плитки со швом, с округлением вверх.', '<b>Клей</b> = площадь × кг/м² с мешка (зубчатый шпатель 10 мм — около 4 кг/м²).', '<b>Затирка, кг</b> = площадь × (A + B) ÷ (A × B) × толщина плитки × ширина шва × 1,6; A и B — стороны плитки в мм. Эту формулу используют производители затирки.'],
      faq: [['Сколько плитки брать с запасом?', 'Около 10 % при прямой укладке и 15 % — по диагонали, ёлочкой или при большом количестве резов. Оставьте несколько плиток из той же партии для ремонта.'],
        ['Учитывает ли калькулятор швы?', 'Да. Каждая плитка считается вместе со швом, поэтому чем шире шов, тем немного меньше плитки и больше затирки.'],
        ['Как посчитать всю ванную?', 'Считайте каждую стену и пол отдельно (или сложите их площади), вычтите дверь, ванну и места без плитки. Или пришлите чертежи — посчитаем всю ванную с гидроизоляцией и каждым слоем.']]
    }
  },
  paint: {
    slug: 'paint-calculator',
    en: {
      title: 'Paint Calculator – how much paint for a room (litres / gallons)',
      desc: 'Free paint calculator: how much paint you need for the walls and ceiling of a room. Doors, windows and number of coats included. Litres and US gallons.',
      h1: 'Paint calculator', lead: 'How much paint for the walls and ceiling of a room. Enter the room size, doors and windows, number of coats and the coverage from the tin.',
      fields: [f('L', 'Room length', '4', 'len'), f('W', 'Room width', '3.5', 'len'), f('H', 'Wall height', '2.7', 'len'), f('doors', 'Doors', '1', '', 'each about 1.9 m² (20 ft²)'), f('windows', 'Windows', '1', '', 'each about 1.5 m² (16 ft²)'),
        f('coats', 'Coats', '2', ''), f('cov', 'Coverage per coat', '10', 'cov', 'see the tin: usually 8–12 m²/L (350–400 ft²/gal)')],
      check: ['ceil', 'Paint the ceiling too'],
      out: [['o_walls', 'Wall area', 'area'], ['o_ceil', 'Ceiling area', 'area'], ['o_total', 'Area to paint', 'area'], ['o_paint', 'Paint needed', 'vol']],
      how: ['<b>Walls</b> = 2 × (length + width) × height − doors × 1.9 m² − windows × 1.5 m².', '<b>Ceiling</b> = length × width.', '<b>Paint</b> = area × coats ÷ coverage per coat (from the tin).', 'Rough or new plaster absorbs more – prime it first or use the lower coverage figure.'],
      faq: [['How many coats of paint do I need?', 'Usually two. One coat may be enough when repainting the same colour on a sound surface; a big colour change or fresh plaster may need three or a primer.'],
        ['What coverage should I enter?', 'Take it from the tin or the data sheet – most interior emulsions give 8–12 m² per litre per coat (about 350–400 ft² per US gallon).'],
        ['Does it include primer?', 'No. Count primer separately with its own coverage, often 8–10 m² per litre. A full estimate from us lists primer, filler, tape and every coat as separate lines.']]
    },
    lt: {
      title: 'Dažų skaičiuoklė – kiek dažų reikia kambariui',
      desc: 'Nemokama dažų skaičiuoklė: kiek litrų dažų reikia kambario sienoms ir lubomis. Su durimis, langais ir sluoksnių skaičiumi.',
      h1: 'Dažų skaičiuoklė', lead: 'Kiek dažų reikia kambario sienoms ir luboms. Įveskite kambario matmenis, duris ir langus, sluoksnių skaičių ir išeigą nuo skardinės.',
      fields: [f('L', 'Kambario ilgis', '4', 'len'), f('W', 'Kambario plotis', '3.5', 'len'), f('H', 'Sienų aukštis', '2.7', 'len'), f('doors', 'Durų', '1', '', 'kiekvienos apie 1,9 m²'), f('windows', 'Langų', '1', '', 'kiekvieno apie 1,5 m²'),
        f('coats', 'Sluoksnių', '2', ''), f('cov', 'Išeiga vienam sluoksniui', '10', 'cov', 'žr. skardinę: dažniausiai 8–12 m²/l')],
      check: ['ceil', 'Dažyti ir lubas'],
      out: [['o_walls', 'Sienų plotas', 'area'], ['o_ceil', 'Lubų plotas', 'area'], ['o_total', 'Dažomas plotas', 'area'], ['o_paint', 'Reikia dažų', 'vol']],
      how: ['<b>Sienos</b> = 2 × (ilgis + plotis) × aukštis − durys × 1,9 m² − langai × 1,5 m².', '<b>Lubos</b> = ilgis × plotis.', '<b>Dažai</b> = plotas × sluoksniai ÷ vieno sluoksnio išeiga (nuo skardinės).', 'Šiurkštus ar naujas tinkas sugeria daugiau – pirmiausia gruntuokite arba imkite mažesnę išeigą.'],
      faq: [['Kiek sluoksnių dažyti?', 'Dažniausiai du. Perdažant ta pačia spalva tvirtą paviršių gali užtekti vieno; keičiant spalvą ar ant naujo glaisto gali reikėti trijų arba grunto.'],
        ['Kokią išeigą įvesti?', 'Imkite nuo skardinės ar techninio lapo – dauguma vidaus dažų dengia 8–12 m² litru vienu sluoksniu.'],
        ['Ar įskaičiuotas gruntas?', 'Ne. Gruntą skaičiuokite atskirai pagal jo išeigą, dažnai 8–10 m²/l. Mūsų sąmatoje gruntas, glaistas, juostos ir kiekvienas sluoksnis – atskiros eilutės.']]
    },
    ru: {
      title: 'Калькулятор краски — сколько краски нужно на комнату',
      desc: 'Бесплатный калькулятор краски: сколько литров краски нужно на стены и потолок комнаты. С учётом дверей, окон и количества слоёв.',
      h1: 'Калькулятор краски', lead: 'Сколько краски нужно на стены и потолок комнаты. Введите размеры комнаты, двери и окна, количество слоёв и расход с банки.',
      fields: [f('L', 'Длина комнаты', '4', 'len'), f('W', 'Ширина комнаты', '3.5', 'len'), f('H', 'Высота стен', '2.7', 'len'), f('doors', 'Дверей', '1', '', 'каждая около 1,9 м²'), f('windows', 'Окон', '1', '', 'каждое около 1,5 м²'),
        f('coats', 'Слоёв', '2', ''), f('cov', 'Расход на один слой', '10', 'cov', 'см. банку: обычно 8–12 м²/л')],
      check: ['ceil', 'Красить и потолок'],
      out: [['o_walls', 'Площадь стен', 'area'], ['o_ceil', 'Площадь потолка', 'area'], ['o_total', 'Окрашиваемая площадь', 'area'], ['o_paint', 'Нужно краски', 'vol']],
      how: ['<b>Стены</b> = 2 × (длина + ширина) × высота − двери × 1,9 м² − окна × 1,5 м².', '<b>Потолок</b> = длина × ширина.', '<b>Краска</b> = площадь × слои ÷ расход на один слой (с банки).', 'Шероховатая или свежая штукатурка впитывает больше — сначала загрунтуйте или берите меньший расход.'],
      faq: [['Сколько слоёв краски нужно?', 'Обычно два. При перекраске в тот же цвет по прочной поверхности может хватить одного; при смене цвета или по свежей шпаклёвке может понадобиться три слоя или грунт.'],
        ['Какой расход вводить?', 'Берите с банки или из технического листа — большинство интерьерных красок покрывают 8–12 м² литром за один слой.'],
        ['Учтён ли грунт?', 'Нет. Грунт считайте отдельно по его расходу, часто 8–10 м²/л. В нашей смете грунт, шпаклёвка, ленты и каждый слой — отдельные строки.']]
    }
  },
  drywall: {
    slug: 'drywall-calculator',
    en: {
      title: 'Drywall Calculator – plasterboard sheets, screws, studs, tape',
      desc: 'Free drywall (plasterboard) calculator: boards for walls and ceilings, plus screws, tape, compound, studs and track. Metric and imperial sheets.',
      h1: 'Drywall (plasterboard) calculator', lead: 'How many boards, screws, how much tape and joint compound – and for a stud partition, how many studs and track. Pick the job, the board size and the number of layers.',
      mode: ['Job', [['wall', 'Wall lining (one side)'], ['part', 'Stud partition (boards both sides)'], ['ceil', 'Ceiling']]],
      fields: [f('L', '<span data-mode="wall">Wall length</span><span data-mode="ceil" hidden>Ceiling length</span>', '5', 'len'), f('H', '<span data-mode="wall">Wall height</span><span data-mode="ceil" hidden>Ceiling width</span>', '2.7', 'len'), f('open', 'Minus openings', '0', 'area'), f('waste', 'Waste, %', '10', '')],
      board: 'Board size', layers: ['Layers of board per side', '1 layer', '2 layers'], spacing: ['Stud spacing', '600 mm (24 in)', '400 mm (16 in)'],
      out: [['o_area', 'Area to board', 'area'], ['o_boards', 'Boards, incl. waste', ''], ['o_screws', 'Drywall screws, approx.', ''], ['o_tape', 'Joint tape, approx.', 'tape'], ['o_comp', 'Joint compound, approx.', 'mass'], ['o_studs', 'Studs', '', 'r_studs'], ['o_studlen', 'Studs, total length', 'tape', 'r_studs'], ['o_track', 'Floor and ceiling track', 'tape', 'r_track']],
      how: ['<b>Area</b> = length × height − openings (both sides for a partition).', '<b>Boards</b> = area × layers × (1 + waste %) ÷ area of one board, rounded up.', '<b>Screws</b> ≈ 11 per m² of board (about 1 per ft²) at 250 mm (10 in) spacing.', '<b>Tape</b> ≈ 1.2 m per m² and <b>ready-mixed compound</b> ≈ 0.7 kg per m² of finished surface – check your product.', '<b>Studs</b> = length ÷ spacing + 1; <b>track</b> = 2 × wall length (floor and ceiling).'],
      faq: [['What size drywall sheet should I use?', 'The one closest to your wall height avoids horizontal joints: 2.5–3.0 m (8–12 ft) boards for most rooms. In the UK and EU boards are 1200 mm wide, in the US 4 ft.'],
        ['How much waste should I allow?', 'About 10% for simple walls, 15% for many openings, sloped ceilings or short offcuts.'],
        ['Does it include insulation and corner beads?', 'No – only boards, fixings, jointing and framing. A full estimate from us includes insulation, beads, primer and every work item.']]
    },
    lt: {
      title: 'Gipso kartono skaičiuoklė – plokštės, varžtai, profiliai',
      desc: 'Nemokama gipso kartono skaičiuoklė: kiek plokščių reikia sienai, pertvarai ar luboms, kiek varžtų, juostos, glaisto ir profilių.',
      h1: 'Gipso kartono skaičiuoklė', lead: 'Kiek plokščių, varžtų, juostos ir glaisto – o pertvarai ir kiek profilių. Pasirinkite darbą, plokštės dydį ir sluoksnių skaičių.',
      mode: ['Darbas', [['wall', 'Sienos apkalimas (viena pusė)'], ['part', 'Pertvara (apkalama iš abiejų pusių)'], ['ceil', 'Lubos']]],
      fields: [f('L', '<span data-mode="wall">Sienos ilgis</span><span data-mode="ceil" hidden>Lubų ilgis</span>', '5', 'len'), f('H', '<span data-mode="wall">Sienos aukštis</span><span data-mode="ceil" hidden>Lubų plotis</span>', '2.7', 'len'), f('open', 'Atimti angas', '0', 'area'), f('waste', 'Atliekos, %', '10', '')],
      board: 'Plokštės dydis', layers: ['Plokščių sluoksnių vienoje pusėje', '1 sluoksnis', '2 sluoksniai'], spacing: ['Statramsčių žingsnis', '600 mm', '400 mm'],
      out: [['o_area', 'Apkalamas plotas', 'area'], ['o_boards', 'Plokščių su atliekomis', ''], ['o_screws', 'Varžtų, apytiksliai', ''], ['o_tape', 'Siūlių juostos, apytiksliai', 'tape'], ['o_comp', 'Siūlių glaisto, apytiksliai', 'mass'], ['o_studs', 'Statramsčių (CW)', '', 'r_studs'], ['o_studlen', 'Statramsčių ilgis iš viso', 'tape', 'r_studs'], ['o_track', 'Kreipiančiųjų (UW) ilgis', 'tape', 'r_track']],
      how: ['<b>Plotas</b> = ilgis × aukštis − angos (pertvarai – abi pusės).', '<b>Plokštės</b> = plotas × sluoksniai × (1 + atliekų %) ÷ vienos plokštės plotas, apvalinama į didesnę pusę.', '<b>Varžtai</b> ≈ 11 vnt. m² plokštės, kai žingsnis 250 mm.', '<b>Juosta</b> ≈ 1,2 m/m² ir <b>paruoštas glaistas</b> ≈ 0,7 kg/m² baigto paviršiaus – tikrinkite savo produktą.', '<b>Statramsčiai</b> = ilgis ÷ žingsnis + 1; <b>kreipiantieji</b> = 2 × sienos ilgis (grindys ir lubos).'],
      faq: [['Kokio dydžio plokštes rinktis?', 'Artimiausias sienos aukščiui – tada nebus horizontalių siūlių: dažniausiai 2,5–3,0 m ilgio ir 1200 mm pločio.'],
        ['Kiek atliekų pridėti?', 'Apie 10 % paprastoms sienoms, 15 % – kai daug angų, nuožulnios lubos ar trumpos atraižos.'],
        ['Ar įskaičiuota izoliacija ir kampai?', 'Ne – tik plokštės, tvirtinimas, siūlės ir karkasas. Mūsų sąmatoje – ir izoliacija, kampai, gruntas bei kiekvienas darbas.']]
    },
    ru: {
      title: 'Калькулятор гипсокартона — листы, саморезы, профили',
      desc: 'Бесплатный калькулятор гипсокартона: сколько листов нужно на стену, перегородку или потолок, сколько саморезов, ленты, шпаклёвки и профилей.',
      h1: 'Калькулятор гипсокартона', lead: 'Сколько листов, саморезов, ленты и шпаклёвки — а для перегородки и сколько профилей. Выберите работу, размер листа и количество слоёв.',
      mode: ['Работа', [['wall', 'Обшивка стены (одна сторона)'], ['part', 'Перегородка (обшивка с двух сторон)'], ['ceil', 'Потолок']]],
      fields: [f('L', '<span data-mode="wall">Длина стены</span><span data-mode="ceil" hidden>Длина потолка</span>', '5', 'len'), f('H', '<span data-mode="wall">Высота стены</span><span data-mode="ceil" hidden>Ширина потолка</span>', '2.7', 'len'), f('open', 'Минус проёмы', '0', 'area'), f('waste', 'Запас, %', '10', '')],
      board: 'Размер листа', layers: ['Слоёв листа с одной стороны', '1 слой', '2 слоя'], spacing: ['Шаг стоек', '600 мм', '400 мм'],
      out: [['o_area', 'Площадь обшивки', 'area'], ['o_boards', 'Листов с запасом', ''], ['o_screws', 'Саморезов, примерно', ''], ['o_tape', 'Ленты для швов, примерно', 'tape'], ['o_comp', 'Шпаклёвки для швов, примерно', 'mass'], ['o_studs', 'Стоечных профилей (CW)', '', 'r_studs'], ['o_studlen', 'Длина стоек всего', 'tape', 'r_studs'], ['o_track', 'Направляющий профиль (UW)', 'tape', 'r_track']],
      how: ['<b>Площадь</b> = длина × высота − проёмы (для перегородки — обе стороны).', '<b>Листы</b> = площадь × слои × (1 + запас %) ÷ площадь одного листа, с округлением вверх.', '<b>Саморезы</b> ≈ 11 шт. на м² листа при шаге 250 мм.', '<b>Лента</b> ≈ 1,2 м/м² и <b>готовая шпаклёвка</b> ≈ 0,7 кг/м² готовой поверхности — проверьте свой продукт.', '<b>Стойки</b> = длина ÷ шаг + 1; <b>направляющие</b> = 2 × длина стены (пол и потолок).'],
      faq: [['Какой размер листа выбрать?', 'Ближайший к высоте стены — тогда не будет горизонтальных швов: чаще всего листы длиной 2,5–3,0 м и шириной 1200 мм.'],
        ['Какой запас закладывать?', 'Около 10 % для простых стен, 15 % — при многих проёмах, скатных потолках или коротких обрезках.'],
        ['Учтены ли утеплитель и уголки?', 'Нет — только листы, крепёж, швы и каркас. В нашей смете — и утеплитель, уголки, грунт и каждая работа.']]
    }
  },
  plaster: {
    slug: 'plaster-calculator',
    en: {
      title: 'Plaster & Skim Coat Calculator – kg and bags per m²',
      desc: 'Free plaster calculator: how much gypsum plaster, skim coat, finishing filler or render you need in kg and bags for a given area and thickness.',
      h1: 'Plaster and skim coat calculator', lead: 'How many kilograms and bags of plaster, skim coat or render for an area and thickness. Pick the material – the typical consumption is filled in, change it to the figure on your bag.',
      fields: [f('A', 'Area to plaster', '30', 'area'), f('thick', 'Average thickness, mm', '10', ''), f('cons', 'Consumption, kg per m² per 1 mm', '1', '', 'see the bag'), f('waste', 'Waste, %', '10', '')],
      preset: ['Material', [['1|10', 'Gypsum plaster (≈1.0 kg/m² per mm)'], ['1|2', 'Gypsum finishing filler / skim (≈1.0)'], ['1.7|1', 'Ready-mixed finishing paste (≈1.7)'], ['1.6|15', 'Cement-lime plaster / render (≈1.6)']]],
      bag: ['Bag size', ['25', '20', '30', '5']],
      out: [['o_kg', 'Material needed', 'mass'], ['o_bags', 'Bags', '']],
      how: ['<b>Material, kg</b> = area × average thickness (mm) × consumption per 1 mm × (1 + waste %).', '<b>Bags</b> = kg ÷ bag size, rounded up.', 'Consumption per 1 mm is printed on the bag. Measure thickness at several points on uneven walls – the average matters most.'],
      faq: [['How thick should plaster or skim be?', 'A skim coat is usually 1–3 mm, gypsum plaster on masonry 8–15 mm, cement render on facades 15–20 mm. Check with a straightedge – old walls are often thicker in places.'],
        ['Why is ready-mixed paste heavier per mm?', 'It contains water and fillers, so one millimetre weighs more (≈1.7 kg/m²) than a dry gypsum mix (≈1.0 kg/m²).'],
        ['What about primer, beads and mesh?', 'Count them separately. A full estimate from us lists every layer, corner beads, mesh, primer and the work for each.']]
    },
    lt: {
      title: 'Glaisto ir tinko skaičiuoklė – kiek kg ir maišų reikia',
      desc: 'Nemokama glaisto ir tinko skaičiuoklė: kiek kilogramų ir maišų gipsinio tinko, glaisto ar cementinio tinko reikia pagal plotą ir storį.',
      h1: 'Glaisto ir tinko skaičiuoklė', lead: 'Kiek kilogramų ir maišų tinko ar glaisto reikia plotui ir sluoksnio storiui. Pasirinkite medžiagą – įrašomas tipinis sunaudojimas; pakeiskite pagal savo maišą.',
      fields: [f('A', 'Tinkuojamas plotas', '30', 'area'), f('thick', 'Vidutinis storis, mm', '10', ''), f('cons', 'Sunaudojimas, kg/m² 1 mm sluoksniui', '1', '', 'žr. maišą'), f('waste', 'Atliekos, %', '10', '')],
      preset: ['Medžiaga', [['1|10', 'Gipsinis tinkas (≈1,0 kg/m² 1 mm)'], ['1|2', 'Gipsinis glaistas (≈1,0)'], ['1.7|1', 'Paruoštas glaistas (≈1,7)'], ['1.6|15', 'Kalkių–cemento tinkas (≈1,6)']]],
      bag: ['Maišo dydis', ['25', '20', '30', '5']],
      out: [['o_kg', 'Reikia medžiagos', 'mass'], ['o_bags', 'Maišų', '']],
      how: ['<b>Medžiaga, kg</b> = plotas × vidutinis storis (mm) × sunaudojimas 1 mm × (1 + atliekų %).', '<b>Maišai</b> = kg ÷ maišo dydis, apvalinama į didesnę pusę.', 'Sunaudojimas 1 mm sluoksniui nurodytas ant maišo. Nelygias sienas matuokite keliose vietose – svarbiausia vidutinis storis.'],
      faq: [['Koks turi būti tinko ar glaisto storis?', 'Glaistas – dažniausiai 1–3 mm, gipsinis tinkas ant mūro – 8–15 mm, cementinis tinkas fasadui – 15–20 mm. Patikrinkite liniuote – senos sienos vietomis būna storesnės.'],
        ['Kodėl paruoštas glaistas sunkesnis 1 mm?', 'Jame yra vandens ir užpildų, todėl milimetras sveria daugiau (≈1,7 kg/m²) nei sausas gipsinis mišinys (≈1,0 kg/m²).'],
        ['O gruntas, kampai ir tinklelis?', 'Skaičiuokite atskirai. Mūsų sąmatoje – kiekvienas sluoksnis, kampai, tinklelis, gruntas ir kiekvieno darbo kaina.']]
    },
    ru: {
      title: 'Калькулятор штукатурки и шпаклёвки — кг и мешки на м²',
      desc: 'Бесплатный калькулятор штукатурки и шпаклёвки: сколько килограммов и мешков гипсовой штукатурки, шпаклёвки или цементной штукатурки нужно на площадь и толщину.',
      h1: 'Калькулятор штукатурки и шпаклёвки', lead: 'Сколько килограммов и мешков штукатурки или шпаклёвки нужно на площадь и толщину слоя. Выберите материал — подставится типичный расход; измените его по своему мешку.',
      fields: [f('A', 'Площадь', '30', 'area'), f('thick', 'Средняя толщина, мм', '10', ''), f('cons', 'Расход, кг/м² на 1 мм', '1', '', 'см. мешок'), f('waste', 'Запас, %', '10', '')],
      preset: ['Материал', [['1|10', 'Гипсовая штукатурка (≈1,0 кг/м² на 1 мм)'], ['1|2', 'Гипсовая шпаклёвка (≈1,0)'], ['1.7|1', 'Готовая шпаклёвка (≈1,7)'], ['1.6|15', 'Цементно-известковая штукатурка (≈1,6)']]],
      bag: ['Размер мешка', ['25', '20', '30', '5']],
      out: [['o_kg', 'Нужно материала', 'mass'], ['o_bags', 'Мешков', '']],
      how: ['<b>Материал, кг</b> = площадь × средняя толщина (мм) × расход на 1 мм × (1 + запас %).', '<b>Мешки</b> = кг ÷ размер мешка, с округлением вверх.', 'Расход на 1 мм указан на мешке. Неровные стены измеряйте в нескольких местах — важна средняя толщина.'],
      faq: [['Какой должна быть толщина штукатурки или шпаклёвки?', 'Шпаклёвка — обычно 1–3 мм, гипсовая штукатурка по кладке — 8–15 мм, цементная штукатурка фасада — 15–20 мм. Проверьте правилом — старые стены местами толще.'],
        ['Почему готовая шпаклёвка тяжелее на 1 мм?', 'В ней есть вода и наполнители, поэтому миллиметр весит больше (≈1,7 кг/м²), чем сухая гипсовая смесь (≈1,0 кг/м²).'],
        ['А грунт, уголки и сетка?', 'Считайте отдельно. В нашей смете — каждый слой, уголки, сетка, грунт и стоимость каждой работы.']]
    }
  }
};
Object.assign(CALCS, require('./tools2.cjs'), require('./tools3.cjs'));
const GUIDES = { en: require('./guides-en.cjs'), lt: require('./guides-lt.cjs'), ru: require('./guides-ru.cjs') };
const GUIDES2 = require('./guides2.cjs');
LANGS.forEach(l => Object.assign(GUIDES[l], GUIDES2[l]));
const BIZ = { en: require('./biz-en.cjs'), lt: require('./biz-lt.cjs'), ru: require('./biz-ru.cjs') };
const BIZ_MORE = require('./biz-more.cjs');
const BIZ_SERVICE = require('./biz-service.cjs');
LANGS.forEach(l => Object.assign(BIZ[l], BIZ_MORE[l], BIZ_SERVICE[l], require('./biz-sample.cjs')[l], require('./biz-kitchen.cjs')[l], require('./biz-plumbing.cjs')[l]));
const BSLUG = { service: 'construction-estimating-services', electrical: 'electrical-estimate-example', kitchen: 'kitchen-estimate-example', plumbing: 'plumbing-estimate-example', estimate: 'how-to-estimate-a-construction-job', template: 'estimate-template', markup: 'markup-margin-calculator', hourly: 'hourly-rate-calculator', takeoff: 'quantity-takeoff', prices: 'construction-labor-prices', ireland: 'construction-costs-ireland', abroad: 'estimates-abroad', boq: 'bill-of-quantities', bathroom: 'bathroom-renovation-cost', tiling: 'tiling-cost', rewiring: 'rewiring-cost', doors: 'internal-door-fitting-cost' };
const RATES = require('./rates.cjs');
const BORDER = ['service', 'electrical', 'kitchen', 'plumbing', 'template', 'boq', 'prices', 'bathroom', 'tiling', 'rewiring', 'doors', 'ireland', 'abroad', 'estimate', 'markup', 'hourly', 'takeoff'];
const FILES = { en: 'construction-estimate-template.xlsx', lt: 'samatos-pavyzdys.xlsx', ru: 'obrazec-smety.xlsx' };
const GSLUG = { tile: 'how-to-tile', drywall: 'how-to-install-drywall', paint: 'how-to-paint-a-room', plaster: 'how-to-skim-coat-a-wall', concrete: 'how-to-pour-a-concrete-slab', floor: 'how-to-install-laminate-flooring', brick: 'how-to-lay-bricks-and-blocks', wallpaper: 'how-to-hang-wallpaper', level: 'how-to-level-a-floor', waterproof: 'how-to-waterproof-a-shower', render: 'how-to-plaster-a-wall', strip: 'how-to-remove-wallpaper' };
const G = require('./guides-common.cjs');
const ORDER = ['tile', 'drywall', 'paint', 'plaster', 'concrete', 'floor', 'brick', 'wallpaper', 'level', 'waterproof'];
// Vadovų eilė ir kuri skaičiuoklė rodoma vadove (numatyta – to paties pavadinimo)
const GORDER = ['tile', 'waterproof', 'level', 'render', 'plaster', 'paint', 'drywall', 'floor', 'strip', 'wallpaper', 'concrete', 'brick'];
const GCALC = { render: 'plaster', strip: 'wallpaper' };
const calcOf = k => GCALC[k] || k;
// Nuotraukos: img/g/<raktas>.webp (1200), -s.webp (480), .jpg (og:image). DI sukurtos („Google Flow“).
const photo = (key, alt, ai) => `<figure class="photo"><img src="/img/g/${key}.webp" srcset="/img/g/${key}-s.webp 480w, /img/g/${key}.webp 1200w" sizes="(max-width:1140px) 94vw, 1080px" width="1200" height="675" fetchpriority="high" decoding="async" alt="${esc(alt)}"><figcaption>${ai}</figcaption></figure>`;
const thumb = (key, href) => `<a class="th" href="${href}" tabindex="-1" aria-hidden="true"><img src="/img/g/${key}-s.webp" width="480" height="270" loading="lazy" decoding="async" alt=""></a>`;
const guideCards = l => GORDER.map(k => `<div>${thumb(k, `${pre(l)}/guides/${GSLUG[k]}/`)}<h3><a href="${pre(l)}/guides/${GSLUG[k]}/">${GUIDES[l][k].h1}</a></h3><p>${GUIDES[l][k].card}</p></div>`).join('');
const bizCards = (l, skip) => BORDER.filter(k => k !== skip).map(k => `<div>${thumb('b-' + k, `${pre(l)}/contractors/${BSLUG[k]}/`)}<h3><a href="${pre(l)}/contractors/${BSLUG[k]}/">${BIZ[l][k].h1}</a></h3><p>${BIZ[l][k].card}</p></div>`).join('');
const BOARDS = [['1.2x2.5', '1200 × 2500 mm'], ['1.2x2.6', '1200 × 2600 mm'], ['1.2x2.7', '1200 × 2700 mm'], ['1.2x3', '1200 × 3000 mm'], ['1.2192x2.4384', '4 × 8 ft'], ['1.2192x3.048', '4 × 10 ft'], ['1.2192x3.6576', '4 × 12 ft']];

const REV = require('./reviews.cjs')({ esc, pre });
function head(l, title, desc, urlPath, jsonld, img) {
  const alt = LANGS.map(x => `<link rel="alternate" hreflang="${x}" href="${SITE}${pre(x)}${urlPath}">`).join('\n');
  return `<!DOCTYPE html>
<html lang="${l}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${SITE}${pre(l)}${urlPath}">
${alt}
<link rel="alternate" hreflang="x-default" href="${SITE}${urlPath}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="apple-touch-icon" href="/img/apple-touch-icon.png">
<meta name="theme-color" content="#1d1f22">
<meta property="og:type" content="website">
<meta property="og:site_name" content="The Estimator">
<meta property="og:url" content="${SITE}${pre(l)}${urlPath}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${SITE}${img ? `/img/g/${img}.jpg` : '/img/og.png'}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">${JSON.stringify(jsonld)}</script>
<link rel="preload" href="/fonts/inter-latin.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v=17">
</head>
<body>`;
}
function nav(l, urlPath) {
  const c = COMMON[l];
  const langs = LANGS.map(x => `<a href="${pre(x)}${urlPath}" hreflang="${x}"${x === l ? ' aria-current="page"' : ''}>${x.toUpperCase()}</a>`).join('');
  return `<nav>
  <a href="${pre(l)}/" style="text-decoration:none"><b>The Estimator</b></a>
  <div><a href="${pre(l)}/">${c.back}</a><a href="${pre(l)}/tools/">${c.tools}</a><a href="${pre(l)}/guides/">${G[l].guides}</a><a href="${pre(l)}/contractors/">${BIZ[l].common.nav}</a><a href="${pre(l)}/#${ORD[l]}">${c.order}</a></div>
  <div class="lang">${langs}</div>
</nav>`;
}
function foot(l, withJs) {
  const c = COMMON[l];
  return `<footer class="band"><div class="wrap">
  <span>${c.seller}</span>
  <span>${c.contact} <a href="mailto:theestimator.eu@gmail.com">theestimator.eu@gmail.com</a></span>
  <span><a href="${pre(l)}/privacy/">${c.privacy}</a> · <a href="${pre(l)}/terms/">${c.terms}</a> · <a href="${pre(l)}/reviews/">${REV.T[l].link}</a></span>
</div></footer>
${withJs ? '<script src="/tools/calc.js?v=3"></script>\n' : ''}<!-- Cloudflare Web Analytics --><script defer src="https://static.cloudflareinsights.com/beacon.min.js" data-cf-beacon='{"token": "5aabeb5f81d04cf287729656627c03be"}'></script><!-- End Cloudflare Web Analytics -->
</body>
</html>
`;
}
function cta(l, key) {
  const c = COMMON[l];
  return `<section class="band alt"><div class="wrap tool-cta">
  <h2>${c.ctaH}</h2>
  <p class="lead">${c.ctaP}</p>
  <div class="cta"><a class="btn pri" href="${pre(l)}/#${ORD[l]}">${c.order}</a>${key === 'service' ? '' : `<a class="btn" href="${pre(l)}/contractors/${BSLUG.service}/">${{ en: 'How the service works', lt: 'Kaip veikia paslauga', ru: 'Как работает услуга' }[l]}</a>`}</div>
</div></section>`;
}
function crumbs(l, items) {
  return { '@type': 'BreadcrumbList', itemListElement: items.map(([name, url], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + url })) };
}

// Skaičiuoklė (laukai ir rezultatas) – naudojama skaičiuoklės ir vadovo puslapiuose
function widget(key, l) {
  const d = CALCS[key][l], c = COMMON[l];
  const fieldHtml = x => `<label${x.modes ? ` data-modes="${x.modes}"` : ''}>${x.label}${u(x.dim)}${x.extra ? ` <small>(${x.extra})</small>` : ''}<input id="${x.id}" inputmode="decimal" autocomplete="off" value="${l === 'en' ? x.val : String(x.val).replace('.', ',')}"${x.dim ? ` data-dim="${x.dim}"` : ''}></label>`;
  const parts = [];
  if (l === 'en' && !d.nounits) parts.push(`<label>${c.units}<select id="units"><option value="m">${c.metric}</option><option value="ft">${c.imperial}</option></select></label>`);
  if (d.mode) parts.push(`<label>${d.mode[0]}<select id="mode">${d.mode[1].map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`);
  if (d.preset) parts.push(`<label>${d.preset[0]}<select id="preset">${d.preset[1].map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`);
  d.fields.forEach(x => parts.push(fieldHtml(x)));
  if (d.board) {
    parts.push(`<label>${d.board}<select id="board">${BOARDS.map(([v, t]) => `<option value="${v}">${l === 'ru' ? t.replace('mm', 'мм') : t}</option>`).join('')}</select></label>`);
    parts.push(`<label>${d.layers[0]}<select id="layers"><option value="1">${d.layers[1]}</option><option value="2">${d.layers[2]}</option></select></label>`);
    parts.push(`<label id="f_spacing" hidden>${d.spacing[0]}<select id="spacing"><option value="0.6">${d.spacing[1]}</option><option value="0.4">${d.spacing[2]}</option></select></label>`);
  }
  (d.selects || []).forEach(x => parts.push(`<label${x.modes ? ` data-modes="${x.modes}"` : ''}>${x.label}<select id="${x.id}">${x.options.map(([v, t]) => `<option value="${v}">${t}</option>`).join('')}</select></label>`));
  if (d.bag) parts.push(`<label>${d.bag[0]}<select id="bag">${d.bag[1].map(v => `<option value="${v}">${v} ${l === 'ru' ? 'кг' : 'kg'}</option>`).join('')}</select></label>`);
  if (d.check) parts.push(`<label class="chk"><input type="checkbox" id="${d.check[0]}"><span>${d.check[1]}</span></label>`);
  const outs = d.out.map(([id, label, dim, row]) => `<div class="res-row"${row ? ` id="${row}"${''}` : ''}><span>${label}</span><b><output id="${id}">0</output>${dim ? ` <span data-u="${dim}"></span>` : ''}</b></div>`);
  // r_studs naudojamas dviem eilutėms – antrai suteikiamas atskiras id, kad abi būtų slepiamos
  let outHtml = outs.join('\n      ');
  outHtml = outHtml.replace(/id="r_studs"([\s\S]*?)id="r_studs"/, 'id="r_studs"$1id="r_studs2"');
  return `<div class="tool" data-calc="${key}">
    <form class="tool-in" onsubmit="return false">
      ${parts.join('\n      ')}
    </form>
    <div class="tool-out" aria-live="polite">
      <h2>${c.result}</h2>
      ${outHtml}
      <p class="note">${d.note ? d.note + ' ' : ''}${c.local}</p>
    </div>
  </div>`;
}

function calcPage(key, l) {
  const d = CALCS[key][l], c = COMMON[l], slug = CALCS[key].slug, urlPath = `/tools/${slug}/`;
  const others = ORDER.filter(k => k !== key).map(k => `<li><a href="${pre(l)}/tools/${CALCS[k].slug}/">${CALCS[k][l].h1}</a></li>`).join('');
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebApplication', name: d.h1, url: SITE + pre(l) + urlPath, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', inLanguage: l, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: { '@type': 'Organization', name: 'The Estimator', url: SITE + '/' } },
    { '@type': 'FAQPage', mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    crumbs(l, [[c.home, pre(l) + '/'], [c.tools, pre(l) + '/tools/'], [d.h1, pre(l) + urlPath]])
  ] };
  return head(l, d.title, d.desc, urlPath, jsonld) + '\n' + nav(l, urlPath) + `
<main>
<section class="band"><div class="wrap">
  <p class="note crumbs"><a href="${pre(l)}/">${c.home}</a> › <a href="${pre(l)}/tools/">${c.tools}</a></p>
  <h1>${d.h1}</h1>
  <p class="lead">${d.lead}</p>
  ${widget(key, l)}
  ${GORDER.filter(k => calcOf(k) === key).map(k => `<p class="guide-link"><a href="${pre(l)}/guides/${GSLUG[k]}/">${G[l].read}: ${GUIDES[l][k].h1}</a></p>`).join('\n  ')}
</div></section>
${cta(l)}
<section class="band"><div class="wrap two">
  <div>
    <h2>${c.how}</h2>
    <ul class="list">${d.how.map(x => `<li>${x}</li>`).join('')}</ul>
    <h2 style="margin-top:32px">${c.other}</h2>
    <ul class="list">${others}</ul>
  </div>
  <div>
    <h2>${c.faq}</h2>
    ${d.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n    ')}
  </div>
</div></section>
</main>
` + foot(l, true);
}

function indexPage(l) {
  const c = COMMON[l], urlPath = '/tools/';
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ItemList', name: c.idxH1, itemListElement: ORDER.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + pre(l) + `/tools/${CALCS[k].slug}/`, name: CALCS[k][l].h1 })) },
    crumbs(l, [[c.home, pre(l) + '/'], [c.tools, pre(l) + urlPath]])
  ] };
  const cards = ORDER.map(k => `<div><h3><a href="${pre(l)}/tools/${CALCS[k].slug}/">${CALCS[k][l].h1}</a></h3><p>${CALCS[k][l].lead}</p></div>`).join('');
  return head(l, c.idxTitle, c.idxDesc, urlPath, jsonld) + '\n' + nav(l, urlPath) + `
<main>
<section class="band"><div class="wrap">
  <p class="note crumbs"><a href="${pre(l)}/">${c.home}</a> › ${c.tools}</p>
  <h1>${c.idxH1}</h1>
  <p class="lead">${c.idxLead}</p>
  <div class="trades">${cards}</div>
</div></section>
${cta(l)}
</main>
` + foot(l, false);
}

function write(rel, html) {
  const file = path.join(ROOT, rel);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}
for (const l of LANGS) {
  const base = l === 'en' ? '' : l + '/';
  write(base + 'tools/index.html', indexPage(l));
  for (const k of ORDER) write(base + `tools/${CALCS[k].slug}/index.html`, calcPage(k, l));
}

// Vadovai: guides/ (EN), lt/guides/, ru/guides/
const PUBLISHED = '2026-12-22';
// Vėlesni rangovų puslapiai – sava data
const BDATE = k => (k === 'plumbing' ? '2027-01-02' : k === 'kitchen' ? '2026-12-31' : k === 'electrical' ? '2026-12-29' : k === 'service' ? '2026-12-25' : BIZ_MORE.en[k] ? '2026-12-24' : PUBLISHED);
function guidePage(key, l) {
  const d = GUIDES[l][key], c = COMMON[l], g = G[l], urlPath = `/guides/${GSLUG[key]}/`;
  const strip = x => String(x).replace(/<[^>]+>/g, '');
  const ck = calcOf(key);
  const others = GORDER.filter(k => k !== key).map(k => `<li><a href="${pre(l)}/guides/${GSLUG[k]}/">${GUIDES[l][k].h1}</a></li>`).join('');
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'Article', headline: d.h1, description: d.desc, inLanguage: l, datePublished: PUBLISHED, dateModified: PUBLISHED, mainEntityOfPage: SITE + pre(l) + urlPath, image: SITE + `/img/g/${key}.jpg`, author: { '@type': 'Organization', name: 'The Estimator', url: SITE + '/' }, publisher: { '@type': 'Organization', name: 'The Estimator', url: SITE + '/' } },
    { '@type': 'FAQPage', mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
    crumbs(l, [[c.home, pre(l) + '/'], [g.guides, pre(l) + '/guides/'], [d.h1, pre(l) + urlPath]])
  ] };
  return head(l, d.title, d.desc, urlPath, jsonld, key).replace('content="website"', 'content="article"') + '\n' + nav(l, urlPath) + `
<main>
<section class="band"><div class="wrap">
  <p class="note crumbs"><a href="${pre(l)}/">${c.home}</a> › <a href="${pre(l)}/guides/">${g.guides}</a></p>
  <h1>${d.h1}</h1>
  <p class="lead">${d.lead}</p>
  ${photo(key, g.alt[key], g.ai)}
  <div class="two guide-top">
    <div>
      <h2>${d.layersT}</h2>
      <ol class="layers">${d.layers.map(x => `<li>${x}</li>`).join('')}</ol>
      ${key === 'strip' ? '' : `<p class="note">${g.scale}</p>`}
    </div>
    <div>
      <h2>${g.tools}</h2>
      <ul class="list">${d.tools.map(x => `<li>${x}</li>`).join('')}</ul>
    </div>
  </div>
</div></section>
<section class="band alt"><div class="wrap">
  <h2>${g.steps}</h2>
  <ol class="gsteps">${d.steps.map(([h, t]) => `<li><h3>${h}</h3><p>${t}</p></li>`).join('\n    ')}</ol>
</div></section>
<section class="band" id="calc"><div class="wrap">
  <h2>${g.calc}</h2>
  <p class="lead">${CALCS[ck][l].lead}</p>
  ${key === 'plaster' ? widget(key, l).replace('<option value="1|2">', '<option value="1|2" selected>').replace(/(id="thick"[^>]*value=")10"/, (m, x) => x + '2"') : widget(ck, l)}
  <p class="guide-link"><a href="${pre(l)}/tools/${CALCS[ck].slug}/">${g.how}: ${CALCS[ck][l].h1}</a></p>
</div></section>
<section class="band alt"><div class="wrap two">
  <div>
    <h2>${g.times}</h2>
    <table><tbody>${d.times.map(([a, b]) => `<tr><td>${a}</td><td><b>${b}</b></td></tr>`).join('')}</tbody></table>
    <p class="note" style="margin-top:12px">${g.timesNote}</p>
  </div>
  <div>
    <h2>${g.mistakes}</h2>
    <ul class="list">${d.mistakes.map(x => `<li>${x}</li>`).join('')}</ul>
  </div>
</div></section>
<section class="band"><div class="wrap two">
  <div>
    <h2>${g.price}</h2>
    <p>${g.priceP}</p>
    <ul class="list">${d.price.map(x => `<li>${x}</li>`).join('')}</ul>
  </div>
  <div>
    <h2>${c.faq}</h2>
    ${d.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n    ')}
  </div>
</div></section>
${cta(l)}
<section class="band"><div class="wrap">
  <h2>${g.other}</h2>
  <ul class="list">${others}</ul>
</div></section>
</main>
` + foot(l, true);
}
function guideIndex(l) {
  const c = COMMON[l], g = G[l], urlPath = '/guides/';
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ItemList', name: g.idxH1, itemListElement: GORDER.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + pre(l) + `/guides/${GSLUG[k]}/`, name: GUIDES[l][k].h1 })) },
    crumbs(l, [[c.home, pre(l) + '/'], [g.guides, pre(l) + urlPath]])
  ] };
  return head(l, g.idxTitle, g.idxDesc, urlPath, jsonld) + '\n' + nav(l, urlPath) + `
<main>
<section class="band"><div class="wrap">
  <p class="note crumbs"><a href="${pre(l)}/">${c.home}</a> › ${g.guides}</p>
  <h1>${g.idxH1}</h1>
  <p class="lead">${g.idxLead}</p>
  <div class="trades pics">${guideCards(l)}</div>
</div></section>
${cta(l)}
</main>
` + foot(l, false);
}
for (const l of LANGS) {
  const base = l === 'en' ? '' : l + '/';
  write(base + 'guides/index.html', guideIndex(l));
  for (const k of GORDER) write(base + `guides/${GSLUG[k]}/index.html`, guidePage(k, l));
}

// Rangovų puslapiai: contractors/
const bizTable = l => {
  const nf = new Intl.NumberFormat(l, { maximumFractionDigits: 1 }), p = n => nf.format(n) + (l === 'en' ? '%' : ' %');
  return `<table><thead><tr>${CALCS.markup[l].th.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${[5, 10, 15, 20, 25, 30, 40, 50, 100].map(m => `<tr><td>${p(m)}</td><td class="n">${p(m / (100 + m) * 100)}</td><td class="n">${nf.format(1000 + 10 * m)}</td></tr>`).join('')}</tbody></table>`;
};
function bizPage(key, l) {
  const d = BIZ[l][key], c = COMMON[l], b = BIZ[l].common, urlPath = `/contractors/${BSLUG[key]}/`;
  const strip = x => String(x).replace(/<[^>]+>/g, '');
  const org = { '@type': 'Organization', name: 'The Estimator', url: SITE + '/' };
  const isCalc = !!CALCS[key];
  const main = key === 'service'
    ? { '@type': 'Service', name: d.h1, serviceType: 'Construction estimating', description: d.desc, url: SITE + pre(l) + urlPath, image: SITE + `/img/g/b-${key}.jpg`, audience: { '@type': 'BusinessAudience', name: { en: 'Builders and contractors', lt: 'Statybininkai ir rangovai', ru: 'Строители и подрядчики' }[l] }, provider: { '@type': 'ProfessionalService', name: 'The Estimator', url: SITE + '/', email: 'theestimator.eu@gmail.com', image: SITE + '/img/og.png', address: { '@type': 'PostalAddress', streetAddress: 'Marių g. 16-209a', postalCode: '52250', addressLocality: 'Kaunas', addressCountry: 'LT' } }, offers: BIZ_SERVICE.PRICE.map(([p, , from], i) => ({ '@type': 'Offer', name: d.offers[i], priceSpecification: { '@type': 'PriceSpecification', [from ? 'minPrice' : 'price']: String(p), priceCurrency: 'EUR', valueAddedTaxIncluded: false } })) }
    : isCalc
    ? { '@type': 'WebApplication', name: d.h1, url: SITE + pre(l) + urlPath, applicationCategory: 'BusinessApplication', operatingSystem: 'Any', inLanguage: l, isAccessibleForFree: true, offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' }, publisher: org }
    : { '@type': 'Article', headline: d.h1, description: d.desc, inLanguage: l, datePublished: BDATE(key), dateModified: key === 'kitchen' ? '2027-01-01' : BDATE(key), mainEntityOfPage: SITE + pre(l) + urlPath, image: SITE + `/img/g/b-${key}.jpg`, author: org, publisher: org };
  const jsonld = { '@context': 'https://schema.org', '@graph': [main,
    { '@type': 'FAQPage', mainEntity: d.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: strip(a) } })) },
    crumbs(l, [[c.home, pre(l) + '/'], [b.nav, pre(l) + '/contractors/'], [d.h1, pre(l) + urlPath]])
  ] };
  const file = `<div class="cta"><a class="btn pri" href="/files/${FILES[l]}" download>${b.dl}</a></div><p class="note" style="margin-top:12px">${b.dlNote}</p>`;
  const fill = h => RATES.fill(h, l).replace('{CALC}', () => widget(key, l)).replace('{TABLE}', () => bizTable(l)).replace('{FILE}', () => file);
  const pic = photo('b-' + key, d.alt, d.cap || b.ai);
  // Skaičiuoklėse – pirma skaičiuoklė, nuotrauka po ja; kituose – nuotrauka viršuje.
  const first = isCalc ? fill(d.secs[0][1]) + pic : (key === 'template' ? file : d.top || '') + pic;
  const rest = d.secs.slice(isCalc || key === 'template' ? 1 : 0);
  return head(l, d.title, d.desc, urlPath, jsonld, 'b-' + key) + '\n' + nav(l, urlPath) + `
<main>
<section class="band"><div class="wrap">
  <p class="note crumbs"><a href="${pre(l)}/">${c.home}</a> › <a href="${pre(l)}/contractors/">${b.nav}</a></p>
  <h1>${d.h1}</h1>
  <p class="lead">${d.lead}</p>
  ${first}
</div></section>
${rest.map(([h, t], i) => `<section class="band${i % 2 ? '' : ' alt'}"><div class="wrap prose">
  <h2>${h}</h2>
  ${fill(t)}
</div></section>`).join('\n')}
<section class="band${rest.length % 2 ? '' : ' alt'}"><div class="wrap prose">
  <h2>${c.faq}</h2>
  ${d.faq.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('\n  ')}
</div></section>
${cta(l, key)}
<section class="band"><div class="wrap">
  <h2>${b.more}</h2>
  <div class="trades pics">${bizCards(l, key)}</div>
</div></section>
</main>
` + foot(l, isCalc);
}
function bizIndex(l) {
  const c = COMMON[l], b = BIZ[l].common, urlPath = '/contractors/';
  const jsonld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'ItemList', name: b.idxH1, itemListElement: BORDER.map((k, i) => ({ '@type': 'ListItem', position: i + 1, url: SITE + pre(l) + `/contractors/${BSLUG[k]}/`, name: BIZ[l][k].h1 })) },
    crumbs(l, [[c.home, pre(l) + '/'], [b.nav, pre(l) + urlPath]])
  ] };
  return head(l, b.idxTitle, b.idxDesc, urlPath, jsonld) + '\n' + nav(l, urlPath) + `
<main>
<section class="band"><div class="wrap">
  <p class="note crumbs"><a href="${pre(l)}/">${c.home}</a> › ${b.nav}</p>
  <h1>${b.idxH1}</h1>
  <p class="lead">${b.idxLead}</p>
  <div class="trades pics">${bizCards(l)}</div>
</div></section>
${cta(l)}
</main>
` + foot(l, false);
}
for (const l of LANGS) {
  const base = l === 'en' ? '' : l + '/';
  write(base + 'contractors/index.html', bizIndex(l));
  for (const k of BORDER) write(base + `contractors/${BSLUG[k]}/index.html`, bizPage(k, l));
}

// Atsiliepimai. Kol jų nėra, puslapis – tik forma: neindeksuojamas ir ne sitemap.xml.
for (const l of LANGS) {
  const u = '/reviews/', t = REV.T[l];
  let h = head(l, t.title, t.desc, u, { '@context': 'https://schema.org', '@graph': [crumbs(l, [['The Estimator', pre(l) + '/'], [t.h1full, pre(l) + u]])] });
  if (!REV.has) h = h.replace('<link rel="canonical"', '<meta name="robots" content="noindex,follow">\n<link rel="canonical"');
  write((l === 'en' ? '' : l + '/') + 'reviews/index.html', h + '\n' + nav(l, u) + '\n' + REV.main(l) + foot(l, false).replace('<!-- Cloudflare', '<script src="/reviews/review.js?v=1"></script>\n<!-- Cloudflare'));
}

// Vadovų, rangovų ir naujų skaičiuoklių adresai sitemap.xml (pakeičiami kaskart)
{
  const file = path.join(ROOT, 'sitemap.xml');
  let x = fs.readFileSync(file, 'utf8').replace(/  <url>\s*<loc>[^<]*\/(?:guides|contractors|reviews|tools\/(?:self-leveling|waterproofing)-calculator)\/[\s\S]*?<\/url>\r?\n/g, '');
  const paths = ['/guides/', ...GORDER.map(k => `/guides/${GSLUG[k]}/`), '/contractors/', ...BORDER.map(k => `/contractors/${BSLUG[k]}/`), ...['level', 'waterproof'].map(k => `/tools/${CALCS[k].slug}/`), ...(REV.has ? ['/reviews/'] : [])];
  const NEWURL = new Set(['/contractors/', `/contractors/${BSLUG.service}/`, ...Object.keys(BIZ_MORE.en).map(k => `/contractors/${BSLUG[k]}/`)]);
  const add = paths.map(u => LANGS.map(l => `  <url>\n    <loc>${SITE}${pre(l)}${u}</loc>\n    <lastmod>${u === '/reviews/' ? REV.lastmod : u === `/contractors/${BSLUG.plumbing}/` ? '2027-01-02' : u === `/contractors/${BSLUG.kitchen}/` ? '2027-01-01' : u === '/contractors/' ? '2027-01-02' : u === `/contractors/${BSLUG.electrical}/` ? '2026-12-29' : ['/contractors/', `/contractors/${BSLUG.service}/`].includes(u) ? '2026-12-25' : NEWURL.has(u) ? '2026-12-24' : PUBLISHED}</lastmod>\n${LANGS.map(a => `    <xhtml:link rel="alternate" hreflang="${a}" href="${SITE}${pre(a)}${u}"/>`).join('\n')}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${SITE}${u}"/>\n  </url>\n`).join('')).join('');
  const out = x.replace('</urlset>', add + '</urlset>');
  fs.writeFileSync(file, out);
  // Tas pats sąrašas paprastu tekstu: „Google“ sitemap.xml 2026-12-04–12-26 taip ir nenuskaitė („Nepavyko gauti“)
  fs.writeFileSync(path.join(ROOT, 'pages.txt'), [...out.matchAll(/<loc>([^<]+)<\/loc>/g)].map(m => m[1]).join('\n') + '\n');
}
module.exports = { CALCS, ORDER, LANGS, pre, GSLUG };
console.log('Sugeneruota:', LANGS.length * (ORDER.length + 1), 'puslapiai');

// Pradžios puslapių skyrius „Nemokamos skaičiuoklės“ (id="tools") – perrašomas pagal ORDER.
const CARD = {
  en: { t: 'Free calculators', l: 'Quick quantities for a single job. For the whole job, order an estimate.', tile: 'Tiles, boxes, adhesive and grout', drywall: 'Boards, screws, studs and tape', paint: 'Litres for walls and ceiling', plaster: 'Kilograms and bags', concrete: 'm³ or yd³ and premix bags', floor: 'Packs, underlay and skirting', brick: 'Bricks or blocks and mortar', wallpaper: 'Rolls for a room', level: 'Bags for the floor area and depth', waterproof: 'Membrane and sealing tape' },
  lt: { t: 'Nemokamos skaičiuoklės', l: 'Greiti kiekiai vienam darbui. Visam darbui užsakykite sąmatą.', tile: 'Plytelės, dėžės, klijai ir glaistas', drywall: 'Plokštės, varžtai, profiliai ir juosta', paint: 'Litrai sienoms ir luboms', plaster: 'Kilogramai ir maišai', concrete: 'Kubiniai metrai ir maišai', floor: 'Pakuotės, pagrindas, grindjuostės', brick: 'Plytos ar blokeliai ir skiedinys', wallpaper: 'Ritiniai kambariui', level: 'Maišai pagal plotą ir storį', waterproof: 'Masė ir sandarinimo juosta' },
  ru: { t: 'Бесплатные калькуляторы', l: 'Быстрый расчёт для одной работы. Для всей работы закажите смету.', tile: 'Плитка, коробки, клей и затирка', drywall: 'Листы, саморезы, профили и лента', paint: 'Литры на стены и потолок', plaster: 'Килограммы и мешки', concrete: 'Кубометры и мешки', floor: 'Упаковки, подложка, плинтус', brick: 'Кирпич или блоки и раствор', wallpaper: 'Рулоны на комнату', level: 'Мешки по площади и толщине', waterproof: 'Мастика и лента' }
};
for (const l of LANGS) {
  const file = path.join(ROOT, l === 'en' ? 'index.html' : l + '/index.html');
  let s = fs.readFileSync(file, 'utf8');
  const c = CARD[l];
  const sec = `<section class="band alt" id="tools"><div class="wrap">
  <h2>${BIZ[l].common.homeH}</h2>
  <p class="lead" style="max-width:62ch">${BIZ[l].common.homeP}</p>
  <div class="trades pics">${bizCards(l)}</div>
  <h2 style="margin-top:44px">${c.t}</h2>
  <p class="lead" style="max-width:62ch">${c.l}</p>
  <div class="trades">${ORDER.map(k => `<div><h3><a href="${pre(l)}/tools/${CALCS[k].slug}/">${CALCS[k][l].h1}</a></h3><p>${c[k]}</p></div>`).join('')}</div>
  <h2 style="margin-top:44px">${G[l].homeH}</h2>
  <p class="lead" style="max-width:62ch">${G[l].homeP}</p>
  <div class="trades pics">${guideCards(l)}</div>
</div></section>`;
  const re = /<section class="band alt" id="tools">[\s\S]*?<\/section>/;
  if (!re.test(s)) throw new Error('Nerastas tools skyrius: ' + file);
  const rr = /<!-- reviews -->[\s\S]*?<!-- \/reviews -->/;
  if (!rr.test(s)) throw new Error('Nerasta atsiliepimų vieta: ' + file);
  fs.writeFileSync(file, s.replace(re, () => sec).replace(rr, () => `<!-- reviews -->${REV.home(l)}<!-- /reviews -->`));
}
