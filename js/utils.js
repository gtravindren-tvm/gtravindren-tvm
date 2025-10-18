(function(){
  const Utils = {
    select(selector, scope = document){ return scope.querySelector(selector); },
    selectAll(selector, scope = document){ return Array.from(scope.querySelectorAll(selector)); },
    create(tag, opts = {}){
      const el = document.createElement(tag);
      Object.assign(el, opts);
      return el;
    },
    formatPrice(value){
      try { return new Intl.NumberFormat(undefined, { style: 'currency', currency: 'USD'}).format(value); }
      catch { return `$${value.toFixed(2)}`; }
    },
    debounce(fn, delay = 200){
      let t; return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), delay); };
    },
    getQueryParam(key){
      const url = new URL(window.location.href);
      return url.searchParams.get(key);
    },
    clamp(n, min, max){ return Math.min(Math.max(n, min), max); },
    starRating(rating, size = 16){
      const full = Math.floor(rating);
      const half = rating - full >= 0.5;
      const outOf = 5;
      const stars = [];
      const starSvg = (fill) => `<svg class="star" viewBox="0 0 24 24" width="${size}" height="${size}" aria-hidden="true"><path fill="${fill}" d="M12 .587l3.668 7.431 8.2 1.193-5.934 5.787 1.401 8.168L12 18.896l-7.335 3.87 1.401-8.168L.132 9.211l8.2-1.193L12 .587z"/></svg>`;
      for (let i=0;i<full;i++) stars.push(starSvg('#ffce6b'));
      if (half) stars.push(starSvg('url(#half)'));
      for (let i=full + (half?1:0); i<outOf; i++) stars.push(starSvg('#3a3a3d'));
      return `<span class="rating" title="${rating.toFixed(1)} / 5">${stars.join('')}</span>`;
    },
    observeReveal(){
      const els = document.querySelectorAll('.reveal');
      const io = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('show'); });
      }, { threshold: 0.15 });
      els.forEach(el => io.observe(el));
    },
  };
  window.Utils = Utils;
})();
