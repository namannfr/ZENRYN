// ── NAV ──
const nav = document.querySelector('nav');
const hamburger = document.querySelector('.nav-hamburger');
const mobileMenu = document.querySelector('.nav-mobile');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

if (hamburger) {
  hamburger.addEventListener('click', () => {
    mobileMenu.classList.toggle('open');
  });
}

// Mark active nav link
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile a').forEach(a => {
  const href = a.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    a.classList.add('active');
  }
});

// ── SCROLL REVEAL ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// ── ORBIT ANIMATION ──
function animateOrbit(wrapSelector) {
  const wrap = document.querySelector(wrapSelector);
  if (!wrap) return;
  const dot = wrap.querySelector('.orbit-dot');
  const ring = wrap.querySelector('.orbit-ring.active-ring');
  if (!dot || !ring) return;

  const r = ring.offsetWidth / 2;
  let angle = 0;
  (function tick() {
    angle += 0.008;
    const cx = wrap.offsetWidth / 2;
    const cy = wrap.offsetHeight / 2;
    dot.style.left = (cx + r * Math.cos(angle) - 4) + 'px';
    dot.style.top  = (cy + r * Math.sin(angle) - 4) + 'px';
    requestAnimationFrame(tick);
  })();
}

// ── FORM HANDLER ──
// ⚠️  NEEDS WIRING: Replace the console.log below with a real endpoint.
// Options: Formspree (https://formspree.io), AWS API Gateway + Lambda, or any POST endpoint.
const form = document.getElementById('interest-form');
if (form) {
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = 'Sending…';
    btn.disabled = true;

    const data = Object.fromEntries(new FormData(form));

    // ── PLACEHOLDER: swap this fetch for your real endpoint ──
    console.log('Form submission (not yet wired):', data);
    // Example real call:
    // await fetch('https://formspree.io/f/YOUR_ID', {
    //   method: 'POST',
    //   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    //   body: JSON.stringify(data)
    // });

    await new Promise(r => setTimeout(r, 600)); // simulate latency

    form.style.display = 'none';
    document.getElementById('form-success').classList.add('show');
  });
}
