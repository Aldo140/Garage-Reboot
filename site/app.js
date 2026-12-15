// Garage Reboot: tiny progressive enhancement. The site works without it.
(function () {
  var ev = function (name, params) { if (typeof window.gtag === 'function') window.gtag('event', name, params || {}); };

  // Track every call / text / quote tap (lead intent) with where it happened.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('[data-ev]');
    if (!a) return;
    ev(a.getAttribute('data-ev'), { cta_location: a.getAttribute('data-src') || location.pathname, page_path: location.pathname });
  });

  // Before/after slider
  document.querySelectorAll('[data-ba]').forEach(function (ba) {
    var input = ba.querySelector('input');
    var set = function () { ba.style.setProperty('--pos', input.value + '%'); };
    input.addEventListener('input', set);
    set();
  });

  // Close the phone menu after choosing a link
  document.querySelectorAll('.menu-panel a').forEach(function (a) {
    a.addEventListener('click', function () { var d = a.closest('details'); if (d) d.removeAttribute('open'); });
  });

  // Quote form: submit inline, fall back to normal POST + /thanks redirect.
  document.querySelectorAll('.qform').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      if (!window.fetch || !window.FormData) return;
      e.preventDefault();
      var status = form.querySelector('.qstatus');
      var btn = form.querySelector('button');
      btn.disabled = true;
      status.className = 'qstatus full';
      status.textContent = 'Sending...';
      var data = new FormData(form);
      data.delete('redirect');
      fetch(form.action, { method: 'POST', headers: { Accept: 'application/json' }, body: data })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (!j.success) throw new Error(j.message || 'error');
          ev('generate_lead', { form_location: form.getAttribute('data-src'), service: data.get('Service') || '' });
          setTimeout(function () { window.location.href = '/thanks'; }, 350);
        })
        .catch(function () {
          btn.disabled = false;
          status.className = 'qstatus full err';
          status.innerHTML = 'That did not go through. Please call or text <a href="tel:+15872290648">(587) 229-0648</a>.';
        });
    });
  });
})();

// Home hero: the garage "reboots" from before to after, then the visitor can drag it.
(function () {
  var stage = document.querySelector('[data-reboot]');
  if (stage) {
    var input = stage.querySelector('input');
    var set = function (v) { stage.style.setProperty('--pos', v + '%'); };
    var raf = 0;
    var play = function (from, to, ms, done) {
      var t0 = performance.now();
      var step = function (t) {
        var k = Math.min(1, (t - t0) / ms);
        var e = 1 - Math.pow(1 - k, 4);
        var v = from + (to - from) * e;
        input.value = v; set(v);
        if (k < 1) raf = requestAnimationFrame(step); else if (done) done();
      };
      raf = requestAnimationFrame(step);
    };
    input.addEventListener('input', function () { cancelAnimationFrame(raf); stage.classList.add('used'); set(input.value); });
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { input.value = 50; set(50); stage.classList.add('ready'); }
    else setTimeout(function () { play(100, 34, 1700, function () { stage.classList.add('ready'); }); }, 900);
  }

  // Sticky call/text bar appears once the hero buttons scroll away.
  var ctas = document.querySelector('.hh-ctas');
  if (ctas && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { document.body.classList.toggle('abar-on', !es[0].isIntersecting && es[0].boundingClientRect.top < 0); }).observe(ctas);
  } else document.body.classList.add('abar-on');

  // Reveal sections on scroll.
  var rv = document.querySelectorAll('.rv');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }); }, { rootMargin: '0px 0px -8% 0px' });
    rv.forEach(function (el) { io.observe(el); });
  } else rv.forEach(function (el) { el.classList.add('in'); });
})();
