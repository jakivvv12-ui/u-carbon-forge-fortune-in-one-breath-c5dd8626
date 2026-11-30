import { mkdirSync, writeFileSync } from 'node:fs';

const text = '2026: the tab you keep open becomes the thing you finish.';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

if (text.length < 1 || text.length > 80) {
  throw new Error('entry.txt must be 1-80 characters');
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outDir + '/entry.txt', text, 'utf8');
