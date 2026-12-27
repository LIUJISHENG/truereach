import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const MARKER = '/* truereach-l7-dpr-patch */';

function patchFile(rel, fn) {
  const full = resolve(ROOT, rel);
  if (!existsSync(full)) return;
  const src = readFileSync(full, 'utf8');
  if (src.includes(MARKER)) return;
  const next = fn(src);
  if (next && next !== src) writeFileSync(full, next, 'utf8');
}

patchFile('node_modules/@antv/l7-utils/es/index.js', (src) => {
  const anchor = 'import * as DOM from "./dom";';
  if (!src.includes(anchor)) return src;
  return src.replace(
    anchor,
    [
      MARKER,
      'import * as DOMNamespace from "./dom";',
      'const DOM = { ...DOMNamespace };',
      'Object.defineProperty(DOM, "DPR", {',
      '  enumerable: true, configurable: true,',
      '  get() { return typeof window === "undefined" ? 1 : (window.devicePixelRatio || 1); }',
      '});',
    ].join('\n'),
  );
});
console.log('[patch-l7-dpr] done');
