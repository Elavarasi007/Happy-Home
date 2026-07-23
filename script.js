/* =====================================================
   CHENNAI HAPPY HOMES — INTERACTIONS
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  /* =====================================================
   ENQUIRY POPUP
===================================================== */

const enquiryModal = document.getElementById("enquiryModal");
const openEnquiry = document.getElementById("openEnquiry");
const closePopup = document.getElementById("closePopup");

if (openEnquiry && enquiryModal && closePopup) {

    // Open Popup
    openEnquiry.addEventListener("click", function (e) {
        e.preventDefault();
        enquiryModal.classList.add("show");
        document.body.style.overflow = "hidden";
    });

    // Close Popup
    closePopup.addEventListener("click", function () {
        enquiryModal.classList.remove("show");
        document.body.style.overflow = "";
    });

    // Close when clicking outside popup
    enquiryModal.addEventListener("click", function (e) {
        if (e.target === enquiryModal) {
            enquiryModal.classList.remove("show");
            document.body.style.overflow = "";
        }
    });

    // Close with ESC key
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
            enquiryModal.classList.remove("show");
            document.body.style.overflow = "";
        }
    });

    /* Buyer / Seller Tabs */

    const tabButtons = document.querySelectorAll(".tab-btn");
    const popupForms = document.querySelectorAll(".popup-form");

    tabButtons.forEach(button => {

        button.addEventListener("click", function () {

            tabButtons.forEach(btn => btn.classList.remove("active"));
            popupForms.forEach(form => form.classList.remove("active"));

            this.classList.add("active");

            document
                .getElementById(this.dataset.target)
                .classList.add("active");

        });

    });

}
/* Hero Slider */
const heroSlides = document.querySelectorAll(".hero-slide");

let current = 0;

function changeHero(){

    heroSlides[current].classList.remove("active");

    current++;

    if(current >= heroSlides.length){

        current = 0;

    }

    heroSlides[current].classList.add("active");

}

setInterval(changeHero,5000);
  /* ---------- Mobile Nav Toggle ---------- */
  const hamburger = document.getElementById('hamburger');
  const mainNav = document.getElementById('mainNav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mainNav.classList.toggle('open');
  });

  // close mobile nav when a link is clicked
  mainNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mainNav.classList.remove('open');
    });
  });

  /* ---------- Sticky Header Shrink on Scroll ---------- */
  const header = document.getElementById('mainHeader');
  const scrollTopBtn = document.getElementById('scrollTopBtn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 60) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }

    if (window.scrollY > 500) {
      scrollTopBtn.classList.add('show');
    } else {
      scrollTopBtn.classList.remove('show');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ---------- Scroll Reveal Animation ---------- */
  const animatedEls = document.querySelectorAll('[data-animate]');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('in-view');
        }, i * 90);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  animatedEls.forEach(el => observer.observe(el));

  /* ---------- Active Nav Link on Scroll ---------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav > a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  });

  /* ---------- Video Tour Slider ---------- */
  const videoGrid = document.getElementById('videoGrid');
  const sliderLeft = document.getElementById('sliderLeft');
  const sliderRight = document.getElementById('sliderRight');

  const scrollSlider = (grid, direction) => {
    const card = grid.querySelector('.video-card');
    if (!card) return;
    const cardWidth = card.offsetWidth + 22; // gap
    grid.scrollBy({ left: direction * cardWidth, behavior: 'smooth' });
  };

  if (sliderLeft && sliderRight) {
    videoGrid.style.overflowX = 'auto';
    videoGrid.style.scrollBehavior = 'smooth';
    videoGrid.style.scrollbarWidth = 'none';

    sliderLeft.addEventListener('click', () => scrollSlider(videoGrid, -1));
    sliderRight.addEventListener('click', () => scrollSlider(videoGrid, 1));
  }

  /* ---------- Video Play Click (demo alert) ---------- */
  document.querySelectorAll('.video-card').forEach(card => {
    card.addEventListener('click', () => {
      const title = card.querySelector('p').textContent;
      showToast(`▶ Playing: ${title}`);
    });
  });

  /* ---------- Testimonial Slider ---------- */
  const testiGrid = document.getElementById('testiGrid');
  const testiLeft = document.getElementById('testiLeft');
  const testiRight = document.getElementById('testiRight');

  if (testiLeft && testiRight) {
    testiGrid.style.overflowX = 'auto';
    testiGrid.style.scrollBehavior = 'smooth';

    testiLeft.addEventListener('click', () => scrollSlider(testiGrid, -1));
    testiRight.addEventListener('click', () => scrollSlider(testiGrid, 1));
  }

  /* ---------- Search Form ---------- */
  const searchForm = document.getElementById('searchForm');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const values = Array.from(searchForm.querySelectorAll('select')).map(s => s.value);
    showToast(`Searching: ${values.join(' | ')}`);
  });

  /* ---------- Contact Form ---------- */
  const contactForm = document.getElementById('contactForm');
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    showToast('✔ Message sent! We will get back to you shortly.');
    contactForm.reset();
  });

  /* ---------- Toast Notification ---------- */
  function showToast(message) {
    let toast = document.querySelector('.toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.className = 'toast';
      document.body.appendChild(toast);

      // inject minimal toast styling
      const style = document.createElement('style');
      style.textContent = `
        .toast{
          position:fixed;
          bottom:30px;
          left:50%;
          transform:translateX(-50%) translateY(20px);
          background:#0b3d2e;
          color:#fff;
          padding:14px 26px;
          border-radius:8px;
          font-family:'Poppins',sans-serif;
          font-size:.88rem;
          box-shadow:0 10px 30px rgba(0,0,0,.25);
          opacity:0;
          transition:all .35s ease;
          z-index:2000;
          max-width:90%;
          text-align:center;
        }
        .toast.show{
          opacity:1;
          transform:translateX(-50%) translateY(0);
        }
      `;
      document.head.appendChild(style);
    }
    toast.textContent = message;
    toast.classList.add('show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(() => toast.classList.remove('show'), 3000);
  }

  /* ---------- Smooth Anchor Scroll (offset for sticky header) ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId.length > 1) {
        const target = document.querySelector(targetId);
        if (target) {
          e.preventDefault();
          const offset = 110;
          const top = target.getBoundingClientRect().top + window.scrollY - offset;
          window.scrollTo({ top, behavior: 'smooth' });
        }
      }
    });
  });

});
document.querySelectorAll(".video-card").forEach(card => {
    card.addEventListener("click", () => {
        window.open(card.dataset.video, "_blank");
    });
});