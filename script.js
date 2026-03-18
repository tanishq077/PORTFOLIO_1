/* ===== SCROLL PROGRESS ===== */
const scrollProgress = document.getElementById('scrollProgress');
window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  scrollProgress.style.width = pct + '%';
});

/* ===== REAL-TIME DATE & CLOCK ===== */
const dateEl = document.getElementById('paperDate');
function updateClock() {
  if (!dateEl) return;
  const now = new Date();
  const datePart = now.toLocaleDateString('en-IN', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  const timePart = now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  dateEl.textContent = datePart + '  ·  ' + timePart;
}
updateClock();
setInterval(updateClock, 1000);

/* ===== NAVBAR SCROLL ===== */
const backToTop = document.getElementById('backToTop');
window.addEventListener('scroll', () => {
  if (backToTop) backToTop.classList.toggle('visible', window.scrollY > 400);
});
if (backToTop) backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===== HAMBURGER ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');
if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => navLinks.classList.toggle('open'));
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));
}

/* ===== THEME TOGGLE ===== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');
const themeLabel = document.getElementById('themeLabel');
const html = document.documentElement;
if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    html.setAttribute('data-theme', isDark ? 'light' : 'dark');
    themeIcon.className = isDark ? 'fas fa-moon' : 'fas fa-sun';
    if (themeLabel) themeLabel.textContent = isDark ? 'Night Ed.' : 'Day Ed.';
  });
}

/* ===== TYPED TEXT ===== */
const titles = ['Software Developer', 'DSA Enthusiast', 'AI Explorer', 'Full-Stack Builder'];
let tIdx = 0, cIdx = 0, deleting = false;
const typedEl = document.getElementById('typedText');
if (typedEl) {
  function typeLoop() {
    const current = titles[tIdx];
    if (!deleting) {
      typedEl.textContent = current.slice(0, ++cIdx);
      if (cIdx === current.length) { deleting = true; setTimeout(typeLoop, 1800); return; }
    } else {
      typedEl.textContent = current.slice(0, --cIdx);
      if (cIdx === 0) { deleting = false; tIdx = (tIdx + 1) % titles.length; }
    }
    setTimeout(typeLoop, deleting ? 60 : 100);
  }
  typeLoop();
}

/* ===== SCROLL REVEAL ===== */
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
revealEls.forEach(el => revealObserver.observe(el));

/* ===== COUNTER ANIMATION ===== */
function animateCounter(el) {
  const target = +el.dataset.target;
  let current = 0;
  const step = target / 60;
  const timer = setInterval(() => {
    current = Math.min(current + step, target);
    el.textContent = Math.floor(current);
    if (current >= target) clearInterval(timer);
  }, 20);
}
const counters = document.querySelectorAll('.stat-num, .s-num');
const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { animateCounter(entry.target); counterObserver.unobserve(entry.target); }
  });
}, { threshold: 0.5 });
counters.forEach(c => counterObserver.observe(c));

/* ===== PROGRESS BARS (CP + Academics) ===== */
const bars = document.querySelectorAll('.progress-bar, .academic-score-bar');
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.width + '%';
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.5 });
bars.forEach(b => barObserver.observe(b));

/* ===== CERTIFICATE MODAL ===== */
function openCertModal(btn) {
  const card = btn.closest('.cert-card');
  document.getElementById('modalTitle').textContent = card.dataset.cert;
  document.getElementById('modalIssuer').textContent = '🏢 ' + card.dataset.issuer;
  document.getElementById('modalDate').textContent = '📅 ' + card.dataset.date;
  document.getElementById('modalPdfLink').href = card.dataset.file;
  document.getElementById('certModal').classList.add('active');
}
function closeCertModal() { document.getElementById('certModal').classList.remove('active'); }
document.getElementById('certModal').addEventListener('click', function(e) { if (e.target === this) closeCertModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeCertModal(); });

/* ===== CONTACT FORM — opens Gmail/Outlook with prefilled message ===== */
function handleFormSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const name    = form.querySelector('input[type="text"]').value.trim();
  const email   = form.querySelector('input[type="email"]').value.trim();
  const message = form.querySelector('textarea').value.trim();

  const to      = 'tanishqgirare@gmail.com';
  const subject = encodeURIComponent('Message from ' + name + ' via Portfolio');
  const body    = encodeURIComponent(
    'Name: ' + name + '\n' +
    'Email: ' + email + '\n\n' +
    message
  );

  // mailto: opens Gmail, Outlook, or default mail app automatically
  window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;

  const btn = form.querySelector('button[type="submit"]');
  btn.innerHTML = '<i class="fas fa-check"></i> Opening Mail App...';
  setTimeout(() => {
    btn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
    form.reset();
  }, 3000);
}
