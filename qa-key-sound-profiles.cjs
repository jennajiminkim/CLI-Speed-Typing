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

test('the two recording-based presets declare source hashes and licenses', () => {
  assert.equal(manifest.external_recordings, true);
  assert.equal(manifest.revision, 'selected-keys-v1');
  assert.deepEqual(Object.keys(bank).sort(), ['aluminum', 'typewriter']);
  assert.equal(manifest.sources.length, 7);
  assert.equal(manifest.clips.length, 12);
  assert.ok(manifest.sources.every(source => /^[a-f0-9]{64}$/.test(source.sha256)));
  assert.ok(manifest.clips.every(clip => manifest.sources.some(source => source.sha256 === clip.source_sha256)));
  assert.ok(manifest.clips.filter(clip => clip.profile === 'aluminum').every(clip => clip.license === 'CC0-1.0'));
  assert.ok(manifest.clips.filter(clip => clip.profile === 'typewriter').every(clip => clip.license === 'CC-BY-4.0'));
});

test('recording-derived profiles have distinct clips and four letter variations each', () => {
  assert.equal(new Set(manifest.clips.map(clip => clip.pcm_sha256)).size, 12);
  for (const profile of ['aluminum', 'typewriter']) {
    assert.equal(new Set(bank[profile].letter).size, 4);
    assert.ok(manifest.clips.filter(clip => clip.profile === profile).every(clip => clip.duration_seconds <= .121));
  }
  const html = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
  assert.ok(!html.includes('<option value="ceramic">'));
  assert.ok(html.includes('href="AUDIO-LICENSE.txt"'));
});

test('all twelve clips match their manifest and leave per-hit headroom', () => {
  for (const profile of ['aluminum', 'typewriter']) {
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
        const rms = Math.sqrt(wave.reduce((sum, value) => sum + value * value, 0) / wave.length);
        assert.ok(rms <= clips[i].rms_target + .00003);
        assert.ok(Math.abs(wave.length / 22050 - clips[i].duration_seconds) < 1 / 22050);
        assert.ok(Math.abs(wave[wave.length - 1]) < .003);
      }
    }
  }
});

test('Backspace stays shorter and Enter heavier within each profile', () => {
  for (const profile of ['aluminum', 'typewriter']) {
    const byKind = kind => manifest.clips.find(c => c.profile === profile && c.kind === kind);
    assert.ok(byKind('delete').duration_seconds < byKind('letter').duration_seconds);
    assert.ok(byKind('delete').peak_target < byKind('letter').peak_target);
    assert.ok(byKind('enter').duration_seconds > byKind('letter').duration_seconds);
    assert.ok(byKind('enter').peak_target > byKind('letter').peak_target);
  }
});
