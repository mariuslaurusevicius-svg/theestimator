// Skaičiuoklės: išsilyginantis mišinys, hidroizoliacija (tools/) ir rangovų – antkainis, valandos kaina (contractors/).
const f = (id, label, val, dim, extra, modes) => ({ id, label, val, dim, extra, modes });
const bags = ['25', '20', '30', '22.7'];
module.exports = {
  level: {
    slug: 'self-leveling-calculator',
    en: {
      title: 'Self-Leveling Concrete Calculator: kg, lb and Bags',
      desc: 'Free self-leveling concrete calculator: how much compound you need in kg or lb and how many bags for your floor area and average thickness.',
      h1: 'Self-leveling concrete calculator', lead: 'How many bags of self-leveling compound for a floor. Enter the area, the average thickness and the consumption from the bag.',
      fields: [f('A', 'Floor area', '12', 'area'), f('thick', 'Average thickness, mm', '5', '', '1/8 in ≈ 3 mm, 1/4 in ≈ 6 mm'), f('cons', 'Consumption, kg per m² per 1 mm', '1.6', '', 'see the bag, usually 1.5–1.8'), f('waste', 'Spare, %', '10', '')],
      bag: ['Bag size', bags], out: [['o_kg', 'Compound needed', 'mass'], ['o_bags', 'Bags', '']],
      how: ['<b>Compound, kg</b> = area × average thickness (mm) × consumption per 1 mm × (1 + spare %).', '<b>Bags</b> = kg ÷ bag size, rounded up. A 22.7 kg bag is 50 lb.', '<b>Average thickness</b>: measure the depth at 6–10 points, add them up and divide by the number of points. Then add the minimum layer at the highest point, usually 3 mm (1/8 in).'],
      faq: [['How thick can self-leveling compound be?', 'Most products are made for 3–10 mm (1/8–3/8 in), some for up to 30–50 mm (1–2 in). The range is printed on the bag.'],
        ['Why should I buy a spare bag?', 'You cannot stop halfway through a pour. If the floor turns out lower than you measured, a missing bag means a visible joint.'],
        ['Is primer included?', 'No. Count primer separately from its own label. Absorbent concrete often needs two coats.']]
    },
    lt: {
      title: 'Savaime išsilyginančio mišinio skaičiuoklė: kg ir maišai',
      desc: 'Nemokama savaime išsilyginančio mišinio skaičiuoklė: kiek kilogramų ir maišų reikia grindims pagal plotą ir vidutinį sluoksnio storį.',
      h1: 'Savaime išsilyginančio mišinio skaičiuoklė', lead: 'Kiek maišų mišinio reikia grindims išlyginti. Įveskite plotą, vidutinį storį ir sąnaudas nuo maišo.',
      fields: [f('A', 'Grindų plotas', '12', 'area'), f('thick', 'Vidutinis storis, mm', '5', ''), f('cons', 'Sąnaudos, kg/m² 1 mm storiui', '1.6', '', 'žr. maišą, dažniausiai 1,5–1,8'), f('waste', 'Atsarga, %', '10', '')],
      bag: ['Maišo dydis', ['25', '20', '30']], out: [['o_kg', 'Reikia mišinio', 'mass'], ['o_bags', 'Maišų', '']],
      how: ['<b>Mišinys, kg</b> = plotas × vidutinis storis (mm) × sąnaudos 1 mm × (1 + atsarga %).', '<b>Maišai</b> = kg ÷ maišo dydis, apvalinama į didesnę pusę.', '<b>Vidutinis storis</b>: išmatuokite gylį 6–10 taškų, sudėkite ir padalykite iš taškų skaičiaus. Pridėkite mažiausią leistiną sluoksnį aukščiausiame taške, dažniausiai 3 mm.'],
      faq: [['Kokio storio gali būti sluoksnis?', 'Dauguma mišinių skirti 3–10 mm, kai kurie – iki 30–50 mm. Leistinas storis nurodytas ant maišo.'],
        ['Kodėl verta turėti atsarginį maišą?', 'Pylimo per vidurį sustabdyti negalima. Jei grindys žemesnės, nei išmatavote, trūkstamas maišas reiškia matomą siūlę.'],
        ['Ar įskaičiuotas gruntas?', 'Ne. Gruntą skaičiuokite atskirai pagal jo pakuotę. Geriantį betoną dažnai reikia gruntuoti du kartus.']]
    },
    ru: {
      title: 'Калькулятор наливного пола: расход смеси, кг и мешки',
      desc: 'Бесплатный калькулятор наливного пола (самовыравнивающейся смеси): сколько килограммов и мешков нужно на площадь и среднюю толщину слоя.',
      h1: 'Калькулятор наливного пола', lead: 'Сколько мешков смеси нужно, чтобы выровнять пол. Введите площадь, среднюю толщину и расход с мешка.',
      fields: [f('A', 'Площадь пола', '12', 'area'), f('thick', 'Средняя толщина, мм', '5', ''), f('cons', 'Расход, кг/м² на 1 мм', '1.6', '', 'см. мешок, обычно 1,5–1,8'), f('waste', 'Запас, %', '10', '')],
      bag: ['Размер мешка', ['25', '20', '30']], out: [['o_kg', 'Нужно смеси', 'mass'], ['o_bags', 'Мешков', '']],
      how: ['<b>Смесь, кг</b> = площадь × средняя толщина (мм) × расход на 1 мм × (1 + запас %).', '<b>Мешки</b> = кг ÷ размер мешка, с округлением вверх.', '<b>Средняя толщина</b>: измерьте глубину в 6–10 точках, сложите и разделите на число точек. Прибавьте минимальный слой в самой высокой точке, обычно 3 мм.'],
      faq: [['Какой толщины может быть слой?', 'Большинство смесей рассчитаны на 3–10 мм, некоторые — до 30–50 мм. Допустимая толщина указана на мешке.'],
        ['Зачем нужен запасной мешок?', 'Остановиться посреди заливки нельзя. Если пол окажется ниже, чем вы измерили, недостающий мешок — это заметный шов.'],
        ['Учтён ли грунт?', 'Нет. Грунт считайте отдельно по его упаковке. Впитывающий бетон часто грунтуют дважды.']]
    }
  },
  waterproof: {
    slug: 'waterproofing-calculator',
    en: {
      title: 'Bathroom Waterproofing Calculator: Membrane and Tape',
      desc: 'Free waterproofing calculator for bathrooms and showers: area to coat, liquid membrane in kg or lb for all coats and the length of sealing tape.',
      h1: 'Bathroom waterproofing calculator', lead: 'How much liquid membrane and sealing tape for a bathroom floor and shower walls. The floor is turned up onto the walls all the way round.',
      fields: [f('L', 'Bathroom length', '2.5', 'len'), f('W', 'Bathroom width', '2', 'len'), f('up', 'Turn-up on the walls', '10', 'size'), f('SW', 'Shower walls, total length', '1.8', 'len', 'for example 0.9 + 0.9 m'), f('SH', 'Shower wall height', '2', 'len'), f('SC', 'Vertical corners in the shower', '1', ''), f('cons', 'Membrane, kg per m² for all coats', '1.5', '', 'see the label'), f('waste', 'Spare, %', '10', '')],
      out: [['o_area', 'Area to waterproof', 'area'], ['o_kg', 'Liquid membrane, all coats', 'mass'], ['o_tape', 'Sealing tape', 'tape']],
      how: ['<b>Area</b> = floor + turn-up around the room + shower walls (without counting the turn-up twice).', '<b>Membrane</b> = area × consumption for all coats × (1 + spare %).', '<b>Tape</b> = room perimeter + vertical shower corners × height, plus the spare. Collars for pipes and the drain are counted by the piece.'],
      faq: [['How much membrane do I need per m²?', 'For ready-mixed liquid membranes about 1–1.5 kg/m² for two coats (0.2–0.3 lb/ft²), for cement-based ones about 3 kg/m² or more. Take the exact figure from the label.'],
        ['Should the whole bathroom floor be waterproofed?', 'Yes, that is the safe choice. Water from the shower, the washing machine or a burst hose spreads over the whole floor.'],
        ['Does it include primer and collars?', 'No. Count primer from its own label and one collar for each pipe and drain.']]
    },
    lt: {
      title: 'Vonios hidroizoliacijos skaičiuoklė: masė ir juosta',
      desc: 'Nemokama vonios hidroizoliacijos skaičiuoklė: tepamas plotas, hidroizoliacinės masės kiekis kilogramais visiems sluoksniams ir sandarinimo juostos ilgis.',
      h1: 'Vonios hidroizoliacijos skaičiuoklė', lead: 'Kiek hidroizoliacinės masės ir juostos reikia vonios grindims bei dušo sienoms. Grindų hidroizoliacija užleidžiama ant visų sienų.',
      fields: [f('L', 'Vonios kambario ilgis', '2.5', 'len'), f('W', 'Vonios kambario plotis', '2', 'len'), f('up', 'Užlaida ant sienų', '10', 'size'), f('SW', 'Dušo sienų bendras ilgis', '1.8', 'len', 'pvz., 0,9 + 0,9 m'), f('SH', 'Dušo sienų aukštis', '2', 'len'), f('SC', 'Vertikalių kampų duše', '1', ''), f('cons', 'Masės sąnaudos, kg/m² visiems sluoksniams', '1.5', '', 'žr. pakuotę'), f('waste', 'Atsarga, %', '10', '')],
      out: [['o_area', 'Tepamas plotas', 'area'], ['o_kg', 'Masė visiems sluoksniams', 'mass'], ['o_tape', 'Sandarinimo juosta', 'tape']],
      how: ['<b>Plotas</b> = grindys + užlaida aplink patalpą + dušo sienos (užlaida du kartus neskaičiuojama).', '<b>Masė</b> = plotas × sąnaudos visiems sluoksniams × (1 + atsarga %).', '<b>Juosta</b> = patalpos perimetras + vertikalūs dušo kampai × aukštis, su atsarga. Manžetai vamzdžiams ir trapui skaičiuojami vienetais.'],
      faq: [['Kiek masės reikia 1 m²?', 'Paruoštos skystos masės – apie 1–1,5 kg/m² dviem sluoksniams, cementinės – apie 3 kg/m² ar daugiau. Tikslų skaičių rasite ant pakuotės.'],
        ['Ar tepti visas vonios grindis?', 'Taip, tai saugiausia. Vanduo iš dušo, skalbyklės ar trūkusios žarnelės pasklinda po visas grindis.'],
        ['Ar įskaičiuotas gruntas ir manžetai?', 'Ne. Gruntą skaičiuokite pagal jo pakuotę, o manžetų reikia po vieną kiekvienam vamzdžiui ir trapui.']]
    },
    ru: {
      title: 'Калькулятор гидроизоляции ванной: мастика и лента',
      desc: 'Бесплатный калькулятор гидроизоляции ванной и душа: площадь нанесения, количество мастики в килограммах на все слои и длина гидроизоляционной ленты.',
      h1: 'Калькулятор гидроизоляции ванной', lead: 'Сколько мастики и ленты нужно на пол ванной и стены душа. Гидроизоляция пола заводится на все стены.',
      fields: [f('L', 'Длина ванной комнаты', '2.5', 'len'), f('W', 'Ширина ванной комнаты', '2', 'len'), f('up', 'Заход на стены', '10', 'size'), f('SW', 'Общая длина стен душа', '1.8', 'len', 'например, 0,9 + 0,9 м'), f('SH', 'Высота стен душа', '2', 'len'), f('SC', 'Вертикальных углов в душе', '1', ''), f('cons', 'Расход мастики, кг/м² на все слои', '1.5', '', 'см. упаковку'), f('waste', 'Запас, %', '10', '')],
      out: [['o_area', 'Площадь гидроизоляции', 'area'], ['o_kg', 'Мастика на все слои', 'mass'], ['o_tape', 'Гидроизоляционная лента', 'tape']],
      how: ['<b>Площадь</b> = пол + заход на стены по периметру + стены душа (заход дважды не считается).', '<b>Мастика</b> = площадь × расход на все слои × (1 + запас %).', '<b>Лента</b> = периметр помещения + вертикальные углы душа × высота, с запасом. Манжеты для труб и трапа считаются поштучно.'],
      faq: [['Сколько мастики нужно на 1 м²?', 'Готовой жидкой мастики — около 1–1,5 кг/м² на два слоя, цементной — около 3 кг/м² или больше. Точную цифру смотрите на упаковке.'],
        ['Обрабатывать ли весь пол ванной?', 'Да, так надёжнее всего. Вода из душа, стиральной машины или лопнувшего шланга растекается по всему полу.'],
        ['Учтены ли грунт и манжеты?', 'Нет. Грунт считайте по его упаковке, а манжет нужно по одной на каждую трубу и трап.']]
    }
  },
  markup: {
    en: { nounits: true, mode: ['What do you know?', [['mk', 'Cost and markup'], ['mg', 'Cost and margin I want'], ['pr', 'Cost and selling price']]],
      fields: [f('cost', 'Your cost, without tax', '1000', '', 'materials, labor and overhead'), f('mk', 'Markup, %', '20', '', '', 'mk'), f('mg', 'Margin, %', '20', '', '', 'mg'), f('pr', 'Selling price, without tax', '1200', '', '', 'pr')],
      out: [['o_price', 'Selling price', ''], ['o_profit', 'Profit', ''], ['o_mk', 'Markup', ''], ['o_mg', 'Margin', '']], th: ['Markup', 'Margin', 'Price for a cost of 1,000'] },
    lt: { mode: ['Ką žinote?', [['mk', 'Savikainą ir antkainį'], ['mg', 'Savikainą ir norimą maržą'], ['pr', 'Savikainą ir pardavimo kainą']]],
      fields: [f('cost', 'Savikaina be PVM, €', '1000', '', 'medžiagos, darbas ir pridėtinės išlaidos'), f('mk', 'Antkainis, %', '20', '', '', 'mk'), f('mg', 'Marža, %', '20', '', '', 'mg'), f('pr', 'Pardavimo kaina be PVM, €', '1200', '', '', 'pr')],
      out: [['o_price', 'Pardavimo kaina, €', ''], ['o_profit', 'Pelnas, €', ''], ['o_mk', 'Antkainis', ''], ['o_mg', 'Marža', '']], th: ['Antkainis', 'Marža', 'Kaina, kai savikaina 1 000 €'] },
    ru: { mode: ['Что вы знаете?', [['mk', 'Себестоимость и наценку'], ['mg', 'Себестоимость и нужную маржу'], ['pr', 'Себестоимость и цену продажи']]],
      fields: [f('cost', 'Себестоимость без НДС, €', '1000', '', 'материалы, работа и накладные расходы'), f('mk', 'Наценка, %', '20', '', '', 'mk'), f('mg', 'Маржа, %', '20', '', '', 'mg'), f('pr', 'Цена продажи без НДС, €', '1200', '', '', 'pr')],
      out: [['o_price', 'Цена продажи, €', ''], ['o_profit', 'Прибыль, €', ''], ['o_mk', 'Наценка', ''], ['o_mg', 'Маржа', '']], th: ['Наценка', 'Маржа', 'Цена при себестоимости 1 000 €'] }
  },
  hourly: {
    en: { nounits: true,
      fields: [f('wage', 'Worker, full monthly cost', '4500', '', 'wage plus labor burden'), f('van', 'Vehicle and tools per month', '600', '', 'per worker'), f('office', 'Company costs per month', '500', '', 'per worker'), f('hours', 'Billable hours per month', '130', ''), f('mg', 'Profit margin, %', '15', '')],
      out: [['o_costh', 'Cost of one hour', ''], ['o_priceh', 'Hourly rate before tax', ''], ['o_day', '8-hour day', ''], ['o_month', 'Needed per month', '']], note: 'The figures are only an example, in any currency. Enter your own.' },
    lt: {
      fields: [f('wage', 'Darbuotojo kaina per mėnesį, €', '2200', '', 'su visais mokesčiais'), f('van', 'Transportas ir įrankiai per mėnesį, €', '350', '', 'vienam darbuotojui'), f('office', 'Įmonės išlaidos per mėnesį, €', '250', '', 'vienam darbuotojui'), f('hours', 'Apmokamų valandų per mėnesį', '130', ''), f('mg', 'Pelno marža, %', '15', '')],
      out: [['o_costh', 'Valandos savikaina, €', ''], ['o_priceh', 'Valandos kaina be PVM, €', ''], ['o_day', '8 valandų diena, €', ''], ['o_month', 'Reikia per mėnesį, €', '']], note: 'Skaičiai – tik pavyzdys. Įrašykite savo.' },
    ru: {
      fields: [f('wage', 'Стоимость работника в месяц, €', '2200', '', 'со всеми налогами'), f('van', 'Транспорт и инструмент в месяц, €', '350', '', 'на одного работника'), f('office', 'Расходы фирмы в месяц, €', '250', '', 'на одного работника'), f('hours', 'Оплачиваемых часов в месяц', '130', ''), f('mg', 'Маржа прибыли, %', '15', '')],
      out: [['o_costh', 'Себестоимость часа, €', ''], ['o_priceh', 'Цена часа без НДС, €', ''], ['o_day', '8-часовой день, €', ''], ['o_month', 'Нужно в месяц, €', '']], note: 'Цифры — только пример. Впишите свои.' }
  }
};
