document.addEventListener('DOMContentLoaded', function () {
  const hamburger = document.getElementById('hamburger');
  const navLinksContainer = document.getElementById('navLinks');
  const navLinks = document.querySelectorAll('.nav-links a');
  const navbar = document.querySelector('.navbar');
  const sections = document.querySelectorAll('main section[id]');

  function toggleMenu() {
    const expanded = hamburger.getAttribute('aria-expanded') === 'true';
    hamburger.setAttribute('aria-expanded', String(!expanded));
    navLinksContainer.classList.toggle('active');
  }

  hamburger.addEventListener('click', toggleMenu);

  navLinks.forEach((link) => {
    link.addEventListener('click', function (e) {
      // smooth scroll with offset for fixed navbar
      e.preventDefault();
      const href = this.getAttribute('href');
      if (!href || href.charAt(0) !== '#') return;
      const target = document.querySelector(href);
      const offset = navbar.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset - 8;
      window.scrollTo({ top, behavior: 'smooth' });

      // close mobile menu
      navLinksContainer.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Highlight active nav link on scroll
  function setActiveLink() {
    const scrollPos = window.scrollY + navbar.offsetHeight + 10;
    let currentId = '';
    sections.forEach((section) => {
      if (section.offsetTop <= scrollPos) {
        currentId = section.getAttribute('id');
      }
    });
    navLinks.forEach((a) => {
      a.classList.toggle('active', a.getAttribute('href') === `#${currentId}`);
    });
  }

  window.addEventListener('scroll', function () {
    if (window.scrollY > 40) navbar.classList.add('scrolled');
    else navbar.classList.remove('scrolled');
    setActiveLink();
  });

  // Initialize
  setActiveLink();
});
