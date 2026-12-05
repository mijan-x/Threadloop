/* ThreadLoop prototype. Static, frontend only, all data simulated. */
(function () {
  const t = Lang.t, N = Lang.num, $ = s => document.querySelector(s);
  const tk = n => '৳' + N(n);
  const ICON = {
    scan: '<path d="M4 8V5a1 1 0 0 1 1-1h3M16 4h3a1 1 0 0 1 1 1v3M20 16v3a1 1 0 0 1-1 1h-3M8 20H5a1 1 0 0 1-1-1v-3M4 12h16"/>',
    log: '<path d="M5 4h14v16H5zM9 9h6M9 13h6M9 17h3"/>',
    cost: '<path d="M4 20V10M10 20V4M16 20v-7M21 20H3"/>',
    jhut: '<path d="M12 3c3 3 6 5 6 9a6 6 0 0 1-12 0c0-4 3-6 6-9zM12 21v-6"/>',
    report: '<path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"/>'
  };
  const ROUTES = ['scan', 'log', 'cost', 'jhut', 'report'];
  const NAVKEY = { scan: 'n_scan', log: 'n_log', cost: 'n_cost', jhut: 'n_jhut', report: 'n_report' };
  const icon = k => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[k]}</svg>`;

  function renderNav() {
    const cur = route();
    const html = ROUTES.map(r => `<a href="#${r}" ${r === cur ? 'aria-current="page"' : ''}>${icon(r)}<span>${t(NAVKEY[r])}</span></a>`).join('');
    $('#nav').innerHTML = html; $('#tabbar').innerHTML = html;
  }
  function route() { const h = location.hash.slice(1); return ROUTES.includes(h) ? h : 'scan'; }
  function show() {
    const r = route();
    document.querySelectorAll('.view').forEach(v => v.classList.toggle('on', v.id === 'v-' + r));
    renderNav();
    document.title = 'ThreadLoop — ' + t(NAVKEY[r]);
  }
  let toastT;
  function toast(msg) { const el = $('#toast'); el.textContent = msg; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), 2400); }
  const kpi = (v, k, d, cls = '') => `<div class="kpi"><div class="v">${v}</div><div class="k">${k}</div>${d ? `<div class="d ${cls}">${d}</div>` : ''}</div>`;

  /* ---------------- Scan ---------------- */
  const THRESH = 0.70;
  const SAMPLES = {
    hole: { cls: 'cls_hole', conf: 0.92, sev: 'sev_major', loss: 420, box: Fabric.BOXES.hole },
    yarn: { cls: 'cls_yarn', conf: 0.58, sev: 'sev_minor', loss: 160, box: Fabric.BOXES.yarn },
    clean: { cls: 'cls_none', conf: 0.96, sev: 'sev_none', loss: 0, box: null }
  };
  const scan = { src: 'samples', sample: 'yarn', upload: null, swing: true };

  function currentResult() { return scan.src === 'upload' && scan.upload ? scan.upload.result : SAMPLES[scan.sample]; }

  function drawViewer() {
    const v = $('#viewer'); const busy = v.querySelector('.busy');
    v.querySelectorAll(':scope > :not(.busy)').forEach(n => n.remove());
    let media;
    if (scan.src === 'upload' && scan.upload) { media = document.createElement('img'); media.src = scan.upload.url; media.alt = 'Your fabric photo'; v.insertBefore(media, busy); }
    else if (scan.src === 'upload') { v.insertAdjacentHTML('afterbegin', Fabric.swatch('none', 600, 400)); v.firstElementChild.style.opacity = .35; }
    else v.insertAdjacentHTML('afterbegin', Fabric.swatch(scan.sample === 'clean' ? 'none' : scan.sample, 600, 400, t('cls_' + (scan.sample === 'clean' ? 'none' : scan.sample))));
    if (scan.src === 'upload' && !scan.upload) return;
    const r = currentResult();
    if (r.box) {
      const b = document.createElement('div');
      b.className = 'box' + (r.conf < THRESH ? ' dashed' : '');
      Object.assign(b.style, { left: r.box[0] * 100 + '%', top: r.box[1] * 100 + '%', width: r.box[2] * 100 + '%', height: r.box[3] * 100 + '%' });
      b.innerHTML = `<span>${t(r.cls)} ${N(Math.round(r.conf * 100))}%</span>`;
      if (r.box[1] < 0.12) b.querySelector('span').style.cssText = 'bottom:auto;top:100%;margin:6px 0 0';
      v.insertBefore(b, busy);
    }
  }

  function drawTag() {
    const wrap = $('#tagwrap');
    if (scan.src === 'upload' && !scan.upload) { wrap.innerHTML = `<div class="panel" style="border-style:dashed;text-align:center"><p class="muted small">${t('up_h')}</p></div>`; $('#actions').innerHTML = ''; return; }
    const r = currentResult();
    const review = r.box && r.conf < THRESH, pass = !r.box;
    const state = pass ? 'is-pass' : review ? 'is-review' : 'is-defect';
    const stamp = pass ? t('res_pass') : review ? t('res_review') : t('res_defect');
    wrap.innerHTML = `<div class="${scan.swing ? 'swing' : ''}" style="position:relative"><span class="string" aria-hidden="true"></span>
      <div class="qctag ${state}">
        <div class="cls">${t(r.cls)}</div>
        <div class="meta">${t('res_conf')} ${N(Math.round(r.conf * 100))}% · ${t('res_thr')}</div>
        <div class="meter"><i style="width:${r.conf * 100}%"></i></div>
        <div class="perf" aria-hidden="true"></div>
        <div class="meta">${t('res_sev')}: <b>${t(r.sev)}</b></div>
        <div class="meta">${t('res_loss')}: <b>${tk(r.loss)}</b></div>
        <span class="stamp">${stamp}</span>
        ${review ? `<p class="meta" style="margin-top:10px">${t('res_review_p')}</p>` : ''}
      </div></div>`;
    scan.swing = false;
    const A = $('#actions');
    if (pass) A.innerHTML = `<button class="btn btn-ink" data-act="pass">${t('b_pass')}</button>`;
    else A.innerHTML = `<button class="btn btn-ink" data-act="${review ? 'review' : 'logged'}">${review ? t('b_review') : t('b_log')}</button><button class="btn btn-line" data-act="false">${t('b_false')}</button>`;
  }
  function renderScan() {
    document.querySelectorAll('[data-src]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.src === scan.src)));
    $('#src-samples').hidden = scan.src !== 'samples'; $('#src-upload').hidden = scan.src !== 'upload';
    $('#src-samples').innerHTML = ['hole', 'yarn', 'clean'].map(k => `<button type="button" class="swatch" data-sample="${k}" aria-pressed="${scan.sample === k}"><span class="chip">${Fabric.swatch(k === 'clean' ? 'none' : k, 120, 90)}</span>${t('smp_' + k)}</button>`).join('');
    drawViewer(); drawTag();
  }

  // Local anomaly check for uploaded photos: finds the tile whose brightness is furthest from its surroundings.
  function analyse(img) {
    const W = 240, H = Math.max(60, Math.round(W * img.naturalHeight / img.naturalWidth));
    const c = document.createElement('canvas'); c.width = W; c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0, W, H);
    const d = g.getImageData(0, 0, W, H).data;
    const GX = 16, GY = Math.max(6, Math.round(16 * H / W)), tw = W / GX, th = H / GY;
    const mean = [], sd = [];
    for (let j = 0; j < GY; j++) for (let i = 0; i < GX; i++) {
      let s = 0, s2 = 0, n = 0;
      for (let y = Math.floor(j * th); y < Math.floor((j + 1) * th); y++) for (let x = Math.floor(i * tw); x < Math.floor((i + 1) * tw); x++) {
        const k = (y * W + x) * 4, L = 0.299 * d[k] + 0.587 * d[k + 1] + 0.114 * d[k + 2]; s += L; s2 += L * L; n++;
      }
      const m = s / n; mean.push(m); sd.push(Math.sqrt(Math.max(0, s2 / n - m * m)));
    }
    const sorted = [...mean].sort((a, b) => a - b), med = sorted[sorted.length >> 1];
    const mad = [...mean.map(m => Math.abs(m - med))].sort((a, b) => a - b)[mean.length >> 1] || 1;
    const z = mean.map(m => (m - med) / (1.4826 * mad));
    let best = 0; z.forEach((v, i) => { if (Math.abs(v) > Math.abs(z[best])) best = i; });
    const zb = Math.abs(z[best]);
    if (zb < 3) return { cls: 'cls_none', conf: Math.min(0.9, 0.6 + (3 - zb) * 0.1), sev: 'sev_none', loss: 0, box: null };
    // grow the box over neighbouring tiles that deviate the same way
    let x0 = best % GX, x1 = x0, y0 = Math.floor(best / GX), y1 = y0; const sign = Math.sign(z[best]);
    z.forEach((v, i) => { if (Math.sign(v) === sign && Math.abs(v) > zb * 0.55) { const x = i % GX, y = Math.floor(i / GX); if (Math.abs(x - best % GX) <= 3 && Math.abs(y - Math.floor(best / GX)) <= 2) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } } });
    const bw = x1 - x0 + 1, bh = y1 - y0 + 1;
    const cls = sign < 0 ? (bw * bh <= 4 ? 'cls_hole' : 'cls_stain') : (bw >= bh * 2 ? 'cls_yarn' : 'cls_unusual');
    const conf = Math.min(0.94, 0.5 + (zb - 3) * 0.06);
    return { cls, conf, sev: conf > 0.85 ? 'sev_major' : 'sev_mid', loss: Math.min(640, Math.round(140 + zb * 18)), box: [x0 / GX, y0 / GY, bw / GX, bh / GY] };
  }
  function handleFile(f) {
    const err = $('#uperr'); err.hidden = true;
    if (!f || !/^image\/(jpeg|png|webp)$/.test(f.type)) { err.hidden = false; return; }
    const url = URL.createObjectURL(f), img = new Image();
    $('#viewer').classList.add('is-busy');
    img.onload = () => { setTimeout(() => { scan.upload = { url, result: analyse(img) }; scan.swing = true; $('#viewer').classList.remove('is-busy'); renderScan(); }, 450); };
    img.onerror = () => { $('#viewer').classList.remove('is-busy'); err.hidden = false; };
    img.src = url;
  }
  function bindScan() {
    $('#v-scan').addEventListener('click', e => {
      const s = e.target.closest('[data-src]'); if (s) { scan.src = s.dataset.src; scan.swing = true; renderScan(); }
      const w = e.target.closest('[data-sample]'); if (w) { scan.sample = w.dataset.sample; scan.swing = true; renderScan(); }
      const a = e.target.closest('[data-act]'); if (a) toast(t('t_' + a.dataset.act));
    });
    $('#file').addEventListener('change', e => handleFile(e.target.files[0]));
    const drop = $('#drop');
    ['dragenter', 'dragover'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.add('over'); }));
    ['dragleave', 'drop'].forEach(ev => drop.addEventListener(ev, e => { e.preventDefault(); drop.classList.remove('over'); }));
    drop.addEventListener('drop', e => handleFile(e.dataTransfer.files[0]));
  }

  /* ---------------- Log ---------------- */
  const HEAT = [['L1', 14, 19, 11], ['L2', 12, 16, 9], ['L3', 17, 52, 15], ['L4', 10, 13, 8]];
  const LOG = [['14:42', 3, 'M3-04', 'B', 'cls_yarn', 58, 'rev'], ['14:31', 3, 'M3-07', 'B', 'cls_yarn', 81, 'def'], ['13:58', 1, 'M1-02', 'B', 'cls_hole', 92, 'def'], ['13:20', 2, 'M2-11', 'B', 'cls_stain', 88, 'def'], ['11:05', 4, 'M4-03', 'A', 'cls_yarn', 64, 'rev'], ['09:47', 3, 'M3-04', 'A', 'cls_yarn', 90, 'def']];
  function renderLog() {
    $('#kpi-log').innerHTML = kpi(N(312), t('k_logged'), t('k_logged_d'), 'bad') + kpi(N(71) + '%', t('k_line'), t('k_line_d'), 'good') + kpi(N(23), t('k_rev'), t('k_rev_d')) + kpi(t('f_line') + ' ' + N(3), t('k_hot'), t('k_hot_d'), 'bad');
    let h = `<div></div><div class="h">${t('shift_a')}</div><div class="h">${t('shift_b')}</div><div class="h">${t('shift_c')}</div>`;
    HEAT.forEach(([l, ...v]) => { h += `<div class="h">${t('f_line')} ${N(+l[1])}</div>`; v.forEach(n => { const a = n / 52; h += `<div class="c" style="background:rgba(40,70,115,${(0.08 + a * 0.85).toFixed(2)});color:${a > 0.45 ? '#fff' : 'var(--ink)'}">${N(n)}</div>`; }); });
    $('#heat').innerHTML = h;
    $('#logtable').innerHTML = `<tr><th>${t('th_time')}</th><th>${t('th_line')}</th><th>${t('th_machine')}</th><th>${t('th_shift')}</th><th>${t('th_defect')}</th><th>${t('th_conf')}</th><th>${t('th_status')}</th></tr>` +
      LOG.map(r => `<tr><td>${N(r[0])}</td><td>${N(r[1])}</td><td>${r[2]}</td><td>${r[3]}</td><td>${t(r[4])}</td><td>${N(r[5])}%</td><td><span class="pill ${r[6]}">${t(r[6] === 'rev' ? 'st_review' : 'st_defect')}</span></td></tr>`).join('');
  }

  /* ---------------- Cost ---------------- */
  const LINES = [[1, 41200], [2, 33900], [3, 79800], [4, 31500]];
  function renderCost() {
    $('#kpi-cost').innerHTML = kpi(tk(186400), t('k_lost'), t('k_lost_d'), 'good') + kpi(N(1720) + ' kg', t('k_waste'), t('k_waste_d'), 'good') + kpi(N(410) + ' h', t('k_rework'), t('k_rework_d'), 'good') + kpi(tk(41300), t('k_recov'), t('k_recov_d'), 'good');
    const max = Math.max(...LINES.map(l => l[1]));
    $('#bars').innerHTML = LINES.map(([l, v]) => `<div class="hbar ${v === max ? 'hot' : ''}"><span>${t('f_line')} ${N(l)}</span><div class="track"><i style="width:${(v / max * 100).toFixed(1)}%"></i></div><b>${tk(v)}</b></div>`).join('');
  }

  /* ---------------- Jhut ---------------- */
  const LOTS = [
    { id: 'J-118', k: 'lot1', kg: 62, g: 'A', s: 'reuse', un: 26, gr: 68 },
    { id: 'J-119', k: 'lot2', kg: 140, g: 'C', s: 'recycle', un: 22, gr: 30 },
    { id: 'J-120', k: 'lot3', kg: 38, g: 'B', s: 'resell', un: 24, gr: 45 },
    { id: 'J-121', k: 'lot4', kg: 55, g: 'A', s: 'resell', un: 26, gr: 68 },
    { id: 'J-122', k: 'lot5', kg: 21, g: 'D', s: 'discard', un: 10, gr: 10 }
  ];
  const pick = {}; LOTS.forEach(l => pick[l.id] = l.s);
  const OPTS = ['reuse', 'resell', 'recycle', 'discard'];
  function renderJhut() {
    $('#lots').innerHTML = LOTS.map(l => `<div class="lot"><div><div class="name">${l.id} · ${t(l.k)}</div>
      <div class="sub"><span class="grade g-${l.g}" title="${t('grade')} ${l.g}">${l.g}</span>${N(l.kg)} kg · ${t('suggested')}: ${t('o_' + l.s)}</div></div>
      <div class="choice" role="group" aria-label="${l.id}">${OPTS.map(o => `<button type="button" data-lot="${l.id}" data-o="${o}" aria-pressed="${pick[l.id] === o}">${t('o_' + o)}</button>`).join('')}</div></div>`).join('');
    const total = LOTS.reduce((a, l) => a + l.kg, 0), rec = LOTS.filter(l => pick[l.id] !== 'discard').reduce((a, l) => a + l.kg, 0);
    const pct = Math.round(rec / total * 100);
    $('#recpct').textContent = N(pct) + '%';
    $('#reckg').textContent = `${N(rec)} / ${N(total)} kg ${t('rec_of')}`;
    $('#arc').setAttribute('stroke-dasharray', `${(pct / 100 * 301.6).toFixed(1)} 400`);
    $('#arc').setAttribute('stroke', pct >= 80 ? '#25705A' : '#B23A2B');
    $('#vUn').textContent = tk(LOTS.reduce((a, l) => a + l.kg * l.un, 0));
    $('#vGr').textContent = tk(LOTS.reduce((a, l) => a + l.kg * (pick[l.id] === 'discard' ? 0 : l.gr), 0));
  }
  function bindJhut() { $('#lots').addEventListener('click', e => { const b = e.target.closest('[data-o]'); if (b) { pick[b.dataset.lot] = b.dataset.o; renderJhut(); } }); }

  /* ---------------- Report ---------------- */
  function renderReport() {
    $('#kpi-rep').innerHTML = kpi(N(60) + '%', t('rk_rec')) + kpi(tk(186400), t('rk_lost')) + kpi(N(71) + '%', t('rk_line')) + kpi(tk(41300), t('rk_val'));
    $('#causes').innerHTML = `<tr><th>${t('rc_defect')}</th><th>${t('rc_where')}</th><th>${t('rc_count')}</th><th>${t('rc_action')}</th></tr>` +
      [['cls_yarn', 'rc1_w', 126, 'rc1_a'], ['cls_hole', 'rc2_w', 74, 'rc2_a'], ['cls_stain', 'rc3_w', 41, 'rc3_a']].map(r => `<tr><td>${t(r[0])}</td><td>${t(r[1])}</td><td>${N(r[2])}</td><td>${t(r[3])}</td></tr>`).join('');
    $('#outcomes').innerHTML = `<tr><th>${t('ro_out')}</th><th>kg</th><th>%</th></tr>` +
      [['o_reuse', 210, 12], ['o_resell', 520, 30], ['o_recycle', 300, 18], ['o_discard', 690, 40]].map(r => `<tr><td>${t(r[0])}</td><td>${N(r[1])}</td><td>${N(r[2])}%</td></tr>`).join('');
  }

  function renderAll() { Lang.apply(); renderScan(); renderLog(); renderCost(); renderJhut(); renderReport(); show(); }
  document.querySelectorAll('[data-lang]').forEach(b => b.addEventListener('click', Lang.toggle));
  document.addEventListener('langchange', () => { scan.swing = false; renderAll(); });
  window.addEventListener('hashchange', () => { show(); window.scrollTo(0, 0); });
  $('#pdf').addEventListener('click', () => window.print());
  bindScan(); bindJhut(); renderAll();
})();
