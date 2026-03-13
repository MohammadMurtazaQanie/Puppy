/* ============================================================
   PuppyBelgique — App JavaScript
   ============================================================ */

// ---- Load puppy photos from Dog CEO public API ----
function loadDogPhoto(img) {
  const breed = img.dataset.breed;
  // dog.ceo uses /breed/{main}/{sub} for sub-breeds, /breed/{main} for top-level
  const parts = breed.split('/');
  const url = parts.length === 2
    ? `https://dog.ceo/api/breed/${parts[0]}/${parts[1]}/images/random`
    : `https://dog.ceo/api/breed/${parts[0]}/images/random`;

  fetch(url)
    .then(r => r.json())
    .then(data => {
      if (data.status === 'success') {
        img.src = data.message;
        img.onload = () => {
          img.classList.add('loaded');
          img.closest('.puppy-img').classList.add('img-loaded');
        };
      }
    })
    .catch(() => {
      img.closest('.puppy-img').classList.add('img-loaded');
    });
}

document.querySelectorAll('.puppy-photo').forEach(loadDogPhoto);

// ---- Navbar scroll effect ----
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// ---- Mobile hamburger menu ----
const hamburger = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');

hamburger.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  hamburger.setAttribute('aria-expanded', isOpen);
  const [s1, s2] = hamburger.querySelectorAll('span');
  if (isOpen) {
    s1.style.cssText = 'transform: rotate(45deg) translate(5px, 5px)';
    s2.style.cssText = 'transform: rotate(-45deg) translate(5px, -5px)';
  } else {
    s1.style.cssText = '';
    s2.style.cssText = '';
  }
});

mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    hamburger.querySelectorAll('span').forEach(s => s.style.cssText = '');
  });
});

// ---- Puppy filter ----
const filterBtns = document.querySelectorAll('.filter-btn');
const puppyCards = document.querySelectorAll('.puppy-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    puppyCards.forEach(card => {
      card.classList.toggle('hidden', filter !== 'all' && card.dataset.size !== filter);
    });
  });
});

// ---- Scroll-triggered fade-in (CSS class based) ----
const fadeEls = document.querySelectorAll(
  '.puppy-card, .promise-card, .breed-item, .testimonial'
);

const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

fadeEls.forEach(el => {
  el.classList.add('fade-up');
  io.observe(el);
});

// ---- Contact form ----
const contactForm = document.getElementById('contactForm');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const btn = contactForm.querySelector('.btn-submit');
  btn.textContent = 'Sending…';
  btn.disabled = true;
  setTimeout(() => {
    btn.textContent = 'Send Enquiry';
    btn.disabled = false;
    contactForm.reset();
    modalOverlay.classList.add('open');
  }, 800);
});

modalClose.addEventListener('click', () => modalOverlay.classList.remove('open'));
modalOverlay.addEventListener('click', e => {
  if (e.target === modalOverlay) modalOverlay.classList.remove('open');
});

// ---- Active nav highlight ----
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(l => l.removeAttribute('style'));
      const a = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
      if (a) { a.style.color = 'var(--forest)'; a.style.fontWeight = '500'; }
    }
  });
}, { threshold: 0.35 }).observe.bind(
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.removeAttribute('style'));
        const a = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (a) { a.style.color = 'var(--forest)'; a.style.fontWeight = '500'; }
      }
    });
  }, { threshold: 0.35 })
);

sections.forEach(s => {
  new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(l => l.removeAttribute('style'));
        const a = document.querySelector(`.nav-links a[href="#${entry.target.id}"]`);
        if (a) { a.style.color = 'var(--forest)'; a.style.fontWeight = '500'; }
      }
    });
  }, { threshold: 0.35 }).observe(s);
});
