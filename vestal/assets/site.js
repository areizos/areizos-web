/* Vestal demo copy: no analytics, no cookies, no network calls except an optional Google Maps embed on click. */
(function () {
  var toast = document.querySelector('.toast'), t;
  function demo() {
    toast.hidden = false;
    clearTimeout(t);
    t = setTimeout(function () { toast.hidden = true; }, 3200);
  }
  document.addEventListener('click', function (e) {
    var d = e.target.closest('[data-demo]');
    if (d) { e.preventDefault(); demo(); return; }
    var lb = e.target.closest('[data-lightbox]');
    if (lb) {
      e.preventDefault();
      var o = document.createElement('div');
      o.className = 'lb';
      o.innerHTML = '<img alt="">';
      o.firstChild.src = lb.href;
      o.onclick = function () { o.remove(); };
      document.body.appendChild(o);
      return;
    }
    var m = e.target.closest('[data-map] button');
    if (m) {
      var box = m.parentNode, f = document.createElement('iframe');
      f.src = box.getAttribute('data-map');
      f.loading = 'lazy';
      f.title = 'Mapa';
      box.replaceChildren(f);
    }
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { var l = document.querySelector('.lb'); if (l) l.remove(); }
  });
  document.querySelectorAll('[data-demo-form]').forEach(function (f) {
    f.addEventListener('submit', function (e) { e.preventDefault(); demo(); });
  });
  var b = document.querySelector('.burger'), n = document.getElementById('nav');
  if (b) b.addEventListener('click', function () {
    var o = n.classList.toggle('open');
    b.setAttribute('aria-expanded', o);
  });
  var s = document.querySelectorAll('.slide');
  if (s.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var i = 0;
    setInterval(function () {
      s[i].classList.remove('on');
      i = (i + 1) % s.length;
      s[i].classList.add('on');
    }, 5000);
  }
})();
