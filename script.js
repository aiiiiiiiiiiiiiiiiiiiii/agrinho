// ===== MENU MOBILE =====
const navToggle = document.getElementById('navToggle');
const nav = document.getElementById('nav');

navToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('is-open');
  navToggle.setAttribute('aria-expanded', isOpen);
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', false);
  });
});

// ===== REVEAL AO ROLAR A PÁGINA =====
const revealTargets = document.querySelectorAll(
  '.section__inner, .theme-banner .section__inner, .card, .fact-list li'
);

revealTargets.forEach((el) => el.classList.add('reveal'));

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealTargets.forEach((el) => observer.observe(el));

// ===== BALANÇA DO EQUILÍBRIO =====
const slider = document.getElementById('balanceSlider');
const beamGroup = document.getElementById('beamGroup');
const message = document.getElementById('scaleMessage');

const MAX_TILT_DEGREES = 18;

function updateScale(value) {
  // value vai de 0 (tudo produção) a 100 (tudo meio ambiente)
  const centered = value - 50; // -50 a 50
  const angle = (centered / 50) * MAX_TILT_DEGREES;

  beamGroup.setAttribute('transform', `rotate(${angle} 200 60)`);

  if (Math.abs(centered) <= 6) {
    message.textContent = 'Equilíbrio perfeito! Produção e natureza caminham juntas.';
  } else if (centered < -6 && centered >= -30) {
    message.textContent = 'Foco em produção: cuidado para não esgotar o solo e a água.';
  } else if (centered < -30) {
    message.textContent = 'Produção em excesso: o meio ambiente está sobrecarregado.';
  } else if (centered > 6 && centered <= 30) {
    message.textContent = 'Foco em preservação: ótimo, mas a produção de alimentos também importa.';
  } else {
    message.textContent = 'Preservação total: sem produção, como alimentamos as cidades?';
  }
}

slider.addEventListener('input', (event) => {
  updateScale(Number(event.target.value));
});

updateScale(Number(slider.value));
