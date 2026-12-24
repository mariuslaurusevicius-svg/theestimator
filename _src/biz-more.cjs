// Kiekių žiniaraštis ir darbų kainos: vonia, plytelės, elektra, durys (contractors/). Tikrinta 2026-12-24.
// Kainos – tik iš nurodytų šaltinių. Lietuvos skaičiai – iš _src/rates.cjs LT lentelės (Mariaus patvirtinta 2026-12-22).
const S = {
  ca: 'https://www.checkatrade.com/blog/cost-guides/', fs: 'https://www.fantasticservices.com/cost-guides/', mb: 'https://www.mybuilder.com/',
  ts: ['Trade Source IRE', 'https://tradesourceire.ie/tradesmen-prices-ireland-2026/'], ot: ['OnlineTradesmen', 'https://www.onlinetradesmen.ie/Blog/bathroom-renovation-costs-ireland-2026.aspx']
};
const tb = (th, rows) => `<table><thead><tr>${th.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
// Teksto lentelė (antras stulpelis – sakinys, ne skaičius)
const tt = (th, rows) => tb(th, rows).replace(/ class="n"/g, '');
const sr = (label, list) => `<p class="note">${label}: ${list.map(([n, u]) => `<a href="${u}" rel="nofollow noopener" target="_blank">${n}</a>`).join(', ')}.</p>`;
const ul = a => `<ul class="list">${a.map(x => `<li>${x}</li>`).join('')}</ul>`;
const LB = { en: 'Sources, checked in December 2026', lt: 'Šaltiniai, tikrinta 2026 m. gruodį', ru: 'Источники, проверено в декабре 2026 г.' };
const P = { en: '', lt: '/lt', ru: '/ru' };
const nf = (n, l, d = 0) => new Intl.NumberFormat(l, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' }).format(n);
const eur = (n, l) => l === 'en' ? '€' + nf(n, l) : nf(n, l) + ' €';
const sqm = l => l === 'ru' ? 'м²' : 'm²', pcs = { en: 'no.', lt: 'vnt.', ru: 'шт.' };

// Vonios 2 × 2 m, aukštis 2,5 m, durys 0,8 × 2 m: darbai pagal Lietuvos įkainius (rates.cjs LT)
const BATH = [
  [['Remove old tiles and carry them out', 'Senų plytelių nuėmimas ir išnešimas', 'Снятие и вынос старой плитки'], 22.4, 'm2', 20],
  [['Plaster the walls', 'Sienų tinkavimas', 'Штукатурка стен'], 18.4, 'm2', 20],
  [['Level the floor', 'Grindų išlyginimas mišiniu', 'Выравнивание пола смесью'], 4, 'm2', 10],
  [['Waterproof the floor and shower walls', 'Grindų ir dušo sienų hidroizoliacija', 'Гидроизоляция пола и стен душа'], 9, 'm2', 11],
  [['Tile the floor and walls', 'Grindų ir sienų plytelės', 'Плитка на полу и стенах'], 22.4, 'm2', 40],
  [['Mitred tile edges, 45°', 'Plytelių kampai 45°', 'Запил плитки под 45°'], 5, 'm', 25],
  [['Drywall ceiling', 'Gipso kartono lubos', 'Потолок из гипсокартона'], 4, 'm2', 16],
  [['Skim and paint the ceiling', 'Lubų glaistymas ir dažymas', 'Шпаклёвка и покраска потолка'], 4, 'm2', 24],
  [['Plumbing points', 'Santechnikos taškai', 'Сантехнические точки'], 5, 'pc', 60],
  [['Electrical points', 'Elektros taškai', 'Электроточки'], 4, 'pc', 30],
  [['Fit the shower enclosure', 'Dušo kabinos montavimas', 'Установка душевой кабины'], 1, 'pc', 160],
  [['Fit the door', 'Durų montavimas', 'Установка двери'], 1, 'pc', 120]
];
const IX = { en: 0, lt: 1, ru: 2 };
const bathSum = BATH.reduce((s, r) => s + r[1] * r[3], 0);
const bathTable = (l, priced) => {
  const un = { m2: sqm(l), m: l === 'ru' ? 'м' : 'm', pc: pcs[l] };
  const th = { en: ['Item', 'Unit', 'Qty', 'Rate, €', 'Total, €'], lt: ['Darbas', 'Vnt.', 'Kiekis', 'Įkainis, €', 'Suma, €'], ru: ['Работа', 'Ед.', 'Кол-во', 'Цена, €', 'Сумма, €'] }[l];
  const rows = BATH.map((r, i) => [`${i + 1}. ${r[0][IX[l]]}`, un[r[2]], nf(r[1], l, r[1] % 1 ? 1 : 0), priced ? nf(r[3], l) : '', priced ? nf(r[1] * r[3], l) : '']);
  const tot = `<b>${{ en: 'Total', lt: 'Iš viso', ru: 'Итого' }[l]}</b>`;
  return `<div class="tscroll">${tb(th, [...rows, [tot, '', '', '', priced ? `<b>${nf(bathSum, l)}</b>` : '']])}</div>`;
};
const OFFER = {
  en: h => [h, '<p><a href="/#order">Send us the drawings or photos</a> and we will return a line-by-line estimate in your company’s name, at your rates or local ones, within 1 business day. From €49 excl. VAT (€59.29 incl. VAT).</p>'],
  lt: h => [h, '<p><a href="/lt/#uzsakyti">Atsiųskite brėžinius ar nuotraukas</a> ir per 1 darbo dieną gausite sąmatą su kiekviena eilute, jūsų įmonės vardu ir jūsų įkainiais. Nuo 49 € be PVM (59,29 € su PVM).</p>'],
  ru: h => [h, '<p><a href="/ru/#zakaz">Пришлите чертежи или фотографии</a> — за 1 рабочий день подготовим смету с каждой строкой, от имени вашей компании и по вашим расценкам. От 49 € без НДС (59,29 € с НДС).</p>']
};
// Bendros UK / IE lentelės visoms kalboms
const T = {
  bathUK: l => { const h = { en: ['UK bathroom', 'MyJobQuote', 'Screwfix'], lt: ['Vonia JK', 'MyJobQuote', 'Screwfix'], ru: ['Ванная в Великобритании', 'MyJobQuote', 'Screwfix'] }[l];
    const n = { en: ['Small or basic', 'Standard family bathroom', 'Large or high-spec'], lt: ['Maža arba paprasta', 'Įprasta šeimos vonia', 'Didelė arba prabangi'], ru: ['Маленькая или простая', 'Обычная семейная', 'Большая или дорогая'] }[l];
    return `<div class="wrapn">` + tb(h, [[n[0], '£3,000–£6,000', '£3,000–£5,000'], [n[1], '£5,000–£10,000', '£5,500–£8,500'], [n[2], '£15,000–£30,000+', '£12,000–£20,000+']]) + '</div>' + sr(LB[l], [['MyJobQuote', 'https://www.myjobquote.co.uk/costs/bathroom-renovation'], ['Screwfix', 'https://www.screwfix.com/guides/bathrooms-kitchens/bathrooms/new-bathroom-costs-guide']]); },
  bathIE: l => { const n = { en: ['Irish bathroom', 'Price', 'Refresh, same layout', 'Full renovation', 'High-end or wet room'], lt: ['Vonia Airijoje', 'Kaina', 'Atnaujinimas, tas pats išdėstymas', 'Visas remontas', 'Prabangi arba „wet room“'], ru: ['Ванная в Ирландии', 'Цена', 'Обновление без переноса труб', 'Полный ремонт', 'Дорогая или wet room'] }[l];
    return tb(n.slice(0, 2), [[n[2], '€4,000–€8,000'], [n[3], '€10,000–€18,000'], [n[4], '€20,000–€40,000+']]) + sr(LB[l], [S.ot]); },
  tileUK: l => { const n = { en: ['Tiling in the UK', 'Price', 'Labour only', 'Tiles, materials and labour', 'Tiler, per day', 'Whole bathroom, walls and floor', 'Shower area'], lt: ['Plytelės JK', 'Kaina', 'Tik darbas', 'Plytelės, medžiagos ir darbas', 'Plytelių klojėjo diena', 'Visa vonia, sienos ir grindys', 'Dušo zona'], ru: ['Плитка в Великобритании', 'Цена', 'Только работа', 'Плитка, материалы и работа', 'День плиточника', 'Вся ванная, стены и пол', 'Зона душа'] }[l], m = ' / ' + sqm(l);
    return tb(n.slice(0, 2), [[n[2], '£25–£55' + m], [n[3], '£45–£130' + m], [n[4], '£200–£350'], [n[5], '£800–£1,500'], [n[6], '£250–£900']]) + sr(LB[l], [['Checkatrade', S.ca + 'tiling-cost/'], ['Fantastic Services', S.fs + 'handyman/tilers/']]); },
  tileIE: l => { const n = { en: ['Tiling labour in Ireland', 'Price', 'Floor tiles', 'Wall tiles', 'Large-format tiles', 'Removing old tiles', 'Whole bathroom'], lt: ['Plytelių klojimas Airijoje', 'Kaina', 'Grindys', 'Sienos', 'Didelio formato plytelės', 'Senų plytelių nuėmimas', 'Visa vonia'], ru: ['Укладка плитки в Ирландии', 'Цена', 'Пол', 'Стены', 'Крупный формат', 'Снятие старой плитки', 'Вся ванная'] }[l], m = ' / ' + sqm(l);
    return tb(n.slice(0, 2), [[n[2], '€35–€60' + m], [n[3], '€40–€70' + m], [n[4], '€50–€90' + m], [n[5], '€15–€30' + m], [n[6], '€1,000–€3,000+']]) + sr(LB[l], [S.ts]); },
  tileLT: l => { const n = { en: ['Tiling labour in Lithuania', 'Price', 'Tiles 30–80 cm', 'Large-format or very small tiles', 'Mitred edge, 45°', 'Waterproofing', 'Removing old tiles and carrying them out'], lt: ['Darbas', 'Kaina', 'Plytelės 30–80 cm', 'Didelės ar labai mažos plytelės', 'Plytelių kampas 45°', 'Hidroizoliacija', 'Senų plytelių nuėmimas ir išnešimas'], ru: ['Работа в Литве', 'Цена', 'Плитка 30–80 см', 'Крупная или очень мелкая плитка', 'Запил под 45°', 'Гидроизоляция', 'Снятие и вынос старой плитки'] }[l], m = ' € / ' + sqm(l);
    return tb(n.slice(0, 2), [[n[2], '40' + m], [n[3], '50–70' + m], [n[4], '20–25 € / ' + (l === 'ru' ? 'м' : 'm')], [n[5], '10–11' + m], [n[6], '20' + m]]); },
  wireUK: l => { const n = { en: ['UK property', 'MyBuilder', 'Fantastic Services', '1-bed flat', '2-bed house or flat', '3-bed house', '4-bed house'], lt: ['Būstas JK', 'MyBuilder', 'Fantastic Services', '1 miegamojo butas', '2 miegamųjų būstas', '3 miegamųjų namas', '4 miegamųjų namas'], ru: ['Жильё в Великобритании', 'MyBuilder', 'Fantastic Services', 'Квартира, 1 спальня', 'Жильё, 2 спальни', 'Дом, 3 спальни', 'Дом, 4 спальни'] }[l];
    return tb(n.slice(0, 3), [[n[3], '£3,000–£4,800', '£2,500–£4,000'], [n[4], '£3,500–£5,800', '£3,500–£5,500'], [n[5], '£4,500–£8,000', '£5,500–£8,000'], [n[6], '£6,000–£10,000', '£8,500–£12,000']]) + sr(LB[l], [['MyBuilder', S.mb + 'electrical/price-guides/cost-to-rewire-a-house'], ['Fantastic Services', S.fs + 'electrical/house-rewiring/']]); },
  wireIE: l => { const n = { en: ['Electrical work in Ireland', 'Price', 'Rewire a 3-bed house', 'New fuse board', 'New socket', 'Outdoor socket'], lt: ['Elektros darbai Airijoje', 'Kaina', '3 miegamųjų namo instaliacija', 'Naujas elektros skydelis', 'Naujas lizdas', 'Lauko lizdas'], ru: ['Электрика в Ирландии', 'Цена', 'Проводка в доме с 3 спальнями', 'Новый электрощит', 'Новая розетка', 'Уличная розетка'] }[l];
    return tb(n.slice(0, 2), [[n[2], '€6,000–€10,000+'], [n[3], '€700–€1,500+'], [n[4], '€100–€180'], [n[5], '€120–€250']]) + sr(LB[l], [S.ts]); },
  doorUK: l => { const n = { en: ['Per door, UK', 'Price', 'Hanging a standard door, labour', 'Taking out the old door and fitting a new one, labour', 'Custom or awkward opening, labour', 'Fitting a door frame', 'Door itself, hollow core', 'Door itself, solid core'], lt: ['Vienerios durys, JK', 'Kaina', 'Standartinių durų montavimas, darbas', 'Senų durų išėmimas ir naujų montavimas, darbas', 'Nestandartinė anga, darbas', 'Staktos montavimas', 'Pačios durys, tuščiavidurės', 'Pačios durys, pilnavidurės'], ru: ['Одна дверь, Великобритания', 'Цена', 'Установка обычной двери, работа', 'Демонтаж старой и установка новой, работа', 'Нестандартный проём, работа', 'Установка коробки', 'Сама дверь, пустотелая', 'Сама дверь, с заполнением'] }[l];
    return tb(n.slice(0, 2), [[n[2], '£100–£350'], [n[3], '£120–£400'], [n[4], '£100–£250'], [n[5], '£70–£200'], [n[6], '£30–£70'], [n[7], '£50–£200']]) + sr(LB[l], [['Checkatrade', S.ca + 'internal-door-cost-guide/'], ['MyBuilder', S.mb + 'windows-door-fitting/price-guides/internal-doors-cost']]); }
};
const POINTS = [[['Kitchen', 'Virtuvė', 'Кухня'], 12], [['Living room', 'Svetainė', 'Гостиная'], 10], [['Bedroom', 'Miegamasis', 'Спальня'], 8], [['Bathroom', 'Vonia', 'Ванная'], 5], [['Hall', 'Koridorius', 'Коридор'], 5]];
const pts = POINTS.reduce((s, x) => s + x[1], 0);
const pointTable = l => tb({ en: ['Room', 'Points', 'Labour at €30'], lt: ['Patalpa', 'Taškai', 'Darbas po 30 €'], ru: ['Помещение', 'Точки', 'Работа по 30 €'] }[l], [...POINTS.map(([n, c]) => [n[IX[l]], c, eur(c * 30, l)]), [`<b>${{ en: 'Total', lt: 'Iš viso', ru: 'Итого' }[l]}</b>`, `<b>${pts}</b>`, `<b>${eur(pts * 30, l)}</b>`]]);
const LTNOTE = {
  en: '<p class="note">Lithuanian rates come from our <a href="/contractors/construction-labor-prices/">labor price page</a>, where the sources are listed.</p>',
  lt: '<p class="note">Įkainiai – iš mūsų puslapio <a href="/lt/contractors/construction-labor-prices/">„Statybos darbų kainos“</a>, ten surašyti ir šaltiniai.</p>',
  ru: '<p class="note">Расценки — с нашей страницы <a href="/ru/contractors/construction-labor-prices/">«Цены на строительные работы»</a>, там же указаны источники.</p>'
};

const en = {
  boq: {
    title: 'Bill of Quantities: Meaning, Example and Free Template', card: 'What it is, a worked example and an Excel template',
    desc: 'What a bill of quantities (BOQ) means, what goes in it, a worked bathroom example with prices, and how it differs from an estimate. Free Excel template.',
    h1: 'Bill of quantities: meaning and example', alt: 'Quantity surveyor filling in a bill of quantities next to building drawings',
    lead: 'A bill of quantities (BOQ or BQ) is a list of every item of work on a job, with a unit and a measured quantity for each. Contractors put their rates against it, so every offer is based on the same amounts.',
    secs: [
      ['Bill of quantities example', bathTable('en', true) + `<p>This is a 2 × 2 m bathroom, 2.5 m high, priced with typical Lithuanian labour rates. Before pricing, the last two columns are blank: that is the bill the client sends out. Filled in, it becomes a <b>priced bill of quantities</b>.</p>`],
      ['What goes in a bill of quantities', ul(['<b>Preliminaries:</b> site set-up, scaffolding, skips, insurance, supervision.', '<b>Measured works:</b> each item with a description, unit and quantity, grouped by trade or by room.', '<b>Provisional sums:</b> an allowance for work that is expected but not designed yet.', '<b>Prime cost (PC) sums:</b> an allowance for goods the client has not chosen, such as tiles or taps.', '<b>Dayworks:</b> hourly rates for extras that cannot be measured in advance.', '<b>Summary:</b> section totals, contingency and VAT.'])],
      ['How to write a bill of quantities', '<ol class="gsteps"><li><h3>Collect the drawings and the specification</h3><p>Note which version you used. If something is missing, ask before you measure.</p></li><li><h3>Measure the quantities</h3><p>Work room by room. See <a href="/contractors/quantity-takeoff/">how to do a quantity takeoff</a>.</p></li><li><h3>Write one line for one job</h3><p>“Tile the walls, 300 × 600 mm porcelain, m²” can be priced. “Bathroom works, 1 item” cannot.</p></li><li><h3>Keep one rule for measuring</h3><p>Say whether openings are deducted and that waste is not in the quantity. Larger UK projects use NRM2, the RICS rules for detailed measurement.</p></li><li><h3>Check and send it</h3><p>Compare room areas with the plan. Send the same file to every contractor, with the price columns empty.</p></li></ol>'],
      ['BOQ, estimate or schedule of works?', tt(['Document', 'What it shows'], [['Bill of quantities', 'Items and measured quantities'], ['Schedule of works', 'What has to be done, without quantities'], ['Schedule of rates', 'Prices per unit, without quantities'], ['Estimate', 'Quantities, rates and the likely total'], ['Quote', 'A price the contractor commits to']]) + '<p>A full bill is normally used on larger, fully designed projects. For a flat or a single house, an itemised estimate usually does the same job.</p>'],
      ['Free Excel template', '<p>The workbook has a sheet for quantities and a sheet for prices, with the formulas already in place. Leave the rates empty to use it as a bill of quantities.</p>{FILE}'],
      OFFER.en('Have it done for you')
    ],
    faq: [
      ['What does “bill of quants” mean?', 'It is short for bill of quantities. BOQ and BQ mean the same thing.'],
      ['Who prepares a bill of quantities?', 'On larger projects, a quantity surveyor working for the client. On small jobs, the contractor or an estimator measures the quantities.'],
      ['Are materials included in a BOQ?', 'Usually each item covers supply and fixing, so the rate includes both. If the client buys the materials, say so in the description.'],
      ['What if the quantities turn out wrong?', 'It depends on the contract. With approximate quantities, the work is measured again when finished. Agree on this before you sign.']
    ]
  },
  bathroom: {
    title: 'Bathroom Renovation Cost: UK and Ireland Prices Compared', card: 'UK and Irish prices and a full list of the work',
    desc: 'Bathroom renovation cost in the UK and Ireland: small, standard and high-end prices, a line-by-line labour example and the items quotes leave out. With sources.',
    h1: 'Bathroom renovation cost', alt: 'Tiler working in a half-finished bathroom with grey tiles and a new shower',
    lead: 'A standard bathroom renovation costs about £5,000–£10,000 in the UK and €10,000–€18,000 in Ireland. Below: prices by type, what the money goes on and what gets forgotten.',
    secs: [
      ['Bathroom renovation cost in the UK', T.bathUK('en') + '<p>Checkatrade puts the average remodel lower, at around £4,500, with a range of £1,500–£7,500. The figures differ because each site counts different work. Ask whether tiles, the suite, waste removal and VAT are in the price.</p>'],
      ['Bathroom renovation cost in Ireland', T.bathIE('en') + '<p>Trade Source IRE gives €6,500–€14,000+ for a complete renovation. More prices are on the <a href="/contractors/construction-costs-ireland/">construction costs in Ireland</a> page.</p>'],
      ['Labour, line by line', bathTable('en', true) + `<p>A 2 × 2 m bathroom at typical Lithuanian labour rates comes to <b>${eur(bathSum, 'en')}</b> without materials. UK and Irish rates are higher, but the list of work is the same, so you can put in your own rates. Fitting the toilet, basin and taps, materials and waste removal are not in this total.</p>`],
      ['What changes the price most', ul(['<b>Moving pipes.</b> Screwfix suggests adding £500–£1,000 if the layout changes.', '<b>Tiled area.</b> Full-height walls in a small bathroom are over 18 m², four times the floor. Work out yours with the <a href="/tools/tile-calculator/">tile calculator</a>.', '<b>Condition of walls and floor.</b> Old plaster often comes off with the tiles.', '<b>The suite.</b> The same fitting work can go with a £400 or a £4,000 set.', '<b>Location.</b> London and the South East cost more than the rest of the UK.'])],
      ['What gets left out of bathroom quotes', ul(['Strip-out and a skip. Checkatrade gives £600–£1,000 for removing the old bathroom and about £320 a week for a skip.', '<a href="/guides/how-to-waterproof-a-shower/">Waterproofing</a> behind the shower and on the floor.', 'Levelling the floor and straightening the walls.', 'An extractor fan and electrical certificates.', 'Tile trims, silicone and access panels.', 'A 10–15% contingency for what is behind the old tiles.'])],
      OFFER.en('Get an estimate for your bathroom job')
    ],
    faq: [
      ['How much does a small bathroom renovation cost in the UK?', 'MyJobQuote gives £3,000–£6,000 for a small bathroom, labour included. Moving the plumbing or using expensive tiles takes it higher.'],
      ['How long does a bathroom renovation take?', 'Screwfix allows 5–10 working days for a standard replacement. Drying times for plaster, leveler and waterproofing can add several days.'],
      ['How much of the cost is labour?', 'There is no fixed share. It is lower in a simple suite swap and higher when pipes move and all the walls are tiled. An itemised estimate shows labour and materials separately.'],
      ['Is VAT included?', 'Not always. Most renovation work carries 20% VAT in the UK and 13.5% in Ireland. Ask for the total with VAT.']
    ]
  },
  tiling: {
    title: 'Tiling Cost per m²: Labour Prices in the UK and Ireland', card: 'Labour per m², day rates and whole bathrooms',
    desc: 'Tiling cost per m² in the UK, Ireland and Lithuania: labour, day rates, whole bathrooms, large-format tiles and removal. How to price a tiling job, with an example.',
    h1: 'Tiling cost per m²', alt: 'Tiler pressing a large porcelain tile onto a wall next to a level',
    lead: 'Tiling labour costs about £25–£55 per m² in the UK and €35–€70 in Ireland. With tiles and materials, Checkatrade puts the UK average at around £110 per m².',
    secs: [
      ['Tiling prices in the UK', T.tileUK('en') + '<p>Checkatrade’s average for labour is £50 per m², with a day rate of around £300. Most tilers also have a minimum charge: Fantastic Services gives £150–£200.</p>'],
      ['Tiling prices in Ireland', T.tileIE('en') + '<p>These are labour prices. Tiles, adhesive and grout are normally extra.</p>'],
      ['Tiling prices in Lithuania', T.tileLT('en') + LTNOTE.en],
      ['How to price a tiling job', `<p>Take a bathroom with 4 m² of floor and 18.4 m² of wall, 22.4 m² in total, at £50 per m²:</p>` + tb(['Item', 'Sum'], [['Tiling labour: 22.4 × £50', '£1,120'], ['Adhesive and grout: 22.4 × £10', '£224'], ['Tiles with 10% waste: 24.6 m² × £50', '£1,230'], ['<b>Total before preparation</b>', '<b>£2,574</b>']]) + '<p>Rates are Checkatrade averages. Removing old tiles, levelling and waterproofing come on top. Labour follows the real area; only the materials include waste. The <a href="/tools/tile-calculator/">tile calculator</a> gives you boxes, adhesive and grout.</p>'],
      ['What makes tiling more expensive', ul(['Tiles longer than 60 cm: two people, levelling clips and a flatter wall.', 'Mosaic, herringbone and other patterns.', 'Natural stone, which needs sealing.', 'Many cuts around pipes, niches and windows.', 'Mitred corners instead of trims.', 'Small jobs: setting out and cleaning take the same time for 3 m² as for 10 m².'])],
      OFFER.en('Get an estimate for a tiling job')
    ],
    faq: [
      ['How much does a tiler charge per day in the UK?', 'Checkatrade gives £200–£350 a day, with an average of around £300.'],
      ['Is wall tiling dearer than floor tiling?', 'Usually a little. In Ireland the guide prices are €40–€70 per m² for walls and €35–€60 for floors.'],
      ['How much does it cost to remove old tiles?', 'In Ireland, about €15–€30 per m². Allow extra for repairing the plaster underneath and for a skip.'],
      ['Do I pay for tiling waste?', 'For materials, yes: usually 10%, more for patterns. Labour is charged on the area that is tiled.']
    ]
  },
  rewiring: {
    title: 'House Rewiring Cost: UK and Ireland Prices by Size', card: 'Prices by number of bedrooms and per point',
    desc: 'House rewiring cost in the UK and Ireland by property size, price per electrical point, what a rewire includes and the making good that quotes often leave out.',
    h1: 'House rewiring cost', alt: 'Electrician pulling new cables through a chased brick wall during a house rewire',
    lead: 'Rewiring a 3-bed house costs about £4,500–£8,000 in the UK and €6,000–€10,000 in Ireland. Plastering and decorating afterwards are usually separate.',
    secs: [
      ['Rewiring cost in the UK', T.wireUK('en') + '<p>Fantastic Services adds 15–25% in London and the South East. Replacing only the worst circuits costs £1,500–£4,000 according to MyBuilder.</p>'],
      ['Rewiring cost in Ireland', T.wireIE('en')],
      ['Pricing by the point', pointTable('en') + '<p>Example for a one-bedroom flat at €30 per point, a typical labour rate in Lithuania. A point is one socket, switch or light outlet. Check whether the rate covers chasing the wall, the back box and the cable. The consumer unit, testing and materials are priced separately.</p>'],
      ['What a rewire should include', ul(['Lifting floors and chasing walls.', 'New cables, back boxes, sockets, switches and light points.', 'A new consumer unit with RCD protection.', 'Earthing and bonding.', 'Testing and the certificate.'])],
      ['What gets left out', ul(['Making good: plastering, floors and painting. MyBuilder gives £500–£2,000.', 'Extra circuits for an EV charger, heat pump or electric shower.', 'Moving furniture, or living elsewhere during the work.', 'Waste removal.']) + '<p>Work out the repairs with the <a href="/tools/plaster-calculator/">plaster calculator</a> and the <a href="/tools/paint-calculator/">paint calculator</a>.</p>'],
      ['Who is allowed to do it', '<p>In England and Wales, a rewire falls under Part P of the Building Regulations. It has to be notified to building control or certified by an electrician registered with a competent person scheme. In Ireland, use a Registered Electrical Contractor (Safe Electric) and ask for the completion certificate.</p>'],
      OFFER.en('Get an estimate for the whole job')
    ],
    faq: [
      ['How long does it take to rewire a 3-bed house?', 'MyBuilder says 5–10 days, Fantastic Services 7–10 days. Plastering and drying come after that.'],
      ['Can you live in the house during a rewire?', 'It is possible room by room, but slower and dusty, and the power is off for part of the day. An empty house is quicker and often cheaper.'],
      ['How do I know if a house needs rewiring?', 'Ask for an Electrical Installation Condition Report (EICR). MyBuilder gives £150–£300 for one.'],
      ['Is plastering included in a rewire quote?', 'Often not. Ask for it as a separate line so you can compare offers.']
    ]
  },
  doors: {
    title: 'Internal Door Fitting Cost: Price per Door, UK and Ireland', card: 'Price per door, frames and fire doors',
    desc: 'Internal door fitting cost in the UK, Ireland and Lithuania: labour per door, frames, door prices and fire doors, plus a pricing example for a whole house.',
    h1: 'Internal door fitting cost', alt: 'Carpenter fitting hinges on a white internal door in a renovated hallway',
    lead: 'Hanging an internal door costs about £100–£350 in labour in the UK and €100–€200 in Ireland. The door, handles and a new frame come on top.',
    secs: [
      ['Door fitting cost in the UK', T.doorUK('en') + '<p>Checkatrade puts the average at around £250 per door. A full set in one visit costs less per door than one door on its own.</p>'],
      ['Ireland and Lithuania', tb(['Country', 'Labour per door'], [['Ireland', '€100–€200'], ['Lithuania', '€90–€120']]) + sr(LB.en, [S.ts, ['our Lithuanian price list', 'https://theestimator.eu/contractors/construction-labor-prices/']])],
      ['Example: six doors in a house', tb(['Item', 'Sum'], [['Take out and fit: 6 × £150', '£900'], ['Solid core doors: 6 × £100', '£600'], ['Handles, latches and hinges: 6 × £30', '£180'], ['<b>Total without painting</b>', '<b>£1,680</b>']]) + '<p>The door and labour rates are within the ranges above. The £30 for hardware is our assumption, so replace it with the client’s choice.</p>'],
      ['What to check before you price', ul(['Is the frame square and does it stay? Fitting a new one adds £70–£200.', 'Height after the new floor goes in. Doors may need trimming.', 'Wall thickness, for the lining and the architrave.', 'Which way each door opens.', 'Who paints the doors and who takes the old ones away.'])],
      ['Fire doors', '<p>An FD30 fire door has to be fitted as a complete set: door, frame, intumescent strips, hinges and closer. Checkatrade gives £65–£80 for a basic veneered FD30 door and £50–£200 for hardware supplied and fitted. In the UK they are typically needed between a house and an attached garage, and on the stairs of a loft conversion. Check with building control, because the rules depend on the building.</p>'],
      OFFER.en('Get an estimate for the whole job')
    ],
    faq: [
      ['How much does a carpenter charge to hang a door?', 'In the UK, £100–£350 per door for labour, according to Checkatrade. In Ireland, €100–€200.'],
      ['How long does it take to fit an internal door?', 'Often one to two hours in a sound frame, longer if the frame is replaced or the door has to be trimmed.'],
      ['Does the price include the door?', 'Usually not. Labour, the door and the hardware should be three separate lines in the estimate.'],
      ['Can I keep the old frame?', 'Yes, if it is square, solid and the right size. It saves the cost of a new lining and repairs to the plaster.']
    ]
  }
};
const lt = {
  boq: {
    title: 'Darbų kiekių žiniaraštis: kas tai ir pavyzdys su kainomis', card: 'Kas tai, pavyzdys su kainomis ir „Excel“ šablonas',
    desc: 'Kas yra darbų kiekių žiniaraštis, kas jame rašoma ir kuo jis skiriasi nuo sąmatos. Vonios remonto pavyzdys su kiekiais ir kainomis, nemokamas „Excel“ šablonas.',
    h1: 'Darbų kiekių žiniaraštis: kas tai ir pavyzdys', alt: 'Sąmatininkas prie brėžinių pildo darbų kiekių žiniaraštį',
    lead: 'Darbų kiekių žiniaraštis – visų objekto darbų sąrašas, kuriame prie kiekvieno darbo yra vienetas ir išmatuotas kiekis. Rangovai įrašo savo įkainius, todėl visi pasiūlymai skaičiuojami nuo tų pačių kiekių.',
    secs: [
      ['Kiekių žiniaraščio pavyzdys', bathTable('lt', true) + '<p>Tai 2 × 2 m vonia, aukštis 2,5 m, darbai įkainoti įprastais Lietuvos įkainiais. Kol kainų nėra, du paskutiniai stulpeliai lieka tušti – tokį žiniaraštį užsakovas siunčia rangovams.</p>' + LTNOTE.lt],
      ['Kas rašoma žiniaraštyje', ul(['<b>Pasirengimas:</b> pastoliai, konteineriai, aptvėrimas, draudimas, darbų vadovas.', '<b>Darbai:</b> aprašymas, vienetas ir kiekis, sugrupuota pagal darbų rūšis arba patalpas.', '<b>Rezervinės sumos:</b> darbams, kurie numatomi, bet dar nesuprojektuoti.', '<b>Medžiagų sumos:</b> prekėms, kurių užsakovas dar neišsirinko, pavyzdžiui, plytelėms ar maišytuvams.', '<b>Valandiniai įkainiai</b> papildomiems darbams.', '<b>Suvestinė:</b> skyrių sumos, rezervas ir PVM.'])],
      ['Kaip sudaryti kiekių žiniaraštį', '<ol class="gsteps"><li><h3>Surinkite brėžinius ir specifikaciją</h3><p>Užsirašykite, kurią versiją naudojote. Jei ko nors trūksta, klauskite prieš matuodami.</p></li><li><h3>Suskaičiuokite kiekius</h3><p>Eikite patalpa po patalpos. Žr. <a href="/lt/contractors/quantity-takeoff/">kaip skaičiuoti kiekius iš brėžinių</a>.</p></li><li><h3>Vienas darbas – viena eilutė</h3><p>„Sienų plytelės 30 × 60 cm, m²“ galima įkainoti. „Vonios darbai, 1 kompl.“ – ne.</p></li><li><h3>Laikykitės vienos matavimo taisyklės</h3><p>Parašykite, ar angos atimtos, ir kad atsarga į kiekį neįskaičiuota.</p></li><li><h3>Patikrinkite ir išsiųskite</h3><p>Patalpų plotus palyginkite su planu. Visiems rangovams siųskite tą patį failą tuščiais kainų stulpeliais.</p></li></ol>'],
      ['Žiniaraštis, sąmata ar pasiūlymas?', tt(['Dokumentas', 'Kas jame'], [['Darbų kiekių žiniaraštis', 'Darbai ir išmatuoti kiekiai'], ['Darbų sąrašas', 'Ką reikia padaryti, be kiekių'], ['Įkainių lentelė', 'Vieneto kainos, be kiekių'], ['Sąmata', 'Kiekiai, įkainiai ir bendra suma'], ['Komercinis pasiūlymas', 'Kaina, kurios rangovas įsipareigoja laikytis']])],
      ['Nemokamas „Excel“ šablonas', '<p>Faile yra kiekių ir kainų lapai su paruoštomis formulėmis. Palikite įkainius tuščius ir turėsite kiekių žiniaraštį.</p>{FILE}'],
      OFFER.lt('Paruošime už jus')
    ],
    faq: [
      ['Kas rengia darbų kiekių žiniaraštį?', 'Didesniuose objektuose – projektuotojas arba užsakovo sąmatininkas. Mažesniuose kiekius išsimatuoja pats rangovas.'],
      ['Ar į žiniaraštį įeina medžiagos?', 'Dažniausiai įkainis apima ir darbą, ir medžiagas. Jei medžiagas perka užsakovas, parašykite tai aprašyme.'],
      ['Ką daryti, jei kiekiai nesutampa su faktu?', 'Priklauso nuo sutarties. Jei kiekiai orientaciniai, baigus darbą jie matuojami iš naujo. Susitarkite dėl to prieš pasirašydami.'],
      ['Kaip žiniaraštis vadinasi angliškai?', '„Bill of quantities“, trumpai BOQ arba BQ.']
    ]
  },
  bathroom: {
    title: 'Vonios remonto kaina: darbų įkainiai ir skaičiavimo pavyzdys', card: 'Darbai po eilutę, Lietuvos, Airijos ir JK kainos',
    desc: 'Kiek kainuoja vonios remontas: 4 m² vonios darbai po eilutę su Lietuvos įkainiais, kas neįeina į kainą ir kiek tokia vonia kainuoja Airijoje bei JK. Su šaltiniais.',
    h1: 'Vonios remonto kaina', alt: 'Meistras klijuoja pilkas plyteles pusiau įrengtoje vonioje su nauju dušu',
    lead: `4 m² vonios remonto darbai Lietuvoje pagal įprastus įkainius kainuoja apie ${eur(bathSum, 'lt')} be medžiagų ir santechnikos prietaisų montavimo. Žemiau – kiekviena eilutė ir tai, kas dažniausiai pamirštama.`,
    secs: [
      ['Vonios remonto darbų kaina po eilutę', bathTable('lt', true) + '<p>Vonia 2 × 2 m, aukštis 2,5 m, plytelės ant visų sienų. Neįskaičiuota: plytelės, mišiniai ir kitos medžiagos, klozeto, praustuvo ir maišytuvų montavimas, šiukšlių išvežimas.</p>' + LTNOTE.lt],
      ['Kas labiausiai keičia kainą', ul(['<b>Vamzdžių perkėlimas.</b> Kitoje vietoje statomas dušas ar klozetas reiškia griovimą, naujus taškus ir ilgesnį darbą.', '<b>Plytelių plotas.</b> Mažoje vonioje sienų plotas apie keturis kartus didesnis už grindų. Savo plotą suskaičiuokite <a href="/lt/tools/tile-calculator/">plytelių skaičiuokle</a>.', '<b>Sienų būklė.</b> Senuose namuose kartu su plytelėmis nukrenta ir tinkas.', '<b>Plytelių dydis.</b> Didelio formato klijavimas – 50–70 €/m² vietoj 40 €/m².', '<b>Santechnika.</b> Tas pats montavimo darbas tinka ir pigiam, ir brangiam komplektui.'])],
      ['Kas pamirštama sąmatoje', ul(['Šiukšlių išnešimas ir išvežimas, ypač daugiabutyje be lifto.', '<a href="/lt/guides/how-to-waterproof-a-shower/">Hidroizoliacija</a> ir sandarinimo juosta kampuose.', 'Grindų ir sienų lyginimas.', 'Revizinės durelės, ventiliatorius, silikonas, kampų profiliai.', 'Laikas, kol džiūsta tinkas ir hidroizoliacija.', '10–15 % rezervas tam, kas atsivers po senomis plytelėmis.'])],
      ['Vonios remontas Airijoje', T.bathIE('lt') + '<p>Daugiau – puslapyje <a href="/lt/contractors/construction-costs-ireland/">„Statybos darbų kainos Airijoje“</a>.</p>'],
      ['Vonios remontas Jungtinėje Karalystėje', T.bathUK('lt') + '<p>Šios kainos – su darbu ir medžiagomis. Šaltiniai skaičiuoja skirtingus darbus, todėl skiriasi ir sumos.</p>'],
      OFFER.lt('Sąmata jūsų voniai')
    ],
    faq: [
      ['Kiek kainuoja 4 m² vonios remontas?', `Darbai pagal įprastus Lietuvos įkainius – apie ${eur(bathSum, 'lt')}. Medžiagos, santechnika ir jos montavimas skaičiuojami atskirai.`],
      ['Kiek laiko trunka vonios remontas?', 'Dažniausiai 2–4 savaites: dalį laiko užima džiūvimas. Jei keičiami vamzdžiai ar lyginamos sienos, ilgiau.'],
      ['Ar galima klijuoti plyteles ant senų?', 'Galima, jei senos laikosi tvirtai ir yra lygios. Tačiau sumažėja patalpa, o hidroizoliacijos po senomis plytelėmis nepatikrinsite.'],
      ['Kodėl meistrų kainos taip skiriasi?', 'Dažniausiai todėl, kad vienas įskaičiuoja demontavimą, hidroizoliaciją ir išvežimą, o kitas – ne. Prašykite sąmatos su kiekviena eilute.']
    ]
  },
  tiling: {
    title: 'Plytelių klijavimo kaina už m²: Lietuva, Airija, JK', card: 'Kaina už m², dideli formatai, hidroizoliacija',
    desc: 'Plytelių klijavimo kaina už kvadratinį metrą: įprastos ir didelio formato plytelės, kampai 45°, hidroizoliacija, senų plytelių nuėmimas. Skaičiavimo pavyzdys.',
    h1: 'Plytelių klijavimo kaina už m²', alt: 'Plytelių klojėjas spaudžia didelę plytelę prie sienos, šalia gulsčiukas',
    lead: 'Plytelių klijavimas Lietuvoje kainuoja apie 40 €/m², didelio formato ar labai mažų plytelių – 50–70 €/m². Tai kaina už darbą, be plytelių ir klijų.',
    secs: [
      ['Plytelių klijavimo įkainiai Lietuvoje', T.tileLT('lt') + LTNOTE.lt],
      ['Skaičiavimo pavyzdys', '<p>Vonia, kurioje 4 m² grindų ir 18,4 m² sienų, iš viso 22,4 m²:</p>' + tb(['Darbas', 'Suma'], [['Senų plytelių nuėmimas: 22,4 × 20 €', '448 €'], ['Hidroizoliacija: 9 × 11 €', '99 €'], ['Plytelių klijavimas: 22,4 × 40 €', '896 €'], ['Kampai 45°: 5 m × 25 €', '125 €'], ['<b>Darbas iš viso</b>', '<b>1 568 €</b>']]) + '<p>Darbas skaičiuojamas pagal tikrą plotą, o plytelių perkama 10 % daugiau. Dėžes, klijus ir glaistą suskaičiuos <a href="/lt/tools/tile-calculator/">plytelių skaičiuoklė</a>.</p>'],
      ['Kas didina kainą', ul(['Ilgesnės nei 60 cm plytelės: reikia dviejų žmonių, lyginimo sistemos ir lygesnės sienos.', 'Mozaika, eglutė ir kiti raštai.', 'Natūralus akmuo.', 'Daug pjovimo prie vamzdžių, nišų ir langų.', 'Kampai 45° vietoj profilių.', 'Mažas plotas: pasiruošti 3 m² užtrunka tiek pat, kiek ir 10 m².'])],
      ['Plytelių klojimas Airijoje', T.tileIE('lt') + '<p>Tai kaina už darbą. Plytelės, klijai ir glaistas – atskirai.</p>'],
      ['Plytelių klojimas Jungtinėje Karalystėje', T.tileUK('lt')],
      OFFER.lt('Sąmata plytelių darbams')
    ],
    faq: [
      ['Kiek kainuoja plytelių klijavimas už kvadratinį metrą?', 'Įprasto dydžio (30–80 cm) – apie 40 €/m², didelio formato ar labai mažų – 50–70 €/m². Tai kaina už darbą.'],
      ['Kiek kainuoja nuimti senas plyteles?', 'Apie 20 €/m² su išnešimu. Šiukšlių išvežimas ir tinko taisymas paprastai skaičiuojami atskirai.'],
      ['Ar į kainą įeina hidroizoliacija?', 'Dažniausiai ne. Ji kainuoja apie 10–11 €/m² ir sąmatoje turi būti atskira eilutė.'],
      ['Kiek plytelių pirkti atsargai?', 'Paprastam klojimui – apie 10 %, eglutei ir įstrižam – apie 15 %.']
    ]
  },
  rewiring: {
    title: 'Elektros instaliacijos keitimo kaina bute: skaičiuojame taškais', card: 'Taško kaina, buto pavyzdys, Airija ir JK',
    desc: 'Elektros instaliacijos keitimo kaina: elektros taško įkainis, dviejų kambarių buto pavyzdys, kas neįeina į kainą ir kiek tai kainuoja Airijoje bei JK. Su šaltiniais.',
    h1: 'Elektros instaliacijos keitimo kaina', alt: 'Elektrikas tiesia naujus kabelius plytų sienoje iškirstose vagose',
    lead: `Elektros darbai Lietuvoje dažniausiai skaičiuojami taškais, vienas taškas – apie 30 €. Dviejų kambarių bute, kur yra ${pts} taškų, darbas kainuotų apie ${eur(pts * 30, 'lt')} be medžiagų ir skydelio.`,
    secs: [
      ['Pavyzdys: dviejų kambarių butas', pointTable('lt') + '<p>Taškas – vienas lizdas, jungiklis ar šviestuvo išvadas. Taškų skaičius čia yra pavyzdys, savo bute suskaičiuokite patys.</p>' + LTNOTE.lt],
      ['Ką pasitikslinti dėl taško kainos', ul(['Ar įeina vagų kirtimas ir dėžutės gręžimas. Betone tai trunka gerokai ilgiau nei gipso kartone.', 'Ar įeina kabelis ir montavimo dėžutė.', 'Ar lizdų ir jungiklių pastatymas po apdailos skaičiuojamas atskirai.', 'Kaip skaičiuojamas dvigubas ar trigubas lizdas: kaip vienas taškas ar kaip keli.'])],
      ['Kas turi būti sąmatoje', ul(['Senos instaliacijos atjungimas ir išmontavimas.', 'Nauji kabeliai, dėžutės, lizdai, jungikliai.', 'Elektros skydelis su automatais ir srovės nuotėkio relėmis.', 'Atskiros linijos viryklei, skalbyklei, boileriui.', 'Varžų matavimai ir dokumentai.', 'Vagų užtaisymas, glaistymas ir dažymas. Kiekius suskaičiuos <a href="/lt/tools/plaster-calculator/">glaisto</a> ir <a href="/lt/tools/paint-calculator/">dažų</a> skaičiuoklės.'])],
      ['Kas gali atlikti darbus', '<p>Elektros įrenginius Lietuvoje turi įrengti atestuotas elektrikas arba įmonė (atestatus išduoda VERT). Atestato paprašykite prieš pradėdami, o baigus – matavimų protokolo.</p>'],
      ['Elektros instaliacija Airijoje', T.wireIE('lt')],
      ['Elektros instaliacija Jungtinėje Karalystėje', T.wireUK('lt') + '<p>Sienų užtaisymas dažniausiai neįskaičiuotas: „MyBuilder“ jam numato 500–2 000 £.</p>'],
      OFFER.lt('Sąmata visam remontui')
    ],
    faq: [
      ['Kiek kainuoja vienas elektros taškas?', 'Apie 30 € už darbą. Pasitikslinkite, ar įskaičiuotas vagų kirtimas, dėžutė ir kabelis.'],
      ['Kiek elektros taškų reikia dviejų kambarių butui?', 'Dažnai 35–50. Daugiausia jų virtuvėje, nes atskirų lizdų reikia kiekvienam prietaisui.'],
      ['Ar galima keisti tik dalį instaliacijos?', 'Galima, pavyzdžiui, tik virtuvės ir vonios linijas. Tačiau seni aliumininiai laidai lieka, o juos keisti po remonto bus brangiau.'],
      ['Kada keisti instaliaciją remonto metu?', 'Po griovimo ir prieš tinkavimą. Vėliau tektų kirsti jau sutvarkytas sienas.']
    ]
  },
  doors: {
    title: 'Vidaus durų montavimo kaina: Lietuva, Airija ir JK', card: 'Vienerių durų kaina ir viso buto pavyzdys',
    desc: 'Kiek kainuoja vidaus durų montavimas: vienerių durų įkainis Lietuvoje, Airijoje ir JK, viso buto pavyzdys, ką patikrinti prieš užsakant ir kas neįeina į kainą.',
    h1: 'Vidaus durų montavimo kaina', alt: 'Stalius suremontuotame koridoriuje tvirtina baltų vidaus durų vyrius',
    lead: 'Vienerių vidaus durų montavimas Lietuvoje kainuoja apie 90–120 €. Durys, stakta, apvadai ir rankenos – atskirai.',
    secs: [
      ['Durų montavimo kaina pagal šalį', tb(['Šalis', 'Darbas už vienerias duris'], [['Lietuva', '90–120 €'], ['Airija', '100–200 €'], ['Jungtinė Karalystė', '100–350 £']]) + sr(LB.lt, [['mūsų Lietuvos įkainiai', 'https://theestimator.eu/lt/contractors/construction-labor-prices/'], S.ts, ['Checkatrade', S.ca + 'internal-door-cost-guide/']])],
      ['Pavyzdys: penkerios durys bute', tb(['Darbas', 'Suma'], [['Durų montavimas: 5 × 120 €', '600 €'], ['Grindjuostės: 45 m × 9 €', '405 €'], ['<b>Darbas iš viso</b>', '<b>1 005 €</b>']]) + '<p>Grindjuostės dažnai montuojamos kartu, todėl jas verta skaičiuoti toje pačioje sąmatoje. Senų durų išėmimas, išnešimas ir pačios durys neįskaičiuoti.</p>'],
      ['Ką patikrinti prieš užsakant duris', ul(['Angos plotį ir aukštį trijose vietose.', 'Grindų aukštį po remonto: laminatas ir pagrindas pakelia grindis 10–15 mm.', 'Sienos storį. Nuo jo priklauso staktos praplatinimai.', 'Į kurią pusę atsidaro durys ir ar jos nekliudys jungikliui.', 'Ar vonios duryse yra tarpas arba grotelės vėdinimui.'])],
      ['Kas dažnai neįeina į kainą', ul(['Senų durų ir staktos išmontavimas.', 'Angos platinimas arba siaurinimas.', 'Staktos praplatinimai ir apvadai iš antros pusės.', 'Spynos ir rankenos įleidimas.', 'Senų durų išvežimas.'])],
      ['Kainos Jungtinėje Karalystėje', T.doorUK('lt')],
      OFFER.lt('Sąmata visam remontui')
    ],
    faq: [
      ['Kiek kainuoja sumontuoti vienerias vidaus duris?', 'Lietuvoje – apie 90–120 € už darbą. Pilnos komplektacijos durys su praplatinimais kainuoja brangiau.'],
      ['Kada montuoti duris remonto metu?', 'Po grindų klojimo ir sienų dažymo, prieš grindjuostes. Taip stakta priglunda prie gatavų grindų.'],
      ['Kiek laiko trunka durų montavimas?', 'Vienerios durys su stakta – apie 2–3 valandas, jei anga paruošta.'],
      ['Ar galima palikti seną staktą?', 'Galima, jei ji tvirta, statmena ir tinka naujoms durims. Dažniausiai paprasčiau keisti visą komplektą.']
    ]
  }
};
const ru = {
  boq: {
    title: 'Ведомость объёмов работ: что это и пример с ценами', card: 'Что это, пример с ценами и шаблон Excel',
    desc: 'Что такое ведомость объёмов работ, что в неё входит и чем она отличается от сметы. Пример для ремонта ванной с объёмами и ценами, бесплатный шаблон Excel.',
    h1: 'Ведомость объёмов работ: что это и пример', alt: 'Сметчик заполняет ведомость объёмов работ рядом с чертежами',
    lead: 'Ведомость объёмов работ — это список всех работ на объекте, где для каждой указаны единица и измеренное количество. Подрядчики вписывают свои расценки, и все предложения считаются от одних и тех же объёмов.',
    secs: [
      ['Пример ведомости', bathTable('ru', true) + '<p>Ванная 2 × 2 м, высота 2,5 м, работы посчитаны по обычным расценкам в Литве. Пока цен нет, два последних столбца пустые — в таком виде заказчик рассылает ведомость подрядчикам.</p>' + LTNOTE.ru],
      ['Что входит в ведомость', ul(['<b>Подготовка:</b> леса, контейнеры, ограждение, страховка, руководство работами.', '<b>Работы:</b> описание, единица и количество, по видам работ или по помещениям.', '<b>Резервные суммы:</b> на работы, которые ожидаются, но ещё не спроектированы.', '<b>Суммы на материалы,</b> которые заказчик ещё не выбрал, например плитку или смесители.', '<b>Почасовые расценки</b> на дополнительные работы.', '<b>Сводка:</b> итоги по разделам, резерв и НДС.'])],
      ['Как составить ведомость', '<ol class="gsteps"><li><h3>Соберите чертежи и спецификацию</h3><p>Запишите, какой версией пользовались. Если чего-то не хватает, спросите до начала подсчёта.</p></li><li><h3>Посчитайте объёмы</h3><p>Идите помещение за помещением. См. <a href="/ru/contractors/quantity-takeoff/">как считать объёмы по чертежам</a>.</p></li><li><h3>Одна работа — одна строка</h3><p>«Плитка на стены 30 × 60 см, м²» можно оценить. «Работы в ванной, 1 компл.» — нельзя.</p></li><li><h3>Держитесь одного правила</h3><p>Укажите, вычтены ли проёмы, и что запас в количество не включён.</p></li><li><h3>Проверьте и отправьте</h3><p>Сравните площади помещений с планом. Всем подрядчикам отправьте один и тот же файл с пустыми столбцами цен.</p></li></ol>'],
      ['Ведомость, смета или предложение?', tt(['Документ', 'Что в нём'], [['Ведомость объёмов работ', 'Работы и измеренные объёмы'], ['Перечень работ', 'Что сделать, без объёмов'], ['Таблица расценок', 'Цены за единицу, без объёмов'], ['Смета', 'Объёмы, расценки и общая сумма'], ['Коммерческое предложение', 'Цена, которую подрядчик обязуется держать']])],
      ['Бесплатный шаблон Excel', '<p>В файле есть листы для объёмов и для цен с готовыми формулами. Оставьте расценки пустыми — получится ведомость объёмов.</p>{FILE}'],
      OFFER.ru('Подготовим за вас')
    ],
    faq: [
      ['Кто составляет ведомость объёмов работ?', 'На крупных объектах — проектировщик или сметчик заказчика. На небольших объёмы считает сам подрядчик.'],
      ['Входят ли в ведомость материалы?', 'Обычно расценка включает и работу, и материалы. Если материалы покупает заказчик, напишите это в описании.'],
      ['Что делать, если объёмы не совпали с фактом?', 'Зависит от договора. Если объёмы ориентировочные, после окончания работ их измеряют заново. Договоритесь об этом до подписания.'],
      ['Как ведомость называется по-английски?', 'Bill of quantities, сокращённо BOQ или BQ.']
    ]
  },
  bathroom: {
    title: 'Сколько стоит ремонт ванной: цены на работы и пример', card: 'Работы построчно, цены в Литве, Ирландии и Британии',
    desc: 'Сколько стоит ремонт ванной: работы для ванной 4 м² построчно по расценкам в Литве, что не входит в цену и сколько стоит такой ремонт в Ирландии и Великобритании.',
    h1: 'Стоимость ремонта ванной', alt: 'Мастер укладывает серую плитку в наполовину готовой ванной с новым душем',
    lead: `Работы по ремонту ванной 4 м² в Литве по обычным расценкам стоят около ${eur(bathSum, 'ru')} без материалов и установки сантехники. Ниже — каждая строка и то, что чаще всего забывают.`,
    secs: [
      ['Цена работ построчно', bathTable('ru', true) + '<p>Ванная 2 × 2 м, высота 2,5 м, плитка на всех стенах. Не включены: плитка, смеси и другие материалы, установка унитаза, раковины и смесителей, вывоз мусора.</p>' + LTNOTE.ru],
      ['Что сильнее всего меняет цену', ul(['<b>Перенос труб.</b> Душ или унитаз на новом месте — это демонтаж, новые точки и больше времени.', '<b>Площадь плитки.</b> В маленькой ванной стены примерно в четыре раза больше пола. Посчитайте свою площадь в <a href="/ru/tools/tile-calculator/">калькуляторе плитки</a>.', '<b>Состояние стен.</b> В старых домах вместе с плиткой отваливается и штукатурка.', '<b>Размер плитки.</b> Крупный формат — 50–70 €/м² вместо 40 €/м².', '<b>Сантехника.</b> Работа по установке почти одинакова для дешёвого и дорогого комплекта.'])],
      ['Что забывают в смете', ul(['Вынос и вывоз мусора, особенно в доме без лифта.', '<a href="/ru/guides/how-to-waterproof-a-shower/">Гидроизоляция</a> и лента в углах.', 'Выравнивание пола и стен.', 'Ревизионный люк, вентилятор, силикон, уголки.', 'Время на высыхание штукатурки и гидроизоляции.', 'Резерв 10–15 % на то, что откроется под старой плиткой.'])],
      ['Ремонт ванной в Ирландии', T.bathIE('ru') + '<p>Подробнее — на странице <a href="/ru/contractors/construction-costs-ireland/">о ценах на строительные работы в Ирландии</a>.</p>'],
      ['Ремонт ванной в Великобритании', T.bathUK('ru') + '<p>Это цены с работой и материалами. Источники считают разный набор работ, поэтому и суммы разные.</p>'],
      OFFER.ru('Смета на вашу ванную')
    ],
    faq: [
      ['Сколько стоит ремонт ванной 4 м²?', `Работы по обычным расценкам в Литве — около ${eur(bathSum, 'ru')}. Материалы, сантехника и её установка считаются отдельно.`],
      ['Сколько длится ремонт ванной?', 'Чаще всего 2–4 недели: часть времени уходит на высыхание. С переносом труб или выравниванием стен — дольше.'],
      ['Можно ли клеить плитку на старую?', 'Можно, если старая держится крепко и лежит ровно. Но помещение станет меньше, а гидроизоляцию под старой плиткой проверить не получится.'],
      ['Почему цены мастеров так отличаются?', 'Обычно один включает демонтаж, гидроизоляцию и вывоз, а другой — нет. Просите смету с каждой строкой.']
    ]
  },
  tiling: {
    title: 'Укладка плитки: цена за м² в Литве, Ирландии и Британии', card: 'Цена за м², крупный формат, гидроизоляция',
    desc: 'Цена укладки плитки за квадратный метр: обычная и крупноформатная плитка, запил 45°, гидроизоляция, снятие старой плитки. Пример расчёта для ванной и источники.',
    h1: 'Цена укладки плитки за м²', alt: 'Плиточник прижимает большую плитку к стене, рядом уровень',
    lead: 'Укладка плитки в Литве стоит около 40 €/м², крупного формата или очень мелкой — 50–70 €/м². Это цена работы, без плитки и клея.',
    secs: [
      ['Расценки в Литве', T.tileLT('ru') + LTNOTE.ru],
      ['Пример расчёта', '<p>Ванная, где 4 м² пола и 18,4 м² стен, всего 22,4 м²:</p>' + tb(['Работа', 'Сумма'], [['Снятие старой плитки: 22,4 × 20 €', '448 €'], ['Гидроизоляция: 9 × 11 €', '99 €'], ['Укладка плитки: 22,4 × 40 €', '896 €'], ['Запил 45°: 5 м × 25 €', '125 €'], ['<b>Всего работа</b>', '<b>1 568 €</b>']]) + '<p>Работа считается по реальной площади, а плитки покупают на 10 % больше. Коробки, клей и затирку посчитает <a href="/ru/tools/tile-calculator/">калькулятор плитки</a>.</p>'],
      ['Что повышает цену', ul(['Плитка длиннее 60 см: нужны два человека, система выравнивания и более ровная стена.', 'Мозаика, ёлочка и другие рисунки.', 'Натуральный камень.', 'Много резки у труб, ниш и окон.', 'Запил 45° вместо уголков.', 'Маленькая площадь: подготовка для 3 м² занимает столько же, сколько для 10 м².'])],
      ['Укладка плитки в Ирландии', T.tileIE('ru') + '<p>Это цена работы. Плитка, клей и затирка — отдельно.</p>'],
      ['Укладка плитки в Великобритании', T.tileUK('ru')],
      OFFER.ru('Смета на плиточные работы')
    ],
    faq: [
      ['Сколько стоит укладка плитки за квадратный метр?', 'Обычного размера (30–80 см) — около 40 €/м², крупной или очень мелкой — 50–70 €/м². Это цена работы в Литве.'],
      ['Сколько стоит снять старую плитку?', 'Около 20 €/м² с выносом. Вывоз мусора и ремонт штукатурки обычно считаются отдельно.'],
      ['Входит ли гидроизоляция в цену?', 'Чаще всего нет. Она стоит около 10–11 €/м² и должна быть отдельной строкой в смете.'],
      ['Сколько плитки брать про запас?', 'Для прямой укладки — около 10 %, для ёлочки и диагонали — около 15 %.']
    ]
  },
  rewiring: {
    title: 'Замена электропроводки в квартире: цена за точку, пример', card: 'Цена точки, пример квартиры, Ирландия и Британия',
    desc: 'Сколько стоит замена электропроводки: цена электроточки, пример двухкомнатной квартиры, что не входит в цену и сколько это стоит в Ирландии и Великобритании.',
    h1: 'Стоимость замены электропроводки', alt: 'Электрик прокладывает новые кабели в штробах кирпичной стены',
    lead: `Электрику в Литве чаще всего считают точками, одна точка — около 30 €. В двухкомнатной квартире, где ${pts} точек, работа стоила бы около ${eur(pts * 30, 'ru')} без материалов и щита.`,
    secs: [
      ['Пример: двухкомнатная квартира', pointTable('ru') + '<p>Точка — это одна розетка, выключатель или вывод под светильник. Количество точек здесь только для примера, в своей квартире посчитайте их сами.</p>' + LTNOTE.ru],
      ['Что уточнить о цене точки', ul(['Входит ли штробление и сверление под коробку. В бетоне это намного дольше, чем в гипсокартоне.', 'Входят ли кабель и монтажная коробка.', 'Считается ли отдельно установка розеток и выключателей после отделки.', 'Как считается двойная или тройная розетка: одна точка или несколько.'])],
      ['Что должно быть в смете', ul(['Отключение и демонтаж старой проводки.', 'Новые кабели, коробки, розетки, выключатели.', 'Электрощит с автоматами и УЗО.', 'Отдельные линии для плиты, стиральной машины, бойлера.', 'Измерения сопротивления и документы.', 'Заделка штроб, шпаклёвка и покраска. Объёмы посчитают калькуляторы <a href="/ru/tools/plaster-calculator/">шпаклёвки</a> и <a href="/ru/tools/paint-calculator/">краски</a>.'])],
      ['Кто может выполнять работы', '<p>В Литве электроустановки должен монтировать аттестованный электрик или компания (аттестаты выдаёт VERT). Попросите аттестат до начала работ, а после — протокол измерений.</p>'],
      ['Электропроводка в Ирландии', T.wireIE('ru')],
      ['Электропроводка в Великобритании', T.wireUK('ru') + '<p>Заделка стен обычно не включена: MyBuilder закладывает на неё £500–£2,000.</p>'],
      OFFER.ru('Смета на весь ремонт')
    ],
    faq: [
      ['Сколько стоит одна электроточка?', 'В Литве около 30 € за работу. Уточните, включены ли штробление, коробка и кабель.'],
      ['Сколько точек нужно в двухкомнатной квартире?', 'Часто 35–50. Больше всего на кухне, потому что для техники нужны отдельные розетки.'],
      ['Можно ли заменить только часть проводки?', 'Можно, например только линии кухни и ванной. Но старые алюминиевые провода останутся, и менять их после ремонта будет дороже.'],
      ['Когда менять проводку во время ремонта?', 'После демонтажа и до штукатурки. Позже придётся штробить уже готовые стены.']
    ]
  },
  doors: {
    title: 'Установка межкомнатных дверей: цена за дверь и пример', card: 'Цена одной двери и пример квартиры',
    desc: 'Сколько стоит установка межкомнатной двери в Литве, Ирландии и Великобритании, пример для квартиры, что проверить перед заказом и что не входит в цену.',
    h1: 'Цена установки межкомнатных дверей', alt: 'Столяр крепит петли белой межкомнатной двери в отремонтированном коридоре',
    lead: 'Установка одной межкомнатной двери в Литве стоит около 90–120 €. Сама дверь, коробка, наличники и ручки — отдельно.',
    secs: [
      ['Цена установки по странам', tb(['Страна', 'Работа за одну дверь'], [['Литва', '90–120 €'], ['Ирландия', '100–200 €'], ['Великобритания', '100–350 £']]) + sr(LB.ru, [['наши расценки по Литве', 'https://theestimator.eu/ru/contractors/construction-labor-prices/'], S.ts, ['Checkatrade', S.ca + 'internal-door-cost-guide/']])],
      ['Пример: пять дверей в квартире', tb(['Работа', 'Сумма'], [['Установка дверей: 5 × 120 €', '600 €'], ['Плинтусы: 45 м × 9 €', '405 €'], ['<b>Всего работа</b>', '<b>1 005 €</b>']]) + '<p>Плинтусы часто ставят вместе с дверями, поэтому их удобно считать в одной смете. Демонтаж и вынос старых дверей и сами двери не включены.</p>'],
      ['Что проверить до заказа дверей', ul(['Ширину и высоту проёма в трёх местах.', 'Высоту пола после ремонта: ламинат с подложкой поднимает пол на 10–15 мм.', 'Толщину стены. От неё зависят доборы.', 'В какую сторону открывается дверь и не закроет ли она выключатель.', 'Есть ли в двери ванной зазор или решётка для вентиляции.'])],
      ['Что часто не входит в цену', ul(['Демонтаж старой двери и коробки.', 'Расширение или сужение проёма.', 'Доборы и наличники со второй стороны.', 'Врезка замка и ручки.', 'Вывоз старых дверей.'])],
      ['Цены в Великобритании', T.doorUK('ru')],
      OFFER.ru('Смета на весь ремонт')
    ],
    faq: [
      ['Сколько стоит установить одну межкомнатную дверь?', 'В Литве — около 90–120 € за работу. Дверь с доборами обойдётся дороже.'],
      ['Когда ставить двери во время ремонта?', 'После укладки пола и покраски стен, до плинтусов. Так коробка плотно встанет на готовый пол.'],
      ['Сколько времени занимает установка?', 'Одна дверь с коробкой — около 2–3 часов, если проём подготовлен.'],
      ['Можно ли оставить старую коробку?', 'Можно, если она крепкая, стоит ровно и подходит новой двери. Обычно проще менять весь комплект.']
    ]
  }
};
module.exports = { en, lt, ru };
