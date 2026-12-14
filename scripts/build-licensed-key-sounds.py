#!/usr/bin/env python3
"""Rebuild the CC0 PCM bank from the verified upstream archive. Requires FFmpeg."""
import array
import base64
import hashlib
import io
import json
from pathlib import Path
import subprocess
import sys
import wave
import zipfile

ARCHIVE_SHA256 = '935eae2fa5c3742eacdd38c4ea0e9047f3887faa0701996498492c256db1b351'
ROOT = Path(__file__).resolve().parents[1]
RATE = 22050


def build(archive_path):
    archive = Path(archive_path).read_bytes()
    if hashlib.sha256(archive).hexdigest() != ARCHIVE_SHA256:
        raise ValueError('Archive checksum differs from the reviewed upstream release.')
    bank = {}
    clips = []
    with zipfile.ZipFile(io.BytesIO(archive)) as source:
        # Separate recorded hits and envelopes keep the two profiles audibly distinct.
        for profile, numbers_by_kind, cutoff, highpass, speed, body_filter in [
            ('ceramic', ([2, 7, 9, 12], [25], [20]), 1800, 90, .82, 'bass=g=5:f=220,'),
            ('aluminum', ([13, 19, 23, 27], [1], [29]), 6200, 500, 1.08, '')
        ]:
            bank[profile] = {}
            warm = profile == 'ceramic'
            for kind, numbers, duration, peak in [
                ('letter', numbers_by_kind[0], .180 if warm else .095, .28 if warm else .22),
                ('delete', numbers_by_kind[1], .100 if warm else .060, .22 if warm else .18),
                ('enter', numbers_by_kind[2], .200 if warm else .120, .30 if warm else .25)
            ]:
                bank[profile][kind] = []
                for number in numbers:
                    filename = f'Single Keys/keypress-{number:03}.wav'
                    original = source.read(filename)
                    with wave.open(io.BytesIO(original)) as wav:
                        if (wav.getnchannels(), wav.getsampwidth(), wav.getframerate()) != (1, 2, 44100):
                            raise ValueError('Unexpected source PCM format.')
                        raw = array.array('h', wav.readframes(wav.getnframes()))
                    if sys.byteorder != 'little':
                        raw.byteswap()
                    threshold = max(map(abs, raw)) * .08
                    onset = next(i for i, value in enumerate(raw) if abs(value) >= threshold)
                    start = max(0, onset - 132) / 44100
                    pitch = speed * (.90 if kind == 'delete' else .95 if kind == 'enter' else 1)
                    filters = (
                        f'atrim=start={start:.9f},asetpts=PTS-STARTPTS,'
                        f'asetrate={44100 * pitch},aresample={RATE},'
                        f'highpass=f={highpass},lowpass=f={cutoff},{body_filter}'
                        f'apad=whole_dur={duration},atrim=duration={duration},'
                        f'afade=t=in:d=0.001,afade=t=out:st={duration - .012}:d=0.012'
                    )
                    converted = subprocess.run(
                        ['ffmpeg', '-v', 'error', '-i', 'pipe:0', '-af', filters,
                         '-f', 's16le', '-ac', '1', '-ar', str(RATE), 'pipe:1'],
                        input=original, capture_output=True, check=True
                    ).stdout
                    pcm = array.array('h', converted)
                    if sys.byteorder != 'little':
                        pcm.byteswap()
                    factor = peak * 32767 / max(map(abs, pcm))
                    pcm = array.array('h', [round(value * factor) for value in pcm])
                    if sys.byteorder != 'little':
                        pcm.byteswap()
                    data = pcm.tobytes()
                    bank[profile][kind].append(base64.b64encode(data).decode())
                    clips.append({
                        'profile': profile, 'kind': kind, 'source_file': filename,
                        'source_sha256': hashlib.sha256(original).hexdigest(),
                        'onset_trim_seconds': start, 'rate_multiplier': pitch,
                        'highpass_hz': highpass, 'lowpass_hz': cutoff,
                        'bass_boost_db': 5 if warm else 0, 'duration_seconds': duration,
                        'peak_target': peak, 'pcm_sha256': hashlib.sha256(data).hexdigest()
                    })
    header = (
        '// CC0 1.0 keyboard recordings by unicaegames, OpenGameArt Keyboard Soundpack #1.\n'
        '// Trimmed, EQ-processed and level-matched. Profile names describe tonal presets.\n'
        '// Source and transformations: docs/audio-sources.json and docs/licensed-audio-review.md.\n'
    )
    (ROOT / 'dist/key-sound-samples.js').write_text(
        header + 'window.CLI_KEY_SOUND_SAMPLES = ' + json.dumps(bank, indent=2) + ';\n'
        + "window.CLI_KEY_SOUND_REVISION = 'cc0-distinct-v2';\n"
    )
    manifest = {
        'title': 'Keyboard Soundpack #1 [Typing and Single Keystrokes]',
        'author': 'unicaegames',
        'source_page': 'https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes',
        'download_url': 'https://opengameart.org/sites/default/files/unicae_games_keyboard_soundpack_1_0.zip',
        'license': 'CC0-1.0',
        'license_url': 'https://creativecommons.org/publicdomain/zero/1.0/',
        'retrieved': '2026-12-14',
        'archive_sha256': ARCHIVE_SHA256,
        'recorded_keyboard': 'Cherry KC 1000',
        'output': 'Mono signed little-endian 16-bit PCM, 22050 Hz, embedded as base64',
        'clips': clips
    }
    (ROOT / 'docs/audio-sources.json').write_text(json.dumps(manifest, indent=2) + '\n')


if __name__ == '__main__':
    if len(sys.argv) != 2:
        raise SystemExit('Usage: python3 scripts/build-licensed-key-sounds.py path/to/upstream.zip')
    build(sys.argv[1])
