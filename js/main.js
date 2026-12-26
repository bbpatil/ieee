(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById('themeToggle');
  const stored = localStorage.getItem('portfolio-theme');
  const preferred = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  const applyTheme = theme => { root.dataset.theme = theme; localStorage.setItem('portfolio-theme', theme); themeToggle?.setAttribute('aria-label', `Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`); };
  applyTheme(stored || preferred);
  themeToggle?.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'));

  const menu = document.getElementById('menuToggle');
  const nav = document.getElementById('primaryNav');
  menu?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); });
  nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu?.setAttribute('aria-expanded','false'); }));

  const header = document.getElementById('siteHeader');
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.navlinks a')];
  const updateScroll = () => {
    header?.classList.toggle('scrolled', window.scrollY > 8);
    const y = window.scrollY + 130;
    let current = sections[0]?.id;
    sections.forEach(s => { if (s.offsetTop <= y) current = s.id; });
    links.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${current}`));
  };
  window.addEventListener('scroll', updateScroll, {passive:true}); updateScroll();

  // Gallery filtering is intentionally scoped to gallery controls only.
  const galleryButtons = document.querySelectorAll('[data-gallery-cat]');
  const galleryItems = document.querySelectorAll('.gallery-card');
  galleryButtons.forEach(btn => btn.addEventListener('click', () => {
    galleryButtons.forEach(x => x.classList.remove('active')); btn.classList.add('active');
    const category = btn.dataset.galleryCat;
    galleryItems.forEach(item => item.classList.toggle('hidden', category !== 'all' && !item.dataset.galleryCats.split(' ').includes(category)));
  }));

  // Evidence filtering is separately scoped, avoiding the original selector collision.
  const evidenceButtons = document.querySelectorAll('#evidence [data-cat]');
  const evidenceItems = document.querySelectorAll('#evidence .evidence a[data-cat]');
  evidenceButtons.forEach(btn => btn.addEventListener('click', () => {
    evidenceButtons.forEach(x => x.classList.remove('active')); btn.classList.add('active');
    const category = btn.dataset.cat;
    evidenceItems.forEach(item => item.classList.toggle('hidden', category !== 'all' && item.dataset.cat !== category));
  }));
})();
