# Original synthesized keyboard sounds / 독립 합성 타건음

Revision original-synth-v1. Prepared after the owner reported insufficient audible distinction in the recorded CC0 candidates.

## Method / 생성 방식

scripts/build-synth-key-sounds.cjs creates all twelve PCM clips from deterministic pseudorandom noise, damped sinusoidal components and short amplitude envelopes. It reads no WAV, recording, soundpack or external sample. Reproduction requires Node.js only.

    node scripts/build-synth-key-sounds.cjs
    node qa-key-sound-profiles.cjs

The generator writes the PCM bank, manifest and isolated listening fixture. Its code and generated PCM are within the project's MIT scope for project-held rights. Device SVGs retain their separately restricted terms.

결정적 난수 노이즈, 감쇠 진동과 짧은 엔벌로프로 모든 소리를 생성합니다. 외부 녹음 파일을 입력으로 읽지 않습니다. 코드와 생성 PCM의 허가는 LICENSE_SCOPE.md에 명시하며 SVG의 별도 이용 제한은 유지합니다.

## Tonal targets / 음색 목표

| Preset | Target | Letter length |
| --- | --- | --- |
| Ceramic / 도자기 | Lower, round body and a soft delayed return | 140 ms |
| Aluminium / 알루미늄 | Short, dry, bright contact and a quick return | 52 ms |

Four distinct letter variations rotate. Backspace is lower, shorter and quieter. Enter has more weight. Existing settings, volume, input wiring and the separate retro typewriter synthesis remain intact. The preset names are tonal goals, not claims that physical material keyboards were recorded.

두 프리셋은 합성 음색 목표를 나타냅니다. 실제 재질별 키보드 녹음으로 소개하지 않습니다. 설정창에 original-synth-v1과 현재 선택한 소리의 실제 첫 글자 샘플 길이를 표시합니다.

## Independent comparison / 직접 비교

Open /sound-check.html on this candidate's Preview. Each native audio control plays eight letter hits followed by Backspace and Enter. The WAV data is generated from the exact PCM used in the game, so no saved setting or AudioContext routing is needed for this comparison. The normal game remains at /.

직접 비교 페이지에서 각각의 재생기를 누르면 일반 키 8번, Backspace, Enter가 이어집니다. 설정창 전환과 별개로 게임과 동일한 음원을 들을 수 있습니다.

## Executed verification / 실행 검증

Node.js v24.24.0. Existing five commands passed 36/36 and the PCM suite passed 4/4, 40 total. Local Chromium tests verified the displayed revision and 140/52 ms values. Intercepted actual AudioBufferSourceNode.start PCM matched each preset's manifest SHA-256. A Practice sequence of 24 letters, Backspace and Enter produced 26 events using exactly the selected preset's six distinct clip hashes. Saved settings survived reload.

도자기 첫 글자 PCM SHA-256 starts 86f88665; 알루미늄 starts b465ab96. These hashes establish actual signal identity, not subjective listening acceptance.

The synthesis source, waveform differences and playback behavior were inspected. Final listening quality on the owner's speakers/headphones remains pending. Earlier failed-to-satisfy listening feedback is preserved in the historical CC0 review.

## Release and history / 반영과 이력

This is a Preview candidate awaiting separate merge/release approval. Earlier recordings remain in historical commits and the existing release until separately approved handling. Their rights are not retroactively changed by this independent synthesis.

현재 후보의 독립 합성과 과거 녹음 이력은 구분합니다. 과거 자료의 권리·이력 처리, main 병합과 운영 반영은 별도 승인 대상입니다.
