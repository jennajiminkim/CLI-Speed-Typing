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
  assert.equal(manifest.revision, 'selected-keys-v2');
  assert.deepEqual(Object.keys(bank).sort(), ['aluminum', 'typewriter']);
  assert.equal(manifest.sources.length, 10);
  assert.equal(manifest.clips.length, 11);
  assert.ok(manifest.sources.every(source => /^[a-f0-9]{64}$/.test(source.sha256)));
  assert.ok(manifest.clips.every(clip => manifest.sources.some(source => source.sha256 === clip.source_sha256)));
  assert.ok(manifest.clips.filter(clip => clip.profile === 'aluminum').every(clip => clip.license === 'CC0-1.0'));
  assert.ok(manifest.clips.filter(clip => clip.profile === 'typewriter').every(clip => clip.license === 'CC0-1.0'));
});

test('recording-derived profiles have four Aluminum and three Retro letter variations', () => {
  assert.equal(new Set(manifest.clips.map(clip => clip.pcm_sha256)).size, 11);
  for (const profile of ['aluminum', 'typewriter']) {
    assert.equal(new Set(bank[profile].letter).size, profile === 'typewriter' ? 3 : 4);
    const maximum = profile === 'typewriter' ? 1 : .121;
    assert.ok(manifest.clips.filter(clip => clip.profile === profile).every(clip => clip.duration_seconds <= maximum));
  }
  const html = fs.readFileSync(path.join(root, 'dist/index.html'), 'utf8');
  assert.ok(!html.includes('<option value="ceramic">'));
  assert.ok(html.includes('href="AUDIO-LICENSE.txt"'));
});

test('all eleven clips match their manifest and leave per-hit headroom', () => {
  for (const profile of ['aluminum', 'typewriter']) {
    for (const kind of ['letter', 'delete', 'enter']) {
      const clips = manifest.clips.filter(c => c.profile === profile && c.kind === kind);
      const encoded = bank[profile][kind];
      assert.equal(encoded.length, kind === 'letter' ? (profile === 'typewriter' ? 3 : 4) : 1);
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

test('Retro uses the three uploaded keys and complete Return with pinned upstream identities', () => {
  const expected = {
    'key_1.wav': ['78d46cbccb8f9712c507e51102de4115d566fcd538c314bbeaddfcbd2146d8b5', 'ae08a68008442351594ffabdcda79ca379057b4f'],
    'key_2.wav': ['f70cfbd7d2c5020bb0212b1d804b429b43e1403967d76599466a02a2d444c4a6', '457503a68a233df68681e7dec79fb35ede0833e4'],
    'key_3.wav': ['8ecf2c9b4c580afcacbb7650f4e38e5929b607b4bc6ad2e742205232b4e1f0eb', '4c9de4418c88fdd0e11261df4cf54161ca73ea28'],
    'return.wav': ['accc5320c4325df089019265e704910c807aacec7e8354f56f2b0d87d732fee3', '532f712c68643e5b78f2e3cd299e1a587a9952ef']
  };
  for (const [file, [sha256, gitBlob]] of Object.entries(expected)) {
    const source = manifest.sources.find(item => item.file === file);
    assert.equal(source.sha256, sha256);
    assert.equal(source.git_blob_sha, gitBlob);
  }
  const letters = manifest.clips.filter(clip => clip.profile === 'typewriter' && clip.kind === 'letter');
  assert.deepEqual(letters.map(clip => clip.source_file), ['key_1.wav', 'key_2.wav', 'key_3.wav']);
  assert.ok(letters.every(clip => clip.trim_start_seconds === 0 && clip.playback_rate === 1));
  const enter = manifest.clips.find(clip => clip.profile === 'typewriter' && clip.kind === 'enter');
  assert.equal(enter.source_file, 'return.wav');
  assert.equal(enter.duration_seconds, 1);
  const backspace = manifest.clips.find(clip => clip.profile === 'typewriter' && clip.kind === 'delete');
  assert.equal(backspace.source_file, 'key_1.wav');
  assert.equal(backspace.playback_rate, .9);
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
