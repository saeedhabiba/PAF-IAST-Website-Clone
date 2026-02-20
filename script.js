/**
 * PAF-IAST Clone — script.js
 * Features: sticky header, hamburger menu, hero slider,
 *           scroll reveal, counter animation, form validation,
 *           program tabs, back-to-top
 */

/* ===================== UTILITY ===================== */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

/* ===================== STICKY HEADER ===================== */
const header = $('#mainHeader');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
});

/* ===================== HAMBURGER / SIDE MENU ===================== */
const hamburgerBtn = $('#hamburgerBtn');
const sideMenu = $('#sideMenu');
const sideMenuClose = $('#sideMenuClose');
const overlay = $('#overlay');

function openMenu() {
  hamburgerBtn.classList.add('open');
  sideMenu.classList.add('open');
  overlay.classList.add('active');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  hamburgerBtn.classList.remove('open');
  sideMenu.classList.remove('open');
  overlay.classList.remove('active');
  document.body.style.overflow = '';
}

hamburgerBtn.addEventListener('click', () => {
  sideMenu.classList.contains('open') ? closeMenu() : openMenu();
});
sideMenuClose.addEventListener('click', closeMenu);
overlay.addEventListener('click', closeMenu);

// Close on side-menu link click
$$('.side-menu-links a').forEach(a => a.addEventListener('click', closeMenu));

/* ===================== HERO SLIDER ===================== */
const slides = $$('.hero-slide');
const dots = $$('.dot');
let currentSlide = 0;
let sliderInterval;

function goToSlide(n) {
  slides[currentSlide].classList.remove('active');
  dots[currentSlide].classList.remove('active');
  currentSlide = (n + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  dots[currentSlide].classList.add('active');
}

function startSlider() {
  sliderInterval = setInterval(() => goToSlide(currentSlide + 1), 5500);
}
function resetSlider() {
  clearInterval(sliderInterval);
  startSlider();
}

$('#sliderNext').addEventListener('click', () => { goToSlide(currentSlide + 1); resetSlider(); });
$('#sliderPrev').addEventListener('click', () => { goToSlide(currentSlide - 1); resetSlider(); });
dots.forEach(dot => {
  dot.addEventListener('click', () => {
    goToSlide(+dot.dataset.index);
    resetSlider();
  });
});
startSlider();

/* ===================== SCROLL REVEAL ===================== */
const revealElements = $$('.reveal-left, .reveal-right, .reveal-up');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger delay for siblings
      setTimeout(() => entry.target.classList.add('revealed'), i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealElements.forEach(el => revealObserver.observe(el));

/* ===================== COUNTER ANIMATION ===================== */
const statCards = $$('.stat-card');

function animateCounter(el, target) {
  const counter = el.querySelector('.counter');
  const duration = 1800;
  const steps = 60;
  const step = target / steps;
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) { counter.textContent = target.toLocaleString(); clearInterval(timer); }
    else { counter.textContent = Math.floor(current).toLocaleString(); }
  }, duration / steps);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const card = entry.target;
      const target = +card.dataset.count;
      animateCounter(card, target);
      counterObserver.unobserve(card);
    }
  });
}, { threshold: 0.4 });

statCards.forEach(card => counterObserver.observe(card));

/* ===================== PROGRAM TABS ===================== */
const tabs = $$('.prog-tab');
const programCards = $$('[data-tab-content]');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    const activeTab = tab.dataset.tab;
    programCards.forEach(card => {
      if (card.dataset.tabContent === activeTab) {
        card.classList.remove('hidden');
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

/* ===================== BACK TO TOP ===================== */
const backToTop = $('#backToTop');
window.addEventListener('scroll', () => {
  backToTop.classList.toggle('visible', window.scrollY > 400);
});
backToTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ===================== ACTIVE NAV ON SCROLL ===================== */
const sections = $$('section[id], div[id]');
const navLinks = $$('.main-nav a[href^="#"]');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navLinks.forEach(link => {
        link.parentElement.classList.toggle(
          'active',
          link.getAttribute('href') === `#${id}`
        );
      });
    }
  });
}, { threshold: 0.35 });

sections.forEach(sec => sectionObserver.observe(sec));

/* ===================== BREADCRUMB ACTIVE ===================== */
const bcItems = $$('.bc-item');
bcItems.forEach(item => {
  item.addEventListener('click', () => {
    bcItems.forEach(b => b.classList.remove('active'));
    item.classList.add('active');
  });
});

/* ===================== CONTACT FORM VALIDATION ===================== */
const contactForm = $('#contactForm');
const submitBtn = $('#submitBtn');
const btnText = submitBtn.querySelector('.btn-text');
const btnLoading = submitBtn.querySelector('.btn-loading');
const formSuccess = $('#formSuccess');
const formError = $('#formError');

function getVal(id) { return $(id).value.trim(); }
function setErr(id, msg) {
  const input = $(id);
  const errEl = $(`#${id}Err`);
  if (errEl) errEl.textContent = msg;
  if (input) input.classList.toggle('error', !!msg);
}
function clearErr(id) { setErr(id, ''); }

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validateForm() {
  let valid = true;

  // Name
  const name = getVal('#name');
  if (!name) { setErr('name', 'Full name is required.'); valid = false; }
  else if (name.length < 3) { setErr('name', 'Name must be at least 3 characters.'); valid = false; }
  else clearErr('name');

  // Email
  const email = getVal('#email');
  if (!email) { setErr('email', 'Email address is required.'); valid = false; }
  else if (!validateEmail(email)) { setErr('email', 'Please enter a valid email address.'); valid = false; }
  else clearErr('email');

  // Subject
  const subject = getVal('#subject');
  if (!subject) { setErr('subject', 'Subject is required.'); valid = false; }
  else clearErr('subject');

  // Message
  const message = getVal('#message');
  if (!message) { setErr('message', 'Message is required.'); valid = false; }
  else if (message.length < 20) { setErr('message', `Message too short — ${20 - message.length} more characters needed.`); valid = false; }
  else clearErr('message');

  // Privacy
  const privacy = $('#privacy').checked;
  const privacyErr = $('#privacyErr');
  if (!privacy) { if (privacyErr) privacyErr.textContent = 'Please agree to the Privacy Policy.'; valid = false; }
  else { if (privacyErr) privacyErr.textContent = ''; }

  return valid;
}

// Real-time validation
['#name', '#email', '#subject', '#message'].forEach(sel => {
  $(sel).addEventListener('input', () => {
    const id = sel.replace('#', '');
    clearErr(id);
  });
});

contactForm.addEventListener('submit', async (e) => {
  e.preventDefault();
  formSuccess.style.display = 'none';
  formError.style.display = 'none';

  if (!validateForm()) return;

  // Show loading state
  btnText.style.display = 'none';
  btnLoading.style.display = 'inline-flex';
  submitBtn.disabled = true;

  // Collect sanitized data
  const data = {
    name: sanitize(getVal('#name')),
    email: sanitize(getVal('#email')),
    subject: sanitize(getVal('#subject')),
    message: sanitize(getVal('#message'))
  };

  try {
    // Attempt to POST to contact.php if it exists, otherwise simulate success
try {
  const emailResult = await emailjs.send(
    "habibasaeed81292",     // service ID
    "template_k89b3ep",     // template ID
    {
      name: data.name,
      email: data.email,
      subject: data.subject,
      message: data.message
    },
    "c_FgPgOodbu4YsQP5"     // public key
  );

  success = true;

} catch (err) {
  console.error("EmailJS Error:", err);
  success = false;
}

    if (success) {
      formSuccess.style.display = 'flex';
      contactForm.reset();
      // Scroll to success
      formSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
    } else {
      formError.style.display = 'flex';
    }
  } catch (err) {
    formError.style.display = 'flex';
  } finally {
    btnText.style.display = 'inline-flex';
    btnLoading.style.display = 'none';
    submitBtn.disabled = false;
  }
});

function sanitize(str) {
  const el = document.createElement('div');
  el.textContent = str;
  return el.innerHTML;
}

/* ===================== SMOOTH SCROLLING FOR ALL ANCHORS ===================== */
$$('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', (e) => {
    const target = $(anchor.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80; // header height
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

/* ===================== TOUCH SWIPE FOR SLIDER ===================== */
let touchStartX = 0;
const heroSlider = $('#heroSlider');
heroSlider.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
heroSlider.addEventListener('touchend', e => {
  const diff = touchStartX - e.changedTouches[0].clientX;
  if (Math.abs(diff) > 50) {
    diff > 0 ? goToSlide(currentSlide + 1) : goToSlide(currentSlide - 1);
    resetSlider();
  }
});
