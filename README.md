# CLI Speed Typing

**10 COMMANDS. ONE RUN. BEAT YOUR BEST!**

A retro browser typing game inspired by network and Linux CLI learning, created by Hong Jimin with AI-assisted implementation and QA.
네트워크·리눅스 CLI 학습 경험에서 출발한 레트로 타이핑 게임입니다. 홍지민이 기획·디자인과 완성 기준을 정하고 AI와 협업해 구현·검증했습니다.

[Play / 플레이](https://cli-speed-typing.vercel.app/) · [Contributing / 기여](CONTRIBUTING.md) · [Roadmap / 개발 계획](ROADMAP.md) · [Security / 보안](SECURITY.md)

## What works / 구현된 기능

- Ten fixed **fictional demo strings**, split Easy 3 / Normal 4 / Hard 3, with a three-second countdown. Exact input plus Enter advances each command. These are typing exercises, not a real CLI interpreter or a complete command-learning curriculum.
- Elapsed-time Speedrun with editable mistakes, accuracy, score and combo feedback. The tenth successful command freezes the local timer.
- Browser-local daily personal bests using the Asia/Seoul calendar. Practice and incomplete runs do not update completed personal bests.
- Invitation registration, Supabase Auth login, active membership authorization and a friends-only daily leaderboard.
- Official sessions and sequential command validation through Vercel API functions. Supabase calculates official elapsed time from server timestamps and retains only a faster daily best per member.
- Official results and local personal bests are distinct. Network latency affects official time. Timing checks do not establish that a human typed the run.
- Light/Night topology artwork, saved theme preference, keyboard-sound settings and volume. Original procedural ceramic/aluminium tonal presets, synthesized retro keyboard sound and Off are available.

고정된 가상 문구 10개를 정확히 입력해 완주 시간을 겨룹니다. 연습 모드, 기기별 개인 최고 기록, 초대 회원 인증, 서버 검증 일일 친구 랭킹이 구현되어 있습니다. 공식 기록에는 네트워크 지연이 포함되며 자동 입력을 완전히 방지하지는 않습니다.

## Current limitations / 현재 한계

The command set does not rotate daily. The Archive button remains a placeholder and the leader Ghost timeline is unavailable. Boss Command is unimplemented. Leaderboard reads are limited to 100 rows. Email ownership/recovery policy and broader responsive coverage need further review. No user-growth or community-contribution metrics are claimed.

매일 새로운 명령어, 명령어 보관함, 실제 리더 고스트 재생, 보스 모드는 구현되지 않았습니다. 과거 QA의 PASS와 미검증 범위는 원문을 보존했습니다. 해당 기록을 현재 전체 보안 감사의 완료로 해석하지 마세요.

## Local play / 로컬 실행

Python 3 and a browser are sufficient for local gameplay. Node.js 22+ is recommended for tests. There is no npm build or package installation step for the static game.

```bash
git clone https://github.com/jennajiminkim/CLI-Speed-Typing.git
cd CLI-Speed-Typing
python3 -m http.server 8000 --directory dist
```

Open [localhost:8000](http://localhost:8000). CDN fonts and the Supabase browser SDK require internet access. Browser audio starts after a user gesture.
로컬 게임은 로그인 없이 실행할 수 있습니다. 정적 서버만으로는 Vercel API와 공식 랭킹이 실행되지 않습니다.

## Tests / 테스트

```bash
node test.cjs
node qa-speedrun.cjs
node test-auth.cjs
node qa-phase3.cjs
node qa-official-retry.cjs
```

At source commit `f49c267`, rerun on 2026-12-14 with Node.js v24.24.0, all **36 checks passed** (8 + 5 + 9 + 8 + 6). These combine engine tests, static contracts, mocked API tests and deterministic async Retry tests. They do not substitute for live Auth/RLS, browser, accessibility or audio-listening QA.

테스트 종류와 실제 실행 결과는 [공개 준비 검토](docs/open-source-readiness.md), 과거 실행 증거와 미검증 항목은 [Phase 3 QA 보고서](docs/phase3-e2e-qa-report.md)에서 확인할 수 있습니다.

## Stack and structure / 기술 구성

| Path | Purpose / 역할 |
| --- | --- |
| `dist/` | HTML, CSS, vanilla JavaScript, SVG and Web Audio browser game |
| `dist/engine.js` | Local game rules / 로컬 게임 엔진 |
| `dist/ranked-client.js` | Official run client / 공식 세션 클라이언트 |
| `api/` | Node.js Vercel server functions / 서버 인증·기록 검증 |
| `supabase/migrations/` | PostgreSQL, RLS and trusted RPC definitions |
| `scripts/` | Administrator invitation-code generator |
| `docs/` | Historical implementation and QA evidence |
| `.github/workflows/` | Existing branch/PR checks, with limited trigger coverage |

The browser imports Supabase JS 2.119.0 through esm.sh. DOSGothic and DungGeunMo are loaded through jsDelivr. No bundler or frontend framework is required.

## Backend and deployment / 백엔드·배포

Vercel uses the repository root with output directory `dist` and the root `api/` functions. The maintained deployment has invitation-only ranking. Public source availability does not grant membership or administrative access.

Server environment variables are `CLI_SUPABASE_URL`, `CLI_SUPABASE_PUBLISHABLE_KEY` and `CLI_SUPABASE_SECRET_KEY`. Keep the secret server-side and out of Git, browser assets and reports. `/api/public-config` returns only public configuration.

**Fork setup needs engineering review.** The current client/server bind to the maintainer's Supabase project. A fork must use its own project and review those URL guards. Four migrations share the `20261110` version prefix. Reconcile version order in a disposable database before fresh setup. Do not replay SQL against the maintained database. Static local gameplay is the reproducible entry point today.

포크의 독립 랭킹 설치는 아직 원클릭으로 재현되지 않습니다. 전용 테스트 DB에서 설정·마이그레이션 순서를 검토해야 합니다. 기존 [Phase 2](docs/phase2-invite-auth.md)·[Phase 3](docs/phase3-server-ranked-implementation.md) 문서는 당시 브랜치 상태를 기록한 자료로, 과거 Preview 전용 안내를 현재 운영 설정에 그대로 적용하지 마세요.

## License and assets / 라이선스·자산

Original project source code and documentation are MIT-licensed, subject to the explicit scope in [LICENSE_SCOPE.md](LICENSE_SCOPE.md). The bundled original pixel font retains [its existing MIT notice](dist/FONT-LICENSE.txt).

**Current keyboard sounds, their listed audio source files and all device SVGs are separately reserved against modification, redistribution and commercial use.** See [ASSET_LICENSE.txt](ASSET_LICENSE.txt). Current sounds are AI-assisted original procedural synthesis. Earlier public grants and historical recording provenance are preserved. See [ASSET_POLICY.md](ASSET_POLICY.md). Third-party fonts and libraries retain their own terms. The repository is not represented as an unrestricted MIT asset pack. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) before redistributing assets.

자체 코드·문서는 MIT를 적용합니다. 현재 합성 타건음과 명시한 음원 소스, 장비 SVG의 수정·재배포·상업적 이용은 허가하지 않으며 별도 허가가 필요합니다. 기존에 유효하게 부여된 허가는 유지됩니다. 과거 커밋의 이전 녹음 권한은 미확인 상태로 남아 있습니다. 외부 글꼴·라이브러리의 원래 조건을 보존합니다.

Sample provenance and reproducible processing / 음원 출처·재현 방법 — [Original synthesis](docs/original-synth-audio.md).

Audio-profile regression / 음색 구분 회귀 검사

    node qa-key-sound-profiles.cjs
    node qa-key-sound-playback.cjs

Four additional PCM/manifest checks cover original synthesis provenance, waveform/envelope separation, clip integrity and key-role distinctions. These supplement the 36 existing checks. The owner selected the original synthesis candidate for the maintained release.

Current synthesis source and review / 현재 합성음 출처·검증 — [Original synthesis](docs/original-synth-audio.md).

Keyboard audio improvement candidate / 타건음 개선 후보 — [changes and QA](docs/keyboard-audio-dynamics-qa.md). The playback suite adds ten deterministic routing/scheduling checks using DOM and Web Audio doubles.
