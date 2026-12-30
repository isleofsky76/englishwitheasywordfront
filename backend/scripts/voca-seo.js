/**
 * 게시판 공통 SEO — 정적 페이지, sitemap
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 운영 사이트(main)는 저장소 루트에 배포. SITE_ROOT 환경변수로 경로 지정 가능.
export const FRONTEND_ROOT = process.env.SITE_ROOT
  ? path.resolve(process.env.SITE_ROOT)
  : path.join(__dirname, '..', '..');
export const SITE_ORIGIN = 'https://englisheasystudy.com';

export const BOARD_SEO = {
  'news-voca': {
    label: 'News Voca',
    cssFile: 'news-voca.css',
    cssVersion: '20261102split1',
    jsFile: 'news-voca.js',
    jsVersion: '20261201blog1',
    listHtml: 'news-voca-list.html',
    extraCss: [
      { file: 'board-comments.css', version: '20261107cmt2' },
      { file: 'redesign-article.css', version: '20261201blog1' },
    ],
    extraJs: [
      { file: 'board-comments.js', version: '20261108pw25' },
      { file: 'redesign-article.js', version: '20261225num2' },
    ],
  },
  'cooking-voca': {
    label: 'Cooking Voca',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'cooking-voca.js',
    jsVersion: '20261201blog1',
    listHtml: 'cooking-voca-list.html',
    extraCss: [
      { file: 'cooking-voca.css', version: '20260616b' },
      { file: 'redesign-article.css', version: '20261201blog1' },
    ],
    extraJs: [{ file: 'redesign-article.js', version: '20261225num2' }],
  },
  'culture-voca': {
    label: 'Culture Voca',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'culture-voca.js',
    jsVersion: '20261216margin1',
    listHtml: 'culture-voca-list.html',
    extraCss: [
      { file: 'culture-voca.css', version: '20260617' },
      { file: 'redesign-tokens.css', version: '20261020rd27' },
      { file: 'redesign-article.css', version: '20261216margin1' },
    ],
    extraJs: [{ file: 'redesign-article.js', version: '20261216margin1' }],
  },
  'defense-news': {
    label: '국방뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'defense-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'defense-news-list.html',
  },
  'economy-news': {
    label: '경제뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'economy-news.js',
    jsVersion: '20261216margin1',
    listHtml: 'economy-news-list.html',
    extraCss: [
      { file: 'redesign-tokens.css', version: '20261020rd27' },
      { file: 'redesign-article.css', version: '20261216margin1' },
    ],
    extraJs: [{ file: 'redesign-article.js', version: '20261216margin1' }],
  },
  'travel-news': {
    label: '여행뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'travel-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'travel-news-list.html',
    extraCss: [
      { file: 'redesign-article.css', version: '20261216margin1' },
    ],
    extraJs: [{ file: 'redesign-article.js', version: '20261216margin1' }],
  },
  'sports-news': {
    label: '스포츠뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'sports-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'sports-news-list.html',
  },
  'us-news': {
    label: '미국뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'us-news.js',
    jsVersion: '20261201blog1',
    extraJs: [{ file: 'redesign-article.js', version: '20261225num2' }],
    listHtml: 'us-news-list.html',
  },
  'weather-news': {
    label: '날씨환경뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'weather-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'weather-news-list.html',
  },
  'retail-news': {
    label: '유통뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'retail-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'retail-news-list.html',
  },
  'literature-news': {
    label: '문학뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'literature-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'literature-news-list.html',
  },
  'health-news': {
    label: '건강 뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'health-news.js',
    jsVersion: '20261216margin1',
    listHtml: 'health-news-list.html',
    extraCss: [
      { file: 'redesign-tokens.css', version: '20261020rd27' },
      { file: 'redesign-article.css', version: '20261216margin1' },
    ],
    extraJs: [{ file: 'redesign-article.js', version: '20261216margin1' }],
  },
  'politics-news': {
    label: '정치뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'politics-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'politics-news-list.html',
  },
  'industry-news': {
    label: '산업뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'industry-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'industry-news-list.html',
    extraCss: [{ file: 'redesign-article.css', version: '20261201blog1' }],
    extraJs: [{ file: 'redesign-article.js', version: '20261225num2' }],
  },
  'ai-news': {
    label: '인공지능뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'ai-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'ai-news-list.html',
  },
  'incident-news': {
    label: '사건사고뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'incident-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'incident-news-list.html',
  },
  'ukraine-news': {
    label: '우크라이나러시아뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'ukraine-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'ukraine-news-list.html',
  },
  'korea-news': {
    label: '한국뉴스',
    cssFile: 'news-voca.css',
    cssVersion: '20261020rd21',
    jsFile: 'korea-news.js',
    jsVersion: '20261201blog1',
    listHtml: 'korea-news-list.html',
  },
  'shorts-bg-image': {
    label: '신문읽는 이미지',
    cssFile: 'shorts-bg-image.css',
    cssVersion: '20261020sbgi3',
    jsFile: 'shorts-bg-image.js',
    jsVersion: '20261021sbgi5',
    listHtml: 'shorts-bg-image-list.html',
    articleLayout: 'header-only',
  },
  'ranking-news': {
    label: 'Ranking News',
    cssFile: 'ranking-news.css',
    cssVersion: '20260622a',
    jsFile: 'page30_viewpost_ranking_news.js',
    jsVersion: '20261201blog1',
    listHtml: 'ranking-news-list.html',
  },
  'english-synonym': {
    label: '유의어',
    cssFile: 'page30_viewpost_v.css',
    cssVersion: '20260903e',
    jsFile: 'page30_viewpost_v.js',
    jsVersion: '20261201blog1',
    listHtml: 'english-synonym-list.html',
    extraCss: [
      { file: 'news-voca.css', version: '20260926barun' },
      { file: 'redesign-article.css', version: '20261201blog1' },
    ],
    extraJs: [{ file: 'redesign-article.js', version: '20261225num2' }],
  },
  'english-opinions': {
    label: '오피니언',
    cssFile: 'page30_viewpost_opinions.css',
    cssVersion: '20260816a',
    jsFile: 'page30_viewpost_opinions.js',
    jsVersion: '20261201blog1',
    listHtml: 'english-opinions-list.html',
  },
  'calm-mind': {
    label: '마음 다스리는 글',
    cssFile: 'page30_viewpost_calm_mind.css',
    cssVersion: '20260828a',
    jsFile: 'page30_viewpost_calm_mind.js',
    jsVersion: '20260903d',
    listHtml: 'calm-mind-list.html',
    articleLayout: 'header-only',
  },
  'english-quotes': {
    label: '영어 명언',
    cssFile: 'page30_viewpost_english_quotes.css',
    cssVersion: '20261013a',
    jsFile: 'page30_viewpost_english_quotes.js',
    jsVersion: '20261201blog1',
    listHtml: 'english-quotes-list.html',
    articleLayout: 'header-only',
    extraCss: [{ file: 'redesign-article.css', version: '20261201blog1' }],
    extraJs: [{ file: 'redesign-article.js', version: '20261225num2' }],
  },
  'popular-voca': {
    label: '이럴 땐 영어로?',
    cssFile: 'page30_viewpost_v.css',
    cssVersion: '20260628',
    jsFile: 'page30_viewpost_v_easy.js',
    jsVersion: '20261201blog1',
    listHtml: 'popular-voca-list.html',
    articleLayout: 'header-only',
  },
  // WOTD 캐시: redesign-word.js ASSET_VER 과 반드시 동일 유지 (옛 ex3fix 로 되돌리면
  // 「어떤 느낌의 단어일까?」 옛 UI가 다시 뜸). 규칙: word-of-the-day-blog.mdc
  'word-of-the-day': {
    label: 'Word of the Day',
    cssFile: 'page30_viewpost_wordofday.css',
    cssVersion: '20261020pad1',
    jsFile: 'page30_viewpost_wordofday.js',
    jsVersion: '20261225nav1',
    listHtml: 'word-of-the-day-list.html',
    articleLayout: 'word-detail',
    extraCss: [
      { file: 'redesign-word.css', version: '20261201wotd6' },
      { file: 'site-masthead.css', version: '20261101endef3' },
      { file: 'board-comments.css', version: '20261130cmt1' },
      { file: 'site-footer.css', version: '20261112dark2' },
    ],
    extraJs: [
      { file: 'board-comments.js', version: '20261130cmt1' },
    ],
  },
  'photo-english': {
    label: '포토영어',
    cssFile: 'page30_viewpost_photo_english.css',
    cssVersion: '20260727r',
    jsFile: 'page30_viewpost_photo_english.js',
    jsVersion: '20261020rd24',
    listHtml: 'photo-english-list.html',
    extraCss: [{ file: 'photo-english.css', version: '20260727r' }],
    articleLayout: 'header-only',
  },
  'vocabulary-quiz': {
    label: '영어 단어 퀴즈',
    cssFile: 'vocabulary-quiz.css',
    cssVersion: '20261020quiz1',
    jsFile: 'vocabulary-quiz.js',
    jsVersion: '20261020quiz1',
    listHtml: 'vocabulary-quiz-list.html',
    pageKind: 'quiz',
  },
  'situational-english': {
    label: '상황 영어',
    cssFile: 'page30_viewpost_v.css',
    cssVersion: '20260628',
    jsFile: 'page30_viewpost_situational_english.js',
    jsVersion: '20260630d',
    listHtml: 'situational-english-list.html',
    extraCss: [{ file: 'page30_situational_english.css', version: '20260630d' }],
    articleLayout: 'header-only',
  },
  'pros-cons': {
    label: 'Pros & Cons',
    cssFile: 'page30_viewpost_v.css',
    cssVersion: '20260628',
    jsFile: 'page30_viewpost_pros_cons.js',
    jsVersion: '20260905b',
    listHtml: 'pros-cons-list.html',
    extraCss: [{ file: 'pros-cons.css', version: '20260905b' }],
    extraJs: [{ file: 'pros-cons-render.js', version: '20260905c' }],
    articleLayout: 'header-only',
  },
};

export function toIsoDateOnly(d = new Date()) {
  return d.toISOString().slice(0, 10);
}

function escapeHtml(text) {
  return String(text ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const BOARD_STATIC_MESSAGE_CLASS = {
  'english-quotes': 'post-message-body cm-blog',
  'calm-mind': 'post-message-body cm-blog',
};

function parseSeoDate(raw) {
  if (!raw) return null;
  const s = String(raw);
  const d = new Date(/^\d{4}-\d{2}-\d{2}$/.test(s) ? `${s}T00:00:00` : s);
  return Number.isNaN(d.getTime()) ? null : d;
}

function formatSeoDateOnly(dateVal) {
  const d = parseSeoDate(dateVal);
  if (!d) return '';
  const y = d.getFullYear();
  const m = ('0' + (d.getMonth() + 1)).slice(-2);
  const day = ('0' + d.getDate()).slice(-2);
  return `${y}.${m}.${day}`;
}

function sameSeoCalendarDay(a, b) {
  const da = parseSeoDate(a);
  const db = parseSeoDate(b);
  if (!da || !db) return false;
  return (
    da.getFullYear() === db.getFullYear() &&
    da.getMonth() === db.getMonth() &&
    da.getDate() === db.getDate()
  );
}

function formatStaticMetaDateTime(datePublished, dateModified) {
  if (!datePublished) return '-';
  const pubOnly = formatSeoDateOnly(datePublished);
  if (dateModified && pubOnly && !sameSeoCalendarDay(datePublished, dateModified)) {
    const modOnly = formatSeoDateOnly(dateModified);
    if (modOnly) return `${pubOnly} (updated ${modOnly})`;
  }
  const d = parseSeoDate(datePublished);
  if (!d) return String(datePublished);
  const y = d.getFullYear();
  const m = ('0' + (d.getMonth() + 1)).slice(-2);
  const day = ('0' + d.getDate()).slice(-2);
  const h = ('0' + d.getHours()).slice(-2);
  const min = ('0' + d.getMinutes()).slice(-2);
  return `${y}.${m}.${day}  ${h}:${min}`;
}

/** Pros & Cons JSON 메시지를 크롤러용 HTML로 변환 (TTS 버튼 제외) */
function prosConsMessageToStaticHtml(message) {
  const trimmed = String(message || '').trim();
  if (!trimmed) return '';
  if (trimmed.includes('pros-cons-wrap')) return trimmed;
  if (trimmed.charAt(0) !== '{') return `<pre class="pros-cons-raw">${escapeHtml(trimmed)}</pre>`;

  let data = null;
  try {
    data = JSON.parse(trimmed);
  } catch {
    const end = trimmed.lastIndexOf('}');
    if (end > 0) {
      try {
        data = JSON.parse(trimmed.slice(0, end + 1));
      } catch {
        return `<pre class="pros-cons-raw">${escapeHtml(trimmed)}</pre>`;
      }
    }
  }
  if (!data || data.type !== 'pros-cons') {
    return `<pre class="pros-cons-raw">${escapeHtml(trimmed)}</pre>`;
  }

  const itemHtml = (item, idx) => {
    const en = escapeHtml(String(item?.en || '').trim());
    const ko = escapeHtml(String(item?.ko || '').trim());
    return (
      `<div class="pros-cons-item">` +
      `<span class="pros-cons-num">${idx + 1}.</span>` +
      `<span class="pros-cons-en-line"><span class="pros-cons-en">${en}</span></span>` +
      (ko ? `<span class="pros-cons-ko">${ko}</span>` : '') +
      `</div>`
    );
  };
  const block = (title, list) =>
    `<div class="pros-cons-block${title === 'Cons' ? ' pros-cons-block--cons' : ''}">` +
    `<h3 class="pros-cons-heading">${title}</h3>` +
    (Array.isArray(list) && list.length
      ? list.map(itemHtml).join('')
      : '<div class="pros-cons-item"><em>항목 없음</em></div>') +
    `</div>`;

  const footer = data.footer
    ? `<p class="pros-cons-footer">${escapeHtml(String(data.footer)).replace(/\n/g, '<br>')}</p>`
    : '';

  return (
    `<div class="pros-cons-wrap">${block('Pros', data.pros)}${block('Cons', data.cons)}</div>${footer}`
  );
}

function staticMessageHtml(boardPath, message) {
  if (boardPath === 'pros-cons') return prosConsMessageToStaticHtml(message);
  return String(message || '').trim();
}

/** 크롤러용: slug SEO 페이지 main 안에 제목·메타·본문 HTML 인라인 */
export function buildStaticPostMainHtml(config, boardPath) {
  const message = staticMessageHtml(boardPath, config.message);
  const msgClass = BOARD_STATIC_MESSAGE_CLASS[boardPath] || 'post-message-body';
  const headingTag = boardPath === 'news-voca' || boardPath === 'ranking-news' ? 'h1' : 'h1';

  if (!message) {
    return `        <header id="post-header">
            <${headingTag} id="post-title"></${headingTag}>
            <p id="post-meta"></p>
        </header>
        <article id="post-content">
            <div id="post-message" class="${msgClass}"></div>
        </article>`;
  }

  const title = escapeHtml(config.title || '제목 없음');
  const datePublished = config.datePublished || toIsoDateOnly();
  const dateModified = config.dateModified || config.updatedAt || '';
  const dateTimeStr = formatStaticMetaDateTime(datePublished, dateModified);
  const meta = `<p id="post-meta"><time datetime="${escapeHtml(String(datePublished))}">${escapeHtml(dateTimeStr)}</time><span class="post-meta-sep" aria-hidden="true"> · </span><span class="post-meta-part">조회 <span class="post-meta-views-num">0</span></span><span class="post-meta-sep" aria-hidden="true"> · </span><span class="post-meta-part">추천수 <span class="post-meta-likes-num">0</span></span></p>`;

  return `        <header id="post-header">
            <${headingTag} id="post-title">${title}</${headingTag}>
            ${meta}
        </header>
        <article id="post-content">
            <div id="post-message" class="${msgClass}">${message}</div>
        </article>`;
}

export function buildArticleJsonLd({ title, slug, boardPath, metaDescription, datePublished, dateModified }) {
  const headline = String(title || '').replace(/^\[(AP|CNN|BBC)\]\s*/i, '').trim();
  const pageUrl = `${SITE_ORIGIN}/${boardPath}/${slug}/`;
  const published = datePublished || toIsoDateOnly();
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    description: metaDescription,
    author: { '@type': 'Organization', name: '시사영단어', alternateName: 'News English Lab' },
    publisher: { '@type': 'Organization', name: '시사영단어', alternateName: 'News English Lab', url: SITE_ORIGIN },
    datePublished: published,
    dateModified: dateModified || published,
    mainEntityOfPage: { '@type': 'WebPage', '@id': pageUrl },
    inLanguage: ['ko', 'en'],
  };
}

function buildSeoHead({ docTitle, title, slug, boardPath, metaDescription, pageUrl, jsonLd }) {
  return `    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${escapeHtml(docTitle)}</title>
    <meta name="description" content="${escapeHtml(metaDescription)}">
    <meta name="robots" content="index, follow">
    <meta name="author" content="시사영단어">
    <link rel="canonical" href="${escapeHtml(pageUrl)}">
    <meta property="og:type" content="article">
    <meta property="og:locale" content="ko_KR">
    <meta property="og:site_name" content="시사영단어">
    <meta property="og:title" content="${escapeHtml(title)}">
    <meta property="og:description" content="${escapeHtml(metaDescription)}">
    <meta property="og:url" content="${escapeHtml(pageUrl)}">
    <meta name="twitter:card" content="summary">
    <meta name="twitter:title" content="${escapeHtml(title)}">
    <meta name="twitter:description" content="${escapeHtml(metaDescription)}">
    <meta name="google-adsense-account" content="ca-pub-6108574897789788">
    <script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-6108574897789788" crossorigin="anonymous"></script>
    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>`;
}

function splitQuizMeanings(ko) {
  return String(ko || '')
    .split(/[,，、/;；·･・|]+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** pairs / trackWords → VOCAB_QUIZ_TRACK_WORDS */
export function toVocabQuizTrackWords(config) {
  if (Array.isArray(config.trackWords) && config.trackWords.length) {
    return config.trackWords.map((w) => ({
      en: Array.isArray(w.en) ? w.en : [String(w.en || '').trim()].filter(Boolean),
      ko: Array.isArray(w.ko) ? w.ko : splitQuizMeanings(w.ko),
    }));
  }
  const pairs = Array.isArray(config.pairs) ? config.pairs : [];
  return pairs
    .map((p) => ({
      en: [String(p.en || '').trim()].filter(Boolean),
      ko: splitQuizMeanings(p.ko),
    }))
    .filter((w) => w.en.length && w.ko.length);
}

function buildQuizSeoPageHtml(boardPath, board, config) {
  const { title, slug, metaDescription } = config;
  const pageUrl = `${SITE_ORIGIN}/${boardPath}/${slug}/`;
  const datePublished = config.datePublished || toIsoDateOnly();
  const docTitle = `${title} | ${board.label} · 시사영단어`;
  const jsonLd = buildArticleJsonLd({ title, slug, boardPath, metaDescription, datePublished });
  const head = buildSeoHead({ docTitle, title, slug, boardPath, metaDescription, pageUrl, jsonLd });
  const trackWords = toVocabQuizTrackWords(config);
  const TRACK_VER = '20261102track1';

  /* track UI only — 클릭 공개형/API 셸 SEO는 금지 */
  if (!trackWords.length) {
    throw new Error(
      `[vocabulary-quiz] SEO는 track 입력 퀴즈만 허용합니다. pairs 또는 trackWords 가 필요합니다: ${slug}`
    );
  }

  const yt = String(config.sourceUrl || config.youtube || '').trim();
  const eyebrow = escapeHtml(config.eyebrow || 'Vocabulary Quiz · News');
  const hintExtra = String(config.hint || '').trim();
  const hint = hintExtra
    ? `${escapeHtml(hintExtra)} 모바일: 입력 후 다음 칸으로 넘어가면 자동 채점. 전체 정답은 <b>정답 보기</b>. 뜻이 여러 개면 하나만 맞아도 O.`
    : '모바일: 입력 후 다음 칸으로 넘어가면 자동 채점. 전체 정답은 <b>정답 보기</b>. 뜻이 여러 개면 하나만 맞아도 O.';
  const ytBlock = yt
    ? `
        <p class="vq-youtube">
          <a class="vq-youtube-btn" href="${escapeHtml(yt)}" target="_blank" rel="noopener noreferrer">
            <svg class="vq-youtube-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
              <rect x="0.5" y="0.5" width="27" height="19" rx="5.5" fill="#fff" opacity="0.95"/>
              <path fill="#e11d1d" d="M11.2 5.4v9.2L19.2 10 11.2 5.4z"/>
            </svg>
            <span>${escapeHtml(config.sourceLabel || '유튜브 보기')}</span>
          </a>
        </p>`
    : '';
  const wordsJson = JSON.stringify(trackWords, null, 8).replace(/^/gm, '        ');

  return `<!DOCTYPE html>
<html lang="ko">
<head>
<!-- Google tag (gtag.js) -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-KWGQ5C5RD3"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-KWGQ5C5RD3');
</script>

${head}
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Do+Hyeon&family=Noto+Sans+KR:wght@400;500;700&family=IBM+Plex+Mono:wght@500&display=swap">
    <link rel="stylesheet" href="../../redesign-tokens.css?v=20261020quiz1">
    <link rel="stylesheet" href="../../site-masthead.css?v=20261201blog1">
    <link rel="stylesheet" href="../../nav-home-menu.css?v=20260815j">
    <link rel="stylesheet" href="../../vocabulary-quiz-track.css?v=${TRACK_VER}">
</head>
<body class="rd-quiz-track" data-nv-slug="${escapeHtml(slug)}" data-nv-board="${escapeHtml(boardPath)}">
    <nav id="navbar" class="navbar navbar-expand site-masthead" aria-label="주 메뉴"></nav>
    <main class="vq-track" id="vq-track">
      <header class="vq-header">
        <span class="vq-eyebrow">${eyebrow}</span>
        <h1 class="vq-title">${escapeHtml(title)}</h1>
        <p class="vq-sub">뜻을 입력한 뒤 키보드의 이동/완료를 누르거나, 아래 <b>정답 보기</b>를 탭하세요.</p>${ytBlock}
      </header>

      <div class="vq-bar">
        <div class="vq-seg" role="group" aria-label="퀴즈 방향">
          <button type="button" id="m-en" aria-pressed="true">영어 → 한글</button>
          <button type="button" id="m-ko" aria-pressed="false">한글 → 영어</button>
          <button type="button" id="m-mc" aria-pressed="false">객관식</button>
        </div>
        <div class="vq-score"><b id="sc">0</b> / <span id="tot">0</span> 정답</div>
      </div>
      <div class="vq-progress"><i id="prog"></i></div>

      <ol class="vq-list" id="list"></ol>

      <div class="vq-actions">
        <button type="button" class="vq-btn primary" id="checkAll">전체 채점</button>
        <button type="button" class="vq-btn" id="reveal">정답 보기</button>
        <button type="button" class="vq-btn" id="reset">다시 하기</button>
      </div>
      <p class="vq-hint">${hint}</p>
    </main>

    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="../../page30-api-config.js?v=20260721"></script>
    <script src="../../site-masthead.js?v=20261201blog1"></script>
    <script src="../../site-footer.js?v=20261112dark2"></script>
    <script src="../../nav-home-menu.js?v=20261112footer1"></script>
    <script>
      /* ko: 명사·동사 등 품사별 뜻을 모두 인정 (하나만 맞아도 O) */
      window.VOCAB_QUIZ_TRACK_WORDS =
${wordsJson};
    </script>
    <script src="../../vocabulary-quiz-track.js?v=${TRACK_VER}"></script>
</body>
</html>
`;
}

export function buildSeoPageHtml(boardPath, config) {
  const board = BOARD_SEO[boardPath];
  if (!board) throw new Error(`Unknown boardPath: ${boardPath}`);

  if (board.pageKind === 'quiz') {
    return buildQuizSeoPageHtml(boardPath, board, config);
  }

  const { title, slug, metaDescription } = config;
  const pageUrl = `${SITE_ORIGIN}/${boardPath}/${slug}/`;
  const datePublished = config.datePublished || toIsoDateOnly();
  const dateModified = config.dateModified || config.updatedAt || '';
  const docTitle = `${title} | ${board.label} · 시사영단어`;
  const jsonLd = buildArticleJsonLd({ title, slug, boardPath, metaDescription, datePublished, dateModified });
  const head = buildSeoHead({ docTitle, title, slug, boardPath, metaDescription, pageUrl, jsonLd });

  return `<!DOCTYPE html>
<html lang="ko">
<head>
${head}
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600&display=swap" rel="stylesheet">
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@400;500;600;700&display=swap" rel="stylesheet">
    <link rel="stylesheet" href="../../page30_viewpost.css?v=20260628">
    <link rel="stylesheet" href="../../${board.cssFile}?v=${board.cssVersion}">
${(board.extraCss || []).map((c) => `    <link rel="stylesheet" href="../../${c.file}?v=${c.version}">`).join('\n')}
    <link rel="stylesheet" href="../../title-text-sharp.css?v=20260610">
    <link rel="stylesheet" href="../../viewpost-like.css?v=20260906gray">
    <link rel="stylesheet" href="../../nav-home-menu.css?v=20260617">
    <link rel="stylesheet" href="../../redesign-tokens.css?v=20261020rd27">
    <link rel="stylesheet" href="../../site-masthead.css?v=20261201blog1">
    <link rel="stylesheet" href="../../redesign-article.css?v=${board.jsVersion}">
${(board.extraJs || []).some((j) => j.file === 'redesign-article.js') ? `    <link rel="preload" href="../../redesign-article.js?v=${(board.extraJs || []).find((j) => j.file === 'redesign-article.js').version}" as="script">` : ''}
    <style id="rd-fouc-guard">
      /* SEO 구형 본문이 redesign 전에 깜빡이지 않도록 (!important 금지: 키프레임 fallback이 무시됨) */
      body[data-nv-board]:not(.rd-ready) #post-container {
        visibility: hidden;
      }
      /* 구형 파란 Bootstrap navbar만 숨김 — 날씨·시계는 site-masthead와 동일 위치 */
      body[data-nv-board]:not(.rd-ready) .navbar.bg-primary:not(.site-masthead) {
        display: none !important;
      }
      /* QUICK REVIEW 배너 강제 숨김 */
      .rd-review { display: none !important; }
    </style>
    <script>
    (function () {
      var SEO_SKELETON =
        '<div class="vp-skeleton" aria-hidden="true" style="padding:20px 12px 40px;min-height:48vh;box-sizing:border-box">' +
        '<div style="height:28px;width:68%;max-width:380px;border-radius:8px;background:#e8edf2;margin:0 auto 16px"></div>' +
        '<div style="height:12px;width:40%;max-width:160px;border-radius:6px;background:#eef2f6;margin:0 auto 28px"></div>' +
        '<div style="height:11px;width:92%;max-width:720px;border-radius:6px;background:#eef2f6;margin:0 auto 10px"></div>' +
        '<div style="height:11px;width:88%;max-width:720px;border-radius:6px;background:#eef2f6;margin:0 auto 10px"></div>' +
        '<div style="height:11px;width:84%;max-width:720px;border-radius:6px;background:#eef2f6;margin:0 auto"></div>' +
        '</div>';
      function stripSeoToSkeleton() {
        var el = document.getElementById('post-container');
        if (!el) return;
        if (el.querySelector('.rd-word-page, .rd-article-layout, .rd-article-head')) return;
        if (el.querySelector('.wotd-word, #post-title, #post-message')) {
          el.innerHTML = SEO_SKELETON;
        }
      }
      function whenBody(fn) {
        if (document.body) fn();
        else document.addEventListener('DOMContentLoaded', fn, { once: true });
      }
      /* 구형 SEO 텍스트 디자인이 절대 먼저 보이지 않게 즉시 스켈레톤으로 교체 */
      whenBody(stripSeoToSkeleton);
      /* redesign 실패 안전망 — 구형 본문 노출 없이 스켈레톤만 공개 */
      setTimeout(function () {
        if (document.documentElement.classList.contains('rd-ready')) return;
        stripSeoToSkeleton();
        document.documentElement.classList.add('rd-ready');
        if (document.body) document.body.classList.add('rd-ready');
      }, 4500);
    })();
    </script>
    <noscript><style>body[data-nv-board] #post-container{visibility:visible!important}</style></noscript>
</head>
<body class="${board.articleLayout === 'header-only' ? 'rd-article rd-article--header-only' : ''}" data-nv-slug="${escapeHtml(slug)}" data-nv-board="${escapeHtml(boardPath)}">
    <nav id="navbar" class="navbar navbar-expand site-masthead" aria-label="주 메뉴"></nav>
    <main id="post-container" role="main">
${buildStaticPostMainHtml(config, boardPath)}
    </main>
    <script src="../../page30-api-config.js"></script>
    <script src="../../viewpost-seo.js?v=20261111date1"></script>
    <script src="../../viewpost-meta.js?v=20261202date2"></script>
    <script src="../../viewpost-like.js?v=20261115engage1"></script>
    <script src="../../viewpost-rd-ready.js?v=20261020rd24"></script>
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js"></script>
    <script src="../../site-masthead.js?v=20261201blog1"></script>
    <script src="../../site-footer.js?v=20261112dark2"></script>
    <script src="../../nav-home-menu.js?v=20261112footer1"></script>
${(board.extraJs || []).map((j) => `    <script src="../../${j.file}?v=${j.version}"></script>`).join('\n')}
    <script src="../../${board.jsFile}?v=${board.jsVersion}"></script>
</body>
</html>
`;
}

export function writeSeoPage(boardPath, config) {
  const slug = config.slug;
  if (!slug) return null;
  const dir = path.join(FRONTEND_ROOT, boardPath, slug);
  fs.mkdirSync(dir, { recursive: true });
  const filePath = path.join(dir, 'index.html');
  fs.writeFileSync(filePath, buildSeoPageHtml(boardPath, config), 'utf8');
  return filePath;
}

const BOARD_HTML = {
  'news-voca': 'news-voca.html',
  'cooking-voca': 'cooking-voca.html',
  'culture-voca': 'culture-voca.html',
  'defense-news': 'defense-news.html',
  'economy-news': 'economy-news.html',
  'travel-news': 'travel-news.html',
  'sports-news': 'sports-news.html',
  'us-news': 'us-news.html',
  'weather-news': 'weather-news.html',
  'retail-news': 'retail-news.html',
  'literature-news': 'literature-news.html',
  'health-news': 'health-news.html',
  'politics-news': 'politics-news.html',
  'industry-news': 'industry-news.html',
  'ai-news': 'ai-news.html',
  'incident-news': 'incident-news.html',
  'ukraine-news': 'ukraine-news.html',
  'korea-news': 'korea-news.html',
  'shorts-bg-image': 'shorts-bg-image.html',
  'ranking-news': 'ranking-news.html',
  'english-synonym': 'english-synonym.html',
  'english-opinions': 'english-opinions.html',
  'calm-mind': 'calm-mind.html',
  'english-quotes': 'english-quotes.html',
  'popular-voca': 'popular-voca.html',
  'situational-english': 'situational-english.html',
  'pros-cons': 'pros-cons.html',
  'word-of-the-day': 'word-of-the-day.html',
  'photo-english': 'photo-english.html',
  'vocabulary-quiz': 'vocabulary-quiz.html',
};

/** API 경로 → sitemap boardPath (slug 있는 글만 수집) */
export const BOARD_API_ENDPOINTS = [
  { apiPath: '/guestbook', boardPath: 'news-voca', label: '뉴스 어휘' },
  { apiPath: '/wordofday', boardPath: 'word-of-the-day', label: '오늘의 단어장' },
  { apiPath: '/photo-english', boardPath: 'photo-english', label: '사진 영어' },
  { apiPath: '/ranking-news', boardPath: 'ranking-news', label: '랭킹 뉴스' },
  { apiPath: '/cooking-voca', boardPath: 'cooking-voca', label: '요리 어휘' },
  { apiPath: '/culture-voca', boardPath: 'culture-voca', label: '컬쳐 어휘' },
  { apiPath: '/defense-news', boardPath: 'defense-news', label: '국방뉴스' },
  { apiPath: '/economy-news', boardPath: 'economy-news', label: '경제뉴스' },
  { apiPath: '/travel-news', boardPath: 'travel-news', label: '여행뉴스' },
  { apiPath: '/sports-news', boardPath: 'sports-news', label: '스포츠뉴스' },
  { apiPath: '/us-news', boardPath: 'us-news', label: '미국뉴스' },
  { apiPath: '/weather-news', boardPath: 'weather-news', label: '날씨환경뉴스' },
  { apiPath: '/retail-news', boardPath: 'retail-news', label: '유통뉴스' },
  { apiPath: '/literature-news', boardPath: 'literature-news', label: '문학뉴스' },
  { apiPath: '/health-news', boardPath: 'health-news', label: '건강 뉴스' },
  { apiPath: '/politics-news', boardPath: 'politics-news', label: '정치뉴스' },
  { apiPath: '/industry-news', boardPath: 'industry-news', label: '산업뉴스' },
  { apiPath: '/ai-news', boardPath: 'ai-news', label: '인공지능뉴스' },
  { apiPath: '/incident-news', boardPath: 'incident-news', label: '사건사고뉴스' },
  { apiPath: '/ukraine-news', boardPath: 'ukraine-news', label: '우크라이나러시아뉴스' },
  { apiPath: '/korea-news', boardPath: 'korea-news', label: '한국뉴스' },
  { apiPath: '/shorts-bg-image', boardPath: 'shorts-bg-image', label: '신문읽는 이미지' },
  { apiPath: '/vocabulary', boardPath: 'english-synonym', label: '유의어' },
  { apiPath: '/opinions', boardPath: 'english-opinions', label: '오피니언' },
  { apiPath: '/calm-mind', boardPath: 'calm-mind', label: '마음 다스리는 글' },
  { apiPath: '/english-quotes', boardPath: 'english-quotes', label: '영어 명언' },
  { apiPath: '/easy-voca', boardPath: 'popular-voca', label: '이럴 땐 영어로?' },
  { apiPath: '/situational-english', boardPath: 'situational-english', label: '상황별 영어' },
  { apiPath: '/pros-cons', boardPath: 'pros-cons', label: '장단점' },
  { apiPath: '/vocabulary-quiz', boardPath: 'vocabulary-quiz', label: '영어 단어 퀴즈' },
];

/** slug별 고유 canonical이 있는 정적 SEO 경로 (/board/slug/) */
const BOARD_SITEMAP_PATH = new Set([
  'news-voca',
  'cooking-voca',
  'culture-voca',
  'defense-news',
  'economy-news',
  'travel-news',
  'sports-news',
  'us-news',
  'weather-news',
  'retail-news',
  'literature-news',
  'health-news',
  'politics-news',
  'industry-news',
  'ai-news',
  'incident-news',
  'ukraine-news',
  'korea-news',
  'shorts-bg-image',
  'ranking-news',
  'english-synonym',
  'english-opinions',
  'calm-mind',
  'english-quotes',
  'popular-voca',
  'situational-english',
  'pros-cons',
  'word-of-the-day',
  'photo-english',
  'vocabulary-quiz',
]);

export function sitemapUrlForSlug(boardPath, slug) {
  if (BOARD_SITEMAP_PATH.has(boardPath)) {
    return `${SITE_ORIGIN}/${boardPath}/${encodeURIComponent(slug)}/`;
  }
  const html = BOARD_HTML[boardPath] || `${boardPath}.html`;
  return `${SITE_ORIGIN}/${html}?slug=${encodeURIComponent(slug)}`;
}

const SITEMAP_STATIC_URLS = [
  { loc: `${SITE_ORIGIN}/`, priority: '1.0' },
  { loc: `${SITE_ORIGIN}/index.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/news-voca-list.html`, priority: '0.9' },
  { loc: `${SITE_ORIGIN}/culture-voca-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/defense-news-list.html`, priority: '0.9' },
  { loc: `${SITE_ORIGIN}/economy-news-list.html`, priority: '0.9' },
  { loc: `${SITE_ORIGIN}/sports-news-list.html`, priority: '0.9' },
  { loc: `${SITE_ORIGIN}/us-news-list.html`, priority: '0.9' },
  { loc: `${SITE_ORIGIN}/industry-news-list.html`, priority: '0.9' },
  { loc: `${SITE_ORIGIN}/travel-news-list.html`, priority: '0.9' },
  { loc: `${SITE_ORIGIN}/cooking-voca-list.html`, priority: '0.8' },
  /* 빈·얇은 보드 목록 제외: retail/ukraine/ranking + empty news cats */
  { loc: `${SITE_ORIGIN}/korea-news-list.html`, priority: '0.9' },
  { loc: `${SITE_ORIGIN}/shorts-bg-image-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/english-synonym-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/english-opinions-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/calm-mind-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/english-quotes-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/popular-voca-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/situational-english-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/pros-cons-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/word-of-the-day-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/photo-english-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/vocabulary-quiz-list.html`, priority: '0.8' },
  { loc: `${SITE_ORIGIN}/about.html`, priority: '0.6' },
  { loc: `${SITE_ORIGIN}/privacy.html`, priority: '0.5' },
  { loc: `${SITE_ORIGIN}/terms.html`, priority: '0.5' },
];

function entryLastmod(entry) {
  if (entry?.date) {
    const d = new Date(entry.date);
    if (!Number.isNaN(d.getTime())) return d.toISOString().slice(0, 10);
  }
  return toIsoDateOnly();
}

function readExistingSitemapUrls() {
  const sitemapPath = path.join(FRONTEND_ROOT, 'sitemap.xml');
  if (!fs.existsSync(sitemapPath)) return [];

  const raw = fs.readFileSync(sitemapPath, 'utf8');
  const re = /<loc>([^<]+)<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g;
  const existing = [];
  let m;
  while ((m = re.exec(raw)) !== null) {
    existing.push({ loc: m[1], lastmod: m[2] });
  }
  return existing;
}

function buildSitemapUrlMap({ slugEntries = [], preserveExisting = true } = {}) {
  const entries = Array.isArray(slugEntries) ? slugEntries : [slugEntries];
  const byLoc = new Map();

  for (const u of SITEMAP_STATIC_URLS) {
    byLoc.set(u.loc, { loc: u.loc, lastmod: toIsoDateOnly(), priority: u.priority });
  }
  if (preserveExisting) {
    for (const e of readExistingSitemapUrls()) {
      if (!byLoc.has(e.loc)) byLoc.set(e.loc, { ...e, priority: e.priority || '0.7' });
    }
  }
  for (const e of entries) {
    if (!e?.slug) continue;
    const loc = sitemapUrlForSlug(e.boardPath || 'news-voca', e.slug);
    byLoc.set(loc, {
      loc,
      lastmod: e.lastmod || toIsoDateOnly(),
      priority: e.priority || '0.8',
    });
  }

  return byLoc;
}

function writeSitemapFile(byLoc) {
  const sitemapPath = path.join(FRONTEND_ROOT, 'sitemap.xml');
  const urls = [...byLoc.values()].sort((a, b) => a.loc.localeCompare(b.loc));
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>${u.priority ? `\n    <priority>${u.priority}</priority>` : ''}
  </url>`
  )
  .join('\n')}
</urlset>
`;
  fs.writeFileSync(sitemapPath, xml, 'utf8');
  return { sitemapPath, urlCount: urls.length };
}

export async function fetchAllSlugEntries(apiBase) {
  const slugEntries = [];
  const counts = {};

  for (const { apiPath, boardPath, label } of BOARD_API_ENDPOINTS) {
    const res = await fetch(`${apiBase}${apiPath}`, {
      headers: { Accept: 'application/json' },
      signal: AbortSignal.timeout(120000),
    });
    const ct = res.headers.get('content-type') || '';
    const text = await res.text();
    if (!ct.includes('application/json')) {
      throw new Error(`${apiPath}: JSON이 아닌 응답 (HTTP ${res.status})`);
    }
    const data = JSON.parse(text);
    if (!res.ok) {
      throw new Error(`${apiPath}: ${data.error || `HTTP ${res.status}`}`);
    }

    const entries = Array.isArray(data.entries) ? data.entries : [];
    const withSlug = entries.filter((e) => String(e.slug || '').trim());
    counts[label] = withSlug.length;

    for (const entry of withSlug) {
      slugEntries.push({
        boardPath,
        slug: String(entry.slug).trim(),
        lastmod: entryLastmod(entry),
      });
    }
  }

  return { slugEntries, counts };
}

/** API에서 slug 있는 글 전체를 읽어 sitemap.xml을 처음부터 재생성 */
export async function rebuildSitemapFromApi(apiBase) {
  const { slugEntries, counts } = await fetchAllSlugEntries(apiBase);
  const byLoc = buildSitemapUrlMap({ slugEntries, preserveExisting: false });
  const { sitemapPath, urlCount } = writeSitemapFile(byLoc);
  return { sitemapPath, urlCount, slugCount: slugEntries.length, counts };
}

export function updateSitemap(slugEntries) {
  const byLoc = buildSitemapUrlMap({ slugEntries, preserveExisting: true });
  const { sitemapPath } = writeSitemapFile(byLoc);
  return sitemapPath;
}

export function applySeoAfterUpload(boardPath, config) {
  if (!config.slug || !config.metaDescription) return null;
  const datePublished = config.datePublished || toIsoDateOnly();
  const dateModified = config.dateModified || config.updatedAt || '';
  const seoPath = BOARD_SEO[boardPath]
    ? writeSeoPage(boardPath, {
        title: config.title,
        slug: config.slug,
        metaDescription: config.metaDescription,
        datePublished,
        dateModified,
        updatedAt: dateModified,
        message: config.message,
        pairs: config.pairs,
        trackWords: config.trackWords,
        sourceUrl: config.sourceUrl || config.youtube || '',
        sourceLabel: config.sourceLabel || '',
        youtube: config.youtube || '',
        eyebrow: config.eyebrow || '',
        hint: config.hint || '',
      })
    : null;
  const sitemapPath = updateSitemap({
    boardPath,
    slug: config.slug,
    lastmod: dateModified || datePublished,
  });
  return { sitemapPath, seoPath, url: sitemapUrlForSlug(boardPath, config.slug) };
}

