import test from "node:test";
import assert from "node:assert/strict";
import {
  CAREERS_EMAIL,
  CAREERS_WHATSAPP_NUMBER,
  buildCareersMailtoUrl,
  buildCareersWhatsAppUrl,
} from "./careersLinks.js";

test("buildCareersMailtoUrl uses official email, required subject, and CV attachment prompt", () => {
  const url = buildCareersMailtoUrl();
  assert.ok(url.startsWith(`mailto:${CAREERS_EMAIL}?`));
  const params = new URLSearchParams(url.split("?")[1]);
  assert.equal(params.get("subject"), "Career Application - TOMISH");
  assert.match(params.get("body") || "", /attach/i);
  assert.match(params.get("body") || "", /CV/);
});

test("buildCareersWhatsAppUrl uses configured WhatsApp number and CV prompt", () => {
  const url = buildCareersWhatsAppUrl();
  assert.ok(url.startsWith(`https://wa.me/${CAREERS_WHATSAPP_NUMBER}?text=`));
  const decoded = decodeURIComponent(url.split("?text=")[1]);
  assert.match(decoded, /CV/);
  assert.match(decoded, /share/i);
});
