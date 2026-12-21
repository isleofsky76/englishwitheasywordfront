/**
 * WSJ 트럼프 우크라이나 종전 구상 — 국제(news-voca) 블로그 양식 업로드
 * node scripts/seed-news-voca-gambit-percolate-huddle-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'gambit-percolate-huddle-related-words';
const PASSWORD = `seed_news_voca_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-21';
const YOUTUBE = 'https://youtube.com/shorts/5Mn9IWOV2Hw';
const TITLE = '트럼프의 평화 구상에 푸틴은 웃고, 유럽은 불안해하는 이유';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>우크라이나 전쟁을 끝내기 위한 미국의 새로운 평화 구상이 오히려 유럽 동맹국들을 불안하게 만들고 있습니다.</p>
<p>트럼프 대통령의 사위인 재러드 쿠슈너는 러시아의 푸틴 대통령에게 유럽의 안보 체제를 함께 재검토하자는 승부수(gambit)를 던졌습니다.</p>
<p>푸틴은 이를 반겼지만, 유럽은 러시아가 자국의 안보 문제에까지 영향력을 행사할 수 있다는 점을 우려하고 있습니다.</p>
<p>이러한 정치적 불신은 정부 기관으로까지 서서히 퍼지고(percolate) 있습니다. 일부 유럽 정보기관은 미국과의 정보 공유에도 신중해졌다고 합니다.</p>
<p>결국 유럽 당국자들은 한자리에 모여 논의한(huddle) 뒤, 유럽 안보 체제를 개편하기에 앞서 평화협정부터 체결해야 한다는 입장을 미국 측에 전달했습니다.</p>
<p>오랜 동맹 관계를 유지해 온 미국과 유럽 사이에서 이제는 서로를 얼마나 신뢰할 수 있는지가 중요한 문제가 되고 있습니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.wsj.com/world/europe/putin-loves-trumps-latest-peace-gambit-8b63caa4" target="_blank" rel="noopener noreferrer">The Wall Street Journal, "Putin Loves Trump’s Latest Peace Gambit—and Europe Is Spooked"</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>gambit — 수[말/행동], 승부수</li>
  <li>peace gambit — 평화 협상을 위한 승부수</li>
  <li>be spooked — 겁을 먹다, 불안해하다</li>
  <li>percolate — 서서히 퍼지다, 스며들다</li>
  <li>distrust — 불신</li>
  <li>longtime ally — 오랜 동맹국</li>
  <li>bureaucracy — 관료 조직, 관료 체제</li>
  <li>huddle — 옹기종기 모이다, 모여서 의논하다</li>
  <li>cross a red line — 넘지 말아야 할 선을 넘다</li>
  <li>peace deal — 평화협정</li>
  <li>come first — 우선하다</li>
</ol>
<p class="blog-yt-simple"><a href="${YOUTUBE}" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
</article>`;
}

function upsertFeed(entry) {
  const feedPath = path.join(FRONTEND_ROOT, 'news-voca', 'feed.json');
  let feed = { entries: [] };
  try {
    feed = JSON.parse(fs.readFileSync(feedPath, 'utf8'));
    if (!Array.isArray(feed.entries)) feed.entries = [];
  } catch (_) {
    feed = { entries: [] };
  }
  feed.entries = feed.entries.filter((e) => e && e.slug !== entry.slug);
  feed.entries.push(entry);
  fs.mkdirSync(path.dirname(feedPath), { recursive: true });
  fs.writeFileSync(feedPath, JSON.stringify(feed, null, 2), 'utf8');
  console.log('  feed:', feedPath);
}

async function main() {
  const message = buildBlogMessage();
  const post = {
    title: TITLE,
    message,
    nickname: 'admin',
    password: PASSWORD,
    isSecret: false,
    slug: SLUG,
    metaDescription:
      'The Wall Street Journal: 트럼프의 평화 구상에 푸틴은 웃고, 유럽은 불안해하는 이유. gambit, percolate, huddle 등 표현을 함께 봅니다.',
  };

  console.log('국제(news-voca) 블로그 양식 업로드...', API_BASE);
  console.log('  password:', PASSWORD);

  try {
    const delRes = await fetch(`${API_BASE}/guestbook/delete-by-slug`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ slug: SLUG, password: PASSWORD }),
      signal: AbortSignal.timeout(60000),
    });
    console.log('  delete-by-slug:', delRes.status, (await delRes.text()).slice(0, 180));
  } catch (e) {
    console.warn('  delete skip:', e.message);
  }

  try {
    const res = await fetch(`${API_BASE}/guestbook`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(post),
      signal: AbortSignal.timeout(180000),
    });
    console.log('  POST:', res.status, (await res.text()).slice(0, 240));
    if (!res.ok) throw new Error(`POST failed ${res.status}`);
  } catch (e) {
    console.error('  API upload error:', e.message);
    process.exitCode = 1;
    return;
  }

  const seo = applySeoAfterUpload('news-voca', {
    title: post.title,
    slug: SLUG,
    metaDescription: post.metaDescription,
    datePublished: DATE,
    message,
    youtube: YOUTUBE,
  });
  if (seo) {
    console.log('  SEO:', seo.seoPath);
    console.log('  URL:', seo.url);
  }

  upsertFeed({
    _id: `static-${SLUG}`,
    title: post.title,
    message,
    slug: SLUG,
    metaDescription: post.metaDescription,
    date: new Date(DATE).toISOString(),
    views: 0,
    likes: 0,
    nickname: 'admin',
    isSecret: false,
  });

  console.log('완료.');
  console.log(`상세: https://englisheasystudy.com/news-voca/${SLUG}/`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
