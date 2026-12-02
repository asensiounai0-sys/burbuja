// Función "turn" de Supabase (opcional): da servidores TURN de Cloudflare
// para que las llamadas de Burbu-JA funcionen entre redes distintas.
// Secretos necesarios (Supabase → Edge Functions → Secrets):
//   CF_TURN_KEY_ID      → el "Turn Token ID" de Cloudflare (Realtime → TURN)
//   CF_TURN_API_TOKEN   → el "API Token" de esa misma clave
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
};
const json = (o: unknown) => new Response(JSON.stringify(o), { headers: { ...cors, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: cors });
  const id = Deno.env.get("CF_TURN_KEY_ID"), tok = Deno.env.get("CF_TURN_API_TOKEN");
  if (!id || !tok) return json({ iceServers: [] });
  try {
    const r = await fetch(`https://rtc.live.cloudflare.com/v1/turn/keys/${id}/credentials/generate-ice-servers`, {
      method: "POST",
      headers: { Authorization: `Bearer ${tok}`, "Content-Type": "application/json" },
      body: JSON.stringify({ ttl: 86400 }),
    });
    const j = await r.json();
    return json({ iceServers: j.iceServers || [] });
  } catch (_e) {
    return json({ iceServers: [] });
  }
});
