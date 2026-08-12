(function () {
  'use strict';

  // Hero 3D floating cubes background
  const stage = document.getElementById('hero3d');
  if (stage) {
    const COLORS = ['#111111', '#555555', '#888888', '#e4e4e7', '#333333', '#222222'];
    const count = window.innerWidth < 640 ? 10 : 18;

    for (let i = 0; i < count; i++) {
      const b = document.createElement('div');
      b.className = 'float-cube';
      const size = 10 + Math.random() * 30;
      b.style.width = size + 'px';
      b.style.height = size + 'px';
      b.style.left = Math.random() * 100 + '%';
      b.style.top = Math.random() * 100 + '%';
      b.style.background = COLORS[i % COLORS.length];
      b.style.opacity = 0.12 + Math.random() * 0.2;
      b.style.animationDuration = 12 + Math.random() * 16 + 's';
      b.style.animationDelay = -Math.random() * 16 + 's';
      stage.appendChild(b);
    }

    stage.addEventListener('mousemove', e => {
      const x = (e.clientX / window.innerWidth - 0.5) * 30;
      const y = (e.clientY / window.innerHeight - 0.5) * 30;
      stage.style.transform = 'rotateY(' + x + 'deg) rotateX(' + -y + 'deg)';
      stage.style.transformStyle = 'preserve-3d';
    });
  }

  // Nav scroll + active link
  const nav = document.getElementById('nav');
  const links = document.querySelectorAll('.nav-links a');
  const toggle = document.getElementById('navToggle');
  const menu = document.getElementById('navLinks');

  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 10);
    const fromTop = window.scrollY + 120;
    links.forEach(a => {
      const sec = document.querySelector(a.getAttribute('href'));
      if (sec && sec.offsetTop <= fromTop && sec.offsetTop + sec.offsetHeight > fromTop) {
        links.forEach(l => l.classList.remove('active'));
        a.classList.add('active');
      }
    });
  }, { passive: true });

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      menu.classList.toggle('open');
      toggle.innerHTML = menu.classList.contains('open')
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
    });
  }

  // Reveal on scroll
  const revealEls = document.querySelectorAll('[data-reveal]');
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        en.target.classList.add('visible');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.12 });
  revealEls.forEach(el => io.observe(el));

  // Cart
  let cart = [];
  const cartBar = document.getElementById('cartBar');
  const cartText = document.getElementById('cartText');

  function showToast(msg) {
    let t = document.querySelector('.toast');
    if (!t) {
      t = document.createElement('div');
      t.className = 'toast';
      document.body.appendChild(t);
    }
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 2600);
  }

  function updateCart() {
    const n = cart.reduce((s, it) => s + it.qty, 0);
    if (cartText) cartText.textContent = 'Cart: ' + n + ' item' + (n === 1 ? '' : 's');
  }

  document.querySelectorAll('[data-product]').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-product');
      const price = parseInt(btn.getAttribute('data-price'), 10);
      const found = cart.find(i => i.name === name);
      if (found) found.qty++;
      else cart.push({ name, price, qty: 1 });
      updateCart();
      showToast('Added: ' + name + ' (₹' + price.toLocaleString('en-IN') + ')');
    });
  });

  if (cartBar) cartBar.addEventListener('click', () => {
    if (!cart.length) { showToast('Cart is empty'); return; }
    const items = cart.map(i => i.name + ' x' + i.qty + ' = ₹' + (i.price * i.qty).toLocaleString('en-IN')).join(', ');
    const total = cart.reduce((s, i) => s + i.price * i.qty, 0);
    showToast('Total: ₹' + total.toLocaleString('en-IN'));
  });

  // Year
  document.getElementById('year').textContent = new Date().getFullYear();
})();