import crypto from "crypto";
import dns from "dns/promises";
import net from "net";

export function isPrivateIp(ip: string): boolean {
  if (net.isIPv6(ip)) { const l = ip.toLowerCase(); return l === "::1" || l.startsWith("fc") || l.startsWith("fd") || l.startsWith("fe80") || l.startsWith("::ffff:") && isPrivateIp(l.slice(7)); }
  const [a, b] = ip.split(".").map(Number);
  return a === 10 || a === 127 || a === 0 || (a === 172 && b >= 16 && b <= 31) || (a === 192 && b === 168) || (a === 169 && b === 254) || (a === 100 && b >= 64 && b <= 127) || a >= 224;
}
/** SSRF guard: https only, no credentials, hostname must resolve to public addresses only. */
export async function assertSafeWebhookUrl(raw: string) {
  let u: URL; try { u = new URL(raw); } catch { throw new Error("Enter a valid URL"); }
  if (u.protocol !== "https:") throw new Error("Webhook URL must use https");
  if (u.username || u.password) throw new Error("Webhook URL must not contain credentials");
  if (u.port && u.port !== "443") throw new Error("Webhook URL must use port 443");
  const addrs = net.isIP(u.hostname) ? [{ address: u.hostname }] : await dns.lookup(u.hostname, { all: true }).catch(() => []);
  if (!addrs.length) throw new Error("Webhook host could not be resolved");
  if (addrs.some((a) => isPrivateIp(a.address))) throw new Error("Webhook host must be publicly reachable");
  return u;
}
export const signBody = (secret: string, ts: number, body: string) => crypto.createHmac("sha256", secret).update(`${ts}.${body}`).digest("hex");

/** Best-effort delivery. Never throws; never follows redirects. */
export async function deliverWebhook(hook: { url: string; secret: string }, event: string, data: unknown) {
  try {
    await assertSafeWebhookUrl(hook.url);
    const body = JSON.stringify({ event, data, sent_at: new Date().toISOString() }); const ts = Math.floor(Date.now() / 1000);
    const r = await fetch(hook.url, { method: "POST", redirect: "manual", signal: AbortSignal.timeout(8000),
      headers: { "content-type": "application/json", "x-paperpipe-timestamp": String(ts), "x-paperpipe-signature": `sha256=${signBody(hook.secret, ts, body)}` }, body });
    return r.ok;
  } catch { return false; }
}
