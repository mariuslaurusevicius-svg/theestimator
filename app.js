// The Estimator – užsakymo forma (bendra visoms kalboms). Kalba – iš <html lang>.
(() => {
const ORDER_EMAIL = 'theestimator.eu@gmail.com';
// Užsakymą priima Google Apps Script toje pačioje pašto paskyroje („The Estimator - uzsakymo forma“): laiškas su failais – į ORDER_EMAIL.
const ORDER_ENDPOINT = 'https://script.google.com/macros/s/AKfycbzqdsoKdsl5fxXsrg7aXKAfm7S5wnldfQ-HaiZc-ax96E-Epcv8AGf-_MxKJys_fLQQ1w/exec';
const MAX_FILES = 10, MAX_BYTES = 15 * 1024 * 1024;
const OK_EXT = /\.(pdf|jpe?g|png|webp|heic|gif|dwg|dxf|xlsx?|docx?|ods|odt|csv|txt|zip)$/i;
const LANG = document.documentElement.lang;
const T = {
  lt: {
    seller: 'Paslaugą teikia MB Tomeris, įm. k. 304221999, Marių g. 16-209a, 52250 Kaunas, Lietuva',
    pkg: {patikra: 'Patalpos sąmata (49 € be PVM, 59,29 € su PVM)', samata70: 'Buto sąmata iki 70 m² (79 € be PVM, 95,59 € su PVM)', samata: 'Buto sąmata iki 100 m² (99 € be PVM, 119,79 € su PVM)', didelis: 'Namas, komercinės patalpos, konkursas (kaina individuali)', tikrinti: 'Mano sąmatos patikra (49 € be PVM, 59,29 € su PVM)'},
    f: {name: 'vardą', email: 'el. paštą', city: 'miestą', desc: 'darbų apimtį'},
    missing: 'Įrašykite ', sending: 'Siunčiama…', tooMany: 'Daugiausia 10 failų.', tooBig: 'Failai kartu didesni nei 15 MB. Pašalinkite dalį arba įklijuokite nuorodą į darbų sąrašą.', badType: 'Šio tipo failas nepriimamas: ', failed: 'Automatiškai išsiųsti nepavyko. Išsiųskite užsakymą el. laišku:', filesN: 'Failų: ', area: 'Plotą įrašykite skaičiumi.', consent: 'Pažymėkite sutikimą dėl duomenų.',
    subj: 'Užsakymas: ',
    l: ['Paslauga', 'Vardas', 'El. paštas', 'Įmonė', 'Objekto miestas', 'Objektas', 'Darbų sąrašas'],
    attach: 'Prisegu: brėžinius / nuotraukas / savo įkainius (jei turiu).',
    copied: 'Nukopijuota. Įklijuokite į laišką.', copyFail: 'Nepavyko nukopijuoti – pažymėkite tekstą ir nukopijuokite ranka.'
  },
  en: {
    seller: 'Service provided by MB Tomeris, company code 304221999, Marių g. 16-209a, 52250 Kaunas, Lithuania',
    pkg: {patikra: 'Room estimate (€49 excl. VAT, €59.29 incl. VAT)', samata70: 'Apartment estimate up to 70 m² (€79 excl. VAT, €95.59 incl. VAT)', samata: 'Apartment estimate up to 100 m² (€99 excl. VAT, €119.79 incl. VAT)', didelis: 'House, commercial, tender (custom price)', tikrinti: 'Check of my own estimate (€49 excl. VAT, €59.29 incl. VAT)'},
    f: {name: 'your name', email: 'your email', city: 'the city', desc: 'the list of works'},
    missing: 'Please enter ', sending: 'Sending…', tooMany: 'No more than 10 files.', tooBig: 'The files are larger than 15 MB in total. Remove some or paste a link into the list of works.', badType: 'This file type is not accepted: ', failed: 'We could not send the order automatically. Please send it by email:', filesN: 'Files: ', area: 'Please enter the area as a number.', consent: 'Please tick the data consent box.',
    subj: 'Order: ',
    l: ['Service', 'Name', 'Email', 'Company', 'Job city / country', 'Job', 'List of works'],
    attach: 'Attached: drawings / photos / my price list (if any).',
    copied: 'Copied. Paste it into your email.', copyFail: 'Could not copy – select the text and copy it manually.'
  },
  ru: {
    seller: 'Услугу предоставляет MB Tomeris, код предприятия 304221999, Marių g. 16-209a, 52250 Kaunas, Литва',
    pkg: {patikra: 'Смета на помещение (49 € без НДС, 59,29 € с НДС)', samata70: 'Смета на квартиру до 70 м² (79 € без НДС, 95,59 € с НДС)', samata: 'Смета на квартиру до 100 м² (99 € без НДС, 119,79 € с НДС)', didelis: 'Дом, коммерческое помещение, тендер (цена индивидуально)', tikrinti: 'Проверка моей сметы (49 € без НДС, 59,29 € с НДС)'},
    f: {name: 'имя', email: 'эл. почту', city: 'город', desc: 'объём работ'},
    missing: 'Укажите ', sending: 'Отправляем…', tooMany: 'Не более 10 файлов.', tooBig: 'Общий размер файлов больше 15 МБ. Уберите часть или вставьте ссылку в перечень работ.', badType: 'Файл этого типа не принимается: ', failed: 'Автоматически отправить не удалось. Отправьте заказ по электронной почте:', filesN: 'Файлов: ', area: 'Укажите площадь числом.', consent: 'Отметьте согласие на обработку данных.',
    subj: 'Заказ: ',
    l: ['Услуга', 'Имя', 'Эл. почта', 'Компания', 'Город / страна объекта', 'Объект', 'Перечень работ'],
    attach: 'Прикладываю: чертежи / фото / свои расценки (если есть).',
    copied: 'Скопировано. Вставьте в письмо.', copyFail: 'Не удалось скопировать — выделите текст и скопируйте вручную.'
  }
}[LANG] || null;
if (!T) return;
const $ = s => document.querySelector(s);
$('#to').textContent = ORDER_EMAIL;
document.querySelectorAll('[data-pkg]').forEach(a => a.addEventListener('click', () => { $('#pkg').value = a.dataset.pkg; }));
document.querySelectorAll('.lang a').forEach(a => a.addEventListener('click', () => { try { localStorage.setItem('lang', a.hreflang); } catch (e) {} }));
let text = '';
const files = () => [...$('#files').files];
const fileProblem = () => {
  const fs = files();
  if (fs.length > MAX_FILES) return T.tooMany;
  const bad = fs.find(f => !OK_EXT.test(f.name));
  if (bad) return T.badType + bad.name;
  if (fs.reduce((n, f) => n + f.size, 0) > MAX_BYTES) return T.tooBig;
  return '';
};
$('#files').addEventListener('change', () => {
  const fs = files(), mb = fs.reduce((n, f) => n + f.size, 0) / 1048576;
  $('#filelist').textContent = fs.length ? T.filesN + fs.length + ' (' + mb.toFixed(1).replace('.', LANG === 'en' ? '.' : ',') + ' MB)' : '';
  $('#err').textContent = fileProblem();
});
const base64 = f => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result).split(',')[1] || ''); r.onerror = no; r.readAsDataURL(f); });
const sendLabel = $('#send').textContent;
$('#f').addEventListener('submit', async e => {
  e.preventDefault();
  const v = id => $('#' + id).value.trim();
  const miss = [];
  if (!v('name')) miss.push(T.f.name);
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email'))) miss.push(T.f.email);
  if (!v('city')) miss.push(T.f.city);
  if (!v('desc')) miss.push(T.f.desc);
  if (miss.length) { $('#err').textContent = T.missing + miss.join(', ') + '.'; return; }
  const area = (v('area').match(/[0-9]+([.,][0-9]+)?/) || [''])[0];
  if (v('area') && !area) { $('#err').textContent = T.area; return; }
  if (fileProblem()) { $('#err').textContent = fileProblem(); return; }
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
    T.l[5] + ': ' + typeText + (area ? ', ~' + area + ' m²' : ''),
    '',
    T.l[6] + ':',
    v('desc'),
    '',
    '[' + LANG + (src ? ' · ' + src : '') + ']'
  ];
  const subject = T.subj + T.pkg[v('pkg')] + ' – ' + v('city');
  // Pirma – tikras siuntimas; nepavykus – paruoštas laiškas (atsarginis kelias).
  let sent = false;
  if (ORDER_ENDPOINT) {
    $('#send').disabled = true; $('#send').textContent = T.sending;
    try {
      const payload = {name: v('name'), email: v('email'), subject, text: text.join('\n'), hp: $('#hp').value, files: []};
      for (const f of files()) payload.files.push({name: f.name, type: f.type, data: await base64(f)});
      const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 120000);
      const r = await fetch(ORDER_ENDPOINT, {method: 'POST', body: JSON.stringify(payload), signal: ctl.signal});
      clearTimeout(timer);
      sent = (await r.json()).ok === true;
    } catch (err) { sent = false; }
    $('#send').disabled = false; $('#send').textContent = sendLabel;
  }
  const smooth = {behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'};
  if (sent) {
    $('#sentmail').textContent = v('email');
    $('#f').hidden = true; $('#sent').hidden = false; $('#sent').scrollIntoView(smooth);
    return;
  }
  $('#fallback').textContent = ORDER_ENDPOINT ? T.failed : '';
  text.splice(text.length - 1, 0, T.attach, '');
  text = text.join('\n');
  $('#body').textContent = text;
  const to = encodeURIComponent(ORDER_EMAIL), su = encodeURIComponent(subject), bd = encodeURIComponent(text);
  $('#mailto').href = 'mailto:' + ORDER_EMAIL + '?subject=' + su + '&body=' + bd;
  // Kas neturi pašto programos kompiuteryje – laiškas atsidaro naršyklėje.
  $('#gmail').href = 'https://mail.google.com/mail/?view=cm&fs=1&to=' + to + '&su=' + su + '&body=' + bd;
  $('#outlook').href = 'https://outlook.live.com/mail/0/deeplink/compose?to=' + to + '&subject=' + su + '&body=' + bd;
  $('#copied').textContent = '';
  $('#f').hidden = true;
  $('#done').hidden = false;
  $('#done').scrollIntoView(smooth);
});
$('#edit').addEventListener('click', () => {
  $('#done').hidden = true;
  $('#f').hidden = false;
  $('#f').scrollIntoView();
});
$('#more').addEventListener('click', () => { $('#clip').classList.add('open'); });
$('#copy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(text); $('#copied').textContent = T.copied; }
  catch (e) { $('#copied').textContent = T.copyFail; }
});
})();
