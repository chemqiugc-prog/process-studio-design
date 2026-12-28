import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';

const root = new URL('../', import.meta.url);
const read = path => readFileSync(new URL(path, root), 'utf8');
const css = read('assets/tokens.css');
const palettes = [...css.matchAll(/\{([^{}]*--ps-surface:[^{}]*)\}/g)].map(([, block]) =>
  Object.fromEntries([...block.matchAll(/--ps-([\w-]+):\s*(#[0-9a-f]{6});/gi)].map(([, key, hex]) => [key, hex]))
);
assert.equal(palettes.length, 3, 'Expected light, dark and system dark palettes');
const [light, dark, systemDark] = palettes;
assert.deepEqual(Object.keys(light).sort(), Object.keys(dark).sort());
assert.deepEqual(systemDark, dark, 'System dark differs from explicit dark');

function luminance(hex) {
  const [r, g, b] = hex.slice(1).match(/../g).map(pair => {
    const c = parseInt(pair, 16) / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return r * 0.2126 + g * 0.7152 + b * 0.0722;
}

for (const [name, palette] of Object.entries({ light, dark })) {
  for (const bg of ['surface', 'nav', 'active']) {
    const roles = ['text', 'muted', 'accent', 'success'];
    if (bg !== 'active') roles.push('warning', 'danger');
    for (const role of roles) {
      const a = luminance(palette[role]), b = luminance(palette[bg]);
      const ratio = (Math.max(a,b) + 0.05) / (Math.min(a,b) + 0.05);
      assert.ok(ratio >= 4.5, name + ': ' + role + ' on ' + bg + ' contrast ' + ratio.toFixed(2));
    }
  }
  console.log(name + ': ' + Object.keys(palette).length + ' colors, core text contrast OK');
}

const files = new Set(['assets/example.js', 'agents/openai.yaml']);
for (const asset of ['inter', 'jetbrains-mono', 'oxanium', 'lucide']) {
  files.add('assets/vendor/' + asset + '.LICENSE.txt');
}
for (const [file, pattern] of [
  ['SKILL.md', /\]\(([^)]+)\)/g],
  ['assets/example.html', /(?:src|href)="([^"]+)"/g],
  ['assets/example.css', /url\(["']?([^"')]+)["']?\)/g],
]) {
  for (const [, path] of read(file).matchAll(pattern)) {
    const url = new URL(path, new URL(file, root));
    assert.ok(url.href.startsWith(root.href), 'Expected local asset: ' + path);
    files.add(url.href.slice(root.href.length));
  }
}
for (const file of files) {
  const stat = statSync(new URL(file, root));
  assert.ok(stat.isFile() && stat.size > 0, 'Empty or missing file: ' + file);
}
console.log('Local assets, references and third-party notices OK');
