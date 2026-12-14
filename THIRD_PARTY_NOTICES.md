# Resource provenance / 외부 리소스·출처

Review date 2026-12-14. This inventory does not assert ownership from an asset's mere presence in Git.
파일 존재만으로 저작권·재배포 권한을 추정하지 않습니다.

| Resource | Evidence / 근거 | Treatment / 처리 |
| --- | --- | --- |
| Project source and docs | Original project history, including AI-assisted development | MIT for project-held rights |
| Topology Pixel `dist/pixel.ttf` | Existing original-glyph declaration and MIT text in `dist/FONT-LICENSE.txt` | Existing MIT retained |
| DOSGothic via Noonnu/jsDelivr | Damheo Lee / hurss/fonts upstream MIT text, including reserved-font-name wording | Upstream terms retained. Exact CDN conversion chain not independently verified |
| DungGeunMo via Noonnu/jsDelivr | orioncactus author page and Noonnu license listing | External font terms retained. Verify exact CDN distribution and license evidence before vendoring |
| Supabase JS 2.119.0 via esm.sh | Upstream Supabase MIT license | Upstream terms apply, transitive bundle licenses not exhaustively inventoried |
| Ceramic/aluminium embedded PCM | File header says clips were cut from supplied recordings, introduced in commit `1beecb7` | Excluded from MIT. Maintainer confirms recordings are by someone else. Source and game-use/redistribution permission remain unverified |
| Device SVGs | Work artwork commits `d9bc993`, `8b5afa2` | AI-assisted design/manual editing confirmed. Excluded from MIT. No modification, redistribution or commercial use granted |
| Synthesized retro keyboard | Project JavaScript synthesis, no imported recording | Included in project code MIT grant |

Source references / 출처

- DOS fonts author repository and license — https://github.com/hurss/fonts and https://github.com/hurss/fonts/blob/master/LICENSE.txt
- DungGeunMo author page — https://cactus.tistory.com/193
- DungGeunMo listing — https://noonnu.cc/font_page/250
- Supabase JS — https://github.com/supabase/supabase-js and https://github.com/supabase/supabase-js/blob/master/LICENSE

The root MIT text does not replace these notices. No external font files were newly downloaded into the repository. CDN services are delivery mechanisms, not evidence that every hosted item shares one license.

루트 MIT로 외부 자산을 재허가하지 않습니다. 글꼴 저자의 허가와 실제 CDN 변환 배포본의 출처를 구분하며, SVG의 수정·재배포·상업적 이용은 허가하지 않으며, 타인 녹음 음원은 허가 확인이 남아 있습니다. 음원은 원 녹음자의 허가 확인이 필요하고 SVG에는 ASSET_POLICY.md를 적용합니다.
