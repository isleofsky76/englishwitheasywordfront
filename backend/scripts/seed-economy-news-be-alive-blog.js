/**
 * AI 주식시장 경고 — 블로그 양식(template)으로 재업로드
 * node scripts/seed-economy-news-be-alive-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'be-alive-to-mirage-drastically-deflate-materialize-interlude-related-words';
const PASSWORD = `seed_economy_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-10-18';
const UPDATED = '2026-12-02';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>10월 중순, 예상보다 높은 인플레이션 지표가 나오면서 AI 관련주가 크게 흔들렸습니다. 기사는 그 배경으로 금리 상승 우려를 꼽습니다. 자금 조달 비용이 오르면서 빚을 내 데이터센터를 짓는 AI 인프라 투자 전체가 위축될 수 있다는 불안이 번졌다는 분석입니다.</p>
<p>월스트리트저널(WSJ)의 칼럼니스트 제임스 매킨토시는 이번 조정을 하나의 경고로 봅니다. 전설적인 투자자 존 템플턴이 '투자에서 가장 위험한 말'로 꼽은 "이번엔 다르다"를 다시 떠올려야 한다는 것입니다.</p>
<p>물론 지금 AI 관련 기업들이 거두는 막대한 이익은 신기루가 아니라 실재한다고 합니다. 빅테크의 설비투자가 곧 반도체, 냉각 장비, 케이블, 발전기 등을 만드는 기업들의 매출이 되기 때문입니다.</p>
<p>하지만 이 이익이 일시적일 수 있다는 점이 위험 요인으로 꼽힙니다. 몇 년 뒤 데이터센터 구축이 마무리되면, 유지·보수에 드는 비용이 신규 건설보다 훨씬 적기 때문에 설비투자도 크게 줄어들 수밖에 없다는 것입니다.</p>
<p>투자자들도 이를 알고 있다는 신호가 주가에 나타나고 있습니다. 엔비디아는 주가가 15% 오르는 동안 예상 이익 대비 주가 수준(선행 PER)이 23배에서 15배로 오히려 낮아졌습니다. 마이크론은 주가가 세 배 뛰었지만 선행 PER은 5배에도 못 미칩니다. 주가보다 이익이 훨씬 빠르게 불어났다는 뜻입니다. 일부 전문가는 주가가 아니라 이익 자체에 거품이 끼어 있을 수 있다고 봅니다. 이익이 줄어드는 순간 지금의 주가가 비싸다는 사실이 드러날 수 있다는 것입니다.</p>
<p>그렇다고 투자가 예정대로 계속된다고 해서 안심할 수 있는 것도 아니라고 합니다. 역사가 그 근거입니다. 18세기 영국의 운하부터 19세기 영국과 미국의 철도, 전력, 라디오, TV, 그리고 닷컴 시대의 광섬유망까지, 대규모 인프라 투자는 대부분 사회에 기대 이상의 혜택을 안겼습니다. 하지만 정작 투자자들은 쓴맛을 봤습니다. 성과가 나오기까지 너무 오래 걸렸고, 이익은 기대보다 작고 늦게 찾아왔기 때문이라고 기사는 설명합니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.wsj.com/finance/stocks/the-ai-stock-market-wobble-is-a-reminder-this-time-isnt-different-d3ea7f07" target="_blank" rel="noopener noreferrer">The Wall Street Journal, James Mackintosh, "The AI Stock Market Wobble Is a Reminder: This Time Isn’t Different" (2026년 10월 18일)</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>be alive to — ~을 인식하다, 알아차리다</li>
  <li>mirage — 신기루, 환상</li>
  <li>drastically — 급격하게, 대폭</li>
  <li>deflate — 줄어들다, 거품이 빠지다</li>
  <li>materialize — 현실화되다, 실제로 이루어지다</li>
  <li>interlude — 막간, 일시적인 중단·조정</li>
</ol>
<p class="blog-yt-simple"><a href="https://www.youtube.com/watch?v=tkwXENfK-KU" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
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
  fs.writeFileSync(feedPath, JSON.stringify(feed, null, 2), 'utf8');
  console.log('  feed:', feedPath);
}

async function main() {
  const message = buildBlogMessage();
  const post = {
    title: 'AI 주식시장 흔들림이 주는 경고: 이번에도 다르지 않다',
    message,
    nickname: 'admin',
    password: PASSWORD,
    isSecret: false,
    slug: SLUG,
    metaDescription:
      'WSJ 제임스 매킨토시 칼럼으로 AI 투자 경고를 정리합니다. be alive to, mirage, drastically, deflate, materialize, interlude 표현을 함께 봅니다.',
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
  } catch (e) {
    console.warn('  API upload warn:', e.message);
  }

  const seo = applySeoAfterUpload('economy-news', {
    title: post.title,
    slug: SLUG,
    metaDescription: post.metaDescription,
    datePublished: DATE,
    dateModified: UPDATED,
    message,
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
    updatedAt: new Date(UPDATED).toISOString(),
    views: 0,
    likes: 0,
    nickname: 'admin',
    isSecret: false,
  });

  console.log('완료.');
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
