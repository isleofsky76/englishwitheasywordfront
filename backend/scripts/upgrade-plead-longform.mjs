/**
 * plead 최신본 동기화 스크립트
 * - 소스 오브 트루스: word-of-the-day/plead/index.html 의 post-message(.wotd-word)
 * - 목적: 로컬 SEO 파일과 API 본문을 동일하게 유지
 *
 * 사용:
 *   cd backend
 *   node scripts/upgrade-plead-longform.mjs
 *   node scripts/upgrade-plead-longform.mjs --sync-api
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeSeoPage } from './voca-seo.js';

const TITLE = 'plead | 애원하다, 간청하다';
const META =
  'plead 뜻과 예문. 애원하다, 간청하다, (법정에서 유·무죄를) 주장하다, 탄원하다, plead with, plead for, plead guilty / not guilty.';

function extractMessageFromIndex() {
  const __dirname = path.dirname(fileURLToPath(import.meta.url));
  const htmlPath = path.resolve(__dirname, '../../word-of-the-day/plead/index.html');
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
  slug: 'plead',
  metaDescription: META,
  datePublished: '2026-11-25',
  message,
});

console.log(`wrote word-of-the-day/plead · approx no-space chars: ${noSpace}`);
if (noSpace < 500) {
  console.warn('WARNING: under 500 — check whether content was truncated');
  process.exitCode = 1;
} else {
  console.log('OK >= 500');
}

async function syncApi() {
  const { API_BASE } = await import('./loadEnv.js');
  const apiBase = (process.env.API_BASE || API_BASE || 'http://localhost:3000').replace(/\/$/, '');
  const password = process.env.WOTD_POST_PASSWORD || 'seed_password_plead';

  const listRes = await fetch(`${apiBase}/wordofday`, {
    headers: { Accept: 'application/json' },
    signal: AbortSignal.timeout(60000),
  });
  const listData = await listRes.json();
  if (!listRes.ok) throw new Error(listData.error || `list HTTP ${listRes.status}`);
  const entry = (listData.entries || []).find((e) => String(e.slug || '') === 'plead');
  if (!entry) throw new Error('plead not found in API');

  const body = {
    id: entry._id,
    password,
    title: TITLE,
    message,
    nickname: entry.nickname || 'admin',
    isSecret: false,
    slug: 'plead',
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
