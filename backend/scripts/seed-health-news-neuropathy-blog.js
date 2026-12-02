/**
 * FDA NAION 경고 — 새 블로그 양식(template)으로 재업로드
 * node scripts/seed-health-news-neuropathy-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'neuropathy-ischemic-impairment-underlying-clinical-trial-data-related-words';
const PASSWORD = `seed_health_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-11-09';
const UPDATED = '2026-12-02';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>미국 식품의약국(FDA)이 위고비·오젬픽·마운자로·젭바운드 등 GLP-1 계열 비만·당뇨 치료제에 새로운 안전성 경고를 넣도록 했습니다. 이들 약의 허가 사항 중 '경고 및 주의사항' 항목에 '비동맥염성 전방 허혈성 시신경병증(NAION)' 위험이 커질 수 있다는 내용을 추가하라는 것입니다.</p>
<p>NAION은 시신경 앞부분으로 가는 혈류가 줄어들면서 생기는 질환입니다. 통증 없이 갑자기 시력이 떨어지는 대표적인 원인 가운데 하나이며, 일부 환자는 시력을 영구적으로 잃기도 합니다. 다만 왜 혈류가 줄어드는지는 아직 완전히 밝혀지지 않았습니다.</p>
<p>FDA는 임상시험 자료와 동물 실험, 시판 후 관찰 연구와 사례 보고를 종합적으로 검토한 끝에 이번 조치를 내렸다고 밝혔습니다. 이보다 앞서 지난해 유럽의약품청(EMA) 안전성위원회는 세마글루타이드를 1년 이상 쓴 사람 가운데 최대 1만 명당 1명꼴로 NAION이 나타날 수 있다고 발표했습니다. 규제 기관이 이 부작용을 공식 확인한 첫 사례였습니다.</p>
<p>2025년에 발표된 대규모 연구도 비슷한 결과를 내놓았습니다. 당뇨 환자 약 17만 5천 명을 추적한 결과, GLP-1 약물을 2년간 쓴 그룹은 다른 계열 당뇨약을 쓴 그룹보다 NAION 위험이 두 배 넘게 높았습니다.</p>
<p>국내에서도 비만 치료 주사 처방이 빠르게 늘고 있는 만큼, 이번 경고를 알고 투여하는 것이 중요할 것 같습니다.</p>
<p class="blog-source">참고 기사: <a href="https://edition.cnn.com/2026/11/09/health/glp1-vision-loss-fda-warning" target="_blank" rel="noopener noreferrer">Reuters, "US FDA orders new eye risk warnings for Ozempic, Zepbound"</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>neuropathy — 신경병증, 신경 장애</li>
  <li>ischemic — 허혈성의, 혈류 부족의</li>
  <li>impairment — 손상, (기능) 장애</li>
  <li>underlying — 근본적인, 기저의</li>
  <li>clinical trial data — 임상시험 데이터</li>
  <li>glycemic — 혈당의</li>
</ol>
<p class="blog-yt-simple"><a href="https://www.youtube.com/watch?v=dLMfe8Xn_SA" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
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
  fs.writeFileSync(feedPath, JSON.stringify(feed, null, 2), 'utf8');
  console.log('  feed:', feedPath);
}

async function main() {
  const message = buildBlogMessage();
  const post = {
    title: '미국 FDA, 오젬픽과 제프바운드에 대한 새로운 안구 질환 위험 경고문 추가 발표',
    message,
    nickname: 'admin',
    password: PASSWORD,
    isSecret: false,
    slug: SLUG,
    metaDescription:
      'FDA가 위고비·오젬픽·마운자로·젭바운드 등 GLP-1 약에 NAION(시신경병증) 위험 경고를 추가했습니다. neuropathy, ischemic, impairment, underlying, clinical trial data, glycemic 표현을 함께 봅니다.',
  };

  console.log('헬스뉴스 블로그 양식 업로드...', API_BASE);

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
  } catch (e) {
    console.warn('  API upload warn:', e.message);
  }

  const seo = applySeoAfterUpload('health-news', {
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
