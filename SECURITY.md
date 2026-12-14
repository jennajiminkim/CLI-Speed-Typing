# Security policy / 보안 정책

## Supported scope / 지원 범위

The current main branch is the maintenance target. Historical feature branches and snapshots receive no independent support commitment. This educational service is not offered with a security SLA.
현재 main을 유지관리 대상으로 삼으며 과거 브랜치별 지원이나 보안 응답 기한을 보장하지 않습니다.

## Private reporting / 비공개 제보

Use GitHub's **Report a vulnerability** on the repository Security page if private vulnerability reporting is enabled. Check that the form is private before including technical details.

If that option is unavailable, open a public issue containing only a request for a private contact channel, without exploit details, account information or affected secrets. Wait for a maintainer-provided private route. No unverified email address is designated here.

Security page / 보안 페이지
https://github.com/jennajiminkim/CLI-Speed-Typing/security

GitHub 비공개 취약점 제보 기능이 열려 있으면 사용해주세요. 없다면 공개 이슈에는 비공개 연락 경로 요청만 남기고, 취약점 상세·실제 토큰·개인정보를 넣지 마세요.

## Useful report contents / 제보 내용

Include affected commit/URL, expected and actual behavior, minimal reproducible steps, likely impact and sanitized evidence. Use your own disposable test identity and report test scope. Do not send credentials, invitation codes or private records.

## Testing boundaries / 테스트 범위

Use a local fork or an explicitly authorized isolated deployment. Avoid production load tests, invitation guessing, other users' data or destructive database operations. Public source licensing does not authorize testing the maintained service beyond ordinary use.

로컬·허가된 격리 환경에서 검증하고, 운영 서비스의 무작위 코드 대입·대량 요청·타인 자료 접근을 피해주세요.

## Known constraints / 알려진 제약

Official validation checks session ownership, active membership, command sequence/text and server timing. It does not guarantee human typing. Server time includes transport latency. The existing email ownership/recovery policy and broader release coverage remain documented limitations. Historical PASS evidence is scoped to its test date and environment.
공식 검증은 사람의 물리적 타이핑을 보증하지 않습니다. 운영 설정·전체 의존성을 포함한 지속적인 보안 감사와는 범위가 다릅니다.
