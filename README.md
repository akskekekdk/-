# 슬리더링크 파티

Cloudflare Workers + Durable Objects(WebSocket) 기반 실시간 슬리더링크. 방당 1~40명이 같은 퍼즐을 풀고 가장 빨리 푼 순서로 순위가 매겨집니다.

- `npm install && npm run dev` — 로컬 실행 (http://localhost:8787)
- `npx wrangler login && npm run deploy` — Cloudflare 배포
- `npm test` — 퍼즐 생성/검증 테스트

방 코드(또는 `?room=CODE` 링크)로 입장. 첫 입장자가 방장이며 난이도(6×6/10×10/15×15)를 골라 시작합니다.
정답 판정은 서버(Durable Object)가 합니다.

## 자동 배포
Cloudflare 대시보드(Workers & Pages → 프로젝트 → Settings → Builds)에서 이 저장소를 연결하면 브랜치에 푸시할 때마다 자동으로 배포됩니다.
