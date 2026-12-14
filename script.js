// =========================================
// 1. Dark / Light Theme Toggle
// =========================================
const themeToggleBtn = document.getElementById('theme-toggle');
const htmlEl = document.documentElement;
const savedTheme = localStorage.getItem('portfolio-theme') || 'light';

htmlEl.setAttribute('data-theme', savedTheme);
updateThemeIcon(savedTheme);

themeToggleBtn.addEventListener('click', () => {
  const current = htmlEl.getAttribute('data-theme');
  const next = current === 'light' ? 'dark' : 'light';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  updateThemeIcon(next);
});

function updateThemeIcon(theme) {
  const icon = themeToggleBtn.querySelector('i');
  icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
}

// =========================================
// 2. Mobile Navigation Menu
// =========================================
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const navLinks = document.getElementById('nav-links');

mobileMenuBtn.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('active');
  });
});

// =========================================
// 3. Project Category Filtering
// =========================================
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const category = btn.getAttribute('data-filter');
    projectCards.forEach(card => {
      const cardCats = card.getAttribute('data-category');
      if (category === 'all' || cardCats.includes(category)) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// =========================================
// 4. Project Case Study Modal
// =========================================
const projectDetails = {
  transit: {
    title: 'Lanka Transit Pro — Smart Public Transit & Live Tracker',
    tag: 'Full-Stack & GIS Mapping',
    body: `
      <p><strong>System Overview:</strong> An all-island Sri Lankan public transport web platform designed to help daily commuters track buses and trains, compare fares, and book seats digitally.</p>
      <ul>
        <li><strong>Interactive Route Mapping:</strong> Built with Leaflet.js to visualize train lines, bus corridors, and live community-reported locations.</li>
        <li><strong>Fare & Distance Analytics:</strong> Integrated Chart.js charts comparing travel distances, scenic routes, and ticket pricing.</li>
        <li><strong>E-Ticket Generation:</strong> Automated seat booking flow generating scannable QR e-tickets for passengers.</li>
      </ul>
    `
  },
  medicare: {
    title: 'MediCare+ — Multi-Role Telemedicine & Smart Pharmacy System',
    tag: 'Healthcare & Cloud Database',
    body: `
      <p><strong>System Overview:</strong> A unified clinic and pharmacy management platform streamlining communication across four distinct user roles: Patients, Doctors, Pharmacists, and Administrators.</p>
      <ul>
        <li><strong>Role-Based Dashboards:</strong> Dedicated portals for appointment booking, clinical consultations, stock control, and system administration.</li>
        <li><strong>AI Symptom Checker:</strong> Preliminary symptom triage helping patients identify relevant medical departments before booking.</li>
        <li><strong>QR Prescription Verification:</strong> Digital prescriptions backed by Supabase allowing pharmacists to verify authenticity and dispense medication accurately.</li>
      </ul>
    `
  },
  fintrack: {
    title: 'FinTrack — Personal Expense & Budget Manager',
    tag: 'FinTech & Data Visualization',
    body: `
      <p><strong>System Overview:</strong> A personal financial tracking web application built to help users manage monthly budgets, control category-level spending, and achieve savings goals.</p>
      <ul>
        <li><strong>Visual Analytics:</strong> Interactive Chart.js breakdowns illustrating income vs. expense ratios and category distributions.</li>
        <li><strong>Budget & Goal Tracking:</strong> Real-time progress indicators warning users when approaching monthly spending limits.</li>
        <li><strong>Usability & Export:</strong> Includes responsive Dark/Light themes and one-click CSV data export for spreadsheet analysis.</li>
      </ul>
    `
  }
};

const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalTag = document.getElementById('modal-tag');
const modalBody = document.getElementById('modal-body');
const modalClose = document.getElementById('modal-close');

document.querySelectorAll('.view-details-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const key = btn.getAttribute('data-project');
    const data = projectDetails[key];
    if (data) {
      modalTitle.textContent = data.title;
      modalTag.textContent = data.tag;
      modalBody.innerHTML = data.body;
      modal.classList.add('open');
      modal.setAttribute('aria-hidden', 'false');
    }
  });
});

modalClose.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});

function closeModal() {
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
}

// =========================================
// 5. Contact Form Validation & Mailto Handler
// =========================================
const contactForm = document.getElementById('contact-form');
const formFeedback = document.getElementById('form-feedback');

contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('sender-name').value.trim();
  const email = document.getElementById('sender-email').value.trim();
  const message = document.getElementById('sender-message').value.trim();

  if (!name || !email || !message) {
    formFeedback.style.color = '#ef4444';
    formFeedback.textContent = 'Please fill in all required fields before sending.';
    return;
  }

  formFeedback.style.color = '#10b981';
  formFeedback.textContent = 'Opening your default email client to send the message...';

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
  window.location.href = `mailto:dhananjaniupeksha3@gmail.com?subject=${subject}&body=${body}`;
});