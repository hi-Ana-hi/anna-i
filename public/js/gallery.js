// Lysboks for galleriet: klikk på et bilde → det åpnes stort.
// Piler (knapper, tastatur eller sveip) blar til neste/forrige. Esc eller × lukker.
(function () {
  const all = Array.from(document.querySelectorAll('.gallery-item'));
  const box = document.querySelector('.lightbox');
  if (!all.length || !box || !box.showModal) return; // gamle nettlesere: vanlige lenker

  // Blaingen holder seg innenfor seksjonen man åpnet bildet fra
  // (etter siste bilde starter den på nytt i samme seksjon)
  let items = all;

  const img = box.querySelector('.lb-img');
  const caption = box.querySelector('.lb-caption');
  let current = 0;

  function show(i) {
    current = (i + items.length) % items.length;
    const a = items[current];
    img.src = a.getAttribute('href');
    img.alt = a.querySelector('img').alt;
    const text = [a.querySelector('img').alt, a.dataset.credit].filter(Boolean).join(' · ');
    caption.textContent = text;
    caption.hidden = !text;
    // Last neste bilde i forkant, så blaingen føles rask
    new Image().src = items[(current + 1) % items.length].getAttribute('href');
  }

  all.forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault();
      items = Array.from(a.closest('.gallery-section').querySelectorAll('.gallery-item'));
      show(items.indexOf(a));
      box.showModal();
    });
  });

  box.querySelector('.lb-close').addEventListener('click', function () { box.close(); });
  box.querySelector('.lb-prev').addEventListener('click', function () { show(current - 1); });
  box.querySelector('.lb-next').addEventListener('click', function () { show(current + 1); });

  // Klikk på den mørke bakgrunnen lukker
  box.addEventListener('click', function (e) {
    if (e.target === box || e.target.tagName === 'FIGURE') box.close();
  });

  box.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });

  // Sveip på mobil
  let startX = null;
  box.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (startX === null) return;
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
    startX = null;
  });

  // Tøm bildet når boksen lukkes, så forrige bilde ikke blinker neste gang
  box.addEventListener('close', function () { img.removeAttribute('src'); });
})();

// Filmstripene: pilknapper (for mus) + skjul uttoningen når man er helt til høyre
(function () {
  document.querySelectorAll('.gallery-section').forEach(function (section) {
    const strip = section.querySelector('.gallery-strip');
    const nav = section.querySelector('.strip-nav');
    const prev = section.querySelector('.strip-prev');
    const next = section.querySelector('.strip-next');
    if (!strip) return;

    function update() {
      const max = strip.scrollWidth - strip.clientWidth;
      const fits = max <= 2;
      if (nav) nav.hidden = fits;
      prev.disabled = strip.scrollLeft <= 2;
      next.disabled = strip.scrollLeft >= max - 2;
      strip.classList.toggle('at-end', strip.scrollLeft >= max - 2);
    }

    function step(dir) { strip.scrollBy({ left: dir * strip.clientWidth * 0.8 }); }
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    strip.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    strip.querySelectorAll('img').forEach(function (img) { img.addEventListener('load', update); });
    update();
  });
})();
