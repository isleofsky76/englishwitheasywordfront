/**
 * 이코노미스트 2027 재정 불안 — 블로그 양식 업로드
 * node scripts/seed-economy-news-fiscal-angst-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'fiscal-angst-deficit-bond-yields-catalysts-price-in-related-words';
const PASSWORD = `seed_economy_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-11-18';
const YOUTUBE = 'https://youtube.com/shorts/F-i5JVZmZhY';
const TITLE = '2027년, 국가부채가 금융시장의 뇌관이 될까?';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>영국 경제주간지 이코노미스트(The Economist)는 2027년 세계 경제 전망에서 주요 선진국의 재정 불안(fiscal angst)이 본격적으로 금융시장에 영향을 미칠 가능성이 있다고 전망했습니다.</p>
<p>국제통화기금(IMF)의 추산에 따르면 2026년 국내총생산(GDP) 대비 재정적자(budget deficit) 비율은 미국 8.5%, 프랑스 5.4%, 독일 4.3%, 영국 3.8%에 달합니다.</p>
<p>2027년 프랑스 대통령 선거와 2028년 미국 대선을 앞둔 선거운동이 재정 불안을 증폭시키는 촉매제(catalysts)가 될 수 있습니다.</p>
<p>부채를 안정화하려면 미국은 GDP의 5%가 넘는 증세나 지출 삭감이 필요하지만, 2027년 프랑스 대선과 미국 2028년 대선 레이스가 본격화되면서 정치인들은 오히려 선심성 감세와 지출 공약만 쏟아낼 전망입니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.economist.com/the-world-ahead/2026/11/18/fiscal-angst-will-get-real-in-2027" target="_blank" rel="noopener noreferrer">The Economist, "Fiscal angst will get real in 2027" (2026년 11월 18일)</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>fiscal angst — 재정 불안</li>
  <li>budget deficit — 재정적자</li>
  <li>government debt — 국가부채</li>
  <li>bond yields — 국채금리</li>
  <li>once-frugal — 한때 절약하던, 재정에 신중했던</li>
  <li>catalysts — 촉매제</li>
  <li>spending splurges — 대규모 재정지출, 씀씀이 확대</li>
  <li>spread — (금리) 스프레드, 금리 차이</li>
  <li>risk-compensation — 위험 보상</li>
  <li>price in — (위험을) 가격에 반영하다</li>
</ol>
<p class="blog-yt-simple"><a href="${YOUTUBE}" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
</article>`;
}

function upsertFeed(entry) {
  const feedPath = path.join(FRONTEND_ROOT, 'economy-news', 'feed.json');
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
      'The Economist: 2027년 재정 불안이 시장에 본격 반영될 수 있다. fiscal angst, budget deficit, bond yields, price in 등 표현을 함께 봅니다.',
  };

  console.log('경제뉴스 블로그 양식 업로드...', API_BASE);
  console.log('  password:', PASSWORD);

  try {
    const delRes = await fetch(`${API_BASE}/economy-news/delete-by-slug`, {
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
    const res = await fetch(`${API_BASE}/economy-news`, {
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

  const seo = applySeoAfterUpload('economy-news', {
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
  console.log(`상세: https://englisheasystudy.com/economy-news/${SLUG}/`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
