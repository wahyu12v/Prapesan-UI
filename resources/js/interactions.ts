// Interaksi umum yang dipicu atribut data-* di markup.
//   data-open="id" / data-close     buka/tutup <dialog>
//   data-toast='{"title","desc","tone"}'
//   data-menu-toggle, data-sidebar-toggle, data-tabs, data-chip-group, data-qty, data-copy
//   data-countdown, data-countup (+ data-prefix/suffix/decimals), data-password-toggle
//   data-loading (+ data-post, data-href), data-otp, data-calc, data-select-all
//   data-confetti, data-confetti-click, form[data-demo], form[data-reveal-next], Ctrl/⌘ + K
import { $, $$, bump, closeDialog, confetti, lockScroll, openDialog, reduced, rp, toast, type ToastOpt } from './lib/ui';
import { send, type Reply } from './lib/http';
import { refresh } from './lib/live';
import { go } from './lib/visit';
import { fail } from './features/actions';

/** Listener yang didelegasikan dari document: cukup dipasang sekali. */
function bindDocument() {
    document.addEventListener('click', async (e) => {
      const target = e.target as HTMLElement;
      const o = target.closest<HTMLElement>('[data-open]');
      if (o) { e.preventDefault(); openDialog(o.dataset.open!); }
      const c = target.closest<HTMLElement>('[data-close]');
      if (c) { e.preventDefault(); closeDialog(c.closest('dialog')); }
      if (target.tagName === 'DIALOG') closeDialog(target as HTMLDialogElement); // klik backdrop

      const tb = target.closest<HTMLElement>('[data-toast]');
      if (tb) {
        let opt: ToastOpt = {};
        try { opt = JSON.parse(tb.dataset.toast || '{}'); } catch { opt = { title: tb.dataset.toast }; }
        toast(opt);
      }
      $$<HTMLDetailsElement>('details.dropdown[open]').forEach((d) => { if (!d.contains(target)) d.removeAttribute('open'); });
      if (target.closest('[data-confetti-click]')) confetti();
      if (target.closest('.mobile-menu a')) {
        $('.mobile-menu')?.classList.remove('is-open');
        $('[data-menu-toggle]')?.setAttribute('aria-expanded', 'false');
        lockScroll(false);
      }
      const cp = target.closest<HTMLElement>('[data-copy]');
      if (cp) {
        try { await navigator.clipboard.writeText(cp.dataset.copy!); } catch { /* izin clipboard bisa ditolak */ }
        toast({ title: 'Disalin', desc: cp.dataset.copy, tone: 'light', duration: 2500 });
      }
    });

    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        const cmdk = document.getElementById('cmdk') as HTMLDialogElement | null;
        if (!cmdk) return;
        e.preventDefault();
        if (cmdk.open) closeDialog(cmdk); else openDialog(cmdk);
      }
    });

    document.addEventListener('submit', (e) => {
      const f = e.target as HTMLFormElement;
      if (f.hasAttribute('data-reveal-next')) {
        e.preventDefault();
        (f.nextElementSibling as HTMLElement | null)?.removeAttribute('hidden');
        return;
      }
      if (!f.hasAttribute('data-demo')) return;
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      if (f.dataset.demo) location.assign(f.dataset.demo); else toast({ title: 'Tersimpan' });
    });

}

/** Halaman harga: tukar tampilan harga paket dan kalkulator antara bulanan dan tahunan. */
function setBilling(yearly: boolean) {
    $$('[data-price-monthly]').forEach((el) => { el.textContent = (yearly ? el.dataset.priceYearly : el.dataset.priceMonthly)!; });
    $$('[data-yearly-only]').forEach((el) => { el.hidden = !yearly; });
    $$('[data-calc]').forEach((c) => { c.toggleAttribute('data-yearly', yearly); c.dispatchEvent(new Event('prapesan:billing')); });
}

/** Pengikatan per elemen. Dijalankan lagi untuk bagian halaman yang baru ditukar isinya. */
function bindWithin(root: ParentNode) {
    $$<HTMLDialogElement>('dialog', root).forEach((d) => d.addEventListener('cancel', (e) => { e.preventDefault(); closeDialog(d); }));

    // Tabs
    $$('[data-tabs]', root).forEach((group) => {
      const tabs = $$('[role="tab"]', group);
      const select = (t: HTMLElement) => {
        tabs.forEach((x) => {
          const sel = x === t;
          x.setAttribute('aria-selected', String(sel));
          x.tabIndex = sel ? 0 : -1;
          const p = document.getElementById(x.getAttribute('aria-controls') || '');
          if (p) p.hidden = !sel;
        });
        if (group.hasAttribute('data-billing')) setBilling(t.dataset.value === 'yearly');
      };
      tabs.forEach((t, i) => {
        t.addEventListener('click', (e) => { e.preventDefault(); select(t); });
        t.addEventListener('keydown', (e) => {
          const upright = t.parentElement!.getAttribute('aria-orientation') === 'vertical';
          const d = e.key === (upright ? 'ArrowDown' : 'ArrowRight') ? 1 : e.key === (upright ? 'ArrowUp' : 'ArrowLeft') ? -1 : 0;
          if (d) { e.preventDefault(); const n = tabs[(i + d + tabs.length) % tabs.length]; n.focus(); select(n); }
        });
      });
    });

    // Chip filter
    $$('[data-chip-group]', root).forEach((g) => g.addEventListener('click', (e) => {
      const c = (e.target as HTMLElement).closest('.chip');
      if (!c) return;
      if (g.dataset.chipGroup === 'multi') { c.classList.toggle('is-active'); c.setAttribute('aria-pressed', String(c.classList.contains('is-active'))); return; }
      $$('.chip', g).forEach((x) => { x.classList.toggle('is-active', x === c); x.setAttribute('aria-pressed', String(x === c)); });
    }));

    // Stepper jumlah
    $$('[data-qty]', root).forEach((q) => {
      const input = $<HTMLInputElement>('input', q)!;
      const [minus, plus] = $$('button', q);
      const min = +(input.min || 0), max = +(input.max || 9999);
      const set = (v: number) => {
        const next = String(Math.max(min, Math.min(max, v)));
        if (next !== input.value) bump(input);
        input.value = next;
        input.dispatchEvent(new Event('change', { bubbles: true }));
      };
      minus?.addEventListener('click', () => set(+input.value - 1));
      plus?.addEventListener('click', () => set(+input.value + 1));
    });

    // Hitung mundur
    $$('[data-countdown]', root).forEach((el) => {
      const raw = el.dataset.countdown!;
      const end = /^\d+$/.test(raw) ? Date.now() + +raw * 1000 : new Date(raw).getTime();
      const parts = $$('span', el);
      const tick = () => {
        const s = Math.max(0, Math.floor((end - Date.now()) / 1000));
        const v = [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map((n) => String(n).padStart(2, '0'));
        parts.forEach((p, i) => (p.textContent = v[i]));
        el.classList.toggle('is-urgent', s < 3600);
        if (s > 0 && el.isConnected) setTimeout(tick, 1000);
      };
      tick();
    });

    // Angka naik
    const fmt = (n: number, dec: number) => n.toLocaleString('id-ID', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    $$('[data-countup]', root).forEach((el) => {
      const to = parseFloat(el.dataset.countup!), dec = +(el.dataset.decimals || 0);
      const pre = el.dataset.prefix || '', suf = el.dataset.suffix || '';
      if (reduced()) { el.textContent = pre + fmt(to, dec) + suf; return; }
      if (document.documentElement.classList.contains('mo')) return; // dianimasikan oleh lapisan gerak
      const from = to * 0.9, t0 = performance.now(), dur = 600;
      const step = (t: number) => {
        const p = Math.min(1, (t - t0) / dur), k = 1 - Math.pow(1 - p, 3);
        el.textContent = pre + fmt(from + (to - from) * k, dec) + suf;
        if (p < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });

    // Sandi
    $$('[data-password-toggle]', root).forEach((b) => b.addEventListener('click', () => {
      const i = b.closest('.input-group')!.querySelector('input')!;
      i.type = i.type === 'password' ? 'text' : 'password';
      b.setAttribute('aria-label', i.type === 'password' ? 'Tampilkan sandi' : 'Sembunyikan sandi');
    }));

    // Tombol memuat → berhasil (demo)
    $$<HTMLButtonElement>('[data-loading]', root).forEach((b) => b.addEventListener('click', (e) => {
      if (b.tagName === 'A' || b.type === 'submit') e.preventDefault();
      if (b.classList.contains('is-loading')) return;
      const html = b.innerHTML, w = b.offsetWidth;
      b.style.width = w + 'px';
      b.classList.add('is-loading');
      b.setAttribute('aria-busy', 'true');
      b.innerHTML = '<span class="spinner"></span><span class="btn__label">Memproses…</span>';
      const reset = () => { b.classList.remove('is-loading', 'is-success'); b.removeAttribute('aria-busy'); b.innerHTML = html; b.style.width = ''; };
      const done = (reply: Reply) => {
        b.classList.remove('is-loading');
        b.classList.add('is-success');
        b.removeAttribute('aria-busy');
        b.innerHTML = '<svg class="ic ic-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg><span></span>';
        b.querySelector('span')!.textContent = b.dataset.loading || 'Tersimpan';
        const next = reply.redirect || b.dataset.href;
        setTimeout(() => {
          if (reply.title) toast(reply);
          if (next) location.assign(next); else if (b.dataset.post) refresh(); else reset();
        }, 900);
      };
      // Dengan data-post tombol mengirim ke server; tanpa itu hanya contoh tampilan
      if (b.dataset.post) send('POST', b.dataset.post).then(done).catch((error: Error) => { reset(); fail(error); });
      else setTimeout(() => done({}), 900);
    }));

    // OTP
    $$('[data-otp]', root).forEach((g) => {
      const ins = $$<HTMLInputElement>('input', g);
      ins.forEach((i, k) => {
        i.addEventListener('input', () => { i.value = i.value.replace(/\D/g, '').slice(-1); if (i.value && ins[k + 1]) ins[k + 1].focus(); });
        i.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && !i.value && ins[k - 1]) ins[k - 1].focus(); });
        i.addEventListener('paste', (e) => {
          const t = (e.clipboardData?.getData('text') || '').replace(/\D/g, '');
          if (!t) return;
          e.preventDefault();
          ins.forEach((x, j) => (x.value = t[j] || ''));
          ins[Math.min(t.length, ins.length) - 1].focus();
        });
      });
    });

    // Kalkulator biaya langganan
    $$('[data-calc]', root).forEach((c) => {
      const r = $<HTMLInputElement>('input[type=range]', c)!;
      const out = $('[data-calc-omzet]', c)!, fee = $('[data-calc-fee]', c)!, pct = $('[data-calc-pct]', c)!;
      const upd = () => {
        const omzet = +r.value * 1e6;
        // Bayar tahunan: biaya tetap 10 bulan untuk 12 bulan, jadi hemat 2/12 biaya tetap tiap bulan
        const saving = c.hasAttribute('data-yearly') ? (249000 * 2) / 12 : 0;
        const usaha = Math.min(249000 + omzet * 0.003, 749000) - saving;
        out.textContent = rp(omzet);
        fee.textContent = rp(usaha) + ' / bulan';
        pct.textContent = '≈ ' + ((usaha / omzet) * 100).toLocaleString('id-ID', { maximumFractionDigits: 1 }) + '% dari omzet · paket Mulai: ' + rp(Math.min(omzet * 0.01, 99000));
        r.style.background = `linear-gradient(90deg, #fff ${((+r.value - +r.min) / (+r.max - +r.min)) * 100}%, rgba(255,255,255,.2) 0)`;
      };
      r.addEventListener('input', upd);
      c.addEventListener('prapesan:billing', upd);
      upd();
    });

    // Pilih semua baris
    $$<HTMLInputElement>('[data-select-all]', root).forEach((all) => {
      const table = all.closest('table')!;
      const boxes = () => $$<HTMLInputElement>('tbody input[type=checkbox]', table);
      const bar = document.querySelector<HTMLElement>(all.dataset.selectAll!);
      const sync = () => {
        const n = boxes().filter((b) => b.checked).length;
        if (bar) { bar.hidden = n === 0; const c = $('[data-selected-count]', bar); if (c) c.textContent = String(n); }
        all.checked = n === boxes().length;
        all.indeterminate = n > 0 && n < boxes().length;
      };
      all.addEventListener('change', () => { boxes().forEach((b) => (b.checked = all.checked)); sync(); });
      table.addEventListener('change', (e) => { const t = e.target as HTMLInputElement; if (t !== all && t.type === 'checkbox') sync(); });
      sync();
    });

    // Filter teks sederhana
    $$<HTMLInputElement>('[data-filter-list]', root).forEach((input) => {
      const list = document.querySelector(input.dataset.filterList!);
      if (!list) return;
      input.addEventListener('input', () => {
        const q = input.value.trim().toLowerCase();
        $$('[data-filter-item]', list).forEach((it) => { it.hidden = !!q && !it.textContent!.toLowerCase().includes(q); });
      });
    });

    // Dropzone (visual)
    $$('.dropzone', root).forEach((z) => {
      ['dragenter', 'dragover'].forEach((ev) => z.addEventListener(ev, (e) => { e.preventDefault(); z.classList.add('is-over'); }));
      ['dragleave', 'drop'].forEach((ev) => z.addEventListener(ev, (e) => { e.preventDefault(); z.classList.remove('is-over'); }));
      z.addEventListener('drop', (e) => { const f = (e as DragEvent).dataTransfer?.files[0]; if (f) toast({ title: 'File diterima', desc: f.name, tone: 'light' }); });
    });

}

/** Pencarian cepat: hasil datang dari server, aksi cepat disaring di tempat. */
function commandPalette(cmdk: HTMLDialogElement) {
  const input = $<HTMLInputElement>('input', cmdk)!;
  const results = $('[data-cmdk-results]', cmdk)!;
  const items = () => $$<HTMLAnchorElement>('.cmdk__item', cmdk).filter((i) => !i.hidden);
  let idx = 0, timer: ReturnType<typeof setTimeout>, latest = 0;
  const mark = () => items().forEach((it, i) => it.classList.toggle('is-active', i === idx));
  const search = async () => {
    const ticket = ++latest;
    const res = await fetch(`${cmdk.dataset.searchUrl}?q=${encodeURIComponent(input.value.trim())}`, { headers: { Accept: 'text/html' } }).catch(() => null);
    if (ticket !== latest || !res?.ok) return;
    results.innerHTML = await res.text();
    idx = 0;
    mark();
  };
  input.addEventListener('focus', () => { if (!results.childElementCount) search(); });
  input.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    $$('[data-static]', cmdk).forEach((it) => (it.hidden = !!q && !it.textContent!.toLowerCase().includes(q)));
    clearTimeout(timer);
    timer = setTimeout(search, 180);
  });
  input.addEventListener('keydown', (e) => {
    const n = items().length;
    if (!n) return;
    if (e.key === 'ArrowDown') { idx = (idx + 1) % n; mark(); e.preventDefault(); }
    if (e.key === 'ArrowUp') { idx = (idx - 1 + n) % n; mark(); e.preventDefault(); }
    if (e.key === 'Enter') location.assign(items()[idx].href);
  });
}

/** Layar pendek: gulir daftar menu sidebar sampai menu yang sedang dibuka terlihat. */
function showActiveNav() {
  const nav = $('.sidebar__nav'), item = nav && $('[aria-current="page"]', nav);
  if (!nav || !item) return;
  const hidden = item.getBoundingClientRect().bottom - nav.getBoundingClientRect().bottom + 32;
  if (hidden > 0) nav.scrollTop += hidden;
}

/** Garis kemajuan saat halaman lain sedang dimuat, dari mana pun asalnya: tautan, formulir, atau skrip. */
function navProgress() {
  const nav = (window as unknown as { navigation?: EventTarget }).navigation;
  if (!nav) return;
  const bar = document.body.appendChild(document.createElement('span'));
  bar.className = 'nav-progress';
  bar.setAttribute('aria-hidden', 'true');
  let timer: ReturnType<typeof setTimeout>;
  const stop = () => { clearTimeout(timer); bar.classList.remove('is-on'); };
  nav.addEventListener('navigate', (e) => {
    const event = e as Event & { hashChange: boolean; downloadRequest: string | null; destination: { sameDocument: boolean } };
    if (event.hashChange || event.downloadRequest !== null || event.destination.sameDocument) return;
    bar.classList.add('is-on');
    clearTimeout(timer);
    timer = setTimeout(stop, 8000); // unduhan file tidak pernah berpindah halaman
  });
  nav.addEventListener('navigateerror', stop);
  window.addEventListener('pageshow', stop);
}

export function startInteractions() {
  navProgress();
  bindDocument();
  bindWithin(document);
  document.addEventListener('change', (e) => {
    const select = (e.target as Element).closest<HTMLSelectElement>('select[data-go]');
    if (select) go(select.value);
  });
  document.addEventListener('prapesan:swap', (e) => {
    const part = (e as CustomEvent<HTMLElement>).detail;
    bindWithin(part);
    if (part.dataset.part === 'sidebar') showActiveNav();
  });

    // Menu HP & sidebar dashboard
    $$('[data-menu-toggle]').forEach((b) => b.addEventListener('click', () => {
      const m = $('.mobile-menu')!;
      const open = !m.classList.contains('is-open');
      m.classList.toggle('is-open', open);
      b.setAttribute('aria-expanded', String(open));
      lockScroll(open);
    }));
    const sb = $('.sidebar'), bd = $('.sidebar-backdrop');
    showActiveNav();
    const setSidebar = (open: boolean) => {
      [sb, bd].forEach((el) => el?.classList.toggle('is-open', open));
      $$('[data-sidebar-toggle]').forEach((b) => b.setAttribute('aria-expanded', String(open)));
      lockScroll(open);
      if (open) showActiveNav();
    };
    // Didelegasikan: isi bilah bawah bisa ditukar dari server
    document.addEventListener('click', (e) => { if ((e.target as Element).closest('[data-sidebar-toggle]')) setSidebar(!sb?.classList.contains('is-open')); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && sb?.classList.contains('is-open')) setSidebar(false); });
    bd?.addEventListener('click', () => setSidebar(false));
    document.addEventListener('prapesan:visit', () => { if (sb?.classList.contains('is-open')) setSidebar(false); });

  const cmdk = document.getElementById('cmdk') as HTMLDialogElement | null;
  if (cmdk) commandPalette(cmdk);
    // Header situs: bayangan setelah mulai scroll
    const header = $('.site-header');
    if (header) {
      const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    // Konfeti saat halaman dibuka
    if ($('[data-confetti]')) setTimeout(confetti, 300);

}
