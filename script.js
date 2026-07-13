const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.site-nav');
const quoteForm = document.querySelector('#quote-form');
const formStatus = document.querySelector('#form-status');
const lightbox = document.querySelector('#lightbox');

const updateHeader = () => header.classList.toggle('scrolled', window.scrollY > 24);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

menuToggle.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-expanded', String(!open));
  nav.classList.toggle('open', !open);
  document.body.classList.toggle('menu-open', !open);
});

nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  menuToggle.setAttribute('aria-expanded', 'false');
  nav.classList.remove('open');
  document.body.classList.remove('menu-open');
}));

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px' });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

document.querySelectorAll('.project').forEach(project => {
  project.addEventListener('click', () => {
    const image = lightbox.querySelector('img');
    image.src = project.dataset.image;
    image.alt = project.querySelector('img').alt;
    lightbox.querySelector('p').textContent = project.dataset.title;
    lightbox.showModal();
  });
});

lightbox.querySelector('.lightbox-close').addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});

quoteForm.addEventListener('submit', event => {
  event.preventDefault();
  const data = new FormData(quoteForm);
  const subject = `Ajánlatkérés – ${data.get('name')}`;
  const body = [
    `Név: ${data.get('name')}`,
    `Telefonszám: ${data.get('phone')}`,
    `E-mail: ${data.get('email')}`,
    '',
    'Projekt rövid leírása:',
    data.get('message')
  ].join('\n');

  formStatus.textContent = 'Megnyitjuk a levelezőprogramját…';
  window.location.href = `mailto:imobaukft@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});

document.querySelector('#year').textContent = new Date().getFullYear();
