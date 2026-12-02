// The Estimator – užsakymo forma (bendra visoms kalboms). Kalba – iš <html lang>.
(() => {
const ORDER_EMAIL = 'theestimator.eu@gmail.com';
const LANG = document.documentElement.lang;
const T = {
  lt: {
    seller: 'Paslaugą teikia MB Tomeris, įm. k. 304221999, Marių g. 16-209a, 52250 Kaunas, Lietuva',
    pkg: {patikra: 'Pasiūlymo patikra (49 €)', samata: 'Sąmata iš brėžinių (99 €)', didelis: 'Didesnis objektas (kaina individuali)'},
    f: {name: 'vardą', email: 'el. paštą', city: 'miestą', desc: 'aprašymą'},
    missing: 'Įrašykite ', consent: 'Pažymėkite sutikimą dėl duomenų.',
    subj: 'Užsakymas: ',
    l: ['Paslauga', 'Vardas', 'El. paštas', 'Telefonas', 'Miestas', 'Objektas', 'Aprašymas'],
    attach: 'Prisegu: brėžinius / nuotraukas / rangovo pasiūlymą.',
    copied: 'Nukopijuota. Įklijuokite į laišką.', copyFail: 'Nepavyko nukopijuoti – pažymėkite tekstą ir nukopijuokite ranka.'
  },
  en: {
    seller: 'Service provided by MB Tomeris, company code 304221999, Marių g. 16-209a, 52250 Kaunas, Lithuania',
    pkg: {patikra: 'Quote check (€49)', samata: 'Estimate from drawings (€99)', didelis: 'Larger project (custom price)'},
    f: {name: 'your name', email: 'your email', city: 'the city', desc: 'a description'},
    missing: 'Please enter ', consent: 'Please tick the data consent box.',
    subj: 'Order: ',
    l: ['Service', 'Name', 'Email', 'Phone', 'City / country', 'Property', 'Description'],
    attach: 'Attached: drawings / photos / contractor quote.',
    copied: 'Copied. Paste it into your email.', copyFail: 'Could not copy – select the text and copy it manually.'
  },
  ru: {
    seller: 'Услугу предоставляет MB Tomeris, код предприятия 304221999, Marių g. 16-209a, 52250 Kaunas, Литва',
    pkg: {patikra: 'Проверка сметы (49 €)', samata: 'Смета по чертежам (99 €)', didelis: 'Крупный объект (цена индивидуально)'},
    f: {name: 'имя', email: 'эл. почту', city: 'город', desc: 'описание'},
    missing: 'Укажите ', consent: 'Отметьте согласие на обработку данных.',
    subj: 'Заказ: ',
    l: ['Услуга', 'Имя', 'Эл. почта', 'Телефон', 'Город / страна', 'Объект', 'Описание'],
    attach: 'Прикладываю: чертежи / фото / смету подрядчика.',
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
    T.l[3] + ': ' + (v('phone') || '—'),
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
