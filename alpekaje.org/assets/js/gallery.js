(function(){
    var tabs = document.querySelectorAll('#alpekaje-gallery .apk-tab-btn');
    var cards = Array.prototype.slice.call(document.querySelectorAll('#alpekaje-gallery .apk-card'));
    var lb = document.getElementById('apkLightbox');
    var lbImg = document.getElementById('apkLbImg');
    var lbTitle = document.getElementById('apkLbTitle');
    var lbCount = document.getElementById('apkLbCount');
    var visibleCards = cards.slice();
    var currentIdx = 0;

    function updateFilter(filter) {
      visibleCards = [];
      cards.forEach(function(card){
        var match = (filter === 'all' || card.getAttribute('data-album') === filter);
        card.classList.toggle('hidden', !match);
        if (match) visibleCards.push(card);
      });
    }

    tabs.forEach(function(btn){
      btn.addEventListener('click', function(){
        tabs.forEach(function(b){ b.classList.remove('active'); });
        btn.classList.add('active');
        updateFilter(btn.getAttribute('data-filter'));
      });
    });

    function showLightbox(idx) {
      if (!visibleCards.length) return;
      currentIdx = (idx + visibleCards.length) % visibleCards.length;
      var c = visibleCards[currentIdx];
      lbImg.src = c.getAttribute('data-full');
      lbImg.alt = c.getAttribute('data-title');
      lbTitle.textContent = c.getAttribute('data-title');
      lbCount.textContent = (currentIdx + 1) + ' / ' + visibleCards.length;
      lb.classList.add('open');
      lb.setAttribute('aria-hidden', 'false');
    }

    function closeLightbox() {
      lb.classList.remove('open');
      lb.setAttribute('aria-hidden', 'true');
      lbImg.src = '';
    }

    cards.forEach(function(card){
      card.addEventListener('click', function(){
        var idx = visibleCards.indexOf(card);
        if (idx >= 0) showLightbox(idx);
      });
    });

    document.getElementById('apkLbClose').addEventListener('click', closeLightbox);
    document.getElementById('apkLbPrev').addEventListener('click', function(){ showLightbox(currentIdx - 1); });
    document.getElementById('apkLbNext').addEventListener('click', function(){ showLightbox(currentIdx + 1); });
    lb.addEventListener('click', function(e){ if (e.target === lb) closeLightbox(); });
    document.addEventListener('keydown', function(e){
      if (!lb.classList.contains('open')) return;
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightbox(currentIdx - 1);
      if (e.key === 'ArrowRight') showLightbox(currentIdx + 1);
    });
  })();