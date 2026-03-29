/* ==========================================================
   PORTOFOLIO PRIBADI — script.js
   Author : Annisa Rahma Fathia
   ========================================================== */

/* ----------------------------------------------------------
   1. CUSTOM CURSOR
   ---------------------------------------------------------- */
const cursor     = document.getElementById('cursor');
const cursorRing = document.getElementById('cursorRing');

let mouseX = 0, mouseY = 0;
let ringX  = 0, ringY  = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;

  // Titik mengikuti mouse langsung
  cursor.style.left = mouseX + 'px';
  cursor.style.top  = mouseY + 'px';
});

// Animasi ring dengan requestAnimationFrame (lebih halus dari setTimeout)
function animateRing() {
  // Lerp (linear interpolation) agar ring sedikit tertinggal
  ringX += (mouseX - ringX) * 0.12;
  ringY += (mouseY - ringY) * 0.12;

  cursorRing.style.left = ringX + 'px';
  cursorRing.style.top  = ringY + 'px';

  requestAnimationFrame(animateRing);
}
animateRing();

// Perbesar cursor saat hover elemen interaktif
const hoverTargets = document.querySelectorAll(
  'a, button, .gallery-item, .hobi-card, .family-card, .bio-item, .timeline-item, .dream-list li'
);

hoverTargets.forEach((el) => {
  el.addEventListener('mouseenter', () => {
    cursor.style.width      = '16px';
    cursor.style.height     = '16px';
    cursorRing.style.width  = '50px';
    cursorRing.style.height = '50px';
    cursorRing.style.opacity = '0.35';
  });

  el.addEventListener('mouseleave', () => {
    cursor.style.width      = '10px';
    cursor.style.height     = '10px';
    cursorRing.style.width  = '36px';
    cursorRing.style.height = '36px';
    cursorRing.style.opacity = '0.5';
  });
});

// Sembunyikan cursor saat mouse keluar dari window
document.addEventListener('mouseleave', () => {
  cursor.style.opacity     = '0';
  cursorRing.style.opacity = '0';
});

document.addEventListener('mouseenter', () => {
  cursor.style.opacity     = '1';
  cursorRing.style.opacity = '0.5';
});


/* ----------------------------------------------------------
   2. NAVBAR
   ---------------------------------------------------------- */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
const scrollTopBtn = document.getElementById('scrollTop');

window.addEventListener('scroll', () => {
  const scrollY = window.scrollY;

  // Shadow navbar
  navbar.classList.toggle('scrolled', scrollY > 20);

  // Tombol scroll-to-top
  if (scrollTopBtn) {
    scrollTopBtn.classList.toggle('visible', scrollY > 400);
  }

  updateActiveNav();
}, { passive: true });

// Toggle menu mobile
hamburger.addEventListener('click', (e) => {
  e.stopPropagation();
  navLinks.classList.toggle('open');
});

// Tutup menu saat link diklik
document.querySelectorAll('.nav-links a').forEach((link) => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
  });
});

// Tutup menu jika klik di luar
document.addEventListener('click', (e) => {
  if (!navbar.contains(e.target)) {
    navLinks.classList.remove('open');
  }
});


/* ----------------------------------------------------------
   3. ACTIVE NAV LINK
   ---------------------------------------------------------- */
function updateActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  let currentId  = '';

  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 100) {
      currentId = section.id;
    }
  });

  document.querySelectorAll('.nav-links a').forEach((link) => {
    const href = link.getAttribute('href');
    link.classList.toggle('active', href === '#' + currentId);
  });
}


/* ----------------------------------------------------------
   4. FADE-IN ON SCROLL (IntersectionObserver)
   ---------------------------------------------------------- */
const fadeObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Berhenti observasi setelah elemen terlihat (efisiensi)
        fadeObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold:  0.08,
    rootMargin: '0px 0px -50px 0px',
  }
);

document.querySelectorAll('.fade-in').forEach((el) => {
  fadeObserver.observe(el);
});


/* ----------------------------------------------------------
   5. LIGHTBOX GALLERY
   ---------------------------------------------------------- */

/**
 * Buka lightbox
 * @param {string} title - Judul foto
 * @param {string} desc  - Deskripsi foto
 */
function openLightbox(title, desc) {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  document.getElementById('lightboxTitle').textContent = title;
  document.getElementById('lightboxDesc').textContent  = desc;

  lightbox.classList.add('active');
  document.body.style.overflow = 'hidden';
}


/**
 * Tutup lightbox
 */
function closeLightbox(e) {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;

  const isBackdropClick = e && e.target === lightbox;
  const isCloseBtn      = e && e.currentTarget?.id === 'lightboxClose';
  const isDirectCall    = !e;

  if (isBackdropClick || isCloseBtn || isDirectCall) {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
  }
}

const lightboxEl    = document.getElementById('lightbox');
const lightboxClose = document.getElementById('lightboxClose');

if (lightboxEl)    lightboxEl.addEventListener('click', closeLightbox);
if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});


/* ----------------------------------------------------------
   6. SCROLL TO TOP
   ---------------------------------------------------------- */
if (scrollTopBtn) {
  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


/* ----------------------------------------------------------
   7. INISIALISASI SAAT HALAMAN DIMUAT
   ---------------------------------------------------------- */
window.addEventListener('load', () => {
  // Tampilkan elemen Home langsung tanpa menunggu scroll
  const homeElements = document.querySelectorAll('#home .fade-in');
  homeElements.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('visible');
    }, 150 + i * 80);
  });

  updateActiveNav();
});