/**
 * animosity 최신본 동기화 스크립트
 * - 소스 오브 트루스: word-of-the-day/animosity/index.html 의 post-message(.wotd-word)
 * - 목적: 로컬 SEO 파일과 API 본문을 동일하게 유지
 *
 * 사용:
 *   cd backend
 *   node scripts/upgrade-animosity-longform.mjs
 *   node scripts/upgrade-animosity-longform.mjs --sync-api
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeSeoPage } from './voca-seo.js';

const TITLE = 'animosity | 증오, 적개심, 원한';
const META =
  'animosity 뜻과 예문. 증오, 적개심, 원한, 강한 미움·적대감, animosity towards / toward, animosity between.';

function extractMessageFromIndex() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const htmlPath = path.resolve(__dirname, '../../word-of-the-day/animosity/index.html');
  const html = fs.readFileSync(htmlPath, 'utf8');

  const startToken = '<div id="post-message" class="post-message-body">';
  const start = html.indexOf(startToken);
  if (start < 0) throw new Error('post-message start not found');

  const articleEnd = html.indexOf('</article>', start);
  if (articleEnd < 0) throw new Error('article end not found');

  const inner = html.slice(start + startToken.length, articleEnd);
  const lastDivClose = inner.lastIndexOf('</div>');
  if (lastDivClose < 0) throw new Error('post-message closing div not found');

  return inner.slice(0, lastDivClose).trim();
}

const message = extractMessageFromIndex();

const noSpace = message.replace(/<[^>]+>/g, ' ').replace(/\s+/g, '').length;

writeSeoPage('word-of-the-day', {
  title: TITLE,
  slug: 'animosity',
  metaDescription: META,
  datePublished: '2026-11-25',
  message,
});

console.log(`wrote word-of-the-day/animosity · approx no-space chars: ${noSpace}`);
if (noSpace < 700) {
  console.warn('WARNING: under 700 — check whether content was truncated');
  process.exitCode = 1;
} else {
  console.log('OK >= 700');
}

async function syncApi() {
  const { API_BASE } = await import('./loadEnv.js');
  const apiBase = (process.env.API_BASE || API_BASE || 'http://localhost:3000').replace(/\/$/, '');
  const password = process.env.WOTD_POST_PASSWORD || 'seed_password_animosity';

  const listRes = await fetch(`${apiBase}/wordofday`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(60000),
  });
  const listData = await listRes.json();
  if (!listRes.ok) throw new Error(listData.error || `list HTTP ${listRes.status}`);
  const entry = (listData.entries || []).find((e) => String(e.slug || '') === 'animosity');
  if (!entry) throw new Error('animosity not found in API');

  const body = {
    id: entry._id,
    password,
    title: TITLE,
    message,
    nickname: entry.nickname || 'admin',
    isSecret: false,
    slug: 'animosity',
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
}

if (process.argv.includes('--api') || process.argv.includes('--sync-api')) {
  syncApi().catch((err) => {
    console.error('API sync failed:', err.message);
    process.exitCode = 1;
  });
}
