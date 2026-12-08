/* ============================================================
   BON PERGOLA — Mobile Gallery "Show All" Button
   ============================================================
   Pairs with bon-mobile.css §7. After 8 images the rest are
   hidden on mobile; this script adds a "Show all NN photos"
   button users can tap.

   Include in theme.liquid before </body>:
     {{ 'bon-mobile-gallery.js' | asset_url | script_tag }}
   ============================================================ */
(function () {
  if (window.matchMedia('(min-width: 750px)').matches) return;

  function setup() {
    var gallery = document.querySelector('.product__media-list, .product-media-gallery');
    if (!gallery) return;

    var items = gallery.querySelectorAll(':scope > li, :scope > .product-media-gallery__item');
    if (items.length <= 8) return;

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'bon-show-all-btn';
    btn.textContent = 'Show all ' + items.length + ' photos';

    gallery.insertAdjacentElement('afterend', btn);

    btn.addEventListener('click', function () {
      items.forEach(function (el) { el.classList.add('bon-show-all'); });
      gallery.classList.add('bon-show-all-active');
      btn.remove();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', setup);
  } else {
    setup();
  }
})();
