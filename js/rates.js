/* Rates page: "Choose" buttons pre-fill the enquiry form,
   and the form opens a ready-to-send email or WhatsApp message
   so Kea sees exactly which package the client picked. */
(function () {
  var EMAIL = 'keabetsoe.tau@keatau.co.za';
  var WHATSAPP = '27682576952';
  var form = document.querySelector('[data-enq]');
  if (!form) return;
  var pkg = form.elements['package'];
  var err = form.querySelector('[data-enq-err]');
  var via = 'email';

  function decode(s) { var t = document.createElement('textarea'); t.innerHTML = s; return t.value; }

  document.querySelectorAll('[data-choose]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var val = decode(btn.getAttribute('data-choose'));
      for (var i = 0; i < pkg.options.length; i++) {
        if (pkg.options[i].text === val) { pkg.selectedIndex = i; break; }
      }
      document.querySelectorAll('.k-rate.is-chosen, .k-plist li.is-chosen').forEach(function (c) { c.classList.remove('is-chosen'); });
      var card = btn.closest('.k-rate, .k-plist li');
      if (card) card.classList.add('is-chosen');
      document.getElementById('enquire').scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(function () { form.elements['name'].focus({ preventScroll: true }); }, 700);
    });
  });

  form.querySelectorAll('[data-via]').forEach(function (b) {
    b.addEventListener('click', function () { via = b.getAttribute('data-via'); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var ok = f['package'].value && f['name'].value.trim() && /\S+@\S+\.\S+/.test(f['email'].value);
    err.hidden = !!ok;
    if (!ok) return;

    var lines = [
      'Package: ' + f['package'].value,
      'Name: ' + f['name'].value.trim(),
      'Company: ' + (f['company'].value.trim() || 'n/a'),
      'Email: ' + f['email'].value.trim(),
      'Budget: ' + (f['budget'].value || 'Not given'),
      'Timeline: ' + (f['timeline'].value.trim() || 'Not given'),
      '',
      'Brief:',
      f['brief'].value.trim() || '(none yet)'
    ];
    var subject = 'Rate card enquiry: ' + f['package'].value;

    if (via === 'whatsapp') {
      var text = 'Hi Kea, I found your rates on keatau.co.za.\n\n' + lines.join('\n');
      window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(text), '_blank', 'noopener');
    } else {
      window.location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
    }
  });
})();
