/**
 * 글 하단 — 해당 컨텐츠의 홈 목록표 (이탈 방지)
 * ArticleBoardFooter.mount(host, { boardKey, currentHref })
 */
(function (global) {
  'use strict';

  if (global.ArticleBoardFooter) return;

  var ASSET_VER = '20261201board4';
  /* home-board-data.js 버전 — index.html의 ?v=와 맞춤 (Phase 2 필터 데이터 강제) */
  var DATA_VER = '20261225noindex9';
  var PAGE_SIZE = 35;
  var FEATURED_WOTD = 'smolder';

  /* boardKey / panel → HomeBoardPreview API paths */
  var BOARD_API_PATHS = {
    'news-voca': ['/guestbook'],
    'korea-news': ['/korea-news'],
    'defense-news': ['/defense-news'],
    'economy-news': ['/economy-news'],
    'travel-news': ['/travel-news'],
    'sports-news': ['/sports-news'],
    'us-news': ['/us-news'],
    'industry-news': ['/industry-news'],
    'culture-voca': ['/culture-voca'],
    'health-news': ['/health-news'],
    'weather-news': ['/guestbook'],
    'retail-news': ['/guestbook'],
    'literature-news': ['/guestbook'],
    'politics-news': ['/guestbook'],
    'ai-news': ['/guestbook'],
    'incident-news': ['/guestbook'],
    'ukraine-news': ['/guestbook'],
    'ranking-news': ['/guestbook'],
    'cooking-voca': ['/guestbook'],
    'word-of-the-day': ['/wordofday'],
    'english-synonym': ['/vocabulary'],
    'one-sentence': ['/onesentence'],
    'popular-voca': ['/easy-voca'],
    'daily-english': ['/easy-voca'],
    'english-writing': ['/easy-voca'],
    'situational-english': ['/situational-english'],
    'pros-cons': ['/pros-cons'],
    'photo-english': ['/photo-english'],
    'english-opinions': ['/opinions'],
    'calm-mind': ['/calm-mind'],
    'english-quotes': ['/english-quotes'],
    'shorts-bg-image': ['/shorts-bg-image'],
    'vocabulary-quiz': ['/vocabulary-quiz']
  };
  var PANEL_API_PATHS = {
    newsvoc: [
      '/guestbook', '/korea-news', '/defense-news', '/economy-news', '/travel-news',
      '/sports-news', '/us-news', '/industry-news', '/culture-voca', '/health-news'
    ],
    vocabbuild: ['/wordofday', '/vocabulary', '/onesentence'],
    situational: ['/situational-english'],
    proscons: ['/pros-cons'],
    quiz: ['/vocabulary-quiz'],
    read: ['/shorts-bg-image', '/opinions', '/calm-mind', '/english-quotes']
  };
  var API_POST_PATH = {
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

  var BOARD_MAP = {
    'news-voca': { panel: 'newsvoc', cat: '국제' },
    'korea-news': { panel: 'newsvoc', cat: '한국' },
    'defense-news': { panel: 'newsvoc', cat: '국방' },
    'economy-news': { panel: 'newsvoc', cat: '경제' },
    'travel-news': { panel: 'newsvoc', cat: '여행' },
    'sports-news': { panel: 'newsvoc', cat: '스포츠' },
    'us-news': { panel: 'newsvoc', cat: '미국' },
    'industry-news': { panel: 'newsvoc', cat: '산업' },
    'culture-voca': { panel: 'newsvoc', cat: '컬쳐' },
    'health-news': { panel: 'newsvoc', cat: '건강' },
    /* 홈 보드에 분류가 없는 뉴스도 뉴스어휘 전체 목록으로 이탈 방지 */
    'weather-news': { panel: 'newsvoc', cat: 'all' },
    'retail-news': { panel: 'newsvoc', cat: 'all' },
    'literature-news': { panel: 'newsvoc', cat: 'all' },
    'politics-news': { panel: 'newsvoc', cat: 'all' },
    'ai-news': { panel: 'newsvoc', cat: 'all' },
    'incident-news': { panel: 'newsvoc', cat: 'all' },
    'ukraine-news': { panel: 'newsvoc', cat: 'all' },
    'ranking-news': { panel: 'newsvoc', cat: 'all' },
    'cooking-voca': { panel: 'newsvoc', cat: 'all' },
    'word-of-the-day': { panel: 'vocabbuild', cat: '오늘의 단어' },
    'english-synonym': { panel: 'vocabbuild', cat: '연관단어' },
    'one-sentence': { panel: 'vocabbuild', cat: '문장' },
    'popular-voca': { panel: 'phrase', cat: '이럴 땐 영어로?' },
    'daily-english': { panel: 'phrase', cat: '생활 영어 한 줄' },
    'english-writing': { panel: 'phrase', cat: '영작' },
    'situational-english': { panel: 'situational', cat: '상황' },
    'pros-cons': { panel: 'proscons', cat: 'Pros & Cons' },
    'photo-english': { panel: 'phrase', cat: '포토' },
    'vocabulary-quiz': { panel: 'quiz', cat: '시사 어휘 퀴즈' },
    'shorts-bg-image': { panel: 'read', cat: '신문읽는 이미지' },
    'english-opinions': { panel: 'read', cat: '오피니언' },
    'calm-mind': { panel: 'read', cat: '마음글' },
    'english-quotes': { panel: 'read', cat: '영어 명언' }
  };

  var PATH_MAP = {
    'news-voca': 'news-voca',
    'korea-news': 'korea-news',
    'defense-news': 'defense-news',
    'economy-news': 'economy-news',
    'travel-news': 'travel-news',
    'sports-news': 'sports-news',
    'us-news': 'us-news',
    'industry-news': 'industry-news',
    'culture-voca': 'culture-voca',
    'health-news': 'health-news',
    'weather-news': 'weather-news',
    'retail-news': 'retail-news',
    'literature-news': 'literature-news',
    'politics-news': 'politics-news',
    'ai-news': 'ai-news',
    'incident-news': 'incident-news',
    'ukraine-news': 'ukraine-news',
    'ranking-news': 'ranking-news',
    'cooking-voca': 'cooking-voca',
    'word-of-the-day': 'word-of-the-day',
    'english-synonym': 'english-synonym',
    'popular-voca': 'popular-voca',
    'situational-english': 'situational-english',
    'pros-cons': 'pros-cons',
    'photo-english': 'photo-english',
    'english-opinions': 'english-opinions',
    'calm-mind': 'calm-mind',
    'english-quotes': 'english-quotes',
    'shorts-bg-image': 'shorts-bg-image'
  };

  function assetBase() {
    var scripts = document.querySelectorAll('script[src]');
    var i;
    for (i = 0; i < scripts.length; i += 1) {
      var src = scripts[i].getAttribute('src') || '';
      if (/article-board-footer\.js|redesign-article\.js|redesign-word\.js|page30_viewpost_wordofday\.js|news-voca\.js/.test(src)) {
        return src.replace(/[^/]+$/, '');
      }
    }
    return '';
  }

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/"/g, '&quot;');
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

  function padNum(n) {
    return n < 10 ? '0' + n : String(n);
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

  function detectBoardKey(explicit) {
    if (explicit && BOARD_MAP[explicit]) return explicit;
    var path = String(location.pathname || '').replace(/\\/g, '/').toLowerCase();
    var keys = Object.keys(PATH_MAP);
    var i;
    for (i = 0; i < keys.length; i += 1) {
      var folder = PATH_MAP[keys[i]];
      if (path.indexOf('/' + folder + '/') !== -1 || path.indexOf('/' + folder + '.html') !== -1) {
        return keys[i];
      }
    }
    if (/one-sentence/.test(path)) return 'one-sentence';
    if (/daily-english/.test(path)) return 'daily-english';
    if (/english-writing/.test(path)) return 'english-writing';
    if (/vocabulary-quiz/.test(path)) return 'vocabulary-quiz';
    return explicit || '';
  }

  function ensureCss(base) {
    var href = base + 'home-text-boards.css?v=' + ASSET_VER;
    var foot = base + 'article-board-footer.css?v=' + ASSET_VER;
    [href, foot].forEach(function (url) {
      var name = url.replace(/^.*\//, '').split('?')[0];
      if (document.querySelector('link[href*="' + name + '"]')) return;
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = url;
      document.head.appendChild(link);
    });
  }

  function loadScript(src) {
    return new Promise(function (resolve) {
      var name = src.replace(/^.*\//, '').split('?')[0];
      if (document.querySelector('script[src*="' + name + '"]')) {
        resolve();
        return;
      }
      var s = document.createElement('script');
      s.src = src;
      s.onload = function () { resolve(); };
      s.onerror = function () { resolve(); };
      document.head.appendChild(s);
    });
  }

  function ensureData(base) {
    if (global.HOME_BOARD_DATA && Object.keys(global.HOME_BOARD_DATA).length) {
      return Promise.resolve(global.HOME_BOARD_DATA);
    }
    return loadScript(base + 'home-board-data.js?v=' + DATA_VER).then(function () {
      return global.HOME_BOARD_DATA || null;
    });
  }

  function ensurePreview(base) {
    if (global.HomeBoardPreview && typeof global.HomeBoardPreview.fetchBoardEntries === 'function') {
      return Promise.resolve(global.HomeBoardPreview);
    }
    return loadScript(base + 'home-board-preview.js?v=' + ASSET_VER).then(function () {
      return global.HomeBoardPreview || null;
    });
  }

  function apiPathsFor(boardKey, panelId) {
    if (boardKey && BOARD_API_PATHS[boardKey]) return BOARD_API_PATHS[boardKey].slice();
    if (panelId && PANEL_API_PATHS[panelId]) return PANEL_API_PATHS[panelId].slice();
    return [];
  }

  function enrichItems(items, boardKey, panelId, base) {
    return ensurePreview(base).then(function (HBP) {
      if (!HBP || typeof HBP.fetchBoardEntries !== 'function') return items;
      var paths = apiPathsFor(boardKey, panelId);
      if (!paths.length) return items;
      var byHref = {};
      var byTitle = {};
      return Promise.all(paths.map(function (path) {
        return HBP.fetchBoardEntries(path).then(function (entries) {
          (entries || []).forEach(function (entry) {
            var slug = entry && entry.slug ? String(entry.slug).trim() : '';
            var postPath = API_POST_PATH[path];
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
      })).then(function () {
        return items.map(function (item) {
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
      });
    });
  }

  /* AdSense Phase 2-A: 오늘의 단어 하단 목차는 장문 6개만 (오래된 캐시 데이터여도 동일 적용) */
  var WOTD_LONGFORM_SLUGS = ['animosity', 'limbo', 'plead', 'slur', 'smitten', 'swashbuckling'];
  function wotdSlugFromItem(item) {
    var href = String((item && item.href) || '');
    var m = href.match(/word-of-the-day\/([^/?#]+)/i);
    if (m) return decodeURIComponent(m[1]).toLowerCase();
    var t = String((item && item.title) || '').trim().toLowerCase();
    var w = t.match(/[a-z0-9][a-z0-9-]*/);
    return w ? w[0] : '';
  }
  function filterWotdLongform(items, boardKey) {
    if (boardKey !== 'word-of-the-day') return items;
    return items.filter(function (item) {
      return String(item.cat || '') === '오늘의 단어' &&
        WOTD_LONGFORM_SLUGS.indexOf(wotdSlugFromItem(item)) !== -1;
    });
  }

  function pinFeaturedWotd(list, panelId, cat) {
    if (panelId !== 'vocabbuild' || (cat !== 'all' && cat !== '오늘의 단어') || !FEATURED_WOTD) {
      return list;
    }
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

  function sortItems(list, panelId) {
    var sorted = list.slice();
    if (panelId === 'vocabbuild') {
      sorted.sort(function (a, b) {
        return String(a.title || '').localeCompare(String(b.title || ''), 'en');
      });
    } else {
      sorted.sort(function (a, b) {
        var cmp = String(a.cat || '').localeCompare(String(b.cat || ''), 'ko');
        if (cmp) return cmp;
        return String(a.title || '').localeCompare(String(b.title || ''), 'ko');
      });
    }
    return sorted;
  }

  function homeHash(panelId, cat) {
    var hash = 'panel=' + encodeURIComponent(panelId);
    if (cat && cat !== 'all') hash += '&cat=' + encodeURIComponent(cat);
    return '/#' + hash;
  }

  function panelCats(panelId, items) {
    var cfg = (global.HOME_BOARD_DATA && global.HOME_BOARD_DATA[panelId]) || {};
    var cats = cfg.cats || [];
    var used = {};
    items.forEach(function (item) { used[String(item.cat || '')] = true; });
    return cats.filter(function (c) { return used[c]; });
  }

  function render(host, panelId, cat, items, currentKey, page) {
    var filtered = items.filter(function (item) {
      return cat === 'all' || String(item.cat || '') === cat;
    });
    filtered = sortItems(filtered, panelId);
    filtered = pinFeaturedWotd(filtered, panelId, cat);

    var total = filtered.length;
    var pages = Math.max(1, Math.ceil(total / PAGE_SIZE) || 1);
    if (page < 1) page = 1;
    if (page > pages) page = pages;
    var start = (page - 1) * PAGE_SIZE;
    var slice = filtered.slice(start, start + PAGE_SIZE);
    var title = cat && cat !== 'all' ? cat : ((global.HOME_BOARD_DATA[panelId] || {}).title || '목록');
    var cats = panelCats(panelId, items);

    var chips =
      '<div class="htb-filters rd-board-footer-filters" aria-label="목록 분류">' +
      '<button type="button" class="htb-filter-chip htb-filter-chip--home" data-action="home">홈</button>';
    cats.forEach(function (c) {
      chips +=
        '<button type="button" class="htb-filter-chip' + (cat === c ? ' is-active' : '') +
        '" data-cat="' + esc(c) + '">' + esc(c) + '</button>';
    });
    chips += '</div>';

    var rows = '';
    if (!slice.length) {
      rows = '<div class="htb-row htb-empty">목록이 없습니다.</div>';
    } else {
      slice.forEach(function (item, idx) {
        var n = total - (start + idx);
        var href = pageHref(item.href);
        var key = normalizeKey(item.href);
        var isCurrent = currentKey && (key === currentKey || key.indexOf(currentKey) !== -1 || currentKey.indexOf(key) !== -1);
        var isToday =
          panelId === 'vocabbuild' &&
          FEATURED_WOTD &&
          (String(item.title || '').toLowerCase() === FEATURED_WOTD ||
            key.indexOf('/word-of-the-day/' + FEATURED_WOTD) !== -1);
        rows +=
          '<a class="htb-row' +
          (isToday ? ' htb-row--today' : '') +
          (isCurrent ? ' is-current' : '') +
          '" href="' + esc(href) + '"' +
          (isCurrent ? ' aria-current="page"' : '') +
          '>' +
          '<span class="col-num">' + padNum(n) + '</span>' +
          '<span class="col-title">' + esc(item.title) +
            (isToday ? ' <em class="htb-today-tag">오늘의 단어</em>' : '') +
            (isCurrent ? ' <em class="htb-today-tag">읽는 중</em>' : '') +
          '</span>' +
          '<span class="col-cat"><span class="htb-cat">' + esc(item.cat) + '</span></span>' +
          '<span class="col-date">' + formatDate(item.date) + '</span>' +
          '<span class="col-views">' + formatCount(item.views) + '</span>' +
          '<span class="col-likes">' + formatCount(item.likes) + '</span>' +
          '</a>';
      });
    }

    var pager = '';
    if (pages > 1) {
      var p;
      pager = '<nav class="htb-pager" aria-label="목록 페이지">';
      for (p = 1; p <= pages; p += 1) {
        pager +=
          '<button type="button" data-page="' + p + '"' +
          (p === page ? ' class="is-active" aria-current="page"' : '') +
          '>' + p + '</button>';
      }
      pager += '</nav>';
    }

    host.innerHTML =
      '<section class="rd-board-footer" aria-label="' + esc(title) + ' 목록">' +
        chips +
        '<p class="rd-board-footer-meta">' + esc(title) + ' · ' + total + '건 · ' + page + '/' + pages + '페이지</p>' +
        '<div class="htb-board rd-board-footer-board">' +
          '<div class="htb-head" role="row">' +
            '<span class="col-num">번호</span>' +
            '<span class="col-title">제목</span>' +
            '<span class="col-cat">분류</span>' +
            '<span class="col-date">날짜</span>' +
            '<span class="col-views">조회수</span>' +
            '<span class="col-likes">추천</span>' +
          '</div>' +
          '<div class="htb-list">' + rows + '</div>' +
        '</div>' +
        pager +
      '</section>';

    var filtersEl = host.querySelector('.rd-board-footer-filters');
    if (filtersEl) {
      filtersEl.addEventListener('click', function (e) {
        var chip = e.target.closest('.htb-filter-chip');
        if (!chip) return;
        if (chip.getAttribute('data-action') === 'home') {
          location.href = homeHash(panelId, cat);
          return;
        }
        var nextCat = chip.getAttribute('data-cat') || cat;
        render(host, panelId, nextCat, items, currentKey, 1);
      });
    }

    var pagerEl = host.querySelector('.htb-pager');
    if (pagerEl) {
      pagerEl.addEventListener('click', function (e) {
        var btn = e.target.closest('button[data-page]');
        if (!btn) return;
        render(host, panelId, cat, items, currentKey, Number(btn.getAttribute('data-page')));
        host.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  }

  function mount(host, options) {
    options = options || {};
    if (!host) return Promise.resolve(false);
    var boardKey = detectBoardKey(options.boardKey);
    var mapped = BOARD_MAP[boardKey];
    if (!mapped) return Promise.resolve(false);

    var base = assetBase();
    ensureCss(base);
    var currentKey = normalizeKey(options.currentHref || location.pathname);

    return ensureData(base).then(function (data) {
      if (!data || !data[mapped.panel]) return false;
      var items = (data[mapped.panel].items || []).slice();
      items = filterWotdLongform(items, boardKey);
      render(host, mapped.panel, mapped.cat, items, currentKey, 1);
      /* 홈과 같이 API로 날짜·조회수·추천 보강 후 다시 그림 */
      return enrichItems(items, boardKey, mapped.panel, base).then(function (enriched) {
        render(host, mapped.panel, mapped.cat, enriched, currentKey, 1);
        return true;
      });
    });
  }

  function ensureHost(container) {
    if (!container) return null;
    var existing = container.querySelector('#rd-board-footer-host');
    if (existing) return existing;
    var host = document.createElement('div');
    host.id = 'rd-board-footer-host';
    host.className = 'rd-board-footer-host';
    var main = container.querySelector('.rd-article-main, .rd-word-main, #post-content') || container;
    var promo = main.querySelector('#rd-ad-host');
    var spacer = container.querySelector('.rd-word-spacer');
    if (promo) main.insertBefore(host, promo);
    else if (spacer) spacer.parentNode.insertBefore(host, spacer);
    else main.appendChild(host);
    return host;
  }

  function mountForArticle(container, options) {
    options = options || {};
    var host = ensureHost(container);
    return mount(host, options);
  }

  function isListOrHomePage() {
    if (document.getElementById('boards-root')) return true;
    if (document.body && document.body.classList.contains('rd-home')) return true;
    var path = String(location.pathname || '').toLowerCase();
    if (path === '/' || path === '/index.html') return true;
    if (/-list(\.html)?\/?$/.test(path)) return true;
    if (/\/(word-of-the-day-list|vocabulary-quiz-list|exam-words|home-glossary|english-directory|dashboard|free-books)(\.html)?\/?$/.test(path)) {
      return true;
    }
    return false;
  }

  function detailContainer() {
    return (
      document.querySelector('#post-container') ||
      document.querySelector('.rd-word') ||
      document.querySelector('.rd-article') ||
      document.querySelector('#post-content') ||
      document.querySelector('main') ||
      null
    );
  }

  function autoBoot(options) {
    if (isListOrHomePage()) return Promise.resolve(false);
    if (document.querySelector('.rd-board-footer')) return Promise.resolve(true);
    var boardKey = detectBoardKey((options && options.boardKey) || '');
    if (!boardKey || !BOARD_MAP[boardKey]) return Promise.resolve(false);
    var container = detailContainer();
    if (!container) return Promise.resolve(false);
    return mountForArticle(container, { boardKey: boardKey });
  }

  function autoBootWithRetry() {
    autoBoot();
    setTimeout(function () { autoBoot(); }, 600);
    setTimeout(function () { autoBoot(); }, 1600);
    setTimeout(function () { autoBoot(); }, 3200);
  }

  global.ArticleBoardFooter = {
    mount: mount,
    mountForArticle: mountForArticle,
    ensureHost: ensureHost,
    autoBoot: autoBoot,
    autoBootWithRetry: autoBootWithRetry
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', autoBootWithRetry);
  } else {
    autoBootWithRetry();
  }
})(typeof window !== 'undefined' ? window : globalThis);
