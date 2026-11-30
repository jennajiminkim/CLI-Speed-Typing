(() => {
  const typing = document.getElementById('typing');
  const setting = document.getElementById('keySound');
  const volume = document.getElementById('keySoundVolume');
  const volumeValue = document.getElementById('keySoundVolumeValue');
  const settingsDialog = document.getElementById('settingsDialog');
  const settingsButton = document.getElementById('openSettings');
  const previewButton = document.getElementById('previewSound');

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
  let nextLetter = 0;
  let context;
  let gain;
  let resuming;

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
    volume.disabled = setting.value === 'off';
    previewButton.disabled = setting.disabled || volume.disabled || volume.valueAsNumber === 0;
    const percent = volume.value + '%';
    volumeValue.textContent = percent;
    volume.setAttribute('aria-valuetext', percent);
    if (gain) gain.gain.value = volume.disabled ? 0 : volume.valueAsNumber / 100;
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

  // Original, synthesized short mechanical strikes. Existing recorded tones remain unchanged.
  function typewriterBuffer(kind, variant) {
    const id = kind + ':' + variant;
    if (typewriterBuffers.has(id)) return typewriterBuffers.get(id);
    const rate = context.sampleRate;
    const duration = kind === 'enter' ? 0.18 : kind === 'delete' ? 0.10 : 0.078;
    const buffer = context.createBuffer(1, Math.ceil(duration * rate), rate);
    const wave = buffer.getChannelData(0);
    let seed = 421 + variant * 193 + (kind === 'enter' ? 1259 : kind === 'delete' ? 631 : 0);
    const random = () => {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    let previous = 0;
    const reboundAt = kind === 'enter' ? 0.032 : kind === 'delete' ? 0.019 : 0.011 + variant * 0.002;
    for (let i = 0; i < wave.length; i++) {
      const t = i / rate;
      const white = random() * 2 - 1;
      const snap = white - previous * 0.72;
      previous = white;
      const strike = Math.exp(-t * 120) * (0.55 * snap + 0.26 * Math.sin(2 * Math.PI * (740 + variant * 80) * t));
      const age = t - reboundAt;
      const rebound = age < 0 ? 0 : Math.exp(-age * 100) * (0.37 * snap + 0.17 * Math.sin(2 * Math.PI * 360 * age));
      const body = 0.13 * Math.sin(2 * Math.PI * 180 * t) * Math.exp(-t * 62);
      const bellAge = t - 0.052;
      const carriageBell = kind === 'enter' && bellAge > 0
        ? 0.10 * Math.sin(2 * Math.PI * 1070 * bellAge) * Math.exp(-bellAge * 32)
        : 0;
      const tail = Math.min(1, (duration - t) * 700);
      wave[i] = Math.max(-0.95, Math.min(0.95, (strike + rebound + body + carriageBell) * 0.48 * tail));
    }
    typewriterBuffers.set(id, buffer);
    return buffer;
  }

  function play(material, key) {
    if (!key || setting.value !== material || gain.gain.value === 0 || context.state !== 'running') return;
    const sound = context.createBufferSource();
    if (material === 'typewriter') {
      const kind = key === 'preview' ? 'letter' : key;
      if (!['letter', 'delete', 'enter'].includes(kind)) return;
      sound.buffer = typewriterBuffer(kind, kind === 'letter' ? nextLetter++ % 3 : 0);
    } else {
      const group = materials[material][key === 'preview' ? 'letter' : key];
      const encoded = group[key === 'letter' ? nextLetter++ % group.length : 0];
      if (!samples.has(encoded)) samples.set(encoded, decodeSample(encoded));
      sound.buffer = samples.get(encoded);
    }
    sound.connect(gain);
    sound.start();
  }

  function tap(key) {
    const material = setting.value;
    if (!soundOptions.has(material) || volume.valueAsNumber === 0) return;
    try {
      context ??= new Audio();
      if (!gain) {
        const output = context.createGain();
        output.connect(context.destination);
        gain = output;
        updateVolume();
      }
      if (context.state === 'running') {
        play(material, key);
      } else if (!resuming) {
        resuming = context.resume()
          .then(() => play(material, key))
          .catch(() => {})
          .finally(() => { resuming = undefined; });
      }
    } catch {
      // Audio availability must not affect gameplay.
    }
  }

  for (const id of ['start', 'practice', 'retry']) {
    document.getElementById(id).addEventListener('click', () => tap());
  }

  setting.addEventListener('change', () => {
    try { localStorage.setItem(storageKey, setting.value); } catch {}
    updateVolume();
    tap('preview');
  });

  previewButton.addEventListener('click', () => tap('preview'));
  volume.addEventListener('input', updateVolume);
  volume.addEventListener('change', () => {
    try { localStorage.setItem(volumeStorageKey, volume.value); } catch {}
    tap('preview');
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
