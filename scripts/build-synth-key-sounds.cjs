'use strict';
// Original deterministic procedural percussion. No external recording is read.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const root = path.join(__dirname, '..');
const rate = 22050;
const revision = 'original-synth-v1';
const bank = {};
const clips = [];

function makeClip(profile, kind, variant) {
  const warm = profile === 'ceramic';
  const duration = warm
    ? {letter: .140, delete: .075, enter: .165}[kind]
    : {letter: .052, delete: .032, enter: .072}[kind];
  const peak = {letter: .26, delete: .21, enter: .29}[kind];
  const tone = (warm ? 245 : 460) * (1 + variant * .035)
    * (kind === 'delete' ? .82 : kind === 'enter' ? .76 : 1);
  const wave = new Float64Array(Math.round(duration * rate));
  let seed = 1907 + variant * 719 + (warm ? 0 : 941) + kind.length * 131;
  let low = 0;
  let slow = 0;
  let previous = 0;
  const lowStep = 1 - Math.exp(-2 * Math.PI * (warm ? 1450 : 6800) / rate);
  const slowStep = 1 - Math.exp(-2 * Math.PI * (warm ? 75 : 900) / rate);
  for (let i = 0; i < wave.length; i++) {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    const noise = seed / 2147483648 - 1;
    low += (noise - low) * lowStep;
    slow += (noise - slow) * slowStep;
    const contact = low - slow;
    const t = i / rate;
    const attack = Math.min(1, t / .0003);
    const body = Math.sin(2 * Math.PI * tone * t) * Math.exp(-t / (warm ? .014 : .0035));
    const impact = contact * Math.exp(-t / (warm ? .008 : .0025));
    const shell = Math.sin(2 * Math.PI * tone * 2.17 * t) * Math.exp(-t / (warm ? .005 : .0015));
    const returnAge = t - (warm ? .031 + variant * .001 : .010 + variant * .0005);
    const lift = returnAge > 0
      ? Math.min(1, returnAge / .0005) * Math.exp(-returnAge / (warm ? .007 : .002))
      : 0;
    const rebound = lift * (contact * (warm ? .30 : .65) + (warm ? .10 * low : .10 * (noise - previous)));
    const fade = Math.min(1, (duration - t) / .006);
    wave[i] = ((warm ? .85 : .14) * body + .13 * shell + (warm ? .60 : 1.15) * impact + rebound) * attack * fade;
    previous = noise;
  }
  const scale = peak * 32767 / Math.max(...wave.map(Math.abs));
  const pcm = Buffer.alloc(wave.length * 2);
  wave.forEach((value, i) => pcm.writeInt16LE(Math.round(value * scale), i * 2));
  return {pcm, duration, peak};
}

for (const profile of ['ceramic', 'aluminum']) {
  bank[profile] = {};
  for (const kind of ['letter', 'delete', 'enter']) {
    bank[profile][kind] = [];
    for (let variant = 0; variant < (kind === 'letter' ? 4 : 1); variant++) {
      const {pcm, duration, peak} = makeClip(profile, kind, variant);
      bank[profile][kind].push(pcm.toString('base64'));
      clips.push({
        profile, kind, variant, duration_seconds: duration, peak_target: peak,
        pcm_sha256: crypto.createHash('sha256').update(pcm).digest('hex')
      });
    }
  }
}
fs.writeFileSync(path.join(root, 'dist/key-sound-samples.js'),
  '// Original procedural keyboard percussion. No recorded audio is included.\n'
  + 'window.CLI_KEY_SOUND_SAMPLES = ' + JSON.stringify(bank, null, 2) + ';\n'
  + 'window.CLI_KEY_SOUND_REVISION = ' + JSON.stringify(revision) + ';\n');
fs.writeFileSync(path.join(root, 'docs/audio-sources.json'), JSON.stringify({
  revision, source: 'Original deterministic synthesis in scripts/build-synth-key-sounds.cjs',
  external_recordings: false, license: 'Reserved for current distribution under ASSET_LICENSE.txt; prior valid grants preserved',
  sample_rate: rate, format: 'Mono signed little-endian 16-bit PCM, embedded as base64',
  clips
}, null, 2) + '\n');

// A review fixture uses the same PCM bank as the game, with native audio controls.
function demo(profile) {
  const sequence = [...bank[profile].letter, ...bank[profile].letter,
    bank[profile].delete[0], bank[profile].enter[0]];
  const gap = Math.round(rate * .20);
  const frames = gap * sequence.length + Math.round(rate * .20);
  const pcm = Buffer.alloc(frames * 2);
  sequence.forEach((encoded, index) => Buffer.from(encoded, 'base64').copy(pcm, index * gap * 2));
  const header = Buffer.alloc(44);
  header.write('RIFF', 0); header.writeUInt32LE(36 + pcm.length, 4); header.write('WAVEfmt ', 8);
  header.writeUInt32LE(16, 16); header.writeUInt16LE(1, 20); header.writeUInt16LE(1, 22);
  header.writeUInt32LE(rate, 24); header.writeUInt32LE(rate * 2, 28);
  header.writeUInt16LE(2, 32); header.writeUInt16LE(16, 34); header.write('data', 36);
  header.writeUInt32LE(pcm.length, 40);
  return Buffer.concat([header, pcm]).toString('base64');
}
fs.writeFileSync(path.join(root, 'dist/sound-check.html'), `<!doctype html>
<html lang="ko"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>CLI Speed Typing · Original Synth A/B</title>
<style>body{margin:0;background:#101627;color:#edf3ff;font:17px/1.7 system-ui,sans-serif}main{max-width:640px;margin:48px auto;padding:24px}section{border:1px solid #53617c;border-radius:12px;padding:22px;margin:24px 0}h1{font-size:25px}h2{font-size:20px;margin-top:0}audio{width:100%}small{color:#afbdd4}a{color:#00ed83}</style>
<main><h1>독립 합성 타건음 비교</h1><small>${revision} · 녹음 샘플 없이 코드로 합성</small>
<p>각 재생기에 일반 키 8번, Backspace, Enter가 순서대로 들어 있습니다. 실제 게임과 동일한 PCM입니다.</p>
<section><h2>도자기 · 낮고 둥근 도각</h2><audio controls preload="metadata" src="data:audio/wav;base64,${demo('ceramic')}"></audio></section>
<section><h2>알루미늄 · 짧고 건조한 찰칵</h2><audio controls preload="metadata" src="data:audio/wav;base64,${demo('aluminum')}"></audio></section>
<p><a href="./">게임에서 비교하기 →</a></p><small>두 이름은 합성 음색 프리셋입니다. 실제 재질별 키보드 녹음이라는 의미를 부여하지 않습니다.</small></main></html>`);
