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
