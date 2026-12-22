// Darbų įkainiai puslapiui contractors/construction-labor-prices/. Tikrinta 2026-12-22.
// Kiekviena eilutė – tik iš nurodytų šaltinių (skaičiai = SRC eilės numeriai). Žemiausi skelbimų įkainiai sąmoningai neimti.
// Atnaujinant: iš naujo perskaityti šaltinius, pakeisti CHECKED ir metus puslapio title (biz-*.cjs „prices“).
const CHECKED = '2026-12-22';
const SRC = {
  lt: [['Suskaičiuok', 'https://suskaiciuok.lt/apdailos-darbu-kainos/', '2026'], ['Visdar', 'https://www.visdar.lt/darbu-kainos', '2026'], ['HireLabas Bau', 'https://hirelabasbau.lt/kainorastis/', '2025'], ['Patikima komanda', 'https://patikimakomanda.com/kainos/', '2024'], ['Balsteta', 'https://balsteta.lt/apdailos-darbu-kaina/', '2025'], ['Statvila', 'https://statvila.lt/vidaus-apdailos-darbu-kainorastis/', '2025']],
  us: [['HomeGuide: tile', 'https://homeguide.com/costs/tile-installation-cost', '2026'], ['HomeGuide: tile removal', 'https://homeguide.com/costs/tile-removal-cost', '2026'], ['HomeGuide: drywall', 'https://homeguide.com/costs/drywall-installation-cost', '2026'], ['HomeGuide: painting', 'https://homeguide.com/articles/how-much-to-charge-for-painting', '2026'], ['JobEstimator: flooring', 'https://jobestimator.ai/blog/flooring-labor-cost-per-square-foot-2026', '2026'], ['Expert Build Calc: flooring', 'https://expertbuildcalc.com/interiors/flooring-labor-cost-calculator/', '']],
  uk: [['Checkatrade: day rates', 'https://www.checkatrade.com/blog/cost-guides/how-much-do-tradespeople-cost/', '2026'], ['MyBuilder: plastering', 'https://www.mybuilder.com/plastering-rendering/price-guides/cost-of-plastering', '2026'], ['PriceYourJob: LVT flooring', 'https://www.priceyourjob.co.uk/lvt-flooring/', '2025'], ['HomeHow: floor screed', 'https://www.homehow.co.uk/costs/floor-screeding', '2025']]
};
// [lt, en, ru, kaina, vienetas m2|m|pc, šaltiniai]
const LT = [
  ['Plytelių klijavimas, 30–80 cm', 'Tiling, 30–80 cm tiles', 'Укладка плитки 30–80 см', '40', 'm2', '1, 2'],
  ['Didelės ar labai mažos plytelės', 'Large-format or very small tiles', 'Крупноформатная или очень мелкая плитка', '50–70', 'm2', '1, 2, 4'],
  ['Plytelių kampas 45°', 'Mitred tile edge, 45°', 'Запил плитки под 45°', '20–25', 'm', '1, 3, 5, 6'],
  ['Hidroizoliacija', 'Waterproofing', 'Гидроизоляция', '10–11', 'm2', '1, 3'],
  ['Senų plytelių nuėmimas ir išnešimas', 'Removing old tiles and carrying them out', 'Снятие и вынос старой плитки', '20', 'm2', '3'],
  ['Sienų tinkavimas', 'Wall plastering', 'Штукатурка стен', '15–20', 'm2', '1, 3'],
  ['Sienų ir lubų glaistymas', 'Skimming walls and ceilings', 'Шпаклёвка стен и потолков', '11–12', 'm2', '1, 2, 3'],
  ['Dažymas 2 sluoksniais', 'Painting, 2 coats', 'Покраска в 2 слоя', '6–12', 'm2', '1, 2, 3'],
  ['Gipso kartono lubos', 'Drywall ceiling', 'Потолок из гипсокартона', '16', 'm2', '1, 2'],
  ['Gipso kartono pertvara', 'Drywall partition', 'Перегородка из гипсокартона', '16–20', 'm2', '1, 2'],
  ['Grindų betonavimas', 'Concrete floor screed', 'Стяжка пола', '22–30', 'm2', '1, 3'],
  ['Grindų išlyginimas mišiniu', 'Self-leveling compound', 'Наливной пол', '10', 'm2', '1, 2, 5'],
  ['Laminato klojimas', 'Laying laminate', 'Укладка ламината', '10–12', 'm2', '1, 2, 5'],
  ['Vinilo klojimas', 'Laying vinyl flooring', 'Укладка винила', '12–16', 'm2', '1, 2, 3'],
  ['Parketlenčių klojimas', 'Laying engineered wood', 'Укладка паркетной доски', '14–20', 'm2', '1, 2, 6'],
  ['Grindjuostės', 'Skirting boards', 'Плинтусы', '8–10', 'm', '1, 3, 5'],
  ['Vidaus durų montavimas', 'Fitting an interior door', 'Установка межкомнатной двери', '90–120', 'pc', '1, 3, 5'],
  ['Elektros taškas', 'Electrical point', 'Электроточка', '30', 'pc', '1, 2'],
  ['Santechnikos taškas', 'Plumbing point', 'Сантехническая точка', '40–80', 'pc', '1, 2, 4, 6'],
  ['Dušo kabinos montavimas', 'Fitting a shower enclosure', 'Установка душевой кабины', '120–200', 'pc', '1, 3, 5, 6']
];
const US = [
  ['Tile installation, floors and walls', '$8–$20', '1'], ['Tile removal', '$2–$7', '2'], ['Drywall, hang and finish', '$1.00–$2.70', '3'],
  ['Interior painting (price to the client)', '$1–$3', '4'], ['Laminate', '$2–$4', '5'], ['Luxury vinyl plank', '$2.50–$4.50', '5'],
  ['Engineered hardwood', '$3–$6', '5'], ['Solid hardwood', '$3–$8', '5'], ['Floor leveling', '$1.50–$5', '6']
];
const UKD = [['Tiler', '£250–£350', '£40'], ['Plasterer', '£300', '£37.50'], ['Painter and decorator', '£250–£350', '£35–£45'], ['Carpenter', '£240–£450', '£30–£60'], ['Bricklayer', '£250–£350', '£35–£45'], ['Electrician', '£300–£500', '£40–£70'], ['Plumber', '£320–£480', '£40–£60'], ['Builder', '£300', '£38'], ['Labourer', '£120–£280', '£15–£35']];
const UKM = [['Skimming a wall', '£15–£30', '1, 2'], ['Full plastering', '£18–£30', '2'], ['Fitting LVT flooring', '£10–£30', '3'], ['Floor screed', '£12–£18', '4']];
const TH = { lt: ['Darbas', 'Kaina, €', 'Šaltiniai'], en: ['Work', 'Price, €', 'Sources'], ru: ['Работа', 'Цена, €', 'Источники'] };
const UN = { lt: { m2: 'm²', m: 'm', pc: 'vnt.' }, en: { m2: 'm²', m: 'm', pc: 'each' }, ru: { m2: 'м²', m: 'м', pc: 'шт.' } };
const table = (th, rows) => `<table><thead><tr>${th.map((h, i) => `<th${i ? ' class="n"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map((c, i) => `<td${i ? ' class="n"' : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const src = (label, list) => `<p class="note">${label}: ${list.map(([n, u, y], i) => `${i + 1} – <a href="${u}" rel="nofollow noopener" target="_blank">${n}</a>${y ? ` (${y})` : ''}`).join(', ')}.</p>`;
const L = { lt: 0, en: 1, ru: 2 };
// Airija (contractors/construction-costs-ireland/). Trade Source: „labour allowances“, viršutinė riba dažnai su „+“.
SRC.ie = [['Trade Source IRE', 'https://tradesourceire.ie/tradesmen-prices-ireland-2026/', '2026'], ['Tradesmen.ie', 'http://blog.tradesmen.ie/2025/10/carpentry-work-guide-prices-ireland-2025/', '2025'], ['Emergency Trade Connect, Dublin', 'https://emergencytrade.ie/trade/plastering-services-dublin', ''], ['OnlineTradesmen: extensions', 'https://www.onlinetradesmen.ie/Blog/house-extension-cost-ireland-2026.aspx', '2026'], ['OnlineTradesmen: bathrooms', 'https://www.onlinetradesmen.ie/Blog/bathroom-renovation-costs-ireland-2026.aspx', '2026']];
const IEJ = [
  ['Grindų plytelės', 'Floor tiling', 'Плитка на полу', '35–60', 'm2', '1'], ['Sienų plytelės', 'Wall tiling', 'Плитка на стенах', '40–70', 'm2', '1'],
  ['Didelio formato plytelės', 'Large-format tiles', 'Крупноформатная плитка', '50–90', 'm2', '1'], ['Senų plytelių nuėmimas', 'Removing existing tiles', 'Снятие старой плитки', '15–30', 'm2', '1'],
  ['Kambario glaistymas (skim)', 'Skimming a standard room', 'Шпаклёвка комнаты (skim)', '500–900', 'pc', '1, 3'], ['Gipso kartonas ant sienų', 'Dry lining', 'Обшивка гипсокартоном', '40–70', 'm2', '1'],
  ['Fasado tinkavimas', 'External rendering', 'Штукатурка фасада', '50–100', 'm2', '1'], ['Miegamojo dažymas', 'Painting a bedroom', 'Покраска спальни', '250–500', 'pc', '1'],
  ['Laminato klojimas', 'Fitting laminate', 'Укладка ламината', '20–35', 'm2', '1, 2'], ['Medinės grindys', 'Fitting a timber floor', 'Деревянный пол', '30–60', 'm2', '1'],
  ['Grindjuostės, apvadai', 'Skirting or architrave', 'Плинтусы, наличники', '10–25', 'm', '1'], ['Vidaus durys', 'Hanging an internal door', 'Межкомнатная дверь', '100–200', 'pc', '1, 2'],
  ['Naujas elektros lizdas', 'New socket', 'Новая розетка', '100–180', 'pc', '1'], ['Radiatoriaus montavimas', 'Installing a radiator', 'Установка радиатора', '250–500', 'pc', '1']
];
const IEH = [
  ['Statybininkas', 'Builder', 'Строитель', '30–55', '240–420'], ['Plytelių klojėjas', 'Tiler', 'Плиточник', '35–60', '–'], ['Tinkuotojas', 'Plasterer', 'Штукатур', '30–50', '220–350'],
  ['Dažytojas', 'Painter', 'Маляр', '30–50', '200–350'], ['Dailidė', 'Carpenter', 'Плотник', '45–75', '–'], ['Elektrikas', 'Electrician', 'Электрик', '50–80', '–'], ['Santechnikas', 'Plumber', 'Сантехник', '50–100', '–']
];
const IEP = [
  ['Vieno aukšto priestatas, Airija', 'Single-storey rear extension, national', 'Пристройка, 1 этаж, Ирландия', '1 500–2 200 / m²', '4'], ['Vieno aukšto priestatas, Dublinas', 'Single-storey rear extension, Dublin', 'Пристройка, 1 этаж, Дублин', '1 800–2 500 / m²', '4'],
  ['Dviejų aukštų priestatas, Airija', 'Two-storey rear extension, national', 'Пристройка, 2 этажа, Ирландия', '2 000–2 500 / m²', '4'], ['Visas vonios remontas', 'Full bathroom renovation', 'Полный ремонт ванной', '10 000–18 000', '5'],
  ['Virtuvės remontas', 'Kitchen renovation', 'Ремонт кухни', '13 000–28 000', '1'], ['Palėpės įrengimas', 'Attic conversion', 'Чердак под жильё', '22 000–50 000', '1'], ['Elektros keitimas, 3 miegamųjų namas', 'Rewiring a 3-bed house', 'Замена проводки, дом с 3 спальнями', '6 000–10 000', '1']
];
const TX = { lt: ['Darbas', 'Kaina, €', 'Šaltiniai', 'Meistras', 'Valanda, €', 'Diena, €'], en: ['Work', 'Price, €', 'Sources', 'Trade', 'Per hour, €', 'Per day, €'], ru: ['Работа', 'Цена, €', 'Источники', 'Мастер', 'Час, €', 'День, €'] };
const sp = (s, l) => l === 'en' ? s.replace(/(\d) (\d{3})/g, '$1,$2') : l === 'ru' ? s.replace('m²', 'м²') : s;
// Terminai puslapiui contractors/estimates-abroad/: lt, ru, en, norvegų (bokmål), vokiečių
const TERMS = [
  ['Sąmata', 'Смета', 'Estimate', 'Kostnadsoverslag', 'Kostenvoranschlag'], ['Kainos pasiūlymas', 'Коммерческое предложение', 'Quote', 'Tilbud', 'Angebot'],
  ['Darbas', 'Работа', 'Labour', 'Arbeid', 'Arbeitskosten'], ['Medžiagos', 'Материалы', 'Materials', 'Materialer', 'Material'], ['Kiekis', 'Количество', 'Quantity', 'Mengde', 'Menge'],
  ['Griovimas', 'Демонтаж', 'Demolition', 'Riving', 'Abbruch'], ['Tinkavimas', 'Штукатурка', 'Plastering', 'Pussing', 'Verputzen'], ['Glaistymas', 'Шпаклёвка', 'Skimming / filling', 'Sparkling', 'Spachteln'],
  ['Dažymas', 'Покраска', 'Painting', 'Maling', 'Streichen'], ['Plytelių klijavimas', 'Укладка плитки', 'Tiling', 'Flislegging', 'Fliesenlegen'], ['Hidroizoliacija', 'Гидроизоляция', 'Waterproofing', 'Membran', 'Abdichtung'],
  ['Gipso kartonas', 'Гипсокартон', 'Plasterboard', 'Gipsplater', 'Gipskarton'], ['Šiukšlių išvežimas', 'Вывоз мусора', 'Waste removal', 'Bortkjøring av avfall', 'Entsorgung'], ['Papildomi darbai', 'Дополнительные работы', 'Variations / extras', 'Tilleggsarbeid', 'Nachtrag'], ['PVM', 'НДС', 'VAT', 'MVA', 'MwSt.']
];
module.exports = {
  CHECKED,
  fill: (h, l) => h
    .replace('{IE_JOBS}', () => table(TX[l].slice(0, 3), IEJ.map(x => [x[L[l]], x[4] === 'pc' ? x[3] : `${x[3]} / ${UN[l][x[4]]}`, x[5]])) + src(TX[l][2], SRC.ie))
    .replace('{IE_HOURS}', () => table(TX[l].slice(3), IEH.map(x => [x[L[l]], x[3], x[4]])))
    .replace('{IE_PROJ}', () => table(TX[l].slice(0, 3), IEP.map(x => [x[L[l]], sp(x[3], l), x[4]])))
    .replace('{TERMS}', () => `<div class="tscroll"><table><thead><tr>${(l === 'en' ? ['English', 'Norsk', 'Deutsch'] : [l === 'lt' ? 'Lietuviškai' : 'По-русски', 'English', 'Norsk', 'Deutsch']).map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${TERMS.map(t => '<tr>' + (l === 'en' ? t.slice(2) : [t[l === 'lt' ? 0 : 1], ...t.slice(2)]).map(x => `<td>${x}</td>`).join('') + '</tr>').join('')}</tbody></table></div>`)
    .replace('{RATES_LT}', () => table(TH[l], LT.map(r => [r[L[l]], `${r[3]} / ${UN[l][r[4]]}`, r[5]])) + src(TH[l][2], SRC.lt))
    .replace('{RATES_US}', () => table(['Work', 'Labor per sq ft', 'Sources'], US) + src('Sources', SRC.us))
    .replace('{RATES_UKD}', () => table(['Trade', 'Per day', 'Per hour'], UKD))
    .replace('{RATES_UKM}', () => table(['Work', 'Per m²', 'Sources'], UKM) + src('Sources', SRC.uk))
};
