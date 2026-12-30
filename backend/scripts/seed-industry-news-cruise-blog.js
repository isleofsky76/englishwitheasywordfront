/**
 * 이코노미스트 크루즈 휴가 — 산업뉴스 블로그 양식 업로드
 * node scripts/seed-industry-news-cruise-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'shipshape-plain-sailing-berth-quell-colossal-related-words';
const INDUSTRY_PASSWORD = `seed_industry_news_${SLUG.slice(0, 48)}`;
const TRAVEL_PASSWORD = `seed_travel_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-27';
const YOUTUBE = 'https://youtube.com/shorts/doGJbQUKSHs';
const TITLE = '크루즈 휴가, 전성기를 맞다';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>영국의 경제 주간지 이코노미스트(The Economist)에 따르면, 크루즈 여행이 초대형(colossal) 선박을 앞세워 전성기를 맞고 있습니다.</p>
<p>최근 인도된 22층 규모의 ‘MSC 월드 아시아’는 승객 6,800명을 수용하며 40여 개 식음료 시설과 워터슬라이드 등을 갖춘 바다 위 테마파크입니다.</p>
<p>이러한 인기에 힘입어 2025년 전 세계 크루즈 이용객은 3,700만 명을 돌파했고, 2035년에는 약 5,000만 명까지 늘어날 전망입니다.</p>
<p>과거의 지루한 이미지를 깬 비결은 대형화와 가성비입니다. 배가 커지면서 전 세대를 아우르는 시설을 갖추게 되었고, 승객 평균 연령도 2005년 약 50세에서 47세로 낮아졌습니다.</p>
<p>또한 규모가 커질수록 단위당 비용(unit costs)이 줄어 항공편과 호텔을 이용하는 여행보다 경제적이며, 워터파크 등을 갖춘 선사 전용 프라이빗 휴양지까지 더해져 여행객의 소비를 이끌고 있습니다.</p>
<p>2026년 유가 상승 부담에도 탄탄한 수요는 꺾이지(quell) 않았습니다. 세계 최대 선사인 카니발은 지난 회계연도에 사상 최대인 277억 달러의 매출을 기록했습니다. 코로나19 팬데믹 기간 동안 떠안았던 막대한 부채는 꾸준히 상환되고 있습니다.</p>
<p>초대형 크루즈선을 건조할 수 있는 유럽 조선소 4곳의 수주 잔고가 다음 10년까지 가득 차 공급이 부족한 만큼, 당분간 크루즈 산업의 순항(plain sailing)은 이어질 가능성이 높습니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.economist.com/business/2026/12/27/cruise-holidays-are-bigger-than-ever" target="_blank" rel="noopener noreferrer">The Economist, "Cruise holidays are bigger than ever" (2026년 12월 27일)</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>colossal — 거대한, 초대형의</li>
  <li>quell — 가라앉히다, 진압하다</li>
  <li>berth — 선실 침상, 정원</li>
  <li>crept down — 서서히 내려가다</li>
  <li>unit costs — 단위 비용</li>
  <li>bargain — 가성비 좋은 상품</li>
  <li>buoyant — 활황인, 탄력 있는</li>
  <li>outstrips — 앞지르다, 능가하다</li>
  <li>shipshape — 건전한, 잘 정돈된</li>
  <li>plain sailing — 순항, 순조로운 진행</li>
</ol>
<p class="blog-yt-simple"><a href="${YOUTUBE}" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
</article>`;
}

function readFeed(feedPath) {
  try {
    const feed = JSON.parse(fs.readFileSync(feedPath, 'utf8'));
    if (!Array.isArray(feed.entries)) feed.entries = [];
    return feed;
  } catch (_) {
    return { entries: [] };
  }
}

function writeFeed(feedPath, feed) {
  fs.mkdirSync(path.dirname(feedPath), { recursive: true });
  fs.writeFileSync(feedPath, JSON.stringify(feed, null, 2), 'utf8');
  console.log('  feed:', feedPath);
}

async function deleteBySlug(board, password) {
  try {
    const delRes = await fetch(`${API_BASE}/${board}/delete-by-slug`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ slug: SLUG, password }),
      signal: AbortSignal.timeout(60000),
    });
    console.log(`  delete ${board}:`, delRes.status, (await delRes.text()).slice(0, 180));
  } catch (e) {
    console.warn(`  delete ${board} skip:`, e.message);
  }
}

async function main() {
  const message = buildBlogMessage();
  const post = {
    title: TITLE,
    message,
    nickname: 'admin',
    password: INDUSTRY_PASSWORD,
    isSecret: false,
    slug: SLUG,
    metaDescription:
      'The Economist: 크루즈 휴가가 초대형 선박을 앞세워 전성기를 맞고 있다. colossal, bargain, unit costs, quell, plain sailing 등 표현을 함께 봅니다.',
  };

  console.log('산업뉴스 블로그 양식 업로드...', API_BASE);
  if (/localhost|127\.0\.0\.1/.test(API_BASE)) {
    console.warn('  localhost API입니다. 라이브 반영은 프로덕션 API가 필요합니다.');
  }

  await deleteBySlug('industry-news', INDUSTRY_PASSWORD);

  let saved = null;
  try {
    const res = await fetch(`${API_BASE}/industry-news`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(post),
      signal: AbortSignal.timeout(180000),
    });
    const text = await res.text();
    console.log('  POST industry-news:', res.status, text.slice(0, 240));
    if (!res.ok) throw new Error(`POST failed ${res.status}`);
    try {
      saved = JSON.parse(text).entry || null;
    } catch (_) {
      saved = null;
    }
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

  const industryFeedPath = path.join(FRONTEND_ROOT, 'industry-news', 'feed.json');
  const industryFeed = readFeed(industryFeedPath);
  industryFeed.entries = industryFeed.entries.filter((e) => e && e.slug !== SLUG);
  industryFeed.entries.unshift({
    _id: saved?._id || `static-${SLUG}`,
    title: post.title,
    message,
    slug: SLUG,
    metaDescription: post.metaDescription,
    date: new Date(DATE).toISOString(),
    views: saved?.views || 0,
    likes: saved?.likes || 0,
    nickname: 'admin',
    isSecret: false,
  });
  writeFeed(industryFeedPath, industryFeed);

  await deleteBySlug('travel-news', TRAVEL_PASSWORD);

  const travelFeedPath = path.join(FRONTEND_ROOT, 'travel-news', 'feed.json');
  const travelFeed = readFeed(travelFeedPath);
  const before = travelFeed.entries.length;
  travelFeed.entries = travelFeed.entries.filter((e) => e && e.slug !== SLUG);
  writeFeed(travelFeedPath, travelFeed);
  console.log('  travel feed removed:', before - travelFeed.entries.length);

  console.log('완료.');
  console.log(`상세: https://englisheasystudy.com/industry-news/${SLUG}/`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
