# 슬리더링크 파티

Cloudflare Workers + Durable Objects(WebSocket) 기반 실시간 슬리더링크. 방당 1~40명이 같은 퍼즐을 풀고 가장 빨리 푼 순서로 순위가 매겨집니다.

- `npm install && npm run dev` — 로컬 실행 (http://localhost:8787)
- `npx wrangler login && npm run deploy` — Cloudflare 배포
- `npm test` — 퍼즐 생성/검증 테스트

방 코드(또는 `?room=CODE` 링크)로 입장. 첫 입장자가 방장이며 난이도(6×6/10×10/15×15)를 골라 시작합니다.
정답 판정은 서버(Durable Object)가 합니다.

## 자동 배포
Cloudflare 대시보드(Workers & Pages → 프로젝트 → Settings → Builds)에서 이 저장소를 연결하면 브랜치에 푸시할 때마다 자동으로 배포됩니다.

## 두뇌게임 (`/brain`)
자체 제작 게임 20종. 방은 관리자 비밀번호(`ADMIN_PW`, 특별방과 동일)로만 만들 수 있고, 참가자는 방 코드나 링크로 들어옵니다. 모두 나간 뒤 10분이 지나면 방이 닫힙니다.
- `public/brain-meta.js` 게임 목록·규칙 설명, `public/brain-draw.js` 게임별 화면, `public/brain-ui.js` 접속·대기실
- `src/brain.js` 방(Durable Object), `src/brain/race.js` 퍼즐 레이스, `src/brain/table.js` 심리전·보드 게임과 봇
