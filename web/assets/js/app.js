/* =========================================================
   Prapesan · interaksi front-end (vanilla JS, tanpa dependensi)
   Semua perilaku dipicu lewat atribut data-* supaya mudah
   dipindah ke Next.js (ganti dengan state React) atau Laravel
   (tetap dipakai apa adanya / ganti Alpine.js).

   API ringkas:
   data-open="idDialog"        buka <dialog id="idDialog">
   data-close                  tutup dialog terdekat
   data-toast='{"title":"..","desc":"..","tone":"light|danger"}'
   data-menu-toggle            buka/tutup menu mobile website
   data-sidebar-toggle         buka/tutup sidebar dashboard (mobile)
   data-tabs                   kelompok tab (role=tab + aria-controls)
   data-qty                    stepper jumlah (- input +)
   data-copy="teks"            salin ke clipboard
   data-countdown="ISO|detik"  hitung mundur (tanggal ISO, atau jumlah detik dari sekarang)
   data-countup="157.9"        angka naik (pakai data-prefix/data-suffix/data-decimals)
   data-password-toggle        tampilkan/sembunyikan sandi pada input sebelumnya
   data-loading                tombol: memuat → berhasil (demo)
   data-otp                    kotak OTP lompat otomatis
   data-calc                   kalkulator biaya langganan
   data-select-all             centang semua baris tabel
   data-filter-list="#id"      filter teks sederhana untuk daftar
   data-confetti               jalankan konfeti saat halaman dibuka
   Ctrl/⌘ + K                  buka #cmdk jika ada
   ========================================================= */
(() => {
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Dialog / modal / sheet ---------- */
  const openDialog = (id) => {
    const d = document.getElementById(id);
    if (!d) return;
    d.classList.remove('is-closing');
    d.showModal();
    const f = d.querySelector('[autofocus]') || d.querySelector('[data-close].btn, .btn--secondary');
    f && f.focus();
  };
  const closeDialog = (d) => {
    if (!d || !d.open) return;
    if (reduce) return d.close();
    d.classList.add('is-closing');
    d.addEventListener('animationend', () => { d.classList.remove('is-closing'); d.close(); }, { once: true });
  };
  document.addEventListener('click', (e) => {
    const o = e.target.closest('[data-open]');
    if (o) { e.preventDefault(); openDialog(o.dataset.open); return; }
    const c = e.target.closest('[data-close]');
    if (c) { e.preventDefault(); closeDialog(c.closest('dialog')); return; }
    if (e.target.tagName === 'DIALOG') closeDialog(e.target); // klik backdrop
  });
  $$('dialog').forEach((d) => d.addEventListener('cancel', (e) => { e.preventDefault(); closeDialog(d); }));

  /* ---------- Toast ---------- */
  let region;
  const toast = ({ title = 'Berhasil', desc = '', tone = '', action = '', duration = 4000 } = {}) => {
    region = region || Object.assign(document.body.appendChild(document.createElement('div')), { className: 'toast-region', role: 'status' });
    region.setAttribute('aria-live', 'polite');
    const t = document.createElement('div');
    t.className = `toast ${tone ? 'toast--' + tone : ''}`;
    t.innerHTML = `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${tone === 'danger' ? '<circle cx="12" cy="12" r="9"/><path d="M12 8v5M12 16h.01"/>' : '<path d="M20 6 9 17l-5-5"/>'}</svg>
      <div><div class="toast__title"></div>${desc ? '<div class="toast__desc"></div>' : ''}</div>${action ? `<button class="toast__action">${action}</button>` : ''}<span class="toast__bar" style="animation-duration:${duration}ms"></span>`;
    t.querySelector('.toast__title').textContent = title;
    if (desc) t.querySelector('.toast__desc').textContent = desc;
    region.appendChild(t);
    let left = duration, start = Date.now(), timer;
    const leave = () => { t.classList.add('is-leaving'); t.addEventListener('animationend', () => t.remove(), { once: true }); };
    const run = () => { start = Date.now(); timer = setTimeout(leave, left); };
    t.addEventListener('mouseenter', () => { clearTimeout(timer); left -= Date.now() - start; });
    t.addEventListener('mouseleave', run);
    t.querySelector('.toast__action')?.addEventListener('click', leave);
    run();
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-toast]');
    if (!b) return;
    let opt = {}; try { opt = JSON.parse(b.dataset.toast || '{}'); } catch { opt = { title: b.dataset.toast }; }
    toast(opt);
    if (b.hasAttribute('data-close')) return;
  });

  /* ---------- Menu mobile website & sidebar dashboard ---------- */
  $$('[data-menu-toggle]').forEach((b) => b.addEventListener('click', () => {
    const m = $('.mobile-menu'); const open = !m.classList.contains('is-open');
    m.classList.toggle('is-open', open); b.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }));
  const sb = $('.sidebar'), bd = $('.sidebar-backdrop');
  const setSidebar = (open) => { sb?.classList.toggle('is-open', open); bd?.classList.toggle('is-open', open); };
  $$('[data-sidebar-toggle]').forEach((b) => b.addEventListener('click', () => setSidebar(!sb.classList.contains('is-open'))));
  bd?.addEventListener('click', () => setSidebar(false));

  /* ---------- Dropdown: tutup saat klik di luar ---------- */
  document.addEventListener('click', (e) => {
    $$('details.dropdown[open]').forEach((d) => { if (!d.contains(e.target)) d.removeAttribute('open'); });
  });

  /* ---------- Tabs ---------- */
  $$('[data-tabs]').forEach((group) => {
    const tabs = $$('[role="tab"]', group);
    const select = (t) => {
      tabs.forEach((x) => { const on = x === t; x.setAttribute('aria-selected', on); x.tabIndex = on ? 0 : -1; const p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', (e) => { e.preventDefault(); select(t); });
      t.addEventListener('keydown', (e) => {
        const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
        if (d) { const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
      });
    });
  });

  /* ---------- Chip toggle (filter) ---------- */
  $$('[data-chip-group]').forEach((g) => g.addEventListener('click', (e) => {
    const c = e.target.closest('.chip'); if (!c) return;
    if (g.dataset.chipGroup === 'multi') { c.classList.toggle('is-active'); c.setAttribute('aria-pressed', c.classList.contains('is-active')); return; }
    $$('.chip', g).forEach((x) => { x.classList.toggle('is-active', x === c); x.setAttribute('aria-pressed', x === c); });
  }));

  /* ---------- Qty stepper ---------- */
  $$('[data-qty]').forEach((q) => {
    const input = $('input', q); const [minus, plus] = $$('button', q);
    const min = +(input.min || 0), max = +(input.max || 9999);
    const set = (v) => { input.value = Math.max(min, Math.min(max, v)); input.dispatchEvent(new Event('change', { bubbles: true })); };
    minus.addEventListener('click', () => set(+input.value - 1));
    plus.addEventListener('click', () => set(+input.value + 1));
  });

  /* ---------- Salin ---------- */
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    try { await navigator.clipboard.writeText(b.dataset.copy); } catch { /* file:// bisa menolak */ }
    toast({ title: 'Disalin', desc: b.dataset.copy, tone: 'light', duration: 2500 });
  });

  /* ---------- Hitung mundur ---------- */
  $$('[data-countdown]').forEach((el) => {
    const raw = el.dataset.countdown;
    // angka = detik dari sekarang (untuk demo); selain itu = tanggal ISO dari server
    const end = /^\d+$/.test(raw) ? Date.now() + raw * 1000 : new Date(raw).getTime();
    const parts = $$('span', el);
    const tick = () => {
      let s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      const v = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0'));
      parts.forEach((p, i) => (p.textContent = v[i]));
      el.classList.toggle('is-urgent', s < 3600);
      if (s > 0) setTimeout(tick, 1000);
    };
    tick();
  });

  /* ---------- Count-up ---------- */
  const fmt = (n, dec) => n.toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  $$('[data-countup]').forEach((el) => {
    const to = parseFloat(el.dataset.countup), dec = +(el.dataset.decimals || 0);
    const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
    if (reduce) { el.textContent = pre + fmt(to, dec) + suf; return; }
    const from = to * 0.9, t0 = performance.now(), dur = 600;
    const step = (t) => { const p = Math.min(1, (t - t0) / dur); const e = 1 - Math.pow(1 - p, 3); el.textContent = pre + fmt(from + (to - from) * e, dec) + suf; if (p < 1) requestAnimationFrame(step); };
    requestAnimationFrame(step);
  });

  /* ---------- Sandi ---------- */
  $$('[data-password-toggle]').forEach((b) => b.addEventListener('click', () => {
    const i = b.closest('.input-group').querySelector('input');
    i.type = i.type === 'password' ? 'text' : 'password';
    b.setAttribute('aria-label', i.type === 'password' ? 'Tampilkan sandi' : 'Sembunyikan sandi');
  }));

  /* ---------- Tombol memuat (demo) ---------- */
  $$('[data-loading]').forEach((b) => b.addEventListener('click', (e) => {
    if (b.tagName === 'A' || b.type === 'submit') e.preventDefault();
    const html = b.innerHTML, w = b.offsetWidth;
    b.style.width = w + 'px'; b.classList.add('is-loading'); b.setAttribute('aria-busy', 'true');
    b.innerHTML = '<span class="spinner"></span><span class="btn__label">Memproses…</span>';
    setTimeout(() => {
      b.classList.remove('is-loading'); b.classList.add('is-success'); b.removeAttribute('aria-busy');
      b.innerHTML = '<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span>' + (b.dataset.loading || 'Tersimpan') + '</span>';
      setTimeout(() => {
        if (b.dataset.href) { location.href = b.dataset.href; return; }
        b.classList.remove('is-success'); b.innerHTML = html; b.style.width = '';
      }, 1200);
    }, 900);
  }));

  /* ---------- OTP ---------- */
  $$('[data-otp]').forEach((g) => {
    const ins = $$('input', g);
    ins.forEach((i, k) => {
      i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(-1); if (i.value && ins[k + 1]) ins[k + 1].focus(); });
      i.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !i.value && ins[k - 1]) ins[k - 1].focus(); });
      i.addEventListener('paste', (e) => { const t = (e.clipboardData.getData('text') || '').replace(/\D/g, ''); if (!t) return; e.preventDefault(); ins.forEach((x, j) => (x.value = t[j] || '')); ins[Math.min(t.length, ins.length) - 1].focus(); });
    });
  });

  /* ---------- Kalkulator biaya langganan ---------- */
  $$('[data-calc]').forEach((c) => {
    const r = $('input[type=range]', c), out = $('[data-calc-omzet]', c), fee = $('[data-calc-fee]', c), pct = $('[data-calc-pct]', c);
    const rp = (n) => 'Rp ' + Math.round(n).toLocaleString('id-ID');
    const upd = () => {
      const omzet = +r.value * 1e6;
      const usaha = Math.min(249000 + omzet * 0.003, 749000);
      out.textContent = rp(omzet); fee.textContent = rp(usaha) + ' / bulan';
      pct.textContent = '≈ ' + (usaha / omzet * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '% dari omzet · paket Mulai: ' + rp(Math.min(omzet * 0.01, 99000));
      r.style.background = `linear-gradient(90deg, var(--c-gold) ${(r.value - r.min) / (r.max - r.min) * 100}%, rgba(255,255,255,.2) 0)`;
    };
    r.addEventListener('input', upd); upd();
  });

  /* ---------- Pilih semua ---------- */
  $$('[data-select-all]').forEach((all) => {
    const table = all.closest('table');
    const boxes = () => $$('tbody input[type=checkbox]', table);
    const bar = document.querySelector(all.dataset.selectAll);
    const sync = () => { const n = boxes().filter((b) => b.checked).length; if (bar) { bar.hidden = n === 0; const c = $('[data-selected-count]', bar); if (c) c.textContent = n; } all.checked = n === boxes().length; all.indeterminate = n > 0 && n < boxes().length; };
    all.addEventListener('change', () => { boxes().forEach((b) => (b.checked = all.checked)); sync(); });
    table.addEventListener('change', (e) => { if (e.target !== all && e.target.type === 'checkbox') sync(); });
    sync();
  });

  /* ---------- Filter daftar sederhana ---------- */
  $$('[data-filter-list]').forEach((input) => {
    const list = document.querySelector(input.dataset.filterList);
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      $$('[data-filter-item]', list).forEach((it) => { it.hidden = q && !it.textContent.toLowerCase().includes(q); });
    });
  });

  /* ---------- Command palette ---------- */
  const cmdk = document.getElementById('cmdk');
  if (cmdk) {
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') { e.preventDefault(); cmdk.open ? closeDialog(cmdk) : openDialog('cmdk'); }
    });
    const input = $('input', cmdk);
    const items = () => $$('.cmdk__item', cmdk).filter((i) => !i.hidden);
    let idx = 0;
    const mark = () => items().forEach((it, i) => it.classList.toggle('is-active', i === idx));
    input.addEventListener('input', () => {
      const q = input.value.toLowerCase();
      $$('.cmdk__item', cmdk).forEach((it) => (it.hidden = q && !it.textContent.toLowerCase().includes(q)));
      idx = 0; mark();
    });
    input.addEventListener('keydown', (e) => {
      const n = items().length; if (!n) return;
      if (e.key === 'ArrowDown') { idx = (idx + 1) % n; mark(); e.preventDefault(); }
      if (e.key === 'ArrowUp') { idx = (idx - 1 + n) % n; mark(); e.preventDefault(); }
      if (e.key === 'Enter') { const it = items()[idx]; if (it?.href) location.href = it.href; }
    });
    mark();
  }

  /* ---------- Konfeti ---------- */
  const confetti = () => {
    if (reduce) return;
    const box = document.body.appendChild(Object.assign(document.createElement('div'), { className: 'confetti' }));
    const cs = ['#F2B705', '#FDE68A', '#14213D', '#1F7A4D', '#DCEAFE'];
    for (let i = 0; i < 70; i++) {
      const p = document.createElement('i');
      p.style.cssText = `left:${Math.random() * 100}%;background:${cs[i % 5]};animation-duration:${1.6 + Math.random() * 1.6}s;animation-delay:${Math.random() * .4}s;transform:rotate(${Math.random() * 180}deg)`;
      box.appendChild(p);
    }
    setTimeout(() => box.remove(), 4000);
  };
  if (document.querySelector('[data-confetti]')) setTimeout(confetti, 300);

  /* ---------- Dropzone (visual) ---------- */
  $$('.dropzone').forEach((z) => {
    ['dragenter', 'dragover'].forEach((ev) => z.addEventListener(ev, (e) => { e.preventDefault(); z.classList.add('is-over'); }));
    ['dragleave', 'drop'].forEach((ev) => z.addEventListener(ev, (e) => { e.preventDefault(); z.classList.remove('is-over'); }));
    z.addEventListener('drop', (e) => { const f = e.dataTransfer.files[0]; if (f) toast({ title: 'File diterima', desc: f.name, tone: 'light' }); });
  });

  /* ---------- Form demo: cegah submit sungguhan ---------- */
  $$('form[data-demo]').forEach((f) => f.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!f.checkValidity()) { f.reportValidity(); return; }
    if (f.dataset.demo) location.href = f.dataset.demo; else toast({ title: 'Tersimpan' });
  }));

  window.Prapesan = { toast, openDialog, closeDialog, confetti };
})();
