// Sliders
document.querySelectorAll('.top_ten_slider, .row_slider').forEach((slider) => {
  const list = slider.querySelector('.top_ten_list, .row_list');
  const prev = slider.querySelector('.slider_btn_prev');
  const next = slider.querySelector('.slider_btn_next');
  if (!list || !prev || !next) return;

  const update = () => {
    prev.disabled = list.scrollLeft <= 1;
    next.disabled = list.scrollLeft + list.clientWidth >= list.scrollWidth - 1;
  };

  prev.addEventListener('click', () =>
    list.scrollBy({ left: -list.clientWidth * 0.75, behavior: 'smooth' })
  );
  next.addEventListener('click', () =>
    list.scrollBy({ left: list.clientWidth * 0.75, behavior: 'smooth' })
  );

  list.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
});

// Banner sliders
(() => {
  const slider = document.querySelector('.new_series_slider');
  if (!slider) return;

  const list = slider.querySelector('.new_series_list');
  const prev = slider.querySelector('.slider_btn_prev');
  const next = slider.querySelector('.slider_btn_next');
  const dots = slider.querySelectorAll('.new_series_dot');
  const count = list.children.length;

  const current = () => Math.round(list.scrollLeft / list.clientWidth);

  const update = () => {
    const i = current();
    prev.disabled = i <= 0;
    next.disabled = i >= count - 1;
    dots.forEach((d, n) => d.classList.toggle('new_series_dot_active', n === i));
  };

  prev.addEventListener('click', () =>
    list.scrollTo({ left: (current() - 1) * list.clientWidth, behavior: 'smooth' })
  );
  next.addEventListener('click', () =>
    list.scrollTo({ left: (current() + 1) * list.clientWidth, behavior: 'smooth' })
  );

  list.addEventListener('scroll', update, { passive: true });
  update();
})();

// Search x mark 
(() => {
  const input = document.querySelector('.search_bar');
  const clearBtn = document.querySelector('.btn_clear');
  if (!input || !clearBtn) return;

  const items = document.querySelectorAll('.row_item');

  const filter = () => {
    const q = input.value.trim().toLowerCase();
    clearBtn.hidden = q === '';
    items.forEach((item) => {
      item.hidden = q !== '' && !item.textContent.toLowerCase().includes(q);
    });
  };

  input.addEventListener('input', filter);
  clearBtn.addEventListener('click', () => {
    input.value = '';
    filter();
  });
  filter();
})();

// Mark all read
(() => {
  const markBtn = document.querySelector('.notifications_mark');
  const countEl = document.querySelector('.notifications_count');
  if (!markBtn || !countEl) return;

  const refresh = () => {
    const unread = document.querySelectorAll('.notifications_item_unread').length;
    countEl.textContent = unread;
    countEl.hidden = unread === 0;
  };

  markBtn.addEventListener('click', () => {
    document
      .querySelectorAll('.notifications_item_unread')
      .forEach((li) => li.classList.remove('notifications_item_unread'));
    refresh();
  });

  refresh();
})();

// Banner
(() => {
  const slider = document.querySelector('.new_series_slider');
  if (!slider) return;

  const list = slider.querySelector('.new_series_list');
  const items = [...list.children];
  const prev = slider.querySelector('.slider_btn_prev');
  const next = slider.querySelector('.slider_btn_next');
  const dots = [...slider.querySelectorAll('.new_series_dot')];
  const count = items.length;
  let timer;

  const current = () => Math.round(list.scrollLeft / list.clientWidth);

  const goTo = (i) => {
    const index = (i + count) % count;
    list.scrollTo({ left: index * list.clientWidth, behavior: 'smooth' });
  };

  const update = () => {
    const i = current();
    items.forEach((el, n) => el.classList.toggle('is-active', n === i));
    dots.forEach((d, n) => d.classList.toggle('new_series_dot_active', n === i));
  };

  const startAuto = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    stopAuto();
    timer = setInterval(() => goTo(current() + 1), 5000);
  };
  const stopAuto = () => clearInterval(timer);

  prev.addEventListener('click', () => { goTo(current() - 1); startAuto(); });
  next.addEventListener('click', () => { goTo(current() + 1); startAuto(); });
  dots.forEach((d, n) => d.addEventListener('click', () => { goTo(n); startAuto(); }));

  list.addEventListener('scroll', update, { passive: true });
  slider.addEventListener('mouseenter', stopAuto);
  slider.addEventListener('mouseleave', startAuto);
  slider.addEventListener('focusin', stopAuto);
  slider.addEventListener('focusout', startAuto);
  window.addEventListener('resize', () => goTo(current()));

  update();
  startAuto();
})();

// Search Mobile
(() => {
  const header = document.querySelector('.header');
  const openBtn = document.querySelector('.header_btn_search');
  const input = document.querySelector('.search_bar');
  const clearBtn = document.querySelector('.btn_clear');
  const items = document.querySelectorAll('.row_item');
  const desktop = matchMedia('(min-width: 768px)');
  const CLEAR_AFTER = 1 * 60 * 1000;
  let timer;

  if (!header || !openBtn || !input || !clearBtn) return;

  const filter = (q) => {
    q = q.trim().toLowerCase();
    items.forEach((item) => {
      item.hidden = q !== '' && !item.textContent.toLowerCase().includes(q);
    });
  };

  const open = () => {
    clearTimeout(timer);
    header.classList.add('search_open');
    openBtn.setAttribute('aria-expanded', 'true');
    filter(input.value);
    input.focus();
  };

  const close = () => {
    header.classList.remove('search_open');
    openBtn.setAttribute('aria-expanded', 'false');
    filter('');
    clearTimeout(timer);
    if (input.value) {
      timer = setTimeout(() => { input.value = ''; }, CLEAR_AFTER);
    }
  };

  const isOpen = () => header.classList.contains('search_open');

  openBtn.addEventListener('click', open);

  input.addEventListener('input', () => {
    clearTimeout(timer);
    filter(input.value);
  });

  clearBtn.addEventListener('click', () => {
    input.value = '';
    filter('');
    if (desktop.matches);
    else close();
  });

  document.addEventListener('click', (e) => {
    if (isOpen() && !header.contains(e.target)) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen()) {
      close();
      openBtn.focus();
    }
  });

  desktop.addEventListener('change', (e) => {
    if (e.matches) {
      header.classList.remove('search_open');
      openBtn.setAttribute('aria-expanded', 'false');
      clearTimeout(timer);
      filter(input.value);
    } else {
      filter('');
    }
  });
})();



document.addEventListener('mousemove', (e) => {
  document.body.style.setProperty('--x', e.clientX + 'px');
  document.body.style.setProperty('--y', e.clientY + 'px');
});