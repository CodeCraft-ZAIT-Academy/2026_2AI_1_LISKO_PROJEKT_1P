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

// Series
document.addEventListener("DOMContentLoaded", () => {
  const grid = document.querySelector(".series_grid");
  if (!grid) return;

  const BATCH = 20;
  const DELAY = 300;
  const input = document.querySelector(".search_bar");
  const clearBtn = document.querySelector(".btn_clear");
  const popover = document.getElementById("filters_popover");
  const submitBtn = document.querySelector(".filters_submit_btn");
  const clearFiltersBtn = document.querySelector(".filters_clear_btn");
  const letterBtns = document.querySelectorAll(".filter_chip_btn");
  const dropdownBtns = document.querySelectorAll("[data-filter]");
  const sortBtns = document.querySelectorAll(".sort_btn");

  let allSeries = [];
  let visibleSeries = [];
  let shown = 0;
  let loading = false;
  let timer;
  let sortMode = "rating";

  const emptyFilters = () => ({ letter: "", year: "", genre: "", country: "", status: "" });
  const filters = emptyFilters();
  const pending = emptyFilters();

  const sentinel = document.createElement("div");
  sentinel.className = "series_sentinel";
  grid.after(sentinel);

  // Card
  const createCard = (series) => {
    const card = document.createElement("a");
    card.className = "series_card";
    card.href = "detail.html";

    const poster = document.createElement("div");
    poster.className = "series_poster";
    const img = document.createElement("img");
    img.className = "series_img";
    img.src = series.image;
    img.alt = series.name;
    img.loading = "lazy";
    poster.appendChild(img);

    const info = document.createElement("div");
    info.className = "series_info";

    const top = document.createElement("div");
    top.className = "series_top";
    const title = document.createElement("span");
    title.className = "series_title";
    title.textContent = series.name;

    const seasons = document.createElement("span");
    seasons.className = "series_seasons";
    seasons.textContent = `${series.seasons} ${series.seasons === 1 ? "season" : "seasons"} `;
    const episodes = document.createElement("span");
    episodes.className = "series_episodes";
    episodes.textContent = `${series.episodes} ${series.episodes === 1 ? "episode" : "episodes"}`;
    seasons.appendChild(episodes);
    top.append(title, seasons);

    const meta = document.createElement("div");
    meta.className = "series_meta";
    const date = document.createElement("time");
    date.className = "series_date";
    date.dateTime = series.year;
    date.textContent = series.year;
    meta.appendChild(date);
    const genres = document.createElement("div");
    genres.className = "series_genres";
    meta.appendChild(genres);

    series.genres.forEach((genreName) => {
      const genre = document.createElement("span");
      genre.className = "series_genre";
      genre.textContent = genreName;
      genres.appendChild(genre);
    });
    info.append(top, meta);
  

    const rating = document.createElement("div");
    rating.className = "series_rating";
    rating.style.setProperty("--rating", Math.round(series.imdb_rating * 10));
    const ratingValue = document.createElement("span");
    ratingValue.className = "rating_value";
    ratingValue.textContent = series.imdb_rating.toFixed(1);
    rating.appendChild(ratingValue);

    card.append(poster, info, rating);
    return card;
  };

  const renderBatch = () => {
    const next = visibleSeries.slice(shown, shown + BATCH);
    next.forEach((series) => grid.appendChild(createCard(series)));
    shown += next.length;
  };

  // Infinite scroll
  const observer = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting || loading) return;
    if (shown >= visibleSeries.length) return;

    loading = true;
    timer = setTimeout(() => {
      renderBatch();
      loading = false;

      observer.unobserve(sentinel);
      observer.observe(sentinel);
    }, DELAY);
  });
  observer.observe(sentinel);

  // Sorting
  const sorters = {
    rating: (a, b) => b.imdb_rating - a.imdb_rating,
    newest: (a, b) => b.year - a.year || b.imdb_rating - a.imdb_rating,
    oldest: (a, b) => a.year - b.year || b.imdb_rating - a.imdb_rating,
    az: (a, b) => a.name.localeCompare(b.name, "en", { numeric: true }),
  };

  // Search + applied filters + sorting
  const applyAll = () => {
    const q = input ? input.value.trim().toLowerCase() : "";

    visibleSeries = allSeries.filter((s) => {
      if (
        q &&
        !s.name.toLowerCase().includes(q) &&
        !s.genres.some((g) => g.toLowerCase().includes(q))
      ) return false;

      if (filters.letter && s.name.charAt(0).toLowerCase() !== filters.letter) return false;
      if (filters.year && String(s.year) !== filters.year) return false;
      if (filters.genre && !s.genres.includes(filters.genre)) return false;
      if (filters.country && s.country !== filters.country) return false;
      if (filters.status && s.status !== filters.status) return false;
      return true;
    });

    visibleSeries.sort(sorters[sortMode]);

    if (clearFiltersBtn) {
      clearFiltersBtn.classList.toggle(
        "filters_clear_btn_active",
        Object.values(filters).some(Boolean)
      );
    }

    clearTimeout(timer);
    loading = false;
    shown = 0;
    grid.innerHTML = "";

    if (visibleSeries.length === 0) {
      const empty = document.createElement("p");
      empty.className = "series_empty";
      empty.textContent = "No series found.";
      grid.appendChild(empty);
      return;
    }
    renderBatch();
  };

  // Popover UI reflects pending values
  const syncUI = () => {
    letterBtns.forEach((b) => {
      const l = b.textContent.trim().toLowerCase();
      const active = l === "#" ? pending.letter === "" : l === pending.letter;
      b.classList.toggle("filter_chip_btn_active", active);
    });
    dropdownBtns.forEach((b) => {
      b.querySelector("span").textContent = pending[b.dataset.filter] || "-";
    });
  };

  // Search bar
  if (input) input.addEventListener("input", applyAll);
  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      applyAll();
    });
  }

  // Sort buttons
  sortBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      sortMode = btn.dataset.sort;
      sortBtns.forEach((b) => b.classList.toggle("sort_btn_active", b === btn));
      applyAll();
    });
  });

  // Letters (# = all)
  letterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const l = btn.textContent.trim().toLowerCase();
      pending.letter = l === "#" ? "" : l;
      syncUI();
    });
  });

  // Dropdowns
  const closeLists = () =>
    document.querySelectorAll(".filters_list").forEach((l) => (l.hidden = true));

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".filters_field")) closeLists();
  });

  const buildDropdown = (btn) => {
    const key = btn.dataset.filter;
    const field = btn.closest(".filters_field");

    const raw = key === "genre" ? allSeries.flatMap((s) => s.genres) : allSeries.map((s) => s[key]);
    const values = [...new Set(raw.filter(Boolean).map(String))];
    values.sort(key === "year" ? (a, b) => b - a : undefined);

    const list = document.createElement("ul");
    list.className = "filters_list";
    list.hidden = true;

    ["-", ...values].forEach((value) => {
      const li = document.createElement("li");
      const opt = document.createElement("button");
      opt.type = "button";
      opt.className = "filters_option";
      opt.textContent = value;
      opt.addEventListener("click", () => {
        pending[key] = value === "-" ? "" : value;
        syncUI();
        list.hidden = true;
      });
      li.appendChild(opt);
      list.appendChild(li);
    });
    field.appendChild(list);

    btn.addEventListener("click", () => {
      const wasHidden = list.hidden;
      closeLists();
      list.hidden = !wasHidden;
    });
  };

  // Show results
  if (submitBtn) {
    submitBtn.addEventListener("click", () => {
      Object.assign(filters, pending);
      applyAll();
    });
  }

  // Closing the popover without Show results discards pending changes
  if (popover) {
    popover.addEventListener("toggle", (e) => {
      if (e.newState === "closed") {
        Object.assign(pending, filters);
        syncUI();
        closeLists();
      }
    });
  }

  // Clear filters
  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener("click", () => {
      Object.assign(filters, emptyFilters());
      Object.assign(pending, emptyFilters());
      syncUI();
      applyAll();
    });
  }

  // Load data
  fetch("series.json")
    .then((response) => {
      if (!response.ok) throw new Error(`Failed to load JSON: ${response.status}`);
      return response.json();
    })
    .then((data) => {
      allSeries = data;
      dropdownBtns.forEach(buildDropdown);
      applyAll();
    })
    .catch((error) => console.error("Error loading series:", error));
});

document.addEventListener('mousemove', (e) => {
  document.body.style.setProperty('--x', e.clientX + 'px');
  document.body.style.setProperty('--y', e.clientY + 'px');
});