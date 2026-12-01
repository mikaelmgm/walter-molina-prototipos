/*
 * V2 · Estudio — comportamiento propio (después de site.js y wm.js).
 *  - header: fondo al hacer scroll, menú en celular, sección actual
 *  - la sesión: el ítem activo cambia la foto sticky
 *  - resultados: grilla simple; sólo el tirador de cada antes/después se arrastra
 */
(function () {
  'use strict';
  var FX = window.FX;
  if (!FX) return;
  var root = document.documentElement;
  var reduce = FX.reduce;

  function pad2(n) { return (n < 10 ? '0' : '') + n; }

  /* ---------------------------------------------------------------- header */
  var hdr = document.querySelector('.hdr');
  if (hdr) {
    var menuBtn = hdr.querySelector('.menu-btn');
    var nav = hdr.querySelector('.nav');
    var setOpen = function (open) {
      hdr.classList.toggle('is-open', open);
      if (menuBtn) menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    if (menuBtn) menuBtn.addEventListener('click', function () { setOpen(!hdr.classList.contains('is-open')); });
    if (nav) nav.addEventListener('click', function (ev) { if (ev.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && hdr.classList.contains('is-open')) { setOpen(false); if (menuBtn) menuBtn.focus(); }
    });
    document.addEventListener('click', function (ev) {
      if (hdr.classList.contains('is-open') && !hdr.contains(ev.target)) setOpen(false);
    });
    var mq = window.matchMedia('(min-width: 1281px)');
    var onMq = function () { if (mq.matches) setOpen(false); };
    if (mq.addEventListener) mq.addEventListener('change', onMq); else if (mq.addListener) mq.addListener(onMq);

    /* sección actual en el menú: la última cuyo borde superior pasó el 35% de la pantalla */
    var links = [].slice.call(hdr.querySelectorAll('.nav a[href^="#"]:not([data-curso])'));
    var targets = links.map(function (a) { return document.querySelector(a.getAttribute('href')); });
    var lastCur = -2;
    FX.onScroll(function () {
      root.classList.toggle('is-scrolled', window.scrollY > 8);
      var line = window.innerHeight * 0.35;
      var cur = -1;
      targets.forEach(function (t, i) {
        if (!t || !t.offsetParent) return;
        if (t.getBoundingClientRect().top <= line) cur = i;
      });
      if (cur !== lastCur) {
        lastCur = cur;
        links.forEach(function (a, i) { a.classList.toggle('is-current', i === cur); });
      }
    });
  }

  /* ------------------------------------------------------------- la sesión */
  var sess = document.querySelector('.sess');
  if (sess) {
    var items = [].slice.call(sess.querySelectorAll('.item'));
    var shots = [].slice.call(sess.querySelectorAll('.sess__frame > *'));   // <img> o .shot (foto + líneas)
    var curEl = sess.querySelector('.sess__cur');
    var nowEl = sess.querySelector('.sess__now');   // título del paso activo (franja sticky del celular)
    var active = -1;
    // en el celular cada paso lleva su propia foto (copia de la del cuadro sticky), arriba del texto
    var phs = items.map(function (it, i) {
      if (!shots[i]) return null;
      var ph = document.createElement('div');
      ph.className = 'item__ph';
      ph.setAttribute('aria-hidden', 'true');
      var c = shots[i].cloneNode(true);
      c.classList.remove('is-on');
      [].forEach.call(c.querySelectorAll('img'), function (im) { im.loading = 'lazy'; });
      if (c.tagName === 'IMG') c.loading = 'lazy';
      ph.appendChild(c);
      it.insertBefore(ph, it.firstChild);
      return c;
    });
    var showNow = function () {
      var h = items[Math.max(0, active)] && items[Math.max(0, active)].querySelector('h3');
      if (nowEl && h) nowEl.textContent = h.textContent;
    };
    FX.onScroll(function () {
      var mid = window.innerHeight * (window.innerWidth <= 860 ? 0.7 : 0.56);
      var idx = 0;
      items.forEach(function (it, i) { if (it.getBoundingClientRect().top < mid) idx = i; });
      // fotos del celular: las líneas del rostro se dibujan cuando la foto llega a la pantalla (y quedan)
      phs.forEach(function (c) {
        if (c && !c.classList.contains('is-on') && c.getBoundingClientRect().top < window.innerHeight * .8) c.classList.add('is-on');
      });
      if (idx === active) return;
      active = idx;
      items.forEach(function (it, i) { it.classList.toggle('is-active', i === idx); });
      shots.forEach(function (im, i) { im.classList.toggle('is-on', i === idx); });
      if (curEl) curEl.textContent = pad2(idx + 1);
      showNow();
    });
    document.addEventListener('langchange', showNow);
  }

  /* ------------------------------------------------ barbero rico: interacciones
     Sin mostrar nada del método (eso queda para el curso): solo la promesa del doble. */
  var nf = function (n) { return Math.round(n).toLocaleString(FX.lang() === 'pt' ? 'pt-BR' : 'es-AR'); };

  // tu cuenta: hoy vs. el doble
  var rcIn = {};
  [].forEach.call(document.querySelectorAll('[data-rc-in]'), function (el) { rcIn[el.getAttribute('data-rc-in')] = el; });
  if (rcIn.clients && rcIn.ticket) {
    var rcOut = {};
    [].forEach.call(document.querySelectorAll('[data-rc-out]'), function (el) { rcOut[el.getAttribute('data-rc-out')] = el; });
    var rcRun = function () {
      var c = +rcIn.clients.value, t = +rcIn.ticket.value, now = c * t;
      [rcIn.clients, rcIn.ticket].forEach(function (el) {
        el.style.setProperty('--fill', ((el.value - el.min) / (el.max - el.min) * 100).toFixed(1) + '%');
      });
      rcOut.clients.textContent = nf(c);
      rcOut.ticket.textContent = nf(t);
      rcOut.now.textContent = nf(now);
      rcOut.rico.textContent = nf(now * 2);
      rcOut.year.textContent = '+ ' + nf(now * 12);
    };
    rcIn.clients.addEventListener('input', rcRun);
    rcIn.ticket.addEventListener('input', rcRun);
    document.addEventListener('langchange', rcRun);
    rcRun();
  }

  // pestañas de "lo que vas a aprender" (cambian solas hasta que el visitante toca una)
  var tabs = document.querySelector('[data-tabs]');
  if (tabs) {
    var tbtn = [].slice.call(tabs.querySelectorAll('[role="tab"]'));
    var tcur = 0, tauto = null;
    var tshow = function (i, focus) {
      tcur = (i + tbtn.length) % tbtn.length;
      tbtn.forEach(function (b, k) {
        var on = k === tcur;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute('aria-controls')).hidden = !on;
      });
      if (focus) tbtn[tcur].focus();
    };
    var tstop = function () { if (tauto) { clearInterval(tauto); tauto = null; } };
    tbtn.forEach(function (b, k) {
      b.addEventListener('click', function () { tstop(); tshow(k); });
      b.addEventListener('keydown', function (ev) {
        var d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[ev.key];
        if (d) { ev.preventDefault(); tstop(); tshow(tcur + d, true); }
      });
    });
    if (!reduce && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) {
        if (en[0].isIntersecting && !tauto && tauto !== false) tauto = setInterval(function () { tshow(tcur + 1); }, 5000);
        else if (!en[0].isIntersecting && tauto) { clearInterval(tauto); tauto = null; }
      }, { threshold: .4 }).observe(tabs);
      tabs.addEventListener('pointerdown', function () { tstop(); tauto = false; });
    }
  }

  // frases del dolor que se encienden al bajar
  var lines = document.querySelector('[data-lines]');
  if (lines) {
    var ls = [].slice.call(lines.children);
    FX.onScroll(function () {
      var h = window.innerHeight;
      ls.forEach(function (el) { el.classList.toggle('is-lit', el.getBoundingClientRect().top < h * .62); });
    });
  }

  // franja corrida: el texto se repite para que el loop no corte
  [].forEach.call(document.querySelectorAll('[data-marquee]'), function (el) {
    var fill = function () {
      var txt = el.textContent.replace(/\s+/g, ' ').trim();
      el.innerHTML = '';
      for (var i = 0; i < 8; i++) { var s = document.createElement('span'); s.textContent = txt; el.appendChild(s); }
    };
    fill();
    document.addEventListener('langchange', function () { setTimeout(fill, 0); });
  });

  // contador R$ 360.000
  [].forEach.call(document.querySelectorAll('[data-count-to]'), function (el) {
    var to = +el.getAttribute('data-count-to');
    if (reduce || !('IntersectionObserver' in window)) { el.textContent = nf(to); return; }
    el.textContent = '0';
    var io = new IntersectionObserver(function (en) {
      if (!en[0].isIntersecting) return;
      io.disconnect();
      var t0 = performance.now();
      (function step(t) {
        var k = Math.min(1, (t - t0) / 1600);
        el.textContent = nf(to * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(step);
      })(t0);
    }, { threshold: .6 });
    io.observe(el);
    document.addEventListener('langchange', function () { if (el.textContent !== '0') el.textContent = nf(to); });
  });

  // el manual se inclina siguiendo el mouse
  [].forEach.call(document.querySelectorAll('[data-tilt]'), function (box) {
    var img = box.querySelector('img');
    if (!img || reduce) return;
    box.addEventListener('pointermove', function (ev) {
      var r = box.getBoundingClientRect();
      var x = (ev.clientX - r.left) / r.width - .5, y = (ev.clientY - r.top) / r.height - .5;
      img.style.setProperty('--ry', (x * 22).toFixed(1) + 'deg');
      img.style.setProperty('--rx', (-y * 14).toFixed(1) + 'deg');
    });
    box.addEventListener('pointerleave', function () { img.style.removeProperty('--ry'); img.style.removeProperty('--rx'); });
  });

  // ¿es para vos?
  var quiz = document.querySelector('[data-quiz]');
  if (quiz) {
    var ans = {};
    var qres = function () {
      var r = 'wait';
      if (ans.cut === '0') r = 'cut';
      else if (ans.work === '0') r = 'work';
      else if (ans.more === '0') r = 'more';
      else if (ans.cut && ans.work && ans.more) r = 'yes';
      [].forEach.call(quiz.querySelectorAll('[data-res]'), function (el) { el.hidden = el.getAttribute('data-res') !== r; });
    };
    [].forEach.call(quiz.querySelectorAll('[data-q]'), function (q) {
      var bs = [].slice.call(q.querySelectorAll('button'));
      bs.forEach(function (b) {
        b.setAttribute('aria-pressed', 'false');
        b.addEventListener('click', function () {
          bs.forEach(function (o) { o.setAttribute('aria-pressed', o === b ? 'true' : 'false'); });
          ans[q.getAttribute('data-q')] = b.getAttribute('data-a');
          qres();
        });
      });
    });
  }

  // barra de compra: aparece después del hero y se esconde cuando ya hay un botón de compra a la vista
  var sticky = document.querySelector('[data-sticky]');
  if (sticky) {
    var heroEl = document.querySelector('.rc-hero');
    var ctas = [].slice.call(document.querySelectorAll('.rc-offer, .rc-last'));
    FX.onScroll(function () {
      var h = window.innerHeight;
      var past = heroEl && heroEl.getBoundingClientRect().bottom < 0;
      var near = ctas.some(function (el) { var r = el.getBoundingClientRect(); return r.top < h && r.bottom > 0; });
      var on = past && !near;
      sticky.classList.toggle('is-on', on);
      sticky.setAttribute('aria-hidden', on ? 'false' : 'true');
      sticky.querySelector('a').tabIndex = on ? 0 : -1;
    });
  }

  /* ------------------------------------------------ barbero rico: Hotmart
     <a data-hotmart href="https://pay.hotmart.com/...&checkoutMode=2">: en la computadora el pago de Hotmart se abre
     en una ventana encima de la página (lo mismo que hace el botón oficial, sin su jQuery y sin que borre los
     botones si su verificación falla); en el celular, o con Ctrl/⌘-clic, el enlace va directo al pago. */
  if (document.querySelector('a[data-hotmart]')) {
    var pay = null, payFrame = null, payLast = null;
    var closePay = function () {
      if (!pay || pay.hidden) return;
      pay.hidden = true;
      payFrame.src = 'about:blank';
      root.classList.remove('pay-open');
      if (payLast) payLast.focus();
    };
    var openPay = function (url, from) {
      if (!pay) {
        pay = document.createElement('div');
        pay.className = 'pay';
        pay.setAttribute('role', 'dialog');
        pay.setAttribute('aria-modal', 'true');
        pay.setAttribute('aria-label', 'Hotmart');
        pay.innerHTML = '<div class="pay__bg" data-pay-close></div><div class="pay__box">' +
          '<button type="button" class="pay__x" data-pay-close aria-label="×">×</button>' +
          '<iframe class="pay__f" title="Hotmart" allow="payment"></iframe></div>';
        document.body.appendChild(pay);
        payFrame = pay.querySelector('iframe');
        pay.addEventListener('click', function (ev) { if (ev.target.closest('[data-pay-close]')) closePay(); });
        document.addEventListener('keydown', function (ev) { if (ev.key === 'Escape') closePay(); });
      }
      payLast = from;
      payFrame.src = url;
      pay.hidden = false;
      root.classList.add('pay-open');
      pay.querySelector('.pay__x').focus();
    };
    var small = window.matchMedia('(max-width: 700px), (pointer: coarse)');
    document.addEventListener('click', function (ev) {
      var a = ev.target.closest && ev.target.closest('a[data-hotmart]');
      if (!a || small.matches || ev.ctrlKey || ev.metaKey || ev.shiftKey || ev.button) return;
      ev.preventDefault();
      openPay(a.href, a);
    });
  }

  /* resultados: los antes/después van uno debajo del otro (sin fila horizontal);
     el tirador de cada uno lo maneja wm.js */
})();
