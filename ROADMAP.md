# Roadmap / 개발·유지관리 계획

This is a direction of work, with no promised dates. Proposed work is not a shipped feature.
확정 일정이 없는 유지관리 방향입니다. 계획과 구현 상태를 구분합니다.

## Implemented / 구현 완료

- Fixed 10-command elapsed-time Speedrun, countdown, correction, accuracy, score and combo.
- Practice and browser-local daily best.
- Invitation registration, Supabase Auth, membership-gated friends leaderboard.
- Server sessions, sequential validation, server elapsed time and faster-only daily best.
- Async official Retry generation guards with six deterministic regression scenarios.
- Light/Night topology and saved sound/volume settings.

고정 문구 완주, 연습·개인 기록, 초대 인증, 서버 검증 랭킹, 재시도 비동기 결함 수정, 테마·타건음 설정이 구현되어 있습니다.

## Public-source preparation / 공개 준비

- Original synthesized replacement prepared for Preview review after CC0 candidates sounded too similar. Resolve historical copies of the superseded recordings separately. Preserve the maintainer’s restricted-use SVG policy.
- Verify exact CDN font-distribution provenance and preserve relevant notices.
- Make independent backend setup reproducible, including project URL configuration and unique migration versions.
- Document deployment/CI triggers and consider future documentation-only build skipping.
- Extend automated coverage to audio behavior and the complete existing regression suite in CI.

독립 합성 교체본 청취 승인과 과거 음원 이력 처리와 SVG 이용 제한 고지, CDN 배포본 출처, 독립 백엔드 설치와 마이그레이션, CI 범위가 우선 보완 대상입니다.

## Maintenance / 유지관리

- Broader exact-viewport, keyboard, reduced-motion and mobile checks.
- Email ownership and account recovery policy review.
- Dependency/CDN availability and security review.
- Ranking pagination beyond 100 records, rate/abuse controls and clearer network-latency fairness documentation.

반응형·접근성, 계정 복구, 의존성, 랭킹 페이지 처리·남용 방어를 점검합니다.

## Ideas under consideration / 검토 중

Real CLI learning content with explanations, a rotating command bank, Command Collection, server-backed leader Ghost replay and Boss Command stages.
실제 명령어 해설, 순환 출제, 명령어 모음, 실제 리더 고스트와 보스 모드는 검토 중이며 현재 기능으로 소개하지 않습니다.
