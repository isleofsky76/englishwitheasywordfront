/**
 * Empty SEO shells (#post-message empty):
 *  1) Restore eloquent from backend/scripts/eloquent-api-data.json
 *  2) noindex the rest (orphan HTML with no API message)
 *
 *   cd backend
 *   node scripts/fix-empty-seo-shells.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { writeSeoPage, FRONTEND_ROOT } from './voca-seo.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const csvPath = path.join(__dirname, '..', 'ADSENSE_SHORT_POSTS_UNDER_1000.csv');
const eloquentJson = path.join(__dirname, 'eloquent-api-data.json');

function loadEmptyShells() {
  const text = fs.readFileSync(csvPath, 'utf8');
  const lines = text.split(/\r?\n/).slice(1).filter(Boolean);
  const out = [];
  for (const line of lines) {
    const parts = line.split(',');
    if (parts[4] !== 'empty-shell') continue;
    out.push({ board: parts[0], slug: parts[1] });
  }
  return out;
}

function setNoindex(html) {
  if (/name=["']robots["']/i.test(html)) {
    return html.replace(
      /<meta\s+name=["']robots["']\s+content=["'][^"']*["']\s*\/?>/i,
      '<meta name="robots" content="noindex, follow">'
    );
  }
  return html.replace(
    /<meta\s+charset=["']UTF-8["']\s*\/?>/i,
    (m) => `${m}\n    <meta name="robots" content="noindex, follow">`
  );
}

function main() {
  const shells = loadEmptyShells();
  console.log(`빈 껍데기 ${shells.length}개 · root ${FRONTEND_ROOT}`);

  // 1) eloquent restore
  if (fs.existsSync(eloquentJson)) {
    const data = JSON.parse(fs.readFileSync(eloquentJson, 'utf8'));
    const message = String(data.message || '').trim();
    if (message) {
      writeSeoPage('word-of-the-day', {
        title: data.title || 'eloquent',
        slug: data.slug || 'eloquent',
        metaDescription: data.metaDescription || 'eloquent 뜻과 예문',
        datePublished: '2026-09-29',
        message,
      });
      console.log('✓ restored word-of-the-day/eloquent from eloquent-api-data.json');
    }
  }

  let noindexed = 0;
  let missing = 0;
  for (const { board, slug } of shells) {
    if (board === 'word-of-the-day' && slug === 'eloquent') continue; // restored
    const filePath = path.join(FRONTEND_ROOT, board, slug, 'index.html');
    if (!fs.existsSync(filePath)) {
      missing++;
      console.log(`  ? missing ${board}/${slug}`);
      continue;
    }
    const html = fs.readFileSync(filePath, 'utf8');
    const next = setNoindex(html);
    if (next !== html) {
      fs.writeFileSync(filePath, next, 'utf8');
      noindexed++;
      console.log(`  ✓ noindex ${board}/${slug}`);
    } else {
      console.log(`  · unchanged ${board}/${slug}`);
    }
  }

  console.log(`\n완료: eloquent 복구 1 · noindex ${noindexed} · missing ${missing}`);
}

main();
