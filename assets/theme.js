/* Theme JS: cart drawer, add-to-cart, quick view */
(function(){
  function $(s, ctx){ return (ctx||document).querySelector(s); }
  function $all(s, ctx){ return Array.from((ctx||document).querySelectorAll(s)); }

  // Cart drawer toggle
  var cartToggle = $('#cart-toggle');
  var cartDrawer = $('#CartDrawer');
  if(cartToggle && cartDrawer){
    cartToggle.addEventListener('click', function(){
      cartDrawer.classList.add('active');
      cartDrawer.setAttribute('aria-hidden','false');
      document.body.style.overflow = 'hidden';
    });
    cartDrawer.querySelector('.cart-close').addEventListener('click', closeCart);
    cartDrawer.querySelector('.cart-drawer-backdrop').addEventListener('click', closeCart);
    function closeCart(){ cartDrawer.classList.remove('active'); cartDrawer.setAttribute('aria-hidden','true'); document.body.style.overflow = ''; }
  }

  // Add to cart (AJAX)
  document.addEventListener('submit', function(e){
    var form = e.target.closest('#AddToCartForm');
    if(!form) return;
    e.preventDefault();
    var data = {id: form.querySelector('[name=id]').value, quantity: parseInt(form.querySelector('[name=quantity]').value||1)};
    fetch('/cart/add.js', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)})
      .then(r=>r.json()).then(function(obj){
        // refresh cart drawer basic content
        fetch('/cart.js').then(r=>r.json()).then(function(cart){
          document.getElementById('cart-count').textContent = cart.item_count;
          // TODO: render cart items client-side for full UX
          alert('Added to cart: ' + (obj.title||'item'));
        });
      }).catch(function(){ alert('Add to cart failed'); });
  });

  // Inline add-to-cart buttons (on product-card)
  document.addEventListener('click', function(e){
    var btn = e.target.closest('.add-to-cart');
    if(!btn) return;
    var id = btn.getAttribute('data-variant-id');
    if(!id) { alert('No variant id'); return; }
    fetch('/cart/add.js', {method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({id:id,quantity:1})})
      .then(r=>r.json()).then(function(obj){ fetch('/cart.js').then(r=>r.json()).then(function(cart){ document.getElementById('cart-count').textContent = cart.item_count; alert('Added to cart: ' + (obj.title||'item')); }); })
      .catch(function(){ alert('Add to cart failed'); });
  });

  // Quick view
  document.addEventListener('click', function(e){
    var q = e.target.closest('.quick-view');
    if(!q) return;
    var handle = q.getAttribute('data-product-handle');
    openQuickView(handle);
  });

  function openQuickView(handle){
    var modal = document.getElementById('QuickView') || document.createElement('div');
    // if snippet exists in DOM, show it; otherwise, fetch product quickview via section render
    var qv = document.getElementById('QuickView');
    if(qv){
      qv.classList.add('active'); qv.setAttribute('aria-hidden','false');
      var content = qv.querySelector('#QvContent');
      content.innerHTML = 'Loading...';
      fetch('/products/' + handle + '?view=quick').then(r=>r.text()).then(function(html){ content.innerHTML = html; initQvClose(); });
    }
  }
  function initQvClose(){
    var qv = document.getElementById('QuickView');
    if(!qv) return;
    qv.querySelector('.qv-close').addEventListener('click', function(){ qv.classList.remove('active'); qv.setAttribute('aria-hidden','true'); });
    qv.querySelector('.qv-backdrop').addEventListener('click', function(){ qv.classList.remove('active'); qv.setAttribute('aria-hidden','true'); });
  }
})();
