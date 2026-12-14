# License scope / 라이선스 적용 범위

The root LICENSE retains the standard MIT text for original project code and documentation except the explicitly reserved assets/audio-source files below, and only to the extent of project-held rights.

루트 MIT는 아래 제외 항목을 명시한 자체 코드·문서에 적용합니다.

## Reserved assets and audio source / 자산·음원 소스 제외

ASSET_LICENSE.txt governs all twelve device SVGs, current keyboard sound presets, generated PCM, and the audio-source files listed there. Modification, redistribution and commercial use require separate maintainer permission. The current distribution's reserved paths are:

- dist/assets/*.svg
- dist/key-sound-samples.js
- dist/key-sound.js
- scripts/build-synth-key-sounds.cjs
- Audio embedded in dist/sound-check.html

음원 생성 소스를 통해 동일 자산이 재생성되는 범위까지 분명히 하기 위해 위 음원 관련 소스 파일도 현재 MIT 허가에서 제외합니다. 일반 게임 로직·CSS·서버 코드와 음원 소스의 범위를 구분합니다.

## Provenance / 제작 경위

The SVGs derive from AI-assisted conversation designs and manually edited shapes. The current ceramic/aluminium bank is original procedural synthesis generated without reading external audio. The retro preset is synthesized in dist/key-sound.js. The earlier user-supplied recordings and CC0 candidates retain their actual historical provenance.

SVG는 AI 대화 시안과 직접 수정한 도형, 현재 타건음은 AI 협업 절차적 합성으로 제작했습니다. 이전 녹음 자료의 출처를 변경하지 않습니다.

## Historical grants and separate terms / 기존 허가·별도 조건

Earlier public copies carried MIT grants for synthesis code/PCM, and the CC0 source pack retained CC0. This current notice does not revoke any valid prior permissions. Superseded recordings with unverified permission remain a historical issue. No history rewrite is performed.

과거 공개본에 이미 유효하게 부여된 MIT·CC0 등의 허가는 존중하며 이번 정책으로 소급 취소하지 않습니다. 과거 타인 녹음의 권한 문제는 별도 검토 사항입니다.

The original pixel font retains dist/FONT-LICENSE.txt. DOSGothic, DungGeunMo and Supabase JS retain their upstream terms. Statutory exceptions and GitHub public repository view/fork rights remain applicable. No exclusive copyright in every AI-generated element is guaranteed.

See ASSET_POLICY.md and THIRD_PARTY_NOTICES.md.
