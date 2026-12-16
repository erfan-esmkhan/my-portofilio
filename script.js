(() => {
  const body = document.body;
  const themeToggle = document.getElementById('themeToggle');
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');
  const progress = document.getElementById('scrollProgress');
  const year = document.getElementById('year');

  // Restore the visitor's preferred color theme.
  const savedTheme = localStorage.getItem('portfolio-theme');
  if (savedTheme === 'light') body.classList.add('light-theme');
  const updateThemeIcon = () => {
    themeToggle.innerHTML = body.classList.contains('light-theme')
      ? '<i class="bx bx-sun"></i>'
      : '<i class="bx bx-moon"></i>';
  };
  updateThemeIcon();
  themeToggle.addEventListener('click', () => {
    body.classList.toggle('light-theme');
    localStorage.setItem('portfolio-theme', body.classList.contains('light-theme') ? 'light' : 'dark');
    updateThemeIcon();
  });

  // Mobile navigation.
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.innerHTML = isOpen ? '<i class="bx bx-x"></i>' : '<i class="bx bx-menu"></i>';
  });
  document.querySelectorAll('.nav-link, .brand, .hero-actions a, .scroll-cue, .back-top').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.innerHTML = '<i class="bx bx-menu"></i>';
    });
  });

  // Scroll progress and active section state.
  const sections = [...document.querySelectorAll('main section[id]')];
  const navItems = [...document.querySelectorAll('.nav-link')];
  const onScroll = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    progress.style.width = (scrollable > 0 ? window.scrollY / scrollable * 100 : 0) + '%';
    let activeId = 'home';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 170) activeId = section.id;
    });
    navItems.forEach(link => link.classList.toggle('active', link.getAttribute('href') === '#' + activeId));
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Reveal elements as they enter the viewport.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach((element, index) => {
    element.style.transitionDelay = (index % 4) * 70 + 'ms';
    revealObserver.observe(element);
  });

  // Keep the footer year current.
  year.textContent = new Date().getFullYear();
})();