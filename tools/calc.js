// Skaičiuoklės (plytelės, dažai, gipso kartonas, tinkas ir glaistas). Skaičiuoja tik naršyklėje, nieko nesiunčia.
// Viduje viskas metrine sistema; anglų puslapyje galima perjungti į pėdas (#units).
(function () {
  const root = document.querySelector('[data-calc]');
  if (!root) return;
  const kind = root.dataset.calc;
  const unitSel = document.getElementById('units');
  const lang = document.documentElement.lang;
  const METRIC = {
    en: { len: 'm', area: 'm²', size: 'cm', cov: 'm²/L', mass: 'kg', vol: 'L', tape: 'm', cuyd: 'm³', cuft: 'm³', per: '/m²' },
    lt: { len: 'm', area: 'm²', size: 'cm', cov: 'm²/l', mass: 'kg', vol: 'l', tape: 'm', cuyd: 'm³', cuft: 'm³', per: '/m²' },
    ru: { len: 'м', area: 'м²', size: 'см', cov: 'м²/л', mass: 'кг', vol: 'л', tape: 'м', cuyd: 'м³', cuft: 'м³', per: '/м²' }
  };
  const LBL = {
    m: METRIC[lang] || METRIC.en,
    ft: { len: 'ft', area: 'ft²', size: 'in', cov: 'ft²/gal', mass: 'lb', vol: 'US gal', tape: 'ft', cuyd: 'yd³', cuft: 'ft³', per: '/ft²' }
  };
  // Kiek metrinių vienetų viename imperiniame.
  const F = { len: 0.3048, area: 0.09290304, size: 2.54, cov: 0.09290304 / 3.785411784, mass: 1 / 2.20462262, vol: 3.785411784, tape: 0.3048, cuyd: 0.764554858, cuft: 0.028316847, per: 1 / 0.09290304 };
  const NICE = { len: 0.5, size: 1, area: 1, cov: 10 };
  let sys = 'm';
  if (unitSel) {
    try { sys = localStorage.getItem('units') || ((navigator.language || '') === 'en-US' ? 'ft' : 'm'); } catch (e) {}
    if (sys === 'ft') {
      convertInputs('m', 'ft', true);
      // JAV: 4 × 8 ft plokštė ir 16 in statramsčių žingsnis
      const b = document.getElementById('board'), sp = document.getElementById('spacing');
      if (b) b.value = '1.2192x2.4384';
      if (sp) sp.value = '0.4';
    }
    unitSel.value = sys;
    unitSel.addEventListener('change', () => {
      const next = unitSel.value;
      convertInputs(sys, next);
      sys = next;
      try { localStorage.setItem('units', sys); } catch (e) {}
      run();
    });
  }

  function num(s) { const n = parseFloat(String(s).replace(',', '.').replace(/\s/g, '')); return isFinite(n) ? n : 0; }
  function round(n, d) { const p = Math.pow(10, d); return Math.round(n * p) / p; }
  // nice – pirmas įkėlimas pėdomis: numatytos reikšmės suapvalinamos (13,12 ft → 13 ft).
  function convertInputs(from, to, nice) {
    if (from === to) return;
    root.querySelectorAll('input[data-dim]').forEach(el => {
      if (el.value === '') return;
      const f = F[el.dataset.dim];
      const v = num(el.value);
      const out = to === 'ft' ? v / f : v * f;
      const d = el.dataset.dim === 'cov' ? 0 : 2;
      const step = NICE[el.dataset.dim];
      el.value = String(nice && step ? Math.round(out / step) * step : round(out, d));
    });
  }
  // Įvesties reikšmė metrine sistema.
  function v(id) {
    const el = document.getElementById(id);
    if (!el) return 0;
    const n = num(el.value);
    const dim = el.dataset.dim;
    return sys === 'ft' && dim ? n * F[dim] : n;
  }
  const fmt = new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: 2 });
  function out(id, metric, dim, digits) {
    const el = document.getElementById(id);
    if (!el) return;
    let n = metric;
    if (dim && sys === 'ft') n = metric / F[dim];
    el.textContent = isFinite(n) && n > 0 ? new Intl.NumberFormat(document.documentElement.lang, { maximumFractionDigits: digits == null ? 1 : digits }).format(n) : '0';
  }
  function show(id, on) { const el = document.getElementById(id); if (el) el.hidden = !on; }
  function units() { root.querySelectorAll('[data-u]').forEach(el => { el.textContent = LBL[sys][el.dataset.u]; }); }

  const CALC = {
    tile() {
      const area = Math.max(0, v('L') * v('W') - v('open'));
      const a = v('tl') * 10, b = v('tw') * 10; // mm
      const j = num(document.getElementById('joint').value), t = num(document.getElementById('thick').value);
      const waste = num(document.getElementById('waste').value) / 100;
      const per = num(document.getElementById('perbox').value);
      const tileArea = (a + j) * (b + j) / 1e6;
      const tiles = tileArea > 0 ? Math.ceil(area * (1 + waste) / tileArea) : 0;
      out('o_area', area, 'area', 2);
      out('o_tiles', tiles, null, 0);
      document.getElementById('o_boxes').textContent = per > 0 && tiles > 0 ? fmt.format(Math.ceil(tiles / per)) : '–';
      out('o_adh', area * num(document.getElementById('adh').value), 'mass', 1);
      const grout = a > 0 && b > 0 ? area * ((a + b) / (a * b)) * t * j * 1.6 : 0;
      out('o_grout', grout, 'mass', 1);
    },
    paint() {
      const L = v('L'), W = v('W'), H = v('H');
      const walls = Math.max(0, 2 * (L + W) * H - num(document.getElementById('doors').value) * 1.9 - num(document.getElementById('windows').value) * 1.5);
      const ceil = document.getElementById('ceil').checked ? L * W : 0;
      const coats = num(document.getElementById('coats').value);
      const cov = v('cov');
      out('o_walls', walls, 'area', 1);
      out('o_ceil', ceil, 'area', 1);
      out('o_total', walls + ceil, 'area', 1);
      out('o_paint', cov > 0 ? (walls + ceil) * coats / cov : 0, 'vol', 1);
    },
    drywall() {
      const mode = document.getElementById('mode').value;
      const sides = mode === 'part' ? 2 : 1;
      const area = Math.max(0, v('L') * v('H') - v('open'));
      const [bw, bh] = document.getElementById('board').value.split('x').map(Number);
      const layers = num(document.getElementById('layers').value) || 1;
      const waste = num(document.getElementById('waste').value) / 100;
      const sheet = area * sides * layers;
      const boards = bw * bh > 0 ? Math.ceil(sheet * (1 + waste) / (bw * bh)) : 0;
      out('o_area', area * sides, 'area', 1);
      out('o_boards', boards, null, 0);
      out('o_screws', Math.ceil(sheet * 11), null, 0);
      out('o_tape', area * sides * 1.2, 'tape', 0);
      out('o_comp', area * sides * 0.7, 'mass', 1);
      const sp = num(document.getElementById('spacing').value);
      const studs = mode === 'part' && sp > 0 && v('L') > 0 ? Math.ceil(v('L') / sp) + 1 : 0;
      show('r_studs', mode === 'part'); show('r_studs2', mode === 'part'); show('r_track', mode === 'part'); show('f_spacing', mode === 'part');
      out('o_studs', studs, null, 0);
      out('o_studlen', studs * v('H'), 'tape', 1);
      out('o_track', mode === 'part' ? 2 * v('L') : 0, 'tape', 1);
      root.querySelectorAll('[data-mode]').forEach(el => { el.hidden = el.dataset.mode !== (mode === 'ceil' ? 'ceil' : 'wall'); });
    },
    concrete() {
      const mode = document.getElementById('mode').value;
      let vol = 0;
      if (mode === 'col') { const r = v('D') / 200; vol = Math.PI * r * r * v('CH') * num(document.getElementById('count').value); }
      else vol = v('L') * v('W') * v('T') / 100;
      const waste = num(document.getElementById('waste').value) / 100;
      const vw = vol * (1 + waste);
      const bag = num(document.getElementById('bag').value);
      out('o_vol', vol, 'cuyd', 2);
      out('o_volw', vw, 'cuyd', 2);
      document.getElementById('o_bags').textContent = bag > 0 && vw > 0 ? fmt.format(Math.ceil(vw / (bag * 0.000468))) : '0';
      out('o_mass', vw * 2400, 'mass', 0);
    },
    floor() {
      const L = v('L'), W = v('W');
      const area = L * W;
      const waste = num(document.getElementById('waste').value) / 100;
      const pack = v('pack');
      out('o_area', area, 'area', 2);
      out('o_areaw', area * (1 + waste), 'area', 2);
      document.getElementById('o_packs').textContent = pack > 0 && area > 0 ? fmt.format(Math.ceil(area * (1 + waste) / pack)) : '0';
      out('o_skirt', Math.max(0, 2 * (L + W) - num(document.getElementById('doors').value) * 0.9), 'tape', 1);
    },
    brick() {
      const area = Math.max(0, v('L') * v('H') - v('open'));
      const ul = num(document.getElementById('ul').value), uh = num(document.getElementById('uh').value), uw = num(document.getElementById('uw').value);
      const j = num(document.getElementById('joint').value);
      const waste = num(document.getElementById('waste').value) / 100;
      const face = (ul + j) * (uh + j) / 1e6;
      const net = face > 0 ? area / face : 0;
      out('o_area', area, 'area', 2);
      out('o_perm2', face > 0 ? 1 / face : 0, 'per', 1);
      out('o_units', Math.ceil(net * (1 + waste)), null, 0);
      out('o_mortar', Math.max(0, area * uw / 1000 - net * ul * uh * uw / 1e9), 'cuft', 3);
    },
    wallpaper() {
      const L = v('L'), W = v('W'), H = v('H');
      const [rw, rl] = document.getElementById('roll').value.split('|').map(Number);
      const strip = H + v('rep') / 100 + 0.1;
      const perRoll = strip > 0 ? Math.floor(rl / strip) : 0;
      const run = Math.max(0, 2 * (L + W) - num(document.getElementById('doors').value) * 0.9);
      const strips = rw > 0 ? Math.ceil(run / rw) : 0;
      out('o_perim', run, 'len', 2);
      out('o_strips', strips, null, 0);
      out('o_perroll', perRoll, null, 0);
      document.getElementById('o_rolls').textContent = perRoll > 0 && strips > 0 ? fmt.format(Math.ceil(strips / perRoll)) : '0';
    },
    plaster() {
      const area = v('A');
      const t = num(document.getElementById('thick').value);
      const cons = num(document.getElementById('cons').value);
      const waste = num(document.getElementById('waste').value) / 100;
      const bag = num(document.getElementById('bag').value);
      const kg = area * t * cons * (1 + waste);
      out('o_kg', kg, 'mass', 1);
      document.getElementById('o_bags').textContent = bag > 0 && kg > 0 ? fmt.format(Math.ceil(kg / bag)) : '0';
    }
  };

  CALC.level = CALC.plaster;
  CALC.waterproof = function () {
    const L = v('L'), W = v('W'), up = v('up') / 100, SW = v('SW'), SH = v('SH');
    const per = 2 * (L + W), k = 1 + num(document.getElementById('waste').value) / 100;
    const area = L * W + per * up + SW * Math.max(0, SH - up);
    out('o_area', area, 'area', 1);
    out('o_kg', area * num(document.getElementById('cons').value) * k, 'mass', 1);
    out('o_tape', (per + num(document.getElementById('SC').value) * SH) * k, 'tape', 1);
  };
  // Pinigai ir procentai (rangovų skaičiuoklės): nuostolis rodomas su minusu, negalima reikšmė – „–“.
  function put(id, n, d, suf) { document.getElementById(id).textContent = isFinite(n) ? new Intl.NumberFormat(lang, { minimumFractionDigits: d, maximumFractionDigits: d }).format(n) + (suf ? (lang === 'en' ? '%' : ' %') : '') : '–'; }
  const val = id => num(document.getElementById(id).value);
  CALC.markup = function () {
    const m = document.getElementById('mode').value, cost = val('cost');
    const price = m === 'mk' ? cost * (1 + val('mk') / 100) : m === 'mg' ? (val('mg') < 100 ? cost / (1 - val('mg') / 100) : NaN) : val('pr');
    put('o_price', price, 2); put('o_profit', price - cost, 2);
    put('o_mk', cost > 0 ? (price - cost) / cost * 100 : NaN, 1, 1);
    put('o_mg', price > 0 ? (price - cost) / price * 100 : NaN, 1, 1);
  };
  CALC.hourly = function () {
    const h = val('hours'), mg = val('mg');
    const cost = h > 0 ? (val('wage') + val('van') + val('office')) / h : NaN;
    const price = mg < 100 ? cost / (1 - mg / 100) : NaN;
    put('o_costh', cost, 2); put('o_priceh', price, 2); put('o_day', price * 8, 0); put('o_month', price * h, 0);
  };

  // Medžiagos pasirinkimas užpildo tipinį sunaudojimą ir storį.
  const preset = document.getElementById('preset');
  if (preset) preset.addEventListener('change', () => {
    const p = preset.value.split('|');
    if (p.length === 4) {
      ['ul', 'uh', 'uw', 'joint'].forEach((id, i) => { document.getElementById(id).value = p[i]; });
      run();
      return;
    }
    const [c, t] = p;
    document.getElementById('cons').value = c;
    document.getElementById('thick').value = t;
    run();
  });

  function modes() {
    const m = document.getElementById('mode');
    if (!m) return;
    root.querySelectorAll('[data-modes]').forEach(el => { el.hidden = !el.dataset.modes.split(',').includes(m.value); });
  }
  function run() { units(); modes(); try { CALC[kind](); } catch (e) {} }
  root.addEventListener('input', run);
  root.addEventListener('change', run);
  run();
})();
