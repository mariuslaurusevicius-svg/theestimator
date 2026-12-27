// Klientų atsiliepimai: /reviews/, /lt/reviews/, /ru/reviews/ ir skyrius pradžios puslapiuose.
// Naujas atsiliepimas – įrašas į _src/reviews.json (naujausi viršuje), tada node _src/tools.cjs:
// { "date": "2027-01-15", "stars": 5, "name": "Jonas", "place": "Kaunas", "job": "samata",
//   "lang": "lt", "text": { "lt": "…", "en": "…", "ru": "…" }, "reply": { "lt": "…", "en": "…", "ru": "…" } }
// Taisyklės (puslapyje klientams pažadėta): tik tikrų klientų, patikrinus užsakymą; skelbiami ir neigiami;
// originalo tekstas nekeičiamas; "place" ir "reply" nebūtini. Kol sąrašas tuščias – žvaigždučių niekur nerodome.
const LIST = require('./reviews.json');
const JOBS = {
  en: { samata: 'Construction or renovation estimate', patikra: 'Check of my own estimate', darbai: 'Construction or renovation work', kita: 'Other' },
  lt: { samata: 'Statybos ar remonto sąmata', patikra: 'Mano sąmatos patikra', darbai: 'Statybos ar remonto darbai', kita: 'Kita' },
  ru: { samata: 'Смета на строительство или ремонт', patikra: 'Проверка моей сметы', darbai: 'Строительные или ремонтные работы', kita: 'Другое' }
};
const T = {
  en: {
    link: 'Leave a review', title: 'Client reviews and review form – The Estimator', desc: 'Worked with The Estimator? Rate us from 1 to 5 stars and tell us how it went. We check that every review comes from a real client.',
    h1: 'Leave a review', h1full: 'Client reviews', lead: 'Have we done a job for you? Choose the stars and write a few sentences: what we did and how it went. No account needed.',
    formH: 'Your review', stars: 'Your rating', of: n => `${n} of 5 stars`, name: 'Name', nameS: '(shown on the website)', place: 'Company or city', placeS: '(optional, shown on the website)', job: 'What did we do for you?',
    email: 'Email', emailS: '(not shown; the one you used with us, so we can find your job)', text: 'Review', textS: '(what we did, how it went)',
    ok: 'I agree that my name, rating and review text, including its translations, are published on this website. I can withdraw my consent at any time by email.', send: 'Send the review',
    sentH: 'Thank you, we have received your review', sentP: 'We will check that it comes from a client and then publish it.',
    failH: 'We could not send it automatically', failP: 'Please send this text by email:', mail: 'Open the email app',
    howH: 'How we check reviews', how: ['We accept reviews only from clients we have done work for. Before publishing, we compare the email and the job with our records.', 'We publish both positive and negative reviews and do not change what was written. We only translate it and may add our reply.', 'We do not publish insults or other people\'s personal data.', 'We do not pay for reviews or offer anything in return.'],
    reply: 'Our reply', tr: 'Translated', all: 'All reviews', avg: (a, n) => `Average ${a} out of 5 · reviews: ${n}`, homeH: 'What clients say',
    js: { stars: 'Choose the number of stars.', name: 'Enter your name.', email: 'Enter a valid email address.', text: 'Write your review.', ok: 'Please tick the consent box.', sending: 'Sending…' }
  },
  lt: {
    link: 'Palikti atsiliepimą', title: 'Klientų atsiliepimai ir atsiliepimo forma – The Estimator', desc: 'Dirbote su „The Estimator“? Įvertinkite nuo 1 iki 5 žvaigždučių ir parašykite, kaip pavyko. Tikriname, ar atsiliepimą paliko tikras klientas.',
    h1: 'Palikite atsiliepimą', h1full: 'Klientų atsiliepimai', lead: 'Atlikome jums darbą? Pasirinkite žvaigždutes ir parašykite kelis sakinius: ką darėme ir kaip pavyko. Paskyros nereikia.',
    formH: 'Jūsų atsiliepimas', stars: 'Įvertinimas', of: n => `${n} iš 5 žvaigždučių`, name: 'Vardas', nameS: '(rodomas svetainėje)', place: 'Įmonė arba miestas', placeS: '(nebūtina, rodoma svetainėje)', job: 'Ką jums darėme?',
    email: 'El. paštas', emailS: '(nerodomas; tas, kuriuo su mumis bendravote, kad rastume jūsų darbą)', text: 'Atsiliepimas', textS: '(ką darėme, kaip pavyko)',
    ok: 'Sutinku, kad mano vardas, įvertinimas ir atsiliepimo tekstas bei jo vertimai būtų skelbiami šioje svetainėje. Sutikimą galiu bet kada atšaukti el. laišku.', send: 'Siųsti atsiliepimą',
    sentH: 'Ačiū, atsiliepimą gavome', sentP: 'Patikrinsime, ar jį paliko mūsų klientas, ir tada paskelbsime.',
    failH: 'Automatiškai išsiųsti nepavyko', failP: 'Išsiųskite šį tekstą el. laišku:', mail: 'Atidaryti pašto programą',
    howH: 'Kaip tikriname atsiliepimus', how: ['Atsiliepimus priimame tik iš klientų, kuriems atlikome darbą. Prieš skelbdami el. paštą ir darbą palyginame su savo įrašais.', 'Skelbiame ir teigiamus, ir neigiamus atsiliepimus, jų turinio nekeičiame. Tik išverčiame ir galime pridėti savo atsakymą.', 'Neskelbiame įžeidimų ir kitų žmonių asmens duomenų.', 'Už atsiliepimus nemokame ir nieko mainais nesiūlome.'],
    reply: 'Mūsų atsakymas', tr: 'Išversta', all: 'Visi atsiliepimai', avg: (a, n) => `Vidurkis ${a} iš 5 · atsiliepimų: ${n}`, homeH: 'Ką sako klientai',
    js: { stars: 'Pasirinkite žvaigždučių skaičių.', name: 'Įrašykite vardą.', email: 'Įrašykite teisingą el. pašto adresą.', text: 'Parašykite atsiliepimą.', ok: 'Pažymėkite sutikimą.', sending: 'Siunčiama…' }
  },
  ru: {
    link: 'Оставить отзыв', title: 'Отзывы клиентов и форма отзыва – The Estimator', desc: 'Работали с The Estimator? Поставьте оценку от 1 до 5 звёзд и расскажите, как всё прошло. Мы проверяем, что отзыв оставил настоящий клиент.',
    h1: 'Оставьте отзыв', h1full: 'Отзывы клиентов', lead: 'Мы выполнили для вас работу? Выберите количество звёзд и напишите пару предложений: что мы сделали и как всё прошло. Регистрация не нужна.',
    formH: 'Ваш отзыв', stars: 'Оценка', of: n => `${n} из 5 звёзд`, name: 'Имя', nameS: '(показывается на сайте)', place: 'Компания или город', placeS: '(необязательно, показывается на сайте)', job: 'Что мы для вас делали?',
    email: 'Эл. почта', emailS: '(не показывается; та, с которой вы нам писали, чтобы мы нашли вашу работу)', text: 'Отзыв', textS: '(что мы сделали, как всё прошло)',
    ok: 'Я согласен(-на), чтобы моё имя, оценка и текст отзыва, включая переводы, были опубликованы на этом сайте. Согласие можно отозвать в любое время по эл. почте.', send: 'Отправить отзыв',
    sentH: 'Спасибо, мы получили ваш отзыв', sentP: 'Мы проверим, что его оставил наш клиент, и опубликуем.',
    failH: 'Автоматически отправить не удалось', failP: 'Отправьте этот текст по электронной почте:', mail: 'Открыть почтовую программу',
    howH: 'Как мы проверяем отзывы', how: ['Мы принимаем отзывы только от клиентов, для которых выполнили работу. Перед публикацией сверяем эл. почту и работу со своими записями.', 'Мы публикуем и положительные, и отрицательные отзывы и не меняем их содержание. Только переводим и можем добавить свой ответ.', 'Мы не публикуем оскорбления и персональные данные других людей.', 'Мы не платим за отзывы и ничего не предлагаем взамен.'],
    reply: 'Наш ответ', tr: 'Перевод', all: 'Все отзывы', avg: (a, n) => `Средняя оценка ${a} из 5 · отзывов: ${n}`, homeH: 'Что говорят клиенты',
    js: { stars: 'Выберите количество звёзд.', name: 'Укажите имя.', email: 'Укажите правильный адрес эл. почты.', text: 'Напишите отзыв.', ok: 'Отметьте согласие.', sending: 'Отправляем…' }
  }
};
for (const r of LIST) {
  if (!(Number.isInteger(r.stars) && r.stars >= 1 && r.stars <= 5) || !r.name || !/^\d{4}-\d\d-\d\d$/.test(r.date) || !T[r.lang] || !JOBS.en[r.job]) throw new Error('reviews.json: blogas įrašas ' + JSON.stringify(r));
  for (const l of Object.keys(T)) if (!r.text[l] || (r.reply && !r.reply[l])) throw new Error('reviews.json: trūksta vertimo ' + l + ' – ' + r.name);
}
module.exports = ({ esc, pre }) => {
  const average = l => (LIST.reduce((n, r) => n + r.stars, 0) / LIST.length).toFixed(1).replace('.', l === 'en' ? '.' : ',');
  const stars = (l, n) => `<span class="rstars" role="img" aria-label="${T[l].of(n)}">${'★'.repeat(n)}<i>${'★'.repeat(5 - n)}</i></span>`;
  const card = (l, r) => `<div class="review">${stars(l, r.stars)}<p class="rtext">${esc(r.text[l])}</p>${r.reply ? `<p class="rreply"><b>${T[l].reply}:</b> ${esc(r.reply[l])}</p>` : ''}<p class="note"><b>${esc(r.name)}</b>${r.place ? ', ' + esc(r.place) : ''} · ${JOBS[l][r.job]} · ${r.date}${r.lang === l ? '' : ` · ${T[l].tr} (${r.lang.toUpperCase()})`}</p></div>`;
  const cards = (l, n) => `<p class="lead">${T[l].avg(average(l), LIST.length)}</p>\n  <div class="reviews">${LIST.slice(0, n).map(r => card(l, r)).join('')}</div>`;
  return {
    has: LIST.length > 0,
    lastmod: LIST.map(r => r.date).sort().pop(),
    T,
    home: l => (LIST.length ? `<section class="band" id="reviews"><div class="wrap">
  <h2>${T[l].homeH}</h2>
  ${cards(l, 3)}
  <p class="guide-link"><a href="${pre(l)}/reviews/">${T[l].all}</a></p>
</div></section>` : ''),
    main: l => {
      const t = T[l];
      return `<main>
<section class="band"><div class="wrap">
  <h1>${LIST.length ? t.h1full : t.h1}</h1>
  ${LIST.length ? cards(l) + `\n  <h2 style="margin-top:44px">${t.h1}</h2>` : ''}
  <p class="lead">${t.lead}</p>
  <form id="rf" novalidate data-msg="${esc(JSON.stringify(t.js))}">
    <fieldset class="starpick"><legend>${t.stars}</legend>${[1, 2, 3, 4, 5].map(n => `<label title="${t.of(n)}"><input type="radio" name="stars" value="${n}" aria-label="${t.of(n)}"><span aria-hidden="true">★</span></label>`).join('')}</fieldset>
    <div class="row2">
      <label>${t.name} <small>${t.nameS}</small><input id="rname" autocomplete="name" maxlength="80" required></label>
      <label>${t.place} <small>${t.placeS}</small><input id="rplace" maxlength="80"></label>
    </div>
    <label>${t.job}<select id="rjob">${Object.entries(JOBS[l]).map(([k, v]) => `<option value="${k}">${v}</option>`).join('')}</select></label>
    <label>${t.text} <small>${t.textS}</small><textarea id="rtext" maxlength="2000" required></textarea></label>
    <label>${t.email} <small>${t.emailS}</small><input id="remail" type="email" autocomplete="email" required></label>
    <input class="hp" id="rhp" tabindex="-1" autocomplete="off" aria-hidden="true">
    <label class="chk"><input type="checkbox" id="rok" required><span>${t.ok} <a href="${pre(l)}/privacy/">${{ en: 'Privacy policy', lt: 'Privatumo politika', ru: 'Политика конфиденциальности' }[l]}</a></span></label>
    <p class="err" id="rerr" role="alert"></p>
    <button class="btn pri" type="submit" id="rsend">${t.send}</button>
  </form>
  <div class="done ok" id="rsent" role="status" hidden><h2 style="font-size:22px">${t.sentH}</h2><p>${t.sentP}</p></div>
  <div class="done" id="rfail" hidden><h2 style="font-size:22px">${t.failH}</h2><p>${t.failP} <a href="mailto:theestimator.eu@gmail.com">theestimator.eu@gmail.com</a></p><pre id="rbody"></pre><div class="cta"><a class="btn pri" id="rmail" href="#">${t.mail}</a></div></div>
</div></section>
<section class="band alt"><div class="wrap">
  <h2>${t.howH}</h2>
  <ul class="list" style="max-width:760px">${t.how.map(x => `<li>${x}</li>`).join('')}</ul>
</div></section>
</main>
`;
    }
  };
};
