# Open-source readiness review / 오픈소스 공개 준비 검토

Review date 2026-12-14. Baseline main commit `f49c267ae4a33171ca8af8a107ff96c1cf9fb5e9`.
This is a repository review, not a new live authorization audit or program eligibility determination.
저장소 공개 준비 검토이며 신규 운영 보안 감사나 지원 프로그램 선정 판정이 아닙니다.

## Repository and deployment / 저장소·배포

The repository is public, with five branches and 45 reachable commits at baseline. Branch tips were inspected without rewriting or deleting history.

| Branch | Tip |
| --- | --- |
| main | f49c267 |
| feature/typewriter-key-sound | f49c267 |
| design/pixel-arcade-theme-toggle | 5eef155 |
| feature/server-verified-ranking-phase3 | 54f05fd |
| feature/invite-auth-phase2 | 682b7fa |

The public Production `/key-sound.js` matched the baseline source SHA-256 `13207140c5462a1ed11b6ffe1075bf32fa62075c6025be5e18b643d0220f9e74`.
No manual redeploy, promotion, database query or migration is part of this review. Vercel's existing Git integration uses automatic deployment behavior. Documentation is prepared on a separate review branch to preserve Production. A Git-triggered Preview, if generated, is separate from a requested runtime release.

기존 운영 코드·DB·설정·공식 기록을 수정하지 않습니다. 문서 브랜치와 운영 배포를 구분하며, 자동 Git 연동에 의해 생기는 Preview 여부는 최종 작업 보고에서 따로 안내합니다.

## Changes / 변경

README, CONTRIBUTING, ROADMAP and SECURITY now include English and Korean. README corrects obsolete local-only claims, explains server ranking, local reproduction, five test commands and actual limits. The root MIT grant is explicitly limited by LICENSE_SCOPE.md. THIRD_PARTY_NOTICES.md tracks resource provenance and exclusions. Historical plans and QA reports remain unchanged and dated.

라이선스·문서 변경만 검토 대상으로 삼고 과거 개발·검증 기록을 보존했습니다. About description and relevant topics were updated through GitHub's repository metadata UI.

## License findings / 라이선스

| Item | Finding / 판단 |
| --- | --- |
| Original source/docs | MIT granted for rights held by project authors |
| Original bundled pixel font | Existing MIT declaration retained |
| DOSGothic | Upstream MIT found. Exact remotely hosted conversion chain remains unverified |
| DungGeunMo | Author/source references recorded. Exact CDN-distribution clearance remains open |
| Supabase JS | Upstream MIT found. Transitive remote bundle inventory incomplete |
| Ceramic/aluminium recordings | Explicit downstream redistribution authorization missing. Excluded from new grant |
| Twelve device SVGs | Source-rights/redistribution evidence absent in repository. Excluded from new grant |
| Retro synthesized audio | Original JavaScript synthesis included in source-code license |

Do not claim that every asset is MIT-licensed. Owner confirmation should identify the recording creator/source, permission for editing, public redistribution and commercial reuse, and corresponding artwork provenance. Public hosting and permission to use an item inside one game are not automatically equivalent to a redistribution grant.

제공된 녹음과 그림은 현재 사용 사실만 확인할 수 있어 재배포 권한을 확정하지 않았습니다. 권리 확인 전 파일을 임의로 삭제하거나 다른 라이선스로 바꾸지 않았습니다.

## Sensitive material review / 민감 자료 점검

- Enumerated all 45 commits reachable from fetched public branch refs and scanned 118 unique blob versions (109 tree objects also enumerated).
- Checked for private-key headers, GitHub token patterns, long Supabase secret-key signatures, AWS access keys, JWT-shaped strings, credential-bearing database URIs and email patterns. No matches in blob content.
- Reviewed current API environment-variable usage, public configuration output and the binary/base64 asset inventory. No committed .env files, account exports, raw private course PDFs, original keyboard videos or screenshot evidence were found in the reachable file-path inventory.
- The Supabase project URL/identifier is present in source. It is a public identifier, not an administrative credential. The browser is designed to obtain only a publishable key.
- Commit author metadata is public and preserved. Author identities were not republished in this report.
- Pattern scans cannot exclude arbitrary passwords, novel secret formats, sensitive speech hidden in binary media, unreachable/deleted remote objects, GitHub issue/attachment content or private service-side data. Source/rights review remains necessary for binary media.
- No account, official record, auth policy or deployment secret was inspected or modified.

공개 브랜치에서 접근 가능한 이력의 정형 패턴 검사 결과이며, 모든 형태의 개인정보·비밀정보가 없다는 보증은 아닙니다. 비공개 교육 자료로 확인된 파일은 없었고, 가상 명령어 데이터가 사용됩니다. GitHub 이슈·첨부·접근 불가능한 객체·미디어 내용 전체는 이번 검토 범위에 포함되지 않습니다.

## Tests / 테스트

Executed on Node.js v24.24.0 in an isolated local checkout of baseline source.

| Command | Result |
| --- | --- |
| node test.cjs | 8 passed |
| node qa-speedrun.cjs | 5 passed |
| node test-auth.cjs | 9 passed |
| node qa-phase3.cjs | 8 passed |
| node qa-official-retry.cjs | 6 passed |
| Total | 36 passed, 0 failed |

Static/mocked Auth/API checks are not new live security evidence. Historical live evidence and open coverage limits remain in docs/phase3-e2e-qa-report.md. Existing CI triggers omit main-push coverage and the standalone Retry suite. CI was not modified during this documentation task.

정적·모의 API 테스트와 실제 운영 인증 검증을 구분했습니다. 기존 테스트·게임·배포 코드의 변경 없이 문서 링크와 Git diff도 검사합니다.

## Readiness / 신청 준비 상태

**PARTIAL.** Source documentation and contribution guidance are prepared. Full asset redistribution clearance is unresolved. Independent backend installation has project URL guards and four duplicate migration version prefixes that need separate engineering work. Broad responsive/security coverage is not claimed.

Do not submit a claim that all repository assets are unrestricted open source. Resolve or accurately disclose the licensing exclusions before presenting this as a fully cleared open-source package. No program acceptance, eligibility or existing community traction is guaranteed.

**부분 준비 완료.** 신청 소개에 실제 기능·검증 범위·자산 라이선스 제외를 정확히 기재할 수 있도록 문서를 정리했습니다. 음원·SVG 권리 확인과 외부 폰트 배포본 근거가 남아 있어 완전한 공개 준비 완료로 판단하지 않습니다.


## Maintainer clarification / 소유자 확인 후 갱신 — 2026-12-14

This supersedes the earlier pending-provenance wording for SVGs. The maintainer confirmed AI-assisted conversation designs and manually edited shapes, and explicitly requested no modification, redistribution or commercial use. ASSET_POLICY.md records this subject to applicable rights/law and GitHub terms. The source-code/documentation MIT grant remains separate.

SVG 제작 경위는 확인되었으며 수정·재배포·상업적 이용 불허 정책을 기록했습니다. 이전 표의 SVG 확인 대기 상태는 이 항목으로 갱신합니다.

The ceramic/aluminium videos were recorded by someone else. Original sources, licenses and permission remain unverified. Original-owner permission or appropriately licensed replacement is needed. This documentation does not clear existing game-hosting rights. No runtime, asset, SQL or historical QA file changed.

도자기·알루미늄은 타인 녹음으로 정정합니다. 현재 게임 사용·공개 저장소 재배포의 허가가 확인되지 않았으며 원 권리자 허가 또는 적절한 대체가 필요합니다.

Readiness remains PARTIAL. The code is offered under MIT with separately restricted SVGs and uncleared recordings. This is not unrestricted licensing of the complete game package or a determination of support-program eligibility.


## CC0 replacement candidate / CC0 교체 후보 — 2026-12-14

The user authorized replacement of the two unverified sample groups. The current candidate uses unicaegames' Keyboard Soundpack #1 under CC0 1.0. Source identity, archive/clip hashes, upstream readme, license text and reproduction steps are recorded in docs/licensed-audio-review.md and docs/audio-sources.json. This supersedes the earlier current-bank permission blocker only for the replacement candidate.

사용자가 음원 교체를 승인하여 현재 후보 샘플을 CC0 출처로 교체했습니다. 기존 음원에 관한 이전 검토 결과는 역사적 기록으로 보존합니다. Preview 청취 승인과 별도 병합 승인이 남아 있습니다.

Earlier commits and the existing Production remain on the old bank until separately approved changes. Historical copies of the old recordings remain unresolved. SVG restrictions and external font provenance limitations continue to apply. Readiness remains PARTIAL.


## Original synthesis candidate / 독립 합성 후보 — 2026-12-14

After the owner reported insufficient audible distinction in the CC0 candidates, the current candidate replaces both banks with original procedural synthesis. The current generator reads no external recording. Its source and PCM hashes are recorded in docs/original-synth-audio.md and docs/audio-sources.json. The current code/generated PCM MIT scope and separately reserved SVG rights remain explicit.

사용자 피드백 후 현재 후보를 외부 녹음 없는 독립 합성으로 변경했습니다. 과거 녹음의 권리·이력 문제는 별도로 남아 있으며, 이번 후보는 Preview 청취·병합·운영 승인을 기다립니다.


## Owner-directed main release / 소유자 지시 기본 브랜치 반영 — 2026-12-14

The owner selected AI-assisted original synthesized keyboard sounds and the existing AI-assisted/manually edited device SVGs, with no new permission for modification, redistribution or commercial use. ASSET_LICENSE.txt and per-directory notices define the current exclusions, including listed audio-source files so the root MIT scope is explicit.

소유자가 독립 합성 타건음과 SVG의 이용 제한 정책을 기본 브랜치에 반영하도록 지시했습니다. 일반 코드·문서는 MIT를 유지하고 현재 음원·명시한 음원 소스·SVG는 별도 제한을 적용합니다.

Earlier synthesis candidates were publicly offered under MIT and CC0 source packs retain CC0. Existing valid rights in those prior copies remain effective. Unverified recordings remain historical findings. This update does not rewrite history or relabel recordings as AI-generated content.

The repository is a mixed-license/source-available distribution with MIT-covered portions and reserved assets/audio sources. It must not be described as an unrestricted MIT game package. Support-program eligibility has not been determined.

### Release verification / 반영 전 검증

On 2026-12-14, Node.js v24.24.0 executed test.cjs (8), qa-speedrun.cjs (5), test-auth.cjs (9), qa-phase3.cjs (8), qa-official-retry.cjs (6), and qa-key-sound-profiles.cjs (4). All 40 checks passed. These include static/mocked checks and deterministic asynchronous/PCM checks, with the same limitations stated by each suite. No new live ranking record or account mutation was used.

The policy update leaves all twelve SVG bytes, generated PCM, gameplay/audio playback code and direct-comparison page bytes identical to the accepted original-synthesis candidate 705a603. The generator change updates only the manifest license wording. Rebuilding reproduces the same waveform and comparison page.

합성 후보 대비 SVG·음원 파형·재생 코드·게임 화면은 동일하며, 문서·이용 제한 고지와 생성기의 라이선스 메타데이터만 변경했습니다. 과거 녹음 이력은 보존합니다.
