const navLinks = document.querySelectorAll('[data-nav]');
const currentPath = window.location.pathname.split('/').pop() || 'index.html';

navLinks.forEach((link) => {
  const target = link.getAttribute('href');
  if (!target) return;
  const normalized = target.split('/').pop();
  if (normalized === currentPath) {
    link.classList.add('is-active');
  }
});
