import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  console.error(`POSTS.json could not be copied from ${BOT_DIR}: ${(err as Error).message}`);
  process.exit(1);
}
const posts = JSON.parse(readFileSync(join(OUTPUT_DIR, 'POSTS.json'), 'utf-8')) as { posts?: unknown };
const list = Array.isArray(posts.posts) ? posts.posts : [];
if (list.length < 1 || list.length > 4) {
  console.error(`POSTS.json must name 1-4 posts, got ${list.length}`);
  process.exit(1);
}
for (const url of list) {
  if (typeof url !== 'string' || !/^https:\/\/(x\.com|twitter\.com)\/[^/]+\/status\/\d+$/.test(url)) {
    console.error(`Not an X status URL: ${url}`);
    process.exit(1);
  }
}
