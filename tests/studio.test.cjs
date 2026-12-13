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

test('Chasen keeps both eyes level while idle, waving, blinking and dancing', () => {
  const vm = require('node:vm');
  const T = vm.runInNewContext(read('docs/studio/three.min.js') + '\nTHREE', { AbortController, console });
  const build = vm.runInNewContext(read('docs/studio/chasen.js') + '\nbuildChasen');
  // The real Three.js transform hierarchy works without a browser or GPU.
  function group(parent, x, y, z) {
    const node = new T.Group();
    node.position.set(x, y, z);
    parent.add(node);
    return node;
  }
  const shape = (parent, color, x, y, z) => group(parent, x, y, z);
  const { person, pose } = build({
    T, scene: new T.Scene(), sphere: new T.SphereGeometry(), group,
    ball: shape, tube: shape, mesh: (parent, geometry, ...args) => shape(parent, ...args)
  });
  const eye = name => person.getObjectByName(name).getWorldPosition(new T.Vector3());
  for (const [time, wave, dance, blink] of [[0,0,0,0], [1,1,0,0], [2,0,1,1], [3,0,-1,0]]) {
    pose(time, { x: 0, y: 0 }, wave, dance, blink);
    const left = eye('left-eye'), right = eye('right-eye');
    assert.ok(Math.abs(left.y - right.y) < 1e-6);
    assert.ok(left.distanceTo(right) > .5);
  }
});
