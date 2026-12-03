// Simple, dependency-free interactions for a first-year learner to customize.
document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  const themeButton = document.querySelector('.theme-toggle');
  const backTop = document.querySelector('#back-top');

  // Mobile menu opens on tap and closes after a navigation choice.
  menuButton.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', open);
    menuButton.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  });
  navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  }));

  // Save the selected color theme for the next visit.
  if (localStorage.getItem('portfolio-theme') === 'light') document.body.classList.add('light-theme');
  updateThemeLabel();
  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
    localStorage.setItem('portfolio-theme', document.body.classList.contains('light-theme') ? 'light' : 'dark');
    updateThemeLabel();
  });
  function updateThemeLabel() {
    const light = document.body.classList.contains('light-theme');
    themeButton.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
    themeButton.title = light ? 'Switch to dark mode' : 'Switch to light mode';
    themeButton.textContent = light ? '☾' : '☼';
  }

  // Reveal sections as they enter the screen.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => revealObserver.observe(item));
  } else revealItems.forEach(item => item.classList.add('visible'));

  // Highlight the navigation link for the section in view.
  const sections = document.querySelectorAll('main section[id]');
  const navObserver = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) navLinks.querySelectorAll('a').forEach(link =>
      link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
  }), { rootMargin: '-35% 0px -55% 0px' });
  sections.forEach(section => navObserver.observe(section));

  // Cycle through a few short phrases beside the degree title.
  const role = document.querySelector('#typed-role');
  const roles = ['Student', 'Curious learner', 'Future builder'];
  let roleIndex = 0;
  setInterval(() => { roleIndex = (roleIndex + 1) % roles.length; role.textContent = roles[roleIndex]; }, 2400);

  // Offer an easy route back to the top on long pages.
  window.addEventListener('scroll', () => backTop.classList.toggle('visible', window.scrollY > 500));
  backTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  // Validate locally only. No message is sent or stored.
  const form = document.querySelector('#contact-form');
  const feedback = document.querySelector('#form-feedback');
  form.addEventListener('submit', event => {
    event.preventDefault();
    feedback.className = 'form-feedback';
    if (!form.checkValidity()) {
      form.reportValidity();
      feedback.textContent = 'Please complete each field with a valid email and a message of at least 10 characters.';
      feedback.classList.add('error');
      return;
    }
    feedback.textContent = 'Looks good! This demo does not send messages. Add a backend or mail service to receive submissions.';
    feedback.classList.add('success');
  });
  document.querySelector('#year').textContent = new Date().getFullYear();
});
