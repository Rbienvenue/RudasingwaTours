/* ============================================
   VISIT RWANDA – Main JavaScript
   Interactive Features:
   1. Responsive hamburger navigation
   2. Image slider / carousel (hero)
   3. Dark / Light mode toggle
   4. Real-time clock
   5. Dynamic greeting
   6. Form validation (contact)
   7. Gallery filter
   8. Modal popup
   9. Scroll navbar effect
   10. Fade-in animations
   ============================================ */

/* ===== 1. HAMBURGER MENU ===== */
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    navLinks.classList.toggle('open');
  });
  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      navLinks.classList.remove('open');
    });
  });
}

/* ===== 2. HERO IMAGE SLIDER ===== */
let currentSlide = 0;
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

function goToSlide(index) {
  if (!slides.length) return;
  slides[currentSlide].classList.remove('active');
  if (dots[currentSlide]) dots[currentSlide].classList.remove('active');
  currentSlide = (index + slides.length) % slides.length;
  slides[currentSlide].classList.add('active');
  if (dots[currentSlide]) dots[currentSlide].classList.add('active');
}

// Auto-advance every 5 seconds
setInterval(() => goToSlide(currentSlide + 1), 5000);

/* ===== 3. DARK / LIGHT MODE ===== */
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

// Load saved preference
if (localStorage.getItem('theme') === 'dark') {
  document.body.classList.add('dark');
  if (themeIcon) themeIcon.className = 'fas fa-sun';
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    if (themeIcon) themeIcon.className = isDark ? 'fas fa-sun' : 'fas fa-moon';
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
  });
}

/* ===== 4. REAL-TIME CLOCK ===== */
const clockEl = document.getElementById('heroClock');

function updateClock() {
  if (!clockEl) return;
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  const seconds = String(now.getSeconds()).padStart(2, '0');
  clockEl.textContent = `🕐 ${hours}:${minutes}:${seconds} (Rwanda Time)`;
}
updateClock();
setInterval(updateClock, 1000);

/* ===== 5. DYNAMIC GREETING ===== */
function showGreeting() {
  const greetingBar = document.querySelector('.greeting-bar');
  if (!greetingBar) return;
  const hour = new Date().getHours();
  let greeting;
  if (hour < 12) greeting = '🌅 Good Morning! Welcome to VisitRwanda – Start Your Day with Inspiration!';
  else if (hour < 17) greeting = '☀️ Good Afternoon! Discover Rwanda\'s wonders – Plan your trip today!';
  else greeting = '🌙 Good Evening! Rwanda awaits you – Explore our destinations tonight!';
  greetingBar.textContent = greeting;
}
showGreeting();

/* ===== 6. CONTACT FORM VALIDATION ===== */
const contactForm = document.getElementById('contactForm');

function validateField(id, condition, errorId) {
  const errorEl = document.getElementById(errorId);
  if (!errorEl) return condition;
  if (!condition) {
    errorEl.classList.add('show');
    return false;
  } else {
    errorEl.classList.remove('show');
    return true;
  }
}

if (contactForm) {
  contactForm.addEventListener('submit', function (e) {
    e.preventDefault();
    const name = document.getElementById('cName');
    const email = document.getElementById('cEmail');
    const subject = document.getElementById('cSubject');
    const message = document.getElementById('cMessage');

    let valid = true;
    if (name) valid = validateField('cName', name.value.trim().length >= 2, 'nameError') && valid;
    if (email) valid = validateField('cEmail', /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim()), 'emailError') && valid;
    if (subject) valid = validateField('cSubject', subject.value.trim().length >= 3, 'subjectError') && valid;
    if (message) valid = validateField('cMessage', message.value.trim().length >= 10, 'messageError') && valid;

    if (valid) {
      const successBanner = document.getElementById('formSuccess');
      if (successBanner) {
        successBanner.classList.add('show');
        contactForm.reset();
        setTimeout(() => successBanner.classList.remove('show'), 5000);
      }
    }
  });

  // Real-time validation clear on input
  ['cName', 'cEmail', 'cSubject', 'cMessage'].forEach(id => {
    const el = document.getElementById(id);
    if (el) {
      el.addEventListener('input', () => {
        const errEl = document.getElementById(id.replace('c', '') + 'Error');
        if (errEl) errEl.classList.remove('show');
      });
    }
  });
}

/* ===== 7. GALLERY FILTER ===== */
const filterBtns = document.querySelectorAll('.filter-btn');
const galleryItems = document.querySelectorAll('.gallery-item');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    galleryItems.forEach(item => {
      if (filter === 'all' || item.dataset.category === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });
  });
});

/* ===== 8. MODAL POPUP ===== */
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const modalBody = document.getElementById('modalBody');

function openModal(content) {
  if (!modalOverlay || !modalBody) return;
  modalBody.innerHTML = content;
  modalOverlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  if (!modalOverlay) return;
  modalOverlay.classList.remove('open');
  document.body.style.overflow = '';
}

if (modalClose) modalClose.addEventListener('click', closeModal);
if (modalOverlay) {
  modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) closeModal();
  });
}

// Service card modal trigger
document.querySelectorAll('.service-card').forEach(card => {
  const btn = card.querySelector('.btn');
  if (btn) {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const title = card.querySelector('h3')?.textContent || '';
      const desc = card.querySelector('p')?.textContent || '';
      const price = card.querySelector('.service-price')?.textContent || '';
      openModal(`
        <h2 style="font-family:'Playfair Display',serif;font-size:1.6rem;margin-bottom:12px;color:var(--text)">${title}</h2>
        <p style="color:var(--text-light);margin-bottom:16px;line-height:1.8">${desc}</p>
        <p style="font-weight:700;color:var(--green);font-size:1.1rem;margin-bottom:20px">From ${price}</p>
        <p style="color:var(--text-light);font-size:0.9rem;line-height:1.8">To book this experience, please contact us via the <a href="contact.html" style="color:var(--green);font-weight:600">Contact page</a> or call us at <strong>+250 788 000 000</strong>. Our team will help you plan an unforgettable itinerary.</p>
        <a href="contact.html" style="display:inline-flex;align-items:center;gap:8px;margin-top:20px;padding:12px 24px;background:var(--green);color:#fff;border-radius:50px;font-weight:600;font-size:0.9rem;">Book Now <i class="fas fa-arrow-right"></i></a>
      `);
    });
  }
});

// Gallery lightbox
document.querySelectorAll('.gallery-item').forEach(item => {
  item.addEventListener('click', () => {
    const img = item.querySelector('img');
    const caption = item.dataset.caption || '';
    if (img) {
      openModal(`
        <img src="${img.src}" alt="${caption}" style="width:100%;border-radius:10px;margin-bottom:12px;" />
        ${caption ? `<p style="text-align:center;color:var(--text-light);font-style:italic">${caption}</p>` : ''}
      `);
    }
  });
});

/* ===== 9. NAVBAR SCROLL EFFECT ===== */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  if (!navbar) return;
  if (window.scrollY > 50) {
    navbar.style.boxShadow = '0 4px 24px rgba(0,0,0,0.12)';
  } else {
    navbar.style.boxShadow = '0 2px 20px rgba(0,0,0,0.07)';
  }
});

/* ===== 10. SCROLL FADE-IN ANIMATION ===== */
const fadeEls = document.querySelectorAll('.fade-in');
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => entry.target.classList.add('visible'), i * 80);
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });
fadeEls.forEach(el => observer.observe(el));

/* ===== NEWSLETTER FORM ===== */
const newsletterForm = document.getElementById('newsletterForm');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('nlEmail');
    if (emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput.value)) {
      openModal(`
        <div style="text-align:center;padding:20px">
          <div style="font-size:3rem;margin-bottom:16px">🎉</div>
          <h2 style="font-family:'Playfair Display',serif;color:var(--text);margin-bottom:10px">Thank You!</h2>
          <p style="color:var(--text-light)">You've subscribed to VisitRwanda updates. We'll send you the best travel tips and offers!</p>
        </div>
      `);
      newsletterForm.reset();
    }
  });
}

console.log('VisitRwanda – Front-End Dev Practical Exam 2026 | Rwanda Polytechnic – Musanze College');
