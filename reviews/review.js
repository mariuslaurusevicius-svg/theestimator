// Atsiliepimo forma: laiškas į theestimator.eu@gmail.com per tą patį „Apps Script“ kaip užsakymai (žr. /app.js ORDER_ENDPOINT).
(() => {
const ENDPOINT = 'https://script.google.com/macros/s/AKfycbzqdsoKdsl5fxXsrg7aXKAfm7S5wnldfQ-HaiZc-ax96E-Epcv8AGf-_MxKJys_fLQQ1w/exec';
const MAIL = 'theestimator.eu@gmail.com';
const $ = s => document.querySelector(s);
const form = $('#rf'), M = JSON.parse(form.dataset.msg), label = $('#rsend').textContent;
form.addEventListener('submit', async e => {
  e.preventDefault();
  const v = id => $('#' + id).value.trim();
  const star = form.querySelector('[name=stars]:checked');
  const fail = (msg, el) => { $('#rerr').textContent = msg; el.focus(); };
  if (!star) return fail(M.stars, form.querySelector('[name=stars]'));
  if (!v('rname')) return fail(M.name, $('#rname'));
  if (!v('rtext')) return fail(M.text, $('#rtext'));
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('remail'))) return fail(M.email, $('#remail'));
  if (!$('#rok').checked) return fail(M.ok, $('#rok'));
  $('#rerr').textContent = '';
  const lang = document.documentElement.lang;
  const subject = 'ATSILIEPIMAS ' + star.value + '/5 – ' + v('rname');
  const text = ['ATSILIEPIMAS (ne užsakymas)', 'Žvaigždutės: ' + star.value + ' iš 5', 'Vardas: ' + v('rname'), 'Įmonė / miestas: ' + (v('rplace') || '—'),
    'Darbas: ' + $('#rjob').selectedOptions[0].textContent + ' [' + v('rjob') + ']', 'El. paštas (neskelbti): ' + v('remail'), '', v('rtext'), '',
    'Sutikimas skelbti vardą, įvertinimą, tekstą ir vertimus: taip, ' + new Date().toISOString(), '[' + lang + ']'].join('\n');
  $('#rsend').disabled = true; $('#rsend').textContent = M.sending;
  let sent = false;
  try {
    const ctl = new AbortController(), timer = setTimeout(() => ctl.abort(), 60000);
    const r = await fetch(ENDPOINT, { method: 'POST', body: JSON.stringify({ name: v('rname'), email: v('remail'), subject, text, hp: $('#rhp').value, files: [] }), signal: ctl.signal });
    clearTimeout(timer);
    sent = (await r.json()).ok === true;
  } catch (err) { sent = false; }
  $('#rsend').disabled = false; $('#rsend').textContent = label;
  if (!sent) {
    $('#rbody').textContent = text;
    $('#rmail').href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);
  }
  const box = sent ? $('#rsent') : $('#rfail');
  form.hidden = true; box.hidden = false; box.scrollIntoView({ block: 'center' });
});
})();
