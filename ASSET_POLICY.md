# Artwork and audio policy / 그림·음원 이용 정책

Updated 2026-12-14 following the maintainer's clarification.

## Device SVGs / 장비 SVG 12개

This policy covers Light and Night files for router, switch, linux-server, client, internet and secret-core in dist/assets/.

The designs were developed through AI-assisted project conversations and manual shape editing. Hong Jimin reserves all applicable rights in these assets. No permission is granted for modification, redistribution or commercial use of the SVG artwork. Obtain separate permission from the maintainer before any of those uses. The root MIT grant excludes this artwork.

AI 대화의 생성 시안과 직접 편집한 도형으로 제작했습니다. 홍지민이 적용 가능한 권리를 유보합니다. SVG의 수정·재배포·상업적 이용을 허가하지 않으며, 해당 이용에는 별도 허가가 필요합니다. 루트 MIT는 이 SVG에 적용되지 않습니다.

This policy is subject to applicable law, statutory exceptions, existing valid permissions and GitHub's platform terms. Public repositories can be viewed and forked under those terms. This notice does not promise technical prevention of copying or exclusive copyright in every AI-generated element.

공개 GitHub 저장소에는 플랫폼 약관에 따른 열람·포크 권한이 적용됩니다. 이 문구로 다운로드·복사를 기술적으로 막거나 AI 생성 요소 전체의 독점적 저작권을 보증하지 않습니다.

GitHub guidance — https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository

## Ceramic/aluminium PCM / 도자기·알루미늄 합성음

The current original-synth-v1 bank is generated from deterministic noise, damped oscillations and envelopes in scripts/build-synth-key-sounds.cjs. That generator reads no external audio. Its code and generated PCM are included in the project's MIT grant within LICENSE_SCOPE.md.

현재 original-synth-v1은 외부 녹음 없이 결정적 노이즈·감쇠 진동·엔벌로프로 생성한 합성음입니다. 합성 코드와 생성 PCM은 프로젝트의 권리 범위에서 MIT에 포함합니다.

The preset names describe tonal goals, not recordings of physical keyboard materials. docs/audio-sources.json records clip hashes. docs/original-synth-audio.md describes reproduction and acceptance.

Earlier commits still contain superseded recordings with unverified permission and CC0 candidates. Their historical rights findings are preserved. No history rewrite is performed.

두 이름은 합성 음색의 목표를 나타냅니다. 과거 음원의 권리 검토와 이력 처리는 별도 사항으로 유지합니다.

## Project description / 프로젝트 소개

Describe this as MIT-licensed project code and original synthesized PCM, with separately restricted SVGs. The full game asset package is not represented as unrestricted open source.

자체 코드·문서는 MIT, SVG는 별도 이용 제한, 현재 음원은 독립 합성 PCM으로 MIT 적용, 과거 교체 전 음원은 허가 미확인으로 구분해 소개합니다. 전체 게임 자산을 자유롭게 수정·재배포 가능한 오픈소스로 표시하지 않습니다.
