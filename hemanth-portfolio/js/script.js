// 1. Typing effect
const words = [
  "Computer Science Student",
  "Python Developer",
  "AI Enthusiast",
  "Cybersecurity Learner",
  "Full Stack Developer"
];
let i = 0, j = 0, del = false;
const el = document.getElementById("typing");

function typeEffect() {
  if (!el) return;
  if (!del) {
    el.textContent = words[i].slice(0, ++j);
    if (j === words[i].length) {
      del = true;
      setTimeout(typeEffect, 1500); // Wait on full word
      return;
    }
  } else {
    el.textContent = words[i].slice(0, --j);
    if (j === 0) {
      del = false;
      i = (i + 1) % words.length;
    }
  }
  setTimeout(typeEffect, del ? 50 : 100);
}
typeEffect();

// 2. Mouse Glow tracking
const mouseGlow = document.getElementById('mouseGlow');
if (mouseGlow) {
  window.addEventListener('mousemove', (e) => {
    mouseGlow.style.left = e.clientX + 'px';
    mouseGlow.style.top = e.clientY + 'px';
  });
}

// 3. Navbar scroll effect
const navbar = document.getElementById('navbar');
if (navbar) {
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

// 4. Highlight current navigation link on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');

window.addEventListener('scroll', () => {
  let current = '';
  sections.forEach(section => {
    const sectionTop = section.offsetTop;
    if (window.pageYOffset >= sectionTop - 150) {
      current = section.getAttribute('id');
    }
  });

  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href').slice(1) === current) {
      link.classList.add('active');
    }
  });
});

// 5. Mobile Hamburger Navigation Toggle
const menuToggle = document.getElementById('menuToggle');
const navLinksContainer = document.getElementById('nav-links');

if (menuToggle && navLinksContainer) {
  menuToggle.addEventListener('click', () => {
    const isOpen = navLinksContainer.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', isOpen);
  });

  // Close menu when link is clicked
  navLinksContainer.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      navLinksContainer.classList.remove('open');
      menuToggle.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', false);
    });
  });
}
