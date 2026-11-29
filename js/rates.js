/* Rates page
   - time cards and Choose buttons pre-select a package in the form
   - project rows expand to show what's included (Choose only shows when open)
   - the form opens a ready-to-send email or WhatsApp message naming the package */
(function () {
  var EMAIL = 'keabetsoe.tau@keatau.co.za';
  var WHATSAPP = '27682576952';
  var form = document.querySelector('[data-enq]');
  if (!form) return;
  var err = form.querySelector('[data-enq-err]');
  var via = 'email';

  function choose(val, source) {
    form.querySelectorAll('input[name="package"]').forEach(function (r) { r.checked = (r.value === val); });
    document.querySelectorAll('.is-chosen').forEach(function (c) { c.classList.remove('is-chosen'); });
    var holder = source && source.closest('.k-sq, .k-acc');
    if (holder) holder.classList.add('is-chosen');
    document.getElementById('enquire').scrollIntoView({ behavior: 'smooth', block: 'start' });
    setTimeout(function () { form.elements['name'].focus({ preventScroll: true }); }, 700);
  }

  document.querySelectorAll('[data-choose]').forEach(function (el) {
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      choose(el.getAttribute('data-choose'), el);
    });
    if (el.getAttribute('role') === 'button') {
      el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); choose(el.getAttribute('data-choose'), el); }
      });
    }
  });

  /* project accordion: one open at a time */
  var accs = document.querySelectorAll('.k-acc');
  accs.forEach(function (acc) {
    var head = acc.querySelector('.k-acc-head');
    head.addEventListener('click', function () {
      var open = !acc.classList.contains('is-open');
      accs.forEach(function (a) { a.classList.remove('is-open'); a.querySelector('.k-acc-head').setAttribute('aria-expanded', 'false'); });
      if (open) { acc.classList.add('is-open'); head.setAttribute('aria-expanded', 'true'); }
    });
  });

  form.querySelectorAll('[data-via]').forEach(function (b) {
    b.addEventListener('click', function () { via = b.getAttribute('data-via'); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var picked = form.querySelector('input[name="package"]:checked');
    var ok = picked && f['name'].value.trim() && /\S+@\S+\.\S+/.test(f['email'].value);
    err.hidden = !!ok;
    if (!ok) return;

    var lines = [
      'Package: ' + picked.value,
      'Name: ' + f['name'].value.trim(),
      'Company: ' + (f['company'].value.trim() || 'n/a'),
      'Email: ' + f['email'].value.trim(),
      'Budget: ' + (f['budget'].value || 'Not given'),
      'Timeline: ' + (f['timeline'].value.trim() || 'Not given'),
      '',
      'Brief:',
      f['brief'].value.trim() || '(none yet)'
    ];
    var subject = 'Rate card enquiry: ' + picked.value;

    if (via === 'whatsapp') {
      var text = 'Hi Kea, I found your rates on keatau.co.za.\n\n' + lines.join('\n');
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    } else {
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
    }
  });
})();
