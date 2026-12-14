# Resource provenance / 외부 리소스·출처

Review date 2026-12-14. This inventory does not assert ownership from an asset's mere presence in Git.
파일 존재만으로 저작권·재배포 권한을 추정하지 않습니다.

| Resource | Evidence / 근거 | Treatment / 처리 |
| --- | --- | --- |
| Project source and docs | Original project history, including AI-assisted development | MIT except paths reserved in ASSET_LICENSE.txt |
| Topology Pixel `dist/pixel.ttf` | Existing original-glyph declaration and MIT text in `dist/FONT-LICENSE.txt` | Existing MIT retained |
| DOSGothic via Noonnu/jsDelivr | Damheo Lee / hurss/fonts upstream MIT text, including reserved-font-name wording | Upstream terms retained. Exact CDN conversion chain not independently verified |
| DungGeunMo via Noonnu/jsDelivr | orioncactus author page and Noonnu license listing | External font terms retained. Verify exact CDN distribution and license evidence before vendoring |
| Supabase JS 2.119.0 via esm.sh | Upstream Supabase MIT license | Upstream terms apply, transitive bundle licenses not exhaustively inventoried |
| Ceramic/aluminium embedded PCM | Original bank introduced in commit `1beecb7` | Excluded from MIT. Current bank replaced with original synthesis. No external recording is included in the current PCM. Superseded recordings and CC0 candidates remain in history with their respective terms. |
| Device SVGs | Work artwork commits `d9bc993`, `8b5afa2` | AI-assisted design/manual editing confirmed. Excluded from MIT. No modification, redistribution or commercial use granted |
| Synthesized retro keyboard | Project JavaScript synthesis, no imported recording | Current distribution reserved under ASSET_LICENSE.txt. Prior valid grants preserved |

Source references / 출처

- DOS fonts author repository and license — https://github.com/hurss/fonts and https://github.com/hurss/fonts/blob/master/LICENSE.txt
- DungGeunMo author page — https://cactus.tistory.com/193
- DungGeunMo listing — https://noonnu.cc/font_page/250
- Supabase JS — https://github.com/supabase/supabase-js and https://github.com/supabase/supabase-js/blob/master/LICENSE

The root MIT text does not replace these notices. No external font files were newly downloaded into the repository. CDN services are delivery mechanisms, not evidence that every hosted item shares one license.

루트 MIT로 외부 자산을 재허가하지 않습니다. 글꼴 저자의 허가와 실제 CDN 변환 배포본의 출처를 구분하며, SVG의 수정·재배포·상업적 이용은 허가하지 않으며, 현재 음원은 독립 합성으로 교체했으며 과거 커밋의 이전 음원은 허가 미확인 상태입니다. 과거 음원의 허가·이력 처리 확인이 필요하고 SVG에는 ASSET_POLICY.md를 적용합니다.

Historical CC0 candidate source — https://opengameart.org/content/keyboard-soundpack-1-typing-and-single-keystrokes
CC0 1.0 — https://creativecommons.org/publicdomain/zero/1.0/

Current original synthesized PCM and the listed audio-source files follow ASSET_LICENSE.txt. Historic CC0 resources retain their own dedication. 현재 합성음과 명시한 음원 소스는 별도 이용 제한이며, 과거 CC0 자료의 허가는 유지됩니다.
