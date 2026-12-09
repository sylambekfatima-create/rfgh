(function () {
  var root = document.documentElement;
  var body = document.body;

  // Mobile menu
  var menuBtn = document.getElementById('menuBtn');
  var nav = document.getElementById('nav');
  function setMenu(open) {
    nav.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
  }
  menuBtn.addEventListener('click', function () {
    setMenu(!nav.classList.contains('open'));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') setMenu(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') setMenu(false);
  });

  // Text size: 100% -> 115% -> 130%
  var sizes = [100, 115, 130];
  var sizeIndex = 0;
  var fontBtn = document.getElementById('fontBtn');
  try {
    var savedSize = parseInt(localStorage.getItem('inc-size'), 10);
    if (sizes.indexOf(savedSize) > -1) sizeIndex = sizes.indexOf(savedSize);
  } catch (err) {}
  function applySize() {
    root.style.fontSize = sizes[sizeIndex] + '%';
    fontBtn.textContent = sizeIndex === sizes.length - 1 ? 'A' : 'A+';
    try { localStorage.setItem('inc-size', sizes[sizeIndex]); } catch (err) {}
  }
  fontBtn.addEventListener('click', function () {
    sizeIndex = (sizeIndex + 1) % sizes.length;
    applySize();
  });
  applySize();

  // High contrast
  var contrastBtn = document.getElementById('contrastBtn');
  function setContrast(on) {
    body.classList.toggle('hc', on);
    contrastBtn.setAttribute('aria-pressed', String(on));
    try { localStorage.setItem('inc-hc', on ? '1' : '0'); } catch (err) {}
  }
  try { setContrast(localStorage.getItem('inc-hc') === '1'); } catch (err) {}
  contrastBtn.addEventListener('click', function () {
    setContrast(!body.classList.contains('hc'));
  });

  // Contact form
  var form = document.getElementById('form');
  var status = document.getElementById('status');
  var rules = [
    { id: 'name', err: 'nameErr', ok: function (v) { return v.trim().length > 1; }, msg: 'Аты-жөніңізді жазыңыз.' },
    { id: 'email', err: 'emailErr', ok: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v); }, msg: 'Дұрыс электрондық пошта жазыңыз, мысалы: aты@mail.kz' },
    { id: 'msg', err: 'msgErr', ok: function (v) { return v.trim().length > 4; }, msg: 'Сұрағыңызды жазыңыз.' }
  ];
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var firstBad = null;
    status.textContent = '';
    rules.forEach(function (r) {
      var field = document.getElementById(r.id);
      var good = r.ok(field.value);
      document.getElementById(r.err).textContent = good ? '' : r.msg;
      field.setAttribute('aria-invalid', String(!good));
      if (!good && !firstBad) firstBad = field;
    });
    if (firstBad) { firstBad.focus(); return; }
    form.reset();
    status.textContent = 'Рахмет! Сұрағыңыз жіберілді.';
  });
})();
