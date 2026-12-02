// The Estimator – užsakymo forma (bendra visoms kalboms). Kalba – iš <html lang>.
(() => {
const ORDER_EMAIL = 'theestimator.eu@gmail.com';
const LANG = document.documentElement.lang;
const T = {
  lt: {
    seller: 'Paslaugą teikia MB Tomeris, įm. k. 304221999, Marių g. 16-209a, 52250 Kaunas, Lietuva',
    pkg: {patikra: 'Patalpos sąmata (49 €)', samata: 'Buto sąmata (99 €)', didelis: 'Namas, komercinės patalpos, konkursas (kaina individuali)', tikrinti: 'Mano sąmatos patikra (49 €)'},
    f: {name: 'vardą', email: 'el. paštą', city: 'miestą', desc: 'darbų apimtį'},
    missing: 'Įrašykite ', consent: 'Pažymėkite sutikimą dėl duomenų.',
    subj: 'Užsakymas: ',
    l: ['Paslauga', 'Vardas', 'El. paštas', 'Įmonė', 'Objekto miestas', 'Objektas', 'Darbų sąrašas'],
    attach: 'Prisegu: brėžinius / nuotraukas / savo įkainius (jei turiu).',
    copied: 'Nukopijuota. Įklijuokite į laišką.', copyFail: 'Nepavyko nukopijuoti – pažymėkite tekstą ir nukopijuokite ranka.'
  },
  en: {
    seller: 'Service provided by MB Tomeris, company code 304221999, Marių g. 16-209a, 52250 Kaunas, Lithuania',
    pkg: {patikra: 'Room estimate (€49)', samata: 'Apartment estimate (€99)', didelis: 'House, commercial, tender (custom price)', tikrinti: 'Check of my own estimate (€49)'},
    f: {name: 'your name', email: 'your email', city: 'the city', desc: 'the list of works'},
    missing: 'Please enter ', consent: 'Please tick the data consent box.',
    subj: 'Order: ',
    l: ['Service', 'Name', 'Email', 'Company', 'Job city / country', 'Job', 'List of works'],
    attach: 'Attached: drawings / photos / my price list (if any).',
    copied: 'Copied. Paste it into your email.', copyFail: 'Could not copy – select the text and copy it manually.'
  },
  ru: {
    seller: 'Услугу предоставляет MB Tomeris, код предприятия 304221999, Marių g. 16-209a, 52250 Kaunas, Литва',
    pkg: {patikra: 'Смета на помещение (49 €)', samata: 'Смета на квартиру (99 €)', didelis: 'Дом, коммерческое помещение, тендер (цена индивидуально)', tikrinti: 'Проверка моей сметы (49 €)'},
    f: {name: 'имя', email: 'эл. почту', city: 'город', desc: 'объём работ'},
    missing: 'Укажите ', consent: 'Отметьте согласие на обработку данных.',
    subj: 'Заказ: ',
    l: ['Услуга', 'Имя', 'Эл. почта', 'Компания', 'Город / страна объекта', 'Объект', 'Перечень работ'],
    attach: 'Прикладываю: чертежи / фото / свои расценки (если есть).',
    copied: 'Скопировано. Вставьте в письмо.', copyFail: 'Не удалось скопировать — выделите текст и скопируйте вручную.'
  }
}[LANG] || null;
if (!T) return;
const $ = s => document.querySelector(s);
$('#seller').textContent = T.seller;
$('#mailtxt').textContent = ORDER_EMAIL;
$('#to').textContent = ORDER_EMAIL;
document.querySelectorAll('[data-pkg]').forEach(a => a.addEventListener('click', () => { $('#pkg').value = a.dataset.pkg; }));
document.querySelectorAll('.lang a').forEach(a => a.addEventListener('click', () => { try { localStorage.setItem('lang', a.hreflang); } catch (e) {} }));
let text = '';
$('#f').addEventListener('submit', e => {
  e.preventDefault();
  const v = id => $('#' + id).value.trim();
  const miss = [];
  if (!v('name')) miss.push(T.f.name);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) miss.push(T.f.email);
  if (!v('city')) miss.push(T.f.city);
  if (!v('desc')) miss.push(T.f.desc);
  if (miss.length) { $('#err').textContent = T.missing + miss.join(', ') + '.'; return; }
  if (!$('#ok').checked) { $('#err').textContent = T.consent; return; }
  $('#err').textContent = '';
  const src = new URLSearchParams(location.search).get('s');
  const typeText = $('#type').selectedOptions[0].textContent;
  text = [
    T.l[0] + ': ' + T.pkg[v('pkg')],
    T.l[1] + ': ' + v('name'),
    T.l[2] + ': ' + v('email'),
    T.l[3] + ': ' + (v('company') || '—'),
    T.l[4] + ': ' + v('city'),
    T.l[5] + ': ' + typeText + (v('area') ? ', ~' + v('area') + ' m²' : ''),
    '',
    T.l[6] + ':',
    v('desc'),
    '',
    T.attach,
    '',
    '[' + LANG + (src ? ' · ' + src : '') + ']'
  ].join('\n');
  $('#body').textContent = text;
  $('#mailto').href = 'mailto:' + ORDER_EMAIL + '?subject=' + encodeURIComponent(T.subj + T.pkg[v('pkg')] + ' – ' + v('city')) + '&body=' + encodeURIComponent(text);
  $('#f').hidden = true;
  $('#done').hidden = false;
  $('#done').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
});
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(text); $('#copied').textContent = T.copied; }
  catch (e) { $('#copied').textContent = T.copyFail; }
});
})();
