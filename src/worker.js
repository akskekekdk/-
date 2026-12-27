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
