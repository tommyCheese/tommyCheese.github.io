(() => {
  'use strict';
  const { locale, t, link } = window.siteI18n;
  const header = document.getElementById('profileHeader');
  const sidebar = document.getElementById('navbarContent');
  const toggle = header.querySelector('.navbar-toggler');
  const small = window.matchMedia('(max-width: 999.98px)');

  function setMenu(open) {
    sidebar.classList.toggle('show', open);
    toggle.setAttribute('aria-expanded', String(open));
    if (open) sidebar.dispatchEvent(new Event('shown.bs.collapse'));
  }
  toggle.addEventListener('click', event => {
    const opening = !sidebar.classList.contains('show');
    setMenu(opening);
    if (opening && event.detail === 0) sidebar.querySelector('.nav-link').focus();
  });
  small.addEventListener('change', () => setMenu(false));
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && sidebar.classList.contains('show')) {
      setMenu(false);
      toggle.focus();
    }
  });
  function dismissMenu(event) {
    if (sidebar.classList.contains('show') && !sidebar.contains(event.target) && !toggle.contains(event.target)) setMenu(false);
  }
  document.addEventListener('pointerdown', dismissMenu);
  document.addEventListener('focusin', dismissMenu);
  sidebar.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
  });

  const date = header.querySelector('.desk-today time');
  const format = new Intl.DateTimeFormat(locale, { dateStyle: 'full' });
  function showDate() {
    const now = new Date();
    date.dateTime = [now.getFullYear(), now.getMonth() + 1, now.getDate()].map(n => String(n).padStart(2, '0')).join('-');
    date.textContent = format.format(now);
    date.parentElement.hidden = false;
  }
  showDate();
  document.addEventListener('visibilitychange', showDate);

  // Merge the static sections by date without duplicating links or preview dialogs.
  const filters = document.querySelector('.desk-filters');
  if (filters) {
    const groups = [...document.querySelectorAll('#home-updates > section')];
    const feed = document.createElement('div');
    feed.id = 'combined-updates';
    feed.className = 'news-grid';
    groups[0].before(feed);
    const entries = groups.flatMap(group => [...group.querySelectorAll('.news-card')].map(card => ({
      card, group, date: card.querySelector('.news-meta time').dateTime
    }))).sort((a, b) => b.date.localeCompare(a.date));
    function show(kind) {
      feed.hidden = kind !== 'all';
      for (const group of groups) group.hidden = group.dataset.readingLayout !== kind;
      for (const { card, group } of entries) {
        const destination = kind === 'all' ? feed : group.querySelector('.news-grid');
        destination.append(card);
      }
      for (const button of filters.children) button.setAttribute('aria-pressed', String(button.dataset.show === kind));
    }
    for (const button of filters.children) {
      button.setAttribute('aria-controls', 'home-updates');
      button.addEventListener('click', () => show(button.dataset.show));
    }
    function revealSection() {
      const target = groups.find(group => '#' + group.id === location.hash);
      if (!target) return;
      show(target.dataset.readingLayout);
      target.scrollIntoView();
    }
    window.addEventListener('hashchange', revealSection);
    filters.hidden = false;
    show('all');
    revealSection();
  }

  // Store only stable catalog IDs. Resolve titles and destinations in the current edition.
  const dialog = document.getElementById('desk-saved');
  if (!dialog.showModal) return;
  const openList = header.querySelector('.desk-saved-trigger');
  const list = dialog.querySelector('ul');
  const storageKey = 'tommy-reading-list';
  const title = id => t(id + '.title');
  function readSaved() {
    try {
      const items = JSON.parse(localStorage.getItem(storageKey) || '[]');
      return new Set(items.filter(id => typeof id === 'string' && /^(news|research)\./.test(id) && title(id) !== id + '.title'));
    } catch {
      return new Set();
    }
  }
  let saved = readSaved();
  const cards = new Map();
  function render() {
    const count = saved.size;
    openList.querySelector('.saved-count').textContent = count || '';
    for (const [id, button] of cards) {
      const active = saved.has(id);
      button.setAttribute('aria-pressed', String(active));
      button.title = t(active ? 'desk.remove' : 'desk.save');
      button.setAttribute('aria-label', button.title + ' · ' + title(id));
    }
    if (!dialog.open) return;
    list.replaceChildren();
    dialog.querySelector('.saved-empty').hidden = count > 0;
    for (const id of [...saved].reverse()) {
      const catalog = id.slice(0, id.indexOf('.'));
      const slug = id.slice(catalog.length + 1);
      const row = document.createElement('li');
      const anchor = document.createElement('a');
      anchor.textContent = title(id);
      anchor.href = link('/' + catalog + '/#entry-' + encodeURIComponent(slug));
      anchor.addEventListener('click', () => dialog.close());
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.textContent = '×';
      remove.setAttribute('aria-label', t('desk.remove') + ' · ' + title(id));
      remove.addEventListener('click', () => {
        const index = [...list.children].indexOf(row);
        change(id);
        (list.children[Math.min(index, saved.size - 1)] || dialog).querySelector('button').focus();
      });
      row.append(anchor, remove);
      list.append(row);
    }
  }
  function change(id) {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...saved]));
    } catch {
      dialog.querySelector('.saved-hint').textContent = t('desk.temporary');
    }
    render();
  }
  document.querySelectorAll('.news-card').forEach(card => {
    const button = card.querySelector('.desk-save');
    const id = card.dataset.newsId ? 'news.' + card.dataset.newsId : 'research.' + card.dataset.researchId;
    cards.set(id, button);
    button.addEventListener('click', () => change(id));
    button.hidden = false;
  });
  openList.parentElement.hidden = false;
  openList.addEventListener('click', () => {
    if (small.matches) {
      setMenu(false);
      toggle.focus();
    }
    dialog.showModal();
    render();
  });
  dialog.querySelector('.content-preview-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
  function sync() {
    saved = readSaved();
    render();
  }
  window.addEventListener('storage', event => { if (!event.key || event.key === storageKey) sync(); });
  window.addEventListener('pageshow', event => { if (event.persisted) sync(); });
  render();
})();
