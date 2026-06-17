// ===============================
// Theme toggle
// ===============================
(function () {
  const t = document.querySelector('[data-theme-toggle]');
  const r = document.documentElement;
  let d = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
  r.setAttribute('data-theme', d);

  const renderIcon = (mode) => {
    return mode === 'dark'
      ? '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></svg>'
      : '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  };

  if (t) {
    t.innerHTML = renderIcon(d);
    t.addEventListener('click', () => {
      d = d === 'dark' ? 'light' : 'dark';
      r.setAttribute('data-theme', d);
      t.setAttribute('aria-label', d === 'dark' ? 'ライトモードに切り替え' : 'ダークモードに切り替え');
      t.innerHTML = renderIcon(d);
    });
  }
})();

// ===============================
// Sticky header scroll state
// ===============================
(function () {
  const header = document.getElementById('header');
  if (!header) return;
  const onScroll = () => {
    header.setAttribute('data-scrolled', window.scrollY > 16 ? 'true' : 'false');
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ===============================
// Mobile nav
// ===============================
(function () {
  const toggle = document.getElementById('navToggle');
  const nav = document.querySelector('.nav');
  const mobile = document.getElementById('navMobile');
  if (!toggle || !nav || !mobile) return;

  const close = () => {
    nav.setAttribute('data-mobile-open', 'false');
  };

  toggle.addEventListener('click', () => {
    const isOpen = nav.getAttribute('data-mobile-open') === 'true';
    nav.setAttribute('data-mobile-open', String(!isOpen));
  });

  mobile.querySelectorAll('a').forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && close());
})();

// ===============================
// Scroll reveal (IntersectionObserver)
// ===============================
(function () {
  const items = document.querySelectorAll('.reveal');
  if (!items.length || !('IntersectionObserver' in window)) {
    items.forEach((i) => i.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );
  items.forEach((i) => io.observe(i));
})();

// ===============================
// Contact form
// FormSubmit (https://formsubmit.co) へ通常POST送信。
// AJAX送信にして、送信完了と同時にサイト上に成功メッセージを表示。
// ===============================
(function () {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('formSuccess');
  if (!form) return;

  form.addEventListener('submit', async (e) => {
    // FormSubmitのAJAXエンドポイントを使うため、デフォルト送信を止めてfetchで送る
    e.preventDefault();

    const name = form.querySelector('#name').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();
    if (!name || !email || !message) {
      form.reportValidity();
      return;
    }

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalLabel = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>送信中...</span>';

    try {
      const formData = new FormData(form);
      const res = await fetch('https://formsubmit.co/ajax/yuto.katsu2810@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData,
      });
      if (!res.ok) throw new Error('send failed');

      success.classList.add('active');
      form.reset();
      setTimeout(() => success.classList.remove('active'), 8000);
    } catch (err) {
      success.classList.add('active');
      success.style.background = 'transparent';
      success.style.borderColor = 'var(--color-accent)';
      success.style.color = 'var(--color-accent)';
      success.textContent = '送信に失敗しました。お手数ですが yuto.katsu2810@gmail.com まで直接メールをお送りください。';
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalLabel;
    }
  });
})();
