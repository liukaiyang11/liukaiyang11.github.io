(function () {
  var I18N = {
    zh: {
      '_title': '风柳骑士 · Fengliu — AI 增长、企业级 AI 交付与知识可视化',
      '_cmdPlaceholder': '搜索作品、社交链接或切换主题/语言...',
      'brand.name': '风柳骑士',
      'brand.full': '风柳骑士 · Fengliu',
      'nav.works': '专著',
      'nav.products': '产品',
      'nav.path': '路径',
      'nav.connect': '联系',
      'hero.status': 'ACTIVE · AI 增长 & AI 外呼实战中',
      'hero.headline1': '用 AI 帮企业拿结果，',
      'hero.headline2': '把「AI 能力」变成「收入」。',
      'hero.lead': '算法出身，做过产品，现在专注 AI 增长与 AI 外呼（获客 + 转化）；同时担任算法工程师导师，践行「AI + 职业教育 + 增长变现」的一体化路径，记录 AI 创业、获客与变现的真实过程。',
      'hero.ctaPrimary': '浏览核心作品',
      'emblem.name': '风柳骑士 · Fengliu',
      'emblem.role': '前新华三 & 亚康集团 AI 算法产品',
      'cred.1': '新华三 · 数通知识库算法',
      'cred.2': '亚康集团 · AI 产品经理',
      'cred.3': 'AI 增长 & AI 外呼实战',
      'cred.4': '算法工程师导师',
      'works.title': '知识可视化专著',
      'works.desc': '把复杂的企业级 AI 交付与决策模型原理，沉淀为结构化长文与可交互图谱。',
      'works.fde.badge': '8 篇连载',
      'works.fde.title': 'FDE 企业级 AI 交付实战专著（01–08）',
      'works.fde.desc': '系统拆解前线部署工程师（Forward-Deployed Engineer）在企业级 AI 交付中的实战方法论：需求对齐、系统架构、数据闭环与商业变现，配以全套知识可视化图表。',
      'works.jev.badge': '深度研究手册',
      'works.jev.title': 'AI 决策模型深度研究（JEV Handbook）',
      'works.jev.desc': '聚焦 AI 决策模型底层原理与工程落地的深度技术手册，包含双层目录、数学推导、架构对比与交互式知识可视化模块。',
      'products.title': '自研产品与工具',
      'products.desc': '围绕日常 AI 深度研究与知识沉淀场景打造的轻量化效率工具。',
      'products.cte.badge': 'Chrome / Edge 扩展',
      'products.cte.desc': '零依赖 Chrome / Edge MV3 浏览器扩展。支持一键将单轮 ChatGPT 对话无损导出为干净的 Markdown、本地化 SVG/PNG 图表与 DIL 交互组件，并打包为离线 ZIP 归档。',
      'path.title': '履历与一体化路径',
      'path.desc': '从算法研发到产品实战，再到用 AI 帮企业直接拿结果。',
      'path.s1.title': '算法底座 · 新华三',
      'path.s1.desc': '曾在新华三负责数通知识库算法研发，深入复杂行业文档检索、知识构建与工程化落地，建立扎实的算法与系统工程底盘。',
      'path.s2.title': '产品实战 · 亚康集团',
      'path.s2.desc': '在运维上市公司亚康集团担任 AI 产品经理，完成从“技术视角”到“客户价值与商业交付视角”的跨越。',
      'path.s3.title': '增长变现 & 职业教育',
      'path.s3.desc': '当前专注 AI 增长与 AI 外呼，帮企业把 AI 能力转化为真实收入；同时担任算法工程师导师，推进「AI + 职业教育 + 增长变现」一体化路径。',
      'connect.title': '关注与联系',
      'connect.desc': '欢迎交流企业 AI 增长、AI 外呼落地、算法职业发展或开源合作。',
      'connect.xhsVal': '风柳骑士主页',
      'social.zhihu': '知乎',
      'social.xhs': '小红书',
      'social.email': '邮箱',
      'action.readOnline': '在线阅读',
      'action.source': 'GitHub 源码',
      'action.productSite': '访问产品官网',
      'action.copy': '复制',
      'toast.copied': '已复制邮箱：yangkailiu9@gmail.com'
    },
    en: {
      '_title': 'Fengliu (风柳骑士) — AI Growth, Enterprise AI Delivery & Knowledge Visualization',
      '_cmdPlaceholder': 'Jump to handbooks, products, links, or toggle theme/lang...',
      'brand.name': 'Fengliu',
      'brand.full': 'Fengliu · 风柳骑士',
      'nav.works': 'Handbooks',
      'nav.products': 'Products',
      'nav.path': 'Path',
      'nav.connect': 'Connect',
      'hero.status': 'ACTIVE · AI GROWTH & OUTBOUND CALLING',
      'hero.headline1': 'Turning AI capability',
      'hero.headline2': 'into measurable business revenue.',
      'hero.lead': 'Started in algorithms, built enterprise AI products, and now focused on AI growth & AI outbound calling (acquisition + conversion). Also mentoring algorithm engineers along an integrated path of AI, career education, and monetization.',
      'hero.ctaPrimary': 'Explore Works',
      'emblem.name': 'Fengliu · 风柳骑士',
      'emblem.role': 'Ex-H3C & Yakang Group AI Algorithm / Product',
      'cred.1': 'Ex-H3C · Datacom KB Algorithms',
      'cred.2': 'Ex-Yakang Group · AI Product Manager',
      'cred.3': 'AI Growth & AI Outbound Calling',
      'cred.4': 'Algorithm Engineer Mentor',
      'works.title': 'Knowledge Visualization Handbooks',
      'works.desc': 'Distilling enterprise AI delivery and decision-model theory into structured essays and interactive visual handbooks.',
      'works.fde.badge': '8-Part Series',
      'works.fde.title': 'FDE Enterprise AI Delivery Field Guide (01–08)',
      'works.fde.desc': 'A structured field guide to Forward-Deployed Engineering (FDE) in enterprise AI delivery — covering business alignment, system architecture, evaluation loops, and commercial closure with custom visual diagrams.',
      'works.jev.badge': 'Technical Handbook',
      'works.jev.title': 'Deep Research on AI Decision Models (JEV Handbook)',
      'works.jev.desc': 'An interactive technical handbook exploring the foundations and engineering patterns of AI decision models, complete with structured derivations, architecture comparisons, and visual labs.',
      'products.title': 'Products & Tools',
      'products.desc': 'Focused, zero-bloat tools built for deep AI research and personal knowledge workflows.',
      'products.cte.badge': 'Chrome / Edge Extension',
      'products.cte.desc': 'Zero-dependency Chrome / Edge MV3 extension that exports a single ChatGPT turn into clean Markdown, localized SVG/PNG diagrams, and DIL interactive widgets inside a local offline ZIP.',
      'path.title': 'Background & Integrated Path',
      'path.desc': 'From production algorithms and B2B AI product management to revenue-driven AI growth.',
      'path.s1.title': 'Algorithm Foundation · H3C',
      'path.s1.desc': 'Worked on datacom knowledge-base algorithms at H3C, building production-grade retrieval, structured knowledge pipelines, and engineering rigor.',
      'path.s2.title': 'Product Execution · Yakang Group',
      'path.s2.desc': 'Served as an AI Product Manager at listed IT operations company Yakang Group, bridging model capabilities with real enterprise workflows.',
      'path.s3.title': 'AI Growth & Mentoring',
      'path.s3.desc': 'Focused on AI growth and AI outbound calling to turn AI into revenue, while mentoring algorithm engineers — documenting the real journey of AI entrepreneurship and monetization.',
      'connect.title': 'Connect',
      'connect.desc': 'Open to conversations on enterprise AI growth, AI outbound calling, algorithm career mentoring, and open-source collaboration.',
      'connect.xhsVal': 'Fengliu Profile',
      'social.zhihu': 'Zhihu',
      'social.xhs': 'Xiaohongshu',
      'social.email': 'Email',
      'action.readOnline': 'Read Online',
      'action.source': 'GitHub Source',
      'action.productSite': 'Visit Product Site',
      'action.copy': 'Copy',
      'toast.copied': 'Copied: yangkailiu9@gmail.com'
    }
  };

  var currentLang = 'zh';
  var cmdInput = document.getElementById('cmdInput');

  function applyLang(lang) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    var dict = I18N[currentLang];
    document.documentElement.setAttribute('lang', currentLang === 'en' ? 'en' : 'zh-CN');
    document.title = dict._title;
    if (cmdInput) cmdInput.placeholder = dict._cmdPlaceholder;

    var nodes = document.querySelectorAll('[data-i18n]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-i18n');
      if (dict[key] !== undefined) {
        nodes[i].textContent = dict[key];
      }
    }

    try {
      localStorage.setItem('fl-lang', currentLang);
    } catch (e) {}
  }

  function toggleTheme() {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('fl-theme', next);
    } catch (e) {}
  }

  // Init language
  var params = new URLSearchParams(window.location.search);
  var urlLang = params.get('lang');
  var savedLang = null;
  try {
    savedLang = localStorage.getItem('fl-lang');
  } catch (e) {}
  applyLang(urlLang || savedLang || 'zh');

  var langBtn = document.getElementById('langToggle');
  if (langBtn) {
    langBtn.addEventListener('click', function () {
      applyLang(currentLang === 'zh' ? 'en' : 'zh');
    });
  }

  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', toggleTheme);
  }

  // Toast
  var toastEl = document.getElementById('toast');
  var toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove('show');
    }, 2200);
  }

  function copyEmail() {
    var email = 'yangkailiu9@gmail.com';
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function () {
        showToast(I18N[currentLang]['toast.copied']);
      });
    }
  }

  var copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', copyEmail);
  }

  // Scroll Progress + Active Nav Highlight
  var progressEl = document.getElementById('scrollProgress');
  function updateScrollProgress() {
    if (!progressEl) return;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    var pct = max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0;
    progressEl.style.width = pct + '%';
  }
  window.addEventListener('scroll', updateScrollProgress, { passive: true });
  updateScrollProgress();

  // Scroll Reveal Observer
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });

    reveals.forEach(function (el) { revealObs.observe(el); });

    // Active section nav
    var navLinks = document.querySelectorAll('.nav a[data-section]');
    var sections = document.querySelectorAll('main section[id]');
    var secObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          var id = entry.target.getAttribute('id');
          navLinks.forEach(function (a) {
            a.classList.toggle('active', a.getAttribute('data-section') === id);
          });
        }
      });
    }, { rootMargin: '-30% 0px -55% 0px' });
    sections.forEach(function (s) { secObs.observe(s); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  // Mouse-Tracking Spotlight on Cards
  var spotCards = document.querySelectorAll('.spotlight-card');
  spotCards.forEach(function (card) {
    card.addEventListener('pointermove', function (e) {
      var rect = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - rect.left) + 'px');
      card.style.setProperty('--my', (e.clientY - rect.top) + 'px');
    });
  });

  // Hero Interactive Precision Coordinate Field Canvas
  var canvas = document.getElementById('heroCanvas');
  var reduceMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (canvas && canvas.getContext && !reduceMotion) {
    var ctx = canvas.getContext('2d');
    var width = 0;
    var height = 0;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var pointer = { x: -9999, y: -9999, active: false };
    var nodes = [];

    function resizeCanvas() {
      var rect = canvas.parentElement.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      nodes = [];
      var gap = 46;
      var cols = Math.ceil(width / gap) + 1;
      var rows = Math.ceil(height / gap) + 1;
      for (var r = 0; r < rows; r++) {
        for (var c = 0; c < cols; c++) {
          nodes.push({
            bx: c * gap,
            by: r * gap,
            x: c * gap,
            y: r * gap,
            phase: (r * 0.4 + c * 0.3)
          });
        }
      }
    }

    var heroStage = canvas.parentElement;
    heroStage.addEventListener('pointermove', function (e) {
      var rect = heroStage.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });
    heroStage.addEventListener('pointerleave', function () {
      pointer.active = false;
    });

    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    var startTime = performance.now();
    function renderField(now) {
      var t = (now - startTime) * 0.0012;
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      var dotColor = isDark ? 'rgba(232, 230, 223, 0.16)' : 'rgba(23, 43, 58, 0.16)';
      var accentRgb = isDark ? '232, 130, 77' : '217, 108, 55';

      ctx.clearRect(0, 0, width, height);

      var radius = 155;
      for (var i = 0; i < nodes.length; i++) {
        var n = nodes[i];
        var ox = Math.sin(t + n.phase) * 2.2;
        var oy = Math.cos(t * 0.9 + n.phase) * 2.2;
        var tx = n.bx + ox;
        var ty = n.by + oy;
        var dist = 9999;

        if (pointer.active) {
          var dx = pointer.x - tx;
          var dy = pointer.y - ty;
          dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < radius) {
            var pull = (1 - dist / radius) * 10;
            tx += (dx / (dist || 1)) * pull;
            ty += (dy / (dist || 1)) * pull;
          }
        }

        n.x += (tx - n.x) * 0.18;
        n.y += (ty - n.y) * 0.18;

        if (pointer.active && dist < radius) {
          var alpha = (1 - dist / radius);
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.strokeStyle = 'rgba(' + accentRgb + ',' + (alpha * 0.22).toFixed(3) + ')';
          ctx.lineWidth = 1;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.4 + alpha * 1.8, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(' + accentRgb + ',' + (0.35 + alpha * 0.65).toFixed(3) + ')';
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(n.x, n.y, 1.25, 0, Math.PI * 2);
          ctx.fillStyle = dotColor;
          ctx.fill();
        }
      }

      requestAnimationFrame(renderField);
    }

    requestAnimationFrame(renderField);
  }

  // Command Palette (⌘K)
  var cmdModal = document.getElementById('cmdModal');
  var cmdList = document.getElementById('cmdList');
  var cmdTrigger = document.getElementById('cmdTrigger');
  var cmdIdx = 0;
  var filteredItems = [];

  function getCommands() {
    var zh = currentLang === 'zh';
    return [
      { label: zh ? '阅读 FDE 企业级 AI 交付实战专著' : 'Open FDE Enterprise AI Delivery Field Guide', tag: 'HANDBOOK', action: function () { window.open('https://liukaiyang11.github.io/FDE_fengliu/', '_blank', 'noopener'); } },
      { label: zh ? '阅读 JEV AI 决策模型深度研究手册' : 'Open JEV AI Decision Models Handbook', tag: 'HANDBOOK', action: function () { window.open('https://liukaiyang11.github.io/JEV_fengliu/', '_blank', 'noopener'); } },
      { label: zh ? '访问 ChatGPT Turn Exporter 官网' : 'Visit ChatGPT Turn Exporter Site', tag: 'PRODUCT', action: function () { window.open('https://liukaiyang11.github.io/fengliu-chatgpt-exporter-site/', '_blank', 'noopener'); } },
      { label: zh ? '打开 GitHub (@liukaiyang11)' : 'Open GitHub (@liukaiyang11)', tag: 'LINK', action: function () { window.open('https://github.com/liukaiyang11', '_blank', 'noopener'); } },
      { label: zh ? '打开知乎主页' : 'Open Zhihu Profile', tag: 'SOCIAL', action: function () { window.open('https://www.zhihu.com/people/pi-pi-kai-9-84', '_blank', 'noopener'); } },
      { label: zh ? '打开小红书主页' : 'Open Xiaohongshu Profile', tag: 'SOCIAL', action: function () { window.open('https://www.xiaohongshu.com/user/profile/619e09ae000000001000d96a', '_blank', 'noopener'); } },
      { label: zh ? '打开 X (@KailiuY55548)' : 'Open X (@KailiuY55548)', tag: 'SOCIAL', action: function () { window.open('https://x.com/KailiuY55548', '_blank', 'noopener'); } },
      { label: zh ? '复制邮箱 (yangkailiu9@gmail.com)' : 'Copy Email (yangkailiu9@gmail.com)', tag: 'ACTION', action: copyEmail },
      { label: zh ? '切换中 / 英文界面' : 'Switch Language (ZH / EN)', tag: 'PREF', action: function () { applyLang(currentLang === 'zh' ? 'en' : 'zh'); } },
      { label: zh ? '切换亮色 / 暗色主题' : 'Toggle Light / Dark Theme', tag: 'PREF', action: toggleTheme }
    ];
  }

  function renderCmdList(query) {
    if (!cmdList) return;
    var q = (query || '').trim().toLowerCase();
    var all = getCommands();
    filteredItems = q ? all.filter(function (item) {
      return item.label.toLowerCase().indexOf(q) !== -1 || item.tag.toLowerCase().indexOf(q) !== -1;
    }) : all;
    cmdIdx = 0;

    cmdList.innerHTML = '';
    filteredItems.forEach(function (item, idx) {
      var li = document.createElement('li');
      li.className = 'cmd-item' + (idx === 0 ? ' selected' : '');
      li.setAttribute('role', 'option');
      li.innerHTML = '<span>' + item.label + '</span><span class="cmd-item-tag">' + item.tag + '</span>';
      li.addEventListener('click', function () {
        closeCmd();
        item.action();
      });
      li.addEventListener('mouseenter', function () {
        cmdIdx = idx;
        syncCmdSelection();
      });
      cmdList.appendChild(li);
    });
  }

  function syncCmdSelection() {
    if (!cmdList) return;
    var els = cmdList.querySelectorAll('.cmd-item');
    els.forEach(function (el, i) {
      el.classList.toggle('selected', i === cmdIdx);
    });
  }

  function openCmd() {
    if (!cmdModal) return;
    cmdModal.hidden = false;
    if (cmdInput) {
      cmdInput.value = '';
      cmdInput.focus();
    }
    renderCmdList('');
  }

  function closeCmd() {
    if (!cmdModal) return;
    cmdModal.hidden = true;
  }

  if (cmdTrigger) {
    cmdTrigger.addEventListener('click', openCmd);
  }
  if (cmdModal) {
    cmdModal.addEventListener('click', function (e) {
      if (e.target === cmdModal) closeCmd();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener('input', function () {
      renderCmdList(cmdInput.value);
    });
  }

  document.addEventListener('keydown', function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdModal && cmdModal.hidden) openCmd();
      else closeCmd();
      return;
    }
    if (!cmdModal || cmdModal.hidden) return;
    if (e.key === 'Escape') {
      closeCmd();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (filteredItems.length) {
        cmdIdx = (cmdIdx + 1) % filteredItems.length;
        syncCmdSelection();
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (filteredItems.length) {
        cmdIdx = (cmdIdx - 1 + filteredItems.length) % filteredItems.length;
        syncCmdSelection();
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[cmdIdx]) {
        var act = filteredItems[cmdIdx].action;
        closeCmd();
        act();
      }
    }
  });
})();
