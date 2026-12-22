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
module.exports = {
  CHECKED,
  fill: (h, l) => h
    .replace('{RATES_LT}', () => table(TH[l], LT.map(r => [r[L[l]], `${r[3]} / ${UN[l][r[4]]}`, r[5]])) + src(TH[l][2], SRC.lt))
    .replace('{RATES_US}', () => table(['Work', 'Labor per sq ft', 'Sources'], US) + src('Sources', SRC.us))
    .replace('{RATES_UKD}', () => table(['Trade', 'Per day', 'Per hour'], UKD))
    .replace('{RATES_UKM}', () => table(['Work', 'Per m²', 'Sources'], UKM) + src('Sources', SRC.uk))
};
