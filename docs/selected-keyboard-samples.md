# Selected keyboard recordings / 두 가지 타건음 후보

Date: 2026-12-19, Asia/Seoul. Branch: `feature/selected-keyboard-samples`.
Base reviewed work: `abdf9e800fa8ec3ac88492c97f73352dcebd1df9`.
Current audio revision: **selected-keys-v2**.

The sections through the first Preview review below preserve the selected-keys-v1 historical evidence. The uploaded-file update and current status are appended at the end.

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


## Uploaded Retro keys — selected-keys-v2 / 첨부 타자기 음원 반영

Date: 2026-12-19, Asia/Seoul. Reviewed baseline: `7fc119b330388cc949dcd4322f4b1ce662799397`.
The owner selected four uploaded WAVs for Retro. All four uploaded files were read directly from their supplied scratch copies. Their SHA-256 values and Git blob identities match `public/sfx/key_1.wav`, `key_2.wav`, `key_3.wav` and `return.wav` in Appletrumpet/Typewriter revision `51548ac158a209a78f45110dda6fdf70896cd3a7`.

### Source evidence / 출처 확인

The pinned upstream README declares these four recordings CC0 and credits BMacZero, yottasounds and knufds. The original Freesound pages for all three source recordings were independently opened and each stated Creative Commons 0. Current Retro PCM now uses these CC0 sources. The earlier machine-switch candidate and its CC BY 4.0 notices remain historical evidence in the preceding sections and Git history.

- Upstream credits — https://github.com/Appletrumpet/Typewriter/blob/51548ac158a209a78f45110dda6fdf70896cd3a7/README.md#credits
- BMacZero, typewriter.wav — https://freesound.org/people/BMacZero/sounds/160678/
- yottasounds, Typewriter - single key - type 2.wav — https://freesound.org/people/yottasounds/sounds/380137/
- knufds, Typewriter bell & carriage reset — https://freesound.org/people/knufds/sounds/345955/

| Uploaded file | Game role | Processing |
| --- | --- | --- |
| public_sfx_key_1.wav | Ordinary key, first variant | Full 116.67 ms, original speed |
| public_sfx_key_2.wav | Ordinary key, second variant | Full 270 ms, original speed, mono downmix |
| public_sfx_key_3.wav | Ordinary key, third variant | Full 320.02 ms, original speed |
| public_sfx_return.wav | Enter | Complete 1-second carriage-return recording at original speed |
| public_sfx_key_1.wav | Backspace | Shorter 75 ms excerpt at 0.9 rate |

Common processing retains 22050 Hz signed 16-bit mono PCM, DC removal, 0.4 ms / 4 ms edge fades and the existing RMS targets / peak ceilings. The full Return recording includes its original carriage/bell character. All ten current source files and eleven output clips are hash-recorded in docs/audio-sources.json. No new original WAVs are committed. Reproduction uses the same command above, downloading the ten current manifest sources.

알루미늄 PCM은 이전 후보와 바이트 단위로 일치합니다. 레트로 일반 키 세 개는 원래 속도와 길이를 유지하며 순환 재생합니다. Return은 원래 포함된 복귀 동작·울림을 유지하고, Backspace는 key_1을 짧고 낮게 가공했습니다. 원음의 음량 차이는 기존 RMS·피크 기준으로 맞췄습니다.

The existing three-voice admission rule remains in the unchanged playback module. With the longer natural tails, closely spaced events may be suppressed while three voices are active. The comparison fixture now models the same rule and letter rotation, includes a pause before Backspace, and allocates enough time to hear the full Return. Its rapid sequence represents twelve key-event requests, with admission bounded by the existing cap. No new playback-policy change is included in this sample update.

### Executed checks / 실행 검사

Node.js v24.24.0 and FFmpeg 7.1.6. Source validation checks SHA-256 before generation. Independent Git blob hashing of the uploaded bytes matched the pinned upstream tree for all four WAVs.

| Command | Pass | Fail |
| --- | --- | --- |
| node test.cjs | 8 | 0 |
| node qa-speedrun.cjs | 5 | 0 |
| node test-auth.cjs | 9 | 0 |
| node qa-phase3.cjs | 8 | 0 |
| node qa-official-retry.cjs | 6 | 0 |
| node qa-key-sound-profiles.cjs | 5 | 0 |
| node qa-key-sound-playback.cjs | 11 | 0 |
| Total | **52** | **0** |

The profile tests validate all eleven PCM clips, three Retro variants, exact uploaded-source identities and complete Return mapping. The actual module runs against deterministic DOM/Web Audio doubles for routing, three-voice burst admission, cached three-key cycling, volume, Off, cleanup and saved Ceramic migration. The old resume test expected a 75 ms machine-switch cue and was updated to the new 116.67 ms first key while retaining its stale-resume assertions. Static/mocked security tests remain within their previous scope.

Rebuilding the bank, manifest and listening fixture twice with the same inputs and FFmpeg version is verified byte-for-byte. git diff --check passes. The reviewed diff is restricted to sound generation, PCM/manifest/fixture, cache-busting queries, audio tests and current licensing/review text. Application/engine/playback logic, CSS, SVGs, APIs and database files are unchanged against the reviewed baseline.

### Preview / Preview 확인

Source commit: `9a1e7818c52cb8b6d67428c0185c49a6cb81854c`.
Vercel deployment `A69mqELgVEk31wX843MNTMKkbEjY` was observed Ready in Preview with that exact commit.
Game: https://cli-speed-typing-623ahyo6e-jennakim.vercel.app/
Comparison: https://cli-speed-typing-623ahyo6e-jennakim.vercel.app/sound-check.html

Actual Cloud Chrome UI checks on that deployment:

| Check | Observed evidence | Verdict |
| --- | --- | --- |
| Revision and selection | selected-keys-v2, Retro first cue 117 ms; only Aluminum, Retro and Off options | PASS |
| Retro comparison | Native player advanced to its end at 3.730023 seconds with no media error | PASS for decoding/playback |
| Preview button | Activated for Retro through the settings UI | PASS for UI execution |
| Volume and Off | 0 disables Preview, Off disables volume and Preview | PASS |
| Saved preferences | Retro and 30% persisted through reload | PASS |
| Practice | Real keyboard interactions submitted all ten actual displayed commands; added and removed one extra letter with Backspace | PASS |
| Completion | PRACTICE COMPLETE, 10/10, 99.6% accuracy, best combo ×9 | PASS |
| Theme | Light → Night during the same Practice run, completion and settings remained available | PASS for focused smoke check |
| Captured audio error query | No errors matched key-sound | PASS for the targeted filter only |

The browser run used Practice and displayed its non-official result. No live official ranked record, user account or database mutation was part of these checks. The main branch was read back at `515fc6795479445c94f7c14780b68aa42463f905`; branch updates were confined to feature/selected-keyboard-samples. No Production deployment was requested or performed.

브라우저에서 새 레트로 재생 종료, 설정 저장, 문자·Backspace·Enter 입력과 Practice 10/10 완료를 확인했습니다. 실제 스피커에서의 음색 승인은 사용자 청취로 확인합니다. 동시 재생 3개가 찬 순간의 추가 입력음 생략은 기존 재생 제한이며, 긴 원음에서도 비교 페이지에 동일하게 적용했습니다.

Browser media-state checks establish decoding and playback progression. Subjective listening acceptance on the owner's speakers remains open.
