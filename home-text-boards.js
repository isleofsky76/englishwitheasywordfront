/**
 * 홈 텍스트 목록형 게시판 — preview-home-textlist 런타임을 라이브용으로 이식
 * 데이터: home-board-data.js (폴더 스캔) + HomeBoardPreview API로 조회/추천/날짜 보강
 */
(function () {
  'use strict';

  if (window.__eesHomeTextBoards) return;
  window.__eesHomeTextBoards = true;

  var PAGE_SIZE = 35;
  var boardData = window.HOME_BOARD_DATA || {};
  var boardsRoot = document.getElementById('boards-root');
  if (!boardsRoot || !Object.keys(boardData).length) return;

  var controllers = {};
  var panels = [];
  var currentPanel = 'newsvoc';
  /* hub: 홈 눌러 섹션 이동 배너 / section: 해당 구성(분류) 배너 */
  var chipMode = 'section';
  var SECTION_NAV = [
    { id: 'newsvoc', label: '뉴스어휘' },
    { id: 'vocabbuild', label: '단어' },
    { id: 'directory', label: '학습사이트', href: '/english-directory' },
//     { id: 'situational', label: '상황' },
//     { id: 'proscons', label: 'Pros & Cons' },
//     { id: 'exam', label: '수험영어' },
//     { id: 'quiz', label: '퀴즈' },
//     { id: 'glossary', label: '단어한눈에 보기' },
//     { id: 'read', label: '읽을 거리' },
//     { id: 'etc', label: '기타' }
  ];

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/"/g, '&quot;');
  }
  function formatCount(n) {
    if (n === '' || n == null) return '—';
    var num = Number(n);
    if (!Number.isFinite(num)) return '—';
    return num.toLocaleString('ko-KR');
  }
  function formatDate(d) {
    if (!d) return '—';
    var s = String(d);
    if (/^\d{1,2}\.\d{1,2}$/.test(s)) return s;
    var dt = new Date(s);
    if (!isNaN(dt.getTime())) {
      return (dt.getMonth() + 1) + '.' + dt.getDate();
    }
    return s;
  }
  function dateKey(d) {
    var s = String(d || '');
    var parts = s.split('.');
    if (parts.length === 2 && /^\d+$/.test(parts[0]) && /^\d+$/.test(parts[1])) {
      var m = Number(parts[0]);
      var day = Number(parts[1]);
      var year = m >= 9 ? 2025 : 2026;
      return year * 10000 + m * 100 + day;
    }
    var t = new Date(s).getTime();
    return isNaN(t) ? 0 : t;
  }
  function padNum(n) {
    return n < 10 ? '0' + n : String(n);
  }
  function normalizeKey(href) {
    return String(href || '')
      .replace(/^https?:\/\/[^/]+/i, '')
      .replace(/^\//, '')
      .replace(/\/index\.html$/i, '/')
      .replace(/\?.*$/, '')
      .replace(/#.*$/, '')
      .toLowerCase();
  }
  function pageHref(href) {
    var h = String(href || '#').trim();
    if (!h || h === '#') return '#';
    if (/^(https?:|mailto:|tel:|#)/i.test(h)) return h;
    h = h.replace(/^\.\//, '').replace(/^\/+/, '');
    h = h.replace(/\/index\.html$/i, '/');
    if (h.charAt(0) !== '/' && !/#/.test(h) && !/\?/.test(h) && !/\.html$/i.test(h) && !/\/$/.test(h)) {
      h += '/';
    }
    return '/' + h.replace(/^\//, '');
  }

  function panelHtml(id, cfg, active) {
    return (
      '<section class="htb-panel' + (active ? ' is-active' : '') + '" id="panel-' + id + '" data-board="' + id + '" aria-label="' + esc(cfg.title) + '">' +
      /* 메뉴와 중복되는 패널 제목·전체 보기 제거 — 필터·목록만 */
      '<div class="htb-toolbar">' +
      '<div class="htb-filters-wrap" data-role="filters-wrap">' +
      '<div class="htb-filters" data-role="filters" aria-label="홈 · 섹션 배너"></div>' +
      '<span class="htb-scroll-cue" aria-hidden="true">›</span>' +
      '</div>' +
      '<div class="htb-meta" data-role="meta"></div>' +
      '</div>' +
      '<div class="htb-board">' +
      '<div class="htb-head" role="row" data-role="head">' +
      '<span class="col-num">번호</span>' +
      '<span class="col-title">제목</span>' +
      '<span class="col-cat"><button type="button" class="htb-sort-btn" data-sort="cat">분류 <span class="sort-ind" aria-hidden="true">↕</span></button></span>' +
      '<span class="col-date"><button type="button" class="htb-sort-btn" data-sort="date">날짜 <span class="sort-ind" aria-hidden="true">↕</span></button></span>' +
      '<span class="col-views"><button type="button" class="htb-sort-btn" data-sort="views">조회수 <span class="sort-ind" aria-hidden="true">↕</span></button></span>' +
      '<span class="col-likes"><button type="button" class="htb-sort-btn" data-sort="likes">추천 <span class="sort-ind" aria-hidden="true">↕</span></button></span>' +
      '</div>' +
      '<div class="htb-list" data-role="list" aria-live="polite"></div>' +
      '</div>' +
      '<nav class="htb-pager" data-role="pager" aria-label="페이지"></nav>' +
      '</section>'
    );
  }

  var FEATURED_WOTD = 'smolder';

  /* 옛 캐시·데이터에 남아 있던 '단어장' → '오늘의 단어' */
  function normalizeCat(cat) {
    var c = String(cat || '').trim();
    if (c === '단어장') return '오늘의 단어';
    return c;
  }
  function normalizeBoardItem(item) {
    if (!item) return item;
    return {
      title: item.title,
      cat: normalizeCat(item.cat),
      href: item.href,
      date: item.date,
      views: item.views,
      likes: item.likes,
      neu: item.neu,
      searchOnly: item.searchOnly,
      searchText: item.searchText
    };
  }

  function pinFeaturedWotd(list) {
    if (!FEATURED_WOTD) return list;
    var feat = [];
    var rest = [];
    list.forEach(function (item) {
      if (String(item.title || '').toLowerCase() === FEATURED_WOTD ||
          normalizeKey(item.href).indexOf('/word-of-the-day/' + FEATURED_WOTD) !== -1) {
        feat.push(item);
      } else {
        rest.push(item);
      }
    });
    return feat.concat(rest);
  }

  function initBoard(root, cfg) {
    var items = (cfg.items || []).map(normalizeBoardItem);
    var cats = (cfg.cats || []).map(normalizeCat).filter(function (c, i, arr) {
      return c && arr.indexOf(c) === i;
    });
    var boardId = root.getAttribute('data-board') || '';
    var filtersEl = root.querySelector('[data-role="filters"]');
    var filtersWrap = root.querySelector('[data-role="filters-wrap"]') ||
      (filtersEl && filtersEl.parentElement);
    var metaEl = root.querySelector('[data-role="meta"]');

    function updateFiltersScrollHint() {
      if (!filtersEl || !filtersWrap) return;
      var maxScroll = filtersEl.scrollWidth - filtersEl.clientWidth;
      var left = filtersEl.scrollLeft;
      filtersWrap.classList.toggle('has-more-right', maxScroll > 4 && left < maxScroll - 4);
      filtersWrap.classList.toggle('has-more-left', maxScroll > 4 && left > 4);
    }
    var headEl = root.querySelector('[data-role="head"]');
    var listEl = root.querySelector('[data-role="list"]');
    var pagerEl = root.querySelector('[data-role="pager"]');
    var page = 1;
    /* 단어장 패널 기본: 오늘의 단어 분류 */
    var filterCat = boardId === 'vocabbuild' ? '오늘의 단어' : 'all';
    /* 뉴스어휘는 최신글이 위에 오도록 날짜 내림차순 (빈 날짜는 맨 아래) */
    var sortKey = boardId === 'vocabbuild' ? 'title' : (boardId === 'newsvoc' ? 'date' : 'cat');
    var sortDir = boardId === 'newsvoc' ? 'desc' : 'asc';

    function allChipLabel() {
      if (boardId === 'newsvoc') return '뉴스어휘';
      if (boardId === 'vocabbuild') return '';
      if (boardId === 'situational' || boardId === 'proscons') return '';
      if (boardId === 'exam') return '수험영어';
      if (boardId === 'quiz') return '퀴즈';
      if (boardId === 'glossary') return '용어집';
      if (boardId === 'read') return '읽을 거리';
      if (boardId === 'etc') return '기타';
      return '전체';
    }

    function buildFilterChips() {
      var html =
        '<button type="button" class="htb-filter-chip htb-filter-chip--home' +
        (chipMode === 'hub' ? ' is-active' : '') +
        '" data-action="home">홈</button>';

      if (chipMode === 'hub') {
        /* 홈: 이동할 섹션 배너를 함께 표시 */
        SECTION_NAV.forEach(function (s) {
          if (s.href) {
            html += '<a class="htb-filter-chip" href="' + esc(s.href) + '">' + esc(s.label) + '</a>';
            return;
          }
          if (!boardData[s.id]) return;
          html +=
            '<button type="button" class="htb-filter-chip' +
            (currentPanel === s.id ? ' is-active' : '') +
            '" data-panel="' + esc(s.id) + '">' + esc(s.label) + '</button>';
        });
        filtersEl.innerHTML = html;
        requestAnimationFrame(updateFiltersScrollHint);
        return;
      }

      /* 섹션 안: 해당 구성 배너만 (단어 → 오늘의 단어·연관단어·문장) */
      var used = {};
      items.forEach(function (item) { used[normalizeCat(item.cat)] = true; });
      var list = cats.filter(function (c) { return used[c]; });
      var allLabel = allChipLabel();
      if (allLabel) {
        html +=
          '<button type="button" class="htb-filter-chip' + (filterCat === 'all' ? ' is-active' : '') +
          '" data-cat="all">' + esc(allLabel) + '</button>';
      }
      list.forEach(function (c) {
        html +=
          '<button type="button" class="htb-filter-chip' + (filterCat === c ? ' is-active' : '') +
          '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
      });
      filtersEl.innerHTML = html;
      requestAnimationFrame(updateFiltersScrollHint);
    }

    function updateSortButtons() {
      headEl.querySelectorAll('.htb-sort-btn').forEach(function (btn) {
        var key = btn.getAttribute('data-sort');
        var ind = btn.querySelector('.sort-ind');
        var on = key === sortKey;
        btn.classList.toggle('is-active', on);
        if (on) {
          ind.textContent = sortDir === 'asc' ? '▲' : '▼';
          btn.setAttribute('aria-sort', sortDir === 'asc' ? 'ascending' : 'descending');
        } else {
          ind.textContent = '↕';
          btn.removeAttribute('aria-sort');
        }
      });
    }

    function getFilteredSorted() {
      var list = items.filter(function (item) {
        if (filterCat !== 'all' && item.cat !== filterCat) return false;
        return true;
      });
      list.sort(function (a, b) {
        var av;
        var bv;
        if (sortKey === 'title') {
          var tcmp = String(a.title).localeCompare(String(b.title), 'en');
          return sortDir === 'asc' ? tcmp : -tcmp;
        }
        if (sortKey === 'cat') {
          var cmp = String(a.cat).localeCompare(String(b.cat), 'ko');
          return sortDir === 'asc' ? cmp : -cmp;
        }
        if (sortKey === 'date') {
          av = dateKey(a.date);
          bv = dateKey(b.date);
        } else if (sortKey === 'views') {
          av = Number(a.views) || 0;
          bv = Number(b.views) || 0;
        } else {
          av = Number(a.likes) || 0;
          bv = Number(b.likes) || 0;
        }
        if (av === bv) return String(a.title).localeCompare(String(b.title), 'ko');
        return sortDir === 'asc' ? (av - bv) : (bv - av);
      });
      /* 오늘의 단어는 목록 맨 위 */
      if (boardId === 'vocabbuild' && (filterCat === 'all' || filterCat === '오늘의 단어')) {
        list = pinFeaturedWotd(list);
      }
      return list;
    }

    function render(pageNum) {
      var filtered = getFilteredSorted();
      var total = filtered.length;
      var pages = Math.max(1, Math.ceil(total / PAGE_SIZE) || 1);
      if (pageNum < 1) pageNum = 1;
      if (pageNum > pages) pageNum = pages;
      page = pageNum;
      updateSortButtons();

      var start = (page - 1) * PAGE_SIZE;
      var slice = filtered.slice(start, start + PAGE_SIZE);
      var html = '';
      if (!slice.length) {
        html = '<div class="htb-row htb-empty">조건에 맞는 글이 없습니다.</div>';
      } else {
        slice.forEach(function (item, idx) {
          var n = filtered.length - (start + idx);
          var isToday =
            boardId === 'vocabbuild' &&
            FEATURED_WOTD &&
            (String(item.title || '').toLowerCase() === FEATURED_WOTD ||
              normalizeKey(item.href).indexOf('/word-of-the-day/' + FEATURED_WOTD) !== -1);
          html +=
            '<a class="htb-row' + (isToday ? ' htb-row--today' : '') + '" href="' + esc(pageHref(item.href)) + '">' +
            '<span class="col-num">' + padNum(n) + '</span>' +
            '<span class="col-title">' + esc(item.title) +
              (isToday ? ' <em class="htb-today-tag">오늘의 단어</em>' : '') +
            '</span>' +
            '<span class="col-cat"><span class="htb-cat">' + esc(item.cat) + '</span></span>' +
            '<span class="col-date">' + formatDate(item.date) + '</span>' +
            '<span class="col-views">' + formatCount(item.views) + '</span>' +
            '<span class="col-likes">' + formatCount(item.likes) + '</span>' +
            '</a>';
        });
      }
      listEl.innerHTML = html;

      var filterNote = filterCat === 'all' ? (allChipLabel() || '전체') : filterCat;
      metaEl.textContent = filterNote + ' · ' + total + '건 · ' + page + '/' + pages + '페이지';

      if (pages <= 1) {
        pagerEl.hidden = true;
        pagerEl.innerHTML = '';
        return;
      }
      pagerEl.hidden = false;
      var pHtml = '';
      var p;
      for (p = 1; p <= pages; p++) {
        pHtml +=
          '<button type="button" data-page="' + p + '"' +
          (p === page ? ' class="is-active" aria-current="page"' : '') +
          '>' + p + '</button>';
      }
      pagerEl.innerHTML = pHtml;
    }

    filtersEl.addEventListener('click', function (e) {
      var chip = e.target.closest('.htb-filter-chip');
      if (!chip || chip.hasAttribute('href')) return;
      if (chip.getAttribute('data-action') === 'home') {
        showHub();
        return;
      }
      var panelId = chip.getAttribute('data-panel');
      if (panelId) {
        var nextCat = panelId === 'vocabbuild' ? '오늘의 단어' : 'all';
        showPanel(panelId, nextCat);
        return;
      }
      filterCat = chip.getAttribute('data-cat') || 'all';
      filtersEl.querySelectorAll('.htb-filter-chip').forEach(function (c) {
        c.classList.toggle('is-active', c === chip);
      });
      render(1);
    });

    headEl.addEventListener('click', function (e) {
      var btn = e.target.closest('.htb-sort-btn');
      if (!btn) return;
      var key = btn.getAttribute('data-sort');
      if (sortKey === key) {
        sortDir = sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        sortKey = key;
        sortDir = key === 'cat' ? 'asc' : 'desc';
      }
      render(1);
    });

    pagerEl.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-page]');
      if (!btn) return;
      render(Number(btn.getAttribute('data-page')));
      listEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    filtersEl.addEventListener('scroll', updateFiltersScrollHint, { passive: true });
    window.addEventListener('resize', updateFiltersScrollHint);

    buildFilterChips();
    render(1);
    requestAnimationFrame(updateFiltersScrollHint);

    return {
      setFilterCat: function (cat) {
        var target = normalizeCat(cat || 'all');
        if (target === '단어장') target = '오늘의 단어';
        /* 단어 패널에는 '전체' 칩이 없음 → 기본 오늘의 단어 */
        if (boardId === 'vocabbuild' && (target === 'all' || !target)) {
          target = '오늘의 단어';
        }
        filterCat = target;
        buildFilterChips();
        if (chipMode === 'hub') {
          render(page);
          return;
        }
        var chip = filtersEl.querySelector('.htb-filter-chip[data-cat="' + target + '"]') ||
          filtersEl.querySelector('.htb-filter-chip[data-cat="all"]') ||
          filtersEl.querySelector('.htb-filter-chip[data-cat]');
        if (chip) {
          filterCat = chip.getAttribute('data-cat') || 'all';
          filtersEl.querySelectorAll('.htb-filter-chip').forEach(function (c) {
            c.classList.toggle('is-active', c === chip);
          });
        }
        render(1);
      },
      refreshChips: function () {
        buildFilterChips();
      },
      refreshScrollHint: function () {
        requestAnimationFrame(updateFiltersScrollHint);
      },
      updateItems: function (nextItems) {
        if (!Array.isArray(nextItems) || !nextItems.length) return;
        items = nextItems.map(normalizeBoardItem);
        buildFilterChips();
        render(page);
      },
      getItems: function () { return items; }
    };
  }

  function showHub() {
    chipMode = 'hub';
    showPanel('newsvoc', 'all', { keepHub: true });
  }

  function showPanel(id, filterCat, opts) {
    opts = opts || {};
    if (id === 'home') {
      showHub();
      return true;
    }
    if (!boardData[id]) return false;
    if (!opts.keepHub) chipMode = 'section';
    currentPanel = id;
    panels.forEach(function (p) {
      p.classList.toggle('is-active', p.getAttribute('data-board') === id);
    });
    syncMastheadActive(id);
    /* 단어장 메뉴 → 오늘의 단어 분류 기본 */
    if (id === 'vocabbuild' && (filterCat == null || filterCat === '' || filterCat === '단어장')) {
      filterCat = '오늘의 단어';
    }
    if (controllers[id] && typeof controllers[id].refreshChips === 'function') {
      controllers[id].refreshChips();
    }
    if (filterCat && controllers[id]) {
      controllers[id].setFilterCat(filterCat);
    } else if (controllers[id] && filterCat === null) {
      controllers[id].setFilterCat('all');
    } else if (controllers[id] && opts.keepHub) {
      controllers[id].refreshChips();
    }
    if (controllers[id] && typeof controllers[id].refreshScrollHint === 'function') {
      controllers[id].refreshScrollHint();
    }
    try {
      var url = new URL(window.location.href);
      if (opts.keepHub) {
        url.hash = 'panel=home';
      } else {
        url.hash = 'panel=' + id + (filterCat && filterCat !== 'all' ? '&cat=' + encodeURIComponent(filterCat) : '');
      }
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return true;
  }

  function syncMastheadActive(panelId) {
    var map = {
      newsvoc: ['뉴스어휘'],
      vocabbuild: ['단어'],
      situational: ['상황'],
      proscons: ['Pros & Cons'],
      exam: ['수험영어'],
      quiz: ['퀴즈'],
      glossary: ['단어한눈에 보기'],
      read: ['읽을 거리'],
      etc: ['기타']
    };
    var labels = map[panelId] || [];
    document.querySelectorAll('.site-masthead .nav-link').forEach(function (a) {
      var label = (a.textContent || '').trim();
      var on = labels.indexOf(label) !== -1;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }

  function parseHash() {
    var hash = String(window.location.hash || '').replace(/^#/, '');
    if (!hash) return { panel: 'newsvoc', cat: 'all', hub: true };
    var params = {};
    hash.split('&').forEach(function (part) {
      var kv = part.split('=');
      if (kv[0]) params[kv[0]] = decodeURIComponent(kv[1] || '');
    });
    if (params.panel === 'home') {
      return { panel: 'newsvoc', cat: 'all', hub: true };
    }
    if (params.panel && boardData[params.panel]) {
      return { panel: params.panel, cat: params.cat || null, hub: false };
    }
    if (boardData[hash]) return { panel: hash, cat: null, hub: false };
    return { panel: 'newsvoc', cat: null, hub: false };
  }

  /* —— mount panels —— */
  var wrap = document.getElementById('rd-home');
  if (wrap) wrap.classList.add('rd-home-boards');

  var html = '';
  var firstId = 'newsvoc';
  var panelOrder = (window.HOME_BOARD_TOC || [])
    .map(function (t) { return t.id; })
    .filter(function (id) { return id !== 'home' && boardData[id]; });
  if (!panelOrder.length) panelOrder = Object.keys(boardData);
  panelOrder.forEach(function (id) {
    html += panelHtml(id, boardData[id], id === firstId);
  });
  boardsRoot.innerHTML = html;
  panels = Array.prototype.slice.call(boardsRoot.querySelectorAll('.htb-panel'));
  panels.forEach(function (root) {
    var key = root.getAttribute('data-board');
    controllers[key] = initBoard(root, boardData[key]);
  });

  var initial = parseHash();
  if (initial.hub) showHub();
  else showPanel(initial.panel, initial.cat);

  window.HomeTextBoards = {
    showPanel: showPanel,
    getCurrentPanel: function () { return currentPanel; },
    controllers: controllers
  };

  /* —— API로 조회/추천/날짜 보강 —— */
  function enrichFromApi() {
    var HBP = window.HomeBoardPreview;
    if (!HBP || typeof HBP.fetchBoardEntries !== 'function') return;

    var LABEL_TO_CAT = {
      '국제': '국제',
      '한국뉴스': '한국',
      '국방뉴스': '국방',
      '경제뉴스': '경제',
      '여행뉴스': '여행',
      '스포츠뉴스': '스포츠',
      '미국뉴스': '미국',
      '산업뉴스': '산업',
      '컬쳐': '컬쳐',
      '건강뉴스': '건강',
      '단어장': '오늘의 단어',
      '연관단어': '연관단어',
      '문장': '문장',
      '이럴 땐 영어로?': '이럴 땐 영어로?',
      '상황': '상황',
      'Pros & Cons': 'Pros & Cons',
      '포토': '포토',
      '퀴즈': '시사 어휘 퀴즈',
      '오피니언': '오피니언',
      '신문읽는 이미지': '신문읽는 이미지',
      '마음 다스리는 글': '마음글',
      '영어 명언': '영어 명언'
    };

    var PATH_POST = {
      '/guestbook': 'news-voca',
      '/korea-news': 'korea-news',
      '/defense-news': 'defense-news',
      '/economy-news': 'economy-news',
      '/travel-news': 'travel-news',
      '/sports-news': 'sports-news',
      '/us-news': 'us-news',
      '/industry-news': 'industry-news',
      '/culture-voca': 'culture-voca',
      '/health-news': 'health-news',
      '/wordofday': 'word-of-the-day',
      '/vocabulary': 'english-synonym',
      '/easy-voca': 'popular-voca',
      '/situational-english': 'situational-english',
      '/pros-cons': 'pros-cons',
      '/photo-english': 'photo-english',
      '/opinions': 'english-opinions',
      '/shorts-bg-image': 'shorts-bg-image',
      '/calm-mind': 'calm-mind',
      '/english-quotes': 'english-quotes',
      '/vocabulary-quiz': 'vocabulary-quiz'
    };

    /* 화면에 있는 글이 속한 게시판만 요청 (전체 22개 → 필요한 것만) */
    var usedFolders = {};
    Object.keys(controllers).forEach(function (panelId) {
      controllers[panelId].getItems().forEach(function (item) {
        usedFolders[normalizeKey(item.href).split('/')[0]] = true;
      });
    });
    var apiPaths = Object.keys(PATH_POST).filter(function (path) {
      return usedFolders[PATH_POST[path]] ||
        (path === '/vocabulary-quiz' && usedFolders['vocabulary-quiz.html']);
    });
    if (usedFolders['one-sentence.html']) apiPaths.push('/onesentence');

    var byHref = {};
    var byTitle = {};
    apiPaths.forEach(function (path) {
      HBP.fetchBoardEntries(path).then(function (entries) {
        if (!entries || !entries.length) return;
        entries.forEach(function (entry) {
          var slug = entry && entry.slug ? String(entry.slug).trim() : '';
          var postPath = PATH_POST[path];
          var href = '';
          if (path === '/onesentence') {
            var word = String((entry && (entry.word || entry.highlight)) || '').trim();
            href = word ? 'one-sentence.html?q=' + encodeURIComponent(word) : '';
          } else if (path === '/vocabulary-quiz' && slug) {
            href = 'vocabulary-quiz.html?slug=' + encodeURIComponent(slug);
          } else if (slug && postPath) {
            href = postPath + '/' + encodeURIComponent(slug) + '/';
          } else if (entry && entry.href) {
            href = String(entry.href);
          }
          var meta = {
            views: entry.views,
            likes: entry.likes,
            date: entry.date
          };
          var key = normalizeKey(href);
          if (key) byHref[key] = meta;
          var title = String((entry && entry.title) || (entry && entry.word) || '').trim().toLowerCase();
          if (title) byTitle[title] = meta;
        });
        /* 가장 느린 게시판을 기다리지 않고 도착하는 대로 반영 */
        applyMeta();
      }).catch(function () { /* ignore */ });
    });

    function applyMeta() {
      Object.keys(controllers).forEach(function (panelId) {
        var ctrl = controllers[panelId];
        var changed = false;
        var items = ctrl.getItems().map(function (item) {
          var hit = byHref[normalizeKey(item.href)] ||
            byHref[normalizeKey(pageHref(item.href))] ||
            byTitle[String(item.title || '').trim().toLowerCase()];
          if (!hit) return item;
          if ((hit.date || item.date || '') === item.date &&
              (hit.views === undefined || hit.views === item.views) &&
              (hit.likes === undefined || hit.likes === item.likes)) return item;
          changed = true;
          return {
            title: item.title,
            cat: item.cat,
            href: item.href,
            date: hit.date || item.date || '',
            views: hit.views !== undefined && hit.views !== '' ? hit.views : item.views,
            likes: hit.likes !== undefined && hit.likes !== '' ? hit.likes : item.likes,
            neu: item.neu
          };
        });
        if (changed) ctrl.updateItems(items);
      });
    }

    void LABEL_TO_CAT;
  }

  /* 이미지·광고 로드(window load)를 기다리지 않고 바로 시작 */
  setTimeout(enrichFromApi, 0);
})();
