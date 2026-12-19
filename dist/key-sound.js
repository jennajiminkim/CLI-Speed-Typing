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
  const soundOptions = new Set(Object.keys(materials));
  const samples = new Map();
  const voices = new Set();
  const maxVoices = 3;
  let nextLetter = 0;
  let context;
  let gain;
  let resuming;
  let soundRequest = 0;

  try {
    const saved = localStorage.getItem(storageKey);
    if (saved === 'ceramic') {
      setting.value = 'aluminum';
      localStorage.setItem(storageKey, 'aluminum');
    } else if (saved === 'off' || soundOptions.has(saved)) setting.value = saved;
    const savedVolume = localStorage.getItem(volumeStorageKey);
    if (savedVolume !== null && /^(100|[1-9]?[0-9])$/.test(savedVolume)) volume.value = savedVolume;
  } catch {}

  if (!Audio || !materials.aluminum || !materials.typewriter) {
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

  function play(material, key) {
    if (!key || document.hidden || setting.value !== material || volume.valueAsNumber === 0
      || context.state !== 'running' || voices.size >= maxVoices) return;
    const kind = key === 'preview' ? 'letter' : key;
    const group = materials[material][kind];
    const encoded = group[key === 'letter' ? nextLetter++ % group.length : 0];
    if (!samples.has(encoded)) samples.set(encoded, decodeSample(encoded));
    const buffer = samples.get(encoded);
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
