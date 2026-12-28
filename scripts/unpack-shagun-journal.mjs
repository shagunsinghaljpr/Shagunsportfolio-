import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const sourceHtmlPath = process.argv[2] || 'shagun-journal.html';
if (!existsSync(sourceHtmlPath)) {
  console.error(
    `Missing ${sourceHtmlPath}. Provide the full shagun-journal.html file path to unpack portraits and blog posts.`,
  );
  process.exit(1);
}

const html = readFileSync(sourceHtmlPath, 'utf8');
const raw = html.match(/<script type="application\/json" id="shagun-data">([\s\S]*?)<\/script>/);
if (!raw) {
  throw new Error('Missing <script type="application/json" id="shagun-data"> block.');
}

const { images, ...blog } = JSON.parse(raw[1]);
if (
  !images ||
  Object.keys(images).length !== 11 ||
  new Set((blog.posts || []).map((p) => p.slug)).size !== 18 ||
  (blog.posts || []).filter((p) => p.test).length !== 8
) {
  throw new Error('Incomplete journal payload: expected 11 WebPs, 18 unique posts, and 8 quizzes.');
}

const publicOut = 'public/shagun';
const dataOut = 'src/data/shagun-import';

function saveNonDestructive(file, data) {
  if (existsSync(file)) {
    const current = readFileSync(file);
    const next = Buffer.from(data);
    if (!current.equals(next)) {
      throw new Error(`Existing modifications detected in ${file}; aborting overwrite.`);
    }
    return;
  }
  writeFileSync(file, data, { flag: 'wx' });
}

const index = {};
const decoded = [];
for (let n = 1; n <= 11; n++) {
  const id = `P${String(n).padStart(2, '0')}`;
  const entry = images[id];
  if (!entry?.src?.startsWith('data:image/webp;base64,')) {
    throw new Error(`Missing WebP data URL for portrait ${id}`);
  }
  const { src, ...meta } = entry;
  const bytes = Buffer.from(src.split(',')[1], 'base64');
  if (
    bytes.toString('ascii', 0, 4) !== 'RIFF' ||
    bytes.toString('ascii', 8, 12) !== 'WEBP' ||
    bytes.readUInt32LE(4) + 8 !== bytes.length
  ) {
    throw new Error(`Invalid or truncated WebP payload for ${id}`);
  }
  const relPath = `portraits/${id}.webp`;
  index[id] = { ...meta, path: relPath };
  decoded.push([relPath, bytes]);
}

mkdirSync(join(publicOut, 'portraits'), { recursive: true });
mkdirSync(dataOut, { recursive: true });

for (const [relPath, bytes] of decoded) {
  saveNonDestructive(join(publicOut, relPath), bytes);
}
saveNonDestructive(join(dataOut, 'portraits.json'), JSON.stringify(index, null, 2));
saveNonDestructive(join(dataOut, 'blog-posts.json'), JSON.stringify(blog, null, 2));

console.log(`Verified & unpacked 11 WebPs into ${publicOut}/portraits and 18 posts into ${dataOut}`);
