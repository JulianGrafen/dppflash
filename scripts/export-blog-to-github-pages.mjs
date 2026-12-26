#!/usr/bin/env node
/**
 * Builds Next.js static export and copies pSEO blog pages into the GitHub Pages root (blog/<slug>/).
 * Merges _next/static so new chunks coexist with existing site assets.
 */
import { access, cp, mkdir, readdir, rm, rename } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { loadArticles, ROOT } from './pseo-lib.mjs';

const root = ROOT;
const qrApp = path.join(root, 'src/app/qr');
const qrStash = path.join(root, '.export-stash/qr');

function run(cmd, args, env = {}) {
  const r = spawnSync(cmd, args, {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, ...env },
  });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

async function stashQrRoute() {
  try {
    await access(qrApp);
  } catch {
    return;
  }
  await rm(qrStash, { recursive: true, force: true });
  await mkdir(path.dirname(qrStash), { recursive: true });
  await rename(qrApp, qrStash);
}

async function restoreQrRoute() {
  try {
    await rename(qrStash, qrApp);
  } catch {
    /* nothing to restore */
  }
}

/** Next export with distDir `.next-export` writes HTML into that folder, not `out/`. */
async function resolveExportRoot() {
  const candidates = [path.join(root, '.next-export'), path.join(root, 'out')];
  for (const dir of candidates) {
    try {
      await access(path.join(dir, 'blog'));
      return dir;
    } catch {
      /* try next */
    }
  }
  throw new Error('Static export not found — run STATIC_EXPORT=1 next build first');
}

async function mergeDir(src, dest) {
  await mkdir(dest, { recursive: true });
  await cp(src, dest, { recursive: true, force: true });
}

async function copyPseoBlogToRoot(exportRoot) {
  const articles = loadArticles();
  let copied = 0;
  for (const { data } of articles) {
    const slug = data.url_slug;
    const src = path.join(exportRoot, 'blog', slug, 'index.html');
    try {
      await access(src);
    } catch {
      throw new Error(`Missing export for blog/${slug}/index.html`);
    }
    const destDir = path.join(root, 'blog', slug);
    await mkdir(destDir, { recursive: true });
    await cp(src, path.join(destDir, 'index.html'));
    copied += 1;
    console.log(`Wrote blog/${slug}/index.html`);
  }
  const exportNext = path.join(exportRoot, '_next');
  try {
    await access(exportNext);
    await mergeDir(exportNext, path.join(root, '_next'));
    console.log('Merged _next/ from static export');
  } catch {
    console.warn('No _next/ in export — skipped asset merge');
  }
  return copied;
}

async function main() {
  await stashQrRoute();
  try {
    run('npm', ['run', 'build:app'], { STATIC_EXPORT: '1' });
    const exportRoot = await resolveExportRoot();
    const n = await copyPseoBlogToRoot(exportRoot);
    console.log(`\nDone: ${n} pSEO blog page(s) in repo root. Commit blog/ and _next/, then push.`);
  } finally {
    await restoreQrRoute();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});