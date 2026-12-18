const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');
const dots = document.querySelectorAll('.dot');
const pill = document.querySelector('.pill');
const menu = document.querySelector('.menu');
const burger = document.querySelector('.burger');

let currentIndex = 0;

// Déplace le fond jaune (pill) sous l'élément ciblé
function movePill(targetLink) {
  if (!targetLink) return;

  const targetRect = targetLink.getBoundingClientRect();
  const menuRect = menu.getBoundingClientRect();

  pill.style.width = `${targetRect.width}px`;
  pill.style.height = `${targetRect.height}px`;
  pill.style.left = `${targetRect.left - menuRect.left}px`;
  pill.style.top = `${targetRect.top - menuRect.top}px`;
  pill.style.transform = 'none';

  navLinks.forEach(link => link.classList.remove('has-pill'));
  targetLink.classList.add('has-pill');
}

// Met à jour la classe active sur les liens et indicateurs
function setActive(index) {
  currentIndex = index;

  navLinks.forEach((link, i) => {
    link.classList.toggle('active', i === index);
  });

  dots.forEach((dot, i) => {
    dot.classList.toggle('active', i === index);
  });

  movePill(navLinks[index]);
}

// Défilement fluide vers une section
function scrollToSection(section) {
  window.scrollTo({
    top: section.offsetTop,
    behavior: 'smooth'
  });
}

// 1. Clic sur les liens de navigation
navLinks.forEach((link, index) => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    scrollToSection(sections[index]);
    document.body.classList.remove('menu-open');
  });

  // 4. Survol : la pill glisse sous le lien survolé
  link.addEventListener('mouseenter', () => {
    movePill(link);
  });
});

// Au départ de la souris du menu, la pill revient sur le lien actif
menu.addEventListener('mouseleave', () => {
  movePill(navLinks[currentIndex]);
});

// Clic sur les indicateurs (points à droite)
dots.forEach((dot, index) => {
  dot.addEventListener('click', () => {
    scrollToSection(sections[index]);
  });
});

// 2. Détection de la section visible au milieu de l'écran lors du défilement
window.addEventListener('scroll', () => {
  const middle = window.innerHeight / 2;

  sections.forEach((section, index) => {
    const rect = section.getBoundingClientRect();
    if (rect.top <= middle && rect.bottom >= middle) {
      if (index !== currentIndex) {
        setActive(index);
      }
    }
  });
});

// 5. Navigation au clavier (flèches haut/bas + Échap pour fermer le menu mobile)
window.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowDown' && currentIndex < sections.length - 1) {
    e.preventDefault();
    scrollToSection(sections[currentIndex + 1]);
  } else if (e.key === 'ArrowUp' && currentIndex > 0) {
    e.preventDefault();
    scrollToSection(sections[currentIndex - 1]);
  } else if (e.key === 'Escape') {
    document.body.classList.remove('menu-open');
  }
});

// Menu burger mobile
burger.addEventListener('click', () => {
  document.body.classList.toggle('menu-open');
  // Recalcule la position de la pill après l'ouverture du menu
  if (document.body.classList.contains('menu-open')) {
    setTimeout(() => movePill(navLinks[currentIndex]), 50);
  }
});

// Initialisation au chargement et au redimensionnement
window.addEventListener('load', () => setActive(0));
window.addEventListener('resize', () => movePill(navLinks[currentIndex]));
