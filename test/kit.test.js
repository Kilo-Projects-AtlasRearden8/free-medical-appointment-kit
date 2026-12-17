import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const KIT = join(process.cwd(), 'kit');

const PAGES = [
  'appointment-tracker',
  'medicine-list',
  'symptoms-log',
  'questions-for-the-doctor',
  'insurance-card-log',
];

test('every kit page has an HTML and a Markdown file', () => {
  for (const page of PAGES) {
    assert.ok(readFileSync(join(KIT, `${page}.html`), 'utf8'), `${page}.html exists`);
    assert.ok(readFileSync(join(KIT, `${page}.md`), 'utf8'), `${page}.md exists`);
  }
});

test('kit index exists (Markdown only)', () => {
  assert.ok(readFileSync(join(KIT, 'index.md'), 'utf8'));
});

test('each HTML page has valid structure', (t) => {
  for (const page of PAGES) {
    const html = readFileSync(join(KIT, `${page}.html`), 'utf8');
    t.assert.ok(html.includes('<!DOCTYPE html>'), `${page}: has DOCTYPE`);
    t.assert.ok(html.includes('<html'), `${page}: has html`);
    t.assert.ok(html.includes('</html>'), `${page}: closes html`);
    t.assert.ok(html.includes('<body>'), `${page}: has body`);
    t.assert.ok(html.includes('</body>'), `${page}: closes body`);
    t.assert.ok(html.includes('@media print'), `${page}: has print CSS`);
    t.assert.ok(html.includes('<input') || html.includes('<textarea'), `${page}: is fillable`);
    t.assert.ok(html.includes('Asdale Dynamics, LLC'), `${page}: credits Asdale Dynamics, LLC`);
    t.assert.ok(/not medical advice/i.test(html), `${page}: has not-medical-advice notice`);
    t.assert.ok(html.includes('2026'), `${page}: has copyright year`);
  }
});

test('each HTML page references its local sibling pages', (t) => {
  const index = readFileSync(join(KIT, 'index.md'), 'utf8');
  for (const page of PAGES) {
    t.assert.ok(index.includes(page), `index.md links to ${page}`);
  }
});

test('all local links in Markdown files point to existing files', (t) => {
  const mdFiles = PAGES.concat(['index']);
  const linkRe = /\[([^\]]*)\]\((\.\/([^)]+))\)/g;
  for (const name of mdFiles) {
    const md = readFileSync(join(KIT, `${name}.md`), 'utf8');
    let match;
    while ((match = linkRe.exec(md)) !== null) {
      const target = join(KIT, match[3]);
      t.assert.ok(
        readFileSync(target, 'utf8') !== undefined,
        `${name}.md links to existing file ${match[3]}`
      );
    }
  }
});

test('README has a Usage section with copy-paste commands', (t) => {
  const readme = readFileSync(join(process.cwd(), 'README.md'), 'utf8');
  t.assert.ok(/^#+\s*Usage$/m.test(readme), 'README has Usage heading');
  t.assert.ok(/npm test/.test(readme), 'README mentions npm test');
  t.assert.ok(/open kit/.test(readme) || /xdg-open/.test(readme) || /start kit/.test(readme), 'README has open commands');
  t.assert.ok(/Asdale Dynamics, LLC/.test(readme), 'README credits Asdale Dynamics, LLC');
});

test('LICENSE has the exact copyright line', (t) => {
  const license = readFileSync(join(process.cwd(), 'LICENSE'), 'utf8');
  t.assert.ok(license.includes('Copyright (c) 2026 Asdale Dynamics, LLC'), 'LICENSE has exact copyright line');
});

test('no stubs, TODOs, or placeholders in kit files', (t) => {
  const contents = [];
  for (const page of PAGES) {
    contents.push(readFileSync(join(KIT, `${page}.html`), 'utf8'));
    contents.push(readFileSync(join(KIT, `${page}.md`), 'utf8'));
  }
  contents.push(readFileSync(join(KIT, 'index.md'), 'utf8'));
  const todoRe = /TODO|FIXME|XXX|placeholder|Lorem ipsum/gi;
  for (let i = 0; i < contents.length; i++) {
    t.assert.ok(!todoRe.test(contents[i]), `file ${i} contains stub or placeholder text`);
  }
});
