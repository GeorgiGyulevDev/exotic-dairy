/* One shared navigation for the catalogue, product pages and corporate pages. */
(() => {
  const nav = document.getElementById('nav');
  const menuButton = document.getElementById('menuBtn');
  if (!nav) return;

  const products = nav.querySelector('[data-product-navigation]');
  const productButton = products?.querySelector('.nav-products-toggle');
  const productMenu = products?.querySelector('.nav-products-menu');
  const productLink = products?.querySelector('.nav-products-link');
  const desktopHover = window.matchMedia('(min-width: 1101px) and (hover: hover)');
  const mobileLayout = window.matchMedia('(max-width: 1100px)');
  let closeTimer;
  let openSource = null;

  function setProductsOpen(open, source = 'control') {
    clearTimeout(closeTimer);
    if (!productButton || !productMenu) return;
    openSource = open ? source : null;
    productMenu.hidden = !open;
    productButton.setAttribute('aria-expanded', String(open));
    productButton.setAttribute('aria-label', open ? 'Close product menu' : 'Open product menu');
  }

  function setNavigationOpen(open) {
    nav.classList.toggle('is-open', open);
    menuButton?.classList.toggle('is-open', open);
    menuButton?.setAttribute('aria-expanded', String(open));
    menuButton?.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    if (!open) setProductsOpen(false);
  }

  menuButton?.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    setNavigationOpen(open);
    // Show the visitor's current product immediately in the mobile menu.
    if (open && products?.classList.contains('is-current-section')) setProductsOpen(true);
  });

  productButton?.addEventListener('click', () => {
    // Moving the pointer to the button may already have opened the menu.
    // The first deliberate click keeps that menu open; a second click closes it.
    const open = productButton.getAttribute('aria-expanded') !== 'true' || openSource === 'hover';
    setProductsOpen(open, 'button');
  });

  products?.addEventListener('pointerenter', event => {
    if (desktopHover.matches && event.pointerType === 'mouse' && productMenu?.hidden) setProductsOpen(true, 'hover');
  });
  products?.addEventListener('pointerleave', event => {
    if (!desktopHover.matches || event.pointerType !== 'mouse') return;
    clearTimeout(closeTimer);
    closeTimer = setTimeout(() => {
      if (!products.contains(document.activeElement)) setProductsOpen(false);
    }, 140);
  });
  products?.addEventListener('focusout', event => {
    if (!products.contains(event.relatedTarget)) setProductsOpen(false);
  });
  products?.addEventListener('keydown', event => {
    if (event.key === 'Escape' && productButton?.getAttribute('aria-expanded') === 'true') {
      event.preventDefault();
      event.stopPropagation();
      setProductsOpen(false);
      productButton.focus();
    } else if (event.key === 'ArrowDown' && (event.target === productLink || event.target === productButton)) {
      event.preventDefault();
      setProductsOpen(true);
      productMenu.querySelector('a')?.focus();
    }
  });

  nav.addEventListener('click', event => {
    if (event.target.closest('a')) setNavigationOpen(false);
  });
  nav.addEventListener('keydown', event => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      event.preventDefault();
      event.stopPropagation();
      setNavigationOpen(false);
      menuButton?.focus();
    }
  });
  document.addEventListener('click', event => {
    if (!products?.contains(event.target) && !menuButton?.contains(event.target)) setProductsOpen(false);
    if (mobileLayout.matches && !nav.contains(event.target) && !menuButton?.contains(event.target)) setNavigationOpen(false);
  });
  mobileLayout.addEventListener('change', () => setNavigationOpen(false));
  desktopHover.addEventListener('change', () => setProductsOpen(false));

  function pageName(pathname) {
    const page = pathname.replace(/\/+$/, '').split('/').pop() || 'index';
    return page.toLowerCase().replace(/\.html$/, '');
  }
  const aliases = {
    'technology-hub': 'experience-hub',
    'our-solution': 'experience-hub',
    'participate': 'partnerships',
  };
  const route = pageName(window.location.pathname);
  const currentPage = aliases[route] || route;
  const productPages = ['products', 'camel-yogurt', 'camel-labneh', 'camel-brined-cheese', 'camel-soft-cheese'];
  const inProducts = productPages.includes(currentPage);
  products?.classList.toggle('is-current-section', inProducts);

  nav.querySelectorAll('a[href]').forEach(link => {
    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || link.classList.contains('modal-trigger')) return;
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return;
    const exactPage = pageName(url.pathname) === currentPage;
    const isParent = link === productLink;
    const active = isParent ? inProducts : exactPage;
    link.classList.toggle('active', active);
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', exactPage ? 'page' : 'true');
    else link.removeAttribute('aria-current');
  });
})();
