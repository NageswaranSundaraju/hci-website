// Dark & Light Mode Toggle (Accessibility Feature)
const themeBtn = document.getElementById('theme-toggle');
const themeTooltip = document.getElementById('theme-tooltip');
const currentTheme = localStorage.getItem('theme') || 'dark';
document.documentElement.setAttribute('data-theme', currentTheme);

function updateThemeText(theme) {
  if (themeBtn) {
    themeBtn.textContent = theme === 'dark' ? '☀ Light Mode' : '☾ Dark Mode';
  }
  if (themeTooltip) {
    themeTooltip.textContent =
      theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  }
}
updateThemeText(currentTheme);

// Show tooltip briefly on first visit as an onboarding hint
if (themeTooltip && !localStorage.getItem('themeHintSeen')) {
  setTimeout(() => {
    themeTooltip.classList.add('show-hint');
    setTimeout(() => {
      themeTooltip.classList.remove('show-hint');
      localStorage.setItem('themeHintSeen', 'true');
    }, 4000);
  }, 800);
}

// Mobile Navigation Menu Toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (menuToggle && navLinks) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.textContent = isOpen ? '✕' : '☰';
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.textContent = '☰';
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

if (themeBtn) {
  themeBtn.addEventListener('click', () => {
    const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
    const nextTheme = isDark ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', nextTheme);
    localStorage.setItem('theme', nextTheme);
    updateThemeText(nextTheme);
    if (themeTooltip) themeTooltip.classList.remove('show-hint');
  });
}
// Project Filter Logic (Page 3)
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.getAttribute('data-filter');

    projectCards.forEach(card => {
      const category = card.getAttribute('data-category');
      if (filter === 'all' || category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// Project Detail Modal (Page 3)
const modal = document.getElementById('project-modal');
const modalTitle = document.getElementById('modal-title');
const modalCat = document.getElementById('modal-cat');
const modalDesc = document.getElementById('modal-desc');
const modalTech = document.getElementById('modal-tech');
const modalImg = document.getElementById('modal-img');
const modalClose = document.querySelector('.modal-close');

projectCards.forEach(card => {
  card.addEventListener('click', () => {
    if (!modal) return;
    modalTitle.textContent = card.getAttribute('data-title');
    modalCat.textContent = card.getAttribute('data-category').toUpperCase();
    modalDesc.textContent = card.getAttribute('data-full-desc');
    modalTech.textContent = card.getAttribute('data-tech');

    const imgSrc = card.getAttribute('data-img');
    if (imgSrc && modalImg) {
      modalImg.src = imgSrc;
      modalImg.alt = card.getAttribute('data-title');
      modalImg.style.display = 'block';
    } else if (modalImg) {
      modalImg.style.display = 'none';
    }

    modal.classList.add('open');
  });
});

if (modalClose) {
  modalClose.addEventListener('click', () => modal.classList.remove('open'));
}
if (modal) {
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('open');
  });
}


