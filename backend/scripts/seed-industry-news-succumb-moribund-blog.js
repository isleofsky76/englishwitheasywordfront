/**
 * WSJ 토이저러스 부활 — 산업뉴스 블로그 양식 업로드 (경제면 오배정에서 이동)
 * node scripts/seed-industry-news-succumb-moribund-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'succumb-moribund-collectible-related-words';
const PASSWORD = `seed_industry_news_${SLUG.slice(0, 48)}`;
const ECONOMY_PASSWORD = `seed_economy_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-20';
const YOUTUBE = 'https://youtube.com/shorts/fAwi8ysjW80';
const TITLE = '파산했던 토이저러스, 어른들의 장난감 소비로 부활하다';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>미국 장난감 전문점 토이저러스는 막대한 부채와 할인 유통업체들과의 경쟁을 견디지 못하고(succumb to) 2017년 파산보호를 신청했습니다. 이듬해에는 미국 내 모든 매장의 문을 닫았습니다.</p>
<p>하지만 한때 쇠퇴했던(moribund) 토이저러스가 다시 활기를 되찾고 있습니다. 레고와 1980년대 액션 피규어 등을 구매하는 성인 소비자, 이른바 키덜트(kidult)가 늘어나고 있기 때문입니다.</p>
<p>시장조사업체 서카나에 따르면 스포츠 카드 등 수집용(collectible) 장난감 매출은 전년 대비 56% 증가했습니다.</p>
<p>토이저러스는 어린 시절의 향수(nostalgia)를 자극하는 상품과 소규모 매장 전략을 앞세워 미국 내 독립 매장을 160곳까지 확대했습니다.</p>
<p>어린 시절 장난감을 선물 받던 아이들이 이제는 자신을 위해 장난감을 구매하며 브랜드의 부활을 이끌고 있습니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.wsj.com/business/retail/how-toys-r-us-rose-from-the-ashes-of-the-zombie-retailers-6fc05ba3" target="_blank" rel="noopener noreferrer">The Wall Street Journal, "How Toys ‘R’ Us Rose From the Ashes of the Zombie Retailers" (2026년 12월 20일)</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>succumb to — 굴복하다, 견디지 못하다</li>
  <li>moribund — 쇠퇴해 가는, 빈사 상태의</li>
  <li>kidult — 장난감을 즐기는 어른, 키덜트</li>
  <li>collectible — 수집용의, 수집 가치가 있는</li>
  <li>nostalgia — 향수, 옛 시절에 대한 그리움</li>
</ol>
<p class="blog-yt-simple"><a href="${YOUTUBE}" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
</article>`;
}

function upsertFeed(entry) {
  const feedPath = path.join(FRONTEND_ROOT, 'industry-news', 'feed.json');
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
  console.log('  feed(industry):', feedPath);
}

function removeFromEconomyFeed() {
  const feedPath = path.join(FRONTEND_ROOT, 'economy-news', 'feed.json');
  try {
    const feed = JSON.parse(fs.readFileSync(feedPath, 'utf8'));
    if (!Array.isArray(feed.entries)) return;
    const before = feed.entries.length;
    feed.entries = feed.entries.filter((e) => e && e.slug !== SLUG);
    if (feed.entries.length !== before) {
      fs.writeFileSync(feedPath, JSON.stringify(feed, null, 2), 'utf8');
      console.log('  feed(economy) 항목 제거:', feedPath);
    }
  } catch (e) {
    console.warn('  economy feed 정리 skip:', e.message);
  }
  const seoDir = path.join(FRONTEND_ROOT, 'economy-news', SLUG);
  try {
    fs.rmSync(seoDir, { recursive: true, force: true });
    console.log('  economy SEO 폴더 제거:', seoDir);
  } catch (e) {
    console.warn('  economy SEO 제거 skip:', e.message);
  }
}

async function deleteBySlug(boardPath, password) {
  const res = await fetch(`${API_BASE}/${boardPath}/delete-by-slug`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ slug: SLUG, password }),
    signal: AbortSignal.timeout(60000),
  });
  console.log(`  ${boardPath} delete-by-slug:`, res.status, (await res.text()).slice(0, 180));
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
      'The Wall Street Journal: 파산했던 토이저러스가 어른들의 장난감 소비로 부활했다. succumb to, moribund, collectible, nostalgia 등 표현을 함께 봅니다.',
  };

  console.log('산업뉴스 블로그 양식 업로드...', API_BASE);
  console.log('  password:', PASSWORD);

  try {
    await deleteBySlug('economy-news', ECONOMY_PASSWORD);
  } catch (e) {
    console.warn('  economy delete skip:', e.message);
  }
  try {
    await deleteBySlug('industry-news', PASSWORD);
  } catch (e) {
    console.warn('  industry delete skip:', e.message);
  }

  try {
    const res = await fetch(`${API_BASE}/industry-news`, {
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

  const seo = applySeoAfterUpload('industry-news', {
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

  removeFromEconomyFeed();

  console.log('완료.');
  console.log(`상세: https://englisheasystudy.com/industry-news/${SLUG}/`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
