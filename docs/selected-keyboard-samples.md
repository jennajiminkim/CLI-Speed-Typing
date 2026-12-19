# Selected keyboard recordings / 두 가지 타건음 후보

Date: 2026-12-19, Asia/Seoul. Branch: `feature/selected-keyboard-samples`.
Base reviewed work: `abdf9e800fa8ec3ac88492c97f73352dcebd1df9`.
Audio revision: **selected-keys-v1**.

## Owner choices and scope / 선택과 범위

The owner requested removing Ceramic, choosing Orange Deluxe for the Aluminum option, and using Appletrumpet/Typewriter's exact `public/sfx/typewriter_switch.wav` for Retro. Orange Deluxe's page states Personal use. Mechvibes documents that this excludes changing, sharing and commercial use. The owner confirmed no separate permission and then explicitly selected a publicly usable similar alternative for Preview comparison.

The Aluminum option therefore uses CC0 Tactile recordings distributed by Clatterbox. The Retro option uses excerpts from the exact requested WAV. The menu now contains Aluminum, Retro and Off. A saved `ceramic` preference becomes `aluminum`, persisted using the existing key. Off and stored numeric volume remain supported.

Orange Deluxe URL reviewed: https://mechvibes.com/sound-packs/orange-deluxe
Terms explanation: https://mechvibes.com/docs/sound-packs#choosing-a-license

사용자가 별도 허가 없이 사용 가능한 대체 후보를 승인하여 알루미늄에는 Clatterbox Tactile의 CC0 녹음을 적용했습니다. 레트로는 지정한 WAV를 짧게 가공했습니다. 알루미늄이라는 프리셋 이름은 실제 녹음 키보드의 재질을 증명하지 않습니다.

## Source and processing / 출처·가공

`docs/audio-sources.json` lists seven source files with pinned download URLs, SHA-256, creator, original URL, declared license and output trims/hashes. The generator verifies every downloaded source hash before decoding. No original source recordings are newly stored in Git. The output PCM is embedded for browser playback and licensed according to the originating recording.

| Preset | Sources | License evidence |
| --- | --- | --- |
| Aluminum letters, four distinct recordings | StavSounds, Freesound 766628–766631 | Source pages and Clatterbox Tactile per-file credits state CC0 |
| Aluminum Enter | alpinemesh, Freesound 627647 | Source page and pack credits state CC0 |
| Aluminum Backspace | yottasounds, Freesound 380141, a computer keyboard key recording | Source page and pack credits state CC0 |
| Retro, four excerpts plus shorter Backspace and heavier Enter | kingsamas, Mechanics_creaking-sling.wav, distributed as typewriter_switch.wav by Appletrumpet/Typewriter | The pinned repository audio credits state CC BY 4.0. The linked original Freesound metadata page could not be independently retrieved in this review |

Clatterbox input revision: `0b6049a7a1ce267c84f9c49d18b3ae2292914ea1`.
Appletrumpet input revision: `51548ac158a209a78f45110dda6fdf70896cd3a7`.
The selected WAV hash is `38970280ef646e9656a5957104963aa6feab317a2f809cec5a1de47726a2ced2`.

The selected WAV is 0.520813 seconds, 48 kHz and six channels. Upstream labels it a machine-switch effect. It is downmixed/resampled and excerpted into 70–80 ms ordinary cues, a 50 ms Backspace and a 110 ms Enter. These are variations of one selected effect, without claiming separate recordings of typewriter keys.

Aluminum letter durations are 90–100 ms (four takes), Backspace 55 ms and Enter 120 ms. Adaptation includes onset alignment or explicit trimming, small rate changes for special keys, DC removal, short edge fades and gain adjustment. Per-role RMS targets (0.028 / 0.020 / 0.036) and peak ceilings (0.26 / 0.21 / 0.29) keep the excerpts balanced. Peak safety takes precedence over an RMS target.

## Attribution and project policy / 출처 표시와 자산 정책

`dist/AUDIO-LICENSE.txt` carries creator credit, source and license URLs and modification notes. It is linked from the settings dialog and listening page. The current external PCM is explicitly excepted from the project's reserved-use policy, retaining CC0 / CC BY 4.0. Project-owned audio-source contributions and the twelve SVGs retain their separately scoped conditions. Earlier evidence and valid grants are preserved.

원저작자·배포본·가공 내역과 원래 허가를 표시합니다. 새 외부 음원을 프로젝트 소유의 AI 합성음으로 표시하지 않습니다. 장비 SVG 12개의 바이트와 기존 이용 제한은 보존합니다.

## Reproduction / 재생성

Use Node.js and FFmpeg, then download the seven source files from the pinned URLs in the manifest into a local folder. Example from the repository root:

```bash
python3 - <<'PY'
from pathlib import Path
import hashlib, json, urllib.request
folder = Path('/tmp/cli-keyboard-sources')
folder.mkdir(exist_ok=True)
manifest = json.loads(Path('docs/audio-sources.json').read_text())
for item in manifest['sources']:
    with urllib.request.urlopen(item['download_url']) as response:
        data = response.read()
    assert hashlib.sha256(data).hexdigest() == item['sha256']
    (folder / item['file']).write_bytes(data)
PY
node scripts/build-selected-key-sounds.cjs /tmp/cli-keyboard-sources
node qa-key-sound-profiles.cjs
node qa-key-sound-playback.cjs
```

The former `build-synth-key-sounds.cjs` command forwards to this builder and requires the same source directory. Rebuilding with the same FFmpeg version and inputs reproduced the bank, manifest and fixture byte-for-byte in this review.

## Executed automated checks / 실행 검사

Node.js v24.24.0; FFmpeg 7.1.6; isolated execution workspace. The two audio suites use PCM analysis and DOM/Web Audio doubles respectively, and do not establish subjective physical-device sound quality.

| Command | Pass | Fail |
| --- | --- | --- |
| node test.cjs | 8 | 0 |
| node qa-speedrun.cjs | 5 | 0 |
| node test-auth.cjs | 9 | 0 |
| node qa-phase3.cjs | 8 | 0 |
| node qa-official-retry.cjs | 6 | 0 |
| node qa-key-sound-profiles.cjs | 4 | 0 |
| node qa-key-sound-playback.cjs | 11 | 0 |
| Total | **51** | **0** |

The new preference-migration case verifies saved Ceramic → Aluminum and preserves Off. Existing volume smoothing, three-source cap, stale-resume cancellation, source cleanup, input roles and saved preference behavior remain covered. Profile assertions now validate the selected recording sources and licenses, replacing the historical synthetic brightness-ratio contract. Authentication/security assertions are unchanged.

`git diff --check` and syntax checks passed. Device SVGs, CSS, game engine/application logic, API and database files have no changes against the reviewed work. No live official run, account mutation or database operation is used.

## Preview review / Preview 확인

Source commit: `a0fbefaa77f2682cee226a53a53dc2f78eb653dd`.
Vercel deployment `DrPbjVWn5wKkZKJEZLthUJSEDLqC` was observed Ready in Preview with that source commit.
Tested game: https://cli-speed-typing-8obumchmo-jennakim.vercel.app/
Listening comparison: https://cli-speed-typing-8obumchmo-jennakim.vercel.app/sound-check.html

Cloud Chrome checks were executed through actual UI interactions, without changing application state through injected scripts.

| Check | Actual observation | Verdict |
| --- | --- | --- |
| Listening controls | Both native audio players decoded, advanced and ended at 1.76 seconds, with no media error | PASS |
| Menu | Aluminum, Retro and Off present, Ceramic absent | PASS |
| Both game previews | Both preview buttons activated; notes showed selected-keys-v1 and 95 ms / 75 ms | PASS for UI execution |
| Volume and Off | 0 disables preview; Off disables volume and preview | PASS |
| Reload persistence | Retro and 20% were retained after UI changes and reload | PASS |
| Actual typing | Practice progressed through ten displayed commands, first five with Retro and last five with Aluminum; normal characters, Backspace and Enter used | PASS |
| Result | PRACTICE COMPLETE, 10/10, 99.2%, best combo ×4 | PASS |
| Theme | Light → Night during Practice, settings and result remained usable | PASS for focused smoke check |
| Error audit | No captured error matched key-sound in a focused query | PASS for that filter only |

The Night screenshot exposed a low-contrast default-blue attribution link. A follow-up changes only that new link to inherit the existing text color. Other UI styling remains intact.

브라우저에서 두 비교 음원의 재생 종료와 Practice 10/10 완주를 확인했습니다. 설정의 프리셋·볼륨 저장과 끄기 동작도 확인했습니다. 실제 스피커에서 느끼는 음색·리듬감의 최종 청취 승인은 사용자 검토 사항입니다.

Browser media-state evidence establishes decode and playback progression. It does not establish subjective sound quality on the owner's speakers. Owner listening acceptance remains open. The exact original Freesound metadata for Retro remains independently unavailable as noted above, with the pinned upstream CC BY declaration retained as evidence.

The listening page plays four slow letter hits, twelve faster hits, Backspace and Enter from the same PCM as the game. Its native-player volume is separate from game settings. Inspect the displayed revision to distinguish this candidate from earlier previews.
