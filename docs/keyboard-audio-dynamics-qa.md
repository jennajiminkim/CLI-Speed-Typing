# Keyboard audio dynamics / 타건음 개선 QA

Review date: 2026-12-19, Asia/Seoul. Base main: `515fc6795479445c94f7c14780b68aa42463f905`.
Work branch: `feature/keyboard-audio-dynamics`. Candidate revision: `mechanical-synth-v2`.

## Scope and intent / 범위와 의도

The owner requested continued keyboard-sound improvement after reviewing the uploaded game-development guidance. This candidate retunes the two original procedural presets and their shared playback path. The existing retro waveform, preset names, stored preference keys, settings layout and game rules are preserved. All audio and artwork terms in ASSET_LICENSE.txt remain applicable.

도자기·알루미늄의 합성 음색과 공통 재생 경로를 다듬었습니다. 도자기는 짧은 바닥 충격과 부드러운 복귀, 알루미늄은 높은 잡음을 줄인 건조한 접촉음이 목표입니다. 실제 재질별 녹음이라는 의미는 없습니다. 레트로 합성 파형은 유지합니다.

## Changes / 변경 사항

| Area | Before | Candidate |
| --- | --- | --- |
| Ceramic letter clip | 140 ms, stronger sustained tonal body | 90 ms, short inharmonic body, separate soft return |
| Aluminium letter clip | 52 ms, 6.8 kHz upper noise filter | 65 ms, 4.2 kHz upper noise filter, more separated return |
| Volume | Linear amplitude, 50% → 0.5 | Squared amplitude, 50% → 0.25, scheduled 12 ms ramp |
| Simultaneous voices | Ceramic/aluminium unbounded, retro capped | All presets capped at three active sources |
| Finished sources | No explicit disconnect | Disconnect and free capacity on ended |
| Preset/visibility changes | Existing tails and pending resume could survive | Stop tails, invalidate stale deferred requests |
| Deferred resume | First pending request only | Latest pending request, with current preset/visibility checks |

At an extreme burst, excess sound cues are suppressed while three voices are active. The gameplay input handlers and command validation are unchanged. With per-clip sample peaks at or below 0.29, the nominal three-voice sum is bounded by 0.87 before browser resampling. This is a digital-sample bound, with no physical-device or true-peak certification claimed.

볼륨 숫자와 저장 키는 유지합니다. 새 곡선 때문에 같은 중간 숫자의 체감 음량은 달라질 수 있습니다. 매우 과도한 동시 입력은 소리만 제한하며 게임 입력 처리와 판정은 유지합니다.

## Deterministic regression / 결정적 회귀 검사

Node.js `v24.24.0`, isolated execution workspace. `qa-key-sound-playback.cjs` executes the real audio module using minimal DOM and Web Audio test doubles. It controls source completion and deferred resume explicitly.

Against the preserved base source, 2/10 passed and 8/10 failed. The failures cover the newly required gain ramp, bounded sources, disconnection, tail cancellation, visibility, preset switch during resume, pending mute cancellation and failed-source cleanup. They do not establish that every previous behavior was an independently reported user defect.

Against the candidate, 10/10 passed. Existing input routing and the four cached retro letter variants pass in both versions. These tests check scheduling and lifecycle behavior, and do not substitute for a real browser or listening.

| Command | Passed | Failed | Kind |
| --- | --- | --- | --- |
| `node test.cjs` | 8 | 0 | Engine and application contracts |
| `node qa-speedrun.cjs` | 5 | 0 | Speedrun regression |
| `node test-auth.cjs` | 9 | 0 | Static authentication contracts |
| `node qa-phase3.cjs` | 8 | 0 | Static and mocked server API |
| `node qa-official-retry.cjs` | 6 | 0 | Controlled asynchronous Retry regression |
| `node qa-key-sound-profiles.cjs` | 4 | 0 | Original PCM provenance, hashes, variation and headroom |
| `node qa-key-sound-playback.cjs` | 10 | 0 | Controlled audio routing and lifecycle |
| Total | **50** | **0** | The scopes above apply |

The PCM test retains the existing requirement that the aluminium difference-energy/energy ratio exceed the ceramic ratio by 3×. The duration ratio assertion changes from 0.7 to 0.8 to match the intentionally softer/longer aluminium return. This is a sound-design contract change. Security assertions remain unchanged.

## Signal measurements / 신호 분석

Offline PCM at 22,050 Hz. A 30-hit sequence uses 33 ms spacing and four rotating letter variants, summed directly without normalization.

| Signal | Base | Candidate |
| --- | --- | --- |
| Ceramic energy after 20 ms | 6.92% | 5.10% |
| Ceramic sequence sample peak | 0.2976 | 0.2648 |
| Aluminium sequence sample peak | 0.2600 | 0.2602 |
| Ceramic difference-energy ratio | 0.0356 | 0.4676 |
| Aluminium difference-energy ratio | 1.8722 | 1.5280 |

These show a less sine-dominated ceramic contact and a softer high-frequency aluminium signal. They establish waveform properties. Perceived material realism and comfort require listening on the owner's hardware.

The generator reproduces all twelve PCM clips, their manifest and the listening fixture. `/sound-check.html` contains four slower letter hits, twelve faster hits, Backspace and Enter for each preset, mixed from the same PCM as the game. Native audio-control volume is separate from the in-game volume curve.

## Integrity / 보존 확인

All twelve device SVGs, gameplay JavaScript, engine, server code, database definitions, CSS and license terms remain byte-for-byte equal to the base snapshot. `dist/index.html` changes only the audio script cache query. No live official run, account or database mutation is needed for this review.

## Browser and deployment / 브라우저·배포

Local browser execution is BLOCKED at initial verification. The supplied Chromium launcher points to a missing binary. Playwright's browser download returns HTTP 403 from the execution network. No browser or hearing PASS is inferred from the Node doubles.

The Vercel connector returned HTTP 403 when listing this project's deployments. A local Vercel CLI is unavailable. GitHub's existing Preview integration is used, with deployment status and actual Preview checks recorded after the source commit.

### Executed cloud-browser checks / 실행한 Preview 확인

The authorized cloud Chrome browser remained available after the local browser limitation. It verified Vercel Preview Ready for source commit `9f84e57c786d7ad1586111d71e15e49c83a87839` on the named branch. Deployment ID: `9pELea7MfS6yzbw1BggaKZdpKgBH`.

- Tested game: https://cli-speed-typing-n2ch1fwlc-jennakim.vercel.app/
- Listening fixture: https://cli-speed-typing-n2ch1fwlc-jennakim.vercel.app/sound-check.html
- Settings displayed `mechanical-synth-v2 / 도자기 / 90 ms` and `mechanical-synth-v2 / 알루미늄 / 65 ms`.
- Ordinary keyboard manipulation of the range control reached 0, 25, 50, 75 and 100. At 0 the preview control was disabled. Off disabled the volume and preview controls. This verifies UI behavior; the actual squared gain and ramp are covered by the controlled Node test.
- Aluminium and volume 50 remained selected after a real page reload. The existing stored preference keys were used.
- Both native audio elements started, advanced currentTime and reported no media error. Both durations were 1.76 seconds. This verifies decoding/playback, without a subjective claim about physical speakers.
- One actual Practice run completed all ten displayed strings through keyboard entry and Enter. An extra letter was removed with Backspace in the first string. The run progressed 01/10 through 10/10, displaying PRACTICE COMPLETE, 99.6% accuracy, best combo ×9 and a practice time of 02:03.77. This time includes automation round trips and is not a performance benchmark or an official ranking record.
- First half used aluminium in Light, second half ceramic in Night. Settings closed back to the input. Retry reset to 00/10 and accepted the first string after returning from the comparison tab.
- The last 30 captured error-level logs all reported browser-extension metadata delivery errors. A targeted captured-log query for `key-sound` returned zero entries. This is limited captured-log evidence, without claiming an exhaustive clean-console audit.

새 Preview의 버전 표시와 미리 듣기, 실제 키보드 입력을 통한 Practice 완주·Retry·설정 저장·테마 전환을 확인했습니다. 브라우저 파형 계측과 실물 스피커 청취는 수행하지 않았습니다.

The Vercel deployment list still showed Production at main `515fc67`. The source commit only updates the feature branch. Documentation-only follow-up retains exactly the tested game bytes.

Current verdict: **PASS** for the executed automated and browser smoke checks. **PARTIAL** for overall sound acceptance until the owner listens on their own speakers/headphones. Local instrumented-browser measurement remains unavailable; cloud-browser playback and deterministic routing/signal evidence are reported separately.

## Listening check / 청취 확인

1. Open the exact candidate Preview `/sound-check.html` and confirm `mechanical-synth-v2`.
2. Play both presets with the same native-player volume and listen to the slow/fast sections, Backspace and Enter.
3. Open the game, select a preset, try 25/50/75/100%, then 0% and Off.
4. Complete a Practice run, Retry, switch tabs and return. Check the first resumed key and any duplicate cues.
5. Reload and confirm the chosen preset and numeric volume remain saved.

소리가 지나치게 둔하거나 날카롭게 들리는지, 빠른 입력이 피곤한지 확인합니다. 최종 음색은 사용자의 스피커·헤드폰 청취 승인을 거쳐 결정합니다.
