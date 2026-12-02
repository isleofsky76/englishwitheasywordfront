/**
 * 기억력을 향상시키는 방법 — 새 블로그 양식(template)으로 재업로드
 * node scripts/seed-health-news-buildable-blog.js
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { API_BASE } from './loadEnv.js';
import { applySeoAfterUpload, FRONTEND_ROOT } from './voca-seo.js';

const YT_ICON = `<svg class="rd-btn-yt-icon" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
  <path fill="#FF0000" d="M27.33 3.12A3.5 3.5 0 0 0 24.86.65C22.7 0 14 0 14 0S5.3 0 3.14.65A3.5 3.5 0 0 0 .67 3.12 36.7 36.7 0 0 0 0 10a36.7 36.7 0 0 0 .67 6.88 3.5 3.5 0 0 0 2.47 2.47C5.3 20 14 20 14 20s8.7 0 10.86-.65a3.5 3.5 0 0 0 2.47-2.47A36.7 36.7 0 0 0 28 10a36.7 36.7 0 0 0-.67-6.88z"/>
  <path fill="#fff" d="M11.2 14.3V5.7L18.5 10l-7.3 4.3z"/>
</svg>`;

const SLUG = 'buildable-conducive-to-frazzled-distractor-cram-related-words';
const PASSWORD = `seed_health_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-12-02';

function buildBlogMessage() {
  return `<article class="blog-body">
<h2>기사 소개</h2>
<p>책 읽기부터 충분한 수면까지 전문가들이 알려 주는 기억력 높이는 방법을 담은 기사입니다. 기억력 훈련 교육자, 케임브리지대 정신의학과 교수, 기억력 대회 챔피언 등 여러 전문가가 각자의 경험과 연구를 바탕으로 조언을 정리했습니다.</p>
<p>기사는 기억력은 연습으로 키울 수 있다고 말합니다. 하지만 정보가 끝없이 쏟아지고 기억할 일을 휴대전화와 AI에 점점 더 맡기는 환경 속에서 뇌가 스스로 일할 기회가 줄었다는 것입니다.</p>
<p>케임브리지대 교수는 아직 해 보지 않은 새로운 것을 배워 보라고 권합니다. 외국어나 악기, 체스처럼 낯선 활동이 뇌를 깨우는 데 좋다고 합니다. 그렇다고 꼭 거창한 걸 시작할 필요는 없고, 관심 가는 책을 꾸준히 읽는 것만으로도 나이 들며 생기는 인지 저하를 늦추는 데 도움이 된다고 합니다.</p>
<p>기사에서 언급되는 방법은 아래와 같습니다.</p>
<ol class="tips">
  <li><strong>기억술 익히기</strong> – 기기에 의존하기보다 기억 기법을 배워 스스로 머리를 쓰는 습관을 들입니다.</li>
  <li><strong>새로운 것 배우기</strong> – 외국어, 악기, 체스처럼 해 보지 않은 활동으로 뇌에 자극을 줍니다.</li>
  <li><strong>책 읽기</strong> – 관심 있는 책을 꾸준히 읽으면 인지 저하 위험을 줄이는 데 도움이 됩니다.</li>
  <li><strong>방해 요소 줄이기</strong> – 휴대전화는 꺼 두더라도 가까이 두지 않는 것이 집중에 좋습니다.</li>
  <li><strong>이야기로 엮기</strong> – 외울 항목을 사람이나 물건으로 바꿔 하나의 이야기로 연결합니다.</li>
  <li><strong>기억의 궁전</strong> – 익숙한 장소 곳곳에 항목을 놓아 두고 머릿속으로 그 길을 따라가며 떠올립니다.</li>
  <li><strong>추상적인 정보는 그림으로</strong> – 날짜나 숫자를 눈에 그려지는 이미지로 바꿔 기억합니다.</li>
  <li><strong>시험공부 요령</strong> – 요점의 앞글자 따기, 과목별 슬라이드, 마인드맵을 활용합니다.</li>
  <li><strong>간격 반복</strong> – 처음엔 자주, 점점 간격을 넓혀 가며 복습합니다.</li>
  <li><strong>메모와 알람, 그리고 충분한 수면</strong> – 할 일은 기록과 알람으로 챙기고, 잠을 충분히 자서 배운 내용이 기억으로 자리 잡게 합니다.</li>
</ol>
<p>이 중에서 특히 눈에 띄는 것은 기억력 챔피언이 소개한 기법들입니다. 외워야 할 것을 생생한 장면이나 이야기로 바꾸면 단순히 반복해서 외울 때보다 훨씬 오래 남는다는 것이 핵심입니다. 다만 플래시카드처럼 복습만 하는 도구에 기대기보다, 처음 외울 때 제대로 새겨 두는 과정이 먼저라고 강조합니다.</p>
<p>기사는 결국 잠으로 마무리됩니다. 낮에 배운 내용은 밤에 자는 동안 기억으로 자리 잡기 때문에, 충분한 수면이 그 어떤 기법보다 기본이라는 것입니다. 시험 전날 밤을 새우는 것은 오히려 손해라는 조언도 덧붙입니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.theguardian.com/lifeandstyle/2026/nov/01/how-to-improve-your-memory-10-easy-enjoyable-expert-tips-from-reading-a-book-to-getting-more-sleep" target="_blank" rel="noopener noreferrer">The Guardian, Sarah Phillips, "How to improve your memory: 10 easy, enjoyable expert tips – from reading a book to getting more sleep" (2026년 11월 1일)</a></p>
<p class="blog-yt-simple"><a href="https://www.youtube.com/watch?v=bIKxLCK2Tso" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>buildable — 키울 수 있는, 쌓아 올릴 수 있는</li>
  <li>conducive to — ~에 도움이 되는, ~에 유리한</li>
  <li>frazzled — 기진맥진한, 정신적으로 지친</li>
  <li>distractor — 주의를 흩뜨리는 것, 방해 요소</li>
  <li>cram — 벼락치기하다</li>
  <li>spaced repetition — 간격 반복 학습</li>
  <li>hippocampus — 해마</li>
  <li>mnemonics — 기억술, 암기법</li>
  <li>prospective memory — 미래기억(앞으로 할 일을 기억하는 능력)</li>
</ol>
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
    title: '기억력을 향상시키는 방법',
    message,
    nickname: 'admin',
    password: PASSWORD,
    isSecret: false,
    slug: SLUG,
    metaDescription:
      '기억력은 연습으로 키울 수 있다. The Guardian 기억력 개선 팁을 블로그 양식으로 정리하고 buildable, conducive to, frazzled, distractor, cram 등 주요 표현을 함께 봅니다.',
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
