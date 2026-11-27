const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const html = fs.readFileSync(path.join(__dirname, '..', 'index.html'), 'utf8');

test('uses the current GitHub profile totals everywhere', () => {
  assert.match(html, />75 REPOS · ⌀</);
  assert.match(html, />134 FOLLOWERS</);
  assert.match(
    html,
    /@Chasen-Liao <em data-github-profile-label>75 repos · 134 followers<\/em>/
  );
  assert.doesNotMatch(html, /70 REPOS|70 repos|125 FOLLOWERS|125 followers/);
  assert.doesNotMatch(html, /51 REPOS|51 repos|87 FOLLOWERS|87 followers/);
  assert.doesNotMatch(html, /52 REPOS|52 repos|88 FOLLOWERS|88 followers/);
});

test('uses the current stars for every popular GitHub project', () => {
  assert.match(html, /data-github-stars="pi-agent-desktop"[\s\S]*data-github-star-count>341<\/strong>[\s\S]*PI \/ DESKTOP/);
  assert.match(html, /data-github-stars="resume-skills"[\s\S]*data-github-star-count>50<\/strong>[\s\S]*RESUME \/ JD/);
  assert.match(html, /data-github-stars="Chasen-Skills"[\s\S]*data-github-star-count>33<\/strong>[\s\S]*SKILLS \/ TOOLING/);
  assert.match(html, /data-github-stars="grokbot-and-pi"[\s\S]*data-github-star-count>26<\/strong>[\s\S]*AGENT \/ RPC/);
  assert.match(html, /data-github-stars="Everything-claude-code-Doc"[\s\S]*data-github-star-count>17<\/strong>[\s\S]*ECC \/ GUIDE/);
  assert.match(html, /data-github-stars="pi-auto-compact"[\s\S]*data-github-star-count>12<\/strong>[\s\S]*PI \/ CONTEXT/);
  assert.match(html, /data-github-stars="pi-visualizer"[\s\S]*data-github-star-count>12<\/strong>[\s\S]*PI \/ VISUAL/);
  assert.doesNotMatch(html, /SuperMew|supermew/);
});

test('keeps the popular project summary in sync with GitHub stars', () => {
  assert.match(html, /data-github-popular-stars>491<\/span>/);
  assert.match(html, /popularProjectNames = \["pi-agent-desktop","resume-skills","Chasen-Skills","grokbot-and-pi","Everything-claude-code-Doc","pi-auto-compact","pi-visualizer"\]/);
  assert.match(html, /el\.textContent = popularStars;/);
});

test('sends the complete portfolio link to the works index', () => {
  assert.match(html, /<a class="work__all" href="works\.html">全部项目与站点/);
  assert.match(html, /<a href="works\.html">全部<\/a>/);
  assert.doesNotMatch(html, /chasenclog\.vercel\.app/);
  assert.match(html, /https:\/\/chasen-clog\.cc\.cd/);
  assert.match(html, /href="https:\/\/chasen-liao\.github\.io\/pi-agent-desktop\/"/);
});

test('includes the full popular project set', () => {
  assert.match(
    html,
    /<a class="wrow" data-cats="全部 Skills 工具链 Agent 实验 Pi 实测" href="https:\/\/github\.com\/Chasen-Liao\/Chasen-Skills"/
  );
  assert.match(html, /Chasen-Skills：个人 Agent Skills 集合/);
  assert.match(html, /面向 Pi、Claude Code 和 Antigravity 的 Agent Skills 集合/);
  assert.match(html, /07 PROJECTS · NOV 2026/);
});

test('marks every GitHub metric as a live-updatable field', () => {
  assert.match(html, /data-github-repos-label/);
  assert.match(html, /data-github-followers-label/);
  assert.match(html, /data-github-profile-label/);
  for (const repo of [
    'pi-agent-desktop',
    'resume-skills',
    'Chasen-Skills',
    'grokbot-and-pi',
    'Everything-claude-code-Doc',
    'pi-auto-compact',
    'pi-visualizer',
  ]) {
    assert.match(html, new RegExp(`data-github-stars="${repo}"`));
  }
});

test('refreshes GitHub metrics from two uncached public API requests', () => {
  assert.match(html, /var count = el\.querySelector\('\[data-github-star-count\]'\);[\s\S]*?count\.textContent = repo\.stargazers_count;/);
  assert.match(
    html,
    /fetch\('https:\/\/api\.github\.com\/users\/Chasen-Liao',\{cache:'no-store'/
  );
  assert.match(
    html,
    /fetch\('https:\/\/api\.github\.com\/users\/Chasen-Liao\/repos\?per_page=100',\{cache:'no-store'/
  );
  assert.match(html, /Promise\.all\(\[userRequest,reposRequest\]\)/);
});

test('keeps the static GitHub snapshot when live requests fail', () => {
  assert.match(html, /\.catch\(function\(\)\{\s*\/\* Keep the verified static snapshot\. \*\/\s*\}\);/);
});
