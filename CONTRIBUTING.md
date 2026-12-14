# Contributing / 기여 안내

English and Korean issues and pull requests are welcome. This is a maintainer-led educational project. There is no established contributor community or response-time commitment.
영문·국문 제안을 받습니다. 현재는 개인 교육 프로젝트이며 운영 중인 대규모 기여 커뮤니티나 응답 기한을 약속하지 않습니다.

## Workflow / 진행 방법

1. Read the README, Roadmap and license scope. For substantial changes, open an issue explaining the user problem and proposed scope.
2. Fork or create a topic branch from current main. Keep the change focused.
3. Run all five Node commands in the README. Include exact commands, results and Node version in the PR.
4. For UI changes, provide actual Light/Night screenshots and viewport sizes. For async logic, include deterministic tests. For audio, distinguish waveform/playback tests from subjective listening.
5. Describe behavior changes, limitations and any backend setup. Request review before a production deployment or database migration.

큰 변경은 먼저 이슈로 목적과 범위를 논의하고, 최신 main에서 작업 브랜치를 만드세요. 다섯 테스트를 실행하고 실제 결과를 PR에 남겨주세요. 런타임·디자인·보안 변경은 각각의 검증 증거를 첨부합니다.

## Safety and rights / 안전·권리

Use local or isolated test environments. Never use the maintained accounts, invitation codes or official records for destructive testing. Never commit secrets, personal screenshots, private course materials or production data exports. Read SECURITY.md for private reporting.

Contributions to MIT-covered code/documentation are submitted under project MIT terms. Reserved audio/artwork contributions require separate maintainer agreement under ASSET_LICENSE.txt. Supply provenance and applicable license text for every new asset. Do not assume recordings, generated images, fonts or copied snippets are automatically MIT-compatible. Existing excluded assets remain excluded.

운영 계정·기록에 영향을 주는 테스트를 피하고, 새 음원·그림·글꼴의 출처와 허가를 확인해주세요. 기존 라이선스 제외 자산의 권리는 이 문서로 바뀌지 않습니다.

## AI-assisted contributions / AI 협업

AI-assisted work is welcome. Explain what you personally reviewed and tested, and disclose material uncertainties. Authors are responsible for correctness, rights and sensitive-data handling. Do not invent tests or performance/community metrics.
AI 사용 여부보다 실제 검토와 재현 가능한 검증을 중시합니다. 실행하지 않은 테스트를 통과했다고 기록하지 마세요.
