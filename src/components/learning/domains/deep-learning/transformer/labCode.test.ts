import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';
import { labSetup } from './labCode.ts';

const lessons = 'src/content/learning/deep-learning/';
const labs = readdirSync(lessons)
  .filter((file) => /^1\.5\..*-code-lab\.vi\.mdx$/.test(file))
  .map((file) => ({ file, text: readFileSync(lessons + file, 'utf8') }));
const definitions = (code: string) => [...code.matchAll(/^(?:def|class) (\w+)|^([A-Z]\w*(?:, [A-Z]\w*)*) = /gm)].flatMap((m) => m[1] ?? m[2].split(', '));

test('every Transformer Code Lab runs without files outside the page', () => {
  assert.equal(labs.length, 18);
  for (const { file, text } of labs) assert.doesNotMatch(text, /urlretrieve|^from (?:common|data|gloss|task) import/m, file);
});

test('the setup block of a lab defines every shared name that the setup or the page uses', () => {
  const all = new Set(definitions(labSetup('skewed joined count task gloss').code));
  assert.ok(all.size > 30);
  for (const { file, text } of labs) {
    const python = [...text.matchAll(/```python\n(.*?)\n```/gs)].map((m) => m[1]).join('\n');
    const parts = text.match(/<LabSetup parts="([^"]+)" \/>/)?.[1];
    const setup = parts ? labSetup(parts).code : '';
    // Words inside comments and strings are not uses.
    const code = `${setup}\n${python}`.replace(/"""[\s\S]*?"""|"[^"\n]*"|#.*/g, '');
    const known = new Set([...definitions(setup), ...definitions(python)]);
    for (const name of all) {
      if (new RegExp(`(?<![.\\w])${name}\\(`).test(code)) assert.ok(known.has(name), `${file}: ${name} is not defined`);
    }
  }
});

test('setup puts imports first and rejects unknown parts', () => {
  const lines = labSetup('gloss').code.split('\n');
  const imports = lines.filter((line) => /^(import|from) /.test(line));
  assert.deepEqual(lines.slice(0, lines.indexOf('')), imports);
  assert.throws(() => labSetup('nothing'), /Unknown lab part/);
});
