/**
 * WSJ AI 규제 갈등 — 산업뉴스 블로그 양식 업로드
 * node scripts/seed-industry-news-plaintive-red-tape-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'plaintive-red-tape-anticompetitive-related-words';
const PASSWORD = `seed_industry_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-20';
const YOUTUBE = 'https://youtube.com/shorts/zQc2nmf86V0';
const TITLE = 'AI 통제 목소리는 커지는데, 방법은 엇갈린다';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>인공지능의 발전 속도가 빨라질수록 이를 통제해야 한다는 목소리도 한층 절박해지고(plaintive) 있습니다.</p>
<p>하지만 정작 그 방법을 두고는 의견이 엇갈리고 있습니다.</p>
<p>최근 앤트로픽은 AI의 발전 속도를 늦추기 위해 차세대 AI 모델을 활용한 대규모 언어 모델의 사전학습 연구를 제한하겠다고 밝혔습니다.</p>
<p>반면 트럼프 행정부는 중국과의 기술 경쟁을 고려해 불필요한 규제와 복잡한 행정 절차(red tape)를 줄여 왔습니다.</p>
<p>백악관 AI 자문위원인 데이비드 색스는 앤트로픽이 안전을 명분으로 경쟁을 저해하는(anticompetitive) 행위까지 정당화하고 있다고 비판했습니다.</p>
<p>AI 안전을 위한 조치가 자칫 후발 기업의 기술 개발을 가로막고 기존 대형 AI 기업의 시장 지배력을 강화하는 수단이 될 수 있다는 우려입니다.</p>
<p>과연 인공지능의 안전을 위해서는 기술을 어디까지 공개하는 것이 좋을까요?</p>
<p class="blog-source">참고 기사: <a href="https://www.wsj.com/tech/ai/the-pleas-to-rein-in-ai-keep-coming-no-one-can-agree-on-how-86d2f3ec" target="_blank" rel="noopener noreferrer">The Wall Street Journal, "The Pleas to Rein In AI Keep Coming. No One Can Agree on How." (Maxwell Zeff, 2026년 12월 20일)</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>plaintive — 애절한, 애처로운</li>
  <li>rein in — 억제하다, 통제하다</li>
  <li>divide — 의견 차이, 분열</li>
  <li>red tape — 관료주의적 절차, 불필요한 규제</li>
  <li>take a light touch — 최소한으로 개입하다</li>
  <li>executive order — 행정명령</li>
  <li>cut through red tape — 불필요한 행정 절차를 간소화하다</li>
  <li>anticompetitive — 경쟁을 저해하는, 반경쟁적인</li>
  <li>frame — 사고의 틀, 관점</li>
  <li>safety measure — 안전 대책</li>
  <li>by definition — 정의상, 그 의미 자체로</li>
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
      'The Wall Street Journal: AI 통제 목소리는 커지는데 방법은 엇갈린다. plaintive, red tape, anticompetitive 등 표현을 함께 봅니다.',
  };

  console.log('산업뉴스 블로그 양식 업로드...', API_BASE);
  console.log('  password:', PASSWORD);

  try {
    const delRes = await fetch(`${API_BASE}/industry-news/delete-by-slug`, {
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

  console.log('완료.');
  console.log(`상세: https://englisheasystudy.com/industry-news/${SLUG}/`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
