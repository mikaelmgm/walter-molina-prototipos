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
    var showNow = function () {
      var h = items[Math.max(0, active)] && items[Math.max(0, active)].querySelector('h3');
      if (nowEl && h) nowEl.textContent = h.textContent;
    };
    FX.onScroll(function () {
      var mid = window.innerHeight * (window.innerWidth <= 860 ? 0.7 : 0.56);
      var idx = 0;
      items.forEach(function (it, i) { if (it.getBoundingClientRect().top < mid) idx = i; });
      if (idx === active) return;
      active = idx;
      items.forEach(function (it, i) { it.classList.toggle('is-active', i === idx); });
      shots.forEach(function (im, i) { im.classList.toggle('is-on', i === idx); });
      if (curEl) curEl.textContent = pad2(idx + 1);
      showNow();
    });
    document.addEventListener('langchange', showNow);
  }

  /* ------------------------------------------------ barbero rico: la cuenta
     La cuenta del Manual de Ventas con los mismos clientes: hoy (ticket medio), + un adicional por cliente
     (20/56 del ticket), + un segundo adicional para 4 de cada 10, + productos para 35 de cada 100 (80/56).
     Suma exactamente el doble. Los números van en la moneda de quien la usa, sin símbolo. */
  var calc = document.querySelector('.calc');
  if (calc) {
    var inC = calc.querySelector('[data-calc="clients"]');
    var inT = calc.querySelector('[data-calc="ticket"]');
    var outs = {};
    [].forEach.call(document.querySelectorAll('[data-calc-out]'), function (el) { outs[el.getAttribute('data-calc-out')] = el; });
    var bars = {};
    [].forEach.call(document.querySelectorAll('[data-calc-bar]'), function (el) { bars[el.getAttribute('data-calc-bar')] = el; });
    var fmt = function (n) {
      return Math.round(n).toLocaleString(FX.lang() === 'pt' ? 'pt-BR' : 'es-AR');
    };
    var run = function () {
      var c = Math.max(1, +inC.value || 0);
      var tk = Math.max(0, +inT.value || 0);
      var base = c * tk;
      var s = { s1: base, s2: base * 76 / 56, s3: base * 84 / 56, s4: base * 2 };
      Object.keys(s).forEach(function (k) {
        if (outs[k]) outs[k].textContent = fmt(s[k]);
        if (bars[k]) bars[k].style.setProperty('--p', (s[k] / s.s4).toFixed(4));
      });
      if (outs.clients) outs.clients.textContent = fmt(c);
      if (outs.year) outs.year.textContent = fmt(base * 12);
    };
    inC.addEventListener('input', run);
    inT.addEventListener('input', run);
    document.addEventListener('langchange', run);
    run();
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
