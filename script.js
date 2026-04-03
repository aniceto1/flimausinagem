// =====================
// F.LIMA USINAGEM — Scripts
// =====================

document.addEventListener('DOMContentLoaded', () => {

  // --- Nav scroll effect ---
  const nav = document.getElementById('nav');
  const handleScroll = () => {
    nav.classList.toggle('nav--scrolled', window.scrollY > 60);
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // --- Mobile toggle ---
  const mobileToggle = document.getElementById('mobileToggle');
  mobileToggle.addEventListener('click', () => {
    nav.classList.toggle('nav--open');
  });

  // Close mobile menu on link click
  document.querySelectorAll('.nav__links a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('nav--open');
    });
  });

  // --- Scroll animations (IntersectionObserver) ---
  const animatedEls = document.querySelectorAll('[data-animate]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay) || 0;
        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.15,
    rootMargin: '0px 0px -40px 0px'
  });

  animatedEls.forEach(el => observer.observe(el));

  // --- Counter animation ---
  const counters = document.querySelectorAll('[data-count]');

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.count);
        const duration = 2000;
        const start = performance.now();

        const animate = (now) => {
          const elapsed = now - start;
          const progress = Math.min(elapsed / duration, 1);
          // Ease out cubic
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = Math.round(target * eased).toLocaleString('pt-BR');

          if (progress < 1) {
            requestAnimationFrame(animate);
          }
        };

        requestAnimationFrame(animate);
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => counterObserver.observe(el));

  // --- Smooth scroll for anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});

// --- Form handler ---
function handleSubmit(e) {
  e.preventDefault();
  const form = e.target;
  const nome = form.querySelector('#nome').value.trim();
  const email = form.querySelector('#email').value.trim();
  const telefone = form.querySelector('#telefone').value.trim();
  const mensagem = form.querySelector('#mensagem').value.trim();

  const linhas = [
    '📋 *SOLICITAÇÃO DE ORÇAMENTO — F.Lima Usinagem*',
    '─────────────────────────',
    `👤 *Nome:* ${nome}`,
    `📧 *E-mail:* ${email}`,
    telefone ? `📱 *Telefone:* ${telefone}` : null,
    '─────────────────────────',
    `📝 *Descrição do projeto / necessidade:*`,
    mensagem,
    '─────────────────────────',
    '_Mensagem enviada pelo site flima.com.br_',
  ].filter(Boolean).join('\n');

  const waUrl = `https://wa.me/5511998972972?text=${encodeURIComponent(linhas)}`;
  window.open(waUrl, '_blank', 'noopener,noreferrer');
}
