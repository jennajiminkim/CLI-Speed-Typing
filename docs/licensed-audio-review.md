# Historical CC0 candidate / 과거 CC0 음원 후보 검토

This document preserves the superseded CC0 candidate review. The current candidate is described in original-synth-audio.md.
이 문서는 과거 CC0 후보의 검토 기록이며 현재 후보는 original-synth-audio.md에 설명합니다.

## Source and permission / 출처·허가

Keyboard Soundpack #1 [Typing and Single Keystrokes], by unicaegames.
https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes

The source page identifies CC0 and the recorded keyboard as Cherry KC 1000. The downloaded archive includes a readme granting free use. CC0 1.0 permits copying, editing, distribution and commercial use subject to its legal terms. This confirms the publisher's stated license, not an independent chain-of-title investigation. No endorsement is implied.

출처 페이지의 CC0 표시, 원본 압축파일의 안내문과 CC0 법률문을 확인·보존했습니다. 게시자가 명시한 허가 조건에 따른 사용이며, 원 권리관계 전체에 대한 독립 조사는 아닙니다.

- License — https://creativecommons.org/publicdomain/zero/1.0/
- Legal text — licenses/CC0-1.0.txt
- Upstream readme — licenses/keyboard-soundpack-upstream-readme.txt
- Archive and clip SHA-256 values — audio-sources.json

## Processing / 가공

Twelve upstream single-keystroke WAVs produce two tonal profiles with disjoint source hits. Each profile has four rotating letter hits, one lower/shorter Backspace hit and one slightly heavier Enter hit. Existing profile IDs, labels, volume storage and playback wiring are preserved. The ceramic profile uses lower-pitched, longer hits with a 1800 Hz low-pass and a 5 dB low-body boost. The aluminium profile uses faster, shorter hits with a 500 Hz high-pass and 6200 Hz low-pass. Normal letter lengths are 180 ms and 95 ms respectively. The manifest specifies each role's exact processing and peak target. The final clips use mono 22050 Hz PCM as expected by the existing decoder.

도자기·알루미늄은 서로 다른 EQ 음색을 나타내는 기존 프리셋 이름으로 유지합니다. 실제 녹음은 동일한 Cherry 키보드이며, 이전 두 영상에서 추출한 PCM을 새 파일에 섞지 않았습니다. 합성 레트로 음원과 나머지 게임 코드는 그대로입니다.

## Reproduction / 재현

Install Python 3 and FFmpeg. Download the ZIP through the source page, then run from the repository root.

    python3 scripts/build-licensed-key-sounds.py path/to/upstream.zip

The script checks the reviewed ZIP SHA-256 before reading its WAVs and regenerates dist/key-sound-samples.js and docs/audio-sources.json. A different upstream release requires a fresh source review. Run with the same FFmpeg version for byte-identical conversion.

원본 ZIP 전체를 저장소에 추가하지 않고 출처·체크섬·가공 코드를 제공합니다. 정확한 바이너리 재현에는 동일한 FFmpeg 버전이 필요합니다.

## Release and history / 반영·이력

This candidate is for a separate branch and Preview review. The user has approved sample replacement, while merging/releasing remains a separate decision. Earlier Git commits still contain the superseded audio. This work preserves history and does not establish rights in those historical recordings.

현재 교체본과 과거 음원 이력을 구분합니다. 이전 음원은 과거 커밋과 아직 교체되지 않은 운영 배포에 남을 수 있습니다. 이력 정리·권리자 허가와 운영 반영은 별도 승인 대상입니다.

## Executed verification / 실행 검증

2026-12-14, Node.js v24.24.0, FFmpeg 7.1.6, Chromium through Python Playwright, local HTTP server.

- All five existing Node commands passed, 36 checks total, 0 failures.
- Browser preview worked for both replacement presets.
- Practice input triggered 26 consecutive letter hits at 33 ms pacing for each preset, cycling through four distinct decoded clips.
- Backspace and Enter each triggered their dedicated clip. Measured summed waveform peak for 26 letters plus those two events was 0.3213 for ceramic and 0.2844 for aluminium, below PCM full scale.
- Sound choice and 99% volume survived reload. Off produced no key event audio. The synthesized retro option remained selectable.
- No previous encoded PCM clip occurs unchanged in the replacement bank.
- The playback JavaScript, game HTML/CSS, game engine, device artwork, APIs, SQL and existing workflows are byte-for-byte unchanged from baseline.
- This environment verified browser audio scheduling and decoded waveforms. Subjective listening on speakers/headphones remains the owner's Preview acceptance step.

두 프리셋의 미리 듣기·Practice 연속 입력·삭제·제출·설정 저장을 검증했습니다. 실제 스피커의 청감은 Preview에서 소유자가 확인할 항목으로 남깁니다. 정적·모의 API 테스트를 새로운 운영 인증 검증으로 표현하지 않습니다.


## Distinct-profile revision / 두 음색 구분 보완

The owner found the first Preview too similar. That candidate reused the same six source hits with different EQ cutoffs. This revision uses twelve separate hits, a lower/rounder body for ceramic and a shorter/brighter attack for aluminium. Source remains the same CC0 pack. Existing labels are tonal presets.

첫 교체본의 두 소리가 비슷하다는 사용자 피드백에 따라 원본 타건 선택, 피치, 길이와 주파수 처리를 분리했습니다. 도자기는 낮고 둥근 음색, 알루미늄은 짧고 선명한 음색을 목표로 합니다. 실제 재질별 키보드 녹음이라는 주장은 하지 않습니다.

Measured letter-bank power-spectrum centroid is approximately 994 Hz for ceramic and 3271 Hz for aluminium at 22050 Hz PCM. These are objective waveform differences, not a substitute for the owner's subjective listening approval.

Run node qa-key-sound-profiles.cjs for four PCM/manifest regression checks. Browser preview/Practice and the existing suite are rerun for this revision. Subjective listening remains pending.

Revision verification completed on Node.js v24.24.0. Existing regressions passed 36/36 and the new PCM profile suite passed 4/4 (40 total). Local Chromium exercised both preview presets and Practice input. Four variants per preset cycled correctly at 33 ms key pacing, with 28 recorded events per profile including Backspace and Enter. Summed waveform peaks were 0.3417 and 0.2609. Saved settings, Off and retro-option smoke checks passed. These measurements verify signal differences and playback behavior. The owner's listening acceptance remains pending.

## Preview loading diagnosis / Preview 로딩 확인 보완

The owner reported hearing no change on the supplied URL. The earlier deployment overview identified d5d96a5, but selected-output identity on the owner's browser was not established. Cache involvement remains unconfirmed. Add a bank revision marker and versioned script URLs to make loading observable. The settings note reads the revision from the loaded bank and derives 180 ms / 95 ms directly from its encoded first letter clip.

새 버전 표시는 실제 로드된 음원 데이터에서 읽습니다. 도자기 180 ms, 알루미늄 95 ms를 보여주며 이 조치 자체가 새로운 음색 가공을 의미하지 않습니다. 기존 d5d96a5의 PCM 데이터를 유지합니다.

A local Chromium test intercepted the actual AudioBufferSourceNode.start output. The preview first-letter PCM hashes matched ca0bd73a…236dea for ceramic and 3963be69…499b2 for aluminium. Practice captured 24 letter events plus Backspace and Enter for each option, matching exactly that option's six manifest PCM hashes. Reload preserved the selected option. All 40 Node checks passed again. These checks establish selected-file routing and waveform identity. Subjective listening remains the owner's acceptance step.
