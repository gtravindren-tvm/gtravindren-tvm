(function(){
  function init(){
    Components.renderHeader();
    Components.renderFooter();
    Components.initSearch();
    Utils.observeReveal();
    Cart.updateCartCountBadge();
    // Home-only sections
    Components.initCategoryCards?.();
    Components.initFeatured?.();

    window.addEventListener('storage', () => Cart.updateCartCountBadge());
  }
  window.Home = { init };
})();
