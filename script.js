const menu = document.querySelector('.menu');
const themeToggle = document.querySelector('.theme-toggle');
function updateThemeButton() {
  const isLight = document.documentElement.dataset.theme === 'light';
  const label = isLight ? 'Switch to dark theme' : 'Switch to light theme';
  themeToggle.setAttribute('aria-label', label);
  themeToggle.title = label;
  document.querySelector('meta[name="theme-color"]').content = isLight ? '#ffffff' : '#151318';
}
themeToggle.addEventListener('click', () => {
  const theme = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('gy-theme-v2', theme); } catch {}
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
  const body = 'Name: ' + name + '\nBudget: ' + document.querySelector('#budget').value.trim() + '\nDeadline: ' + document.querySelector('#deadline').value.trim() + '\nService: ' + service + '\n\nProject details:\n' + details;
  window.location.href = 'mailto:gyserivces.owner@gmail.com?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
});
document.querySelector('#year').textContent = new Date().getFullYear();

const compareRange = document.querySelector('#compare-range');
const compare = document.querySelector('#compare');
compareRange.addEventListener('input', () => compare.style.setProperty('--split', compareRange.value + '%'));

const preview = document.querySelector('#preview-dialog');
const previewContent = document.querySelector('#preview-content');
const previewTitle = document.querySelector('#preview-title');
const previewEnquire = document.querySelector('#preview-enquire');
let previewKind = '';
let previewName = '';
function openPreview(name, kind, content) {
  previewName = name;
  previewKind = kind;
  previewTitle.textContent = name;
  previewContent.replaceChildren(content);
  preview.showModal();
}
document.querySelectorAll('[data-preview]').forEach(card => {
  card.addEventListener('click', () => {
    const image = document.createElement('img');
    image.src = card.dataset.preview;
    image.alt = card.querySelector('img').alt;
    openPreview(card.dataset.title, card.dataset.kind, image);
  });
});
document.querySelectorAll('.template').forEach(card => {
  const sample = card.querySelector('.sample');
  const link = card.querySelector('[data-service]');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'preview-template';
  button.textContent = 'Preview design';
  card.insertBefore(button, link);
  button.addEventListener('click', () => {
    openPreview(card.querySelector('h3').textContent, link.dataset.service, sample.cloneNode(true));
  });
});
document.querySelector('.close-preview').addEventListener('click', () => preview.close());
preview.addEventListener('click', event => { if (event.target === preview) preview.close(); });
previewEnquire.addEventListener('click', () => {
  document.querySelector('#service').value = previewKind;
  const details = document.querySelector('#details');
  if (!details.value.trim()) details.value = 'I would like to enquire about ' + previewName + '.';
  preview.close();
});
document.querySelectorAll('[data-package]').forEach(link => link.addEventListener('click', () => {
  const details = document.querySelector('#details');
  if (!details.value.trim()) details.value = 'I would like a quote for the ' + link.dataset.package + ' package.';
}));
