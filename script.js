// Theme Switcher
const themeBtn = document.getElementById('theme-toggle');
const root = document.documentElement;
const saved = localStorage.getItem('ud-theme') || 'dark';
root.setAttribute('data-theme', saved);
setThemeIcon(saved);

themeBtn.addEventListener('click', () => {
  const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  root.setAttribute('data-theme', next);
  localStorage.setItem('ud-theme', next);
  setThemeIcon(next);
});

function setThemeIcon(theme) {
  themeBtn.querySelector('i').className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// Mobile Menu
const menuBtn = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');
menuBtn.addEventListener('click', () => navMenu.classList.toggle('open'));
navMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => navMenu.classList.remove('open')));

// Project Filter
const pills = document.querySelectorAll('.filter-pill');
const cards = document.querySelectorAll('.proj-card');

pills.forEach(pill => {
  pill.addEventListener('click', () => {
    pills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
    const filter = pill.dataset.filter;
    cards.forEach(card => {
      card.style.display = (filter === 'all' || card.dataset.cat === filter) ? 'flex' : 'none';
    });
  });
});

// Case Study Modal
const cases = {
  transit: {
    tag: 'Transit & Mapping',
    title: 'Lanka Transit Pro',
    html: `
      <p>Smart public transport web platform built for Sri Lankan commuters to explore routes, compare fares, view distance charts, book seats, and generate QR e-tickets.</p>
      <ul>
        <li>Interactive maps powered by Leaflet.js and community live location updates.</li>
        <li>Route and fare visualizations built with Chart.js and Bootstrap 5.</li>
      </ul>
    `
  },
  medicare: {
    tag: 'Telemedicine & Cloud',
    title: 'MediCare+',
    html: `
      <p>Multi-role healthcare platform supporting Patient, Doctor, Pharmacist, and Admin portals with Supabase backend integration.</p>
      <ul>
        <li>Video consultation workflows and AI-assisted symptom checking.</li>
        <li>Smart pharmacy inventory and QR electronic prescription verification.</li>
      </ul>
    `
  },
  fintrack: {
    tag: 'Personal Finance',
    title: 'FinTrack',
    html: `
      <p>Personal expense and budget management system built with PHP, MySQL, JavaScript, and Chart.js.</p>
      <ul>
        <li>Tracks monthly budgets, savings goals, and spending analytics.</li>
        <li>Includes dark/light mode support and CSV report export.</li>
      </ul>
    `
  }
};

const modal = document.getElementById('case-modal');
const mTag = document.getElementById('m-tag');
const mTitle = document.getElementById('m-title');
const mBody = document.getElementById('m-body');
const mClose = document.getElementById('modal-x');

document.querySelectorAll('.open-case').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = cases[btn.dataset.id];
    if (!item) return;
    mTag.textContent = item.tag;
    mTitle.textContent = item.title;
    mBody.innerHTML = item.html;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  });
});

function closeCaseModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

mClose.addEventListener('click', closeCaseModal);
modal.addEventListener('click', e => { if (e.target === modal) closeCaseModal(); });

// Contact Form
const cForm = document.getElementById('c-form');
const cStatus = document.getElementById('c-status');

cForm.addEventListener('submit', e => {
  e.preventDefault();
  const name = document.getElementById('c-name').value.trim();
  const email = document.getElementById('c-email').value.trim();
  const msg = document.getElementById('c-msg').value.trim();

  if (!name || !email || !msg) {
    cStatus.style.color = '#f87171';
    cStatus.textContent = 'Please complete all fields.';
    return;
  }

  cStatus.style.color = '#34d399';
  cStatus.textContent = 'Opening your email client...';
  window.location.href = `mailto:dhananjaniupeksha3@gmail.com?subject=${encodeURIComponent('Portfolio Contact from ' + name)}&body=${encodeURIComponent(msg + '\n\nFrom: ' + email)}`;
});
