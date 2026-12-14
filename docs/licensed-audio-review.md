# CC0 sample replacement / CC0 음원 교체 검토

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

Six upstream single-keystroke WAVs produce two tonal profiles. Each profile has four rotating letter hits, one lower/shorter Backspace hit and one slightly heavier Enter hit. Existing profile IDs, labels, volume storage and playback wiring are preserved. The ceramic profile is low-passed at 2800 Hz; the aluminium profile at 4800 Hz. Both are high-passed at 110 Hz. Leading silence is trimmed, Backspace and Enter are slowed slightly, fades are applied and peaks are matched to 0.22 / 0.18 / 0.25 respectively. The final clips use mono 22050 Hz PCM as expected by the existing decoder.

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
