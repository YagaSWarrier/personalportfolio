/* =========================================================
   Gayathri S Warrier — Portfolio scripts
   Entrance · scroll reveals · text effects · tabs · pointer FX · form
   ========================================================= */
(function () {
  'use strict';

  const FORM_EMAIL = 'gayathrisoman060402@gmail.com';
  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp = (v, min, max) => Math.min(Math.max(v, min), max);

  /* ---------- Footer year ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- Entrance: start once fonts are ready (max 600ms wait) ---------- */
  const go = () => requestAnimationFrame(() => root.classList.add('ready'));
  if (document.fonts && document.fonts.ready) {
    Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 600))]).then(go);
  } else { go(); }

  /* ---------- Text scramble (decode effect for mono labels) ---------- */
  const GLYPHS = '0123456789ABCDEF/_<>#%+=';
  const scramble = (el) => {
    const final = el.textContent;
    if (reduceMotion) return;
    const len = final.length;
    const start = performance.now();
    const duration = 900;
    const tick = (now) => {
      const p = Math.min((now - start) / duration, 1);
      const revealed = Math.floor(p * len);
      let out = final.slice(0, revealed);
      for (let i = revealed; i < len; i++) {
        out += final[i] === ' ' ? ' ' : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      el.textContent = out;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = final;
    };
    requestAnimationFrame(tick);
  };

  /* ---------- Rotating focus line (typewriter) ---------- */
  const rotator = document.querySelector('.rotator');
  if (rotator && !reduceMotion) {
    const words = rotator.dataset.words.split('|');
    let w = 0, c = words[0].length, deleting = false;
    const type = () => {
      const word = words[w];
      if (!deleting) {
        c++;
        rotator.textContent = word.slice(0, c);
        if (c >= word.length) { deleting = true; return setTimeout(type, 2000); }
        return setTimeout(type, 70);
      }
      c--;
      rotator.textContent = word.slice(0, c);
      if (c <= 0) { deleting = false; w = (w + 1) % words.length; return setTimeout(type, 300); }
      return setTimeout(type, 35);
    };
    setTimeout(() => { deleting = true; type(); }, 3200);
  }

  /* ---------- Ticker: duplicate for a seamless loop ---------- */
  document.querySelectorAll('.ticker-track').forEach((track) => {
    const g = track.querySelector('.ticker-group');
    if (g) track.appendChild(g.cloneNode(true));
  });

  /* ---------- Compliance heatmap: 19 monthly cycles ---------- */
  const heatmap = document.querySelector('.heatmap');
  const heatCells = [];
  if (heatmap) {
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    for (let i = 0; i < 20; i++) {
      const s = document.createElement('span');
      if (i < 19) {
        s.title = months[i % 12] + ' ' + (2024 + Math.floor(i / 12)) + ' — GSTR-1 & 3B filed';
        heatCells.push(s);
      } else {
        s.className = 'blank';
      }
      heatmap.appendChild(s);
    }
  }
  const lightHeatmap = () => {
    heatCells.forEach((cell, i) => setTimeout(() => cell.classList.add('on'), reduceMotion ? 0 : 250 + i * 70));
  };

  /* ---------- Reveal on scroll (with sibling stagger) ---------- */
  const reveals = document.querySelectorAll('.reveal');
  reveals.forEach((el) => {
    const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
    const i = siblings.indexOf(el);
    if (i > 0) el.style.setProperty('--d', Math.min(i * 0.08, 0.48) + 's');
  });
  document.querySelectorAll('.ledger tbody tr').forEach((tr, i) => tr.style.setProperty('--ri', i));

  const onVisible = (el) => {
    el.classList.add('is-visible');
    el.querySelectorAll('[data-scramble]').forEach(scramble);
    if (el.classList.contains('cycles')) lightHeatmap();
  };

  if ('IntersectionObserver' in window && !reduceMotion) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { onVisible(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -50px 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach(onVisible);
  }

  /* ---------- Animated counters ---------- */
  const counters = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.dataset.count, 10);
    if (reduceMotion) { el.textContent = target; return; }
    const duration = 1800;
    const start = performance.now();
    const step = (now) => {
      const p = Math.min((now - start) / duration, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 4)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { animateCount(entry.target); co.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach((c) => co.observe(c));
  } else {
    counters.forEach((c) => { c.textContent = c.dataset.count; });
  }

  /* ---------- Mobile menu ---------- */
  const header = document.querySelector('.site-header');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    header.classList.toggle('menu-open', open);
    if (open) header.classList.remove('hide');
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setMenu(false); });
  document.addEventListener('click', (e) => {
    if (header.classList.contains('menu-open') && !header.contains(e.target)) setMenu(false);
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1024) setMenu(false); });

  /* ---------- Sliding nav indicator ---------- */
  const navAnchors = [...document.querySelectorAll('.nav-links > li > a[href^="#"]')];
  const indicator = document.querySelector('.nav-indicator');
  let activeLink = null;
  const moveIndicator = (a) => {
    if (!indicator) return;
    if (!a || window.innerWidth <= 1024) { indicator.classList.remove('on'); return; }
    const pill = indicator.parentElement.getBoundingClientRect();
    const r = a.getBoundingClientRect();
    indicator.style.left = (r.left - pill.left) + 'px';
    indicator.style.width = r.width + 'px';
    indicator.classList.add('on');
  };
  navAnchors.forEach((a) => a.addEventListener('mouseenter', () => moveIndicator(a)));
  if (links) links.addEventListener('mouseleave', () => moveIndicator(activeLink));

  /* ---------- Scroll-driven effects ---------- */
  const toTop = document.getElementById('toTop');
  const progress = document.querySelector('.scroll-progress');
  const sectionMap = navAnchors
    .map((a) => ({ a, el: document.querySelector(a.getAttribute('href')) }))
    .filter((x) => x.el);
  let lastY = window.scrollY;
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    const sp = max > 0 ? clamp(y / max, 0, 1) : 0;

    header.classList.toggle('scrolled', y > 20);
    if (!header.classList.contains('menu-open') && Math.abs(y - lastY) > 4) {
      header.classList.toggle('hide', y > lastY && y > vh * 0.7);
    }
    lastY = y;

    if (progress) progress.style.setProperty('--sp', sp.toFixed(4));
    if (toTop) { toTop.classList.toggle('show', y > 700); toTop.style.setProperty('--sp', sp.toFixed(4)); }

    const mark = vh * 0.35;
    let current = null;
    sectionMap.forEach(({ a, el }) => {
      const r = el.getBoundingClientRect();
      if (r.top <= mark && r.bottom > mark) current = a;
    });
    if (current !== activeLink) {
      activeLink = current;
      navAnchors.forEach((a) => a.classList.toggle('active', a === current));
      if (!links.matches(':hover')) moveIndicator(activeLink);
    }
    ticking = false;
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => { onScroll(); moveIndicator(activeLink); positionGlider(); }, { passive: true });
  update();
  if (toTop) toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));

  /* ---------- Experience tabs ---------- */
  const tabs = [...document.querySelectorAll('.exp-tab')];
  const glider = document.querySelector('.exp-glider');
  function positionGlider() {
    const active = tabs.find((t) => t.classList.contains('active'));
    if (!glider || !active) return;
    glider.style.transform = `translateY(${active.offsetTop}px)`;
    glider.style.height = active.offsetHeight + 'px';
  }
  const selectTab = (tab, focus) => {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle('active', on);
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
      const panel = document.getElementById(t.getAttribute('aria-controls'));
      if (panel) panel.classList.toggle('active', on);
    });
    if (focus) tab.focus();
    positionGlider();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') n = tabs[(i + 1) % tabs.length];
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') n = tabs[(i - 1 + tabs.length) % tabs.length];
      if (e.key === 'Home') n = tabs[0];
      if (e.key === 'End') n = tabs[tabs.length - 1];
      if (n) { e.preventDefault(); selectTab(n, true); }
    });
  });
  positionGlider();
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(positionGlider);

  /* ---------- Pointer-only effects ---------- */
  if (finePointer && !reduceMotion) {
    /* Ambient cursor aura */
    const aura = document.querySelector('.cursor-aura');
    if (aura) {
      root.classList.add('has-aura');
      let mx = innerWidth / 2, my = innerHeight / 2, ax = mx, ay = my;
      window.addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
      const loop = () => {
        ax = lerp(ax, mx, 0.08); ay = lerp(ay, my, 0.08);
        aura.style.transform = `translate3d(${ax.toFixed(1)}px, ${ay.toFixed(1)}px, 0)`;
        requestAnimationFrame(loop);
      };
      loop();
    }

    /* Card spotlight + border glow follow the cursor */
    document.querySelectorAll('.card').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        el.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        el.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });

    /* Hero grid lights up around the cursor */
    const hero = document.querySelector('.hero');
    const spot = document.querySelector('.grid-spot');
    if (hero && spot) {
      hero.addEventListener('mousemove', (e) => {
        const r = hero.getBoundingClientRect();
        spot.style.setProperty('--gx', (e.clientX - r.left) + 'px');
        spot.style.setProperty('--gy', (e.clientY - r.top) + 'px');
      });
      hero.addEventListener('mouseleave', () => { spot.style.setProperty('--gx', '-999px'); });
    }

    /* 3D tilt */
    document.querySelectorAll('[data-tilt]').forEach((el) => {
      const max = 7;
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        el.style.transition = 'transform .15s ease-out, border-color .5s, box-shadow .5s';
        el.style.transform = `perspective(900px) rotateX(${(-py * max).toFixed(2)}deg) rotateY(${(px * max).toFixed(2)}deg) translateZ(0)`;
      });
      el.addEventListener('mouseleave', () => {
        el.style.transition = 'transform .8s cubic-bezier(.16,1,.3,1), border-color .5s, box-shadow .5s';
        el.style.transform = '';
      });
    });

    /* Magnetic buttons */
    document.querySelectorAll('.magnetic').forEach((el) => {
      el.addEventListener('mousemove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.25;
        const y = (e.clientY - r.top - r.height / 2) * 0.3;
        el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
      });
      el.addEventListener('mouseleave', () => {
        el.animate([{ translate: el.style.translate || '0 0' }, { translate: '0 0' }], { duration: 600, easing: 'cubic-bezier(.16,1,.3,1)' });
        el.style.translate = '0 0';
      });
    });
  }

  /* ---------- Contact form (FormSubmit AJAX) ---------- */
  const form = document.getElementById('contactForm');
  if (!form) return;

  const successBox = document.getElementById('formSuccess');
  const statusBox = document.getElementById('formStatus');
  const submitBtn = document.getElementById('submitBtn');
  const sendAnother = document.getElementById('sendAnother');

  const fields = {
    name: {
      input: document.getElementById('f-name'),
      error: document.getElementById('err-name'),
      validate: (v) => {
        if (!v) return 'Please enter your name.';
        if (v.length < 2) return 'Name should be at least 2 characters.';
        return '';
      }
    },
    email: {
      input: document.getElementById('f-email'),
      error: document.getElementById('err-email'),
      validate: (v) => {
        if (!v) return 'Please enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) return 'Please enter a valid email address.';
        return '';
      }
    },
    phone: {
      input: document.getElementById('f-phone'),
      error: document.getElementById('err-phone'),
      validate: (v) => {
        if (!v) return 'Please enter your phone number.';
        if (!/^[+\d][\d\s\-()]*$/.test(v)) return 'Use digits only (spaces, +, - and brackets are fine).';
        const digits = v.replace(/\D/g, '');
        if (digits.length < 10 || digits.length > 15) return 'Please enter a valid phone number (10–15 digits).';
        return '';
      }
    }
  };

  const check = (key, showValid = true) => {
    const f = fields[key];
    const msg = f.validate(f.input.value.trim());
    const wrap = f.input.closest('.field');
    f.error.textContent = msg;
    wrap.classList.toggle('invalid', !!msg);
    wrap.classList.toggle('valid', !msg && showValid);
    f.input.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (msg) f.input.setAttribute('aria-describedby', f.error.id);
    else f.input.removeAttribute('aria-describedby');
    return !msg;
  };

  Object.keys(fields).forEach((key) => {
    const input = fields[key].input;
    input.addEventListener('blur', () => { if (input.value.trim()) check(key); });
    input.addEventListener('input', () => {
      if (input.closest('.field').classList.contains('invalid')) check(key);
    });
  });

  const showError = (html) => {
    statusBox.className = 'form-status';
    void statusBox.offsetWidth; // restart shake animation
    statusBox.className = 'form-status error';
    statusBox.innerHTML = '<svg class="ic"><use href="#i-alert"/></svg><span>' + html + '</span>';
  };
  const clearStatus = () => { statusBox.className = 'form-status'; statusBox.innerHTML = ''; };

  const setLoading = (on) => {
    submitBtn.classList.toggle('loading', on);
    submitBtn.disabled = on;
    submitBtn.querySelector('.btn-label').textContent = on ? 'Sending…' : 'Send enquiry';
  };

  const showSuccess = () => {
    form.hidden = true;
    successBox.hidden = false;
    successBox.setAttribute('tabindex', '-1');
    successBox.focus({ preventScroll: true });
    successBox.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearStatus();

    const results = Object.keys(fields).map((k) => check(k));
    if (results.includes(false)) {
      const firstInvalid = Object.values(fields).find((f) => f.input.getAttribute('aria-invalid') === 'true');
      if (firstInvalid) firstInvalid.input.focus();
      showError('Please correct the highlighted fields and try again.');
      return;
    }

    // Spam honeypot: silently "succeed"
    if (form.querySelector('[name="_honey"]').value) { showSuccess(); return; }

    setLoading(true);
    const data = Object.fromEntries(new FormData(form).entries());
    data._replyto = data.Email;

    try {
      const res = await fetch('https://formsubmit.co/ajax/' + FORM_EMAIL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data)
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && (json.success === true || json.success === 'true')) {
        form.reset();
        form.querySelectorAll('.field').forEach((f) => f.classList.remove('valid', 'invalid'));
        showSuccess();
      } else {
        throw new Error(json.message || 'Submission failed');
      }
    } catch (err) {
      showError('Sorry, your message couldn\'t be sent right now. Please try again, or email <a href="mailto:' +
        FORM_EMAIL + '">' + FORM_EMAIL + '</a> directly.');
    } finally {
      setLoading(false);
    }
  });

  if (sendAnother) {
    sendAnother.addEventListener('click', () => {
      successBox.hidden = true;
      form.hidden = false;
      clearStatus();
      fields.name.input.focus();
    });
  }
})();
