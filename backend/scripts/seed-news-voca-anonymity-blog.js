/**
 * 이코노미스트 인터넷 익명성 — 블로그 양식 업로드
 * node scripts/seed-news-voca-anonymity-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'anonymity-derive-scammer-breadcrumbs-finish-off-related-words';
const PASSWORD = `seed_news_voca_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-14';
const YOUTUBE = 'https://youtube.com/shorts/U6449cL-pQM';
const TITLE =
  'AI로 개인 신상 파악에 단돈 100달러… 인터넷 익명성(anonymity)의 시대 끝나나';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>영국 경제 주간지 이코노미스트(The Economist)는 인공지능(artificial intelligence)의 발전으로 인터넷상에서 개인의 익명성(anonymity)을 유지하기가 점차 어려워지고 있다고 보도했습니다.</p>
<p>지금까지는 여러 웹사이트에 흩어져 있는 정보(scattered information)를 수집하고 분석해 특정인의 신원(identity)을 파악하는 데 상당한 비용과 시간(pricey and time-consuming)이 필요했습니다. 하지만 인공지능의 발전으로 이러한 작업이 훨씬 수월해지고 있습니다.</p>
<p>온라인에 남겨진 사소한 디지털 단서들(crumbs of digital evidence)을 서로 연결하고 분석하는 인공지능 모델(AI models)의 능력이 인터넷상의 익명성을 완전히 무너뜨릴 수도 있다는 것입니다.</p>
<p>특히 눈길을 끄는 부분은 올해 스위스 취리히 연방공과대학교(ETH Zurich)와 인공지능 연구기관 METR, 시더 리서치(Cedar Research) 공동 연구진(researchers)이 발표한 연구 결과(findings)입니다.</p>
<p>연구진에 따르면 AI 에이전트(AI agents)는 전문 조사관(professional investigators)이 투입하는 비용의 18분의 1(at one-eighteenth of the cost)만으로도 비슷한 수준의 조사 결과를 얻어냈습니다.</p>
<p>인공지능 봇(bots)은 숨겨진 외도 정황(hidden evidence of affairs)과 가족의 비밀(family secrets)은 물론, 공개되지 않은 거주지 주소(unlisted home addresses)까지 알아낼 수 있었다고 합니다.</p>
<p>이렇게 한 사람의 디지털 프로필(digital profile)을 작성하는 데 들어간 비용은 약 100달러에 불과했습니다.</p>
<p>이코노미스트는 최근 인공지능의 기술적 돌파구(breakthroughs)로 기존 암호화 방식(encryption methods)이 위협받고 있는 가운데, 설령 암호화 기술이 살아남더라도(even if encryption survives) 인터넷상의 사생활 보호(online privacy)가 무력화될 수 있다고 지적했습니다.</p>
<p>우리가 평소 소셜미디어(social media)에 올리는 여행 사진이나 자주 방문하는 식당, 취미생활과 관련된 게시물(posts) 등은 개별적으로 보면 대수롭지 않은 정보(seemingly insignificant information)일 수 있습니다.</p>
<p>하지만 이러한 디지털 흔적(digital footprints)들이 오랜 기간 축적되고(accumulate) 서로 연결되면, 흩어진 단서들을 종합해(piece together) 개인의 생활 반경, 가족관계(family relationships), 직업(occupation) 등까지 추정할 수 있게 됩니다.</p>
<p>더욱이 본인이 개인정보 보호(data privacy)에 각별히 주의를 기울이더라도 가족이나 친구들이 소셜미디어에 올린 게시물(second-hand social-media posts)을 통해 자신의 신원이 노출될(give away one's identity) 가능성도 있습니다.</p>
<p>그동안 개인정보 보호라고 하면 주로 해킹(hacking)이나 개인정보 유출 사고(data breaches)를 떠올렸습니다.</p>
<p>앞으로는 우리가 무심코 온라인에 남긴 정보(digital traces)를 인공지능이 어디까지 분석하고 활용할 수 있는지도 중요한 문제가 될 것으로 보입니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.economist.com/business/2026/12/14/the-era-of-internet-anonymity-is-over" target="_blank" rel="noopener noreferrer">The Economist, "The era of internet anonymity is over" (2026년 12월 14일)</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>anonymity — 익명성</li>
  <li>derive — 알아내다, 도출하다</li>
  <li>scammer — 사기꾼</li>
  <li>breadcrumbs — 흔적, 단서</li>
  <li>finish off — 완전히 끝내다</li>
  <li>unlisted — 공개 목록에 없는</li>
  <li>craft — 기술, 술책</li>
  <li>chipping away — 조금씩 깎아내다</li>
  <li>fingerprinting — (기기·이용자) 지문 추적</li>
  <li>de-anonymisation — 익명 해제, 신원 특정</li>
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
      'The Economist: AI로 디지털 단서를 연결하면 익명성이 무너질 수 있다. anonymity, derive, scammer, breadcrumbs 등 표현을 함께 봅니다.',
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
