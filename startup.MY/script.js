// ==================== الغلاف الرئيسي وتفعيل الوضع الصارم (IIFE & Strict Mode) ====================
(function () {
  'use strict';
// ============================================================================================

  // ==================== قائمة الموبايل والتنقل السلس وحالة التمرير (Navigation, Smooth Scroll & Sticky Header) ====================
  var nav = document.querySelector('.nav');
  var menuToggle = document.getElementById('menuToggle');
  var navLinks = document.getElementById('navLinks');

  function closeMenu() {
    menuToggle.classList.remove('open');
    navLinks.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }

  menuToggle.addEventListener('click', function () {    
    var isOpen = navLinks.classList.toggle('open');
    menuToggle.classList.toggle('open', isOpen);
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeMenu();
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 860) closeMenu();
  });

  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      var id = link.getAttribute('href');
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      history.replaceState(null, '', id);
    });
  });

  function onScroll() {
    nav.classList.toggle('scrolled', window.scrollY > 10);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
  // ========================================================================================================================

  // ==================== فلترة المشاريع حسب التصنيف (Project Category Filters) ====================
  var filters = document.querySelectorAll('.filter');
  var projects = document.querySelectorAll('.project');

  filters.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-filter');
      filters.forEach(function (f) {
        var active = f === btn;
        f.classList.toggle('active', active);
        f.setAttribute('aria-selected', String(active));
      });
      projects.forEach(function (card) {
        var match = value === 'all' || card.getAttribute('data-category') === value;
        card.classList.toggle('hide', !match);
        card.classList.remove('pop');
        if (match) {
          void card.offsetWidth;
          card.classList.add('pop');
        }
      });
    });
  });
  // =============================================================================================

  // ==================== تأثير ظهور العناصر عند التمرير (Scroll Reveal Observer) ====================
  var revealItems = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    revealItems.forEach(function (el, i) {
      el.style.transitionDelay = (i % 3) * 80 + 'ms';
      observer.observe(el);
    });
  } else {
    revealItems.forEach(function (el) { el.classList.add('visible'); });
  }
  // ===========================================================================================

  // ==================== بيانات المشاريع ودراسات الحالة (Projects Data) ====================
  var projectData = {
    p1: { cat: 'automation', title: 'Smart Orders & Stock Hub', client: '[Client name]', duration: '[X weeks]', role: 'Workflow design & build',
      overview: 'One automated hub that connects incoming orders, live stock levels and supplier alerts.',
      challenge: 'Orders and inventory lived in separate sheets and chats, so stock errors and late reorders were common.',
      solution: 'An n8n workflow captures every order, updates stock in Google Sheets and alerts the team and suppliers when items run low.',
      results: ['[X]% less manual order entry', '[X] hours saved per week', 'Zero missed reorder alerts'],
      tools: ['n8n', 'Google Sheets', 'Slack'],
      demo: '#'
    },
    p2: { cat: 'automation', title: 'Automated Lead & CRM Pipeline', client: '[Client name]', duration: '[X weeks]', role: 'CRM and AI workflow build',
      overview: 'Leads are captured, scored by AI and routed to the CRM without manual entry.',
      challenge: 'Incoming leads were reviewed by hand and often reached the sales team late.',
      solution: 'A connected n8n pipeline validates leads, uses AI to score intent and creates qualified CRM records automatically.',
      results: ['Faster lead response', 'Fewer duplicate records', '[X]% more qualified leads'],
      tools: ['n8n', 'CRM API', 'OpenAI'],
      demo: '#'
    },
    p3: { cat: 'automation', title: 'Telegram Operations Bot', client: '[Client name]', duration: '[X weeks]', role: 'Bot and integration development',
      overview: 'A team bot that reports sales, logs tasks and answers questions on demand.',
      challenge: 'Managers had to check several tools to get daily updates and record recurring tasks.',
      solution: 'The Telegram bot connects to operational sources, generates summaries and writes approved actions back to the team workspace.',
      results: ['24/7 reporting', 'Less time spent on status updates', 'Centralized team requests'],
      tools: ['Telegram API', 'n8n', 'AI Agent'],
      demo: '#'
    },
    p4: { cat: 'media', title: 'Short-Form Growth Campaign', client: '[Client name]', duration: '[X weeks]', role: 'Editing and motion direction',
      overview: 'A month of fast-paced Reels and Shorts built for watch time and shares.',
      challenge: 'Raw clips had strong moments but lacked a consistent hook, pace and visual identity.',
      solution: 'We shaped each piece around a clear retention pattern, added motion graphics and optimized every cut for short-form platforms.',
      results: ['[X]% more watch time', '[X] content-ready videos', 'Consistent visual identity'],
      tools: ['Premiere Pro', 'CapCut', 'After Effects'],
      demo: '#'
    },
    p5: { cat: 'media', title: 'Brand Motion Package', client: '[Client name]', duration: '[X weeks]', role: 'Brand motion design',
      overview: 'Animated logo, lower thirds and transitions that give a brand a consistent look.',
      challenge: 'The brand used mismatched titles and transitions across channels.',
      solution: 'We created a reusable motion system for openings, lower thirds, calls to action and social formats.',
      results: ['Faster editing workflow', 'Consistent brand presentation', 'Reusable motion assets'],
      tools: ['After Effects', 'Illustrator', 'Motion'],
      demo: '#'
    },
    p6: { cat: 'media', title: 'YouTube Channel Editing', client: '[Client name]', duration: '[X weeks]', role: 'Long-form editing and post-production',
      overview: 'Story-led long-form edits with pacing, sound design and thumbnails.',
      challenge: 'Published videos had valuable content but inconsistent pacing and weak opening structure.',
      solution: 'We rebuilt the narrative, tightened the edit, improved audio and delivered a consistent channel package.',
      results: ['Higher audience retention', 'Cleaner production workflow', 'More consistent uploads'],
      tools: ['DaVinci Resolve', 'Photoshop', 'Sound Design'],
      demo: '#'
    }
  };
  // ===========================================================================================

  var projectModal = document.getElementById('projectModal');
  var modalThumb = document.getElementById('modalThumb');
  var modalBadge = document.getElementById('modalBadge');
  var modalTitle = document.getElementById('modalTitle');
  var modalOverview = document.getElementById('modalOverview');
  var modalClient = document.getElementById('modalClient');
  var modalDuration = document.getElementById('modalDuration');
  var modalRole = document.getElementById('modalRole');
  var modalChallenge = document.getElementById('modalChallenge');
  var modalSolution = document.getElementById('modalSolution');
  var modalResults = document.getElementById('modalResults');
  var modalTags = document.getElementById('modalTags');
  var modalDemo = document.getElementById('modalDemo');
  var lastFocusedElement = null;

  function closeModal() {
    if (!projectModal || !projectModal.classList.contains('show')) return;
    projectModal.classList.remove('show');
    document.body.classList.remove('modal-open');
    window.setTimeout(function () {
      projectModal.hidden = true;
      if (lastFocusedElement) lastFocusedElement.focus();
    }, 250);
  }

  function openModal(projectId, trigger) {
    var data = projectData[projectId];
    if (!data || !projectModal) return;

    lastFocusedElement = trigger;
    modalThumb.className = 'thumb ' + (data.cat === 'media' ? 'thumb-purple' : 'thumb-green');
    modalBadge.textContent = data.cat === 'media' ? 'Media & Editing' : 'AI Automation';
    modalBadge.className = 'badge ' + (data.cat === 'media' ? 'badge-purple' : 'badge-green');
    modalTitle.textContent = data.title;
    modalOverview.textContent = data.overview;
    modalClient.textContent = data.client;
    modalDuration.textContent = data.duration;
    modalRole.textContent = data.role;
    modalChallenge.textContent = data.challenge;
    modalSolution.textContent = data.solution;

    modalResults.textContent = '';
    data.results.forEach(function (result) {
      var li = document.createElement('li');
      li.textContent = result;
      modalResults.appendChild(li);
    });

    modalTags.textContent = '';
    data.tools.forEach(function (tool) {
      var tag = document.createElement('span');
      tag.textContent = tool;
      modalTags.appendChild(tag);
    });

    modalDemo.href = data.demo;
    modalDemo.hidden = !data.demo || data.demo === '#';
    projectModal.hidden = false;
    document.body.classList.add('modal-open');
    window.requestAnimationFrame(function () {
      projectModal.classList.add('show');
      var closeButton = projectModal.querySelector('.modal-close');
      if (closeButton) closeButton.focus();
    });
  }

  document.querySelectorAll('[data-project]').forEach(function (button) {
    button.addEventListener('click', function () {
      openModal(button.getAttribute('data-project'), button);
    });
  });

  document.querySelectorAll('[data-close]').forEach(function (element) {
    element.addEventListener('click', closeModal);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  var year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());
})();