const navigationItems = [
  { label: 'Home', href: 'index.html', key: 'home' },
  { label: 'Services & Prices', href: 'services-page/index.html', key: 'services' },
  { label: 'Terms of Service', href: 'tos/index.html', key: 'tos' },
  { label: 'Commission Form', href: 'commission-form/index.html', key: 'form' },
  { label: 'Commission Queue', href: 'commission-queue/index.html', key: 'queue' }
];

// Root page lives at the project root; all other pages are one directory deep.
function getRootPrefix() {
  return /\/(services-page|tos|commission-form|commission-queue)\/(index\.html)?$/.test(location.pathname)
    ? '../'
    : '';
}

function renderNavigation(prefix) {
  return navigationItems.map(item =>
    `<a href="${prefix}${item.href}" ${item.key === window.__activePage ? 'aria-current="page"' : ''}>${item.label}</a>`
  ).join('');
}

export function mountHeader(activePage = '') {
  const host = document.querySelector('#site-header');
  if (!host) return;

  window.__activePage = activePage;
  const prefix = getRootPrefix();
  host.innerHTML = `
    <header class="site-header">
      <div class="nav-wrap">
        <a class="brand" href="${prefix}index.html" aria-label="Artist Portfolio — Home">
          <img src="${prefix}assets/images/logo.svg" alt="">
          <span>ARTIST PORTFOLIO</span>
        </a>
        <button class="menu-toggle" type="button" aria-expanded="false" aria-controls="main-navigation">
          <span class="menu-label">MENU</span> <span aria-hidden="true">☰</span>
        </button>
        <nav class="nav-links" id="main-navigation" aria-label="Main navigation">
          ${renderNavigation(prefix)}
        </nav>
      </div>
    </header>`;

  const button = host.querySelector('.menu-toggle');
  const nav = host.querySelector('.nav-links');

  button.addEventListener('click', () => {
    const expanded = nav.classList.toggle('open');
    button.setAttribute('aria-expanded', String(expanded));
    button.querySelector('.menu-label').textContent = expanded ? 'CLOSE' : 'MENU';
  });

  nav.addEventListener('click', event => {
    if (event.target.closest('a')) {
      nav.classList.remove('open');
      button.setAttribute('aria-expanded', 'false');
      button.querySelector('.menu-label').textContent = 'MENU';
    }
  });
}

export function mountFooter() {
  const host = document.querySelector('#site-footer');
  if (!host) return;

  const prefix = getRootPrefix();
  host.innerHTML = `
    <footer class="site-footer">
      <div class="footer-inner">
        <div class="footer-top">
          <section class="footer-brand">
            <div class="footer-title">✺ A little art & magic ✺</div>
            <p>Independent illustration, character design and commissions.</p>
            <a class="footer-cta" href="${prefix}commission-form/index.html">Start a commission ↗</a>
          </section>
          <section>
            <p class="smallcaps">Explore the site</p>
            <nav class="footer-links" aria-label="Footer navigation">
              ${navigationItems.map(item => `<a href="${prefix}${item.href}">${item.label}</a>`).join('')}
            </nav>
          </section>
          <section>
            <p class="smallcaps">Find me elsewhere</p>
            <div class="footer-links">
              <a href="#" data-placeholder-link>Instagram · add your link</a>
              <a href="#" data-placeholder-link>Bluesky / X · add your link</a>
              <a href="#" data-placeholder-link>Ko-fi · add your link</a>
            </div>
            <p class="footer-hint">Replace these sample links with your real profiles.</p>
          </section>
        </div>
        <div class="footer-bottom">
          <span>© <span data-current-year></span> Artist Portfolio</span>
          <a href="${prefix}tos/index.html">Terms of Service</a>
          <span>Made with care · All artwork placeholders are replaceable</span>
        </div>
      </div>
    </footer>`;

  host.querySelector('[data-current-year]').textContent = new Date().getFullYear();
  host.querySelectorAll('[data-placeholder-link]').forEach(link => {
    link.addEventListener('click', event => event.preventDefault());
  });
}
