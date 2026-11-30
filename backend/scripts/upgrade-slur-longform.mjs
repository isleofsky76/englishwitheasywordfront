/**
 * slur 블로그 장문 동기화
 * - 소스: word-of-the-day-drafts/slur.md
 * - 양식: .cursor/rules/word-of-the-day-blog.mdc
 * - writeSeoPage 후 voca-seo.js WOTD jsVersion = ASSET_VER(wotd5) 유지
 *
 *   cd backend && node scripts/upgrade-slur-longform.mjs
 */
import { writeSeoPage } from './voca-seo.js';

const TITLE = 'slur | 불분명하게 발음하다; 비방하는 말';
const META =
  'slur 뜻과 예문. 혀가 꼬여 불분명하게 말하다, 비방·중상, slur one\'s words, cast a slur on, racial slur.';

const message =
  '<div class="wotd-word">' +
  '<img class="wotd-hero-image" src="/resources/slur.png" alt="slur" loading="lazy">' +
  '<span class="wotd-ipa">/slɜː(r)/</span>' +
  '<span class="wotd-ipa-ko">슬러</span>' +
  '<div class="wotd-pos" data-pos="동사, 명사" data-primary="1">' +
  '<span class="wotd-meaning">불분명하게 발음하다; 비방하는 말</span>' +
  '<span class="wotd-meaning-sub">(술에 취하거나 피곤해서) 혀가 꼬부라지다 / 비방[중상](하는 말)</span>' +
  '</div>' +
  '<p class="wotd-nuance">' +
  '촛불이 일렁이는 아늑한 와인 바, 검은 셔츠를 입은 여성이 오른손에 와인잔을 위태롭게 든 채 두 눈을 반쯤 감고 무언가를 열심히 말하고 있습니다. 술기운이 잔뜩 오른 듯 고개가 살짝 기울어져 있고 왼손을 허공에 내저으며 혀 꼬인 목소리로 말을 이어가자, 곁에 있던 단발머리 여성과 남성이 걱정스러운 표정으로 그녀의 어깨를 부축하며 살핍니다. 취기에 젖어 불분명하게 말을 하고 있습니다(her speech was slurred).' +
  '<br><br>' +
  'slur는 동사로 쓰일 때 (보통 술에 취하거나 피곤해서) 불분명하게 발음[말]하다, 즉 단어와 단어 사이의 경계가 흐려져 혀가 꼬부라진 채 뭉개지듯 말하는 상태를 뜻합니다.' +
  '<br><br>' +
  '음악에서는 음과 음 사이를 끊지 않고 부드럽게 이어서 연주한다는 뜻으로도 쓰입니다.' +
  '<br><br>' +
  '명사로 쓰일 때는 전혀 다른 무게감을 지니며 비방[중상](하는 말), 즉 상대방의 명예나 인격을 깎아내리는 모욕적인 표현을 가리킵니다. 특히 인종, 성별, 출신 등 특정 집단을 비하하는 혐오 표현(racial slur 등)을 말할 때 현대 영어에서 매우 자주 쓰입니다.' +
  '<br><br>' +
  '이 단어는 15세기 중반 중세 영어 방언에서 ‘묽은 진흙(thin or fluid mud)’을 뜻하던 말(slore)에서 유래했습니다. 1600년경 ‘문질러 더럽히다(smear, soil)’라는 동사와 ‘고의적인 모욕·비방(deliberate slight, disparaging remark)’이라는 명사로 쓰이기 시작했습니다. 또한 18세기 중반 음악에서 음을 부드럽게 이어 연주하는 뜻으로, 19세기 초에는 ‘말을 불분명하게 하다(indistinct speech)’라는 뜻으로 사용되었습니다. (출처: Online Etymology Dictionary)' +
  '<br><br>' +
  'cf. mumble(중얼거리다)이 입을 제대로 벌리지 않고 목소리를 작게 내어 알아듣기 힘든 것에 초점을 둔다면, slur는 술이나 졸음, 피로 등으로 인해 혀와 입 근육이 풀려 발음 자체가 뭉개지고 꼬이는 현상에 집중합니다.' +
  '<br><br>' +
  '<strong>자주 쓰는 표현</strong><br>' +
  "slur one's words — (혀가 꼬여 말을 불분명하게 하다)<br>" +
  'cast a slur on ~ — (~에 비방하다, ~의 명예를 훼손하다)<br>' +
  'racial slur — (인종차별적 비하 발언)<br><br>' +
  '<strong>예문</strong><br>' +
  'She had drunk too much and her speech was <mark>slurred</mark>.<br>' +
  '(그녀는 술을 너무 많이 마셔서 발음이 분명하지 않았다.)<br><br>' +
  'She had dared to cast a <mark>slur</mark> on his character.<br>' +
  '(그녀가 대담하게도 그의 인격에 대한 비방을 했었다.)<br><br>' +
  'He was so tired that he began to <mark>slur</mark> his words.<br>' +
  '(그는 너무 피곤해서 혀가 꼬여 말을 불분명하게 하기 시작했다.)' +
  '</p></div>';

writeSeoPage('word-of-the-day', {
  title: TITLE,
  slug: 'slur',
  metaDescription: META,
  datePublished: '2026-11-15',
  message,
});

const noSpace = message.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '').length;
console.log(`wrote word-of-the-day/slur · no-space chars: ${noSpace}`);

const { API_BASE } = await import('./loadEnv.js');
const apiBase = (process.env.API_BASE || API_BASE || '').replace(/\/$/, '');
const password = process.env.WOTD_POST_PASSWORD || 'seed_password_slur';

const listRes = await fetch(`${apiBase}/wordofday`, {
  headers: { Accept: 'application/json' },
  signal: AbortSignal.timeout(60000),
});
const listData = await listRes.json();
if (!listRes.ok) throw new Error(listData.error || `list HTTP ${listRes.status}`);
const entry = (listData.entries || []).find((e) => String(e.slug || '') === 'slur');
if (!entry) throw new Error('slur not found in API');

const body = {
  id: entry._id,
  password,
  title: TITLE,
  message,
  nickname: entry.nickname || 'admin',
  isSecret: false,
  slug: 'slur',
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
