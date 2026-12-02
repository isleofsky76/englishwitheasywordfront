/**
 * 허리 통증의 원인은 무엇일까요? — 새 블로그 양식(template)으로 재업로드
 * node scripts/seed-health-news-disc-bulge-blog.js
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

const SLUG = 'disc-bulge-twinge-sedentary-correlate-undulating-related-words';
const PASSWORD = `seed_health_news_${SLUG.slice(0, 48)}`;
const DATE = '2026-11-09';
const UPDATED = '2026-12-02';

function buildBlogMessage() {
  return `<article class="blog-body">
<p>세계보건기구(WHO)는 요통을 전 세계 장애 원인 1위로 꼽고 있습니다. 인구가 늘고 고령화가 진행되면서 2050년에는 요통을 겪는 사람이 8억 명을 넘어설 것으로 내다봤습니다.</p>
<p>"허리를 곧게 펴고 앉으라"는 익숙한 조언이 오히려 근육을 긴장시킬 수 있다는 지적도 나옵니다. 기사 속 영국 임상 전문가들의 설명은 이렇습니다. 교과서적인 바른 자세라도 몇 시간씩 한 자세로 굳어 있으면 특정 근육에 긴장이 쌓입니다. 자세는 억지로 고정할 때보다 편안하게, 수시로 바뀔 때 몸에 더 이롭다는 것입니다.</p>
<p>비싼 인체공학 의자에 꼿꼿이 앉아 모니터를 바라보더라도 오랜 시간 꼼짝하지 않으면 허리 주변 근육은 결국 비명을 지르게 됩니다. 중요한 것은 완벽한 각도가 아닙니다. 수시로 자세를 바꾸고, 자리에서 일어나 몸을 풀어 주는 '움직임의 유연성'이 더 중요합니다.</p>
<p>아침에 허리가 뻐근하면 매트리스부터 의심하는 습관도 다시 생각해 볼 필요가 있습니다. 기사 속 정골의학 전문가는 잠자리에서 보낸 8시간보다 전날 깨어 있던 16시간을 먼저 돌아보라고 조언합니다. 평소보다 유난히 많이 움직인 날도, 반대로 하루 종일 앉아만 있던 날도 다음 날 아침 통증으로 이어질 수 있다는 것입니다.</p>
<p>이런 지적은 한국인의 생활 패턴과도 맞닿아 있습니다. 평일 내내 책상 앞에 앉아 있다가 주말에 갑자기 고강도 등산이나 운동에 나서는 사람이 많습니다. 밀린 집안일을 하루에 몰아서 처리하는 경우도 흔합니다. 둘 다 허리에 갑작스러운 부담을 주기 쉬운 습관입니다.</p>
<p>허리가 아프면 일단 MRI부터 찍어야 마음이 놓인다는 분도 많습니다. 하지만 기사에 등장한 전문가들은 대부분의 경우 영상 소견이 실제로 느끼는 통증의 정도와 일치하지 않는다고 말합니다. 디스크 돌출이나 관절 마모는 통증이 전혀 없는 사람에게서도 흔히 발견되는 자연스러운 노화의 흔적입니다. 한 전문가는 이를 '얼굴의 주름'에 비유했습니다. 국제 진료 지침이 요통 환자에게 영상 검사를 일상적으로 권하지 않는 것도 이 때문입니다.</p>
<p class="blog-source">참고 기사: <a href="https://www.theguardian.com/lifeandstyle/2026/nov/06/experts-why-your-back-hurts-and-what-to-do-about-it" target="_blank" rel="noopener noreferrer">The Guardian, Éva Malpass, "What causes back pain? The surprising triggers, from stress to sitting up straight – and what you can do about it"</a></p>
<h2>기사 속 주요 표현</h2>
<ol class="glance">
  <li>disc bulge — 디스크 돌출</li>
  <li>twinge — 찌릿한 통증, 순간적 통증</li>
  <li>sedentary — 오래 앉아 있는, 좌식의</li>
  <li>correlate — 상관관계를 갖다</li>
  <li>undulating — 올라갔다 내려갔다 하는</li>
  <li>turn up — (볼륨·강도 등을) 높이다</li>
</ol>
<p class="blog-yt-simple"><a href="https://www.youtube.com/watch?v=VIU0clb7VJE" target="_blank" rel="noopener noreferrer">${YT_ICON} 유튜브로 듣기</a></p>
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
    title: '허리 통증의 원인은 무엇일까요? 스트레스부터 바른 자세까지, 의외의 유발 요인과 해결 방법은 무엇일까요?',
    message,
    nickname: 'admin',
    password: PASSWORD,
    isSecret: false,
    slug: SLUG,
    metaDescription:
      '요통 유발 요인과 대처법을 The Guardian 기사로 정리합니다. disc bulge, twinge, sedentary, correlate, undulating, turn up 등 주요 표현을 함께 봅니다.',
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
