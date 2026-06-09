/* ============================
   Nithin A V — Portfolio main.js
============================ */

document.addEventListener('DOMContentLoaded', () => {
  /* ---- Loader ---- */
  const loader = document.getElementById('loader');
  const bar = document.getElementById('loaderBar');
  const pct = document.getElementById('loaderPct');
  let p = 0;
  const tick = setInterval(() => {
    p += Math.random() * 12 + 4;
    if (p >= 100) { p = 100; clearInterval(tick); setTimeout(() => loader.classList.add('hidden'), 400); }
    bar.style.width = p + '%';
    pct.textContent = Math.floor(p) + '%';
  }, 110);

  /* ---- Year ---- */
  document.getElementById('year').textContent = new Date().getFullYear();

  /* ---- Scroll progress ---- */
  const scrollBar = document.getElementById('scrollBar');
  const onScroll = () => {
    const h = document.documentElement.scrollHeight - window.innerHeight;
    scrollBar.style.width = h > 0 ? (window.scrollY / h * 100) + '%' : '0%';
    document.getElementById('mainNav').classList.toggle('scrolled', window.scrollY > 30);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- Cursor glow ---- */
  const glow = document.getElementById('cursorGlow');
  if (glow && !matchMedia('(pointer: coarse)').matches) {
    window.addEventListener('mousemove', (e) => {
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    });
  }

  /* ---- Theme toggle ---- */
  const themeBtn = document.getElementById('themeToggle');
  const stored = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', stored);
  themeBtn.innerHTML = stored === 'dark' ? '<i class="bi bi-moon-stars"></i>' : '<i class="bi bi-sun"></i>';
  themeBtn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    themeBtn.innerHTML = next === 'dark' ? '<i class="bi bi-moon-stars"></i>' : '<i class="bi bi-sun"></i>';
  });

  /* ---- Typewriter ---- */
  const tw = document.getElementById('typewriter');
  const phrases = ['ECE Engineer', 'Web Developer', 'VLSI Enthusiast', 'Embedded Tinkerer'];
  let phraseIdx = 0, charIdx = 0, deleting = false;
  function type() {
    const word = phrases[phraseIdx];
    tw.textContent = word.slice(0, charIdx);
    if (!deleting && charIdx < word.length) { charIdx++; setTimeout(type, 80); }
    else if (deleting && charIdx > 0) { charIdx--; setTimeout(type, 40); }
    else {
      deleting = !deleting;
      if (!deleting) phraseIdx = (phraseIdx + 1) % phrases.length;
      setTimeout(type, deleting ? 1400 : 200);
    }
  }
  type();

  /* ---- Reveal on scroll ---- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

  /* ---- Counters ---- */
  const countIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const el = e.target;
      const target = +el.dataset.count;
      const suffix = el.dataset.suffix || '';
      let cur = 0;
      const step = Math.max(1, Math.floor(target / 40));
      const iv = setInterval(() => {
        cur += step;
        if (cur >= target) { cur = target; clearInterval(iv); }
        el.textContent = cur + suffix;
      }, 30);
      countIO.unobserve(el);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('[data-count]').forEach(el => countIO.observe(el));

  /* ---- Skill bars ---- */
  const skillIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const row = e.target;
      row.querySelector('.bar i').style.width = row.dataset.skill + '%';
      skillIO.unobserve(row);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll('.skill-row').forEach(r => skillIO.observe(r));

  /* ---- Tilt for project cards ---- */
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `translateY(-8px) perspective(900px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => { card.style.transform = ''; });
  });

  /* ---- Smooth nav close on mobile click ---- */
  document.querySelectorAll('.navbar-nav .nav-link').forEach(a => {
    a.addEventListener('click', () => {
      const collapse = document.getElementById('navItems');
      if (collapse.classList.contains('show')) {
        new bootstrap.Collapse(collapse).hide();
      }
    });
  });

  /* ---- To top ---- */
  document.getElementById('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

  /* ---- Contact form ---- */
  const form = document.getElementById('contactForm');
  const errBox = document.getElementById('cfError');
  const submitButton = form.querySelector('button[type="submit"]');
  const FORM_ENDPOINT = 'https://formspree.io/f/xykazabk'; // Replace with your Formspree endpoint

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    errBox.textContent = '';
    errBox.classList.remove('text-success');
    errBox.classList.add('text-danger');
    const name = document.getElementById('cfName').value.trim();
    const email = document.getElementById('cfEmail').value.trim();
    const msg = document.getElementById('cfMsg').value.trim();
    if (!name) return errBox.textContent = '! Name required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return errBox.textContent = '! Valid email required';
    if (msg.length < 5) return errBox.textContent = '! Tell me a bit more';

    submitButton.disabled = true;
    const originalButtonHtml = submitButton.innerHTML;
    submitButton.innerHTML = '<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>Sending...';

    try {
      const response = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
        },
        body: JSON.stringify({ name, email, message: msg }),
      });

      const result = await response.json();
      if (!response.ok || result?.ok === false) {
        throw new Error(result?.error || 'Submission failed');
      }

      errBox.classList.remove('text-danger');
      errBox.classList.add('text-success');
      errBox.textContent = 'Message sent successfully. Thanks!';
      form.reset();
    } catch (error) {
      errBox.classList.remove('text-success');
      errBox.classList.add('text-danger');
      errBox.textContent = 'Unable to send message. Please try again later.';
      console.error('Contact form submission failed:', error);
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButtonHtml;
    }
  });

  /* ---- GSAP scroll animations ---- */
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray('.section-title').forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: 'top 85%' },
        y: 50, opacity: 0, duration: 1, ease: 'power3.out'
      });
    });
    gsap.to('.hero-content', {
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: true },
      y: 120, opacity: 0
    });
  }
});
