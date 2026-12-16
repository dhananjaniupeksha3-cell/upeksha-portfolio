// Theme Toggle
const themeBtn = document.getElementById('theme-btn');
const root = document.documentElement;
const savedTheme = localStorage.getItem('ud-theme') || 'dark';
root.setAttribute('data-theme', savedTheme);
setIcon(savedTheme);

themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('ud-theme', next);
  setIcon(next);
});

function setIcon(theme) {
  themeBtn.querySelector('i').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Mobile Menu
const menuBtn = document.getElementById('menu-btn');
const navLinks = document.getElementById('nav-links');
menuBtn.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navLinks.classList.remove('open')));

// Project Filter
const filterBtns = document.querySelectorAll('.f-btn');
const projectCards = document.querySelectorAll('.p-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const selected = btn.dataset.filter;

    projectCards.forEach(card => {
      card.style.display = (selected === 'all' || card.dataset.project === selected) ? 'flex' : 'none';
    });
  });
});

// Contact Form
const form = document.getElementById('contact-form');
const formMsg = document.getElementById('form-msg');

form.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const email = document.getElementById('email').value.trim();
  const message = document.getElementById('message').value.trim();

  if (!name || !email || !message) {
    formMsg.style.color = '#f87171';
    formMsg.textContent = 'Please fill in all fields.';
    return;
  }

  formMsg.style.color = '#34d399';
  formMsg.textContent = 'Opening your email client...';
  window.location.href = `mailto:dhananjaniupeksha3@gmail.com?subject=${encodeURIComponent('Portfolio Message from ' + name)}&body=${encodeURIComponent(message + '\n\nFrom: ' + email)}`;
});
