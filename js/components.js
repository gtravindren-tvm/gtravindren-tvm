(function(){
  function renderHeader(){
    const header = document.getElementById('site-header');
    if (!header) return;
    const categories = (window.PRODUCTS?.reduce((set, p) => set.add(p.category), new Set()) || new Set(['Guitars','Pianos','Keyboards','Drums','Violins','Flutes','Saxophones','Microphones']));
    const cats = Array.from(categories);
    header.innerHTML = `
      <header class="site-header">
        <div class="container nav">
          <a class="logo" href="/index.html" aria-label="Luthier & Co. home">
            <span class="logo__mark"></span>
            <span>Luthier & Co.</span>
          </a>
          <nav class="nav__links" aria-label="Main">
            ${cats.slice(0,6).map(c => `<a class="nav__link" href="/products.html?category=${encodeURIComponent(c)}">${c}</a>`).join('')}
            <a class="nav__link" href="/products.html">All</a>
          </nav>
          <div class="search" role="search">
            <svg class="icon" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M15.5 14h-.79l-.28-.27A6.471 6.471 0 0016 9.5 6.5 6.5 0 109.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zM10 14a4 4 0 110-8 4 4 0 010 8z"/></svg>
            <input id="search-input" type="search" placeholder="Search instruments..." autocomplete="off" />
            <div class="suggestions" id="search-suggestions" role="listbox"></div>
          </div>
          <a class="btn btn-outline" href="/cart.html" id="cart-btn" aria-label="Cart">
            <span>Cart</span>
            <span id="cart-count" class="badge"></span>
          </a>
        </div>
      </header>
    `;
  }

  function renderFooter(){
    const footer = document.getElementById('site-footer');
    if (!footer) return;
    const year = new Date().getFullYear();
    footer.innerHTML = `
      <footer class="site-footer">
        <div class="container footer">
          <div class="footer__links">
            <a href="/index.html">Home</a>
            <a href="/products.html">Shop</a>
            <a href="#">Support</a>
            <a href="#">Contact</a>
          </div>
          <div class="footer__copy">© ${year} Luthier & Co. All rights reserved.</div>
        </div>
      </footer>
    `;
  }

  function initSearch(){
    const input = document.getElementById('search-input');
    const pop = document.getElementById('search-suggestions');
    if (!input || !pop) return;
    const onInput = Utils.debounce(() => {
      const q = input.value.trim().toLowerCase();
      if (!q) { pop.classList.remove('open'); pop.innerHTML = ''; return; }
      const results = (window.PRODUCTS || []).filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      ).slice(0,8);
      if (results.length === 0) { pop.classList.remove('open'); pop.innerHTML=''; return; }
      pop.innerHTML = results.map(p => `
        <a class="suggestion" href="/product.html?id=${encodeURIComponent(p.id)}" role="option">
          <img src="${p.images?.[0] || '/assets/images/placeholder.svg'}" alt="${p.name}" onerror="this.src='/assets/images/placeholder.svg'"/>
          <div>
            <div>${p.name}</div>
            <div class="suggestion__meta">${p.brand} • ${p.category}</div>
          </div>
          <div class="price">${Utils.formatPrice(p.price)}</div>
        </a>
      `).join('');
      pop.classList.add('open');
    }, 150);
    input.addEventListener('input', onInput);
    document.addEventListener('click', (e) => {
      if (!pop.contains(e.target) && e.target !== input) pop.classList.remove('open');
    });
  }

  function initCategoryCards(){
    const wrapper = document.getElementById('category-grid');
    if (!wrapper) return;
    const set = window.PRODUCTS?.reduce((acc, p) => acc.add(p.category), new Set()) || new Set(['Guitars','Pianos','Keyboards','Drums','Violins','Flutes']);
    const cats = Array.from(set);
    wrapper.innerHTML = cats.map(c => `
      <a class="category-card" href="/products.html?category=${encodeURIComponent(c)}">
        <div class="category-card__img" style="background-image:url('https://source.unsplash.com/600x400/?${encodeURIComponent(c)}');"></div>
        <div class="category-card__content">
          <h3>${c}</h3>
          <span class="btn btn-outline">Shop</span>
        </div>
      </a>
    `).join('');
  }

  function initFeatured(){
    const grid = document.getElementById('featured-grid');
    if (!grid) return;
    const items = (window.PRODUCTS || []).filter(p => p.featured).slice(0,8);
    grid.innerHTML = items.map(p => productCard(p)).join('');
  }

  function productCard(p){
    return `
      <article class="product-card">
        <a class="product-card__img" href="/product.html?id=${encodeURIComponent(p.id)}" aria-label="${p.name}">
          <img src="${p.images?.[0] || '/assets/images/placeholder.svg'}" alt="${p.name}" onerror="this.src='/assets/images/placeholder.svg'"/>
        </a>
        <div class="product-card__body">
          <a class="product-card__title" href="/product.html?id=${encodeURIComponent(p.id)}">${p.name}</a>
          <div class="muted">${p.brand} • ${p.category}</div>
          <div>${Utils.starRating(p.rating)} <span class="muted">(${p.reviewCount})</span></div>
          <div class="price">${Utils.formatPrice(p.price)}</div>
          <button class="btn btn-primary" onclick="Cart.addItem('${p.id}',1);">Add to Cart</button>
        </div>
      </article>
    `;
  }

  window.Components = { renderHeader, renderFooter, initSearch, initCategoryCards, initFeatured, productCard };
})();
