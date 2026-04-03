// ============================================================
//   IEEE RIT TECHFEST 2026 — MAIN JS
// ============================================================

/* ── PARTICLES ─────────────────────────────────────────── */
function initParticles() {
  const container = document.querySelector('.particles');
  if (!container) return;
  const colors = ['#bf00ff', '#0066ff', '#00f5ff', '#00ffc8', '#ff00aa'];
  for (let i = 0; i < 60; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size  = Math.random() * 3 + 1;
    p.style.cssText = `
      left: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      background: ${color};
      box-shadow: 0 0 6px ${color};
      --drift: ${(Math.random() - 0.5) * 200}px;
      animation-duration: ${Math.random() * 15 + 8}s;
      animation-delay: ${Math.random() * 10}s;
    `;
    container.appendChild(p);
  }
}

/* ── COUNTDOWN TIMER ───────────────────────────────────── */
function initCountdown() {
  const target = document.getElementById('countdown');
  if (!target) return;

  // Target date: March 15, 2026
  const targetDate = new Date('2026-03-15T09:00:00').getTime();

  function update() {
    const now  = Date.now();
    const diff = targetDate - now;

    if (diff <= 0) {
      target.innerHTML = `<div class="countdown-item"><span class="countdown-num">IT'S</span><span class="countdown-label">LIVE</span></div>`;
      return;
    }

    const days    = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);

    const units = [
      { val: days,    label: 'DAYS' },
      { val: hours,   label: 'HRS' },
      { val: minutes, label: 'MIN' },
      { val: seconds, label: 'SEC' },
    ];

    target.innerHTML = units.map(u => `
      <div class="countdown-item">
        <div class="countdown-box">
          <span class="countdown-num">${String(u.val).padStart(2,'0')}</span>
        </div>
        <span class="countdown-label">${u.label}</span>
      </div>
    `).join('<span class="countdown-colon">:</span>');
  }

  update();
  setInterval(update, 1000);
}

/* ── NAVBAR SCROLL EFFECT ──────────────────────────────── */
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) nav.style.background = 'rgba(2,0,8,0.97)';
    else nav.style.background = 'rgba(2,0,8,0.85)';
  });

  // Mobile hamburger
  const ham = document.querySelector('.nav-ham');
  const menu = document.querySelector('.nav-links-wrap');
  if (ham && menu) {
    ham.addEventListener('click', () => {
      menu.classList.toggle('open');
      ham.classList.toggle('active');
    });
  }
}

/* ── SCROLL REVEAL ─────────────────────────────────────── */
function initScrollReveal() {
  const els = document.querySelectorAll('[data-reveal]');
  if (!els.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-reveal]').forEach(el => {
    el.addEventListener('transitionend', () => {}, {once:true});
  });
});

document.addEventListener('DOMContentLoaded', () => {
  // Add revealed class transition
  const style = document.createElement('style');
  style.textContent = `
    [data-reveal].revealed { opacity: 1 !important; transform: translateY(0) !important; }
    [data-reveal] { transition-delay: var(--delay, 0s); }
  `;
  document.head.appendChild(style);
});

/* ── TYPING EFFECT ─────────────────────────────────────── */
function typewriter(el, text, speed = 50) {
  if (!el) return;
  el.textContent = '';
  let i = 0;
  const timer = setInterval(() => {
    el.textContent += text[i++];
    if (i >= text.length) clearInterval(timer);
  }, speed);
}

/* ── REGISTRATION FORM ─────────────────────────────────── */
function initRegistrationForm() {
  const form = document.getElementById('reg-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn  = form.querySelector('.form-submit-btn');
    const msg  = document.getElementById('form-success');
    btn.textContent = 'PROCESSING...';
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = '✓ REGISTERED';
      btn.style.background = 'var(--neon-teal)';
      btn.style.color = 'var(--bg-void)';
      if (msg) { msg.style.display = 'block'; }
    }, 1500);
  });
}

/* ── INIT ALL ──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initParticles();
  initCountdown();
  initNavbar();
  initScrollReveal();
  initRegistrationForm();
});
