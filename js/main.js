// Navigation toggle for mobile
(function () {
  var toggle = document.querySelector('.nav-toggle');
  var menu = document.getElementById('primary-menu');
  if (toggle && menu) {
    toggle.addEventListener('click', function () {
      var isOpen = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }
})();

// Smooth scroll for internal links
(function () {
  var links = document.querySelectorAll('a[href^="#"]');
  for (var i = 0; i < links.length; i++) {
    links[i].addEventListener('click', function (e) {
      var targetId = this.getAttribute('href').slice(1);
      if (!targetId) return;
      var target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        window.scrollTo({ top: target.offsetTop - 60, behavior: 'smooth' });
      }
    });
  }
})();

// Year in footer
(function () {
  var y = document.getElementById('year');
  if (y) y.textContent = String(new Date().getFullYear());
})();

// Theme toggle with persistence
(function(){
  var key = 'fg-theme';
  var root = document.documentElement;
  function applyTheme(t){ if (t === 'light') root.setAttribute('data-theme', 'light'); else root.removeAttribute('data-theme'); }
  var saved = localStorage.getItem(key);
  if (saved) applyTheme(saved);
  var btn = document.getElementById('theme-toggle');
  if (btn){
    btn.addEventListener('click', function(){
      var isLight = root.getAttribute('data-theme') === 'light';
      var next = isLight ? 'dark' : 'light';
      applyTheme(next);
      localStorage.setItem(key, next);
    });
  }
})();

// Hero carousel
(function(){
  var slides = document.querySelectorAll('#hero-slides .slide');
  if (!slides || !slides.length) return;
  var dotsContainer = document.getElementById('hero-dots');
  var current = 0;
  var interval = (window.FERTIGLOBE_CONFIG && window.FERTIGLOBE_CONFIG.CAROUSEL_INTERVAL_MS) || 4500;

  function goTo(index){
    for (var i=0;i<slides.length;i++) slides[i].classList.remove('active');
    slides[index].classList.add('active');
    var dots = dotsContainer.querySelectorAll('.dot');
    for (var d=0; d<dots.length; d++) dots[d].classList.remove('active');
    dots[index].classList.add('active');
    current = index;
  }

  // dots
  for (var j=0; j<slides.length; j++){
    var dot = document.createElement('button');
    dot.className = 'dot' + (j===0 ? ' active' : '');
    (function(idx){ dot.addEventListener('click', function(){ goTo(idx); }); })(j);
    dotsContainer.appendChild(dot);
  }

  setInterval(function(){ goTo((current + 1) % slides.length); }, interval);
})();

// Contact form submission (Formspree)
(function(){
  var form = document.getElementById('contact-form');
  if (!form) return;
  form.addEventListener('submit', function(e){
    e.preventDefault();
    var endpoint = (window.FERTIGLOBE_CONFIG && window.FERTIGLOBE_CONFIG.FORM_ENDPOINT) || "";
    var data = new FormData(form);
    if (!endpoint){
      var payload = {};
      data.forEach(function(value, key){ payload[key] = value; });
      alert('Demo mode: Configure js/config.js to enable real submission.\n\n' + JSON.stringify(payload, null, 2));
      form.reset();
      return;
    }
    fetch(endpoint, { method: 'POST', body: data, headers: { 'Accept': 'application/json' }})
      .then(function(res){ return res.ok ? res.json() : Promise.reject(res); })
      .then(function(){ alert('Thanks! Your message was sent.'); form.reset(); })
      .catch(function(){ alert('Sorry, there was a problem submitting the form.'); });
  });
})();

// Analytics (Plausible)
(function(){
  var cfg = window.FERTIGLOBE_CONFIG && window.FERTIGLOBE_CONFIG.ANALYTICS;
  if (!cfg || !cfg.ENABLED || !cfg.PLAUSIBLE_DOMAIN) return;
  var s = document.createElement('script');
  s.defer = true;
  s.setAttribute('data-domain', cfg.PLAUSIBLE_DOMAIN);
  s.src = 'https://plausible.io/js/script.js';
  document.head.appendChild(s);
})();

// Basic i18n (English/Arabic) – minimal subset
(function(){
  var dict = {
    en: {
      'nav.home': 'Home', 'nav.projects': 'Projects', 'nav.team': 'Team', 'nav.contact': 'Contact',
      'nav.about': 'About', 'nav.phase1': 'Phase 1', 'nav.phase2': 'Phase 2', 'nav.phase3': 'Phase 3', 'nav.phase4': 'Phase 4', 'nav.habits': 'Success Habits',
      'hero.title': 'OT Manufacturing Roadmap',
      'hero.subtitle': '90–180 day plan to align, pilot, and scale Industry 4.0 initiatives across Fertiglobe plants.',
      'cta.viewRoadmap': 'View Roadmap', 'cta.learnMore': 'Learn More',
      'carousel.champions.title': 'Champion Network', 'carousel.champions.desc': 'Enable trusted engineers to co-own pilots and scale adoption.',
      'carousel.quickwins.title': 'Quick Wins', 'carousel.quickwins.desc': 'Visible improvements in downtime and energy build credibility.',
      'carousel.standardize.title': 'Standardize for Scale', 'carousel.standardize.desc': 'Data tags, KPIs, and security baselines across all plants.',
      'projects.title': 'Projects & Pilots', 'projects.subtitle': 'High-impact pilots and initiatives accelerating Operations Excellence across Fertiglobe.',
      'team.title': 'Team & Champions', 'team.subtitle': 'The network enabling digital transformation across plants.',
      'contact.title': 'Contact', 'contact.subtitle': 'Reach the OT Manufacturing team for pilots, standards, or support.',
      'contact.form.title': 'Send a Message', 'contact.form.name': 'Name', 'contact.form.email': 'Email', 'contact.form.topic': 'Topic', 'contact.form.message': 'Message', 'contact.form.send': 'Send', 'contact.form.note': 'This demo form submits locally (no backend).',
      'contact.info.title': 'Contact Info', 'contact.info.email_label': 'Email:', 'contact.info.hq_label': 'HQ:', 'contact.info.plants_label': 'Plants:'
    },
    ar: {
      'nav.home': 'الرئيسية', 'nav.projects': 'المشاريع', 'nav.team': 'الفريق', 'nav.contact': 'تواصل',
      'nav.about': 'نبذة', 'nav.phase1': 'المرحلة 1', 'nav.phase2': 'المرحلة 2', 'nav.phase3': 'المرحلة 3', 'nav.phase4': 'المرحلة 4', 'nav.habits': 'عادات النجاح',
      'hero.title': 'خارطة طريق التصنيع التشغيلي',
      'hero.subtitle': 'خطة 90–180 يوماً للمواءمة وإطلاق التجارب وتوسيع مبادرات الصناعة 4.0 عبر مصانع فيرتيجلوب.',
      'cta.viewRoadmap': 'عرض الخارطة', 'cta.learnMore': 'المزيد',
      'carousel.champions.title': 'شبكة الأبطال', 'carousel.champions.desc': 'تمكين المهندسين الموثوقين من مشاركة ملكية التجارب وتوسيع التبني.',
      'carousel.quickwins.title': 'نتائج سريعة', 'carousel.quickwins.desc': 'تحسينات مرئية في التوقفات والطاقة تبني المصداقية.',
      'carousel.standardize.title': 'توحيد للمقياس', 'carousel.standardize.desc': 'وسوم البيانات ومؤشرات الأداء وخطوط الأساس الأمنية عبر جميع المصانع.',
      'projects.title': 'المشاريع والتجارب', 'projects.subtitle': 'تجارب ومبادرات عالية التأثير لتسريع التميّز التشغيلي عبر فيرتيجلوب.',
      'team.title': 'الفريق والأبطال', 'team.subtitle': 'الشبكة التي تمكّن التحول الرقمي عبر المصانع.',
      'contact.title': 'تواصل', 'contact.subtitle': 'تواصل مع فريق التصنيع التشغيلي للتجارب والمعايير أو الدعم.',
      'contact.form.title': 'أرسل رسالة', 'contact.form.name': 'الاسم', 'contact.form.email': 'البريد الإلكتروني', 'contact.form.topic': 'الموضوع', 'contact.form.message': 'الرسالة', 'contact.form.send': 'إرسال', 'contact.form.note': 'نموذج تجريبي بدون واجهة خلفية.',
      'contact.info.title': 'معلومات التواصل', 'contact.info.email_label': 'البريد:', 'contact.info.hq_label': 'المقر:', 'contact.info.plants_label': 'المصانع:'
    }
  };
  var key = 'fg-lang';
  var langBtn = document.getElementById('lang-toggle');
  var current = localStorage.getItem(key) || (window.FERTIGLOBE_CONFIG && window.FERTIGLOBE_CONFIG.I18N_DEFAULT) || 'en';
  function apply(lang){
    current = lang in dict ? lang : 'en';
    document.documentElement.setAttribute('lang', current);
    document.documentElement.dir = current === 'ar' ? 'rtl' : 'ltr';
    var elements = document.querySelectorAll('[data-i18n]');
    for (var i=0;i<elements.length;i++){
      var token = elements[i].getAttribute('data-i18n');
      if (dict[current][token]) elements[i].textContent = dict[current][token];
    }
    localStorage.setItem(key, current);
  }
  apply(current);
  if (langBtn){
    langBtn.addEventListener('click', function(){ apply(current === 'en' ? 'ar' : 'en'); });
  }
})();



