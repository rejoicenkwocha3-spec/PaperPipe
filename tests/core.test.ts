import { test } from "node:test"; import assert from "node:assert/strict"; import crypto from "crypto";
import { verifyStripeSignature } from "../lib/stripe";
import { isPrivateIp, assertSafeWebhookUrl, signBody } from "../lib/webhooks";
import { planByAmount, planById } from "../lib/plans";

const sign = (body: string, secret: string, t: number) => `t=${t},v1=${crypto.createHmac("sha256", secret).update(`${t}.${body}`).digest("hex")}`;
test("stripe signature: valid, tampered, stale", () => {
  const now = Date.now(), t = Math.floor(now / 1000), body = '{"a":1}';
  assert.equal(verifyStripeSignature(body, sign(body, "s", t), "s", now), true);
  assert.equal(verifyStripeSignature(body + " ", sign(body, "s", t), "s", now), false);
  assert.equal(verifyStripeSignature(body, sign(body, "s", t - 600), "s", now), false);
  assert.equal(verifyStripeSignature(body, "garbage", "s", now), false);
});
test("plan from paid amount", () => {
  assert.equal(planByAmount(4700)?.id, "starter"); assert.equal(planByAmount(5700)?.id, "growth"); assert.equal(planByAmount(9700)?.id, "scale");
  assert.equal(planByAmount(100), undefined); assert.equal(planById("nope").id, "free");
});
test("private IP detection", () => {
  for (const ip of ["127.0.0.1", "10.0.0.5", "192.168.1.1", "172.16.0.1", "169.254.169.254", "::1", "fd00::1"]) assert.equal(isPrivateIp(ip), true, ip);
  for (const ip of ["8.8.8.8", "93.184.216.34"]) assert.equal(isPrivateIp(ip), false, ip);
});
test("webhook URL guard", async () => {
  for (const u of ["http://example.com", "https://127.0.0.1/x", "https://user:pw@example.com", "https://169.254.169.254/", "nonsense", "https://example.com:8443/"]) await assert.rejects(assertSafeWebhookUrl(u), u);
  assert.equal((await assertSafeWebhookUrl("https://8.8.8.8/hook")).hostname, "8.8.8.8");
});
test("webhook signature is deterministic", () => assert.equal(signBody("k", 1, "b"), signBody("k", 1, "b")));
