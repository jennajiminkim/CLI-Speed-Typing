'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = process.env.CLI_AUDIO_SOURCE_ROOT || __dirname;

// Exercise the real sound module with deterministic DOM/Web Audio test doubles.
// These checks verify routing and scheduling, not physical-device listening.
class Element {
  constructor(value = '') {
    this.value = value;
    this.disabled = false;
    this.hidden = false;
    this.open = false;
    this.textContent = 'Saved sound and volume';
    this.selectionStart = 0;
    this.selectionEnd = 0;
    this.handlers = new Map();
    this.attributes = new Map();
  }
  get valueAsNumber() { return Number(this.value); }
  get selectedOptions() { return [{textContent: this.value}]; }
  addEventListener(name, callback) {
    if (!this.handlers.has(name)) this.handlers.set(name, []);
    this.handlers.get(name).push(callback);
  }
  setAttribute(name, value) { this.attributes.set(name, value); }
  emit(name, detail = {}) {
    for (const fn of this.handlers.get(name) || []) fn({target: this, ...detail});
  }
  focus() {}
  showModal() { this.open = true; }
  close() { this.open = false; this.emit('close'); }
}

function harness({suspended = false, storageBlocked = false, savedPreset} = {}) {
  const ids = ['typing', 'keySound', 'keySoundVolume', 'keySoundVolumeValue',
    'settingsDialog', 'openSettings', 'previewSound', 'settingsNote', 'closeSettings',
    'arena', 'start', 'practice', 'retry'];
  const elements = Object.fromEntries(ids.map(id => [id, new Element()]));
  elements.keySound.value = 'aluminum';
  elements.keySoundVolume.value = '100';
  const document = new Element();
  document.getElementById = id => elements[id];
  let context;
  let resolveResume;
  let rejectResume;
  const stored = new Map(savedPreset ? [['cli-key-sound', savedPreset]] : []);
  class AudioContext {
    constructor() {
      context = this;
      this.state = suspended ? 'suspended' : 'running';
      this.currentTime = 0;
      this.sampleRate = 44100;
      this.destination = {};
      this.sources = [];
      this.gains = [];
      this.failNextStart = false;
    }
    createGain() {
      const automation = [];
      const gain = {
        value: 1,
        cancelScheduledValues(time) { automation.push(['cancel', time]); },
        setValueAtTime(value, time) { this.value = value; automation.push(['set', value, time]); },
        linearRampToValueAtTime(value, time) { this.value = value; automation.push(['ramp', value, time]); }
      };
      const node = {gain, automation, connect() {}};
      this.gains.push(node);
      return node;
    }
    createBuffer(channels, length, sampleRate) {
      const data = new Float32Array(length);
      return {duration: length / sampleRate, getChannelData: () => data};
    }
    createBufferSource() {
      const owner = this;
      const source = {
        started: false, stopped: false, disconnected: false, ended: false,
        connect() {},
        disconnect() { this.disconnected = true; },
        start() {
          if (owner.failNextStart) { owner.failNextStart = false; throw Error('Unavailable output'); }
          this.started = true;
          this.endsAt = owner.currentTime + this.buffer.duration;
        },
        stop() { this.stopped = true; this.ended = true; this.onended?.(); }
      };
      this.sources.push(source);
      return source;
    }
    resume() {
      return new Promise((resolve, reject) => {
        resolveResume = () => { this.state = 'running'; resolve(); };
        rejectResume = reject;
      });
    }
    advance(seconds) {
      this.currentTime += seconds;
      for (const source of this.sources) {
        if (source.started && !source.ended && source.endsAt <= this.currentTime) {
          source.ended = true;
          source.onended?.();
        }
      }
    }
  }
  const scope = {
    document, window: {AudioContext},
    atob: value => Buffer.from(value, 'base64').toString('binary'),
    localStorage: {
      getItem(key) { if (storageBlocked) throw Error('Storage blocked'); return stored.get(key) ?? null; },
      setItem(key, value) { if (storageBlocked) throw Error('Storage blocked'); stored.set(key, value); }
    }
  };
  vm.createContext(scope);
  for (const file of ['dist/key-sound-samples.js', 'dist/key-sound.js']) {
    vm.runInContext(fs.readFileSync(path.join(root, file), 'utf8'), scope);
  }
  function select(material) {
    elements.keySound.value = material;
    elements.keySound.emit('change');
  }
  function volume(percent) {
    elements.keySoundVolume.value = String(percent);
    elements.keySoundVolume.emit('input');
  }
  function input(inputType = 'insertText', detail = {}) {
    elements.typing.emit('input', {inputType, ...detail});
  }
  return {
    elements, document, stored, select, volume, input,
    get context() { return context; },
    get hits() { return context?.sources.filter(source => source.started) || []; },
    resolveResume: () => resolveResume(), rejectResume: () => rejectResume(Error('Suspended')),
    drain: () => context.advance(1)
  };
}

const settle = () => new Promise(resolve => setImmediate(resolve));

test('volume follows a squared curve with a 12 ms smoothing ramp and exact mute target', () => {
  const h = harness();
  h.input();
  for (const percent of [100, 75, 50, 25, 0]) {
    h.volume(percent);
    assert.equal(h.context.gains[0].gain.value, (percent / 100) ** 2);
    assert.deepEqual(h.context.gains[0].automation.at(-1), ['ramp', (percent / 100) ** 2, .012]);
  }
  const before = h.hits.length;
  h.input();
  assert.equal(h.hits.length, before);
  assert.equal(h.elements.keySoundVolume.attributes.get('aria-valuetext'), '0%');
  h.elements.keySoundVolume.emit('change');
  assert.equal(h.stored.get('cli-key-sound-volume'), '0');
});

test('every preset caps a rapid 100-event burst at three simultaneous voices', () => {
  for (const material of ['aluminum', 'typewriter']) {
    const h = harness();
    h.select(material);
    h.drain();
    const before = h.hits.length;
    for (let i = 0; i < 100; i++) h.input();
    assert.equal(h.hits.length - before, 3, material);
    assert.ok(h.hits.filter(source => !source.ended).length <= 3);
  }
});

test('ended sources disconnect and release capacity for the next keys', () => {
  const h = harness();
  for (let i = 0; i < 3; i++) h.input();
  h.drain();
  assert.ok(h.hits.every(source => source.disconnected));
  for (let i = 0; i < 3; i++) h.input();
  assert.equal(h.hits.length, 6);
});

test('preset changes and Off stop the previous tails and preserve stored preferences', () => {
  const h = harness();
  h.input();
  const previous = h.hits[0];
  h.select('aluminum');
  assert.equal(previous.stopped, true);
  assert.equal(h.stored.get('cli-key-sound'), 'aluminum');
  h.select('off');
  assert.ok(h.hits.every(source => source.stopped));
  assert.equal(h.elements.previewSound.disabled, true);
});

test('hidden tabs stop existing sounds and resume ordinary input after returning', () => {
  const h = harness();
  h.input();
  h.document.hidden = true;
  h.document.emit('visibilitychange');
  assert.equal(h.hits[0].stopped, true);
  h.input();
  assert.equal(h.hits.length, 1);
  h.document.hidden = false;
  h.document.emit('visibilitychange');
  h.input();
  assert.equal(h.hits.length, 2);
});

test('a pending resume plays only the latest requested preset once', async () => {
  const h = harness({suspended: true});
  h.input();
  h.select('typewriter');
  h.resolveResume();
  await settle();
  assert.equal(h.hits.length, 1);
  assert.ok(Math.abs(h.hits[0].buffer.duration - 5600 / 48000) < 1 / 22050);
});

test('muting invalidates a pending sound even if volume is restored before resume', async () => {
  const h = harness({suspended: true});
  h.input();
  h.volume(0);
  h.volume(50);
  h.resolveResume();
  await settle();
  assert.equal(h.hits.length, 0);
  h.input();
  assert.equal(h.hits.length, 1);
});

test('input routes one cue per edit or Enter and ignores composition and disabled input', () => {
  const h = harness();
  h.input(); h.drain();
  h.input('deleteContentBackward'); h.drain();
  h.elements.typing.emit('keydown', {key: 'Enter'}); h.drain();
  h.elements.typing.emit('keydown', {key: 'Backspace'}); h.drain();
  const durations = h.hits.map(source => source.buffer.duration);
  assert.equal(durations.length, 4);
  assert.ok(durations[1] < durations[0] && durations[2] > durations[0]);
  h.input('insertText', {isComposing: true});
  h.elements.typing.emit('keydown', {key: 'Enter', repeat: true});
  h.elements.typing.disabled = true;
  h.input();
  assert.equal(h.hits.length, 4);
});

test('the recorded retro preset rotates three distinct cached letter buffers', () => {
  const h = harness();
  h.select('typewriter'); h.drain();
  const buffers = [];
  for (let i = 0; i < 4; i++) {
    h.input(); buffers.push(h.hits.at(-1).buffer); h.drain();
  }
  assert.equal(new Set(buffers.slice(0, 3)).size, 3);
  assert.equal(buffers[0], buffers[3]);
});

test('audio or storage failure stays isolated and a failed source leaves no occupied voice', async () => {
  const h = harness({storageBlocked: true});
  h.input(); h.drain();
  h.context.failNextStart = true;
  assert.doesNotThrow(() => h.input());
  assert.equal(h.context.sources.at(-1).disconnected, true);
  for (let i = 0; i < 3; i++) h.input();
  assert.equal(h.hits.filter(source => !source.ended).length, 3);
  const suspended = harness({suspended: true});
  suspended.input(); suspended.rejectResume(); await settle();
  assert.equal(suspended.hits.length, 0);
});

test('a saved ceramic preference migrates to aluminum while Off remains Off', () => {
  const old = harness({savedPreset: 'ceramic'});
  assert.equal(old.elements.keySound.value, 'aluminum');
  assert.equal(old.stored.get('cli-key-sound'), 'aluminum');
  old.input();
  assert.equal(old.hits.length, 1);
  const muted = harness({savedPreset: 'off'});
  muted.input();
  assert.equal(muted.elements.keySound.value, 'off');
  assert.equal(muted.hits.length, 0);
});
