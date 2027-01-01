const root = document.documentElement;

const getSavedTheme = () => {
  try { return localStorage.getItem('theme'); } catch (error) { return null; }
};

const savedTheme = getSavedTheme();
root.dataset.theme = savedTheme || 'dark';

const themeToggle = document.getElementById('theme-toggle');
const updateThemeLabel = () => {
  if (!themeToggle) return;
  const isDark = root.dataset.theme !== 'light';
  themeToggle.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
};

updateThemeLabel();

themeToggle?.addEventListener('click', () => {
  const next = root.dataset.theme === 'light' ? 'dark' : 'light';
  root.dataset.theme = next;
  try { localStorage.setItem('theme', next); } catch (error) {}
  updateThemeLabel();
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealItems.forEach((item, index) => {
    item.style.transitionDelay = `${Math.min(index % 3, 2) * 70}ms`;
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach((item) => item.classList.add('visible'));
}

const header = document.querySelector('.site-header');
const updateHeader = () => header?.classList.toggle('is-scrolled', window.scrollY > 80);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const navLinks = document.querySelectorAll('.nav a[href^="#"]');
const menuToggle = document.getElementById('menu-toggle');
const mobileNav = document.querySelector('.nav');
menuToggle?.addEventListener('click', () => {
  const open = !mobileNav?.classList.contains('open');
  mobileNav?.classList.toggle('open', open);
  menuToggle.classList.toggle('open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
navLinks?.forEach((link) => link.addEventListener('click', () => {
  mobileNav?.classList.remove('open');
  menuToggle?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

if (window.matchMedia('(pointer:fine)').matches) {
  let pointerFrame;
  window.addEventListener('pointermove', (event) => {
    cancelAnimationFrame(pointerFrame);
    pointerFrame = requestAnimationFrame(() => {
      document.body.style.setProperty('--mouse-x', `${(event.clientX / window.innerWidth * 100).toFixed(2)}%`);
      document.body.style.setProperty('--mouse-y', `${(event.clientY / window.innerHeight * 100).toFixed(2)}%`);
    });
  }, { passive: true });
}

const navSections = [...navLinks].map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
if (navLinks.length && 'IntersectionObserver' in window) {
  const navObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`));
      }
    });
  }, { rootMargin: '-35% 0px -55%', threshold: 0 });
  navSections.forEach((section) => navObserver.observe(section));
}

const orbit = document.querySelector('.hero-orbit');
const profileCard = document.querySelector('.profile-card');

if (orbit && profileCard && window.matchMedia('(pointer:fine)').matches) {
  orbit.addEventListener('pointermove', (event) => {
    const rect = orbit.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    profileCard.style.transform = `rotate(${4 + x * 5}deg) translate(${x * 8}px, ${y * 8}px)`;
  });

  orbit.addEventListener('pointerleave', () => {
    profileCard.style.transform = '';
  });
}
