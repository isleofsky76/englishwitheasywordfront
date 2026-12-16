/**
 * WSJ AI 도입 ROI — 블로그 양식 업로드
 * node scripts/seed-news-voca-ai-roi-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'slop-roi-frontier-bottleneck-babysitter-related-words';
const PASSWORD = `seed_news_voca_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-13';
const YOUTUBE = 'https://youtube.com/shorts/ZbO-P43aRn8';
const TITLE = '직원들은 AI를 쓰는데, 기업은 왜 투자 성과를 거두지 못할까?';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>월스트리트저널(WSJ)은 지난 12월 13일, 많은 기업이 직원들의 인공지능 도입(AI adoption)에는 성공했지만 투자 대비 실질적인 성과(payoff)를 거두는 데 어려움을 겪고 있다고 보도했습니다.</p>
<p>헬스케어 데이터 기업 이노베이서(Innovaccer)는 전 직원에게 최첨단 AI 서비스를 무제한으로 제공했지만 결과는 기대에 미치지 못했습니다(fell flat). 오히려 품질이 떨어지는 AI 생성물(slop)이 늘어나면서 이를 검토하고 수정하는 업무가 증가했습니다.</p>
<p>AI가 새로운 병목현상(bottlenecks)을 초래하고 있다는 지적도 나옵니다. 문서 작성과 소프트웨어 개발 속도는 빨라졌지만, 이를 검토하고 승인하는 경영진의 의사결정 속도가 따라가지 못하면서 업무 처리 속도에 불균형(mismatch)이 발생하고 있습니다.</p>
<p>이노베이서는 기존 전략의 한계(drawbacks)를 파악한 뒤 사내 1,200개의 업무 절차를 분석해 자동화할 업무와 사람의 판단이 필요한 업무를 명확히 구분했습니다(delineating).</p>
<p>이후 특정 업무에 특화된 소형 언어 모델(small language models)을 도입하면서 비용도 줄이고 생산성도 개선되었다고 합니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.wsj.com/tech/ai/ai-adoption-workplace-productivity-15390dbb" target="_blank" rel="noopener noreferrer">The Wall Street Journal, Katherine Bindley and Lindsay Ellis, "Companies Got Workers to Use AI. Now They’re Wondering Where the Return Is." (2026년 12월 13일)</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>ROI / return on investment — 투자 대비 수익</li>
  <li>slop — (품질 낮은) AI 결과물, 잡다한 산출물</li>
  <li>frontier models — 최신·최상위 대형 AI 모델</li>
  <li>bottleneck — 병목</li>
  <li>babysitter — (결과를) 지켜보는 사람, 감독자</li>
  <li>deluge — 쏟아짐, 폭주</li>
  <li>discernment — 분별, 선별</li>
  <li>small language models — 소형 언어 모델</li>
  <li>toil — 고된 일, 노고</li>
  <li>purview — 관할, 소관</li>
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
      'WSJ: AI 도입은 됐는데 ROI는 안 보인다. slop, bottleneck, frontier models, small language models 등 표현을 함께 봅니다.',
  };

  console.log('뉴스어휘 블로그 양식 업로드...', API_BASE);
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
