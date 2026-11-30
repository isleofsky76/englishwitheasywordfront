/**
 * swashbuckling 블로그 장문 동기화
 * - 소스: word-of-the-day-drafts/swashbuckling.md
 * - 양식: .cursor/rules/word-of-the-day-blog.mdc
 *
 *   cd backend && node scripts/upgrade-swashbuckling-longform.mjs
 */
import { writeSeoPage } from './voca-seo.js';

const TITLE = 'swashbuckling | 모험적이고 화려한, 칼싸움·해적 영화처럼 대담한';
const META =
  'swashbuckling 뜻과 예문. 대담하고 화려한 활극, swashbuckler, swashbuckling hero, Pirates of the Caribbean.';

const message =
  '<div class="wotd-word">' +
  '<img class="wotd-hero-image" src="/resources/swashbuckling.png" alt="swashbuckling" loading="lazy">' +
  '<span class="wotd-ipa">/ˈswɒʃˌbʌklɪŋ/</span>' +
  '<span class="wotd-ipa-ko">스와시버클링</span>' +
  '<div class="wotd-pos" data-pos="형용사" data-primary="1">' +
  '<span class="wotd-meaning">모험적이고 화려한, 칼싸움·해적 영화처럼 대담한</span>' +
  '<span class="wotd-meaning-sub">극적인 대담함과 쇼맨십이 있는 활극의 느낌</span>' +
  '</div>' +
  '<p class="wotd-nuance">' +
  '노을이 붉게 물든 바다 위, 범선 갑판은 화약 연기와 튀는 불꽃으로 자욱합니다. 붉은 두건을 쓴 해적이 밧줄에 매달려 공중으로 몸을 날리고, 높이 치켜든 곡도(커틀러스)로 아래쪽 상대를 겨눕니다. 그 앞에는 삼각모에 푸른 제복을 입은 해군 장교가 칼을 들고 물러서지 않고 맞섭니다. 주변에서는 도끼와 단검을 쥔 선원들이 뒤엉켜 싸우고, 흰 수염의 늙은 뱃사람은 횃불을 들어 대포에 불을 붙이려 합니다. 멀리 파도 너머로는 또 다른 범선이 다가오고, 해안의 성채가 이 소란을 내려다봅니다. 칼끝과 밧줄, 대포와 파도가 한 장면에 몰려 있는, 그야말로 숨 돌릴 틈 없는 활극의 한순간입니다.' +
  '<br><br>' +
  'swashbuckling은 해적이나 기사 영화처럼 칼싸움과 모험이 넘치는, 대담하고 화려한 활극의 느낌을 나타내는 형용사입니다. 단순히 용감한 것을 넘어, 보는 사람이 짜릿할 정도로 거침없고 쇼맨십이 넘치는 분위기를 담아낼 때 씁니다.' +
  '<br><br>' +
  '이 단어는 16세기 영어 swashbuckler에서 왔습니다. swash는 칼이 맞부딪치거나 칼로 방패를 쳐 요란한 소리를 내는 것을 뜻했고, buckler는 손에 쥐는 작은 원형 방패를 뜻합니다.' +
  '<br><br>' +
  '원래는 방패를 쾅쾅 두드리며 기세등등하게 싸우는 검객을 가리켰는데, 시간이 흐르면서 낭만적이고 멋지게 모험을 즐기는 주인공을 뜻하게 되었습니다.' +
  '<br><br>' +
  '이 단어가 지금처럼 대중적인 이미지를 얻은 데는 할리우드 영화의 영향이 큽니다. 《쾌걸 조로》, 《로빈 후드의 모험》 같은 고전 활극부터 현대의 《캐리비안의 해적》 시리즈까지, 화려한 검술과 아슬아슬한 액션이 돋보이는 작품들이 대표적입니다. 영화계에서는 이러한 작품들을 묶어 ‘스와시버클러 영화(swashbuckler film)’라고 흔히 부릅니다.' +
  '<br><br>' +
  '요즘은 칼싸움이 없는 현실 속 인물이나 상황에도 비유적으로 자주 씁니다. 겁 없이 공격적으로 경기를 펼치는 운동선수, 과감한 승부수로 판을 흔드는 사업가에게도 swashbuckling하다고 표현할 수 있습니다.' +
  '<br><br>' +
  'cf. daring(대담한)이 위험을 무릅쓰는 ‘용기’ 자체에 집중한다면, swashbuckling은 그 용기를 화려하게 뽐내는 ‘멋’과 ‘활극 같은 짜릿함’까지 함께 담고 있습니다.' +
  '<br><br>' +
  '<strong>자주 쓰는 표현</strong><br>' +
  'swashbuckling hero — (대담하고 화려한 활극의 주인공)<br>' +
  'swashbuckling adventure — (칼싸움과 모험이 가득한 활극)<br>' +
  'swashbuckling style — (거침없고 화려한 스타일)<br><br>' +
  '<strong>예문</strong><br>' +
  'The first one was Pirate Latitudes, a <mark>swashbuckling</mark> pirate thriller.<br>' +
  '(첫 번째 작품은 대담하고 화려한 해적 스릴러인 《Pirate Latitudes》였다.)<br><br>' +
  'This is stimulating, occasionally <mark>swashbuckling</mark>, stuff.<br>' +
  '(흥미진진하면서도 때로는 통쾌할 만큼 대담한 내용이다.)<br><br>' +
  'The players displayed a <mark>swashbuckling</mark> confidence.<br>' +
  '(선수들은 거침없고 화려한 자신감을 보여 주었다.)' +
  '</p></div>';

writeSeoPage('word-of-the-day', {
  title: TITLE,
  slug: 'swashbuckling',
  metaDescription: META,
  datePublished: '2026-11-25',
  message,
});

const noSpace = message.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '').length;
console.log(`wrote word-of-the-day/swashbuckling · no-space chars: ${noSpace}`);

const { API_BASE } = await import('./loadEnv.js');
const apiBase = (process.env.API_BASE || API_BASE || '').replace(/\/$/, '');
const password = process.env.WOTD_POST_PASSWORD || 'seed_password_swashbuckling';

const listRes = await fetch(`${apiBase}/wordofday`, {
  headers: { Accept: 'application/json' },
  signal: AbortSignal.timeout(60000),
});
const listData = await listRes.json();
if (!listRes.ok) throw new Error(listData.error || `list HTTP ${listRes.status}`);
const entry = (listData.entries || []).find((e) => String(e.slug || '') === 'swashbuckling');
if (!entry) throw new Error('swashbuckling not found in API');

const body = {
  id: entry._id,
  password,
  title: TITLE,
  message,
  nickname: entry.nickname || 'admin',
  isSecret: false,
  slug: 'swashbuckling',
  metaDescription: META,
};
const upRes = await fetch(`${apiBase}/wordofday-updatepost`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
  body: JSON.stringify(body),
  signal: AbortSignal.timeout(60000),
});
const upData = await upRes.json().catch(() => ({}));
if (!upRes.ok) throw new Error(upData.error || `update HTTP ${upRes.status}`);
console.log(`API synced: ${apiBase} id=${entry._id} msgLen=${String(upData.entry?.message || message).length}`);
