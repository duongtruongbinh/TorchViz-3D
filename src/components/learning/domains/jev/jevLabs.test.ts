import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const lessons = 'src/content/learning/jev/';
const pages = readdirSync(lessons).filter((file) => file.endsWith('.vi.mdx')).map((file) => ({ file, text: readFileSync(lessons + file, 'utf8') }));
const labs = pages.filter(({ file }) => file.includes('-code-lab.'));
const python = (text: string) => [...text.matchAll(/```python\n(.*?)\n```/gs)].map((m) => m[1]).join('\n');

test('every Jev lesson has a lab right after it', () => {
  assert.equal(labs.length * 2, pages.length);
  pages.forEach(({ file }, i) => {
    assert.equal(file.includes('-code-lab.'), i % 2 === 1, file);
  });
});

test('every Jev lab on an open LLM writes the prompt the same way', () => {
  const prompt = (text: string) => python(text).match(/def make_prompt\(.*?add_generation_prompt=True\)/s)?.[0];
  const [api, first, ...others] = labs;
  assert.match(api.text, /TypeSafeClient/);
  assert.ok(prompt(first.text));
  for (const { file, text } of others) assert.equal(prompt(text), prompt(first.text), file);
});

test('Jev labs have real output and no placeholders left', () => {
  for (const { file, text } of labs) {
    assert.doesNotMatch(text, /^@[A-Z0-9]/m, file);
    assert.match(text, /```text\n/, file);
  }
});
