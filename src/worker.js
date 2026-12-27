import { Room } from "./room.js";
import { Lobby } from "./lobby.js";
import { Jan } from "./jan.js";
import { Brain } from "./brain.js";
export { Room, Lobby, Jan, Brain };

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/ws") {
      if (request.headers.get("Upgrade") !== "websocket") {
        return new Response("Expected WebSocket", { status: 426 });
      }
      const code = (url.searchParams.get("room") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
      if (!code) return new Response("Missing room", { status: 400 });
      const headers = new Headers(request.headers);
      headers.set("x-room-code", code);
      const stub = env.ROOM.get(env.ROOM.idFromName(code));
      return stub.fetch(new Request(request, { headers }));
    }
    if (url.pathname === "/ws-jan") {
      if (request.headers.get("Upgrade") !== "websocket") return new Response("Expected WebSocket", { status: 426 });
      return env.JAN.get(env.JAN.idFromName("jan")).fetch(request);
    }
    if (url.pathname === "/api/brain-create") {       // 관리자 비밀번호가 맞아야 두뇌게임 방이 생긴다
      if (request.method !== "POST") return new Response("Method not allowed", { status: 405 });
      let m; try { m = await request.json(); } catch {}
      if (!m || typeof m !== "object") return Response.json({ msg: "잘못된 요청이에요" }, { status: 400 });
      const post = (name, path, body) => env.BRAIN.get(env.BRAIN.idFromName(name)).fetch("https://brain" + path, { method: "POST", body: JSON.stringify(body) });
      const chk = await post("_gate", "/check", { pw: m.pw, ip: request.headers.get("cf-connecting-ip") || "" });
      if (!chk.ok) return Response.json({ msg: (await chk.json()).msg }, { status: chk.status });
      for (let i = 0; i < 5; i++) {
        const code = Array.from(crypto.getRandomValues(new Uint8Array(5)), (x) => "ABCDEFGHJKLMNPQRSTUVWXYZ23456789"[x % 32]).join("");
        if ((await (await post(code, "/open", { game: m.game })).json()).ok) return Response.json({ code });
      }
      return Response.json({ msg: "방을 만들지 못했어요. 다시 시도해 주세요." }, { status: 500 });
    }
    if (url.pathname === "/ws-brain") {
      if (request.headers.get("Upgrade") !== "websocket") return new Response("Expected WebSocket", { status: 426 });
      const code = (url.searchParams.get("room") || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
      if (!code) return new Response("Missing room", { status: 400 });
      return env.BRAIN.get(env.BRAIN.idFromName(code)).fetch(request);
    }
    if (url.pathname === "/api/rooms") {
      const lobby = env.LOBBY.get(env.LOBBY.idFromName("main"));
      return lobby.fetch("https://lobby/list");
    }
    return new Response("Not found", { status: 404 });
  },
};
