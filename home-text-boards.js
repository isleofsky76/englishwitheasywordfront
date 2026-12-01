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
      '<div class="htb-panel-head">' +
      '<h1>' + esc(cfg.title) + '</h1>' +
      '<a class="more" href="' + esc(pageHref(cfg.moreHref || '#')) + '">전체 보기 →</a>' +
      '</div>' +
      '<p class="htb-panel-desc">분류 필터 · 검색 · 정렬 · 35개/페이지</p>' +
      '<div class="htb-toolbar">' +
      '<div class="htb-filters" data-role="filters" aria-label="분류 필터"></div>' +
      '<div class="htb-search"><input type="search" data-role="search" placeholder="제목 검색" autocomplete="off"></div>' +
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

  function initBoard(root, cfg) {
    var items = (cfg.items || []).slice();
    var cats = cfg.cats || [];
    var filtersEl = root.querySelector('[data-role="filters"]');
    var searchEl = root.querySelector('[data-role="search"]');
    var metaEl = root.querySelector('[data-role="meta"]');
    var headEl = root.querySelector('[data-role="head"]');
    var listEl = root.querySelector('[data-role="list"]');
    var pagerEl = root.querySelector('[data-role="pager"]');
    var page = 1;
    var filterCat = 'all';
    var filterQuery = '';
    var sortKey = 'cat';
    var sortDir = 'asc';

    function buildFilterChips() {
      var used = {};
      items.forEach(function (item) { used[item.cat] = true; });
      var list = cats.filter(function (c) { return used[c]; });
      var html = '<span class="filter-label">분류</span>' +
        '<button type="button" class="htb-filter-chip is-active" data-cat="all">전체</button>';
      list.forEach(function (c) {
        html += '<button type="button" class="htb-filter-chip" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
      });
      filtersEl.innerHTML = html;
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
      var q = filterQuery.trim().toLowerCase();
      var list = items.filter(function (item) {
        if (filterCat !== 'all' && item.cat !== filterCat) return false;
        if (q && String(item.title).toLowerCase().indexOf(q) === -1) return false;
        return true;
      });
      list.sort(function (a, b) {
        var av;
        var bv;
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
          var n = start + idx + 1;
          html +=
            '<a class="htb-row" href="' + esc(pageHref(item.href)) + '">' +
            '<span class="col-num">' + padNum(n) + '</span>' +
            '<span class="col-title">' + esc(item.title) + '</span>' +
            '<span class="col-cat"><span class="htb-cat">' + esc(item.cat) + '</span></span>' +
            '<span class="col-date">' + formatDate(item.date) + '</span>' +
            '<span class="col-views">' + formatCount(item.views) + '</span>' +
            '<span class="col-likes">' + formatCount(item.likes) + '</span>' +
            '</a>';
        });
      }
      listEl.innerHTML = html;

      var filterNote = filterCat === 'all' ? '전체' : filterCat;
      var searchNote = filterQuery.trim() ? ' · "' + filterQuery.trim() + '" 검색' : '';
      metaEl.textContent = filterNote + searchNote + ' · ' + total + '건 · ' + page + '/' + pages + '페이지';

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
      if (!chip) return;
      filterCat = chip.getAttribute('data-cat') || 'all';
      filtersEl.querySelectorAll('.htb-filter-chip').forEach(function (c) {
        c.classList.toggle('is-active', c === chip);
      });
      render(1);
    });

    var searchTimer = null;
    searchEl.addEventListener('input', function () {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(function () {
        filterQuery = searchEl.value || '';
        render(1);
      }, 180);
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

    buildFilterChips();
    render(1);

    return {
      setFilterCat: function (cat) {
        var target = cat || 'all';
        var chip = filtersEl.querySelector('.htb-filter-chip[data-cat="' + target + '"]') ||
          filtersEl.querySelector('.htb-filter-chip[data-cat="all"]');
        if (!chip) return;
        filterCat = chip.getAttribute('data-cat') || 'all';
        filtersEl.querySelectorAll('.htb-filter-chip').forEach(function (c) {
          c.classList.toggle('is-active', c === chip);
        });
        render(1);
      },
      updateItems: function (nextItems) {
        if (!Array.isArray(nextItems) || !nextItems.length) return;
        items = nextItems;
        buildFilterChips();
        render(page);
      },
      getItems: function () { return items; }
    };
  }

  function showPanel(id, filterCat) {
    if (id === 'home') {
      id = 'newsvoc';
    }
    if (!boardData[id]) return false;
    currentPanel = id;
    panels.forEach(function (p) {
      p.classList.toggle('is-active', p.getAttribute('data-board') === id);
    });
    syncMastheadActive(id);
    if (filterCat && controllers[id]) {
      controllers[id].setFilterCat(filterCat);
    }
    try {
      var url = new URL(window.location.href);
      url.hash = 'panel=' + id + (filterCat && filterCat !== 'all' ? '&cat=' + encodeURIComponent(filterCat) : '');
      history.replaceState(null, '', url.pathname + url.search + url.hash);
    } catch (e) { /* ignore */ }
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return true;
  }

  function syncMastheadActive(panelId) {
    var map = {
      newsvoc: ['시사 영단어'],
      vocabbuild: ['단어 다지기', '단어장'],
      phrase: ['표현 익히기'],
      exam: ['수험 영단어', '수험영어'],
      quiz: ['시사 어휘 퀴즈', '퀴즈'],
      glossary: ['단어 한눈에 보기', '용어집'],
      read: ['천천히 읽을거리', '오피니언', '마음글', '영어 명언', '신문읽는 이미지'],
      paths: ['학습 경로']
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
    if (!hash) return { panel: 'newsvoc', cat: null };
    var params = {};
    hash.split('&').forEach(function (part) {
      var kv = part.split('=');
      if (kv[0]) params[kv[0]] = decodeURIComponent(kv[1] || '');
    });
    if (params.panel && boardData[params.panel]) {
      return { panel: params.panel, cat: params.cat || null };
    }
    if (boardData[hash]) return { panel: hash, cat: null };
    return { panel: 'newsvoc', cat: null };
  }

  /* —— mount panels —— */
  var wrap = document.getElementById('rd-home');
  if (wrap) wrap.classList.add('rd-home-boards');

  var html = '';
  var firstId = 'newsvoc';
  Object.keys(boardData).forEach(function (id) {
    html += panelHtml(id, boardData[id], id === firstId);
  });
  boardsRoot.innerHTML = html;
  panels = Array.prototype.slice.call(boardsRoot.querySelectorAll('.htb-panel'));
  panels.forEach(function (root) {
    var key = root.getAttribute('data-board');
    controllers[key] = initBoard(root, boardData[key]);
  });

  var initial = parseHash();
  showPanel(initial.panel, initial.cat);

  window.HomeTextBoards = {
    showPanel: showPanel,
    getCurrentPanel: function () { return currentPanel; },
    controllers: controllers
  };

  /* —— API로 조회/추천/날짜 보강 —— */
  function normalizeKey(href) {
    return String(href || '')
      .replace(/^https?:\/\/[^/]+/i, '')
      .replace(/^\//, '')
      .replace(/\/index\.html$/i, '/')
      .replace(/\?.*$/, '')
      .replace(/#.*$/, '')
      .toLowerCase();
  }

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
      '단어장': '단어장',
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

    var apiPaths = Object.keys(PATH_POST).concat(['/onesentence']);

    var byHref = {};
    var byTitle = {};
    var pending = apiPaths.map(function (path) {
      return HBP.fetchBoardEntries(path).then(function (entries) {
        (entries || []).forEach(function (entry) {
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
      }).catch(function () { /* ignore */ });
    });

    Promise.all(pending).then(function () {
      Object.keys(controllers).forEach(function (panelId) {
        var ctrl = controllers[panelId];
        var items = ctrl.getItems().map(function (item) {
          var hit = byHref[normalizeKey(item.href)] ||
            byHref[normalizeKey(pageHref(item.href))] ||
            byTitle[String(item.title || '').trim().toLowerCase()];
          if (!hit) return item;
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
        ctrl.updateItems(items);
      });
    });

    void LABEL_TO_CAT;
  }

  function pickLatestWotd(entries) {
    var list = (entries || []).filter(function (e) {
      var slug = String((e && e.slug) || '').trim().toLowerCase();
      if (!slug) return false;
      /* 기사형 슬러그 제외 — 단어장 lemma만 */
      if (slug.split('-').length > 2) return false;
      if (/\d{3}/.test(slug)) return false;
      return /^[a-z][a-z0-9'-]{0,39}$/.test(slug);
    });
    if (!list.length) return null;
    /* 방금 올린 오늘의 단어 우선 (홈 카드) */
    var featured = list.filter(function (e) {
      return String(e.slug || '').toLowerCase() === 'smolder';
    })[0];
    if (featured) return featured;
    list.sort(function (a, b) {
      var at = new Date(a.date || 0).getTime() || 0;
      var bt = new Date(b.date || 0).getTime() || 0;
      if (bt !== at) return bt - at;
      return String(b.slug || '').localeCompare(String(a.slug || ''));
    });
    return list[0];
  }

  function meaningFromEntry(entry) {
    var title = String((entry && entry.title) || '');
    var pipe = title.split('|');
    if (pipe.length > 1) return pipe.slice(1).join('|').trim();
    return String((entry && (entry.subtitle || entry.summary || entry.metaDescription)) || '').trim();
  }

  function renderWotdCard(entry) {
    var root = document.getElementById('htb-wotd');
    if (!root || !entry) return;
    var slug = String(entry.slug || '').trim();
    var word = slug || String(entry.title || '').split('|')[0].trim();
    var meaning = meaningFromEntry(entry) || '';
    var href = '/word-of-the-day/' + encodeURIComponent(slug) + '/';
    var img = '/resources/' + encodeURIComponent(slug) + '.png';
    var link = root.querySelector('.htb-wotd-link');
    var wordEl = root.querySelector('[data-role="word"]');
    var meaningEl = root.querySelector('[data-role="meaning"]');
    var media = root.querySelector('[data-role="media"]');
    if (link) link.setAttribute('href', href);
    if (wordEl) wordEl.textContent = word;
    if (meaningEl) meaningEl.textContent = meaning;
    if (media) {
      media.classList.remove('is-empty');
      media.innerHTML =
        '<img src="' + esc(img) + '" alt="' + esc(word) + '" loading="lazy" decoding="async" ' +
        'onerror="this.onerror=null;this.parentElement.classList.add(\'is-empty\');this.remove();">';
    }
  }

  function loadWotdCard() {
    var HBP = window.HomeBoardPreview;
    if (!HBP || typeof HBP.fetchBoardEntries !== 'function') return;
    HBP.fetchBoardEntries('/wordofday').then(function (entries) {
      var latest = pickLatestWotd(entries);
      if (latest) renderWotdCard(latest);
    }).catch(function () { /* keep static smolder fallback */ });
  }

  if (document.readyState === 'complete') {
    setTimeout(function () { enrichFromApi(); loadWotdCard(); }, 50);
  } else {
    window.addEventListener('load', function () {
      setTimeout(function () { enrichFromApi(); loadWotdCard(); }, 50);
    });
  }
})();
