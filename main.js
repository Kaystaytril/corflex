// ------- mobile nav -------
const burger = document.querySelector('.burger');
if (burger) burger.addEventListener('click', () => document.body.classList.toggle('nav-open'));
document.querySelectorAll('nav a').forEach(a => a.addEventListener('click', () => document.body.classList.remove('nav-open')));

// ------- header hide on scroll down -------
let lastY = 0;
const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  if (document.body.classList.contains('nav-open')) return;
  if (y > 140 && y > lastY) header.classList.add('hide');
  else header.classList.remove('hide');
  lastY = y;
}, { passive: true });

// ------- reveal on scroll -------
const io = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
}, { threshold: 0.15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

// ------- animated counters -------
const cio = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseFloat(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    const dur = 1500, start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / dur, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      const val = target * eased;
      el.textContent = (target % 1 ? val.toFixed(1) : Math.round(val)) + suffix;
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    cio.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => cio.observe(el));

// ------- scroll-driven gears -------
// Each .gear rotates with scroll. data-speed sets ratio; negative = counter-rotate,
// so adjacent gears mesh like a real gearbox. A slow idle spin keeps them alive
// when the page is still.
(function () {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gears = document.querySelectorAll('.gear');
  if (!gears.length || reduced) return;
  let idle = 0;
  function frame() {
    idle += 0.02; // gentle idle rotation, degrees per frame
    const y = window.scrollY;
    gears.forEach(g => {
      const speed = parseFloat(g.dataset.speed || '0.06');
      g.style.transform = `rotate(${y * speed + idle * Math.sign(speed)}deg)`;
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();

// ------- contact form -> WhatsApp -------
const sendBtn = document.getElementById('sendBtn');
if (sendBtn) {
  sendBtn.addEventListener('click', () => {
    const g = n => document.querySelector(`[name="${n}"]`).value;
    const msg = `Hi Corflex Group! I'd like a quote.%0A%0AName: ${encodeURIComponent(g('name'))}%0ANeed: ${encodeURIComponent(g('type'))}%0AProperty: ${encodeURIComponent(g('prop'))}%0A%0A${encodeURIComponent(g('msg'))}`;
    window.open(`https://wa.me/27840370782?text=${msg}`, '_blank');
  });
}
