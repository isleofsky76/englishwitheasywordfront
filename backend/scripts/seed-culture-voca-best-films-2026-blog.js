/**
 * 이코노미스트 2026 최고 영화 — 블로그 양식 업로드
 * node scripts/seed-culture-voca-best-films-2026-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'forge-diptych-taut-chilling-grisly-ostensibly-related-words';
const PASSWORD = `seed_culture_voca_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-10';
const YOUTUBE = 'https://youtube.com/shorts/v1Jo-T-OlN0';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>영국 경제 주간지 이코노미스트(The Economist)가 지난 12월 10일, 2026년 최고의 영화 14편과 최악의 영화 4편을 선정해 발표했습니다.</p>
<p>올해 선정된 작품들을 살펴보면 역사적 인물을 다룬 전기 영화부터 사회 문제를 다룬 다큐멘터리, 블랙 코미디, 애니메이션에 이르기까지 다양한 장르가 포함됐습니다.</p>
<p>특히 눈길을 끄는 작품은 박찬욱 감독의 <strong>‘어쩔수가없다(No Other Choice)’</strong>입니다.</p>
<p>장기간 실직 상태에 놓인 한 남성이 재취업을 위해 경쟁자들을 제거한다는 파격적인 소재의 영화입니다. 이코노미스트는 이 한국 영화가 기발하면서도 섬뜩한 재미를 선사한다고 평가했습니다.</p>
<p>한편, 이코노미스트는 독자들의 시간을 아껴주기 위해 자신들이 시간을 낭비했다는 재치 있는 표현과 함께 올해 최악의 영화 4편도 선정했습니다.</p>
<p>해당 작품으로는 《The Odyssey》, 《The Social Reckoning》, 《The Whisper Man》, 《Wuthering Heights》가 꼽혔습니다.</p>
<p>특히 우리나라에서 인기를 얻은 ‘오디세이(The Odyssey)’에 대해서는 영화 속 풍경부터 등장인물의 심리 묘사에 이르기까지 고대 그리스보다 현대 서구 사회의 모습이 더 많이 반영돼 있다고 지적했습니다.</p>
<p>또한 원작의 줄거리와 주인공 오디세우스의 캐릭터를 지나치게 자의적으로 각색했다며 혹평했습니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.economist.com/culture/2026/12/10/the-best-films-of-2026-as-picked-by-the-economist" target="_blank" rel="noopener noreferrer">The Economist, "The best films of 2026, as picked by The Economist" (2026년 12월 10일)</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>forge — (그림·서명 등을) 위조하다; (관계를) 만들어내다</li>
  <li>diptych — 2부작, 이중 구성의 작품</li>
  <li>taut — 팽팽한, 긴장감이 감도는</li>
  <li>grisly — 끔찍한, 소름 끼치는</li>
  <li>satire — 풍자</li>
  <li>riveted — (시선·관심이) 고정된, 몰입한</li>
  <li>devotees — 열성 팬, 신봉자</li>
  <li>liberty — (지나친) 자유, 자의적 각색; 자유</li>
  <li>star — (영화에) 출연하다; 주연을 맡다</li>
  <li>ingenious — 기발한, 독창적인</li>
</ol>
<p class="blog-yt-simple"><a href="${YOUTUBE}" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
</article>`;
}

function upsertFeed(entry) {
  const feedPath = path.join(FRONTEND_ROOT, 'culture-voca', 'feed.json');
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

async function deleteBySlugOrPassword(apiBase, slug, password) {
  const listRes = await fetch(`${apiBase}/culture-voca`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(60000),
  });
  const listData = await listRes.json();
  const entries = listData.entries || listData.data || (Array.isArray(listData) ? listData : []);
  let deleted = 0;
  for (const entry of entries) {
    if (!entry?._id) continue;
    if (entry.slug !== slug) continue;
    const delRes = await fetch(`${apiBase}/culture-voca-deletepost`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ id: entry._id, password }),
      signal: AbortSignal.timeout(60000),
    });
    if (delRes.ok) deleted++;
  }
  console.log(`  deleted matching slug: ${deleted}`);
}

async function main() {
  const message = buildBlogMessage();
  const post = {
    title: '이코노미스트가 고른 2026년 최고의 영화들',
    message,
    nickname: 'admin',
    password: PASSWORD,
    isSecret: false,
    slug: SLUG,
    metaDescription:
      'The Economist가 선정한 2026년 최고·최악 영화. 박찬욱 「어쩔수가없다」와 오디세이 혹평을 중심으로 forge, diptych, taut, ingenious 등 표현을 함께 봅니다.',
  };

  console.log('컬쳐 블로그 양식 업로드...', API_BASE);
  console.log('  password:', PASSWORD);

  try {
    await deleteBySlugOrPassword(API_BASE, SLUG, PASSWORD);
  } catch (e) {
    console.warn('  delete skip:', e.message);
  }

  try {
    const res = await fetch(`${API_BASE}/culture-voca`, {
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

  const seo = applySeoAfterUpload('culture-voca', {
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
  console.log(`상세: https://englisheasystudy.com/culture-voca/${SLUG}/`);
}

main().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
