# Resource provenance / 외부 리소스·출처

Audio review updated 2026-12-19; earlier font/library review 2026-12-14. This inventory does not assert ownership from an asset's mere presence in Git.
파일 존재만으로 저작권·재배포 권한을 추정하지 않습니다.

| Resource | Evidence / 근거 | Treatment / 처리 |
| --- | --- | --- |
| Project source and docs | Original project history, including AI-assisted development | MIT except paths reserved in ASSET_LICENSE.txt |
| Topology Pixel `dist/pixel.ttf` | Existing original-glyph declaration and MIT text in `dist/FONT-LICENSE.txt` | Existing MIT retained |
| DOSGothic via Noonnu/jsDelivr | Damheo Lee / hurss/fonts upstream MIT text, including reserved-font-name wording | Upstream terms retained. Exact CDN conversion chain not independently verified |
| DungGeunMo via Noonnu/jsDelivr | orioncactus author page and Noonnu license listing | External font terms retained. Verify exact CDN distribution and license evidence before vendoring |
| Supabase JS 2.119.0 via esm.sh | Upstream Supabase MIT license | Upstream terms apply, transitive bundle licenses not exhaustively inventoried |
| Current aluminum keyboard PCM | StavSounds, alpinemesh and yottasounds via Clatterbox Tactile | CC0. Input/output hashes and source URLs in docs/audio-sources.json |
| Device SVGs | Work artwork commits `d9bc993`, `8b5afa2` | AI-assisted design/manual editing confirmed. Excluded from MIT. No modification, redistribution or commercial use granted |
| Current retro keyboard PCM | BMacZero, yottasounds, knufds, key_1/key_2/key_3/return distributed by Appletrumpet/Typewriter | CC0, byte-identical uploads verified against pinned upstream blobs; credits and processing notes in dist/AUDIO-LICENSE.txt |

Source references / 출처

- DOS fonts author repository and license — https://github.com/hurss/fonts and https://github.com/hurss/fonts/blob/master/LICENSE.txt
- DungGeunMo author page — https://cactus.tistory.com/193
- DungGeunMo listing — https://noonnu.cc/font_page/250
- Supabase JS — https://github.com/supabase/supabase-js and https://github.com/supabase/supabase-js/blob/master/LICENSE

The root MIT text does not replace these notices. No external font files were newly downloaded into the repository. CDN services are delivery mechanisms, not evidence that every hosted item shares one license.

루트 MIT로 외부 자산을 재허가하지 않습니다. 글꼴 저자의 허가와 실제 CDN 변환 배포본의 출처를 구분하며, SVG의 수정·재배포·상업적 이용은 허가하지 않으며, 현재 음원 후보는 CC0 녹음 기반이며 과거 커밋의 이전 음원은 당시 권리 검토 상태를 유지합니다. 과거 음원의 허가·이력 처리 확인이 필요하고 SVG에는 ASSET_POLICY.md를 적용합니다.

Historical CC0 candidate source — https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes
CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/

Historical project-owned synthesis and listed audio-source contributions follow ASSET_LICENSE.txt, subject to valid prior grants. Historical CC0 resources retain their dedication. 과거 자체 합성음의 고지와 유효한 기존 허가, 과거 CC0 자료의 허가는 보존합니다.

Current recording-based audio is an explicit exception to project-owned asset restrictions. Current audio data retain CC0 permissions. The previous selected-keys-v1 Retro candidate retains its CC BY 4.0 history and attribution in earlier commits. Current details and all attribution are in dist/AUDIO-LICENSE.txt. Earlier synthesis and recording reviews remain historical evidence. 현재 외부 녹음 후보에는 원래 허가와 출처·가공 표시를 유지합니다.
