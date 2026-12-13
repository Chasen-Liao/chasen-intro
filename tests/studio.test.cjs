const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');
const home = read('index.html');
const studio = read('docs/studio/index.html');
const orbit = read('docs/orbit/index.html');

test('home, studio and orbit provide a round trip without WebGL', () => {
  assert.match(home, /href="docs\/studio\/index.html"/);
  assert.match(studio, /href="\.\.\/orbit\/index.html"/);
  assert.match(orbit, /href="\.\.\/studio\/index.html"/);
  assert.match(studio, /href="\.\.\/\.\.\/index.html"/);
  for (const [, asset] of studio.matchAll(/(?:src|href)="([^"]+)"/g)) {
    if (/^(https:|mailto:)/.test(asset)) continue;
    const file = path.resolve(__dirname, '../docs/studio', asset.split('#')[0]);
    assert.ok(fs.statSync(file).isFile(), asset);
  }
});

test('each studio menu item has HTML content and links matching the portfolio', () => {
  const panels = [...studio.matchAll(/data-open="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(panels.sort(), ['about', 'contact', 'notes', 'work']);
  for (const id of panels) {
    const panel = studio.split('<template id="' + id + '">')[1]?.split('</template>')[0];
    assert.match(panel, /<a href="/);
    for (const [, link] of panel.matchAll(/href="((?:https:|mailto:)[^"]+)"/g)) {
      assert.ok(home.includes('href="' + link + '"'), link);
    }
  }
});

test('the orbit contains every project from the studio computer', () => {
  const panel = studio.split('<template id="work">')[1].split('</template>')[0];
  for (const [, link] of panel.matchAll(/href="(https:[^"]+)"/g)) {
    assert.ok(orbit.includes(link), link);
  }
});

test('radio requires a gesture and stops scheduling music when the tab is hidden', () => {
  const vm = require('node:vm');
  const events = {};
  const pending = new Set();
  const changes = [];
  let notes = 0;
  class AudioContext {
    currentTime = 0;
    resume() {}
    createGain() {
      return {
        gain: { setValueAtTime() {}, linearRampToValueAtTime() {},
          exponentialRampToValueAtTime() {}, setTargetAtTime() {} },
        connect() {}, disconnect() {}
      };
    }
    createOscillator() {
      return { frequency: {}, connect: gain => gain, start: () => notes++, stop() {} };
    }
  }
  const listen = (event, fn) => { events[event] = fn; };
  const document = { hidden: false, addEventListener: listen };
  const context = {
    window: { AudioContext, addEventListener: listen }, document,
    setTimeout(fn, delay) {
      if (delay < 1000) return fn();
      pending.add(fn);
      return fn;
    },
    clearTimeout: fn => pending.delete(fn)
  };
  const radio = vm.runInNewContext(read('docs/studio/interactions.js') + '\ncreateRadio', context);
  const button = { hidden: true, setAttribute(name, value) { this[name] = value; } };
  radio(button, playing => changes.push(playing));
  assert.equal(notes, 0);
  assert.equal(button.hidden, false);
  button.onclick();
  assert.ok(notes > 0);
  assert.equal(pending.size, 1);
  document.hidden = true;
  events.visibilitychange();
  document.hidden = false;
  events.visibilitychange();
  assert.equal(button['aria-pressed'], 'false');
  assert.equal(pending.size, 0);
  assert.deepEqual(changes, [true, false]);
});
