/**
 * WSJ 트럼프 칩 수출 제한 법안 비판 — 국제(news-voca) 블로그 양식 업로드
 * node scripts/seed-news-voca-imperil-veto-blog.js
 */
import fs from 'fs';
import path from 'path';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'imperil-veto-adversary-related-words';
const PASSWORD = `seed_news_voca_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-23';
const YOUTUBE = 'https://youtube.com/shorts/nW5aYFOKOgI';
const TITLE = '트럼프 “칩 수출 막으면 대규모 무역전쟁 부른다”';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>미국 의회가 만장일치(unanimously)로 통과시킨 반도체 수출 제한 법안에 대해, 트럼프 대통령이 우려를 나타냈습니다.</p>
<p>월스트리트저널의 12월 23일 보도에 따르면, 이 법안은 중국 등 적대국(adversary)에 첨단 반도체와 제조 장비가 넘어가는 것을 막기 위한 것입니다.</p>
<p>AI 칩에 대한 수출 통제(export controls)와 위반 시 처벌을 강화하고, 동맹국(ally)에도 보조를 맞추도록 압박합니다. 칩이 적대국으로 빼돌려지는 것을 막을 규정도 마련하도록 했습니다.</p>
<p>하원 표결은 331대 0이었고, 상원에서도 반대가 없었습니다. 행정부의 기술 관리에 대한 질책(rebuke)이라는 해석이 나옵니다.</p>
<p>트럼프 대통령의 생각은 다릅니다. 보도에 따르면, 그는 반도체 주가가 크게 떨어지고 대규모 무역전쟁(trade war)이 벌어질 수 있다고 경고했습니다.</p>
<p>실제로 법안 통과 후 22일 기술주는 하락했습니다.</p>
<p>농업에 미칠 영향도 걱정했습니다. 최근 시진핑 주석과의 회담 이후 중국이 미국산 농산물을 더 사들일 조짐이 있는데, 이 흐름이 끊길 수 있다는 것입니다.</p>
<p>그는 블랙웰(Blackwell)과 앞으로 나올 최상급 칩만 보호하고, 나머지는 중국에 팔자고 제안했습니다.</p>
<p>거부권(veto)을 행사할지는 분명히 밝히지 않았습니다. 보도에 따르면, 민주당은 거부권이 행사될 경우 내년 1월 새 법안을 추진하겠다는 뜻을 내비쳤습니다.</p>
<p>의회가 3분의 2 찬성으로 거부권을 무효화(override)할 수도 있습니다.</p>
<p>한편 트럼프 대통령은 비판을 받아 온 러트닉 상무장관(Commerce Secretary)을 여전히 신뢰한다고 밝혔습니다.</p>
<p>인텔 지분(stake) 10% 확보를 성과로 꼽았고, TSMC의 미국 투자를 언급하며 머지않아 세계 반도체의 절반가량이 미국에서 생산될 것으로 내다봤습니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.wsj.com/politics/policy/trump-expresses-reservations-about-bill-restricting-chip-exports-c634041a" target="_blank" rel="noopener noreferrer">The Wall Street Journal, "Trump Says Bill Restricting Chip Exports to China Will Likely Cause Trade War"</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>restrict exports — 수출을 제한하다</li>
  <li>advanced chips — 첨단 반도체</li>
  <li>adversaries — 적대국(들)</li>
  <li>imperil — 위험에 빠뜨리다</li>
  <li>veto — 거부권</li>
  <li>veto outright — 노골적으로 거부권을 행사하다</li>
  <li>large-scale trade war — 대규모 무역전쟁</li>
  <li>export controls — 수출 통제</li>
  <li>override a veto — 거부권을 무효화하다</li>
  <li>elite chips — 최첨단 칩</li>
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
      'The Wall Street Journal: 트럼프 “칩 수출 막으면 대규모 무역전쟁 부른다”. imperil, veto, adversaries 등 표현을 함께 봅니다.',
  };

  console.log('국제(news-voca) 블로그 양식 업로드...', API_BASE);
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
