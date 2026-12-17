const state = { config: null, apps: [], translations: null, lang: 'ar' };

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const valueFor = (value, lang = state.lang) => value && typeof value === 'object' ? (value[lang] ?? value.en ?? value.ar ?? '') : (value ?? '');
const esc = (value = '') => String(value).replace(/[&<>'"]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;',"'":'&#39;','"':'&quot;'}[character]));

async function loadData() {
  const [configResponse, appsResponse, translationResponse] = await Promise.all([
    fetch('data/site-config.json'), fetch('data/apps.json'), fetch('data/translations.json')
  ]);
  if (!configResponse.ok || !appsResponse.ok || !translationResponse.ok) throw new Error('Unable to load site data');
  [state.config, state.apps, state.translations] = await Promise.all([
    configResponse.json(), appsResponse.json(), translationResponse.json()
  ]);
  const savedLanguage = localStorage.getItem('publisher-language');
  state.lang = savedLanguage && state.translations[savedLanguage] ? savedLanguage : state.config.defaultLanguage || 'ar';
}

function t(key) { return state.translations?.[state.lang]?.[key] ?? key; }

function applyBranding() {
  const { config } = state;
  document.documentElement.style.setProperty('--lime', config.primaryColor || '#c8ff4d');
  document.documentElement.style.setProperty('--violet', config.secondaryColor || '#8b7bff');
  document.documentElement.style.setProperty('--sky', config.accentColor || '#76e4ff');
  $$('[data-config="logo"]').forEach(image => { image.src = config.logo || image.src; });
  $$('[data-config-text="publisherName"]').forEach(element => { element.textContent = valueFor(config.publisherName); });
  $$('[data-config="favicon"]').forEach(link => { link.href = config.favicon || link.href; });
  document.title = `${valueFor(config.publisherName)} — ${state.lang === 'ar' ? 'تطبيقات وألعاب Android' : 'Android apps & games'}`;
  const description = $('meta[name="description"]');
  if (description) description.content = valueFor(config.description);
  const ogTitle = $('meta[property="og:title"]');
  if (ogTitle) ogTitle.content = valueFor(config.publisherName);
}

function applyLanguage() {
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
  document.body.dataset.lang = state.lang;
  $$('[data-i18n]').forEach(element => { element.textContent = t(element.dataset.i18n); });
  $$('[data-i18n-aria]').forEach(element => { element.setAttribute('aria-label', t(element.dataset.i18nAria)); });
  $$('[data-config-text="publisherName"]').forEach(element => { element.textContent = valueFor(state.config.publisherName); });
  applyBranding();
  renderApps(); renderDeveloperInfo(); renderPlatforms(); renderContact();
  const languageButton = $('.language-toggle');
  if (languageButton) languageButton.querySelector('[data-i18n]').textContent = t('language.switch');
}

function renderApps() {
  const grid = $('#apps-grid');
  if (!grid) return;
  grid.innerHTML = state.apps.map(app => `
    <article class="app-card reveal is-visible">
      <div class="app-head"><img class="app-icon" src="${esc(app.icon)}" alt="${esc(valueFor(app.name))} icon" loading="lazy" /><span class="app-status">${esc(valueFor(app.status))}</span></div>
      <h3>${esc(valueFor(app.name))}</h3>
      <p>${esc(valueFor(app.description))}</p>
      <div class="app-meta"><div><div class="app-category">${esc(valueFor(app.category))}</div><div class="app-package">${esc(t('apps.package'))}: ${esc(app.packageId)}</div></div><a class="play-link" href="${esc(app.playUrl)}" target="_blank" rel="noopener noreferrer"><span>${esc(t('apps.play'))}</span><span>↗</span></a></div>
    </article>`).join('');
}

function row(labelKey, icon, content) {
  if (!content) return '';
  return `<div class="info-row"><div class="info-label"><span class="info-icon">${icon}</span><span>${esc(t(labelKey))}</span></div><div class="info-value">${content}</div></div>`;
}

function renderDeveloperInfo() {
  const target = $('#developer-info');
  if (!target) return;
  const { contact = {}, platforms = {} } = state.config;
  const link = (url, label) => url ? `<a href="${esc(url)}" target="_blank" rel="noopener noreferrer">${esc(label || url)}</a>` : '';
  const email = contact.email ? `<a href="mailto:${esc(contact.email)}">${esc(contact.email)}</a>` : '';
  const phone = contact.phone ? `<a href="tel:${esc(contact.phone.replace(/\s+/g, ''))}">${esc(contact.phone)}</a>` : '';
  const country = valueFor(contact.country);
  target.innerHTML = [
    row('developer.name', 'ID', esc(valueFor(state.config.publisherName))),
    row('developer.email', '@', email), row('developer.phone', 'TEL', phone),
    row('developer.country', 'EG', esc(country)), row('developer.address', '⌖', esc(contact.address)),
    row('developer.website', '↗', link(contact.website)), row('developer.profile', 'GP', link(platforms.googlePlayDeveloper))
  ].join('');
}

function renderPlatforms() {
  const target = $('#platform-grid'); if (!target) return;
  const platforms = state.config.platforms || {};
  const cards = [
    { key: 'play', label: 'platform.play', icon: 'GP', url: platforms.googlePlayDeveloper },
    { key: 'admob', label: 'platform.admob', icon: 'AM', url: platforms.admob },
    { key: 'privacy', label: 'platform.privacy', icon: 'PP', url: platforms.privacy || 'privacy-policy.html' }
  ];
  target.innerHTML = cards.map(card => card.url ? `<a class="platform-card" href="${esc(card.url)}" ${card.url.startsWith('http') ? 'target="_blank" rel="noopener noreferrer"' : ''}><span class="platform-icon">${card.icon}</span><h3>${esc(t(card.label))}</h3><span class="platform-arrow">↗</span></a>` : `<div class="platform-card platform-disabled"><span class="platform-icon">${card.icon}</span><h3>${esc(t(card.label))}</h3><span class="platform-arrow">—</span></div>`).join('');
}

function renderContact() {
  const target = $('#contact-actions'); if (!target) return;
  const { contact = {}, socialLinks = {} } = state.config;
  const actions = [];
  if (contact.email) actions.push(`<a class="contact-action" href="mailto:${esc(contact.email)}"><span>${esc(t('contact.email'))}<br /><small>${esc(contact.email)}</small></span><span>↗</span></a>`);
  if (contact.phone) actions.push(`<a class="contact-action" href="tel:${esc(contact.phone.replace(/\s+/g, ''))}"><span>${esc(t('developer.phone'))}<br /><small>${esc(contact.phone)}</small></span><span>↗</span></a>`);
  Object.entries(socialLinks).forEach(([network, url]) => { if (url) actions.push(`<a class="contact-action" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span>${esc(network)}</span><span>↗</span></a>`); });
  target.innerHTML = actions.length ? actions.join('') : `<div class="contact-empty">${esc(t('contact.noData'))}</div>`;
}

function setupInteractions() {
  const header = $('.site-header'); const fab = $('.back-to-top-fab'); const menu = $('.site-nav'); const toggle = $('.menu-toggle');
  const closeMenu = () => { menu?.classList.remove('is-open'); toggle?.setAttribute('aria-expanded', 'false'); };
  toggle?.addEventListener('click', () => { const open = menu.classList.toggle('is-open'); toggle.setAttribute('aria-expanded', String(open)); });
  $$('.site-nav a').forEach(link => link.addEventListener('click', closeMenu));
  $('.language-toggle')?.addEventListener('click', () => { state.lang = state.lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('publisher-language', state.lang); applyLanguage(); });
  fab?.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  const revealObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) entry.target.classList.add('is-visible'); }), { threshold: .12 });
  $$('.reveal').forEach(element => revealObserver.observe(element));
  const sections = $$('main section[id]');
  const sectionObserver = new IntersectionObserver(entries => entries.forEach(entry => { if (entry.isIntersecting) { $$('.nav-link').forEach(link => link.classList.toggle('is-active', link.dataset.section === entry.target.id)); } }), { rootMargin: '-30% 0px -60% 0px' });
  sections.forEach(section => sectionObserver.observe(section));
  window.addEventListener('scroll', () => { const scrolled = window.scrollY > 20; header?.classList.toggle('is-scrolled', scrolled); fab?.classList.toggle('is-visible', window.scrollY > 500); }, { passive: true });
}

async function init() {
  try { await loadData(); applyLanguage(); setupInteractions(); $('#year').textContent = new Date().getFullYear(); }
  catch (error) { console.error(error); document.body.classList.add('data-error'); }
}

document.addEventListener('DOMContentLoaded', init);
