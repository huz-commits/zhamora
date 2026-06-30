/* ═══════════════════════════════════════════
   NAURA HIJAB — script.js
   Semua logika interaktif ada di sini
═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────
     1. NAVBAR — Scroll Effect & Mobile Toggle
  ────────────────────────────────────────── */
  const navbar   = document.getElementById('navbar');
  const toggle   = document.getElementById('navToggle');
  const navMenu  = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Tambah class .scrolled saat halaman di-scroll
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  // Buka/tutup menu mobile
  toggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
  });

  // Tutup menu saat klik salah satu link
  navLinks.forEach(link => {
    link.addEventListener('click', () => navMenu.classList.remove('open'));
  });


  /* ──────────────────────────────────────────
     2. HERO CAROUSEL — Auto-play + Dots
  ────────────────────────────────────────── */
  const slides  = document.querySelectorAll('.hero-slide');
  const dots    = document.querySelectorAll('.dot');
  let current   = 0;
  let autoTimer = null;

  function goToSlide(index) {
    // Hapus active dari semua slide & dot
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');

    // Set index baru (loop kembali ke 0 kalau sudah habis)
    current = (index + slides.length) % slides.length;

    // Aktifkan slide & dot baru
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAuto() {
    // Otomatis pindah slide setiap 5 detik
    autoTimer = setInterval(() => goToSlide(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(autoTimer);
    startAuto();
  }

  // Klik dots untuk pindah manual
  dots.forEach(dot => {
    dot.addEventListener('click', () => {
      goToSlide(parseInt(dot.dataset.index));
      resetAuto();
    });
  });

  // Mulai autoplay
  startAuto();


  /* ──────────────────────────────────────────
     3. PRODUCT SLIDERS (New Arrival & All Collection)
        — Tombol Panah + Touch/Mouse Drag
  ────────────────────────────────────────── */
  function initSlider(trackId, prevBtnId, nextBtnId) {
    const track   = document.getElementById(trackId);
    const prevBtn = document.getElementById(prevBtnId);
    const nextBtn = document.getElementById(nextBtnId);

    if (!track || !prevBtn || !nextBtn) return;

    const scrollAmount = 300; // piksel per klik tombol

    prevBtn.addEventListener('click', () => {
      track.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
    });

    nextBtn.addEventListener('click', () => {
      track.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    });

    // ─── Touch Swipe Support (untuk HP) ───
    let startX = 0;
    let scrollLeft = 0;
    let isDragging = false;

    track.addEventListener('touchstart', (e) => {
      startX = e.touches[0].pageX;
      scrollLeft = track.scrollLeft;
    }, { passive: true });

    track.addEventListener('touchmove', (e) => {
      const dx = e.touches[0].pageX - startX;
      track.scrollLeft = scrollLeft - dx;
    }, { passive: true });

    // ─── Mouse Drag Support (untuk desktop) ───
    track.addEventListener('mousedown', (e) => {
      isDragging = true;
      startX = e.pageX - track.offsetLeft;
      scrollLeft = track.scrollLeft;
      track.style.cursor = 'grabbing';
    });

    document.addEventListener('mouseup', () => {
      isDragging = false;
      track.style.cursor = 'grab';
    });

    track.addEventListener('mousemove', (e) => {
      if (!isDragging) return;
      e.preventDefault();
      const x = e.pageX - track.offsetLeft;
      const dx = x - startX;
      track.scrollLeft = scrollLeft - dx;
    });
  }

  // Inisialisasi slider New Arrival
  initSlider('arrivalTrack', 'arrivalPrev', 'arrivalNext');

  // Inisialisasi slider All Collection
  initSlider('collectionTrack', 'collectionPrev', 'collectionNext');


  /* ──────────────────────────────────────────
     4. SCROLL REVEAL — Elemen muncul saat di-scroll
  ────────────────────────────────────────── */
  // Tambahkan class .reveal ke semua elemen yang ingin dianimasikan
  const revealTargets = document.querySelectorAll(
    '.product-card, .testi-card, .section-header, .about-wrap, .footer-col'
  );

  revealTargets.forEach(el => el.classList.add('reveal'));

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry, i) => {
        if (entry.isIntersecting) {
          // Tambahkan delay kecil agar muncul berurutan (stagger effect)
          setTimeout(() => {
            entry.target.classList.add('visible');
          }, i * 80);
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  revealTargets.forEach(el => revealObserver.observe(el));


  /* ──────────────────────────────────────────
     5. SMOOTH ACTIVE NAV LINK berdasarkan scroll posisi
  ────────────────────────────────────────── */
  const sections = document.querySelectorAll('section[id]');

  function setActiveLink() {
    const scrollY = window.scrollY + 100;
    sections.forEach(section => {
      const sTop = section.offsetTop;
      const sH   = section.offsetHeight;
      const id   = section.getAttribute('id');
      const link = document.querySelector(`.nav-link[href="#${id}"]`);
      if (link) {
        link.style.color = (scrollY >= sTop && scrollY < sTop + sH)
          ? 'var(--bronze)'
          : '';
      }
    });
  }

  window.addEventListener('scroll', setActiveLink, { passive: true });

}); // end DOMContentLoaded
