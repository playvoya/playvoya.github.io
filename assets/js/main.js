// PLAYVOYA — main interactions
(function () {
  // ---- Language switching (persisted across pages) ----
  var langToggle = document.getElementById('langToggle');
  var langList = document.getElementById('langList');
  var LANG_DISPLAY = { en: 'EN', ar: 'عربي', zh: '中文' };

  function getLang() {
    return localStorage.getItem('playvoya_lang') || 'en';
  }

  function applyLang(lang) {
    localStorage.setItem('playvoya_lang', lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (I18N[lang] && I18N[lang][key]) el.textContent = I18N[lang][key];
    });
    document.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (I18N[lang] && I18N[lang][key]) el.innerHTML = I18N[lang][key];
    });
    if (langToggle) {
      langToggle.innerHTML = LANG_DISPLAY[lang] + ' ▾';
    }
    if (langList) {
      langList.querySelectorAll('li').forEach(function (li) {
        li.classList.toggle('active', li.getAttribute('data-lang') === lang);
      });
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', function (e) {
      e.stopPropagation();
      langList.classList.toggle('open');
    });
  }

  if (langList) {
    langList.querySelectorAll('li').forEach(function (li) {
      li.addEventListener('click', function () {
        applyLang(li.getAttribute('data-lang'));
        langList.classList.remove('open');
      });
    });
  }

  document.addEventListener('click', function () {
    if (langList) langList.classList.remove('open');
  });

  // ---- Mobile nav ----
  var navToggle = document.getElementById('navToggle');
  var nav = document.getElementById('nav');
  if (navToggle && nav) {
    navToggle.addEventListener('click', function () {
      nav.classList.toggle('open');
    });
    nav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { nav.classList.remove('open'); });
    });
  }

  // ---- Highlight current page in nav ----
  var current = document.body.getAttribute('data-page');
  if (current && nav) {
    nav.querySelectorAll('a[data-nav]').forEach(function (a) {
      if (a.getAttribute('data-nav') === current) a.classList.add('current');
    });
  }

  // ---- FAQ 折叠交互 ----
  document.querySelectorAll('.faq-q').forEach(function (q) {
    q.addEventListener('click', function () {
      var item = q.parentElement;
      var wasOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
      if (!wasOpen) item.classList.add('open');
    });
  });

  // ---- 卡片点击展开详情（acc-card） ----
  document.querySelectorAll('.acc-card').forEach(function (card) {
    card.addEventListener('click', function () {
      card.classList.toggle('open');
    });
  });

  // ---- Apply persisted language on load ----
  applyLang(getLang());

  // ---- Reveal on scroll ----
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.15 });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }
})();
