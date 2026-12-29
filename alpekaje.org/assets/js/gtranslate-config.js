window.gtranslateSettings = window.gtranslateSettings || {};
window.gtranslateSettings['alpekaje'] = {
  "default_language": "id",
  "languages": ["id", "en", "ar", "zh-CN", "nl", "fr", "de", "it", "pt", "ru", "es"],
  "url_structure": "none",
  "native_language_names": 1,
  "wrapper_selector": "#gt-wrapper-alpekaje",
  "select_language_label": "Pilih Bahasa",
  "horizontal_position": "right",
  "vertical_position": "bottom"
};

(function () {
  var CODE_LABELS = {
    'id': 'ID',
    'en': 'EN',
    'ar': 'AR',
    'zh-CN': 'ZH',
    'nl': 'NL',
    'fr': 'FR',
    'de': 'DE',
    'it': 'IT',
    'pt': 'PT',
    'ru': 'RU',
    'es': 'ES'
  };

  var TRANSLATE_SVG = '<svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path d="M5 8l6 6"/>'
    + '<path d="M4 14l6-6 2-3"/>'
    + '<path d="M2 5h12"/>'
    + '<path d="M7 2h1"/>'
    + '<path d="M22 22l-5-10-5 10"/>'
    + '<path d="M14 18h6"/>'
    + '</svg>';

  var CHECK_SVG = '<svg class="apk-gt-check" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 10.5l4 4 8-9"/></svg>';

  function getLangCodeFromValue(val) {
    if (!val || val.indexOf('|') === -1) return 'id';
    return val.split('|')[1] || 'id';
  }

  function enhanceGTranslate() {
    var wrapper = document.getElementById('gt-wrapper-alpekaje');
    if (!wrapper) return false;
    var switcher = wrapper.querySelector('.gt_switcher_wrapper');
    var selectEl = wrapper.querySelector('select.gt_selector');
    if (!switcher || !selectEl) return false;
    if (switcher.querySelector('.apk-gt-widget')) return true;

    switcher.classList.add('apk-gt-host');
    selectEl.classList.add('apk-gt-native-select');

    var container = document.createElement('div');
    container.className = 'apk-gt-widget notranslate';

    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'apk-gt-fab';
    fab.setAttribute('aria-label', 'Pilih Bahasa / Translate');
    fab.setAttribute('aria-haspopup', 'listbox');
    fab.setAttribute('aria-expanded', 'false');
    fab.title = 'Pilih Bahasa / Translate';

    var activeCode = getLangCodeFromValue(selectEl.value);
    var badge = document.createElement('span');
    badge.className = 'apk-gt-badge';
    badge.textContent = CODE_LABELS[activeCode] || activeCode.toUpperCase();

    fab.innerHTML = TRANSLATE_SVG;
    fab.appendChild(badge);

    var menu = document.createElement('div');
    menu.className = 'apk-gt-menu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'Pilih Bahasa');

    var header = document.createElement('div');
    header.className = 'apk-gt-header';
    header.innerHTML = '<span class="apk-gt-header-icon">' + TRANSLATE_SVG + '</span><span>Pilih Bahasa</span>';
    menu.appendChild(header);

    var list = document.createElement('div');
    list.className = 'apk-gt-list';

    var itemButtons = [];
    Array.prototype.slice.call(selectEl.options).forEach(function (opt) {
      if (!opt.value) return;
      var code = getLangCodeFromValue(opt.value);
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'apk-gt-item';
      btn.setAttribute('role', 'option');
      btn.setAttribute('data-value', opt.value);
      btn.setAttribute('data-code', code);

      var isSelected = (opt.value === selectEl.value) || (!selectEl.value && code === 'id');
      if (isSelected) {
        btn.classList.add('is-active');
        btn.setAttribute('aria-selected', 'true');
      } else {
        btn.setAttribute('aria-selected', 'false');
      }

      btn.innerHTML = '<span class="apk-gt-code">' + (CODE_LABELS[code] || code.toUpperCase()) + '</span>'
        + '<span class="apk-gt-name">' + opt.textContent + '</span>'
        + CHECK_SVG;

      btn.addEventListener('click', function () {
        selectEl.value = opt.value;
        var evt = document.createEvent('HTMLEvents');
        evt.initEvent('change', true, false);
        selectEl.dispatchEvent(evt);
        syncActiveState(code);
        closeMenu();
      });

      itemButtons.push(btn);
      list.appendChild(btn);
    });

    menu.appendChild(list);
    container.appendChild(menu);
    container.appendChild(fab);
    switcher.appendChild(container);

    function syncActiveState(code) {
      badge.textContent = CODE_LABELS[code] || code.toUpperCase();
      itemButtons.forEach(function (b) {
        var active = b.getAttribute('data-code') === code;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', active ? 'true' : 'false');
      });
    }

    function openMenu() {
      container.classList.add('is-open');
      fab.setAttribute('aria-expanded', 'true');
    }

    function closeMenu() {
      container.classList.remove('is-open');
      fab.setAttribute('aria-expanded', 'false');
    }

    fab.addEventListener('click', function (e) {
      e.stopPropagation();
      if (container.classList.contains('is-open')) closeMenu();
      else openMenu();
    });

    document.addEventListener('click', function (e) {
      if (!container.contains(e.target)) closeMenu();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });

    selectEl.addEventListener('change', function () {
      syncActiveState(getLangCodeFromValue(selectEl.value));
    });

    return true;
  }

  function initWithRetry(attempts) {
    if (enhanceGTranslate()) return;
    if (attempts > 0) {
      setTimeout(function () { initWithRetry(attempts - 1); }, 120);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { initWithRetry(30); });
  } else {
    initWithRetry(30);
  }
})();
