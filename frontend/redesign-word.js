/**
 * Word of the Day 상세 시안 렌더러 — frontend/redesign-word.html
 * mountRedesignWord(container, post, { boardKey, apiBaseUrl, convertedMessage })
 *
 * 블로그 장문 양식(animosity/plead): 뜻→이미지→본문(hero-stack).
 * 「어떤 느낌의 단어일까?」 h2 금지. 규칙: .cursor/rules/word-of-the-day-blog.mdc
 */
(function (global) {
  'use strict';

  var ASSET_VER = '20261201wotd7';
  var BOARD_FOOTER_VER = '20261201board1';
  /** 사용자가 준 예문은 항상 최대 3개까지 표시 (2개로 자르지 않음) */
  var EXAMPLE_LIMIT = 6;
  var COMMENTS_VER = '20261130cmt1';
  var SPEAKER_SVG =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path></svg>';
  var SPEAKER_FULL_SVG =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5L6 9H2v6h4l5 4V5z"></path><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path></svg>';
  var YT_PLAY_SVG =
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="#FFFFFF" aria-hidden="true"><path d="M8 5v14l11-7z"></path></svg>';

  function markReady() {
    try {
      document.documentElement.classList.add('rd-ready');
      document.body.classList.add('rd-ready');
    } catch (e) { /* ignore */ }
  }

  function assetBase() {
    var scripts = document.querySelectorAll('script[src]');
    for (var i = 0; i < scripts.length; i += 1) {
      var src = scripts[i].getAttribute('src') || '';
      if (/redesign-word\.js|page30_viewpost_wordofday\.js/.test(src)) {
        return src.replace(/[^/]+$/, '');
      }
    }
    return '';
  }

  function ensureCss() {
    var base = assetBase();
    var hrefs = [
      'redesign-tokens.css?v=' + ASSET_VER,
      'redesign-word.css?v=' + ASSET_VER,
      'site-masthead.css?v=' + ASSET_VER
    ];
    var waiters = [];
    hrefs.forEach(function (href) {
      var file = href.split('?')[0];
      var existing = document.querySelector('link[rel="stylesheet"][href*="' + file + '"]');
      if (existing) {
        /* 이미 있어도 로드 전이면 onload 대기 */
        if (existing.sheet) return;
        waiters.push(new Promise(function (resolve) {
          existing.addEventListener('load', resolve, { once: true });
          existing.addEventListener('error', resolve, { once: true });
          setTimeout(resolve, 1200);
        }));
        return;
      }
      waiters.push(new Promise(function (resolve) {
        var link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = base + href;
        link.onload = function () { resolve(); };
        link.onerror = function () { resolve(); };
        document.head.appendChild(link);
        setTimeout(resolve, 1200);
      }));
    });
    return Promise.all(waiters);
  }

  function ensureScript(file) {
    return new Promise(function (resolve) {
      var name = file.split('?')[0];
      if (document.querySelector('script[src*="' + name + '"]')) {
        resolve();
        return;
      }
      var s = document.createElement('script');
      s.src = assetBase() + file;
      s.onload = function () { resolve(); };
      s.onerror = function () { resolve(); };
      document.head.appendChild(s);
    });
  }

  function escapeHtml(text) {
    if (!text) return '';
    var div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function escapeAttr(text) {
    return escapeHtml(text).replace(/"/g, '&quot;');
  }

  function padNum(n) {
    return n < 10 ? '0' + n : String(n);
  }

  function stripTags(html) {
    var d = document.createElement('div');
    d.innerHTML = html || '';
    return (d.textContent || '').replace(/\s+/g, ' ').trim();
  }

  function allowSafeHtml(html) {
    var d = document.createElement('div');
    d.innerHTML = html || '';
    d.querySelectorAll('*').forEach(function (el) {
      var tag = el.tagName.toLowerCase();
      if (tag !== 'mark' && tag !== 'em' && tag !== 'strong' && tag !== 'b' && tag !== 'i' && tag !== 'span' && tag !== 'br') {
        el.replaceWith.apply(el, el.childNodes);
        return;
      }
      Array.from(el.attributes).forEach(function (attr) {
        if (attr.name !== 'class') el.removeAttribute(attr.name);
      });
      if (tag === 'mark') el.className = 'rd-word-hl';
      if (tag === 'em' || (tag === 'span' && /wotd-core-em|rd-word-em/.test(el.className))) {
        el.className = 'rd-word-em';
      }
    });
    return d.innerHTML;
  }

  function parseWordPayload(html) {
    var root = document.createElement('div');
    root.innerHTML = html || '';
    var box = root.querySelector('.wotd-word') || root;

    var img = box.querySelector('img.wotd-hero-image, img[src*="/resources/"]');
    var imageSrc = img ? (img.getAttribute('src') || '') : '';

    var ipaEl = box.querySelector('.wotd-ipa');
    var ipaKoEl = box.querySelector('.wotd-ipa-ko');
    var ipa = ipaEl ? stripTags(ipaEl.innerHTML) : '';
    var ipaKo = ipaKoEl ? stripTags(ipaKoEl.innerHTML) : '';

    var pos = Array.from(box.querySelectorAll('.wotd-pos')).map(function (el) {
      var meaning = el.querySelector('.wotd-meaning');
      var sub = el.querySelector('.wotd-meaning-sub');
      var meaningText = cleanGlossText(meaning ? stripTags(meaning.innerHTML) : stripTags(el.innerHTML));
      var subText = usableMeaningSub(meaningText, sub ? stripTags(sub.innerHTML) : '');
      return {
        pos: el.getAttribute('data-pos') || '',
        primary: el.getAttribute('data-primary') === '1',
        meaning: meaningText,
        sub: subText
      };
    }).filter(function (p) { return p.pos || p.meaning; });

    var coreEl = box.querySelector('.wotd-core');
    var coreHtml = coreEl ? allowSafeHtml(coreEl.innerHTML) : '';

    var etymEl = box.querySelector('.wotd-etym');
    var etymHtml = etymEl ? allowSafeHtml(etymEl.innerHTML) : '';

    var nuanceEl = box.querySelector('.wotd-nuance');
    var nuanceHtml = nuanceEl ? allowSafeHtml(nuanceEl.innerHTML) : '';

    var compares = Array.from(box.querySelectorAll('.wotd-compare')).map(function (el) {
      var en = el.querySelector('.wotd-cmp-en');
      var ko = el.querySelector('.wotd-cmp-ko');
      return {
        en: en ? stripTags(en.innerHTML) : '',
        ko: ko ? stripTags(ko.innerHTML) : '',
        active: el.getAttribute('data-active') === '1'
      };
    }).filter(function (c) { return c.en; });

    var collocations = Array.from(box.querySelectorAll('.wotd-col')).map(function (el) {
      var en = el.querySelector('.wotd-col-en');
      var ko = el.querySelector('.wotd-col-ko');
      return {
        en: en ? stripTags(en.innerHTML) : '',
        ko: ko ? stripTags(ko.innerHTML) : ''
      };
    }).filter(function (c) { return c.en; });

    var examples = Array.from(box.querySelectorAll('.wotd-ex, section.nv-word-section')).map(function (el) {
      var en = el.querySelector('.wotd-ex-en, .nv-ex-en');
      var ko = el.querySelector('.wotd-ex-ko, .nv-ex-ko');
      return {
        enHtml: en ? allowSafeHtml(en.innerHTML) : '',
        ko: ko ? stripTags(ko.innerHTML) : '',
        tag: el.getAttribute('data-tag') || ''
      };
    }).filter(function (ex) { return ex.enHtml; }).slice(0, EXAMPLE_LIMIT);

    var takeawayEl = box.querySelector('.wotd-takeaway');
    var takeaway = takeawayEl ? stripTags(takeawayEl.innerHTML) : '';

    /* 영영 정의 — 핵심 뉘앙스 위에 표시 + TTS */
    var endefEl = box.querySelector('.wotd-endef');
    var endefHtml = '';
    var endefSpeak = '';
    if (endefEl) {
      var parts = Array.from(endefEl.querySelectorAll('p')).slice(0, 1);
      if (parts.length) {
        endefHtml = parts.map(function (p) { return allowSafeHtml(p.innerHTML); }).filter(Boolean);
        endefSpeak = parts.map(function (p) { return stripTags(p.innerHTML); }).filter(Boolean).join(' ');
      } else {
        endefSpeak = stripTags(endefEl.innerHTML);
        endefHtml = endefSpeak ? [escapeHtml(endefSpeak)] : [];
      }
    }

    var glance = Array.from(box.querySelectorAll('.wotd-glance > div, .wotd-glance-row')).map(function (el) {
      var dt = el.querySelector('dt, .wotd-gl-k');
      var dd = el.querySelector('dd, .wotd-gl-v');
      return {
        k: dt ? stripTags(dt.innerHTML) : '',
        v: dd ? stripTags(dd.innerHTML) : ''
      };
    }).filter(function (g) { return g.k && g.v; });

    return {
      imageSrc: imageSrc,
      ipa: ipa,
      ipaKo: ipaKo,
      pos: pos,
      coreHtml: coreHtml,
      etymHtml: etymHtml,
      nuanceHtml: nuanceHtml,
      compares: compares,
      collocations: collocations,
      examples: examples,
      endefHtml: endefHtml,
      endefSpeak: endefSpeak,
      takeaway: takeaway,
      glance: glance,
      capable: !!(coreHtml || examples.length || pos.length)
    };
  }

  function wordHead(post) {
    var Config = global.BoardListConfig;
    var raw = Config ? Config.cleanTitle(post) : String((post && post.title) || '');
    var bi = Config && Config.splitBilingualTitle ? Config.splitBilingualTitle(raw) : null;
    if (bi && bi.bilingual && bi.en) return bi.en;
    if (post && post.slug) return String(post.slug);
    return raw.split(/\s*[|｜]\s*/)[0].trim() || raw;
  }

  function cleanGlossText(s) {
    var t = String(s || '').trim();
    if (!t) return '';
    t = t.split(/예문\s*\d*/i)[0].trim();
    t = t.split(/📌|💡|→/)[0].trim();
    t = t.replace(/\s*(동사|형용사|명사|부사)\s*[:：].*$/i, '').trim();
    t = t.replace(/\s*[·•]\s*$/, '').trim();
    if (t.length > 42) {
      var cut = t.slice(0, 42);
      var lastSep = Math.max(cut.lastIndexOf('·'), cut.lastIndexOf(','), cut.lastIndexOf('，'));
      t = (lastSep > 12 ? cut.slice(0, lastSep) : cut).replace(/[,，·\s]+$/g, '');
    }
    return t;
  }

  function wordGloss(post) {
    var Config = global.BoardListConfig;
    var raw = Config ? Config.cleanTitle(post) : String((post && post.title) || '');
    var bi = Config && Config.splitBilingualTitle ? Config.splitBilingualTitle(raw) : null;
    if (bi && bi.bilingual && bi.ko) return cleanGlossText(bi.ko);
    var parts = raw.split(/\s*[|｜]\s*/);
    return parts.length > 1 ? cleanGlossText(parts[1]) : '';
  }

  /** 부제(meaning-sub)가 기본 뜻 중복·예문 유출이면 숨김 */
  function usableMeaningSub(meaning, sub) {
    var m = String(meaning || '').trim();
    var s = String(sub || '').trim();
    if (!s) return '';
    if (/예문\s*\d*|The |He |She |They |I /i.test(s)) return '';
    if (s.length > 56) return '';
    if (m && (s === m || s.indexOf(m) === 0)) return '';
    return s;
  }

  function entryHref(entry, cfg) {
    var slug = String((entry && entry.slug) || '').trim();
    if (slug && cfg && cfg.postPath) {
      return '/' + String(cfg.postPath).replace(/^\/+|\/+$/g, '') + '/' + encodeURIComponent(slug) + '/';
    }
    return '/' + String((cfg && cfg.postPage) || 'word-of-the-day.html').replace(/^\//, '') +
      (slug ? ('?slug=' + encodeURIComponent(slug)) : '');
  }

  function mapNavEntry(entry) {
    return {
      href: '',
      word: wordHead(entry),
      gloss: wordGloss(entry),
      entry: entry
    };
  }

  function cleanListHref(href) {
    var h = String(href || '').trim();
    if (!h) return '/word-of-the-day-list?api=prod';
    if (/^(https?:|mailto:|#)/i.test(h)) return h;
    h = h.replace(/^\.\//, '').replace(/^(\.\.\/)+/, '');
    if (h.charAt(0) === '/') h = h.slice(1);
    h = h.replace(/\.html(?=(\?|#|$))/i, '');
    return '/' + h;
  }

  function speakText(text, btn) {
    if (!global.speechSynthesis || !text) return;
    try {
      if (global.__rdWordUtter && speechSynthesis.speaking) {
        speechSynthesis.cancel();
        if (global.__rdWordBtn) global.__rdWordBtn.classList.remove('is-playing');
        if (global.__rdWordBtn === btn) {
          global.__rdWordUtter = null;
          global.__rdWordBtn = null;
          return;
        }
      }
      var u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.onend = function () {
        if (btn) btn.classList.remove('is-playing');
        global.__rdWordUtter = null;
        global.__rdWordBtn = null;
      };
      u.onerror = u.onend;
      global.__rdWordUtter = u;
      global.__rdWordBtn = btn;
      if (btn) btn.classList.add('is-playing');
      speechSynthesis.speak(u);
    } catch (e) { /* ignore */ }
  }

  function bindTts(root) {
    root.querySelectorAll('[data-rd-tts]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        speakText(btn.getAttribute('data-rd-tts') || '', btn);
      });
    });
  }

  /* 핵심 뉘앙스 아래 · 이전/다음 단어 위 */
  function renderEngagementBar(post) {
    var viewsN = parseInt(post && post.views, 10);
    if (!Number.isFinite(viewsN) || viewsN < 0) viewsN = 0;
    var likesN = parseInt(post && post.likes, 10);
    if (!Number.isFinite(likesN) || likesN < 0) likesN = 0;
    return (
      '<div class="rd-word-action-tools rd-article-action-tools">' +
        '<div id="rd-word-comments-host" class="rd-word-comments-host" data-board-comments-root></div>' +
        '<div class="rd-word-stats rd-article-stats" id="rd-engagement-host" aria-label="조회와 추천">' +
          '<span class="rd-article-stat">조회 <strong class="rd-stat-views" data-rd-views>' +
            viewsN +
          '</strong></span>' +
          '<div class="viewpost-like-row rd-article-stats-like">' +
            '<div id="viewpost-like-box" class="viewpost-like-box" aria-live="polite"></div>' +
          '</div>' +
          '<span class="post-meta-likes-num" hidden>' + likesN + '</span>' +
        '</div>' +
      '</div>'
    );
  }

  function mountWordComments(post) {
    var contentKey = String((post && (post.slug || post._id)) || '').trim();
    if (!contentKey) return;
    var host = document.getElementById('rd-word-comments-host');
    if (!host) return;
    var base = assetBase();
    ensureCssFile(base + 'board-comments.css?v=' + COMMENTS_VER);
    var ready = global.BoardComments
      ? Promise.resolve()
      : ensureScript('board-comments.js?v=' + COMMENTS_VER);
    ready
      .then(function () {
        if (!global.BoardComments || typeof global.BoardComments.mount !== 'function') return null;
        return global.BoardComments.mount({
          board: 'word-of-the-day',
          contentKey: contentKey,
          root: host,
          title: (post && (post.title || post.word)) || contentKey,
          startOpen: true,
          plainList: true
        });
      })
      .catch(function (err) {
        console.warn('wotd board comments mount skipped', err);
      });
  }

  function ensureCssFile(href) {
    var file = String(href || '').split('?')[0].replace(/^.*\//, '');
    if (!file) return;
    if (document.querySelector('link[rel="stylesheet"][href*="' + file + '"]')) return;
    var link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = href.indexOf('http') === 0 || href.charAt(0) === '/' || href.indexOf('../') === 0
      ? href
      : assetBase() + href;
    document.head.appendChild(link);
  }

  function renderWordPage(container, post, data, options) {
    options = options || {};
    var cfg = global.BoardListConfig && global.BoardListConfig.get(options.boardKey || 'word-of-the-day');
    var word = wordHead(post);
    var listHref = cleanListHref(
      (cfg && cfg.breadcrumbParent && cfg.breadcrumbParent.href) || 'word-of-the-day-list.html?api=prod'
    );

    var posHtml = data.pos.map(function (p, i) {
      var primary = p.primary || (i === 0 && data.pos.length);
      var sub = usableMeaningSub(p.meaning, p.sub);
      return (
        '<div class="rd-word-pos-row' + (primary ? '' : ' is-secondary') + '">' +
          '<span class="rd-word-pos-badge' + (primary ? '' : ' is-outline') + '">' + escapeHtml(p.pos) + '</span>' +
          '<span class="rd-word-pos-main">' + escapeHtml(p.meaning) + '</span>' +
          (sub ? '<span class="rd-word-pos-sub">' + escapeHtml(sub) + '</span>' : '') +
        '</div>'
      );
    }).join('');

    var mediaHtml = data.imageSrc
      ? '<img src="' + escapeAttr(data.imageSrc) + '" alt="' + escapeAttr(word) + '" loading="lazy">'
      : '<span class="ph">단어 대표 이미지</span>';

    var compareHtml = data.compares.length
      ? '<div class="rd-word-grid">' + data.compares.map(function (c) {
          return (
            '<div class="rd-word-card is-compare' + (c.active ? ' is-active' : '') + '">' +
              '<span class="rd-word-card-en">' + escapeHtml(c.en) + '</span>' +
              '<span class="rd-word-card-ko">' + escapeHtml(c.ko) + '</span>' +
            '</div>'
          );
        }).join('') + '</div>'
      : '';

    var colHtml = data.collocations.length
      ? '<div class="rd-word-section">' +
          '<h2 class="rd-word-h2">자주 쓰는 표현</h2>' +
          '<div class="rd-word-grid">' + data.collocations.map(function (c) {
            return (
              '<div class="rd-word-card">' +
                '<span class="rd-word-card-en">' + escapeHtml(c.en) + '</span>' +
                '<span class="rd-word-card-ko">' + escapeHtml(c.ko) + '</span>' +
              '</div>'
            );
          }).join('') + '</div></div>'
      : '';

    var exHtml = data.examples.length
      ? '<div class="rd-word-section">' +
          '<h2 class="rd-word-h2">예문으로 익히기</h2>' +
          data.examples.map(function (ex, i) {
            var speak = stripTags(ex.enHtml);
            return (
              '<div class="rd-word-ex">' +
                '<span class="rd-word-ex-num">' + padNum(i + 1) + '</span>' +
                '<div class="rd-word-ex-body">' +
                  '<p class="rd-word-ex-en">' + ex.enHtml + '</p>' +
                  (ex.ko ? '<p class="rd-word-ex-ko">' + escapeHtml(ex.ko) + '</p>' : '') +
                  (ex.tag ? '<span class="rd-word-ex-tag">' + escapeHtml(ex.tag) + '</span>' : '') +
                '</div>' +
                '<button type="button" class="rd-word-tts" data-rd-tts="' + escapeAttr(speak) + '" aria-label="예문 ' + (i + 1) + ' 듣기">' + SPEAKER_SVG + '</button>' +
              '</div>'
            );
          }).join('') +
        '</div>'
      : '';

    var glanceHtml = data.glance.length
      ? '<div class="rd-word-glance">' +
          '<span class="rd-word-glance-title">한눈에 보기</span>' +
          '<dl>' + data.glance.map(function (g) {
            return (
              '<div class="rd-word-glance-row">' +
                '<dt>' + escapeHtml(g.k) + '</dt>' +
                '<dd>' + escapeHtml(g.v) + '</dd>' +
              '</div>'
            );
          }).join('') + '</dl></div>'
      : '';

    var prev = options.prev;
    var next = options.next;
    var navHtml = (prev || next)
      ? '<div class="rd-word-nav">' +
          (prev
            ? '<a href="' + escapeAttr(prev.href) + '"><span class="dir">← 이전 단어</span><span class="word">' +
              escapeHtml(prev.word) + (prev.gloss ? ' <span class="gloss">' + escapeHtml(prev.gloss) + '</span>' : '') +
              '</span></a>'
            : '<span></span>') +
          (next
            ? '<a class="is-next" href="' + escapeAttr(next.href) + '"><span class="dir">다음 단어 →</span><span class="word">' +
              escapeHtml(next.word) + (next.gloss ? ' <span class="gloss">' + escapeHtml(next.gloss) + '</span>' : '') +
              '</span></a>'
            : '') +
        '</div>'
      : '';

    var recent = Array.isArray(options.recent) ? options.recent : [];
    var recentHtml = recent.length
      ? '<div class="rd-word-recent">' +
          '<div class="rd-word-recent-title">다른 Word of the Day</div>' +
          recent.map(function (r) {
            return (
              '<a href="' + escapeAttr(r.href) + '">' +
                '<span class="en">' + escapeHtml(r.word) + '</span>' +
                '<span class="ko">' + escapeHtml(r.gloss || '') + '</span>' +
              '</a>'
            );
          }).join('') +
          '<a class="rd-word-recent-all" href="' + escapeAttr(listHref) + '">전체 목록 보기</a>' +
        '</div>'
      : '';

    container.innerHTML =
      '<div class="rd-word-page">' +
        '<div class="rd-word-hero">' +
          '<nav class="rd-word-crumb" aria-label="위치">' +
            '<a href="/">홈</a><span aria-hidden="true">/</span>' +
            '<a href="' + escapeAttr(listHref) + '">단어장</a><span aria-hidden="true">/</span>' +
            '<span class="is-current">' + escapeHtml(word) + '</span>' +
          '</nav>' +
          '<div class="rd-word-hero-stack">' +
            '<div class="rd-word-hero-copy">' +
              '<span class="rd-word-kicker">WORD OF THE DAY · 단어장</span>' +
              '<div class="rd-word-title-row">' +
                '<h1 class="rd-word-title" id="post-title">' + escapeHtml(word) + '</h1>' +
                (data.ipa
                  ? '<button type="button" class="rd-word-ipa-btn" data-rd-tts="' + escapeAttr(word) + '" aria-label="' + escapeAttr(word) + ' 발음 듣기">' +
                      SPEAKER_FULL_SVG +
                      '<span>' + escapeHtml(data.ipa) + '</span>' +
                      (data.ipaKo ? '<span class="ko">' + escapeHtml(data.ipaKo) + '</span>' : '') +
                    '</button>'
                  : '') +
              '</div>' +
              (posHtml ? '<div class="rd-word-pos-block">' + posHtml + '</div>' : '') +
            '</div>' +
            '<div class="rd-word-hero-media">' + mediaHtml + '</div>' +
          '</div>' +
        '</div>' +
        (data.coreHtml
          ? '<div class="rd-word-core"><div class="rd-word-core-inner">' +
              '<span class="rd-word-core-label">핵심 의미</span>' +
              '<p class="rd-word-core-text">' + data.coreHtml + '</p>' +
            '</div></div>'
          : '') +
        '<div class="rd-word-body">' +
          '<div class="rd-word-main" id="post-content">' +
            '<div id="post-message" hidden></div>' +
            (data.etymHtml
              ? '<div class="rd-word-section">' +
                  '<h2 class="rd-word-h2">어원</h2>' +
                  '<p class="rd-word-nuance">' + data.etymHtml + '</p>' +
                '</div>'
              : '') +
            (data.nuanceHtml
              ? '<div class="rd-word-section rd-word-section-lead">' +
                  '<p class="rd-word-nuance">' + data.nuanceHtml + '</p>' +
                  compareHtml +
                '</div>'
              : '') +
            colHtml +
            exHtml +
            (data.endefHtml && data.endefHtml.length
              ? (function () {
                  var endefTitle = word ? word.charAt(0).toUpperCase() + word.slice(1) : word;
                  return (
                    '<div class="rd-word-section rd-word-endef">' +
                      '<div class="rd-word-endef-head">' +
                        '<h2 class="rd-word-h2">' + escapeHtml(endefTitle) + '</h2>' +
                        '<button type="button" class="rd-word-tts rd-word-endef-tts" data-rd-tts="' +
                          escapeAttr(data.endefSpeak || '') +
                          '" aria-label="' + escapeAttr(endefTitle + ' 정의 듣기') +
                          '" title="' + escapeAttr(endefTitle + ' 정의 듣기') + '">' + SPEAKER_FULL_SVG + '</button>' +
                      '</div>' +
                      '<div class="rd-word-endef-body">' +
                        data.endefHtml.map(function (html) {
                          return '<p class="rd-word-endef-p">' + html + '</p>';
                        }).join('') +
                      '</div>' +
                    '</div>'
                  );
                })()
              : '') +
            (data.takeaway
              ? '<div class="rd-word-takeaway">' +
                  '<span class="rd-word-takeaway-label">핵심 뉘앙스 한 줄 정리</span>' +
                  '<p class="rd-word-takeaway-text">' + escapeHtml(data.takeaway) + '</p>' +
                '</div>'
              : '') +
            renderEngagementBar(post) +
            '<div id="rd-word-nav-host">' + navHtml + '</div>' +
          '</div>' +
          '<aside class="rd-word-side">' +
            glanceHtml +
            '<div id="rd-word-recent-host">' + recentHtml + '</div>' +
            '<a class="rd-word-yt" href="https://www.youtube.com/@istudyeng" target="_blank" rel="noopener noreferrer" aria-label="시사영단어 유튜브 채널 @istudyeng 바로가기">' +
              '<div class="rd-word-yt-play">' + YT_PLAY_SVG + '</div>' +
              '<div>' +
                '<div class="rd-word-yt-kicker">YOUTUBE</div>' +
                '<div class="rd-word-yt-title">유튜브로 학습하기</div>' +
                '<div class="rd-word-yt-handle">@istudyeng</div>' +
              '</div>' +
              '<span class="rd-word-yt-cta">채널 보러 가기 ↗</span>' +
            '</a>' +
          '</aside>' +
        '</div>' +
        '<div id="rd-board-footer-host" class="rd-board-footer-host"></div>' +
        '<div class="rd-word-spacer"></div>' +
      '</div>';

    bindTts(container);
    mountWordBoardFooter(container, options && options.boardKey);
  }

  function mountWordBoardFooter(container, boardKey) {
    var base = assetBase();
    var cssFiles = [
      'home-text-boards.css?v=' + BOARD_FOOTER_VER,
      'article-board-footer.css?v=' + BOARD_FOOTER_VER
    ];
    cssFiles.forEach(function (href) {
      var file = href.split('?')[0];
      if (document.querySelector('link[rel="stylesheet"][href*="' + file + '"]')) return;
      var link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = base + href;
      document.head.appendChild(link);
    });
    ensureScript('article-board-footer.js?v=' + BOARD_FOOTER_VER).then(function () {
      if (global.ArticleBoardFooter && typeof global.ArticleBoardFooter.mountForArticle === 'function') {
        global.ArticleBoardFooter.mountForArticle(container, {
          boardKey: boardKey || 'word-of-the-day'
        });
      }
    });
  }

  function fillNavAndRecent(container, post, cfg, entries) {
    if (!cfg || !entries || !entries.length) return;
    var newest = entries.slice().reverse();
    var idx = -1;
    for (var i = 0; i < newest.length; i += 1) {
      if (newest[i] && newest[i]._id === post._id) { idx = i; break; }
    }
    var prevEntry = idx > 0 ? newest[idx - 1] : null;
    var nextEntry = idx >= 0 && idx < newest.length - 1 ? newest[idx + 1] : null;

    function toLink(entry) {
      if (!entry) return null;
      var m = mapNavEntry(entry);
      m.href = entryHref(entry, cfg);
      return m;
    }

    var prev = toLink(prevEntry);
    var next = toLink(nextEntry);
    var navHost = container.querySelector('#rd-word-nav-host');
    if (navHost) {
      navHost.innerHTML = (prev || next)
        ? '<div class="rd-word-nav">' +
            (prev
              ? '<a href="' + escapeAttr(prev.href) + '"><span class="dir">← 이전 단어</span><span class="word">' +
                escapeHtml(prev.word) + (prev.gloss ? ' <span class="gloss">' + escapeHtml(prev.gloss) + '</span>' : '') +
                '</span></a>'
              : '<span></span>') +
            (next
              ? '<a class="is-next" href="' + escapeAttr(next.href) + '"><span class="dir">다음 단어 →</span><span class="word">' +
                escapeHtml(next.word) + (next.gloss ? ' <span class="gloss">' + escapeHtml(next.gloss) + '</span>' : '') +
                '</span></a>'
              : '') +
          '</div>'
        : '';
    }

    var recent = newest
      .filter(function (e) { return e && e._id !== post._id; })
      .slice(0, 4)
      .map(function (e) {
        var m = mapNavEntry(e);
        m.href = entryHref(e, cfg);
        return m;
      });
    var recentHost = container.querySelector('#rd-word-recent-host');
    if (recentHost && recent.length) {
      var listHref = cleanListHref(
        (cfg && cfg.breadcrumbParent && cfg.breadcrumbParent.href) || 'word-of-the-day-list.html?api=prod'
      );
      recentHost.innerHTML =
        '<div class="rd-word-recent">' +
          '<div class="rd-word-recent-title">다른 Word of the Day</div>' +
          recent.map(function (r) {
            return (
              '<a href="' + escapeAttr(r.href) + '">' +
                '<span class="en">' + escapeHtml(r.word) + '</span>' +
                '<span class="ko">' + escapeHtml(r.gloss || '') + '</span>' +
              '</a>'
            );
          }).join('') +
          '<a class="rd-word-recent-all" href="' + escapeAttr(listHref) + '">전체 목록 보기</a>' +
        '</div>';
    }
  }

  async function mountRedesignWord(container, post, options) {
    options = options || {};
    var cfg = global.BoardListConfig && global.BoardListConfig.get(options.boardKey || 'word-of-the-day');
    if (!cfg || cfg.articleLayout !== 'word-detail') return false;
    if (!container || !post) return false;

    var html = post.message || options.convertedMessage || '';
    var data = parseWordPayload(html);
    if (!data.capable) return false;

    document.body.classList.add('rd-word');
    document.body.classList.remove('rd-article', 'rd-article--header-only', 'rd-article-like-hidden');

    /* CSS가 붙은 뒤에만 rd-ready — 구형/unstyled 깜빡임 방지 */
    await ensureCss();
    renderWordPage(container, post, data, options);
    markReady();

    ensureScript('site-masthead.js?v=' + ASSET_VER).then(function () {
      if (global.SiteMasthead && typeof global.SiteMasthead.mount === 'function') {
        try { global.SiteMasthead.mount(); } catch (e) { /* ignore */ }
      }
    });
    ensureScript('site-footer.js?v=20261112dark2');
    mountWordComments(post);

    if (options.apiBaseUrl && cfg.apiPath) {
      fetch(options.apiBaseUrl + cfg.apiPath, { cache: 'no-store' })
        .then(function (res) { return res.ok ? res.json() : null; })
        .then(function (payload) {
          if (!payload) return;
          var entries = Array.isArray(payload) ? payload : (payload.entries || []);
          fillNavAndRecent(container, post, cfg, entries);
        })
        .catch(function () { /* ignore */ });
    }

    return true;
  }

  global.mountRedesignWord = mountRedesignWord;
  global.parseWotdWordPayload = parseWordPayload;
})(typeof window !== 'undefined' ? window : globalThis);
