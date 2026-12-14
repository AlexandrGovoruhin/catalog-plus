/* ===== Каталог+ — сайт категорий с рекламными местами ===== */

const STORE_KEY = 'catalog_plus_state_v1';

const CHANNELS = [
  { id: 'telegram', name: 'Telegram', icon: 'send', placeholder: '@username или номер телефона' },
  { id: 'email', name: 'Email', icon: 'mail', placeholder: 'name@example.ru' },
  { id: 'max', name: 'MAX', icon: 'message', placeholder: 'Номер телефона или @логин' },
  { id: 'vk', name: 'ВКонтакте', icon: 'users', placeholder: 'https://vk.com/id123 или ID' },
  { id: 'sms', name: 'SMS', icon: 'smartphone', placeholder: '+7 999 123-45-67' }
];

const ICONS = {
  logo: '<path d="M4 7h16l-1.5 11H5.5L4 7Z"/><path d="M9 7V5a3 3 0 0 1 6 0v2"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  check: '<path d="m5 13 4 4L19 7"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  chevron: '<path d="m9 6 6 6-6 6"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18"/>',
  external: '<path d="M13 4h7v7M20 4l-9 9"/><path d="M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shopping: '<path d="M4 8h16l-1.5 12H5.5L4 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  wrench: '<path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18v3h3l5.3-5.3a5 5 0 0 0 6.4-6.4l-3 3-3-3 3-3Z"/>',
  tv: '<rect x="2" y="4" width="20" height="14" rx="2"/><path d="M8 21h8M12 18v3"/>',
  laptop: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M2 20h20"/>',
  home: '<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/>',
  shirt: '<path d="M8 3 4 5l2 4 2-1v13h8V8l2 1 2-4-4-2-4 2-4-2Z"/>',
  tool: '<path d="M14.7 6.3a5 5 0 0 0-6.4 6.4L3 18v3h3l5.3-5.3a5 5 0 0 0 6.4-6.4l-3 3-3-3 3-3Z"/>',
  truck: '<path d="M2 6h12v11H2zM14 10h4l4 4v3h-8z"/><circle cx="7" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 1 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z"/>',
  book: '<path d="M4 4h7a3 3 0 0 1 3 3v13a3 3 0 0 0-3-3H4V4Z"/><path d="M20 4h-3a3 3 0 0 0-3 3v13a3 3 0 0 1 3-3h3V4Z"/>',
  car: '<path d="M5 11 7 5h10l2 6"/><rect x="3" y="11" width="18" height="7" rx="2"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/>',
  key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 9-9 2 2-2 2 2 2-3 3-2-2-2 2"/>',
  building: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
  package: '<path d="m12 2 9 5v10l-9 5-9-5V7l9-5Z"/><path d="m3 7 9 5 9-5M12 12v10"/>',
  star: '<path d="m12 2 3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5L7 14.5l-5-5 7-1L12 2Z"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1 1.55V21a2 2 0 0 1-4 0v-.09a1.7 1.7 0 0 0-1.11-1.55 1.7 1.7 0 0 0-1.87.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.7 1.7 0 0 0 4.6 15a1.7 1.7 0 0 0-1.55-1H3a2 2 0 0 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.11 1.7 1.7 0 0 0-.34-1.87l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.7 1.7 0 0 0 9 4.6h.09A1.7 1.7 0 0 0 10 3.05V3a2 2 0 0 1 4 0v.09a1.7 1.7 0 0 0 1 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.7 1.7 0 0 0 19.4 9v.09a1.7 1.7 0 0 0 1.55 1H21a2 2 0 0 1 0 4h-.09a1.7 1.7 0 0 0-1.51 1Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4 20-7Z"/><path d="M22 2 11 13"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m2 6 10 7 10-7"/>',
  message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10Z"/>',
  users: '<path d="M16 20v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 20v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  smartphone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 15H6L5 6M10 11v6M14 11v6"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',
  megaphone: '<path d="M3 11v2a1 1 0 0 0 1 1h2l3 5V6L6 11H4a1 1 0 0 0-1 1Z"/><path d="M14 8.5a5 5 0 0 1 0 7M17.5 5.5a9 9 0 0 1 0 13"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-5 3 3 5-7"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
  filter: '<path d="M3 5h18l-7 8v6l-4 2v-8L3 5Z"/>',
  compare: '<circle cx="6" cy="6" r="2"/><circle cx="18" cy="18" r="2"/><path d="M6 8v6a4 4 0 0 0 4 4h6M18 16v-6a4 4 0 0 0-4-4H8"/>'
};
function icon(n) { return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${ICONS[n] || ICONS.info}</svg>`; }

/* ===== Утилиты ===== */
function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]); }
function fmt(n) { return new Intl.NumberFormat('ru-RU').format(Math.round(n || 0)); }
function money(n) { return fmt(n) + ' ₽'; }
function uid() { return 'l' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function isoDate(d) { return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function shortDate(iso) { const p = String(iso).split('-'); return p.length === 3 ? `${p[2]}.${p[1]}` : iso; }
function ratingOf(l) { return l.reviews.length ? l.reviews.reduce((a, x) => a + Number(x.rating), 0) / l.reviews.length : 0; }
function stars(rating, count) {
  if (!rating) return '<span class="card-hint">Пока без оценок</span>';
  const full = Math.round(rating);
  return `<span class="stars">${'★'.repeat(full)}${'☆'.repeat(5 - full)} ${rating.toFixed(1).replace('.', ',')}<span class="cnt">(${count})</span></span>`;
}
function crumbs(items) {
  return `<div class="crumbs">${items.map((x, i) => `${i ? icon('chevron') : ''}${x.id ? `<button data-action="navigate" data-page="${x.page}" data-id="${x.id}">${esc(x.label)}</button>` : i === items.length - 1 ? `<span>${esc(x.label)}</span>` : `<button data-action="navigate" data-page="${x.page}">${esc(x.label)}</button>`}`).join('')}</div>`;
}
function citiesOf(l) {
  if (Array.isArray(l.cities) && l.cities.length) return l.cities;
  return l.city ? [l.city] : [];
}
function cityList() {
  return [...new Set(state.listings.flatMap(citiesOf))].sort((a, b) => a.localeCompare(b, 'ru'));
}
function cityDatalist() {
  return `<datalist id="city-list">${cityList().map(c => `<option value="${esc(c)}"></option>`).join('')}</datalist>`;
}
function categorySelect(selected) {
  return CATEGORIES.map(p => `<optgroup label="${p.name}">${p.children.map(c => `<option value="${c.id}" ${selected === c.id ? 'selected' : ''}>${c.name}</option>`).join('')}</optgroup>`).join('');
}

function weekStart(iso) {
  const d = new Date(iso + 'T00:00:00');
  const shift = (d.getDay() + 6) % 7;
  d.setDate(d.getDate() - shift);
  return isoDate(d);
}
function groupCharges(mode) {
  const groups = {};
  state.charges.forEach(c => {
    const key = mode === 'week' ? weekStart(c.date) : mode === 'month' ? c.date.slice(0, 7) : c.date;
    if (!groups[key]) groups[key] = { key, amount: 0, count: 0 };
    groups[key].amount += c.amount;
    groups[key].count++;
  });
  let keys = Object.keys(groups).sort();
  const limit = mode === 'day' ? 14 : mode === 'week' ? 8 : 6;
  keys = keys.slice(-limit);
  return keys.map(k => {
    let label = shortDate(k);
    if (mode === 'month') label = new Date(k + '-01T00:00:00').toLocaleDateString('ru-RU', { month: 'short', year: 'numeric' });
    return { ...groups[k], label };
  });
}

/* ===== Состояние ===== */
function defaultPricing() {
  return {
    tariffs: [
      { id: 'base', name: 'Базовый', price: 0, desc: 'Карточка в каталоге, услуги и отзывы', features: ['Карточка компании', 'До 3 услуг', 'Отзывы посетителей'] },
      { id: 'promo', name: 'Продвижение', price: 5000, desc: 'Выше в списке и в блоке рекламы', features: ['Всё из «Базового»', 'Топ в категории', 'Бейдж «Проверено»', 'Статистика переходов'] },
      { id: 'premium', name: 'Премиум', price: 20000, desc: 'Максимальный охват', features: ['Всё из «Продвижения»', 'Баннер на главной', 'Приоритет в поиске', 'Персональный менеджер'] }
    ],
    clickSite: 90,
    clickPhone: 180,
    lead: 1200
  };
}

const SEED_SPENT = {
  dns: 84200, rbt: 51700, mvideo: 22400, technomir: 39800, citilink: 31200, gsmstore: 18600,
  remontpro: 45300, masterdoma: 12700, pampam: 68400, megafast: 34200, gruzexpress: 15900,
  beautyline: 21300, smartkids: 27600, avtorepair: 11800, kvartirka: 9400,
  chistota: 21600, domrabotnitsa: 9800, sadigradka: 15400, sadovnik: 7200, nanya: 6300, masterchas: 8100
};
function applySeedSpent(listings) {
  listings.forEach(l => { if (!l.spent && SEED_SPENT[l.id]) l.spent = SEED_SPENT[l.id]; });
  return listings;
}

function seedCharges(listings) {
  const charges = [];
  const today = new Date(); today.setHours(0, 0, 0, 0);
  listings.forEach((l, li) => {
    let remaining = Math.round(l.spent || 0);
    if (remaining <= 0) return;
    const n = Math.min(10, Math.max(2, Math.ceil(remaining / 5000)));
    for (let i = 0; i < n; i++) {
      const d = new Date(today); d.setDate(d.getDate() - ((li * 7 + i * 11) % 90));
      const amount = i === n - 1 ? remaining : Math.max(1, Math.round(remaining / (n - i)));
      charges.push({ id: uid(), date: isoDate(d), listingId: l.id, listingName: l.name, type: i % 3 === 0 ? 'phone' : 'site', amount });
      remaining -= amount;
    }
  });
  return charges.sort((a, b) => b.date.localeCompare(a.date));
}

function seedState() {
  const listings = applySeedSpent(SEED_LISTINGS.map(l => ({ stats: null, services: [], tags: [], productRatings: [], spent: 0, calls: 0, tariff: 'base', ...l })));
  return {
    listings,
    charges: seedCharges(listings),
    pricing: defaultPricing(),
    sends: [],
    compareIds: [],
    ui: { page: 'home', id: null, query: '', sort: 'rating', city: '', cityCat: '', theme: 'light', profitMode: 'day' }
  };
}
function loadState() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const s = JSON.parse(raw);
      s.ui = Object.assign({ page: 'home', id: null, query: '', sort: 'rating', city: '', cityCat: '', theme: 'light', profitMode: 'day' }, s.ui || {});
      s.pricing = Object.assign(defaultPricing(), s.pricing || {});
      if (!Array.isArray(s.sends)) s.sends = [];
      if (!Array.isArray(s.compareIds)) s.compareIds = [];
      if (!Array.isArray(s.charges)) s.charges = [];
      if (!s.charges.length && s.listings.every(l => !l.spent)) {
        applySeedSpent(s.listings);
        s.charges = seedCharges(s.listings);
      }
      const missing = seedState().listings.filter(sl => !s.listings.some(l => l.id === sl.id));
      if (missing.length) {
        missing.forEach(sl => s.listings.push(sl));
        s.charges.push(...seedCharges(missing));
      }
      if (!Array.isArray(s.pricing.tariffs) || !s.pricing.tariffs.length) s.pricing.tariffs = defaultPricing().tariffs;
      s.listings.forEach(l => { if (l.spent == null) l.spent = 0; if (l.calls == null) l.calls = 0; if (!l.tariff) l.tariff = 'base'; });
      return s;
    }
  } catch (e) { /* работаем в памяти */ }
  return seedState();
}
function saveState() { try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {} }
let state = loadState();
let pendingConfirm = null;

function go(page, id) {
  if (state.ui.id !== (id || null)) state.ui.cityCat = '';
  state.ui.page = page;
  state.ui.id = id || null;
  state.ui.query = '';
  render();
  window.scrollTo(0, 0);
}
function toast(msg, type = 'ok') {
  const el = document.createElement('div');
  el.className = 'toast' + (type === 'error' ? ' error' : '');
  el.innerHTML = `${icon(type === 'error' ? 'x' : 'check')}<span>${esc(msg)}</span>`;
  document.getElementById('toast-root').appendChild(el);
  setTimeout(() => el.remove(), 3200);
}
function openModal({ title, body, footer, small = false, wide = false }) {
  document.getElementById('modal-root').innerHTML = `<div class="modal-overlay" data-action="close-overlay"><div class="modal ${small ? 'small' : ''} ${wide ? 'wide' : ''}"><div class="modal-head"><h3>${esc(title)}</h3><button class="modal-close" data-action="close-modal">${icon('x')}</button></div><div class="modal-body">${body}</div>${footer ? `<div class="modal-foot">${footer}</div>` : ''}</div></div>`;
}
function closeModal() { document.getElementById('modal-root').innerHTML = ''; pendingConfirm = null; }
function confirmAction(title, text, label, fn) {
  pendingConfirm = fn;
  openModal({ title, small: true, body: `<p style="color:var(--muted)">${esc(text)}</p>`, footer: `<button class="btn btn-ghost" data-action="close-modal">Отмена</button><button class="btn btn-danger" data-action="confirm">${esc(label)}</button>` });
}

/* ===== Шаплка и подвал ===== */
function renderHeader() {
  const p = state.ui.page;
  document.getElementById('site-header').innerHTML = `<div class="wrap header-inner">
    <button class="logo" data-action="navigate" data-page="home"><span class="logo-mark">${icon('logo')}</span>Каталог<span style="color:var(--accent)">+</span></button>
    <nav class="header-nav">
      <button class="nav-link ${p === 'home' ? 'active' : ''}" data-action="navigate" data-page="home">Главная</button>
      <button class="nav-link ${p === 'parent' && state.ui.id === 'shops' ? 'active' : ''}" data-action="navigate" data-page="parent" data-id="shops">Магазины</button>
      <button class="nav-link ${p === 'parent' && state.ui.id === 'services' ? 'active' : ''}" data-action="navigate" data-page="parent" data-id="services">Услуги</button>
      <button class="nav-link ${p === 'add' ? 'active' : ''}" data-action="navigate" data-page="add">Разместить рекламу</button>
    </nav>
    <form class="header-search" id="header-search-form">${icon('search')}<input id="header-search-input" placeholder="Поиск компаний и услуг..." value="${esc(state.ui.query)}"></form>
    <div class="header-actions">
      <button class="btn btn-ghost btn-sm admin-link" data-action="navigate" data-page="admin">Админ панель</button>
      <button class="icon-btn" data-action="theme" title="Сменить тему">${icon(state.ui.theme === 'dark' ? 'sun' : 'moon')}</button>
      <button class="btn btn-primary btn-sm" data-action="navigate" data-page="add">${icon('plus')}<span>Добавить</span></button>
    </div></div>`;
}
function renderFooter() {
  document.getElementById('site-footer').innerHTML = `<div class="wrap footer-inner"><span>© 2026 Каталог+ — компании, магазины и услуги</span><div class="footer-links"><button data-action="navigate" data-page="home">Главная</button><button data-action="navigate" data-page="add">Реклама на сайте</button><button data-action="navigate" data-page="admin">Админ панель</button></div></div>`;
}

/* ===== Карточка компании ===== */
function logoMark(l) {
  return l.logo ? `<img class="logo-img" src="${esc(l.logo)}" alt="${esc(l.name)}">` : esc(l.logoText || l.name.slice(0, 2).toUpperCase());
}
function handleLogoUpload(input) {
  const file = input.files && input.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { toast('Выберите файл изображения', 'error'); return; }
  if (file.size > 5 * 1024 * 1024) { toast('Максимальный размер логотипа — 5 МБ', 'error'); return; }
  const form = input.closest('form');
  const hidden = form.querySelector('[name="logo"]');
  const preview = form.querySelector('.logo-preview');
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const side = Math.min(img.width, img.height);
      const canvas = document.createElement('canvas');
      canvas.width = 300; canvas.height = 300;
      canvas.getContext('2d').drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, 300, 300);
      const data = canvas.toDataURL('image/jpeg', 0.85);
      hidden.value = data;
      preview.innerHTML = `<img class="logo-img" src="${data}" alt="Превью логотипа">`;
    };
    img.onerror = () => toast('Не удалось прочитать изображение', 'error');
    img.src = reader.result;
  };
  reader.onerror = () => toast('Не удалось прочитать файл', 'error');
  reader.readAsDataURL(file);
}

function isCompared(id) { return state.compareIds.includes(id); }
function compareItems() { return state.compareIds.map(id => state.listings.find(l => l.id === id)).filter(Boolean); }
function renderCompareBar() {
  const root = document.getElementById('compare-root');
  if (!root) return;
  const items = compareItems();
  if (!items.length) { root.innerHTML = ''; return; }
  root.innerHTML = `<div class="compare-bar"><div class="compare-items">${items.map(l => `<div class="compare-chip"><span class="logo-box" style="background:${esc(l.color)}">${logoMark(l)}</span><span>${esc(l.name)}</span><button data-action="compare-remove" data-id="${l.id}" title="Убрать">${icon('x')}</button></div>`).join('')}<span class="card-hint">${items.length < 4 ? `Можно добавить ещё ${4 - items.length}` : 'Максимум 4 компании'}</span></div>
    <button class="btn btn-ghost btn-sm" data-action="compare-clear">Очистить</button>
    <button class="btn btn-primary btn-sm" data-action="compare-open" ${items.length < 2 ? 'disabled' : ''}>${icon('compare')} Сравнить (${items.length})</button></div>`;
}
function openCompareModal() {
  const items = compareItems();
  if (items.length < 2) { toast('Выберите хотя бы две компании', 'error'); return; }
  const rows = [
    ['Категория', l => categoryName(l.category)],
    ['Тип', l => l.type === 'store' ? 'Магазин' : 'Услуги'],
    ['Рейтинг', l => ratingOf(l) ? ratingOf(l).toFixed(1).replace('.', ',') + ' / 5' : 'Нет оценок'],
    ['Отзывов', l => l.reviews.length],
    ['Города', l => citiesOf(l).join(', ')],
    ['Телефон', l => l.phone || '—'],
    ['Сайт', l => l.website ? l.website.replace(/^https?:\/\//, '') : '—'],
    ['Размещение', l => l.ad ? 'Рекламное объявление' : 'Обычная карточка'],
    ['Кто добавил', l => l.source === 'admin' ? 'Администрация' : 'Сама компания'],
    ['Переходов', l => fmt(l.clicks)],
    ['Услуг / товаров', l => l.type === 'service' ? (l.services || []).length + ' услуг' : (l.stats ? fmt(l.stats.products) + ' товаров' : '—')],
    ['Цены услуг', l => (l.services || []).map(s => s.name + ' ' + s.price).join('; ') || '—'],
    ['Средняя оценка товаров', l => l.productRatings && l.productRatings.length ? (l.productRatings.reduce((a, x) => a + Number(x.rating), 0) / l.productRatings.length).toFixed(1).replace('.', ',') : '—'],
    ['Теги', l => (l.tags || []).join(', ') || '—']
  ];
  const body = `<div class="table-scroll"><table class="compare-table"><thead><tr><th>Параметр</th>${items.map(l => `<th><div class="compare-head"><span class="logo-box" style="background:${esc(l.color)}">${logoMark(l)}</span><b>${esc(l.name)}</b></div></th>`).join('')}</tr></thead>
    <tbody>${rows.map(([label, fn]) => `<tr><td class="t-strong">${label}</td>${items.map(l => `<td>${esc(fn(l))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
  openModal({ title: 'Сравнение компаний', body, wide: true, footer: `<button class="btn btn-ghost" data-action="close-modal">Закрыть</button>` });
}

function listingCard(l) {
  const rating = ratingOf(l);
  const cs = citiesOf(l);
  return `<div class="listing-card ${l.ad ? 'ad' : ''}">
    ${l.ad ? '<span class="ad-badge">РЕКЛАМА</span>' : ''}
    <div class="card-top"><div class="logo-box" style="background:${esc(l.color)}">${logoMark(l)}</div>
      <div><button class="card-name" data-action="navigate" data-page="listing" data-id="${l.id}">${esc(l.name)}</button>
      <div class="card-sub">${esc(categoryName(l.category))}${l.verified ? ` <span class="verified">${icon('check')}Проверено</span>` : ''}</div>
      <div style="margin-top:4px">${stars(rating, l.reviews.length)}</div></div></div>
    <div class="card-tagline">${esc(l.tagline)}</div>
    <div class="tags">${(l.tags || []).slice(0, 3).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div>
    <div class="location">${icon('pin')} ${esc(cs[0] || '—')}${cs.length > 1 ? ` + ещё ${cs.length - 1}` : ''}</div>
    <div class="card-foot"><button class="btn btn-ghost btn-sm" data-action="navigate" data-page="listing" data-id="${l.id}">Подробнее</button>
    ${l.website ? `<button class="btn btn-primary btn-sm" data-action="visit" data-id="${l.id}">${icon('external')} На сайт</button>` : ''}
    <button class="btn btn-ghost btn-sm compare-btn ${isCompared(l.id) ? 'on' : ''}" data-action="compare-toggle" data-id="${l.id}" title="${isCompared(l.id) ? 'Убрать из сравнения' : 'Добавить к сравнению'}">${icon('compare')}</button></div>
  </div>`;
}
function catTile(c) {
  const n = state.listings.filter(l => l.category === c.id).length;
  return `<button class="cat-tile" data-action="navigate" data-page="category" data-id="${c.id}">
    <span class="cat-icon" style="background:${c.color}22;color:${c.color}">${icon(c.icon)}</span>
    <span style="min-width:0"><span class="nm">${esc(c.name)}</span><span class="ds" style="display:block">${esc(c.desc)}</span><span class="cnt">${n} компаний</span></span></button>`;
}
function promoStrip(text) {
  return `<div class="promo-strip"><div class="tx"><h3>${esc(text || 'Ваша компания может быть здесь')}</h3><p>Разместите рекламу в любой категории каталога — на главной и в нужном разделе.</p></div><button class="btn btn-lg" data-action="navigate" data-page="add">${icon('megaphone')} Разместить рекламу</button></div>`;
}

/* ===== Страницы ===== */
function viewHome() {
  const popular = [...state.listings].sort((a, b) => ratingOf(b) - ratingOf(a) || b.clicks - a.clicks).slice(0, 6);
  const cats = CATEGORIES.map(p => `<div class="parent-head"><h3>${p.name}</h3><div class="line"></div><button class="nav-link" data-action="navigate" data-page="parent" data-id="${p.id}">Все категории ${icon('arrow')}</button></div><div class="cat-grid">${p.children.map(catTile).join('')}</div>`).join('');
  return `<div class="wrap">
    <section class="hero"><div class="hero-inner"><span class="hero-label">${icon('check')} Каталог проверенных компаний</span>
      <h1>Найдите магазин или услугу<br>в своём городе</h1>
      <p>Рейтинги, отзывы, цены и прямые ссылки — всё в одном месте.</p>
      <form class="hero-search" id="hero-search-form">${icon('search')}<input id="hero-search-input" placeholder="Например: ДНС, доставка, ремонт квартир..."><button class="btn btn-primary" type="submit">Найти</button></form>
      <div class="hero-tags">${['Бытовая техника', 'Доставка', 'Ремонт', 'ДНС', 'РБТ'].map(q => `<button data-action="tag-search" data-q="${q}">${q}</button>`).join('')}</div>
    </div></section>
    <section class="section"><div class="card" style="display:flex;align-items:center;gap:18px;flex-wrap:wrap"><div style="flex:1;min-width:220px"><div class="card-title">Поиск по городам</div><div class="card-hint">Найдите магазины и услуги в своём городе</div></div>
      <form id="city-search-form" class="header-search" style="max-width:420px">${icon('pin')}<input list="city-list" name="city" placeholder="Например, Москва или Казань" required><button class="btn btn-primary btn-sm" type="submit">Найти</button></form>${cityDatalist()}
      <div class="tags" style="width:100%;margin:0">${cityList().slice(0, 6).map(c => `<button class="tag" data-action="navigate" data-page="city" data-id="${esc(c)}">${esc(c)}</button>`).join('')}</div></div></section>
    <section class="section"><div class="section-head"><div><h2>Категории</h2><p>Выберите сферу — магазины, услуги, авто или недвижимость</p></div></div>${cats}</section>
    <section class="section"><div class="section-head"><div><h2>Популярные компании</h2><p>Высокий рейтинг и много отзывов</p></div><div class="spacer"></div><button class="btn btn-ghost btn-sm" data-action="navigate" data-page="search">Все компании ${icon('arrow')}</button></div><div class="list-grid">${popular.map(listingCard).join('')}</div></section>
    ${promoStrip()}
    <section class="section"><div class="section-head"><h2>Как это работает</h2></div><div class="steps">
      <div class="step"><div class="num">1</div><h4>Выберите категорию</h4><p>Найдите нужную сферу: магазины, ремонт, доставка и другие.</p></div>
      <div class="step"><div class="num">2</div><h4>Изучите компании</h4><p>Смотрите рейтинг, отзывы, услуги, цены и количество товаров.</p></div>
      <div class="step"><div class="num">3</div><h4>Переходите к компании</h4><p>По кнопке «На сайт» вы попадёте прямо на сайт продавца или исполнителя.</p></div>
    </div></section>
  </div>`;
}
function viewParent(id) {
  const p = CATEGORIES.find(x => x.id === id) || CATEGORIES[0];
  const ids = p.children.map(c => c.id);
  const list = state.listings.filter(l => ids.includes(l.category));
  return `<div class="wrap">${crumbs([{ label: 'Главная', page: 'home' }, { label: p.name }])}
    <div class="section-head"><div><h2>${p.name}</h2><p>${p.children.length} категорий · ${list.length} компаний</p></div><div class="spacer"></div><button class="btn btn-primary btn-sm" data-action="navigate" data-page="add">${icon('plus')} Разместить рекламу</button></div>
    <section class="section"><div class="cat-grid">${p.children.map(catTile).join('')}</div></section>
    <section class="section"><div class="section-head"><h2>Компании в разделе «${p.name}»</h2></div>${list.length ? `<div class="list-grid">${list.map(listingCard).join('')}</div>` : '<div class="card empty"><strong>Пока нет компаний</strong>Станьте первым, кто разместит здесь рекламу.</div>'}</section>
  </div>`;
}
function viewCategory(id) {
  const f = findCategory(id);
  if (!f || !f.cat) return viewHome();
  let list = state.listings.filter(l => l.category === id);
  const cities = [...new Set(list.flatMap(citiesOf))].sort((a, b) => a.localeCompare(b, 'ru'));
  if (state.ui.city) list = list.filter(l => citiesOf(l).includes(state.ui.city));
  list.sort((a, b) => {
    if (state.ui.sort === 'rating') return ratingOf(b) - ratingOf(a) || b.clicks - a.clicks;
    if (state.ui.sort === 'clicks') return b.clicks - a.clicks;
    if (state.ui.sort === 'reviews') return b.reviews.length - a.reviews.length;
    return a.name.localeCompare(b.name, 'ru');
  });
  const ads = list.filter(l => l.ad), regular = list.filter(l => !l.ad);
  return `<div class="wrap">${crumbs([{ label: 'Главная', page: 'home' }, { label: f.parent.name, page: 'parent', id: f.parent.id }, { label: f.cat.name }])}
    <div class="section-head"><div><h2>${f.cat.name}</h2><p>${f.cat.desc} · ${list.length} компаний</p></div><div class="spacer"></div><button class="btn btn-primary btn-sm" data-action="navigate" data-page="add">${icon('megaphone')} Реклама в категории</button></div>
    ${ads.length ? `<section class="section"><div class="section-head"><h3>Рекламные места</h3><span class="card-hint">Организации, которые разместили рекламу в этом разделе</span></div><div class="list-grid">${ads.map(listingCard).join('')}</div></section>` : ''}
    <section class="section"><div class="filter-bar">
      <span class="card-hint">${icon('filter')} Сортировка:</span>
      ${[['rating', 'По рейтингу'], ['reviews', 'По отзывам'], ['clicks', 'По переходам'], ['name', 'По названию']].map(([k, n]) => `<button class="chip ${state.ui.sort === k ? 'active' : ''}" data-action="sort" data-sort="${k}">${n}</button>`).join('')}
      <div class="spacer"></div>
      <select class="filter-select" id="city-filter"><option value="">Все города</option>${cities.map(c => `<option value="${esc(c)}" ${state.ui.city === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}</select>
    </div>
    ${regular.length ? `<div class="list-grid">${regular.map(listingCard).join('')}</div>` : `<div class="card empty"><strong>Компаний не найдено</strong>Попробуйте выбрать другой город или разместите свою рекламу.</div>`}
    </section>${promoStrip('Реклама в категории «' + f.cat.name + '»')}
  </div>`;
}
function viewListing(id) {
  const l = state.listings.find(x => x.id === id);
  if (!l) return viewHome();
  const f = findCategory(l.category);
  const rating = ratingOf(l);
  const similar = state.listings.filter(x => x.category === l.category && x.id !== l.id).slice(0, 3);
  const storeStats = l.stats ? `<div class="detail-section"><h3>Данные магазина</h3><div class="stat-grid">
      <div class="stat-box"><div class="lb">Товаров в каталоге</div><div class="vl">${fmt(l.stats.products)}</div></div>
      <div class="stat-box"><div class="lb">Доставка</div><div class="vl">${l.stats.deliveryDays} дн.</div></div>
      <div class="stat-box"><div class="lb">Магазинов в сети</div><div class="vl">${fmt(l.stats.stores)}</div></div>
      <div class="stat-box"><div class="lb">На рынке с</div><div class="vl">${l.stats.since}</div></div></div></div>` : '';
  const productRatings = (l.productRatings || []).length ? `<div class="detail-section"><h3>Средняя оценка по категориям товаров</h3><div class="card">${l.productRatings.map(x => `<div class="rating-row"><span class="nm">${esc(x.name)}</span><span class="rating-bar"><i style="width:${x.rating / 5 * 100}%"></i></span><b>${Number(x.rating).toFixed(1).replace('.', ',')}</b></div>`).join('')}</div></div>` : '';
  const services = (l.services || []).length ? `<div class="detail-section"><h3>Виды услуг и цены</h3><div class="card">${l.services.map(s => `<div class="service-row"><div><div class="nm">${esc(s.name)}</div><div class="ds">${esc(s.description)}</div></div><div class="pr">${esc(s.price)}</div></div>`).join('')}</div></div>` : '';
  const reviews = l.reviews.map(x => `<div class="review"><div class="review-head"><span class="review-avatar">${esc(x.author.slice(0, 1))}</span><div style="flex:1"><div class="who">${esc(x.author)}</div><div class="date">${esc(x.date)}</div></div><span class="stars">${'★'.repeat(x.rating)}${'☆'.repeat(5 - x.rating)}</span></div><p>${esc(x.text)}</p></div>`).join('');
  return `<div class="wrap">${crumbs([{ label: 'Главная', page: 'home' }, { label: f.parent.name, page: 'parent', id: f.parent.id }, { label: f.cat.name, page: 'category', id: f.cat.id }, { label: l.name }])}
    <div class="detail-layout"><div>
      <div class="card"><div class="detail-header"><div class="detail-logo" style="background:${esc(l.color)}">${logoMark(l)}</div>
        <div style="flex:1"><h1>${esc(l.name)} ${l.verified ? `<span class="verified" style="font-size:12px">${icon('check')} Проверено</span>` : ''}</h1>
          <div class="detail-meta"><span class="meta-item">${icon('star')} ${rating ? rating.toFixed(1).replace('.', ',') + ' из 5' : 'Нет оценок'} · ${l.reviews.length} отзывов</span><span class="meta-item">${icon('pin')} ${esc(citiesOf(l).join(', '))}, ${esc(l.address)}</span><span class="meta-item">${icon('chart')} ${fmt(l.clicks)} переходов</span></div>
        </div>${l.ad ? '<span class="ad-badge" style="position:static">РЕКЛАМА</span>' : ''}</div>
        <div class="detail-actions"><button class="btn btn-primary" data-action="visit" data-id="${l.id}">${icon('external')} Перейти на сайт компании</button><button class="btn btn-ghost" data-action="call" data-id="${l.id}">${icon('phone')} Позвонить</button><button class="btn btn-ghost ${isCompared(l.id) ? 'on' : ''}" data-action="compare-toggle" data-id="${l.id}">${icon('compare')} ${isCompared(l.id) ? 'В сравнении' : 'К сравнению'}</button></div>
        <div class="detail-section"><h3>О компании</h3><p>${esc(l.description)}</p></div>
        <div class="detail-section"><div class="tags">${(l.tags || []).map(t => `<span class="tag">${esc(t)}</span>`).join('')}</div></div>
        ${storeStats}${productRatings}${services}
      </div>
      <div class="card detail-section"><h3>Отзывы покупателей (${l.reviews.length})</h3>
        <form id="review-form" data-id="${l.id}" class="form-grid" style="margin:14px 0 8px">
          <div class="field"><label>Ваше имя</label><input name="author" required placeholder="Как к вам обращаться"></div>
          <div class="field"><label>Оценка</label><select name="rating"><option value="5">★★★★★ Отлично</option><option value="4">★★★★ Хорошо</option><option value="3">★★★ Удовлетворительно</option><option value="2">★★ Плохо</option><option value="1">★ Очень плохо</option></select></div>
          <div class="field full"><label>Отзыв</label><textarea name="text" required placeholder="Расскажите о вашем опыте"></textarea></div>
          <div class="field full"><button type="submit" class="btn btn-primary btn-sm">${icon('plus')} Оставить отзыв</button></div>
        </form>${reviews || '<div class="empty">Отзывов пока нет — будьте первым.</div>'}
      </div>
    </div><div>
      <div class="card side-card"><div class="card-title" style="margin-bottom:10px">Контакты</div>
        <div class="contact-line">${icon('phone')}<div><div class="lb">Телефон</div><a href="tel:${esc(l.phone.replace(/[^\d+]/g, ''))}">${esc(l.phone)}</a></div></div>
        <div class="contact-line">${icon('globe')}<div><div class="lb">Сайт</div><button data-action="visit" data-id="${l.id}">${esc(l.website.replace(/^https?:\/\//, ''))}</button></div></div>
        <div class="contact-line">${icon('pin')}<div><div class="lb">Адрес</div>${esc(citiesOf(l).join(', '))}, ${esc(l.address)}</div></div>
        <div class="contact-line">${icon('clock')}<div><div class="lb">Режим работы</div>Ежедневно, 09:00–21:00</div></div>
        <button class="btn btn-primary" style="width:100%;margin-top:14px" data-action="visit" data-id="${l.id}">Перейти на сайт ${icon('external')}</button>
      </div>
      <div class="card side-card"><div class="card-title" style="margin-bottom:10px">Похожие компании</div><div class="mini-list">${similar.map(s => `<button class="mini-item" data-action="navigate" data-page="listing" data-id="${s.id}"><span class="logo-box" style="background:${esc(s.color)}">${logoMark(s)}</span><span>${esc(s.name)}<br><span class="card-hint">${stars(ratingOf(s), s.reviews.length)}</span></span></button>`).join('') || '<span class="card-hint">Пока нет других компаний в категории.</span>'}</div></div>
    </div></div></div>`;
}
function viewSearch() {
  const q = state.ui.query.toLowerCase().trim();
  const list = state.listings.filter(l => [l.name, l.tagline, l.description, categoryName(l.category), ...citiesOf(l), ...(l.tags || []), ...(l.services || []).map(s => s.name)].join(' ').toLowerCase().includes(q));
  return `<div class="wrap">${crumbs([{ label: 'Главная', page: 'home' }, { label: 'Поиск' }])}
    <div class="section-head"><div><h2>${state.ui.query ? 'Результаты поиска' : 'Все компании'}</h2><p>${state.ui.query ? `По запросу «${esc(state.ui.query)}» найдено: ${list.length}` : `${list.length} компаний в каталоге`}</p></div><div class="spacer"></div><form class="header-search" style="max-width:320px" id="header-search-form">${icon('search')}<input id="header-search-input" value="${esc(state.ui.query)}"></form></div>
    ${list.length ? `<div class="list-grid">${list.map(listingCard).join('')}</div>` : '<div class="card empty"><strong>Ничего не найдено</strong>Попробуйте другой запрос или посмотрите категории.</div>'}
  </div>`;
}
function viewCity(city) {
  let list = state.listings.filter(l => citiesOf(l).includes(city));
  const cats = [...new Set(list.map(l => l.category))];
  if (state.ui.cityCat) list = list.filter(l => l.category === state.ui.cityCat);
  return `<div class="wrap">${crumbs([{ label: 'Главная', page: 'home' }, { label: city }])}
    <div class="section-head"><div><h2>Компании в городе ${esc(city)}</h2><p>${list.length} объявлений${state.ui.cityCat ? ' · ' + esc(categoryName(state.ui.cityCat)) : ''}</p></div><div class="spacer"></div><button class="btn btn-primary btn-sm" data-action="navigate" data-page="add">${icon('plus')} Разместить рекламу</button></div>
    <div class="filter-bar"><button class="chip ${!state.ui.cityCat ? 'active' : ''}" data-action="city-filter" data-cat="">Все категории</button>${cats.map(id => `<button class="chip ${state.ui.cityCat === id ? 'active' : ''}" data-action="city-filter" data-cat="${id}">${esc(categoryName(id))}</button>`).join('')}</div>
    ${list.length ? `<div class="list-grid">${list.map(listingCard).join('')}</div>` : '<div class="card empty"><strong>В этом городе пока нет объявлений</strong>Разместите свою рекламу — она появится здесь.</div>'}
    ${promoStrip('Реклама в городе ' + city)}
  </div>`;
}
function viewAdd() {
  return `<div class="wrap">${crumbs([{ label: 'Главная', page: 'home' }, { label: 'Разместить рекламу' }])}
    <div class="section-head"><div><h2>Разместить свою компанию</h2><p>Заполните данные — объявление появится в выбранной категории</p></div></div>
    <div class="form-layout"><div class="card"><form id="add-form" class="form-grid">
      <div class="form-section">О компании</div>
      <div class="field"><label>Название <span class="req">*</span></label><input name="name" required placeholder="Например, Мега быстрая доставка"></div>
      <div class="field full"><label>Логотип компании</label>
        <div class="logo-upload"><div class="logo-preview">Без логотипа — покажем буквы</div><input type="file" accept="image/*" data-logo-input><input type="hidden" name="logo" value=""></div>
        <span class="hint">JPG/PNG до 5 МБ — автоматически обрежется до квадрата</span></div>
      <div class="field"><label>Категория <span class="req">*</span></label><select name="category">${categorySelect('appliances')}</select></div>
      <div class="field"><label>Тип</label><select name="type"><option value="service">Услуги (визитка)</option><option value="store">Магазин</option></select></div>
      <div class="field full"><label>Города (можно выбрать несколько)</label>
        <div class="checks">${cityList().map(c => `<label class="check"><input type="checkbox" name="cities" value="${esc(c)}">${esc(c)}</label>`).join('')}</div>
        <input name="newCities" list="city-list" style="margin-top:9px" placeholder="Другие города через запятую (например, Новосибирск, Сочи)">${cityDatalist()}
        <span class="hint">Компания будет показана во всех выбранных городах</span></div>
      <div class="field full"><label>Краткий слоган</label><input name="tagline" placeholder="Что вы предлагаете клиенту"></div>
      <div class="field full"><label>Описание</label><textarea name="description" placeholder="Расскажите о компании, преимуществах, гарантиях"></textarea></div>
      <div class="field"><label>Телефон</label><input name="phone" placeholder="+7 999 123-45-67"></div>
      <div class="field"><label>Сайт для перехода</label><input name="website" placeholder="https://example.ru"></div>
      <div class="field"><label>Адрес</label><input name="address" placeholder="ул. Центральная, 1"></div>
      <div class="field"><label>Теги (через запятую)</label><input name="tags" placeholder="Доставка за 30 минут, оплата картой"></div>
      <div class="field full"><label>Услуги и цены (каждая с новой строки: Название | Цена | Описание)</label><textarea name="services" placeholder="Доставка по городу | от 350 ₽ | В пределах МКАД"></textarea></div>
      <div class="form-section">Размещение</div>
      <div class="field"><label>Тариф размещения</label><select name="tariff">${state.pricing.tariffs.map(t => `<option value="${t.id}">${esc(t.name)} — ${t.price ? money(t.price) + '/мес' : 'бесплатно'}</option>`).join('')}</select></div>
      <div class="field"><label>Цены за действия</label><div class="card-hint" style="padding-top:9px">Переход на сайт — ${money(state.pricing.clickSite)} · звонок — ${money(state.pricing.clickPhone)} · заявка — ${money(state.pricing.lead)}</div></div>
      <div class="field full"><label class="check"><input type="checkbox" name="ad" checked> Разместить как рекламное объявление (показывать в блоке «Рекламные места» категории)</label></div>
      <div class="field full"><button type="submit" class="btn btn-primary btn-lg">${icon('check')} Опубликовать объявление</button></div>
    </form></div>
    <div><div class="price-box"><div class="card-hint">Тарифы размещения</div>
      ${state.pricing.tariffs.map(t => `<div style="margin-top:10px"><b>${esc(t.name)}</b> — ${t.price ? money(t.price) + ' / мес' : 'бесплатно'}<div class="card-hint">${esc(t.desc)}</div></div>`).join('')}
      <ul style="margin-top:14px"><li>${icon('check')} Публикация в любой категории</li><li>${icon('check')} Переход на сайт — ${money(state.pricing.clickSite)}</li><li>${icon('check')} Звонок — ${money(state.pricing.clickPhone)}</li><li>${icon('check')} Отзывы посетителей</li></ul></div>
      <div class="card" style="margin-top:16px"><div class="card-title" style="margin-bottom:8px">Что важно заполнить</div><p class="card-hint">Клиенты смотрят на описание, телефон, цены и отзывы. Чем подробнее визитка — тем больше переходов.</p></div>
    </div></div></div>`;
}
function profitBlock() {
  const mode = state.ui.profitMode || 'day';
  const rows = groupCharges(mode);
  const max = Math.max(...rows.map(r => r.amount), 1);
  const total = rows.reduce((a, r) => a + r.amount, 0);
  const avg = rows.length ? total / rows.length : 0;
  const best = rows.reduce((a, b) => b.amount > a.amount ? b : a, { label: '—', amount: 0 });
  const names = { day: 'по дням', week: 'по неделям', month: 'по месяцам' };
  const bars = rows.map(r => `<div class="bar-col" title="${esc(r.label)}: ${money(r.amount)}"><div class="bar" style="height:${Math.max(4, r.amount / max * 100)}%"></div><span class="bar-lbl">${esc(r.label)}</span></div>`).join('');
  return `<div class="card" style="margin-top:18px">
    <div class="section-head"><div><h3>Распределение прибыли ${names[mode]}</h3><p class="card-hint">Начисления за переходы на сайт и звонки</p></div><div class="spacer"></div>
      <div class="filters">${[['day', 'Дни'], ['week', 'Недели'], ['month', 'Месяцы']].map(([k, n]) => `<button class="chip ${mode === k ? 'active' : ''}" data-action="profit-mode" data-mode="${k}">${n}</button>`).join('')}</div></div>
    <div class="stat-grid" style="margin-bottom:16px">
      <div class="stat-box"><div class="lb">Прибыль за период</div><div class="vl">${money(total)}</div></div>
      <div class="stat-box"><div class="lb">В среднем за ${mode === 'day' ? 'день' : mode === 'week' ? 'неделю' : 'месяц'}</div><div class="vl">${money(avg)}</div></div>
      <div class="stat-box"><div class="lb">Лучший период</div><div class="vl" style="font-size:14px">${esc(best.label)} · ${money(best.amount)}</div></div>
      <div class="stat-box"><div class="lb">Всего начислений</div><div class="vl">${fmt(rows.reduce((a, r) => a + r.count, 0))}</div></div>
    </div>
    ${rows.length ? `<div class="bars">${bars}</div>
      <div class="table-scroll" style="margin-top:18px"><table><thead><tr><th>Период</th><th>Количество начислений</th><th>Прибыль</th><th>Доля</th></tr></thead><tbody>${rows.map(r => `<tr><td>${esc(r.label)}</td><td>${r.count}</td><td><b>${money(r.amount)}</b></td><td>${total ? (r.amount / total * 100).toFixed(1).replace('.', ',') + '%' : '0%'}</td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">Начислений пока нет</div>'}
  </div>`;
}

function viewAdmin() {
  const rows = state.listings.map(l => `<tr><td><div class="t-strong">${esc(l.name)}</div><div class="card-hint">${esc(citiesOf(l).join(', '))}</div></td>
    <td>${esc(categoryName(l.category))}</td><td>${l.type === 'store' ? 'Магазин' : 'Услуги'}</td>
    <td><span class="pill ${l.source}">${l.source === 'admin' ? 'Добавлено нами' : 'Сама компания'}</span></td>
    <td>${l.ad ? '<span class="pill ad">Реклама</span>' : '—'}</td><td>${ratingOf(l) ? ratingOf(l).toFixed(1) : '—'}</td>
    <td>${fmt(l.clicks)}<div class="card-hint">${fmt(l.calls || 0)} звонков</div></td><td><b>${money(l.spent || 0)}</b></td>
    <td><div class="t-actions"><button title="Редактировать" data-action="admin-edit" data-id="${l.id}">${icon('edit')}</button><button title="${l.ad ? 'Убрать из рекламы' : 'Сделать рекламным'}" data-action="toggle-ad" data-id="${l.id}">${icon('megaphone')}</button><button class="danger" title="Удалить" data-action="admin-delete" data-id="${l.id}">${icon('trash')}</button></div></td></tr>`).join('');
  return `<div class="wrap">${crumbs([{ label: 'Главная', page: 'home' }, { label: 'Администрирование' }])}
    <div class="section-head"><div><h2>Управление компаниями</h2><p>${state.listings.length} записей в каталоге · ${state.listings.filter(l => l.ad).length} рекламных мест · начислено ${money(state.listings.reduce((a, l) => a + (l.spent || 0), 0))}</p></div><div class="spacer"></div><button class="btn btn-primary btn-sm" data-action="admin-add">${icon('plus')} Добавить компанию</button></div>
    <div class="card" style="margin-bottom:18px"><div class="section-head"><div><h3>Тарифы и цены</h3><p class="card-hint">Здесь администратор меняет стоимость размещения и цены за действия посетителей</p></div></div>
      <form id="pricing-form" class="form-grid">
        ${state.pricing.tariffs.map(t => `<div class="field"><label>${esc(t.name)} <span class="card-hint">(${esc(t.desc)})</span>, ₽/мес</label><input name="tariff_${t.id}" type="number" min="0" value="${t.price}"></div>`).join('')}
        <div class="field"><label>Переход на сайт, ₽</label><input name="clickSite" type="number" min="0" value="${state.pricing.clickSite}"></div>
        <div class="field"><label>Нажатие «Позвонить», ₽</label><input name="clickPhone" type="number" min="0" value="${state.pricing.clickPhone}"></div>
        <div class="field"><label>Заявка / лид, ₽</label><input name="lead" type="number" min="0" value="${state.pricing.lead}"></div>
        <div class="field full"><button type="submit" class="btn btn-primary btn-sm">${icon('check')} Сохранить цены</button></div>
      </form></div>
    <div class="card"><div class="admin-toolbar"><span class="card-hint">Записи, добавленные администрацией, могут содержать рейтинг, статистику и оценки по товарам. Начисления идут за переходы на сайт и звонки по ценам выше.</span></div>
      <div class="table-scroll"><table><thead><tr><th>Название</th><th>Категория</th><th>Тип</th><th>Кто добавил</th><th>Размещение</th><th>Рейтинг</th><th>Переходы</th><th>Начислено</th><th></th></tr></thead><tbody>${rows}</tbody></table></div></div>
    <div class="card" style="margin-top:18px"><div class="section-head"><div><h3>Отправленные прайсы</h3><p class="card-hint">${state.sends.length} отправлений через Telegram, Email, MAX, ВКонтакте и SMS</p></div></div>
      ${state.sends.length ? `<div class="table-scroll"><table><thead><tr><th>Дата</th><th>Компания</th><th>Канал</th><th>Контакт</th><th>Тариф</th><th>Сумма</th></tr></thead><tbody>${state.sends.map(s => `<tr><td>${esc(s.date)}</td><td class="t-strong">${esc(s.listingName)}</td><td>${esc(s.channelName)}</td><td>${esc(s.contact)}</td><td>${esc(s.tariffName)}</td><td><b>${money(s.amount)}</b></td></tr>`).join('')}</tbody></table></div>` : '<div class="empty">Прайсы ещё не отправлялись</div>'}
    </div>
    ${profitBlock()}
  </div>`;
}

/* ===== Админ-форма ===== */
function openAdminModal(id) {
  const l = id ? state.listings.find(x => x.id === id) : null;
  const v = (k, d = '') => esc(l ? l[k] : d);
  const body = `<form id="admin-form" data-id="${l ? l.id : ''}"><div class="form-grid">
    <div class="field"><label>Название *</label><input name="name" required value="${v('name')}"></div>
    <div class="field full"><label>Логотип компании</label>
      <div class="logo-upload"><div class="logo-preview">${l && l.logo ? `<img class="logo-img" src="${esc(l.logo)}" alt="Логотип">` : 'Без логотипа — покажем буквы'}</div><input type="file" accept="image/*" data-logo-input><input type="hidden" name="logo" value="${esc(l ? l.logo : '')}"></div>
      <span class="hint">JPG/PNG до 5 МБ — автоматически обрежется до квадрата</span></div>
    <div class="field"><label>Категория *</label><select name="category">${categorySelect(l ? l.category : 'delivery')}</select></div>
    <div class="field"><label>Тип</label><select name="type"><option value="service" ${l && l.type === 'service' ? 'selected' : ''}>Услуги</option><option value="store" ${l && l.type === 'store' ? 'selected' : ''}>Магазин</option></select></div>
    <div class="field"><label>Кто добавил</label><select name="source"><option value="admin" ${!l || l.source === 'admin' ? 'selected' : ''}>Администрация</option><option value="self" ${l && l.source === 'self' ? 'selected' : ''}>Сама компания</option></select></div>
    <div class="field full"><label>Слоган</label><input name="tagline" value="${v('tagline')}"></div>
    <div class="field full"><label>Описание</label><textarea name="description">${v('description')}</textarea></div>
    <div class="field"><label>Города (через запятую)</label><input name="cities" list="city-list" value="${esc(l ? citiesOf(l).join(', ') : 'Москва')}">${cityDatalist()}</div>
    <div class="field"><label>Адрес</label><input name="address" value="${v('address')}"></div>
    <div class="field"><label>Телефон</label><input name="phone" value="${v('phone')}"></div>
    <div class="field"><label>Сайт</label><input name="website" value="${v('website')}"></div>
    <div class="field"><label>Теги (через запятую)</label><input name="tags" value="${esc(l ? (l.tags || []).join(', ') : '')}"></div>
    <div class="field"><label>Товаров в каталоге (для магазина)</label><input name="products" type="number" value="${l && l.stats ? l.stats.products : ''}"></div>
    <div class="field full"><label>Оценки по товарам (каждая с новой строки: Категория | 4,8)</label><textarea name="productRatings">${esc(l ? (l.productRatings || []).map(x => `${x.name} | ${x.rating}`).join('\n') : '')}</textarea></div>
    <div class="field full"><label>Услуги и цены (каждая с новой строки: Название | Цена | Описание)</label><textarea name="services">${esc(l ? (l.services || []).map(s => `${s.name} | ${s.price} | ${s.description}`).join('\n') : '')}</textarea></div>
    <div class="field full"><label class="check"><input type="checkbox" name="ad" ${l && l.ad || !l ? 'checked' : ''}> Рекламное объявление</label>
    <label class="check" style="margin-left:18px"><input type="checkbox" name="verified" ${l && l.verified ? 'checked' : ''}> Проверенная компания</label></div>
  </div></form>`;
  openModal({ title: l ? 'Редактировать компанию' : 'Новая компания', body, footer: `<button class="btn btn-ghost" data-action="close-modal">Отмена</button><button type="submit" form="admin-form" class="btn btn-primary">${icon('check')} Сохранить</button>` });
}
function parseLines(text, n) {
  return String(text || '').split('\n').map(s => s.trim()).filter(Boolean).map(line => {
    const p = line.split('|').map(x => x.trim());
    return n === 2 ? { name: p[0], rating: Number(String(p[1] || '5').replace(',', '.')) || 5 } : { name: p[0], price: p[1] || 'по запросу', description: p[2] || '' };
  });
}

function showQuote(l) {
  const t = state.pricing.tariffs.find(x => x.id === l.tariff) || state.pricing.tariffs[0];
  const body = `<p class="card-hint" style="margin-bottom:14px">Объявление «${esc(l.name)}» опубликовано в категории «${esc(categoryName(l.category))}». Ниже — прайс, который действует для вашей карточки.</p>
    <div class="table-scroll"><table><thead><tr><th>Тариф / действие</th><th>Цена</th></tr></thead><tbody>
      <tr><td><b>${esc(t.name)}</b><div class="card-hint">${esc(t.desc)}</div></td><td><b>${t.price ? money(t.price) + ' / мес' : 'бесплатно'}</b></td></tr>
      ${(t.features || []).map(f => `<tr><td class="card-hint">• ${esc(f)}</td><td></td></tr>`).join('')}
      <tr><td>Переход по кнопке «На сайт»</td><td>${money(state.pricing.clickSite)}</td></tr>
      <tr><td>Нажатие «Позвонить»</td><td>${money(state.pricing.clickPhone)}</td></tr>
      <tr><td>Заявка (лид)</td><td>${money(state.pricing.lead)}</td></tr>
    </tbody></table></div>
    <div class="price-box" style="margin-top:16px"><div class="card-hint">Стоимость размещения</div><div class="big">${t.price ? money(t.price) : '0 ₽'}</div><div class="card-hint" style="margin-top:6px">Начисления за переходы и звонки учитываются отдельно — админ видит их в разделе «Начислено».</div></div>
    <div class="card" style="margin-top:16px"><div class="card-title" style="margin-bottom:4px">Отправить прайс покупателю</div>
      <p class="card-hint">Выберите канал и укажите контакт — прайс с тарифами и ценами придёт покупателю. В демо отправка имитируется и сохраняется в журнале админки.</p>
      <form id="send-quote-form" data-id="${l.id}" class="form-grid" style="margin-top:12px">
        <div class="field full"><label>Канал связи</label><div class="channel-grid">${CHANNELS.map((c, i) => `<label class="channel ${i === 0 ? 'active' : ''}"><input type="radio" name="channel" value="${c.id}" ${i === 0 ? 'checked' : ''}>${icon(c.icon)} ${c.name}</label>`).join('')}</div></div>
        <div class="field full"><label id="send-contact-label">Telegram</label><input id="send-contact" name="contact" placeholder="${CHANNELS[0].placeholder}" required></div>
        <div class="field full"><div id="send-status" class="card-hint" style="margin-bottom:8px"></div><button type="submit" class="btn btn-primary">${icon('send')} Отправить прайс</button></div>
      </form></div>`;
  openModal({ title: 'Прайс для вашей компании', body, footer: `<button class="btn btn-ghost" data-action="close-modal">Закрыть</button><button class="btn btn-primary" data-action="navigate" data-page="listing" data-id="${l.id}">Открыть карточку</button>` });
}

/* ===== Рендер ===== */
function render() {
  document.body.dataset.theme = state.ui.theme;
  renderHeader();
  const views = {
    home: viewHome, parent: viewParent, category: viewCategory, listing: viewListing,
    search: viewSearch, city: viewCity, add: viewAdd, admin: viewAdmin
  };
  const content = document.getElementById('content');
  content.innerHTML = (views[state.ui.page] || viewHome)(state.ui.id);
  renderFooter();
  renderCompareBar();
}

/* ===== События ===== */
document.addEventListener('click', e => {
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const a = el.dataset.action;
  if (a === 'close-overlay') { if (e.target === el) closeModal(); return; }
  switch (a) {
    case 'navigate': closeModal(); go(el.dataset.page, el.dataset.id); break;
    case 'theme': state.ui.theme = state.ui.theme === 'dark' ? 'light' : 'dark'; saveState(); render(); break;
    case 'compare-toggle': {
      const id = el.dataset.id;
      const idx = state.compareIds.indexOf(id);
      if (idx >= 0) { state.compareIds.splice(idx, 1); }
      else {
        if (state.compareIds.length >= 4) { toast('Можно сравнить не более 4 компаний', 'error'); break; }
        state.compareIds.push(id); toast('Компания добавлена к сравнению');
      }
      saveState(); render(); break;
    }
    case 'compare-remove': state.compareIds = state.compareIds.filter(x => x !== el.dataset.id); saveState(); render(); break;
    case 'compare-clear': state.compareIds = []; saveState(); render(); break;
    case 'compare-open': openCompareModal(); break;
    case 'tag-search': state.ui.query = el.dataset.q; go('search'); document.getElementById('header-search-input').value = el.dataset.q; break;
    case 'sort': state.ui.sort = el.dataset.sort; render(); break;
    case 'city-filter': state.ui.cityCat = el.dataset.cat; render(); break;
    case 'close-modal': closeModal(); break;
    case 'confirm': { const fn = pendingConfirm; closeModal(); if (fn) fn(); break; }
    case 'visit': {
      const l = state.listings.find(x => x.id === el.dataset.id);
      if (l && l.website) {
        l.clicks++;
        const amount = Number(state.pricing.clickSite || 0);
        l.spent = (l.spent || 0) + amount;
        state.charges.push({ id: uid(), date: isoDate(new Date()), listingId: l.id, listingName: l.name, type: 'site', amount });
        saveState();
        window.open(l.website, '_blank', 'noopener');
        toast(`Переход на сайт: ${l.name} · начислено ${money(state.pricing.clickSite)}`);
        if (state.ui.page === 'admin' || state.ui.page === 'listing') render();
      } else toast('Ссылка на сайт не указана', 'error');
      break;
    }
    case 'call': {
      const l = state.listings.find(x => x.id === el.dataset.id);
      if (l) {
        l.calls = (l.calls || 0) + 1;
        const amount = Number(state.pricing.clickPhone || 0);
        l.spent = (l.spent || 0) + amount;
        state.charges.push({ id: uid(), date: isoDate(new Date()), listingId: l.id, listingName: l.name, type: 'phone', amount });
        saveState();
        toast(`Телефон: ${l.phone} · начислено ${money(state.pricing.clickPhone)}`);
        if (state.ui.page === 'admin' || state.ui.page === 'listing') render();
      }
      break;
    }
    case 'profit-mode': state.ui.profitMode = el.dataset.mode; saveState(); render(); break;
    case 'admin-add': openAdminModal(null); break;
    case 'admin-edit': openAdminModal(el.dataset.id); break;
    case 'toggle-ad': {
      const l = state.listings.find(x => x.id === el.dataset.id);
      if (l) { l.ad = !l.ad; saveState(); render(); toast(l.ad ? 'Объявление добавлено в рекламные места' : 'Объявление убрано из рекламы'); }
      break;
    }
    case 'admin-delete': {
      const l = state.listings.find(x => x.id === el.dataset.id);
      confirmAction('Удалить компанию?', `«${l ? l.name : ''}» будет удалена из каталога.`, 'Удалить', () => {
        state.listings = state.listings.filter(x => x.id !== el.dataset.id); saveState(); render(); toast('Компания удалена');
      });
      break;
    }
  }
});

document.addEventListener('submit', e => {
  const f = e.target;
  if (f.id === 'hero-search-form' || f.id === 'header-search-form') {
    e.preventDefault();
    const input = f.querySelector('input');
    state.ui.query = input.value.trim();
    if (!state.ui.query) { toast('Введите запрос', 'error'); return; }
    go('search');
  }
  if (f.id === 'city-search-form') {
    e.preventDefault();
    const city = String(new FormData(f).get('city') || '').trim();
    if (!city) { toast('Введите город', 'error'); return; }
    if (!cityList().some(c => c.toLowerCase() === city.toLowerCase())) { toast('Город не найден в каталоге', 'error'); return; }
    go('city', cityList().find(c => c.toLowerCase() === city.toLowerCase()));
  }
  if (f.id === 'add-form') {
    e.preventDefault();
    const fd = new FormData(f);
    const extraCities = String(fd.get('newCities') || '').split(',').map(x => x.trim()).filter(Boolean);
    const cities = [...new Set([...fd.getAll('cities'), ...extraCities])];
    if (!cities.length) { toast('Выберите хотя бы один город', 'error'); return; }
    const l = {
      id: uid(), name: String(fd.get('name')).trim(), category: String(fd.get('category')),
      type: String(fd.get('type')), source: 'self', ad: fd.get('ad') === 'on', verified: false,
      tagline: String(fd.get('tagline') || '').trim(), description: String(fd.get('description') || '').trim(),
      cities, city: cities[0], address: String(fd.get('address') || '').trim(),
      phone: String(fd.get('phone') || '').trim(), website: String(fd.get('website') || '').trim(),
      tags: String(fd.get('tags') || '').split(',').map(x => x.trim()).filter(Boolean),
      color: '#7c5cff', logoText: String(fd.get('name')).trim().slice(0, 2).toUpperCase(),
      logo: String(fd.get('logo') || ''), tariff: String(fd.get('tariff') || 'base'), spent: 0, calls: 0,
      clicks: 0, reviews: [], services: parseLines(fd.get('services'), 3), productRatings: [], stats: null
    };
    state.listings.unshift(l); saveState();
    go('category', l.category);
    showQuote(l);
  }
  if (f.id === 'send-quote-form') {
    e.preventDefault();
    const fd = new FormData(f);
    const l = state.listings.find(x => x.id === f.dataset.id);
    const c = CHANNELS.find(x => x.id === fd.get('channel')) || CHANNELS[0];
    const contact = String(fd.get('contact') || '').trim();
    if (!l || !contact) { toast('Укажите контакт для отправки', 'error'); return; }
    const t = state.pricing.tariffs.find(x => x.id === l.tariff) || state.pricing.tariffs[0];
    state.sends.unshift({
      id: uid(), date: new Date().toISOString().slice(0, 10), listingId: l.id, listingName: l.name,
      channel: c.id, channelName: c.name, contact, tariffName: t.name, amount: t.price
    });
    saveState();
    document.getElementById('send-status').innerHTML = `<span style="color:var(--green);font-weight:700">✓ Прайс отправлен в ${esc(c.name)}: ${esc(contact)}</span>`;
    toast(`Прайс отправлен: ${c.name} · ${contact}`);
  }
  if (f.id === 'pricing-form') {
    e.preventDefault();
    const fd = new FormData(f);
    state.pricing.tariffs.forEach(t => { t.price = Number(fd.get('tariff_' + t.id)) || 0; });
    state.pricing.clickSite = Number(fd.get('clickSite')) || 0;
    state.pricing.clickPhone = Number(fd.get('clickPhone')) || 0;
    state.pricing.lead = Number(fd.get('lead')) || 0;
    saveState(); render(); toast('Тарифы и цены обновлены');
  }
  if (f.id === 'review-form') {
    e.preventDefault();
    const fd = new FormData(f);
    const l = state.listings.find(x => x.id === f.dataset.id);
    if (!l) return;
    l.reviews.push({
      id: uid(), author: String(fd.get('author')).trim(), rating: Number(fd.get('rating')),
      date: new Date().toISOString().slice(0, 10), text: String(fd.get('text')).trim()
    });
    saveState(); render(); toast('Спасибо! Отзыв опубликован');
  }
  if (f.id === 'admin-form') {
    e.preventDefault();
    const fd = new FormData(f);
    const id = f.dataset.id;
    const cities = [...new Set(String(fd.get('cities') || '').split(',').map(x => x.trim()).filter(Boolean))];
    const obj = {
      name: String(fd.get('name')).trim(), category: String(fd.get('category')),
      type: String(fd.get('type')), source: String(fd.get('source')),
      logo: String(fd.get('logo') || ''),
      tagline: String(fd.get('tagline') || '').trim(), description: String(fd.get('description') || '').trim(),
      cities, city: cities[0] || '', address: String(fd.get('address') || '').trim(),
      phone: String(fd.get('phone') || '').trim(), website: String(fd.get('website') || '').trim(),
      tags: String(fd.get('tags') || '').split(',').map(x => x.trim()).filter(Boolean),
      ad: fd.get('ad') === 'on', verified: fd.get('verified') === 'on',
      productRatings: parseLines(fd.get('productRatings'), 2), services: parseLines(fd.get('services'), 3),
      stats: { products: Number(fd.get('products')) || 0, deliveryDays: 2, stores: 1, since: 2020 }
    };
    if (id) {
      const l = state.listings.find(x => x.id === id);
      if (l) Object.assign(l, obj);
      toast('Компания обновлена');
    } else {
      state.listings.unshift({ id: uid(), color: '#7c5cff', logoText: obj.name.slice(0, 2).toUpperCase(), clicks: 0, spent: 0, calls: 0, tariff: 'base', reviews: [], ...obj });
      toast('Компания добавлена в каталог');
    }
    saveState(); closeModal(); render();
  }
});

document.addEventListener('change', e => {
  if (e.target.matches('input[data-logo-input]')) { handleLogoUpload(e.target); return; }
  if (e.target.id === 'city-filter') { state.ui.city = e.target.value; render(); }
  if (e.target.name === 'channel' && e.target.closest('#send-quote-form')) {
    const c = CHANNELS.find(x => x.id === e.target.value) || CHANNELS[0];
    document.querySelectorAll('.channel').forEach(el => el.classList.toggle('active', el.contains(e.target)));
    document.getElementById('send-contact-label').textContent = c.name;
    const input = document.getElementById('send-contact');
    input.placeholder = c.placeholder;
    input.type = c.id === 'email' ? 'email' : (c.id === 'sms' ? 'tel' : 'text');
  }
});

document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

render();
