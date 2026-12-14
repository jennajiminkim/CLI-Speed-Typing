'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const crypto = require('node:crypto');
const root = __dirname;
const scope = {window: {}};
vm.runInNewContext(fs.readFileSync(path.join(root, 'dist/key-sound-samples.js'), 'utf8'), scope);
const bank = scope.window.CLI_KEY_SOUND_SAMPLES;
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'docs/audio-sources.json'), 'utf8'));

function samples(encoded) {
  const bytes = Buffer.from(encoded, 'base64');
  const wave = [];
  for (let i = 0; i < bytes.length; i += 2) wave.push(bytes.readInt16LE(i) / 32768);
  return wave;
}

function brightness(hits) {
  let energy = 0;
  let differenceEnergy = 0;
  for (const encoded of hits) {
    const wave = samples(encoded);
    for (let i = 1; i < wave.length; i++) {
      energy += wave[i] ** 2;
      differenceEnergy += (wave[i] - wave[i - 1]) ** 2;
    }
  }
  return differenceEnergy / energy;
}

test('profiles use distinct recorded source hits', () => {
  const ceramic = new Set(manifest.clips.filter(c => c.profile === 'ceramic').map(c => c.source_file));
  const aluminum = manifest.clips.filter(c => c.profile === 'aluminum').map(c => c.source_file);
  assert.equal(ceramic.size, 6);
  assert.equal(aluminum.length, 6);
  assert.ok(aluminum.every(name => !ceramic.has(name)));
});

test('bright profile has a shorter envelope and substantially sharper waveform', () => {
  assert.ok(brightness(bank.aluminum.letter) > brightness(bank.ceramic.letter) * 3);
  assert.ok(samples(bank.aluminum.letter[0]).length < samples(bank.ceramic.letter[0]).length * .7);
});

test('all twelve clips match their manifest and leave per-hit headroom', () => {
  for (const profile of ['ceramic', 'aluminum']) {
    for (const kind of ['letter', 'delete', 'enter']) {
      const clips = manifest.clips.filter(c => c.profile === profile && c.kind === kind);
      const encoded = bank[profile][kind];
      assert.equal(encoded.length, kind === 'letter' ? 4 : 1);
      for (let i = 0; i < encoded.length; i++) {
        const bytes = Buffer.from(encoded[i], 'base64');
        const wave = samples(encoded[i]);
        assert.equal(crypto.createHash('sha256').update(bytes).digest('hex'), clips[i].pcm_sha256);
        assert.ok(wave.every(Number.isFinite));
        assert.ok(wave.some(value => Math.abs(value) > .05));
        assert.ok(Math.max(...wave.map(Math.abs)) <= .301);
        assert.ok(Math.abs(wave.length / 22050 - clips[i].duration_seconds) < 1 / 22050);
        assert.ok(Math.abs(wave[wave.length - 1]) < .003);
      }
    }
  }
});

test('Backspace stays shorter and Enter heavier within each profile', () => {
  for (const profile of ['ceramic', 'aluminum']) {
    const byKind = kind => manifest.clips.find(c => c.profile === profile && c.kind === kind);
    assert.ok(byKind('delete').duration_seconds < byKind('letter').duration_seconds);
    assert.ok(byKind('delete').peak_target < byKind('letter').peak_target);
    assert.ok(byKind('enter').duration_seconds > byKind('letter').duration_seconds);
    assert.ok(byKind('enter').peak_target > byKind('letter').peak_target);
  }
});
