const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const works = fs.readFileSync(path.join(__dirname, '..', 'works.html'), 'utf8');

test('lists all popular projects and the confirmed live destinations', () => {
  assert.match(works, /09 DESTINATIONS/);
  assert.match(works, /href="https:\/\/chasen-liao\.github\.io\/pi-agent-desktop\/"/);
  assert.match(works, /href="https:\/\/github\.com\/Chasen-Liao\/resume-skills"/);
  assert.match(works, /href="https:\/\/github\.com\/Chasen-Liao\/Chasen-Skills"/);
  assert.match(works, /href="https:\/\/github\.com\/Chasen-Liao\/grokbot-and-pi"/);
  assert.match(works, /href="https:\/\/github\.com\/Chasen-Liao\/Everything-claude-code-Doc"/);
  assert.match(works, /href="https:\/\/github\.com\/Chasen-Liao\/pi-auto-compact"/);
  assert.match(works, /href="https:\/\/pi-visualizer-lemon\.vercel\.app\/"/);
  assert.match(works, /href="https:\/\/chasen-liao\.github\.io\/FOMO\/"/);
  assert.match(works, /href="https:\/\/chasen-clog\.cc\.cd\/"/);
  assert.match(works, /持续更新/);
  assert.doesNotMatch(works, /SuperMew|supermew|chasenclog\.vercel\.app/);
});
