/**
 * WSJ 미국인 기대수명 역대 최고 — 건강(health-news) 블로그 양식 업로드
 * node scripts/seed-health-news-life-expectancy-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'life-expectancy-overdose-decriminalization-related-words';
const PASSWORD = `seed_health_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-21';
const YOUTUBE = 'https://youtube.com/shorts/S9H5Oy44WO8';
const TITLE = '미국인 기대수명 79.3세, 역대 최고… 약물 사망 감소가 한몫';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>미국인의 기대수명(life expectancy)이 지난해 역대 최고치를 기록했습니다.</p>
<p>월스트리트저널의 12월 21일 사설에 따르면, 미국 질병통제예방센터(CDC)가 집계한 2025년 출생아의 기대수명은 79.3세입니다. 1년 전보다 0.3세 늘었습니다.</p>
<p>눈에 띄는 변화는 약물 과다복용(overdose) 사망률입니다. 보도에 따르면 1년 사이 13% 낮아졌고, 펜타닐 같은 합성 오피오이드(synthetic opioids)는 21% 줄었습니다. 이 영향으로 25~34세의 사망률도 10.6% 떨어졌습니다. 올해도 감소세가 이어져, 약물 사망자가 10년 만에 가장 적을 것으로 예상됩니다.</p>
<p>알츠하이머병(Alzheimer's disease) 사망률은 7.4%, 암(cancer)은 3.9%, 당뇨병(diabetes)은 3.7% 낮아졌습니다. 반면 독감(flu)과 폐렴(pneumonia) 사망률은 10.7% 올라, 기대수명이 더 늘어나는 것을 막았습니다.</p>
<p>사설은 약물 사망이 줄어든 이유로 단속 강화를 꼽았습니다. 마약 비범죄화(decriminalization) 정책을 되돌린 오리건주에서 감소 폭이 가장 컸다는 점을 근거로 들었습니다. 정부 지원금 축소도 영향을 주었을 수 있다고 추정했습니다.</p>
<p>치료법의 발전과 의료 접근성도 주요 요인으로 평가했습니다. 보도에 따르면 지난해 미국의 의료비 지출은 7.6% 늘었는데, 진료와 입원, 신형 암 치료제와 GLP-1 계열 약물 사용이 증가한 영향이 컸습니다.</p>
<p>그러나 여론은 다릅니다. 갤럽 조사에서 의료 보장(coverage) 수준이 나쁘다는 응답은 43%로 가장 높았습니다. 의료 체계가 위기라는 응답도 4명 중 1명꼴로, 2019년의 14%보다 늘었습니다.</p>
<p>사설은 미국의 민간 중심 의료가 완벽하지는 않지만, 유럽이나 캐나다보다 접근성이 낫다고 주장했습니다. 정부 주도 의료(government-run healthcare) 논의가 2028년 대선을 앞두고 커지는 만큼, 이번 수치를 함께 살펴야 한다는 입장입니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.wsj.com/opinion/us-life-expectancy-healthcare-cdc-4443f7bc" target="_blank" rel="noopener noreferrer">The Wall Street Journal, Editorial Board, "Why Americans Are Living Longer"</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>life expectancy — 기대수명</li>
  <li>overdose — 약물 과다복용</li>
  <li>synthetic opioids — 합성 오피오이드</li>
  <li>death rate — 사망률</li>
  <li>decriminalization — 비범죄화</li>
  <li>coverage — (의료) 보장 범위, 보장 수준</li>
  <li>pneumonia — 폐렴</li>
  <li>chronic disease — 만성 질환</li>
  <li>healthcare spending — 의료비 지출</li>
  <li>government-run healthcare — 정부 주도 의료</li>
</ol>
<p class="blog-yt-simple"><a href="${YOUTUBE}" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
</article>`;
}

function upsertFeed(entry) {
  const feedPath = path.join(FRONTEND_ROOT, 'health-news', 'feed.json');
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
      'The Wall Street Journal 사설: 미국인 기대수명 79.3세 역대 최고. life expectancy, overdose, decriminalization 등 표현을 함께 봅니다.',
  };

  console.log('헬스뉴스 블로그 양식 업로드...', API_BASE);
  console.log('  password:', PASSWORD);

  try {
    const delRes = await fetch(`${API_BASE}/health-news/delete-by-slug`, {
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
    const res = await fetch(`${API_BASE}/health-news`, {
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

  const seo = applySeoAfterUpload('health-news', {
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
  console.log(`상세: https://englisheasystudy.com/health-news/${SLUG}/`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
