(() => {
  const typing = document.getElementById('typing');
  const setting = document.getElementById('keySound');
  const volume = document.getElementById('keySoundVolume');
  const volumeValue = document.getElementById('keySoundVolumeValue');
  const settingsDialog = document.getElementById('settingsDialog');
  const settingsButton = document.getElementById('openSettings');
  const previewButton = document.getElementById('previewSound');
  const settingsNote = document.getElementById('settingsNote');
  const settingsMessage = settingsNote.textContent;

  settingsButton.addEventListener('click', () => settingsDialog.showModal());
  document.getElementById('closeSettings').addEventListener('click', () => settingsDialog.close());
  settingsDialog.addEventListener('close', () => {
    const arena = document.getElementById('arena');
    if (!arena.hidden && !typing.disabled) typing.focus({preventScroll: true});
    else settingsButton.focus({preventScroll: true});
  });

  const Audio = window.AudioContext || window.webkitAudioContext;
  const storageKey = 'cli-key-sound';
  const volumeStorageKey = 'cli-key-sound-volume';
  const materials = window.CLI_KEY_SOUND_SAMPLES || {};
  const soundOptions = new Set([...Object.keys(materials), 'typewriter']);
  const samples = new Map();
  const typewriterBuffers = new Map();
  const voices = new Set();
  const maxVoices = 3;
  const typewriterKeys = {
    letter: [
      {length: 53, rebound: 20, tone: 490, peak: 0.25},
      {length: 49, rebound: 17, tone: 540, peak: 0.26},
      {length: 55, rebound: 22, tone: 460, peak: 0.24},
      {length: 51, rebound: 19, tone: 510, peak: 0.25}
    ],
    delete: [{length: 37, rebound: 13, tone: 370, peak: 0.23}],
    enter: [{length: 64, rebound: 24, tone: 320, peak: 0.29}]
  };
  let nextTypewriterLetter = 0;
  let nextLetter = 0;
  let context;
  let gain;
  let resuming;
  let soundRequest = 0;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'off' || soundOptions.has(saved)) setting.value = saved;
    const savedVolume = localStorage.getItem(volumeStorageKey);
    if (savedVolume !== null && /^(100|[1-9]?[0-9])$/.test(savedVolume)) volume.value = savedVolume;
  } catch {}

  if (!Audio || !materials.ceramic) {
    setting.value = 'off';
    setting.disabled = true;
  }

  function updateVolume() {
    const preset = materials[setting.value];
    if (preset && window.CLI_KEY_SOUND_REVISION) {
      const milliseconds = Math.round(atob(preset.letter[0]).length / 2 / 22050 * 1000);
      const name = setting.selectedOptions[0].textContent;
      settingsNote.textContent = settingsMessage + ' · ' + window.CLI_KEY_SOUND_REVISION
        + ' / ' + name + ' / ' + milliseconds + ' ms';
    } else {
      settingsNote.textContent = settingsMessage;
    }
    volume.disabled = setting.value === 'off';
    previewButton.disabled = setting.disabled || volume.disabled || volume.valueAsNumber === 0;
    const percent = volume.value + '%';
    volumeValue.textContent = percent;
    volume.setAttribute('aria-valuetext', percent);
    if (gain) {
      const now = context.currentTime;
      const target = volume.disabled ? 0 : (volume.valueAsNumber / 100) ** 2;
      gain.gain.cancelScheduledValues(now);
      gain.gain.setValueAtTime(gain.gain.value, now);
      gain.gain.linearRampToValueAtTime(target, now + .012);
    }
  }

  updateVolume();
  if (setting.disabled) return;

  function decodeSample(encoded) {
    const bytes = atob(encoded);
    const buffer = context.createBuffer(1, bytes.length / 2, 22050);
    const wave = buffer.getChannelData(0);
    for (let i = 0; i < wave.length; i++) {
      const pcm = bytes.charCodeAt(i * 2) | (bytes.charCodeAt(i * 2 + 1) << 8);
      wave[i] = ((pcm << 16) >> 16) / 32768;
    }
    return buffer;
  }

  function typewriterBuffer(kind, variant) {
    const id = kind + ':' + variant;
    if (typewriterBuffers.has(id)) return typewriterBuffers.get(id);
    const key = typewriterKeys[kind][variant];
    const rate = context.sampleRate;
    const buffer = context.createBuffer(1, Math.ceil(key.length * rate / 1000), rate);
    const wave = buffer.getChannelData(0);
    const filterStep = hz => 1 - Math.exp(-2 * Math.PI * hz / rate);
    const upperStep = filterStep(kind === 'letter' ? 3250 : 2350);
    const lowerStep = filterStep(340);
    let seed = 421 + variant * 193 + (kind === 'enter' ? 1259 : kind === 'delete' ? 631 : 0);
    let upperNoise = 0;
    let lowerNoise = 0;
    let peak = 0;
    const bodyPhase = 2 * Math.PI * key.tone / 1000;
    for (let i = 0; i < wave.length; i++) {
      const ms = 1000 * i / rate;
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      const white = seed / 2147483648 - 1;
      upperNoise += (white - upperNoise) * upperStep;
      lowerNoise += (white - lowerNoise) * lowerStep;
      const contact = upperNoise - lowerNoise;

      // The switch and bottom-out are close together. The return is quieter and softer.
      const switchClick = 0.38 * contact * Math.exp(-ms / 1.4);
      const bottomAge = Math.max(0, ms - 2.2);
      const bottom = Math.min(1, bottomAge / 0.65) * Math.exp(-bottomAge / 4.2);
      const body = Math.sin(bodyPhase * bottomAge) + 0.33 * Math.sin(bodyPhase * 1.72 * bottomAge);
      const down = bottom * (0.78 * contact + (kind === 'enter' ? 0.56 : 0.37) * body);
      const returnAge = Math.max(0, ms - key.rebound);
      const lift = Math.min(1, returnAge / 0.8) * Math.exp(-returnAge / 2.8);
      const up = lift * (0.43 * contact + 0.10 * Math.sin(bodyPhase * 0.82 * returnAge));
      const fade = Math.max(0, Math.min(1, ms / 0.28, (key.length - ms) / 4));
      wave[i] = (switchClick + down + up) * fade;
      peak = Math.max(peak, Math.abs(wave[i]));
    }

    const scale = key.peak / peak;
    for (let i = 0; i < wave.length; i++) wave[i] *= scale;
    typewriterBuffers.set(id, buffer);
    return buffer;
  }

  function play(material, key) {
    if (!key || document.hidden || setting.value !== material || volume.valueAsNumber === 0
      || context.state !== 'running' || voices.size >= maxVoices) return;
    const kind = key === 'preview' ? 'letter' : key;
    let buffer;
    if (material === 'typewriter') {
      const variant = kind === 'letter' && key !== 'preview'
        ? nextTypewriterLetter++ % typewriterKeys.letter.length
        : 0;
      buffer = typewriterBuffer(kind, variant);
    } else {
      const group = materials[material][kind];
      const encoded = group[key === 'letter' ? nextLetter++ % group.length : 0];
      if (!samples.has(encoded)) samples.set(encoded, decodeSample(encoded));
      buffer = samples.get(encoded);
    }
    // Three voices at the largest 0.29 peak leave at least 0.13 digital headroom.
    const sound = context.createBufferSource();
    sound.buffer = buffer;
    sound.connect(gain);
    sound.onended = () => {
      voices.delete(sound);
      sound.disconnect();
    };
    voices.add(sound);
    try {
      sound.start();
    } catch (error) {
      voices.delete(sound);
      sound.disconnect();
      throw error;
    }
  }

  function stopSounds() {
    soundRequest++;
    for (const sound of voices) sound.stop();
    voices.clear();
  }

  function tap(key) {
    const material = setting.value;
    if (document.hidden || !soundOptions.has(material) || volume.valueAsNumber === 0) return;
    const request = ++soundRequest;
    try {
      context ??= new Audio();
      if (!gain) {
        const output = context.createGain();
        output.gain.value = (volume.valueAsNumber / 100) ** 2;
        output.connect(context.destination);
        gain = output;
        updateVolume();
      }
      if (context.state === 'running') {
        play(material, key);
      } else {
        resuming ??= context.resume().finally(() => { resuming = undefined; });
        resuming.then(() => {
          if (request === soundRequest) play(material, key);
        }).catch(() => {});
      }
    } catch {
      // Audio availability must not affect gameplay.
    }
  }

  for (const id of ['start', 'practice', 'retry']) {
    document.getElementById(id).addEventListener('click', () => tap());
  }

  setting.addEventListener('change', () => {
    stopSounds();
    try { localStorage.setItem(storageKey, setting.value); } catch {}
    updateVolume();
    tap('preview');
  });

  previewButton.addEventListener('click', () => tap('preview'));
  volume.addEventListener('input', () => {
    if (volume.valueAsNumber === 0) soundRequest++;
    updateVolume();
  });
  volume.addEventListener('change', () => {
    try { localStorage.setItem(volumeStorageKey, volume.value); } catch {}
    tap('preview');
  });

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopSounds();
  });

  typing.addEventListener('input', event => {
    if (typing.disabled || event.isComposing) return;
    if (event.inputType === 'insertText') tap('letter');
    if (event.inputType === 'deleteContentBackward' || event.inputType === 'deleteContentForward') tap('delete');
  });

  typing.addEventListener('keydown', event => {
    if (typing.disabled || event.isComposing || event.repeat) return;
    if (event.key === 'Enter') tap('enter');
    if (event.key === 'Backspace' && typing.selectionStart === 0 && typing.selectionEnd === 0) tap('delete');
  }, {capture: true});
})();
