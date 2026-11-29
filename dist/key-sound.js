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
  const samples = new Map();
  let nextLetter = 0;
  let context;
  let gain;
  let resuming;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'off' || Object.hasOwn(materials, saved)) setting.value = saved;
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

  function play(material, key) {
    if (!key || setting.value !== material || gain.gain.value === 0 || context.state !== 'running') return;
    const group = materials[material][key === 'preview' ? 'letter' : key];
    const encoded = group[key === 'letter' ? nextLetter++ % group.length : 0];
    if (!samples.has(encoded)) samples.set(encoded, decodeSample(encoded));
    const sound = context.createBufferSource();
    sound.buffer = samples.get(encoded);
    sound.connect(gain);
    sound.start();
  }

  function tap(key) {
    const material = setting.value;
    if (!Object.hasOwn(materials, material) || volume.valueAsNumber === 0) return;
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
