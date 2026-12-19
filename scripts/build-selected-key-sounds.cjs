'use strict';
// Build the two licensed recording-based presets from hash-checked source files.
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const {execFileSync} = require('node:child_process');
const root = path.join(__dirname, '..');
const sourceDir = process.argv[2];
if (!sourceDir) throw Error('Provide the directory containing the ten credited source files. See docs/selected-keyboard-samples.md.');
const rate = 22050;
const revision = 'selected-keys-v2';
const packCommit = '0b6049a7a1ce267c84f9c49d18b3ae2292914ea1';
const typewriterCommit = '51548ac158a209a78f45110dda6fdf70896cd3a7';
const sources = [
  {file: 'down-01.mp3', creator: 'StavSounds', id: 766628, sha256: 'bd0bf47b42eadb6991f8e0ccc849af9a0d55d59d87297ab323348090332f3e73'},
  {file: 'down-02.mp3', creator: 'StavSounds', id: 766629, sha256: 'ec4d29b88d66d478e269d15456a9bec695fd8efd03ecbe04ac3c9595733443b2'},
  {file: 'down-03.mp3', creator: 'StavSounds', id: 766630, sha256: '22c487818377e3bb7438e5001bc51b48a69e9a9943127d8054fa47cc9bc868cf'},
  {file: 'down-04.mp3', creator: 'StavSounds', id: 766631, sha256: '78fcafd0fb787180d4bc3d3e6be38deb7fe8223ab210efef8ccf1d04b9ff47a6'},
  {file: 'enter-down-01.mp3', creator: 'alpinemesh', id: 627647, sha256: 'bc86b5849da5b66aae8a4be128c39de4d74370fde9b233e210132dd2c4a9169d'},
  {file: 'backspace-down-01.mp3', creator: 'yottasounds', id: 380141, sha256: '11bbfea9c55a902acdf5360a32d7e0a3d4f36fe4cfc2a8fbec04bc85f089c0d4'},
  {file: 'key_1.wav', creator: 'BMacZero', id: 160678, sha256: '78d46cbccb8f9712c507e51102de4115d566fcd538c314bbeaddfcbd2146d8b5',
    original_title: 'typewriter.wav', git_blob_sha: 'ae08a68008442351594ffabdcda79ca379057b4f'},
  {file: 'key_2.wav', creator: 'yottasounds', id: 380137, sha256: 'f70cfbd7d2c5020bb0212b1d804b429b43e1403967d76599466a02a2d444c4a6',
    original_title: 'Typewriter - single key - type 2.wav', git_blob_sha: '457503a68a233df68681e7dec79fb35ede0833e4'},
  {file: 'key_3.wav', creator: 'knufds', id: 345955, sha256: '8ecf2c9b4c580afcacbb7650f4e38e5929b607b4bc6ad2e742205232b4e1f0eb',
    original_title: 'Typewriter bell & carriage reset (carriage thunk excerpt)', git_blob_sha: '4c9de4418c88fdd0e11261df4cf54161ca73ea28'},
  {file: 'return.wav', creator: 'knufds', id: 345955, sha256: 'accc5320c4325df089019265e704910c807aacec7e8354f56f2b0d87d732fee3',
    original_title: 'Typewriter bell & carriage reset', git_blob_sha: '532f712c68643e5b78f2e3cd299e1a587a9952ef'}
];
const decoded = new Map();
const hash = bytes => crypto.createHash('sha256').update(bytes).digest('hex');
for (const source of sources) {
  const isTypewriter = source.file.endsWith('.wav');
  source.license = 'CC0-1.0';
  source.download_url = isTypewriter
    ? `https://raw.githubusercontent.com/Appletrumpet/Typewriter/${typewriterCommit}/public/sfx/${source.file}`
    : `https://raw.githubusercontent.com/zordhalo/clatterbox/${packCommit}/src-tauri/resources/packs/tactile/${source.file}`;
  source.license_evidence = isTypewriter
    ? `https://github.com/Appletrumpet/Typewriter/blob/${typewriterCommit}/README.md#credits`
    : `https://github.com/zordhalo/clatterbox/blob/${packCommit}/src-tauri/resources/packs/tactile/CREDITS.md`;
  if (source.id) source.original_url = `https://freesound.org/people/${source.creator}/sounds/${source.id}/`;
  const file = path.join(sourceDir, source.file);
  if (hash(fs.readFileSync(file)) !== source.sha256) throw Error('Source hash mismatch: ' + source.file);
  const raw = execFileSync('ffmpeg', ['-v', 'error', '-i', file, '-f', 's16le', '-ac', '1', '-ar', String(rate), '-']);
  const wave = Float64Array.from({length: raw.length / 2}, (_, i) => raw.readInt16LE(i * 2) / 32768);
  decoded.set(source.file, wave);
}

const bank = {aluminum: {letter: [], delete: [], enter: []}, typewriter: {letter: [], delete: [], enter: []}};
const clips = [];
function addClip(profile, kind, variant, file, duration, start, speed = 1) {
  const source = sources.find(item => item.file === file);
  const input = decoded.get(file);
  if (start === null) {
    const peak = Math.max(...input.map(Math.abs));
    const onset = input.findIndex(value => Math.abs(value) > peak * .08);
    start = Math.max(0, onset / rate - .001);
  }
  const wave = new Float64Array(Math.round(duration * rate));
  for (let i = 0; i < wave.length; i++) {
    const position = start * rate + i * speed;
    const left = Math.floor(position);
    const fraction = position - left;
    wave[i] = (input[left] || 0) * (1 - fraction) + (input[left + 1] || 0) * fraction;
  }
  const mean = wave.reduce((sum, value) => sum + value, 0) / wave.length;
  for (let i = 0; i < wave.length; i++) {
    const fade = Math.max(0, Math.min(1, i / (rate * .0004), (wave.length - 1 - i) / (rate * .004)));
    wave[i] = (wave[i] - mean) * fade;
  }
  const peak = Math.max(...wave.map(Math.abs));
  if (peak < .00001) throw Error('Silent trim: ' + file);
  const peakTarget = {letter: .26, delete: .21, enter: .29}[kind];
  const rmsTarget = {letter: .028, delete: .020, enter: .036}[kind];
  const rms = Math.sqrt(wave.reduce((sum, value) => sum + value * value, 0) / wave.length);
  const scale = Math.min(peakTarget / peak, rmsTarget / rms);
  const pcm = Buffer.alloc(wave.length * 2);
  wave.forEach((value, i) => pcm.writeInt16LE(Math.round(value * scale * 32767), i * 2));
  bank[profile][kind].push(pcm.toString('base64'));
  clips.push({profile, kind, variant, duration_seconds: wave.length / rate, peak_target: peakTarget,
    rms_target: rmsTarget,
    pcm_sha256: hash(pcm), source_file: file, source_sha256: source.sha256, license: source.license,
    trim_start_seconds: start, playback_rate: speed});
}

for (let i = 0; i < 4; i++) addClip('aluminum', 'letter', i, `down-0${i + 1}.mp3`, [.095, .092, .100, .097][i], null);
addClip('aluminum', 'delete', 0, 'backspace-down-01.mp3', .055, null, .92);
addClip('aluminum', 'enter', 0, 'enter-down-01.mp3', .120, null, .96);
for (let i = 0; i < 3; i++) addClip('typewriter', 'letter', i, `key_${i + 1}.wav`, [5600 / 48000, .270, 15361 / 48000][i], 0);
addClip('typewriter', 'delete', 0, 'key_1.wav', .075, 0, .90);
addClip('typewriter', 'enter', 0, 'return.wav', 1, 0);

fs.writeFileSync(path.join(root, 'dist/key-sound-samples.js'),
  '// Licensed recording-derived keyboard audio. See AUDIO-LICENSE.txt and docs/audio-sources.json.\n'
  + 'window.CLI_KEY_SOUND_SAMPLES = ' + JSON.stringify(bank, null, 2) + ';\n'
  + 'window.CLI_KEY_SOUND_REVISION = ' + JSON.stringify(revision) + ';\n');
fs.writeFileSync(path.join(root, 'docs/audio-sources.json'), JSON.stringify({revision,
  source: 'Hash-checked recordings processed by scripts/build-selected-key-sounds.cjs', external_recordings: true,
  license: 'CC0-1.0 for all current recording-derived audio. See dist/AUDIO-LICENSE.txt.',
  sample_rate: rate, format: 'Mono signed little-endian 16-bit PCM, embedded as base64', sources, clips}, null, 2) + '\n');

function demo(profile) {
  const hits = [];
  let activeUntil = [];
  let nextLetter = 0;
  let cursor = 0;
  function hit(kind, variant, at) {
    const pcm = Buffer.from(bank[profile][kind][variant], 'base64');
    activeUntil = activeUntil.filter(end => end > at);
    // Match the game's existing three-voice admission rule in the fast sequence.
    if (activeUntil.length >= 3) return;
    hits.push({at, pcm});
    activeUntil.push(at + pcm.length / 2 / rate);
    if (kind === 'letter') nextLetter++;
  }
  for (let i = 0; i < 16; i++) {
    hit('letter', nextLetter % bank[profile].letter.length, cursor);
    cursor += i < 4 ? .36 : .045;
  }
  cursor += .35;
  hit('delete', 0, cursor);
  hit('enter', 0, cursor + .20);
  const enterDuration = Buffer.from(bank[profile].enter[0], 'base64').length / 2 / rate;
  const mix = new Float64Array(Math.ceil((cursor + .40 + enterDuration) * rate));
  for (const hit of hits) {
    const start = Math.round(hit.at * rate);
    for (let i = 0; i < hit.pcm.length / 2; i++) mix[start + i] += hit.pcm.readInt16LE(i * 2) / 32768;
  }
  const pcm = Buffer.alloc(mix.length * 2);
  mix.forEach((value, i) => {
    if (Math.abs(value) > 1) throw Error('Comparison mix exceeds PCM headroom');
    pcm.writeInt16LE(Math.round(value * 32767), i * 2);
  });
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
<title>CLI Speed Typing · Selected Key Sounds</title>
<style>body{margin:0;background:#101627;color:#edf3ff;font:17px/1.7 system-ui,sans-serif}main{max-width:640px;margin:48px auto;padding:24px}section{border:1px solid #53617c;border-radius:12px;padding:22px;margin:24px 0}h1{font-size:25px}h2{font-size:20px;margin-top:0}audio{width:100%}small{color:#afbdd4}a{color:#00ed83}</style>
<main><h1>두 가지 타건음 비교</h1><small>${revision} · 허가된 녹음 기반 후보</small>
<p>느린 입력 4번, 빠른 입력 12번 요청, Backspace, Enter 순서입니다. 게임과 같은 PCM과 동시 재생 3개 제한을 적용했습니다. 이 재생기의 음량은 게임 설정과 별도로 조절됩니다.</p>
<section><h2>알루미늄 · Tactile 대체 후보</h2><p>공개 사용이 허용된 CC0 키보드 녹음을 가공했습니다. 프리셋 이름은 음색 구분이며 실제 재질을 보증하지 않습니다.</p><audio controls preload="metadata" src="data:audio/wav;base64,${demo('aluminum')}"></audio></section>
<section><h2>타자기 · 레트로</h2><p>첨부하신 key_1·key_2·key_3를 번갈아 재생하고 Enter에는 return.wav를 사용합니다. 원음의 타건·복귀 질감을 유지하며 재생 음량을 맞췄습니다.</p><audio controls preload="metadata" src="data:audio/wav;base64,${demo('typewriter')}"></audio></section>
<p><a href="./">게임에서 비교하기 →</a> · <a href="AUDIO-LICENSE.txt">음원 출처·라이선스</a></p>
<small>알루미늄 — StavSounds, alpinemesh, yottasounds / CC0. 레트로 — BMacZero, yottasounds, knufds, Appletrumpet/Typewriter 배포본에서 가공 / CC0.</small></main></html>`);
