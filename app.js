/* ═══════════════════════════════════════════════════
   GOLDEN AL-MOUTAMED  ·  APP.JS  ·  v3.0
═══════════════════════════════════════════════════ */

/* ── LANGUAGE ── */
let LANG = 'en';
function setLang(l) {
  LANG = l;
  const html = document.documentElement;
  html.lang = l; html.dir = l === 'ar' ? 'rtl' : 'ltr';
  document.getElementById('lbEN').classList.toggle('on', l === 'en');
  document.getElementById('lbAR').classList.toggle('on', l === 'ar');
  document.querySelectorAll('[data-en]').forEach(el => {
    const t = el.getAttribute('data-' + l);
    if (t !== null) el.textContent = t;
  });
  document.querySelectorAll('[data-ph-en]').forEach(el => {
    const ph = el.getAttribute('data-ph-' + l);
    if (ph !== null) el.placeholder = ph;
  });
}

/* ── NAV SCROLL ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => nav.classList.toggle('stuck', scrollY > 60));

/* ── HAMBURGER ── */
const ham = document.getElementById('ham');
const mob = document.getElementById('mobMenu');
ham.onclick = () => mob.classList.toggle('open');
document.getElementById('mobX').onclick = () => mob.classList.remove('open');
document.querySelectorAll('.mob-link').forEach(a => a.onclick = () => mob.classList.remove('open'));

/* ── SMOOTH ANCHORS ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

/* ── SCROLL REVEAL ── */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); revObs.unobserve(e.target); } });
}, { threshold: 0.1 });
document.querySelectorAll('.rv').forEach(el => revObs.observe(el));

/* ── COUNTER ANIMATE ── */
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const target = parseInt(el.getAttribute('data-count'));
    let cur = 0; const step = target / 60;
    const t = setInterval(() => {
      cur = Math.min(cur + step, target);
      el.innerHTML = Math.floor(cur) + '<em>+</em>';
      if (cur >= target) clearInterval(t);
    }, 20);
    cntObs.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-count]').forEach(el => cntObs.observe(el));

/* ── 3D CARD TILT ── */
function initTilt() {
  document.querySelectorAll('.tilt-card').forEach(card => {
    let raf;
    const glow = card.querySelector('.card-glow');

    card.addEventListener('mouseenter', () => {
      card.style.transition = 'transform 0.08s ease, border-color 0.35s ease';
    });

    card.addEventListener('mousemove', e => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const r = card.getBoundingClientRect();
        const x = e.clientX - r.left - r.width / 2;
        const y = e.clientY - r.top - r.height / 2;
        const tx = -(y / r.height) * 14;
        const ty = (x / r.width) * 14;
        card.style.transform = `perspective(900px) rotateX(${tx}deg) rotateY(${ty}deg) translateZ(10px)`;
        if (glow) {
          glow.style.left = (e.clientX - r.left) + 'px';
          glow.style.top = (e.clientY - r.top) + 'px';
        }
      });
    });

    card.addEventListener('mouseleave', () => {
      card.style.transition = 'transform 0.55s ease, border-color 0.35s ease';
      card.style.transform = 'perspective(900px) rotateX(0) rotateY(0) translateZ(0)';
    });
  });
}
initTilt();

/* ── BACKGROUND PARTICLE CANVAS (3D depth field) ── */
function initBgCanvas() {
  const canvas = document.getElementById('bgCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  function resize() {
    W = canvas.width = innerWidth;
    H = canvas.height = innerHeight;
  }
  resize();
  window.addEventListener('resize', resize);

  const COUNT = 200;
  const particles = Array.from({ length: COUNT }, () => ({
    x: (Math.random() - 0.5) * 1600,
    y: (Math.random() - 0.5) * 1000,
    z: Math.random() * 1200,
    vz: -(0.4 + Math.random() * 0.7),
    base: Math.random() * 1.8 + 0.4,
    type: Math.random() > 0.65 ? 'cr' : Math.random() > 0.5 ? 'gld' : 'slv',
  }));

  const COLORS = { cr: [139, 21, 32], gld: [201, 168, 76], slv: [156, 160, 178] };
  const FOV = 700;

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const cx = W / 2, cy = H / 2;

    particles.sort((a, b) => b.z - a.z);

    particles.forEach(p => {
      p.z += p.vz;
      if (p.z < 10) {
        p.z = 1200;
        p.x = (Math.random() - 0.5) * 1600;
        p.y = (Math.random() - 0.5) * 1000;
      }

      const scale = FOV / (FOV + p.z);
      const sx = cx + p.x * scale;
      const sy = cy + p.y * scale;
      const sz = p.base * scale;
      const op = Math.max(0, Math.min(0.7, (1200 - p.z) / 1200)) * 0.6;

      if (sx < -10 || sx > W + 10 || sy < -10 || sy > H + 10) return;

      const [r, g, b] = COLORS[p.type];
      ctx.beginPath();
      ctx.arc(sx, sy, Math.max(0.3, sz), 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${op})`;
      ctx.fill();

      // draw motion trail for near particles
      if (p.z < 200 && sz > 1.2) {
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        const prevScale = FOV / (FOV + p.z + 8);
        ctx.lineTo(cx + p.x * prevScale, cy + p.y * prevScale);
        ctx.strokeStyle = `rgba(${r},${g},${b},${op * 0.3})`;
        ctx.lineWidth = sz * 0.6;
        ctx.stroke();
      }
    });

    requestAnimationFrame(draw);
  }
  draw();
}
initBgCanvas();

/* ── ORBIT RING CANVAS (around logo) ── */
function initOrbitCanvas() {
  const wrap = document.getElementById('heroOrbitWrap');
  if (!wrap) return;
  const canvas = document.createElement('canvas');
  canvas.className = 'hero-orbit-canvas';
  const SZ = 520;
  canvas.width = canvas.height = SZ;
  wrap.insertBefore(canvas, wrap.firstChild);

  const ctx = canvas.getContext('2d');
  const CX = SZ / 2, CY = SZ / 2;
  const R1 = 218, R2 = 234, R3 = 250;

  const orbs = [
    ...Array.from({ length: 10 }, (_, i) => ({
      a: (i / 10) * Math.PI * 2, r: R1,
      spd: 0.004 + Math.random() * 0.003,
      sz: 1.5 + Math.random() * 1.5,
      col: 'cr', phase: Math.random() * Math.PI * 2,
    })),
    ...Array.from({ length: 7 }, (_, i) => ({
      a: (i / 7) * Math.PI * 2 + 0.4, r: R2,
      spd: -(0.003 + Math.random() * 0.002),
      sz: 1.2 + Math.random(),
      col: 'gld', phase: Math.random() * Math.PI * 2,
    })),
    ...Array.from({ length: 5 }, (_, i) => ({
      a: (i / 5) * Math.PI * 2 + 1, r: R3,
      spd: 0.002,
      sz: 1, col: 'slv', phase: Math.random() * Math.PI * 2,
    })),
  ];

  let frame = 0;
  const COLORS2 = { cr: [139, 21, 32], gld: [201, 168, 76], slv: [156, 160, 178] };

  function draw() {
    ctx.clearRect(0, 0, SZ, SZ);
    frame++;

    orbs.forEach(o => {
      o.a += o.spd;
      const x = CX + o.r * Math.cos(o.a);
      const y = CY + o.r * Math.sin(o.a);
      const pulse = 0.4 + 0.5 * Math.sin(frame * 0.02 + o.phase);
      const [r, g, b] = COLORS2[o.col];

      // glow
      const grad = ctx.createRadialGradient(x, y, 0, x, y, o.sz * 4);
      grad.addColorStop(0, `rgba(${r},${g},${b},${pulse * 0.6})`);
      grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.beginPath();
      ctx.arc(x, y, o.sz * 4, 0, Math.PI * 2);
      ctx.fillStyle = grad;
      ctx.fill();

      // core
      ctx.beginPath();
      ctx.arc(x, y, o.sz, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${r},${g},${b},${pulse})`;
      ctx.fill();
    });

    requestAnimationFrame(draw);
  }
  draw();
}
initOrbitCanvas();

/* ── CONTACT FORM ── */
function handleContact(e) {
  e.preventDefault();
  const btn = e.target.querySelector('.btn-send');
  btn.textContent = '✓ ' + (LANG === 'ar' ? 'تم الإرسال!' : 'Message Sent!');
  btn.style.background = 'linear-gradient(135deg, #27ae60, #1e8449)';
  setTimeout(() => {
    btn.textContent = LANG === 'ar' ? 'إرسال الرسالة →' : 'Send Message →';
    btn.style.background = '';
    e.target.reset();
  }, 3000);
}

/* ── PORTAL LOGIN ── */
let loginType = 'employee';

function openLogin(type) {
  loginType = type;
  const chip = document.getElementById('lTypeChip');
  chip.textContent = LANG === 'ar'
    ? (type === 'employee' ? 'بوابة الموظف' : 'بوابة العميل')
    : (type === 'employee' ? 'EMPLOYEE PORTAL' : 'CLIENT PORTAL');
  chip.className = 'l-type-chip ' + (type === 'employee' ? 'emp' : 'cli');
  document.getElementById('loginErr').style.display = 'none';
  document.getElementById('lusr').value = '';
  document.getElementById('lpwd').value = '';
  document.getElementById('loginOverlay').classList.add('open');
}

function closeLogin() {
  document.getElementById('loginOverlay').classList.remove('open');
}

function goHome() {
  showPage('pageMain');
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 50);
}

function showPage(id) {
  document.querySelectorAll('.page-root, .portal-page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}
