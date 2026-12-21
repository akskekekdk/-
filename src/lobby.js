import { DurableObject } from "cloudflare:workers";

// Registry of currently open rooms (persisted so it survives DO eviction).
export class Lobby extends DurableObject {
  async fetch(request) {
    const url = new URL(request.url);
    if (request.method === "POST" && url.pathname === "/update") {
      const r = await request.json();
      if (!r || typeof r.code !== "string" || !r.code) return new Response("bad", { status: 400 });
      if (r.count > 0) {
        await this.ctx.storage.put("room:" + r.code, {
          code: r.code, host: String(r.host || "").slice(0, 12), count: r.count | 0,
          max: r.max | 0, phase: r.phase, size: r.size || null, hint: !!r.hint, updated: Date.now(),
        });
      } else {
        await this.ctx.storage.delete("room:" + r.code);
      }
      return new Response("ok");
    }
    if (url.pathname === "/list") {
      const all = await this.ctx.storage.list({ prefix: "room:" });
      const now = Date.now(), out = [];
      for (const [k, v] of all) {
        if (now - v.updated > 12 * 3600e3) { await this.ctx.storage.delete(k); continue; }
        out.push(v);
      }
      out.sort((a, b) => b.updated - a.updated);
      return Response.json(out, { headers: { "cache-control": "no-store" } });
    }
    return new Response("not found", { status: 404 });
  }
}
