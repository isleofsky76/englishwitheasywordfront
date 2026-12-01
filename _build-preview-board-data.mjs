/**
 * Builds preview-board-real-data.js from live site folders / index / masthead.
 * Run: node _build-preview-board-data.mjs
 */
import fs from 'fs';
import path from 'path';

const root = 'c:/langchain';

function titleFromHtml(html, fallback) {
  const m = html.match(/<title>([^<]+)<\/title>/i);
  if (!m) return fallback;
  return m[1].replace(/\s*[|｜].*$/u, '').replace(/\s*-\s*시사영단어.*$/u, '').trim();
}

function cleanTitle(t, fallback) {
  const s = String(t || '')
    .replace(/\s*[|｜].*$/u, '')
    .replace(/\s*영어\s*단어\s*퀴즈\s*$/u, '')
    .trim();
  return s || fallback;
}

function isLemmaSlug(slug) {
  if (/(wsj|cnn|guardian|percent|election|stock|drone|ukraine|zelensky|kim-jong|visa|wildfire|golf|spreadsheet|diaries|engine-growth)/i.test(slug)) return false;
  if (/\d{3}/.test(slug)) return false;
  if (slug.split('-').length > 2) return false;
  return true;
}

function toPageHref(href) {
  const h = String(href || '').trim();
  if (!h) return '#';
  if (/\/$/.test(h) && !/#/.test(h)) return h + 'index.html';
  return h;
}

function item(title, cat, href) {
  return { title, cat, date: '', href: toPageHref(href), views: '', likes: '', neu: false };
}

function titlesFromDir(dirRel) {
  const dir = path.join(root, dirRel);
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const name of fs.readdirSync(dir).sort()) {
    const p = path.join(dir, name, 'index.html');
    if (!fs.existsSync(p)) continue;
    const html = fs.readFileSync(p, 'utf8');
    const href = `${dirRel.replace(/\\/g, '/')}/${name}/`;
    out.push({ slug: name, title: cleanTitle(titleFromHtml(html, name), name), href });
  }
  return out;
}

function fromDir(dirRel, cat) {
  return titlesFromDir(dirRel).map((x) => item(x.title, cat, x.href));
}

/* —— 시사 영단어 (masthead children) —— */
const NEWS_DIRS = [
  ['news-voca', '국제'],
  ['korea-news', '한국'],
  ['defense-news', '국방'],
  ['economy-news', '경제'],
  ['travel-news', '여행'],
  ['sports-news', '스포츠'],
  ['us-news', '미국'],
  ['industry-news', '산업'],
  ['culture-voca', '컬쳐'],
  ['health-news', '건강'],
];

const newsItems = NEWS_DIRS.flatMap(([dir, cat]) => fromDir(dir, cat));

/* —— 단어 다지기: 오늘의 단어 / 연관단어 / 문장 —— */
const wotd = titlesFromDir('word-of-the-day')
  .filter((x) => isLemmaSlug(x.slug))
  .map((x) => item(x.slug, '오늘의 단어', x.href));
const synonyms = fromDir('english-synonym', '연관단어');

const onesentenceSrc = fs.readFileSync(path.join(root, 'one-sentence-data.js'), 'utf8');
const sentenceSeen = new Set();
const sentences = [];
for (const m of onesentenceSrc.matchAll(/"word"\s*:\s*"([^"]+)"/g)) {
  if (sentenceSeen.has(m[1])) continue;
  sentenceSeen.add(m[1]);
  sentences.push(item(m[1], '문장', `one-sentence.html#${encodeURIComponent(m[1])}`));
}

/* —— 표현 익히기 —— */
const popular = fromDir('popular-voca', '이럴 땐 영어로?');
const situational = fromDir('situational-english', '상황');
const prosCons = fromDir('pros-cons', 'Pros & Cons');
const photo = fromDir('photo-english', '포토');

const daily = [
  item('말이 쉽지', '생활 영어 한 줄', 'daily-english.html?q=Easier%20said%20than%20done.'),
  item('내 말이 그 말이야', '생활 영어 한 줄', 'daily-english.html?q=That%27s%20what%20I%27m%20saying!'),
  item('그럴 줄 알았어', '생활 영어 한 줄', 'daily-english.html?q=I%20knew%20it.'),
  item('너무 무리하지 마', '생활 영어 한 줄', 'daily-english.html?q=Don%27t%20push%20yourself%20too%20hard.'),
  item('별말씀을요', '생활 영어 한 줄', 'daily-english.html?q=You%27re%20welcome.'),
];
const writing = [item('영작', '영작', 'english-writing.html')];

/* —— 수험 / 퀴즈 / 용어집 —— */
const exam = [
  item('초등', '초등', 'exam-words.html#elem'),
  item('중등', '중등', 'exam-words.html#middle'),
  item('고등', '고등', 'exam-words.html#high'),
  item('랜덤', '랜덤', 'exam-words.html#all'),
];
const quiz = fromDir('vocabulary-quiz', '시사 어휘 퀴즈').map((x) =>
  item(x.title.replace(/\s*시사\s*어휘\s*퀴즈\s*$/u, ' 시사 어휘 퀴즈').trim(), x.cat, x.href)
);

const glossHtml = fs.readFileSync(path.join(root, 'home-glossary.html'), 'utf8');
const glossWords = [...glossHtml.matchAll(/href="\/word-of-the-day\/([^"/]+)\/"[^>]*>([^<]+)</g)].map((m) =>
  item(m[2].trim(), '단어 뜻', `word-of-the-day/${m[1]}/`)
);
const glossary = [
  item('용어집 A–Z', '용어집', 'home-glossary.html'),
  item('검색', '용어집', 'home-glossary.html#rd-gloss-search'),
  ...glossWords,
];

/* —— 천천히 읽을거리 —— */
const read = [
  ...fromDir('shorts-bg-image', '신문읽는 이미지'),
  ...fromDir('english-opinions', '오피니언'),
  ...fromDir('calm-mind', '마음글'),
  ...fromDir('english-quotes', '영어 명언'),
];

/* —— 학습 경로 (홈 카드) —— */
const paths = [
  item('시사 영단어', '경로', 'news-voca-list.html'),
  item('단어 다지기', '경로', 'word-of-the-day-list.html'),
  item('표현 익히기', '경로', 'popular-voca-list.html'),
  item('수험 영단어', '경로', 'exam-words.html'),
  item('시사 어휘 퀴즈', '경로', 'vocabulary-quiz-list.html'),
  item('단어 한눈에 보기', '경로', 'home-glossary.html'),
];

const boardData = {
  newsvoc: {
    title: '시사 영단어',
    moreHref: 'news-voca-list.html',
    cats: NEWS_DIRS.map((x) => x[1]),
    items: newsItems,
  },
  vocabbuild: {
    title: '단어장',
    moreHref: 'word-of-the-day-list.html?api=prod',
    cats: ['오늘의 단어', '연관단어', '문장'],
    items: [...wotd, ...synonyms, ...sentences],
  },
  phrase: {
    title: '표현',
    moreHref: 'popular-voca-list.html',
    cats: ['이럴 땐 영어로?', '생활 영어 한 줄', '영작', '상황', 'Pros & Cons', '포토'],
    items: [...popular, ...daily, ...writing, ...situational, ...prosCons, ...photo],
  },
  exam: {
    title: '수험영어',
    moreHref: 'exam-words.html',
    cats: ['초등', '중등', '고등', '랜덤'],
    items: exam,
  },
  quiz: {
    title: '퀴즈',
    moreHref: 'vocabulary-quiz-list.html',
    cats: ['시사 어휘 퀴즈'],
    items: quiz,
  },
  glossary: {
    title: '용어집',
    moreHref: 'home-glossary.html',
    cats: ['용어집', '단어 뜻'],
    items: glossary,
  },
  read: {
    title: '천천히 읽을거리',
    moreHref: 'english-opinions-list.html',
    cats: ['신문읽는 이미지', '오피니언', '마음글', '영어 명언'],
    items: read,
  },
  paths: {
    title: '학습 경로',
    moreHref: 'index.html#panel=paths',
    cats: ['경로'],
    items: paths,
  },
};

const js = `/* auto-generated from live folders — node _build-preview-board-data.mjs */\nwindow.PREVIEW_BOARD_DATA = ${JSON.stringify(boardData, null, 2)};\nwindow.PREVIEW_TOC = ${JSON.stringify([
  { id: 'home', label: '홈' },
  { id: 'newsvoc', label: '시사 영단어' },
  { id: 'vocabbuild', label: '단어장' },
  { id: 'phrase', label: '표현' },
  { id: 'exam', label: '수험영어' },
  { id: 'quiz', label: '퀴즈' },
  { id: 'glossary', label: '용어집' },
  { id: 'read', label: '천천히 읽을거리' },
  { id: 'paths', label: '학습 경로' },
], null, 2)};\n`;

fs.writeFileSync(path.join(root, 'preview-board-real-data.js'), js);

const homeJs =
  `/* auto-generated from live folders — node _build-preview-board-data.mjs */\n` +
  `window.HOME_BOARD_DATA = ${JSON.stringify(boardData, null, 2)};\n` +
  `window.HOME_BOARD_TOC = ${JSON.stringify([
    { id: 'home', label: '홈' },
    { id: 'newsvoc', label: '시사 영단어' },
    { id: 'vocabbuild', label: '단어장' },
    { id: 'phrase', label: '표현' },
    { id: 'exam', label: '수험영어' },
    { id: 'quiz', label: '퀴즈' },
    { id: 'glossary', label: '용어집' },
    { id: 'read', label: '천천히 읽을거리' },
    { id: 'paths', label: '학습 경로' },
  ], null, 2)};\n`;
fs.writeFileSync(path.join(root, 'home-board-data.js'), homeJs);

const counts = Object.fromEntries(Object.entries(boardData).map(([k, v]) => [k, v.items.length]));
console.log(counts);
