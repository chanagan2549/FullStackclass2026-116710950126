document.addEventListener('DOMContentLoaded', () => {
  // 1. Dynamic Footer Year
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const iconOpen = document.getElementById('menu-icon-open');
  const iconClose = document.getElementById('menu-icon-close');

  function toggleMobileMenu(forceClose = false) {
    if (!mobileMenuBtn || !mobileMenu) return;
    const isExpanded = mobileMenuBtn.getAttribute('aria-expanded') === 'true';
    const shouldOpen = forceClose ? false : !isExpanded;

    mobileMenuBtn.setAttribute('aria-expanded', String(shouldOpen));
    mobileMenu.classList.toggle('hidden', !shouldOpen);
    if (iconOpen) iconOpen.classList.toggle('hidden', shouldOpen);
    if (iconClose) iconClose.classList.toggle('hidden', !shouldOpen);
  }

  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => toggleMobileMenu());
  }

  // 3. Smooth Scroll with Sticky Header Offset
  const navbarHeight = 82;
  document.querySelectorAll('.nav-scroll').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (!targetId || !targetId.startsWith('#')) return;

      const targetEl = document.querySelector(targetId);
      if (!targetEl) return;

      e.preventDefault();
      toggleMobileMenu(true);

      const top =
        targetId === '#home'
          ? 0
          : targetEl.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  // 4. Active Nav Link Highlight on Scroll
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');

  if (sections.length > 0 && navLinks.length > 0) {
    const highlightNav = () => {
      const scrollPos = window.scrollY + 135;
      sections.forEach((section) => {
        const top = section.offsetTop;
        const height = section.offsetHeight;
        const id = section.getAttribute('id');

        if (scrollPos >= top && scrollPos < top + height) {
          navLinks.forEach((link) => {
            link.classList.toggle('active', link.dataset.section === id);
          });
        }
      });
    };

    window.addEventListener('scroll', highlightNav, { passive: true });
    highlightNav();
  }

  // 5. Hotbar Portfolio Category Filter
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      projectCards.forEach((card) => {
        const cardCategory = card.dataset.category || '';
        const shouldShow = category === 'all' || cardCategory.includes(category);
        card.classList.toggle('hidden-card', !shouldShow);
      });
    });
  });

  // 6. Scroll Reveal Animation
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // 7. Cute Interactive XP Collector on Character Card
  const xpBtn = document.getElementById('xp-collect-btn');
  const xpLevelEl = document.getElementById('xp-level');
  const xpPopContainer = document.getElementById('xp-pop-container');

  if (xpBtn && xpLevelEl) {
    let level = 23;
    xpBtn.addEventListener('click', () => {
      level += 1;
      xpLevelEl.textContent = `LV.${level}`;

      if (xpPopContainer) {
        const pop = document.createElement('span');
        pop.textContent = '+1 XP!';
        pop.className =
          'xp-pop pointer-events-none absolute -top-2 right-2 font-pixel text-xs font-bold text-lime-600';
        xpPopContainer.appendChild(pop);
        setTimeout(() => pop.remove(), 900);
      }
    });
  }

  // 8. Book & Quill Contact Form Handler (contact.html)
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');

  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      const name = document.getElementById('sender-name')?.value.trim();
      const email = document.getElementById('sender-email')?.value.trim();
      const message = document.getElementById('sender-message')?.value.trim();

      if (!name || !email || !message) {
        formFeedback.textContent = 'อุ๊ย! กรุณากรอกข้อมูลให้ครบทุกช่องก่อนส่งสมุดบันทึกนะครับ';
        formFeedback.className =
          'mt-4 border-[3px] border-[#2b2118] bg-[#ffe4e6] px-4 py-3 text-sm font-medium text-[#9f1239]';
        return;
      }

      const subject = encodeURIComponent(`ข้อความจากเว็บโปรไฟล์: ${name}`);
      const body = encodeURIComponent(
        `ชื่อผู้ติดต่อ: ${name}\nอีเมลติดต่อกลับ: ${email}\n\nข้อความ:\n${message}`
      );
      window.location.href = `mailto:chanagan.mon@gmail.com?subject=${subject}&body=${body}`;

      formFeedback.innerHTML =
        '<i class="fa-solid fa-check mr-2 text-emerald-700"></i>กำลังเปิดแอปอีเมลเพื่อส่งข้อความถึง chanagan.mon@gmail.com ครับ!';
      formFeedback.className =
        'mt-4 border-[3px] border-[#2b2118] bg-[#dcfce7] px-4 py-3 text-sm font-medium text-[#166534]';

      contactForm.reset();
    });
  }
});
