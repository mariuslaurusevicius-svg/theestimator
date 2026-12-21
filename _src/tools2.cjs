// Antroji skaičiuoklių grupė (2026-12-21): betonas, grindys, mūras, tapetai. Įkeliama iš tools.cjs.
// Laukas: { id, label, val, dim, extra, modes } – modes: kuriems #mode variantams rodomas.
const f = (id, label, val, dim, extra, modes) => ({ id, label, val, dim, extra, modes });
const S = (id, label, options, modes) => ({ id, label, options, modes });

module.exports = {
  concrete: {
    slug: 'concrete-calculator',
    en: {
      title: 'Concrete Calculator – m³ / yd³ and bags for slabs, footings, posts',
      desc: 'Free concrete calculator: volume in m³ or cubic yards for a slab, strip footing or round columns, plus the number of premix bags (25 kg, 80 lb) and the weight.',
      h1: 'Concrete calculator', lead: 'How much concrete for a slab, a strip footing or round columns and posts – in cubic metres or cubic yards, and how many premix bags.',
      mode: ['Shape', [['slab', 'Slab or pad'], ['foot', 'Strip footing'], ['col', 'Round columns or post holes']]],
      fields: [f('L', 'Length', '5', 'len', '', 'slab,foot'), f('W', 'Width', '4', 'len', '', 'slab,foot'), f('T', 'Thickness or depth', '10', 'size', '', 'slab,foot'),
        f('D', 'Diameter', '30', 'size', '', 'col'), f('CH', 'Height or depth', '1', 'len', '', 'col'), f('count', 'Number of columns or holes', '4', '', '', 'col'), f('waste', 'Spare, %', '5', '', 'spillage and uneven ground')],
      selects: [S('bag', 'Premix bag', [['25', '25 kg'], ['30', '30 kg'], ['18.144', '40 lb'], ['27.216', '60 lb'], ['36.287', '80 lb']])],
      out: [['o_vol', 'Concrete volume', 'cuyd'], ['o_volw', 'Volume with spare', 'cuyd'], ['o_bags', 'Premix bags', ''], ['o_mass', 'Approx. weight', 'mass']],
      how: ['<b>Slab or footing</b> = length × width × thickness.', '<b>Round column</b> = π × (diameter ÷ 2)² × height × number of columns.', '<b>Bags</b>: a dry premix gives about 0.47 litres of concrete per kg – about 11.7 L from a 25 kg bag, 0.6 ft³ from an 80 lb bag. Check the bag.', '<b>Weight</b> ≈ 2,400 kg per m³ (about 4,000 lb per cubic yard).', 'For more than about 1 m³ (1.3 yd³), ready-mix from a truck is usually cheaper and quicker than bags.'],
      faq: [['How thick should a concrete slab be?', 'Usually 10 cm (4 in) for paths and shed bases and 15 cm (6 in) or more for driveways and garage floors. Structural slabs follow the engineer\'s drawings.'],
        ['How much spare concrete should I order?', 'About 5–10%. The ground and formwork are never perfectly flat, and running short mid-pour is far worse than a little left over.'],
        ['Does it count rebar and sub-base?', 'No – only the concrete. A full estimate from us includes excavation, sub-base, formwork, rebar (from the drawings), concrete and every work item.']]
    },
    lt: {
      title: 'Betono skaičiuoklė – m³ ir maišai plokštei, pamatams, stulpams',
      desc: 'Nemokama betono skaičiuoklė: kiek m³ betono reikia plokštei, juostiniams pamatams ar apvaliems stulpams, kiek maišų sauso mišinio ir koks svoris.',
      h1: 'Betono skaičiuoklė', lead: 'Kiek betono reikia plokštei, juostiniams pamatams ar apvaliems stulpams – kubiniais metrais ir sauso mišinio maišais.',
      mode: ['Forma', [['slab', 'Plokštė ar aikštelė'], ['foot', 'Juostiniai pamatai'], ['col', 'Apvalūs stulpai ar duobės']]],
      fields: [f('L', 'Ilgis', '5', 'len', '', 'slab,foot'), f('W', 'Plotis', '4', 'len', '', 'slab,foot'), f('T', 'Storis ar gylis', '10', 'size', '', 'slab,foot'),
        f('D', 'Skersmuo', '30', 'size', '', 'col'), f('CH', 'Aukštis ar gylis', '1', 'len', '', 'col'), f('count', 'Stulpų ar duobių', '4', '', '', 'col'), f('waste', 'Atsarga, %', '5', '', 'išsiliejimas, nelygus gruntas')],
      selects: [S('bag', 'Mišinio maišas', [['25', '25 kg'], ['30', '30 kg'], ['40', '40 kg']])],
      out: [['o_vol', 'Betono tūris', 'cuyd'], ['o_volw', 'Tūris su atsarga', 'cuyd'], ['o_bags', 'Sauso mišinio maišų', ''], ['o_mass', 'Svoris, apytiksliai', 'mass']],
      how: ['<b>Plokštė ar pamatai</b> = ilgis × plotis × storis.', '<b>Apvalus stulpas</b> = π × (skersmuo ÷ 2)² × aukštis × stulpų skaičius.', '<b>Maišai</b>: sausas betono mišinys duoda apie 0,47 l betono iš kilogramo – apie 11,7 l iš 25 kg maišo. Tikrinkite ant maišo.', '<b>Svoris</b> ≈ 2 400 kg/m³.', 'Kai reikia daugiau nei ~1 m³, betonas iš maišyklės dažniausiai pigesnis ir greitesnis nei maišai.'],
      faq: [['Koks turi būti betoninės plokštės storis?', 'Dažniausiai 10 cm takams ir sandėliuko pagrindui, 15 cm ir daugiau – įvažiavimams ir garažo grindims. Laikančios plokštės – pagal konstruktoriaus brėžinius.'],
        ['Kiek betono užsakyti atsargai?', 'Apie 5–10 %. Gruntas ir klojiniai niekada nebūna visiškai lygūs, o pritrūkti betonuojant – daug blogiau nei truputį likti.'],
        ['Ar įskaičiuota armatūra ir pagrindas?', 'Ne – tik betonas. Mūsų sąmatoje – žemės darbai, pagrindas, klojiniai, armatūra (pagal brėžinius), betonas ir kiekvienas darbas.']]
    },
    ru: {
      title: 'Калькулятор бетона — м³ и мешки для плиты, фундамента, столбов',
      desc: 'Бесплатный калькулятор бетона: сколько м³ бетона нужно на плиту, ленточный фундамент или круглые столбы, сколько мешков сухой смеси и какой вес.',
      h1: 'Калькулятор бетона', lead: 'Сколько бетона нужно на плиту, ленточный фундамент или круглые столбы — в кубометрах и мешках сухой смеси.',
      mode: ['Форма', [['slab', 'Плита или площадка'], ['foot', 'Ленточный фундамент'], ['col', 'Круглые столбы или ямы']]],
      fields: [f('L', 'Длина', '5', 'len', '', 'slab,foot'), f('W', 'Ширина', '4', 'len', '', 'slab,foot'), f('T', 'Толщина или глубина', '10', 'size', '', 'slab,foot'),
        f('D', 'Диаметр', '30', 'size', '', 'col'), f('CH', 'Высота или глубина', '1', 'len', '', 'col'), f('count', 'Столбов или ям', '4', '', '', 'col'), f('waste', 'Запас, %', '5', '', 'проливы, неровный грунт')],
      selects: [S('bag', 'Мешок смеси', [['25', '25 кг'], ['30', '30 кг'], ['40', '40 кг']])],
      out: [['o_vol', 'Объём бетона', 'cuyd'], ['o_volw', 'Объём с запасом', 'cuyd'], ['o_bags', 'Мешков сухой смеси', ''], ['o_mass', 'Вес, примерно', 'mass']],
      how: ['<b>Плита или фундамент</b> = длина × ширина × толщина.', '<b>Круглый столб</b> = π × (диаметр ÷ 2)² × высота × количество столбов.', '<b>Мешки</b>: сухая бетонная смесь даёт около 0,47 л бетона с килограмма — около 11,7 л из мешка 25 кг. Проверьте на мешке.', '<b>Вес</b> ≈ 2 400 кг/м³.', 'Если нужно больше ~1 м³, бетон с миксера обычно дешевле и быстрее, чем мешки.'],
      faq: [['Какой толщины делать бетонную плиту?', 'Обычно 10 см для дорожек и основания сарая, 15 см и больше — для въездов и пола гаража. Несущие плиты — по чертежам конструктора.'],
        ['Сколько бетона заказывать с запасом?', 'Около 5–10 %. Грунт и опалубка никогда не бывают идеально ровными, а не хватить бетона посреди заливки гораздо хуже, чем немного оставить.'],
        ['Учтены ли арматура и основание?', 'Нет — только бетон. В нашей смете — земляные работы, основание, опалубка, арматура (по чертежам), бетон и каждая работа.']]
    }
  },
  floor: {
    slug: 'flooring-calculator',
    en: {
      title: 'Flooring Calculator – laminate, vinyl, wood: area, packs, skirting',
      desc: 'Free flooring calculator: how many packs of laminate, vinyl or engineered wood you need for a room, with cutting waste, plus underlay area and skirting board length.',
      h1: 'Flooring calculator', lead: 'How many packs of laminate, vinyl or wood flooring for a room, how much underlay and skirting. Enter the room, the waste and the area in one pack.',
      fields: [f('L', 'Room length', '5', 'len'), f('W', 'Room width', '4', 'len'), f('waste', 'Cutting waste, %', '7', '', '5–7% straight, 10–15% diagonal or herringbone'), f('pack', 'Area in one pack', '2', 'area', 'printed on the pack'), f('doors', 'Doorways', '1', '', 'no skirting across each, about 0.9 m')],
      out: [['o_area', 'Floor area', 'area'], ['o_areaw', 'Area with waste (and underlay)', 'area'], ['o_packs', 'Packs', ''], ['o_skirt', 'Skirting board', 'tape']],
      how: ['<b>Area</b> = length × width. For an L-shaped room, split it into rectangles and add the areas.', '<b>Packs</b> = area × (1 + waste %) ÷ area in one pack, rounded up.', '<b>Underlay</b> – the same area with waste.', '<b>Skirting</b> = room perimeter − 0.9 m (3 ft) for each doorway. Add about 10% for cuts at corners.'],
      faq: [['How much extra flooring should I buy?', 'About 5–7% for a straight lay in a simple room, 10% for many corners and doorways, 15% for diagonal or herringbone.'],
        ['Should I count the area under kitchen units?', 'Floating floors are usually not laid under fitted units – measure only the visible floor. Wardrobes that may be moved later are usually floored under.'],
        ['Does it include levelling and thresholds?', 'No. A full estimate from us includes removal of the old floor, levelling compound, underlay, thresholds, skirting and the work.']]
    },
    lt: {
      title: 'Grindų skaičiuoklė – laminatas, vinilas, parketlentės',
      desc: 'Nemokama grindų skaičiuoklė: kiek pakuočių laminato, vinilo ar parketlenčių reikia kambariui su atraižomis, kiek pagrindo ir grindjuosčių.',
      h1: 'Grindų skaičiuoklė', lead: 'Kiek pakuočių laminato, vinilo ar parketlenčių reikia kambariui, kiek pagrindo ir grindjuosčių. Įveskite kambarį, atraižas ir pakuotės plotą.',
      fields: [f('L', 'Kambario ilgis', '5', 'len'), f('W', 'Kambario plotis', '4', 'len'), f('waste', 'Atraižos, %', '7', '', '5–7 % tiesiai, 10–15 % įstrižai ar eglute'), f('pack', 'Plotas vienoje pakuotėje', '2', 'area', 'nurodyta ant pakuotės'), f('doors', 'Durų angų', '1', '', 'kiekvienoje be grindjuostės apie 0,9 m')],
      out: [['o_area', 'Grindų plotas', 'area'], ['o_areaw', 'Plotas su atraižomis (ir pagrindas)', 'area'], ['o_packs', 'Pakuočių', ''], ['o_skirt', 'Grindjuostės', 'tape']],
      how: ['<b>Plotas</b> = ilgis × plotis. L formos kambarį padalinkite į stačiakampius ir sudėkite plotus.', '<b>Pakuotės</b> = plotas × (1 + atraižų %) ÷ pakuotės plotas, apvalinama į didesnę pusę.', '<b>Pagrindas</b> – tas pats plotas su atraižomis.', '<b>Grindjuostės</b> = kambario perimetras − 0,9 m kiekvienai durų angai. Pridėkite ~10 % kampų pjūviams.'],
      faq: [['Kiek grindų pirkti atsargai?', 'Apie 5–7 % klojant tiesiai paprastame kambaryje, 10 % – kai daug kampų ir durų, 15 % – įstrižai ar eglute.'],
        ['Ar skaičiuoti plotą po virtuvės baldais?', 'Plaukiojančios grindys po įmontuotais baldais dažniausiai neklojamos – matuokite tik matomas grindis. Po spintomis, kurias gali tekti perkelti, dažniausiai klojama.'],
        ['Ar įskaičiuotas išlyginimas ir slenksčiai?', 'Ne. Mūsų sąmatoje – senų grindų išardymas, išlyginamasis mišinys, pagrindas, slenksčiai, grindjuostės ir darbai.']]
    },
    ru: {
      title: 'Калькулятор пола — ламинат, винил, паркетная доска',
      desc: 'Бесплатный калькулятор пола: сколько упаковок ламината, винила или паркетной доски нужно на комнату с учётом подрезки, сколько подложки и плинтуса.',
      h1: 'Калькулятор пола', lead: 'Сколько упаковок ламината, винила или паркетной доски нужно на комнату, сколько подложки и плинтуса. Введите комнату, запас и площадь в упаковке.',
      fields: [f('L', 'Длина комнаты', '5', 'len'), f('W', 'Ширина комнаты', '4', 'len'), f('waste', 'Запас на подрезку, %', '7', '', '5–7 % прямо, 10–15 % по диагонали или ёлочкой'), f('pack', 'Площадь в одной упаковке', '2', 'area', 'указана на упаковке'), f('doors', 'Дверных проёмов', '1', '', 'в каждом без плинтуса около 0,9 м')],
      out: [['o_area', 'Площадь пола', 'area'], ['o_areaw', 'Площадь с запасом (и подложка)', 'area'], ['o_packs', 'Упаковок', ''], ['o_skirt', 'Плинтус', 'tape']],
      how: ['<b>Площадь</b> = длина × ширина. Г-образную комнату разбейте на прямоугольники и сложите площади.', '<b>Упаковки</b> = площадь × (1 + запас %) ÷ площадь упаковки, с округлением вверх.', '<b>Подложка</b> — та же площадь с запасом.', '<b>Плинтус</b> = периметр комнаты − 0,9 м на каждый дверной проём. Добавьте ~10 % на резы в углах.'],
      faq: [['Сколько покрытия брать с запасом?', 'Около 5–7 % при прямой укладке в простой комнате, 10 % — при многих углах и дверях, 15 % — по диагонали или ёлочкой.'],
        ['Считать ли площадь под кухонной мебелью?', 'Плавающий пол под встроенной мебелью обычно не укладывают — измеряйте только видимый пол. Под шкафами, которые могут переставить, обычно укладывают.'],
        ['Учтены ли выравнивание и пороги?', 'Нет. В нашей смете — демонтаж старого пола, наливной пол, подложка, пороги, плинтус и работы.']]
    }
  },
  brick: {
    slug: 'brick-block-calculator',
    en: {
      title: 'Brick and Block Calculator – bricks per m², mortar',
      desc: 'Free brick and block calculator: how many bricks or concrete blocks you need for a wall, units per m² or ft², and the mortar volume. Openings and waste included.',
      h1: 'Brick and block calculator', lead: 'How many bricks or blocks for a wall and how much mortar. Pick a common size or enter your own, plus the joint and the openings.',
      preset: ['Brick or block', [['215|65|102.5|10', 'Brick 215 × 65 × 102.5 mm (UK/EU)'], ['194|57|92|10', 'Modular brick 7⅝ × 2¼ × 3⅝ in (US)'], ['440|215|100|10', 'Concrete block 440 × 215 × 100 mm'], ['397|194|194|10', 'CMU block 15⅝ × 7⅝ × 7⅝ in (US)'], ['600|200|300|3', 'Aerated block 600 × 200 × 300 mm, thin joint']]],
      fields: [f('L', 'Wall length', '6', 'len'), f('H', 'Wall height', '2.5', 'len'), f('open', 'Minus openings (windows, doors)', '2', 'area'),
        f('ul', 'Unit length, mm', '215', ''), f('uh', 'Unit height, mm', '65', ''), f('uw', 'Unit width (wall thickness), mm', '102.5', ''), f('joint', 'Joint, mm', '10', ''), f('waste', 'Waste, %', '5', '', 'breakage and cuts')],
      out: [['o_area', 'Wall area', 'area'], ['o_perm2', 'Bricks or blocks per area', 'per'], ['o_units', 'Bricks or blocks, incl. waste', ''], ['o_mortar', 'Mortar, approx.', 'cuft']],
      how: ['<b>Area</b> = length × height − openings.', '<b>Units per m²</b> = 1 ÷ ((unit length + joint) × (unit height + joint)). A standard 215 × 65 mm brick with a 10 mm joint gives about 59 per m².', '<b>Units</b> = area × units per m² × (1 + waste %), rounded up.', '<b>Mortar</b> = wall volume − volume of the units. Add 10–15% for droppings. Thin-joint blocks use adhesive instead – check its consumption.'],
      faq: [['How many bricks are in one square metre?', 'About 59–60 standard UK/EU bricks (215 × 65 mm) in a single-skin wall with 10 mm joints, and about 7 US modular bricks per ft². Double that for a one-brick (215 mm) wall.'],
        ['How much waste should I allow?', 'About 5% for bricks and blocks, more for facing bricks with many cuts or reclaimed bricks.'],
        ['Does it include lintels and wall ties?', 'No. A full estimate from us includes lintels, wall ties, bed reinforcement, DPC, insulation and the work for each.']]
    },
    lt: {
      title: 'Plytų ir blokelių skaičiuoklė – kiek plytų m², skiedinys',
      desc: 'Nemokama plytų ir blokelių skaičiuoklė: kiek plytų ar blokelių reikia sienai, kiek vienetų m² ir kiek skiedinio. Su angomis ir atsarga.',
      h1: 'Plytų ir blokelių skaičiuoklė', lead: 'Kiek plytų ar blokelių reikia sienai ir kiek skiedinio. Pasirinkite dažną dydį arba įveskite savo, siūlę ir angas.',
      preset: ['Plyta ar blokelis', [['250|65|120|10', 'Plyta 250 × 120 × 65 mm'], ['250|88|120|10', 'Plyta 250 × 120 × 88 mm (pusantros)'], ['600|200|300|3', 'Dujų silikato blokelis 600 × 200 × 300 mm, plona siūlė'], ['500|200|200|10', 'Betoninis blokelis 500 × 200 × 200 mm'], ['215|65|102.5|10', 'Plyta 215 × 102,5 × 65 mm']]],
      fields: [f('L', 'Sienos ilgis', '6', 'len'), f('H', 'Sienos aukštis', '2.5', 'len'), f('open', 'Atimti angas (langai, durys)', '2', 'area'),
        f('ul', 'Ilgis, mm', '250', ''), f('uh', 'Aukštis, mm', '65', ''), f('uw', 'Plotis (sienos storis), mm', '120', ''), f('joint', 'Siūlė, mm', '10', ''), f('waste', 'Atsarga, %', '5', '', 'dūžiai ir pjūviai')],
      out: [['o_area', 'Sienos plotas', 'area'], ['o_perm2', 'Vienetų plote', 'per'], ['o_units', 'Vienetų su atsarga', ''], ['o_mortar', 'Skiedinio, apytiksliai', 'cuft']],
      how: ['<b>Plotas</b> = ilgis × aukštis − angos.', '<b>Vienetų m²</b> = 1 ÷ ((ilgis + siūlė) × (aukštis + siūlė)). Plyta 250 × 65 mm su 10 mm siūle – apie 51 vnt. m².', '<b>Vienetai</b> = plotas × vienetų m² × (1 + atsargos %), apvalinama į didesnę pusę.', '<b>Skiedinys</b> = sienos tūris − vienetų tūris. Pridėkite 10–15 % nubyrėjimams. Plonos siūlės blokeliams – klijai, tikrinkite jų sunaudojimą.'],
      faq: [['Kiek plytų viename kvadratiniame metre?', 'Apie 51 plyta 250 × 65 mm, kai siena pusės plytos storio ir siūlė 10 mm. Vienos plytos (250 mm) storio sienai – dvigubai.'],
        ['Kiek atsargos pridėti?', 'Apie 5 % plytoms ir blokeliams, daugiau – apdailos plytoms su daug pjūvių ar naudotoms plytoms.'],
        ['Ar įskaičiuotos sąramos ir ryšiai?', 'Ne. Mūsų sąmatoje – sąramos, ryšiai, armavimas, hidroizoliacija, šiltinimas ir kiekvieno darbo kaina.']]
    },
    ru: {
      title: 'Калькулятор кирпича и блоков — сколько кирпича на м², раствор',
      desc: 'Бесплатный калькулятор кирпича и блоков: сколько кирпича или блоков нужно на стену, сколько штук на м² и сколько раствора. С учётом проёмов и запаса.',
      h1: 'Калькулятор кирпича и блоков', lead: 'Сколько кирпича или блоков нужно на стену и сколько раствора. Выберите распространённый размер или введите свой, шов и проёмы.',
      preset: ['Кирпич или блок', [['250|65|120|10', 'Кирпич 250 × 120 × 65 мм'], ['250|88|120|10', 'Кирпич 250 × 120 × 88 мм (полуторный)'], ['600|200|300|3', 'Газобетонный блок 600 × 200 × 300 мм, тонкий шов'], ['500|200|200|10', 'Бетонный блок 500 × 200 × 200 мм'], ['215|65|102.5|10', 'Кирпич 215 × 102,5 × 65 мм']]],
      fields: [f('L', 'Длина стены', '6', 'len'), f('H', 'Высота стены', '2.5', 'len'), f('open', 'Минус проёмы (окна, двери)', '2', 'area'),
        f('ul', 'Длина, мм', '250', ''), f('uh', 'Высота, мм', '65', ''), f('uw', 'Ширина (толщина стены), мм', '120', ''), f('joint', 'Шов, мм', '10', ''), f('waste', 'Запас, %', '5', '', 'бой и подрезка')],
      out: [['o_area', 'Площадь стены', 'area'], ['o_perm2', 'Штук на площадь', 'per'], ['o_units', 'Штук с запасом', ''], ['o_mortar', 'Раствора, примерно', 'cuft']],
      how: ['<b>Площадь</b> = длина × высота − проёмы.', '<b>Штук на м²</b> = 1 ÷ ((длина + шов) × (высота + шов)). Кирпич 250 × 65 мм со швом 10 мм — около 51 шт. на м².', '<b>Штуки</b> = площадь × штук на м² × (1 + запас %), с округлением вверх.', '<b>Раствор</b> = объём стены − объём кирпича. Добавьте 10–15 % на потери. Для блоков на тонком шве — клей, проверьте его расход.'],
      faq: [['Сколько кирпича в одном квадратном метре?', 'Около 51 кирпича 250 × 65 мм при кладке в полкирпича и шве 10 мм. Для стены в один кирпич (250 мм) — вдвое больше.'],
        ['Какой запас закладывать?', 'Около 5 % для кирпича и блоков, больше — для облицовочного кирпича с большим количеством резов или б/у кирпича.'],
        ['Учтены ли перемычки и связи?', 'Нет. В нашей смете — перемычки, связи, армирование, гидроизоляция, утепление и стоимость каждой работы.']]
    }
  },
  wallpaper: {
    slug: 'wallpaper-calculator',
    en: {
      title: 'Wallpaper Calculator – how many rolls for a room',
      desc: 'Free wallpaper calculator: how many rolls you need for a room, with pattern repeat, roll size (EU 0.53 × 10.05 m, 1.06 m wide, US double roll) and doors.',
      h1: 'Wallpaper calculator', lead: 'How many rolls of wallpaper for a room. Enter the room, the wall height, the roll size and the pattern repeat.',
      fields: [f('L', 'Room length', '4', 'len'), f('W', 'Room width', '3.5', 'len'), f('H', 'Wall height', '2.6', 'len'), f('rep', 'Pattern repeat', '0', 'size', '0 if no pattern to match'), f('doors', 'Doors', '1', '', 'each about 0.9 m wide')],
      selects: [S('roll', 'Roll size', [['0.53|10.05', '0.53 × 10.05 m (standard EU roll)'], ['1.06|10.05', '1.06 × 10.05 m (wide roll)'], ['0.7|10.05', '0.70 × 10.05 m'], ['0.5207|10.0584', '20.5 in × 33 ft (US double roll)']])],
      out: [['o_perim', 'Wall length to cover', 'len'], ['o_strips', 'Strips (drops)', ''], ['o_perroll', 'Strips from one roll', ''], ['o_rolls', 'Rolls', '']],
      how: ['<b>Strip length</b> = wall height + pattern repeat + 10 cm (4 in) for trimming top and bottom.', '<b>Strips from one roll</b> = roll length ÷ strip length, rounded down – the offcut is waste.', '<b>Strips</b> = (room perimeter − 0.9 m per door) ÷ roll width, rounded up. Windows are not subtracted – the strips above and below them use most of a full drop.', '<b>Rolls</b> = strips ÷ strips per roll, rounded up. Buy all rolls from the same batch number.'],
      faq: [['How many rolls of wallpaper for a room?', 'An average 4 × 3.5 m room with 2.6 m walls needs about 9 standard 0.53 × 10.05 m rolls with no pattern, more with a large repeat.'],
        ['What is a pattern repeat?', 'The height after which the pattern repeats, printed on the label (for example 64 cm). Each strip must be shifted to match, which wastes paper.'],
        ['Does it include paste and lining paper?', 'No. A full estimate from us includes wall preparation, lining paper, paste, primer and the work.']]
    },
    lt: {
      title: 'Tapetų skaičiuoklė – kiek ritinių reikia kambariui',
      desc: 'Nemokama tapetų skaičiuoklė: kiek ritinių tapetų reikia kambariui, su rašto pasikartojimu, ritinio dydžiu (0,53 × 10,05 m, 1,06 m pločio) ir durimis.',
      h1: 'Tapetų skaičiuoklė', lead: 'Kiek ritinių tapetų reikia kambariui. Įveskite kambarį, sienų aukštį, ritinio dydį ir rašto pasikartojimą.',
      fields: [f('L', 'Kambario ilgis', '4', 'len'), f('W', 'Kambario plotis', '3.5', 'len'), f('H', 'Sienų aukštis', '2.6', 'len'), f('rep', 'Rašto pasikartojimas', '0', 'size', '0, jei raštas nederinamas'), f('doors', 'Durų', '1', '', 'kiekvienos plotis apie 0,9 m')],
      selects: [S('roll', 'Ritinio dydis', [['0.53|10.05', '0,53 × 10,05 m (standartinis)'], ['1.06|10.05', '1,06 × 10,05 m (platus)'], ['0.7|10.05', '0,70 × 10,05 m']])],
      out: [['o_perim', 'Klijuojamų sienų ilgis', 'len'], ['o_strips', 'Juostų', ''], ['o_perroll', 'Juostų iš vieno ritinio', ''], ['o_rolls', 'Ritinių', '']],
      how: ['<b>Juostos ilgis</b> = sienos aukštis + rašto pasikartojimas + 10 cm apipjovimui viršuje ir apačioje.', '<b>Juostų iš ritinio</b> = ritinio ilgis ÷ juostos ilgis, apvalinama į mažesnę pusę – likutis yra atlieka.', '<b>Juostos</b> = (kambario perimetras − 0,9 m kiekvienoms durims) ÷ ritinio plotis, apvalinama į didesnę pusę. Langai neatimami – juostos virš ir po jais sunaudoja beveik visą juostą.', '<b>Ritiniai</b> = juostos ÷ juostų iš ritinio, apvalinama į didesnę pusę. Pirkite visus ritinius tos pačios partijos.'],
      faq: [['Kiek ritinių tapetų reikia kambariui?', 'Vidutiniam 4 × 3,5 m kambariui su 2,6 m sienomis – apie 9 standartinius 0,53 × 10,05 m ritinius be rašto, su dideliu raštu – daugiau.'],
        ['Kas yra rašto pasikartojimas?', 'Aukštis, po kurio raštas kartojasi, nurodytas etiketėje (pvz. 64 cm). Kiekvieną juostą tenka paslinkti, kad raštas sutaptų, todėl atliekų daugiau.'],
        ['Ar įskaičiuoti klijai ir pagrindas?', 'Ne. Mūsų sąmatoje – sienų paruošimas, pagrindo popierius, klijai, gruntas ir darbai.']]
    },
    ru: {
      title: 'Калькулятор обоев — сколько рулонов нужно на комнату',
      desc: 'Бесплатный калькулятор обоев: сколько рулонов нужно на комнату с учётом раппорта, размера рулона (0,53 × 10,05 м, метровые 1,06 м) и дверей.',
      h1: 'Калькулятор обоев', lead: 'Сколько рулонов обоев нужно на комнату. Введите комнату, высоту стен, размер рулона и раппорт.',
      fields: [f('L', 'Длина комнаты', '4', 'len'), f('W', 'Ширина комнаты', '3.5', 'len'), f('H', 'Высота стен', '2.6', 'len'), f('rep', 'Раппорт', '0', 'size', '0, если рисунок не подгоняется'), f('doors', 'Дверей', '1', '', 'ширина каждой около 0,9 м')],
      selects: [S('roll', 'Размер рулона', [['0.53|10.05', '0,53 × 10,05 м (стандартный)'], ['1.06|10.05', '1,06 × 10,05 м (метровый)'], ['0.7|10.05', '0,70 × 10,05 м']])],
      out: [['o_perim', 'Длина стен под оклейку', 'len'], ['o_strips', 'Полос', ''], ['o_perroll', 'Полос из одного рулона', ''], ['o_rolls', 'Рулонов', '']],
      how: ['<b>Длина полосы</b> = высота стены + раппорт + 10 см на подрезку сверху и снизу.', '<b>Полос из рулона</b> = длина рулона ÷ длина полосы, с округлением вниз — остаток идёт в отходы.', '<b>Полосы</b> = (периметр комнаты − 0,9 м на каждую дверь) ÷ ширина рулона, с округлением вверх. Окна не вычитаются — полосы над и под ними занимают почти целую полосу.', '<b>Рулоны</b> = полосы ÷ полос из рулона, с округлением вверх. Берите все рулоны одной партии.'],
      faq: [['Сколько рулонов обоев нужно на комнату?', 'Для средней комнаты 4 × 3,5 м с высотой стен 2,6 м — около 9 стандартных рулонов 0,53 × 10,05 м без раппорта, с крупным рисунком — больше.'],
        ['Что такое раппорт?', 'Высота, через которую повторяется рисунок, указана на этикетке (например, 64 см). Каждую полосу приходится сдвигать, чтобы рисунок совпал, поэтому отходов больше.'],
        ['Учтены ли клей и подложка?', 'Нет. В нашей смете — подготовка стен, подложка, клей, грунт и работы.']]
    }
  }
};
