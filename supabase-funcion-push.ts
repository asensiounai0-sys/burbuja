// Burbu-JA · función "push": guarda los dispositivos y envía avisos aunque la app esté cerrada.
// Las claves VAPID se crean solas la primera vez y se guardan en la tabla privada push_config.
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
};
const J = (o: unknown, s = 200) => new Response(JSON.stringify(o), { status: s, headers: { ...cors, "Content-Type": "application/json" } });
function serviceKey(): string {
  const k = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (k) return k;
  try { const o = JSON.parse(Deno.env.get("SUPABASE_SECRET_KEYS") || "{}"); const v = Object.values(o)[0]; if (v) return String(v); } catch (_) { /* nada */ }
  return "";
}
const db = createClient(Deno.env.get("SUPABASE_URL")!, serviceKey(), { auth: { persistSession: false } });

let VK: { pub: string; priv: string; subject: string } | null = null;
async function keys() {
  if (VK) return VK;
  const r1 = await db.from("push_config").select("*").eq("id", 1).maybeSingle();
  if (r1.error) throw new Error("push_config: " + r1.error.message + " (clave: " + (Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ? "service_role" : Deno.env.get("SUPABASE_SECRET_KEYS") ? "secret" : "ninguna") + ")");
  let data = r1.data;
  if (!data) {
    const k = webpush.generateVAPIDKeys();
    const r2 = await db.from("push_config").insert({ id: 1, pub: k.publicKey, priv: k.privateKey, subject: "mailto:burbuja@asensiounai0-sys.github.io" });
    if (r2.error && !/duplicate/i.test(r2.error.message)) throw new Error("push_config insert: " + r2.error.message);
    data = (await db.from("push_config").select("*").eq("id", 1).maybeSingle()).data;
    if (!data) throw new Error("No se pudieron guardar las claves");
  }
  VK = data;
  webpush.setVapidDetails(data.subject, data.pub, data.priv);
  return VK!;
}

async function sendTo(uids: string[], payload: Record<string, unknown>) {
  if (!uids.length) return 0;
  const { data: subs } = await db.from("push_subs").select("*").in("user_id", uids);
  let n = 0;
  await Promise.all((subs || []).map(async (s) => {
    try {
      await webpush.sendNotification(
        { endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } },
        JSON.stringify(payload),
        { TTL: (payload.ttl as number) || 3600, urgency: payload.urgent ? "high" : "normal" },
      );
      n++;
    } catch (e) {
      const c = (e as { statusCode?: number }).statusCode;
      if (c === 404 || c === 410) await db.from("push_subs").delete().eq("endpoint", s.endpoint);
    }
  }));
  return n;
}

// Momento Burbu-JA: misma hora sorpresa que calcula la app (entre las 9:00 y las 20:59 UTC)
function momHash(t: string) { let h = 2166136261; for (let i = 0; i < t.length; i++) { h ^= t.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
const momT = (d: string) => Date.parse(d + "T00:00:00Z") + (9 * 60 + momHash("burbuja-momento-" + d) % (12 * 60)) * 60000;
async function moment() {
  const now = Date.now(), d = new Date(now).toISOString().slice(0, 10), T = momT(d);
  if (now < T || now > T + 5 * 60000) return { sent: 0, wait: true };
  const r = await db.from("push_config").update({ moment: d }).eq("id", 1).or("moment.is.null,moment.neq." + d).select("id");
  if (r.error) throw new Error("momento: " + r.error.message);
  if (!r.data?.length) return { sent: 0, done: true };
  const { data: subs } = await db.from("push_subs").select("user_id");
  const uids = [...new Set((subs || []).map((x) => x.user_id))];
  return { sent: await sendTo(uids, { title: "⏰ ¡Es el Momento Burbu-JA!", body: "Tienes 5 minutos para subir tu foto con el filtro del día 📸", tag: "momento-" + d, url: "#momento", kind: "moment", urgent: true, ttl: 300 }) };
}

const clip = (t: unknown, n = 140) => String(t ?? "").slice(0, n);

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  try {
    const b = await req.json().catch(() => ({}));
    const k = await keys();
    if (b.a === "key") return J({ key: k.pub });
    if (b.a === "moment") return J(await moment());

    const jwt = (req.headers.get("Authorization") || "").replace(/^Bearer\s+/i, "");
    const { data: u } = await db.auth.getUser(jwt);
    const me = u?.user?.id;
    if (!me) return J({ error: "Hace falta iniciar sesión" }, 401);
    const { data: prof } = await db.from("profiles").select("name").eq("id", me).maybeSingle();
    const nm = prof?.name || "Alguien";

    if (b.a === "sub") {
      const s = b.sub || {};
      if (!s.endpoint || !s.keys?.p256dh || !s.keys?.auth) return J({ error: "Suscripción no válida" }, 400);
      await db.from("push_subs").upsert({ endpoint: s.endpoint, user_id: me, p256dh: s.keys.p256dh, auth: s.keys.auth, ua: clip(b.ua, 160) });
      return J({ ok: true });
    }
    if (b.a === "unsub") {
      await db.from("push_subs").delete().eq("endpoint", String(b.endpoint || "")).eq("user_id", me);
      return J({ ok: true });
    }
    if (b.a === "test") {
      return J({ sent: await sendTo([me], { title: "Burbuja", body: "¡Los avisos funcionan! 🫧", tag: "test", chat: "" }) });
    }
    if (b.a === "msg") {
      const { data: m } = await db.from("messages").select("chat_id,sender").eq("id", String(b.id || "")).maybeSingle();
      if (!m || m.sender !== me) return J({ error: "No permitido" }, 403);
      const { data: c } = await db.from("chats").select("is_group,name").eq("id", m.chat_id).maybeSingle();
      const { data: mem } = await db.from("chat_members").select("user_id").eq("chat_id", m.chat_id);
      const to = (mem || []).map((r) => r.user_id).filter((x) => x !== me);
      const g = !!c?.is_group;
      return J({ sent: await sendTo(to, { title: g ? (c?.name || "Grupo") : nm, body: (g ? nm + ": " : "") + clip(b.text || "Nuevo mensaje"), tag: "chat-" + m.chat_id, chat: g ? m.chat_id : me, kind: "msg" }) });
    }
    if (b.a === "notif") {
      const { data: n } = await db.from("notifications").select("user_id,from_user").eq("id", String(b.id || "")).maybeSingle();
      if (!n || n.from_user !== me) return J({ error: "No permitido" }, 403);
      return J({ sent: await sendTo([n.user_id], { title: "Burbuja", body: nm + " " + clip(b.text), tag: "act-" + me + "-" + clip(b.kind, 20), url: "#notifs", kind: "notif" }) });
    }
    if (b.a === "call") {
      let to: string[] = [];
      let chat = me;
      if (b.chat) {
        const { data: mem } = await db.from("chat_members").select("user_id").eq("chat_id", String(b.chat));
        const ids = (mem || []).map((r) => r.user_id);
        if (!ids.includes(me)) return J({ error: "No permitido" }, 403);
        to = ids.filter((x) => x !== me);
        chat = String(b.chat);
      } else if (b.to) to = [String(b.to)];
      const title = b.gname ? "Llamada de grupo · " + clip(b.gname, 40) : "Llamada de " + nm;
      return J({ sent: await sendTo(to, { title, body: (b.video ? "Videollamada" : "Llamada") + " entrante · toca para contestar", tag: "call-" + me, chat, kind: "call", urgent: true, ttl: 45 }) });
    }
    return J({ error: "Acción desconocida" }, 400);
  } catch (e) {
    return J({ error: String((e as Error)?.message || e) }, 500);
  }
});
