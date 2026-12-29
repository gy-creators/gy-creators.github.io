const menu = document.querySelector('.menu');
const themeToggle = document.querySelector('.theme-toggle');
function updateThemeButton() {
  const isLight = document.documentElement.dataset.theme === 'light';
  const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
  document.querySelector('meta[name="theme-color"]').content = isLight ? '#f7f3fa' : '#151318';
}
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('gy-theme', theme); } catch {}
  updateThemeButton();
});
updateThemeButton();
const nav = document.querySelector('#navigation');
menu.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menu.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menu.setAttribute('aria-expanded', 'false');
}));
document.querySelectorAll('[data-service]').forEach(link => link.addEventListener('click', () => {
  document.querySelector('#service').value = link.dataset.service;
}));
document.querySelector('#contact-form').addEventListener('submit', event => {
  event.preventDefault();
  const name = document.querySelector('#name').value.trim();
  const service = document.querySelector('#service').value;
  const details = document.querySelector('#details').value.trim();
  const subject = 'Project enquiry — ' + service;
  const body = 'Name: ' + name + '\nService: ' + service + '\n\nProject details:\n' + details;
  window.location.href = 'mailto:gyserivces.owner@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
document.querySelector('#year').textContent = new Date().getFullYear();
